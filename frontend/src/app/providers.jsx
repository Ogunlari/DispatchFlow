import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./store.js";

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        {children}
      </BrowserRouter>
    </Provider>
  );
}
