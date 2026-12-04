export default (context, options = {}) => {
  const { bau, css, keyframes } = context;
  const { limit = 10, deleteAfterDuration = 15e3 } = options;
  const { div } = bau.tags;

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
      /* Within the screen of a phone too */
      min-width: min(300px, calc(100vw - 2 * var(--global-spacing)));
      max-width: calc(100vw - 2 * var(--global-spacing));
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
    leaving: css`
      animation: ${animation.removing} var(--transition-slow) ease-out forwards;
    `,
  };

  return function AlertStack(props = {}) {
    // The alerts of this stack
    const messagesState = bau.state([]);
    // What the stack keeps of each alert, by id, from its add to its drop:
    // whether it is leaving, the timer that removes it, its element once drawn
    const alertMap = new Map();

    // In the stack, not leaving: not for an id unknown or dropped
    const isShown = ({ id }) => alertMap.get(id)?.leavingState.val === false;

    const stopTimer = (id) => clearTimeout(alertMap.get(id)?.timer);
    // Again from the start, unless it is leaving
    const startTimer = (id) => {
      if (!isShown({ id })) return;
      const alert = alertMap.get(id);
      clearTimeout(alert.timer);
      alert.timer = setTimeout(() => remove({ id }), deleteAfterDuration);
    };

    // Out of the list, at once
    const drop = (id) => {
      stopTimer(id);
      alertMap.delete(id);
      const idx = messagesState.val.findIndex((message) => message.id === id);
      if (idx != -1) {
        messagesState.val.splice(idx, 1);
      }
    };

    // The alert leaves with an animation, out of reach of the keyboard and of
    // the readers meanwhile; out of the list once it ends. Not drawn yet,
    // without an animation like with reduced motion, or if it never ends: at
    // once, or after a while.
    const remove = ({ id }) => {
      if (!isShown({ id })) return;
      const alert = alertMap.get(id);
      const { leavingState, element } = alert;
      if (!element) return drop(id);
      stopTimer(id);
      leavingState.val = true;
      // The same alert: not a newer one with the same id
      const finish = () => alertMap.get(id) === alert && drop(id);
      element.addEventListener("animationend", finish, { once: true });
      setTimeout(finish, 1e3);
      requestAnimationFrame(
        () => element.getAnimations().length == 0 && finish()
      );
    };

    // The id given, to remove it with alert.remove, else its own
    const add = ({ id, Component }) => {
      const message = {
        id: id ?? Math.random().toString(10).split(".")[1],
        Component,
      };
      // Replaced by the alert of the same id
      drop(message.id);

      const shown = messagesState.val.filter(isShown);
      if (shown.length >= limit) {
        remove({ id: shown[0].id });
      }

      alertMap.set(message.id, { leavingState: bau.state(false) });
      messagesState.val.push(message);
      startTimer(message.id);
    };

    // Read at its pace: the timer waits while the pointer is on the alert or
    // the focus in it. Its Component gets onRemove, for a Close button.
    const AlertItem = (message) => {
      const { id } = message;
      const alert = alertMap.get(id);
      const { leavingState } = alert;
      const onRemove = () => remove({ id });
      return div(
        {
          class: () => [styles.item, leavingState.val && styles.leaving],
          inert: () => leavingState.val,
          onclick: onRemove,
          onkeydown: (event) => {
            event.key == "Escape" && onRemove();
          },
          onmouseenter: () => stopTimer(id),
          onmouseleave: () => startTimer(id),
          // Unlike focus and blur, focusin and focusout bubble up from inside
          // addEventListener: the DOM has no onfocusin property
          // No removeEventListener: collected with the element, once dropped
          bauCreated: ({ element }) => {
            alert.element = element;
            element.addEventListener("focusin", () => stopTimer(id));
            element.addEventListener("focusout", () => startTimer(id));
          },
        },
        message.Component({ onRemove })
      );
    };

    const onAdd = (event) => add(event.detail);
    const onRemove = (event) => remove(event.detail);

    return div(
      {
        // The alerts are read when they appear; Alert, role alert, at once
        "aria-live": "polite",
        // Listening from its creation, until it leaves the page
        bauCreated: () => {
          document.addEventListener("alert.add", onAdd);
          document.addEventListener("alert.remove", onRemove);
        },
        bauUnmounted: () => {
          document.removeEventListener("alert.add", onAdd);
          document.removeEventListener("alert.remove", onRemove);
          alertMap.forEach(({ timer }) => clearTimeout(timer));
          alertMap.clear();
        },
        class: [styles.stack, options?.class, props.class],
      },
      bau.loop(messagesState, div(), AlertItem)
    );
  };
};
