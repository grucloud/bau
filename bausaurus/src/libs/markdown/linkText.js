import {
  all,
  and,
  assign,
  callProp,
  eq,
  every,
  filter,
  filterOut,
  first,
  flatMap,
  get,
  gte,
  isEmpty,
  map,
  not,
  or,
  pipe,
  reduce,
  size,
  switchCase,
} from "riocuru";

import { toLink } from "./autolink.js";
import { isPunctuation, isSpace } from "./text.js";

// The links without markup left in the texts, such as the ones after a "["

const isStart = or(
  eq(get("index"), 0),
  pipe(({ input, index }) => input.at(index - 1), or(isSpace, isPunctuation))
);

const isDomainPart = or(
  isEmpty,
  and(not(callProp("includes", "_")), (part) => /[a-zA-Z\d]/.test(part))
);

const isDomain = pipe(
  callProp("split", "."),
  and(gte(size, 2), pipe(callProp("slice", -2), every(isDomainPart)))
);

const countOf = (char) => pipe(callProp("split", char), size);

// The number of "(" without their ")"
const countMissing = pipe(
  all({ opening: countOf("("), closing: countOf(")") }),
  ({ opening, closing }) => Math.max(0, opening - closing)
);

const toParentheses = pipe(
  ({ trail, missing }) =>
    trail.match(new RegExp(`^(?:[^)]*\\)){0,${missing}}`)),
  first
);

// The punctuation at the end is not in the link, but the ")" of a pair is
const dropTrail = pipe(
  callProp("match", /^([^]*?)([!"&'),.:;<>?\]}]*)$/),
  ([, url, trail]) => ({ url, trail }),
  assign({ missing: pipe(get("url"), countMissing) }),
  ({ url, ...rest }) => `${url}${toParentheses(rest)}`
);

const isWww = (protocol) => /^www$/i.test(protocol);

const toUrlLink = pipe(
  get("groups"),
  switchCase(
    pipe(get("protocol"), isWww),
    ({ protocol, name, path }) => ({
      prefix: "http://",
      protocol: "",
      domain: `${protocol}${name}`,
      path,
    }),
    all({
      prefix: () => "",
      protocol: get("protocol"),
      domain: get("name"),
      path: get("path"),
    })
  ),
  assign({
    value: pipe(({ domain, path }) => `${domain}${path}`, dropTrail),
  }),
  switchCase(
    and(pipe(get("domain"), isDomain), get("value")),
    pipe(
      ({ prefix, protocol, value }) => ({
        prefix,
        value: `${protocol}${value}`,
      }),
      toLink
    ),
    null
  )
);

const isEmail = and(
  not(({ input, index }) => input.startsWith("/", index - 1)),
  ([, , domain]) => /[^-\d_]$/.test(domain)
);

const toEmailLink = switchCase(
  isEmail,
  pipe(([value]) => ({ prefix: "mailto:", value }), toLink),
  null
);

const toTextNodes = switchCase(
  isEmpty,
  () => [],
  (value) => [{ type: "text", value }]
);

const insertLinks = (text) =>
  pipe(
    reduce(
      ({ nodes, start }, { index, end, link }) => ({
        nodes: [
          ...nodes,
          ...toTextNodes(text.slice(start, index)),
          link,
          ...toTextNodes(
            text.slice(index + first(link.children).value.length, end)
          ),
        ],
        start: end,
      }),
      { nodes: [], start: 0 }
    ),
    ({ nodes, start }) => [...nodes, ...toTextNodes(text.slice(start))]
  );

const splitText =
  ({ regex, toNode }) =>
  ({ value }) =>
    pipe(
      value,
      callProp("matchAll", regex),
      Array.from,
      filter(isStart),
      map(
        all({
          index: get("index"),
          end: ({ index, 0: source }) => index + source.length,
          link: toNode,
        })
      ),
      filterOut(pipe(get("link"), isEmpty)),
      insertLinks(value)
    );

// A link is not inside another one
const mapTexts = (split) =>
  flatMap(
    switchCase(
      eq(get("type"), "text"),
      split,
      or(eq(get("type"), "link"), pipe(get("children"), isEmpty)),
      (node) => [node],
      (node) => [{ ...node, children: mapTexts(split)(node.children) }]
    )
  );

export const linkTexts = pipe(
  mapTexts(
    splitText({
      regex:
        /(?<protocol>https?:\/\/|www(?=\.))(?<name>[-.\w]+)(?<path>[^ \t\n]*)/gi,
      toNode: toUrlLink,
    })
  ),
  mapTexts(
    splitText({
      regex: /([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/g,
      toNode: toEmailLink,
    })
  )
);
