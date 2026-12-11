import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import globalStyle from "@grucloud/bau-ui/globalStyle";
import type { AppContext } from "./context";
import pageInvoices from "./ui/pageInvoices";

const context = createContext() as AppContext;
// The colors of bau-ui, light and dark: the chips of the statuses
globalStyle(context);

// The router sets itself in the context, then creates the routes: the page
// takes it from there
BauRouter({
  context,
  container: document.getElementById("app")!,
  routes: () => {
    // Created once: its filters and rows follow the query
    const { PageInvoices } = pageInvoices(context);
    return [
      {
        path: "",
        action: () => ({ title: () => "Invoices", component: PageInvoices }),
      },
      // Any other path: the invoices
      { path: ".*", redirect: "/" },
    ];
  },
});
