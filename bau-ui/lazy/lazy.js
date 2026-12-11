import spinner from "../spinner";
import alert from "../alert";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;

  const { Spinner } = spinner(context, { size: "lg" });
  const { Alert } = alert(context, { color: "danger" });

  const loadingDefault = () =>
    div(
      {
        class: css`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `,
      },
      Spinner({ visibility: true })
    );

  const errorDefault = (error) => Alert(error.message);

  function Lazy({
    getModule,
    name,
    loading = options.loading ?? loadingDefault,
    error = options.error ?? errorDefault,
    props = {},
  }) {
    // The element of the component, created once its module is loaded
    const componentState = bau.state(undefined);
    const errorState = bau.state(false);

    // The component is created here, not while the div renders: the states
    // it reads while it is created, like a query run by a page, would
    // re-render the div and create the component again.
    getModule()
      .then((module) => {
        componentState.val = module.default(context)[name](props);
      })
      .catch((error) => {
        errorState.val = error.message;
      });

    return div(
      { "aria-busy": () => !componentState.val && !errorState.val },
      () => {
        if (errorState.val) {
          return error({ message: errorState.val });
        }
        return componentState.val ?? loading();
      }
    );
  }

  return { Lazy };
}
