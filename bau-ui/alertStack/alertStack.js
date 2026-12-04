export default (context, options = {}) => {
  const { bau, css, keyframes } = context;
  const { limit = 10, deleteAfterDuration = 15e3 } = options;
  const { div } = bau.tags;
  const messagesState = bau.state([]);

  const animation = {
    inserting: keyframes`
    0% { transform: scale(0.5); opacity: 0 }
    100% { transform: scale(1); opacity: 1 }
  `,
    removing: keyframes`
    0% { transform: scale(1); opacity: 1 }
    100% { transform: scale(0); opacity: 0 }
  `,
  };

  const styles = {
    stack: css`
      min-width: 300px;
      max-width: 90% vw;
      position: fixed;
      right: var(--global-spacing);
      top: var(--global-spacing);
      z-index: 10;
    `,
    item: css`
      margin: 0.2rem;
      padding: 0.2rem;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      cursor: pointer;
      animation: ${animation.inserting} var(--transition-slow) ease-out;
    `,
    itemOut: css`
      animation: ${animation.removing} var(--transition-slow) ease-out;
    `,
  };

  const setStatus = ({ id, status }) => {
    const idx = messagesState.val.findIndex((message) => message.id === id);
    if (idx != -1) {
      messagesState.val[idx].status = status;
    }
  };

  return function AlertStack(props = {}) {
    const remove = ({ id }) => {
      setStatus({ id, status: "removing" });
      const idx = messagesState.val.findIndex((message) => message.id === id);
      if (idx != -1) {
        messagesState.val.splice(idx, 1);
      }
    };

    // The id given, to remove it with alert.remove, else its own
    const add = ({ id, Component }) => {
      const message = {
        id: id ?? Math.random().toString(10).split(".")[1],
        Component,
        status: "inserting",
      };

      if (messagesState.val.length >= limit) {
        remove({ id: messagesState.val[0].id });
      }

      messagesState.val.push(message);

      setTimeout(() => remove(message), deleteAfterDuration);
    };

    const AlertItem = (message) =>
      div(
        {
          class: styles.item,
          onclick: () => remove(message),
        },
        message.Component()
      );

    const onAdd = (event) => add(event.detail);
    const onRemove = (event) => remove(event.detail);

    return div(
      {
        // Listening from its creation, until it leaves the page
        bauCreated: () => {
          document.addEventListener("alert.add", onAdd);
          document.addEventListener("alert.remove", onRemove);
        },
        bauUnmounted: () => {
          document.removeEventListener("alert.add", onAdd);
          document.removeEventListener("alert.remove", onRemove);
        },
        class: [styles.stack, options?.class, props.class],
      },
      bau.loop(messagesState, div(), AlertItem)
    );
  };
};
