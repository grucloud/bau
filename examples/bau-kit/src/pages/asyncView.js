export const asyncView = ({ context, getModule, name, Loader }) => {
  const { tr, bau } = context;
  const { div } = bau.tags;
  const loading = bau.state(false);
  const error = bau.state("");
  const view = bau.state("");

  const fetchModule = async () => {
    try {
      loading.val = true;
      const module = await getModule();
      view.val = module.default(context)[name];
    } catch (e) {
      error.val = tr("Error loading");
    } finally {
      loading.val = false;
    }
  };

  function AsyncView() {
    fetchModule();
    return div(
      () => (loading.val ? Loader() : ""),
      error,
      () => (view.val ? view.val() : "")
    );
  }

  return { AsyncView };
};
