const PROP_SLOT = Symbol();

export default function templateFactory({
  document,
  isState,
  subscribeChild,
  getPropKind,
  bindProp,
  writeProp,
}) {
  const prepareProp = (element, key, value, isProp) =>
    value[PROP_SLOT](element, key, isProp);

  const setText = (node, value) => {
    let reactive = isState(value);
    let initial = reactive ? value.rawVal : value;
    node.data = initial == null || initial === false ? "" : initial;
    if (reactive) subscribeChild(node, value);
  };

  const setProp = (node, key, isProp, event, value) => {
    if (value == null) return;
    let kind = getPropKind(value, event);
    kind
      ? bindProp(node, key, value, isProp, kind)
      : writeProp(node, key, isProp, value, false);
  };

  const template = (build) => {
    let parts = new WeakMap();
    let text = (read) => {
      let placeholder = document.createTextNode("");
      parts.set(placeholder, [
        (node, item, index) => setText(node, read(item, index)),
      ]);
      return placeholder;
    };
    // The normal prop setup resolves the setter and records the slot instead
    // of adding a binding to the template element.
    let prop = (read) => ({
      renderProp: prepareProp,
      [PROP_SLOT]: (element, key, isProp) => {
        let slots = parts.get(element);
        if (!slots) parts.set(element, (slots = []));
        let event = key.startsWith("on");
        slots.push((node, item, index) =>
          setProp(node, key, isProp, event, read(item, index))
        );
      },
    });
    let root = build({ text, prop });

    // Compile away subtrees with no slots. Each clone shares this traversal.
    let compile = (node) => {
      let slots = parts.get(node);
      let children = [];
      for (let child = node.firstChild; child; child = child.nextSibling)
        children.push(compile(child));
      while (children.length && !children.at(-1)) children.pop();
      let updateSlots = slots?.[0];
      if (slots && slots.length > 1)
        updateSlots = (node, item, index) => {
          for (let update of slots) update(node, item, index);
        };
      if (!children.length) return updateSlots;

      let last = children.length - 1;
      return (node, item, index) => {
        let child = node.firstChild;
        for (let i = 0; i < last; i++) {
          let next = child.nextSibling;
          children[i]?.(child, item, index);
          child = next;
        }
        children[last](child, item, index);
        updateSlots?.(node, item, index);
      };
    };
    let update = compile(root);
    return (item, index) => {
      let node = root.cloneNode(true);
      update?.(node, item, index);
      return node;
    };
  };
  return { prepareProp, template };
}
