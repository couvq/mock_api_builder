import { Suspense } from "react";
import { BrowserRouter } from "react-router";
import AppRoutes from "./AppRoutes";
import AppThemeProvider from "./context/AppThemeProvider";
import EditorContextProvider from "./context/Editor/EditorContext";
import MockRequestProvider from "./context/MockRequest/MockRequestProvider";
import TanstackQueryProvider from "./context/TanstackQueryProvider";
import ToastProvider from "./context/ToastProvider";
import GlobalErrorBoundary from "./components/global_error_boundary";
import LoadingScreen from "./components/common/LoadingScreen";

const App = () => (
  <AppThemeProvider>
    <TanstackQueryProvider>
      <ToastProvider>
        <EditorContextProvider>
          <MockRequestProvider>
            <BrowserRouter>
              <GlobalErrorBoundary>
                <Suspense fallback={<LoadingScreen />}>
                  <AppRoutes />
                </Suspense>
              </GlobalErrorBoundary>
            </BrowserRouter>
          </MockRequestProvider>
        </EditorContextProvider>
      </ToastProvider>
    </TanstackQueryProvider>
  </AppThemeProvider>
);

export default App;
