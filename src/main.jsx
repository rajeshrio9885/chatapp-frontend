import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "./components/ui/sonner";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import { TooltipProvider } from "./components/ui/tooltip";

createRoot(document.getElementById("root")).render(
  <TooltipProvider>
    <Provider store={store}>
      <App />
      <Toaster position="top-right" closeButton duration="2000" richColors />
    </Provider>
  </TooltipProvider>,
);
