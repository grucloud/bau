// The data of a new session of the mock server: a user with an
// organisation, a project, a workspace, a cloud authentication and runs.

const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60e3).toISOString();

export const createData = () => {
  const ids = { org_id: "acme", project_id: "website", workspace_id: "production" };
  return {
    user: {
      user_id: "demo",
      username: "Demo User",
      email: "demo@grucloud.com",
    },
    orgs: [
      { org_id: "acme", org_description: "Acme Corporation", created_at: minutesAgo(600) },
      { org_id: "globex", org_description: "Globex", created_at: minutesAgo(300) },
    ],
    projects: [
      {
        ...ids,
        git_provider_type: "generic",
        repository_url: "https://github.com/grucloud/grucloud",
        branch: "main",
        working_directory: "examples/aws/ec2",
        created_at: minutesAgo(500),
      },
    ],
    workspaces: [
      { ...ids, created_at: minutesAgo(400) },
      { ...ids, workspace_id: "staging", created_at: minutesAgo(400) },
    ],
    cloudAuthentications: [
      {
        ...ids,
        cloud_authentication_id: "aws-1",
        provider_type: "aws",
        env_vars: { AWS_REGION: "us-east-1", AWS_ACCESS_KEY_ID: "AKIA-MOCK" },
      },
    ],
    runs: [
      {
        ...ids,
        run_id: "run-1",
        kind: "list",
        reason: "Inventory",
        status: "completed",
        created_at: minutesAgo(30),
        updated_at: minutesAgo(29),
      },
      {
        ...ids,
        run_id: "run-2",
        kind: "plan",
        reason: "Plan the changes",
        status: "completed",
        error: { message: "AccessDenied: the credentials are not valid" },
        created_at: minutesAgo(20),
        updated_at: minutesAgo(19),
      },
    ],
  };
};
