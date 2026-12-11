export default function (context, options = {}) {
  const { bau, window } = context;
  const { div } = bau.tags;
  const noop = () => undefined;

  function Animate(
    { animationHide = noop, animationShow = noop, ...props },
    child
  ) {
    return div(
      {
        class: ["animate", options?.class, props.class],
        bauChildMutated: ({ record, element }) => {
          // Removed Nodes
          [...record.removedNodes].forEach((childNode) => {
            // Only elements can be animated, skip text and comment nodes
            if (childNode.nodeType !== 1) return;
            if (!animationHide() || childNode.getAttribute("cloned")) return;
            const nodeCloned = childNode.cloneNode(true);
            window.requestAnimationFrame(() => {
              nodeCloned.setAttribute("cloned", true);
              // A picture leaving: not reached by the keyboard or the readers
              nodeCloned.inert = true;
              nodeCloned.style.top = 0;
              nodeCloned.style.left = 0;
              nodeCloned.style.width = childNode.getAttribute("width");
              nodeCloned.style.height = childNode.getAttribute("height");
              nodeCloned.style.position = "absolute";
              nodeCloned.style.animation = animationHide();
              record.target.appendChild(nodeCloned);
              nodeCloned.addEventListener("animationend", () =>
                nodeCloned.parentNode?.removeChild(nodeCloned)
              );
            });
          });
          // Added Nodes
          [...record.addedNodes].forEach((childNode) => {
            if (childNode.nodeType !== 1) return;
            if (childNode.getAttribute("cloned")) return;
            window.requestAnimationFrame(() => {
              element.style.position = "relative";
              const rect = childNode.getBoundingClientRect();
              childNode.setAttribute("width", rect.width + "px");
              childNode.setAttribute("height", rect.height + "px");
              if (animationShow()) {
                childNode.style.animation = animationShow();
                const animationEndHandler = () => {
                  childNode.removeEventListener(
                    "animationend",
                    animationEndHandler
                  );
                  childNode.style.animation = "";
                };
                childNode.addEventListener("animationend", animationEndHandler);
              }
            });
          });
        },
        ...props,
      },
      child
    );
  }

  return { Animate };
}
