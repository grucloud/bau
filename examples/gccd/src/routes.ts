import { type Layout } from "@grucloud/bau-router";
import { type Context } from "@grucloud/bau-ui/context";
import layoutUnauthenticated from "./layoutUnauthenticated";
import { notFoundRoute } from "./notFoundRoute";
import lazy from "@grucloud/bau-ui/lazy";

export const createRoutes = ({
  context,
  LayoutDefault,
}: {
  context: Context;
  LayoutDefault: Layout;
}) => {
  const { router } = context;
  const { Lazy } = lazy(context);

  const pages = [
    {
      path: "",
      action: () => ({
        title: () => "Dashboard - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/org/orgListPage"),
            name: "OrgListPage",
          }),
      }),
    },
    {
      path: "workspaces",
      action: () => ({
        title: () => "Workspaces - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/workspace/workspaceUserPage"),
            name: "WorkspaceUserPage",
          }),
      }),
    },
    {
      path: "projects",
      action: () => ({
        title: () => "Projects - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/project/projectUserPage"),
            name: "WorkspaceUserPage",
          }),
      }),
    },
    {
      path: "runs",
      action: () => ({
        title: () => "Runs - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/run/runUserPage"),
            name: "RunUserPage",
          }),
      }),
    },
    {
      path: "org",
      action: () => ({
        title: () => "Organisations - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/org/orgListPage"),
            name: "OrgListPage",
          }),
      }),
      children: [
        {
          path: "create",
          action: () => ({
            title: () => "Create New Organisation - GruCloud",
            component: () =>
              Lazy({
                getModule: () => import("./pages/org/orgCreatePage"),
                name: "OrgCreatePage",
              }),
          }),
        },
        {
          path: "(?<org_id>.[^/]+)",
          action: ({ match: { groups } }: any) => ({
            title: () => "Organisation Details - GruCloud",
            component: () =>
              Lazy({
                getModule: () => import("./pages/org/orgDetailPage"),
                name: "OrgDetailPage",
                props: groups,
              }),
          }),
          children: [
            {
              path: "destroy",
              action: ({ match: { groups } }: any) => ({
                title: () => "Delete Organisation - GruCloud",
                component: () =>
                  Lazy({
                    getModule: () => import("./pages/org/orgDestroyPage"),
                    name: "OrgDestroyPage",
                    props: groups,
                  }),
              }),
            },
            {
              path: "projects",
              action: ({ match: { groups } }: any) => ({
                title: () => " Project - GruCloud",
                component: () =>
                  Lazy({
                    getModule: () => import("./pages/org/orgDetailPage"),
                    name: "OrgDetailPage",
                    props: groups,
                  }),
              }),
              children: [
                {
                  path: "create",
                  action: ({ match: { groups } }: any) => ({
                    title: () => "Create Project - GruCloud",
                    component: () =>
                      Lazy({
                        getModule: () =>
                          import("./pages/project/projectCreatePage"),
                        name: "ProjectCreatePage",
                        props: groups,
                      }),
                  }),
                },
                {
                  path: "(?<project_id>.[^/]+)",
                  action: ({ match: { groups } }: any) => ({
                    title: () => "Project Details - GruCloud",
                    component: () =>
                      Lazy({
                        getModule: () =>
                          import("./pages/project/projectDetailPage"),
                        name: "ProjectDetailPage",
                        props: groups,
                      }),
                  }),
                  children: [
                    {
                      path: "destroy",
                      action: ({ match: { groups } }: any) => ({
                        title: () => "Delete Project - GruCloud",
                        component: () =>
                          Lazy({
                            getModule: () =>
                              import("./pages/project/projectDestroyPage"),
                            name: "ProjectDestroyPage",
                            props: groups,
                          }),
                      }),
                    },
                    {
                      path: "workspaces",
                      action: ({ match: { groups } }: any) => ({
                        title: () => "workspaces - GruCloud",
                        component: () =>
                          Lazy({
                            getModule: () =>
                              import("./pages/project/projectDetailPage"),
                            name: "ProjectDetailPage",
                            props: groups,
                          }),
                      }),
                      children: [
                        {
                          path: "create",
                          action: ({ match: { groups } }: any) => ({
                            title: () => "Create Workspace - GruCloud",
                            component: () =>
                              Lazy({
                                getModule: () =>
                                  import(
                                    "./pages/workspace/workspaceCreatePage"
                                  ),
                                name: "WorkspaceCreatePage",
                                props: groups,
                              }),
                          }),
                        },
                        {
                          path: "(?<workspace_id>.[^/]+)",
                          action: ({ match: { groups } }: any) => ({
                            title: () => "Workspace Details - GruCloud",
                            component: () =>
                              Lazy({
                                getModule: () =>
                                  import(
                                    "./pages/workspace/workspaceDetailPage"
                                  ),
                                name: "WorkspaceDetailPage",
                                props: groups,
                              }),
                          }),
                          children: [
                            {
                              path: "destroy",
                              action: ({ match: { groups } }: any) => ({
                                title: () => "Delete Workspace - GruCloud",
                                component: () =>
                                  Lazy({
                                    getModule: () =>
                                      import(
                                        "./pages/workspace/workspaceDestroyPage"
                                      ),
                                    name: "ProjectDestroyPage",
                                    props: groups,
                                  }),
                              }),
                            },
                            {
                              path: "cloud_authentication",
                              action: ({ match: { groups } }: any) => ({
                                title: () => "Cloud Authentication - GruCloud",
                                component: () =>
                                  Lazy({
                                    getModule: () =>
                                      import(
                                        "./pages/workspace/workspaceDetailPage"
                                      ),
                                    name: "WorkspaceDetailPage",
                                    props: groups,
                                  }),
                              }),
                              children: [
                                {
                                  path: "create",
                                  action: ({ match: { groups } }: any) => ({
                                    title: () => "Cloud Authentication - GruCloud",
                                    component: () =>
                                      Lazy({
                                        getModule: () =>
                                          import(
                                            "./pages/workspace/workspaceDetailPage"
                                          ),
                                        name: "WorkspaceDetailPage",
                                        props: groups,
                                      }),
                                  }),
                                  children: [
                                    {
                                      path: "aws",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Create AWS Authentication - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/cloudAuthentication/awsCreatePage"
                                              ),
                                            name: "AwsCreatePage",
                                            props: {
                                              ...groups,
                                              onSubmitted: () => {
                                                const {
                                                  org_id,
                                                  project_id,
                                                  workspace_id,
                                                } = groups;
                                                router.navigate(
                                                  `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}`
                                                );
                                              },
                                            },
                                          }),
                                      }),
                                    },
                                    {
                                      path: "azure",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Create Azure Authentication - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/cloudAuthentication/azureCreatePage"
                                              ),
                                            name: "AzureCreatePage",
                                            props: {
                                              ...groups,
                                              onSubmitted: () => {
                                                const {
                                                  org_id,
                                                  project_id,
                                                  workspace_id,
                                                } = groups;
                                                router.navigate(
                                                  `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}`
                                                );
                                              },
                                            },
                                          }),
                                      }),
                                    },
                                    {
                                      path: "google",
                                      action: ({ match: { groups } }: any) => ({
                                        title:
                                          () => "Create Google Cloud Authentication - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/cloudAuthentication/googleCreatePage"
                                              ),
                                            name: "GoogleCreatePage",
                                            props: {
                                              ...groups,
                                              onSubmitted: () => {
                                                const {
                                                  org_id,
                                                  project_id,
                                                  workspace_id,
                                                } = groups;
                                                router.navigate(
                                                  `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}`
                                                );
                                              },
                                            },
                                          }),
                                      }),
                                    },
                                  ],
                                },
                                {
                                  path: "(?<cloud_authentication_id>[^/]+)",
                                  action: ({ match: { groups } }: any) => ({
                                    title: () => "Cloud Authentication - GruCloud",
                                    component: () =>
                                      Lazy({
                                        getModule: () =>
                                          import(
                                            "./pages/workspace/workspaceDetailPage"
                                          ),
                                        name: "WorkspaceDetailPage",
                                        props: groups,
                                      }),
                                  }),
                                  children: [
                                    {
                                      path: "destroy",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Delete Cloud Authentication - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/cloudAuthentication/cloudAuthenticationDestroyPage"
                                              ),
                                            name: "CloudDestroyPage",
                                            props: groups,
                                          }),
                                      }),
                                    },
                                    {
                                      path: "edit",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Edit Cloud Authentication - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/workspace/workspaceDetailPage"
                                              ),
                                            name: "WorkspaceDetailPage",
                                            props: groups,
                                          }),
                                      }),
                                      children: [
                                        {
                                          path: "aws",
                                          action: ({
                                            match: { groups },
                                          }: any) => ({
                                            title: () => "Edit AWS Authentication - GruCloud",
                                            component: () =>
                                              Lazy({
                                                getModule: () =>
                                                  import(
                                                    "./pages/cloudAuthentication/awsEditPage"
                                                  ),
                                                name: "AwsEditPage",
                                                props: groups,
                                              }),
                                          }),
                                        },
                                        {
                                          path: "azure",
                                          action: ({
                                            match: { groups },
                                          }: any) => ({
                                            title: () => "Edit Azure Authentication - GruCloud",
                                            component: () =>
                                              Lazy({
                                                getModule: () =>
                                                  import(
                                                    "./pages/cloudAuthentication/azureEditPage"
                                                  ),
                                                name: "AzureEditPage",
                                                props: groups,
                                              }),
                                          }),
                                        },
                                        {
                                          path: "google",
                                          action: ({
                                            match: { groups },
                                          }: any) => ({
                                            title:
                                              () => "Edit Google Cloud Authentication - GruCloud",
                                            component: () =>
                                              Lazy({
                                                getModule: () =>
                                                  import(
                                                    "./pages/cloudAuthentication/googleEditPage"
                                                  ),
                                                name: "GoogleEditPage",
                                                props: groups,
                                              }),
                                          }),
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              path: "runs",
                              action: ({ match: { groups } }: any) => ({
                                title: () => "List run - GruCloud",
                                component: () =>
                                  Lazy({
                                    getModule: () =>
                                      import(
                                        "./pages/workspace/workspaceDetailPage"
                                      ),
                                    name: "WorkspaceDetailPage",
                                    props: groups,
                                  }),
                              }),
                              children: [
                                {
                                  path: "create",
                                  action: ({ match: { groups } }: any) => ({
                                    title: () => "Create Run - GruCloud",
                                    component: () =>
                                      Lazy({
                                        getModule: () =>
                                          import("./pages/run/runCreatePage"),
                                        name: "RunCreatePage",
                                        props: groups,
                                      }),
                                  }),
                                },
                                {
                                  path: "(?<run_id>[^/]+)",
                                  action: ({ match: { groups } }: any) => ({
                                    title: () => "Run Details - GruCloud",
                                    component: () =>
                                      Lazy({
                                        getModule: () =>
                                          import("./pages/run/runDetailPage"),
                                        name: "RunDetailPage",
                                        props: groups,
                                      }),
                                  }),
                                  children: [
                                    {
                                      path: "logs",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Run Logs - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./components/run/runLogsModal"
                                              ),
                                            name: "RunLogsModal",
                                            props: groups,
                                          }),
                                      }),
                                    },
                                    {
                                      path: "destroy",
                                      action: ({ match: { groups } }: any) => ({
                                        title: () => "Delete Run - GruCloud",
                                        component: () =>
                                          Lazy({
                                            getModule: () =>
                                              import(
                                                "./pages/run/runDestroyPage"
                                              ),
                                            name: "ProjectDestroyPage",
                                            props: groups,
                                          }),
                                      }),
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      path: "profile",
      action: () => ({
        title: () => "Profile - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/profilePage"),
            name: "ProfilePage",
          }),
      }),
    },
    {
      path: "accountDelete",
      action: () => ({
        title: () => "Delete Account - GruCloud",
        component: () =>
          Lazy({
            getModule: () => import("./pages/accountDeletePage"),
            name: "UserDeletePage",
          }),
      }),
    },
  ];

  return [
    {
      // Login and logout, in the layout without the menu
      path: "",
      layout: layoutUnauthenticated(context).LayoutUnauthenticated,
      children: [
        {
          path: "login",
          action: () => ({
            title: () => "Login - GruCloud",
            meta: () => ({ description: "Login to GruCloud" }),
            component: () =>
              Lazy({
                getModule: () => import("./pages/loginPage"),
                name: "LoginPage",
              }),
          }),
        },
        {
          path: "logout",
          action: () => ({
            title: () => "Logout - GruCloud",
            component: () =>
              Lazy({
                getModule: () => import("./pages/logoutPage"),
                name: "LogoutPage",
              }),
          }),
        },
      ],
    },
    {
      // The other pages, then the page not found for any other path
      path: "",
      layout: LayoutDefault,
      children: [...pages, notFoundRoute(context)],
    },
  ];
};
