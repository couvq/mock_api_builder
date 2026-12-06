import { act, fireEvent, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { useEffect } from "react";
import { useEditorDispatch } from "../../context/Editor/EditorContext";
import { useMockRequest } from "../../context/MockRequest/MockRequestProvider";
import {
  sampleEndpoint,
  sampleMockApiResponse,
  server,
} from "../../test/server";
import renderWithProviders from "../../test/renderWithProviders";
import ResponseViewer from ".";

const user = userEvent.setup();

// Fake btn to trigger our mock request endpoint via our tests
function Trigger() {
  const { mutate } = useMockRequest();
  return (
    <button
      onClick={() =>
        mutate({
          method: sampleEndpoint.method,
          path: sampleEndpoint.path,
        })
      }
    >
      send
    </button>
  );
}

// Marks an endpoint active in the shared Editor state (as clicking an endpoint
// in the sidebar would), without rendering the rest of the dashboard.
function SelectActiveEndpoint() {
  const dispatch = useEditorDispatch();
  useEffect(() => {
    dispatch({ type: "ADD_ENDPOINT", endpoint: sampleEndpoint });
  }, [dispatch]);
  return null;
}

describe("ResponseViewer", () => {
  it("should render the greyed-out empty state when no endpoint is selected", async () => {
    renderWithProviders(<ResponseViewer />);
    // ResponseViewer is lazy now, so the skeleton renders first; await content.
    expect(await screen.findByText(/no response to show/i)).toBeInTheDocument();
  });

  it("should render the 'No response yet' empty state when an endpoint is selected but nothing has been sent", async () => {
    renderWithProviders(
      <>
        <SelectActiveEndpoint />
        <ResponseViewer />
      </>,
    );

    expect(await screen.findByText(/no response yet/i)).toBeInTheDocument();
    // The muted, no-selection copy should not be the one shown.
    expect(screen.queryByText(/no response to show/i)).not.toBeInTheDocument();
  });

  it("should display the loading spinner while the request is pending", async () => {
    // Freeze the clock so the suite's 50ms response delay can't resolve while
    // we assert, pinning isPending=true regardless of CI timing. Two wrinkles
    // the fake clock introduces:
    //   - userEvent schedules its own timers and deadlocks against the frozen
    //     clock, so we dispatch the click synchronously with fireEvent.
    //   - React Query batches its state notifications on a 0ms timer that is
    //     also frozen, so the pending render never arrives on its own. We
    //     advance 1ms to fire that notification (but not the 50ms response),
    //     inside act() so the resulting re-render flushes.
    // Restoring real timers discards the still-pending response delay, so the
    // request is abandoned mid-flight (as unmount would) and no fake clock
    // leaks into the other tests.
    vi.useFakeTimers();
    try {
      renderWithProviders(
        <>
          <Trigger />
          <ResponseViewer />
        </>,
      );

      fireEvent.click(screen.getByRole("button", { name: /send/i }));
      await act(() => vi.advanceTimersByTimeAsync(1));

      expect(screen.getByTestId("response-viewer-loading")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("should display the json response on success", async () => {
    renderWithProviders(
      <>
        <Trigger />
        <ResponseViewer />
      </>,
    );

    await user.click(screen.getByRole("button", { name: /send/i }));

    const responseJsonViewer = await screen.findByTestId(
      "response-json-viewer",
    );
    expect(responseJsonViewer).toBeInTheDocument();
    const [sampleMockResponseObjectKey] = Object.keys(sampleMockApiResponse);
    expect(responseJsonViewer).toHaveTextContent(sampleMockResponseObjectKey);
    for (const friend of sampleMockApiResponse.friends) {
      expect(responseJsonViewer).toHaveTextContent(friend);
    }
  });

  it("should display the error message on failure", async () => {
    const statusCode = 500;
    const statusText = "Internal Server Error";
    server.use(
      http.get(
        "*/mock_api/*",
        () => new HttpResponse(null, { status: statusCode, statusText }),
      ),
    );

    renderWithProviders(
      <>
        <Trigger />
        <ResponseViewer />
      </>,
    );

    await user.click(screen.getByRole("button", { name: /send/i }));

    expect(
      await screen.findByText(`${statusCode} ${statusText}`),
    ).toBeInTheDocument();
  });

  it("should display a generic failure when no response is received", async () => {
    server.use(http.get("*/mock_api/*", () => HttpResponse.error()));

    renderWithProviders(
      <>
        <Trigger />
        <ResponseViewer />
      </>,
    );

    await user.click(screen.getByRole("button", { name: /send/i }));

    expect(await screen.findByText("Request failed")).toBeInTheDocument();
  });
});
