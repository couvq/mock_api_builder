import { screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
  sampleEndpoint,
  sampleMockApiResponse,
  server,
} from "../../test/server";
import { http, HttpResponse } from "msw";
import type { EndpointConfig } from "@mock-api-builder/schema";
import { MOCK_API_BASE_URL } from "../../components/endpoint_viewer";
import Dashboard from ".";
import renderWithProviders from "../../test/renderWithProviders";

const user = userEvent.setup();

describe("Dashboard", () => {
  it("should support editing an endpoint configuration (full edit flow)", async () => {
    const editedEndpoint = {
      ...sampleEndpoint,
      method: "POST",
      path: "best_friend",
      statusCode: 404,
      delay: 250,
      responseSchema: { best_friends: [] },
    } satisfies EndpointConfig;

    const [initialKey] = Object.keys(sampleEndpoint.responseSchema);
    const [editedKey] = Object.keys(editedEndpoint.responseSchema);

    server.use(
      http.get("*/endpoint", () => HttpResponse.json([sampleEndpoint])),
    );
    renderWithProviders(<Dashboard />);

    // click the endpoint btn to enable editing in the endpoint viewer
    const endpointBtnLabel = `${sampleEndpoint.method} /${sampleEndpoint.path}`;
    const endpointBtn = await screen.findByRole("button", {
      name: endpointBtnLabel,
    });
    await user.click(endpointBtn);

    // should display the endpoint config info we just clicked (the editor is
    // lazy-loaded, so await it rather than querying synchronously)
    const endpointViewer = await screen.findByTestId("endpoint-viewer");
    expect(endpointViewer).toHaveTextContent(sampleEndpoint.method);
    expect(endpointViewer).toHaveTextContent(MOCK_API_BASE_URL);
    const endpointPathInput = screen.getByRole("textbox", {
      name: /endpoint/i,
    });
    expect(endpointPathInput).toHaveValue(sampleEndpoint.path);

    // edit the endpoint config, should disable sending responses until we save
    // edit method
    await user.click(screen.getByRole("combobox", { name: /http method/i }));
    await user.click(
      await screen.findByRole("option", { name: editedEndpoint.method }),
    );
    // edit status code
    await user.click(screen.getByRole("combobox", { name: /status code/i }));
    await user.click(
      await screen.findByRole("option", { name: /404 Not Found/i }),
    );
    // edit path
    await user.clear(endpointPathInput);
    await user.type(endpointPathInput, editedEndpoint.path);
    // edit delay (commit the number field via blur so the draft updates)
    const delayInput = screen.getByLabelText(/delay/i);
    await user.clear(delayInput);
    await user.type(delayInput, `${editedEndpoint.delay}`);
    await user.tab();
    // edit response schema
    await user.dblClick(screen.getByText(initialKey));
    const keyInput = screen.getByDisplayValue(initialKey);
    await user.clear(keyInput);
    await user.type(keyInput, `${editedKey}{Enter}`);

    // api should return the endpoint we just edited now, and capture the
    // PUT body so we can assert the save sent the edited config
    let putBody: EndpointConfig | undefined;
    server.use(
      http.get("*/endpoint", () => HttpResponse.json([editedEndpoint])),
      http.put("*/endpoint", async ({ request }) => {
        putBody = (await request.json()) as EndpointConfig;
        return HttpResponse.json(putBody);
      }),
    );
    // disabled since we need to save our edits before we can send again
    const sendBtn = screen.getByRole("button", {
      name: /send/i,
    });
    expect(sendBtn).toBeDisabled();
    const saveBtn = screen.getByRole("button", {
      name: /save/i,
    });
    await user.click(saveBtn);
    expect(
      await screen.findByText("Endpoint saved successfully."),
    ).toBeInTheDocument();
    expect(saveBtn).toBeEnabled();
    expect(putBody).toEqual(editedEndpoint);
    // once saved, sending is enabled again (the disabled button is swapped
    // for a fresh enabled one, so re-query rather than reuse sendBtn)
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /send/i })).toBeEnabled(),
    );
  });

  it("should support sending mock requests for a given endpoint config (full send flow)", async () => {
    renderWithProviders(<Dashboard />);

    // click the endpoint btn to show the endpoint in the endpoint viewer
    const endpointBtnLabel = `${sampleEndpoint.method} /${sampleEndpoint.path}`;
    const endpointBtn = await screen.findByRole("button", {
      name: endpointBtnLabel,
    });
    await user.click(endpointBtn);

    // click the send btn to send a mock response
    const sendBtn = await screen.findByRole("button", {
      name: /send/i,
    });
    await user.click(sendBtn);

    // should display the mock response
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

  it("exposes landmark regions and a skip link into the endpoints panel", async () => {
    server.use(
      http.get("*/endpoint", () => HttpResponse.json([sampleEndpoint])),
    );
    renderWithProviders(<Dashboard />);

    await screen.findByRole("button", {
      name: `${sampleEndpoint.method} /${sampleEndpoint.path}`,
    });

    // The three-pane layout exposes a landmark per region plus a banner, so
    // screen-reader users can jump between them.
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("complementary", { name: "Response" }),
    ).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Endpoints" });

    // The skip link points at the endpoints nav, and the nav is a
    // programmatically focusable skip target, so following the link lands
    // focus there. jsdom doesn't implement focus-on-fragment-navigation, so we
    // assert the wiring (matching fragment + id, tabIndex) and the nav's
    // focusability directly rather than simulating the anchor click.
    const skipLink = screen.getByRole("link", { name: /skip to endpoints/i });
    expect(skipLink).toHaveAttribute("href", "#endpoints");
    expect(nav).toHaveAttribute("id", "endpoints");
    expect(nav).toHaveAttribute("tabindex", "-1");

    nav.focus();
    expect(nav).toHaveFocus();
  });
});
