import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "./components/ui/sonner";
import { Provider } from "react-redux";
import { store } from "./redux/store/store";
import { TooltipProvider } from "./components/ui/tooltip";
import { SocketProvider } from "./context/socketContext";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <SocketProvider>
      <TooltipProvider>
        <App />
        <Toaster position="top-right" closeButton duration="2000" richColors />
      </TooltipProvider>
    </SocketProvider>
  </Provider>,
);
