import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Used only during `npm run build` to write the page's HTML into index.html. */
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
