// The services shared by the views

import type { Context } from "@grucloud/bau-ui/context";
import { createRefresher } from "./feeds/refresh";
import { createStore } from "./store";
import routerStore from "./stores/routerStore";
import createIcon from "./ui/icons";

export type Toast = { message: string; actionLabel?: string; action?: () => void };

export const createApp = (context: Context) => {
  const { bau } = context;
  const store = createStore(context);
  const refresher = createRefresher(store);
  const router = routerStore(context);
  const Icon = createIcon(context);

  // Screen reader announcements: cleared first, so that the same message
  // is announced again
  const announcement = bau.state("");
  const announce = (message: string) => {
    announcement.val = "";
    setTimeout(() => (announcement.val = message), 50);
  };

  const toast = bau.state<Toast | undefined>(undefined);
  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  const showToast = (value: Toast) => {
    clearTimeout(toastTimer);
    toast.val = value;
    toastTimer = setTimeout(() => (toast.val = undefined), 6000);
  };
  const hideToast = () => {
    clearTimeout(toastTimer);
    toast.val = undefined;
  };

  // The last list shown, for the reader's previous / next and back link
  // href: the url of the list, title: its title
  const lastList = { href: `${context.config.base}/all`, title: "All items", ids: [] as string[] };

  // Mobile navigation drawer
  const navOpen = bau.state(false);

  return {
    context,
    store,
    refresher,
    router,
    Icon,
    announcement,
    announce,
    toast,
    showToast,
    hideToast,
    lastList,
    navOpen,
  };
};

export type App = ReturnType<typeof createApp>;
