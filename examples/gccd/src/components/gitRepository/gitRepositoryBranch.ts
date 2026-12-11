import { Context } from "@grucloud/bau-ui/context";

import gitRepositoryBranchGitHub from "./gitRepositoryBranchGitHub";
import gitRepositoryBranchGitLab from "./gitRepositoryBranchGitLab";
import gitRepositoryBranchGeneric from "./gitRepositoryBranchGeneric";
import gitWorkingDirectory from "./gitWorkingDirectory";
export default (context: Context) => {
  const { bau, css } = context;
  const { fieldset, legend } = bau.tags;
  const { GitRepositoryBranchGitHub } = gitRepositoryBranchGitHub(context);
  const { GitRepositoryBranchGitLab } = gitRepositoryBranchGitLab(context);
  const { GitRepositoryBranchGeneric } = gitRepositoryBranchGeneric(context);
  const { GitWorkingDirectory } = gitWorkingDirectory(context);

  function GitProviderBranch(props: any) {
    const { git_provider_type } = props;
    switch (git_provider_type) {
      case "GitHub":
        return GitRepositoryBranchGitHub(props);
      case "GitLab":
        return GitRepositoryBranchGitLab(props);
      case "Generic":
        return GitRepositoryBranchGeneric(props);
      default:
        return undefined;
    }
  }

  function GitRepositoryBranch(props: any) {
    return fieldset(
      {
        class: css`
          display: flex;
          flex-direction: column;
        `,
      },
      legend("Repository & Branch"),
      GitProviderBranch(props),
      GitWorkingDirectory(props)
    );
  }

  return { GitRepositoryBranch };
};
