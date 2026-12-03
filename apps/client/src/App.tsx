import { Suspense } from "react";
import { BrowserRouter } from "react-router";
import AppRoutes from "./AppRoutes";
import ErrorBoundary from "./components/common/ErrorBoundary";
import AppThemeProvider from "./context/AppThemeProvider";
import EditorContextProvider from "./context/Editor/EditorContext";
import MockRequestProvider from "./context/MockRequest/MockRequestProvider";
import TanstackQueryProvider from "./context/TanstackQueryProvider";
import ToastProvider from "./context/ToastProvider";

const App = () => (
  <AppThemeProvider>
    <TanstackQueryProvider>
      <ToastProvider>
        <EditorContextProvider>
          <MockRequestProvider>
            <BrowserRouter>
              <ErrorBoundary>
                <Suspense fallback="Loading...">
                  <AppRoutes />
                </Suspense>
              </ErrorBoundary>
            </BrowserRouter>
          </MockRequestProvider>
        </EditorContextProvider>
      </ToastProvider>
    </TanstackQueryProvider>
  </AppThemeProvider>
);

export default App;
