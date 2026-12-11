import { Context } from "@grucloud/bau-ui/context";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import form from "@grucloud/bau-ui/form";
import keyValueList from "@grucloud/bau-ui/keyValueList";

import buttonBack from "../../components/buttonBack";
import page from "../../components/page";
import runCreateContent from "../../components/run/runCreateContent";
import kvOrg from "../../components/kvOrg";
import kvProject from "../../components/kvProject";
import kvWorkspace from "../../components/kvWorkspace";
import kvRepository from "../../components/kvRepository";

export default function (context: Context) {
  const { bau, stores, config, css, router } = context;
  const { getByIdQuery } = stores.project;
  const { createRun } = stores.run;
  const { h1, header, footer } = bau.tags;
  const { KvOrg } = kvOrg(context);
  const { KvProject } = kvProject(context);
  const { KvWorkspace } = kvWorkspace(context);
  const { KvRepository } = kvRepository(context);

  //
  const { ButtonBack } = buttonBack(context);
  const { LoadingButton } = loadingButton(context, {
    color: "primary",
    variant: "solid",
  });
  const { Page } = page(context);
  const { Form } = form(context);
  const { RunCreateContent } = runCreateContent(context);
  const { KeyValueList } = keyValueList(context, {
    class: css`
      &.keyValueList {
        flex-direction: row;
        gap: 1rem;
      }
    `,
  });

  function RunCreatePage({ org_id, project_id, workspace_id }: any) {
    console.assert(org_id);
    console.assert(project_id);
    console.assert(workspace_id);

    getByIdQuery.run({ org_id, project_id });

    const onsubmit = async (event: any) => {
      event.preventDefault();
      const { reason, kind } = event.target.elements;
      const { data, error } = await createRun.run({
        org_id,
        project_id,
        workspace_id,
        data: {
          reason: reason.value,
          kind: kind.value,
          engine: config.engine,
        },
      });
      if (error) return;
      const { run_id, container_id } = data;
      console.log("run_id", run_id, "container_id", container_id);
      const search = new URLSearchParams(window.location.search);
      search.set("modal", "run-dialog");
      search.set("repository_url", getByIdQuery.data.val.repository_url);

      if (container_id) {
        search.set("container_id", container_id);
      }

      router.navigate(
        `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}/runs/${run_id}/logs?${search.toString()}`
      );
    };

    return Page(
      Form(
        { onsubmit },
        header(
          h1("Create a new Run"),
          KeyValueList(
            KvOrg({ org_id }),
            KvProject({ org_id, project_id }),
            KvWorkspace({ org_id, project_id, workspace_id }),
            () =>
              KvRepository({
                repository_url: getByIdQuery.data.val.repository_url,
              })
          )
        ),
        RunCreateContent({}),
        footer(
          LoadingButton(
            { type: "submit", loading: createRun.isPending },
            "Create"
          ),
          ButtonBack()
        )
      )
    );
  }

  return { RunCreatePage };
}
