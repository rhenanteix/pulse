import React from "react";
import { renderToString } from "react-dom/server";
import { ProductLandingPage } from "./pages/ProductLandingPage";
export { productTitle, productDescription, productFaqs, productModules, sales } from "./lib/product";
export function renderMarketing() {
  return renderToString(<ProductLandingPage />);
}
