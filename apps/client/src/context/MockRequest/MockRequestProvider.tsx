import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { createContext, useContext, type ReactNode } from "react";
import {
  serveMockRequest,
  type ServeMockRequestPayload,
  type WithResponseStats,
} from "../../api/mock_api";
import type { TranspiledSchema } from "@mock-api-builder/schema";

interface MockRequestProviderProps {
  children: ReactNode;
}

const MockRequestContext = createContext<
  | UseMutationResult<
      WithResponseStats<TranspiledSchema>,
      Error,
      ServeMockRequestPayload
    >
  | undefined
>(undefined);

const MockRequestProvider = ({ children }: MockRequestProviderProps) => {
  const serveMockRequestMutation = useMutation({
    mutationFn: serveMockRequest,
    // A failed mock send already surfaces in the response panel, so opt out of
    // the global error toast (see TanstackQueryProvider) to avoid a duplicate.
    meta: { skipGlobalErrorToast: true },
  });

  return (
    <MockRequestContext value={serveMockRequestMutation}>
      {children}
    </MockRequestContext>
  );
};

export default MockRequestProvider;

export const useMockRequest = () => {
  const ctx = useContext(MockRequestContext);
  if (!ctx)
    throw new Error(
      "Cannot call useMockRequest outside of a MockRequestProvider.",
    );

  return ctx;
};
