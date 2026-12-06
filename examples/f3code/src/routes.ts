// The routes of T3 Code. The pages show their name for now.
//
// - Outside the layout of the app: welcome, pairing, guest, the agent and CLI
//   connections, and the links that redirect: /projects/<key>,
//   /threads/<environment>/<thread>.
// - In the layout of the app: the chat, a thread, a draft, the utility pages
//   and the settings, in their own layout.
//
// The first route that matches wins: /settings/general comes before the
// thread, /<environment>/<thread>, which would match it too.

import type { Layout, Route, RouteResult } from "@grucloud/bau-router";
import type { AppContext } from "./context";
import { settingsPages } from "./settingsPages";

// Settings pages renamed or split: the old path goes to the new one
const movedSettingsPaths = [
  { from: "integrations", to: "browser" },
  { from: "storage", to: "maintenance" },
  { from: "beta", to: "labs" },
];

export const createRoutes = ({
  context,
  LayoutApp,
  LayoutSettings,
}: {
  context: AppContext;
  LayoutApp: Layout;
  LayoutSettings: Layout;
}): Route[] => {
  const { h1 } = context.bau.tags;
  const page = (title: string): RouteResult => ({
    title,
    component: () => h1(title),
  });

  return [
    { path: "welcome", action: () => page("Welcome") },
    { path: "pair", action: () => page("Pair") },
    { path: "guest", action: () => page("Guest") },
    { path: "connect", action: () => page("Connect") },
    { path: "connect-agent", action: () => page("Connect agent") },
    { path: "approve-agent", action: () => page("Approve agent") },
    {
      // A link to a project: its settings
      path: "projects/(?<projectKey>[^/]+)",
      redirect: ({ match }) =>
        `/settings/projects?project=${match.groups!.projectKey}`,
    },
    {
      // A copied thread link: the thread
      path: "threads/(?<environmentId>[^/]+)/(?<threadId>[^/]+)",
      redirect: ({ match }) =>
        `/${match.groups!.environmentId}/${match.groups!.threadId}`,
    },
    {
      // No action: the layout of the app around its children
      path: "",
      layout: LayoutApp,
      children: [
        { path: "", action: () => page("Chat") },
        { path: "new", action: () => page("New thread") },
        { path: "draft/(?<draftId>[^/]+)", action: () => page("Draft") },
        { path: "pull-requests", action: () => page("Pull requests") },
        { path: "issues", action: () => page("Issues") },
        { path: "workflows", action: () => page("Workflows") },
        { path: "usage", action: () => page("Usage") },
        {
          path: "linked/(?<viaEnvironmentId>[^/]+)/(?<linkedEnvironmentId>[^/]+)/(?<linkedThreadId>[^/]+)",
          action: () => page("Linked thread"),
        },
        {
          path: "settings",
          layout: LayoutSettings,
          children: [
            { path: "", redirect: "/settings/general" },
            ...movedSettingsPaths.map(({ from, to }) => ({
              path: from,
              redirect: `/settings/${to}`,
            })),
            ...settingsPages.map(({ path, name }) => ({
              path,
              action: () => page(name),
            })),
            { path: ".*", action: () => page("Settings not found") },
          ],
        },
        {
          path: "(?<environmentId>[^/]+)/(?<threadId>[^/]+)",
          action: () => page("Thread"),
        },
        // Any other path
        { path: ".*", action: () => page("Page not found") },
      ],
    },
  ];
};
