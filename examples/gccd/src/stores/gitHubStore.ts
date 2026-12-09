import { Context } from "@grucloud/bau-ui/context";
import alert from "@grucloud/bau-ui/alert";

import BauQuery from "@grucloud/bau-query";
import { getAccessToken } from "../utils/authUtils";

const defaultHeaders = ({ access_token, password }: any) => ({
  ...(access_token && { Authorization: `Bearer ${access_token}` }),
  ...(password && { Authorization: `token ${password}` }),
  "X-GitHub-Api-Version": "2022-11-28",
});

export default function (context: Context) {
  const { bau, window } = context;
  const { div } = bau.tags;
  const { query } = BauQuery(context);
  const Alert = alert(context, {
    color: "danger",
  });

  const doFetch = async ({
    buildUrl,
    method = "GET",
    searchParam = {},
    password,
  }: any) => {
    const access_token = password
      ? password
      : getAccessToken({ window })(/github-access-token=(.[^;]*)/gi);
    if (!access_token) {
      throw Error("no token for github");
    }
    const searchParamDefault = { per_page: "100" };
    try {
      const response = await fetch(
        `${buildUrl()}?${new URLSearchParams({
          ...searchParamDefault,
          ...searchParam,
        }).toString()}`,
        {
          method,
          headers: defaultHeaders({ access_token, password }),
        }
      );
      if (response.ok) {
        const json = await response.json();
        return json;
      } else {
        document.dispatchEvent(
          new CustomEvent("alert.add", {
            detail: {
              Component: () =>
                Alert(div(response.statusText), div(response.status)),
            },
          })
        );
      }
    } catch (error: any) {
      document.dispatchEvent(
        new CustomEvent("alert.add", {
          detail: {
            Component: () => Alert(error.message),
          },
        })
      );
      throw error;
    }
  };

  return {
    authenticatedUserQuery: query({
      queryKey: ["github", "authenticatedUser"],
      queryFn: async (_, { access_token, password }: any) => {
        try {
          const response = await fetch(`https://api.github.com/user`, {
            method: "GET",
            headers: defaultHeaders({ access_token, password }),
          });
          if (response.ok) {
            return await response.json();
          } else {
            throw Error("Cannot Authenticate");
          }
        } catch (error: any) {
          throw error;
        }
      },
      initialData: {},
    }),
    listRepoQuery: query({
      queryKey: ["github", "listRepo"],
      queryFn: (_, { username, password }: any) =>
        doFetch({
          buildUrl: () => `https://api.github.com/users/${username}/repos`,
          password,
        }),
      initialData: [],
    }),
    listBranchesQuery: query({
      queryKey: ["github", "listBranches"],
      queryFn: (_, { username, repo, password }: any) =>
        doFetch({
          buildUrl: () =>
            `https://api.github.com/repos/${username}/${repo}/branches`,
          searchParam: { protected: false },
          password,
        }),
      initialData: [],
    }),
  };
}
