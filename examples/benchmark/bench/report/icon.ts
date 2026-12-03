import { ICONS } from "../icons.ts";
import type { Framework } from "./model.ts";

// The icon of a framework, in its color (currentColor), and its name with
// its icon
export default function icon({ bau }) {
  const { span, small } = bau.tags;
  const svgTags = bau.tagsNS("http://www.w3.org/2000/svg");
  const { svg, path } = svgTags;

  const Icon = (name: string) => {
    const icon = ICONS[name];
    if (!icon) return "";
    return svg(
      { class: "icon", viewBox: "0 0 24 24", "aria-hidden": "true" },
      icon.path
        ? path({ fill: "currentColor", d: icon.path })
        : icon.shapes!.map(([tag, props]) => svgTags[tag](props))
    );
  };

  const Named = ({ name, title }: Framework) => [Icon(name), span(title)];
  // With its version, in small, on the line of the name
  const NamedVersion = ({ name, title, version }: Framework) => [
    Icon(name),
    span(
      { class: "name" },
      title,
      ...(version ? [small({ class: "version" }, version)] : [])
    ),
  ];

  return { Icon, Named, NamedVersion };
}
