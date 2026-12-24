import {
  all,
  and,
  callProp,
  eq,
  first,
  get,
  gt,
  identity,
  isEmpty,
  not,
  or,
  pipe,
  set,
  some,
  switchCase,
  tap,
  unless,
} from "riocuru";

import { isAt, matchAt, readAll, readFirst, readMatch } from "./cursor.js";
import { isPunctuation, isSpace } from "./text.js";

// The links without markup of GitHub: www.a.com, https://a.com and me@a.com

export const toLink = ({ prefix = "", value }) => ({
  type: "link",
  url: `${prefix}${value}`,
  children: [{ type: "text", value }],
});

// The punctuation at the end of a link is not in the link
const TRAIL = `(?:[!"')*,.:;?_~]|&[A-Za-z]+;|\\](?![(\\[\\s]|$))*(?:[<\\s]|$|\\](?:[(\\[\\s]|$))`;

const PUNCTUATION = "\\p{P}!-/:-@[-`{-~";

const hasUnderscore = callProp("includes", "_");

const isDomain = and(
  (domain) => /[^._]/.test(domain),
  pipe(callProp("split", "."), callProp("slice", -2), not(some(hasUnderscore)))
);

const readValidDomain = pipe(
  readMatch({
    regex: new RegExp(`(?:(?!${TRAIL})[._]|[^\\s${PUNCTUATION}]|-)+`, "yu"),
    toValues: ([domain]) => ({ domain }),
  }),
  switchCase(and(Boolean, pipe(get("domain", ""), isDomain)), identity, null)
);

const isTrail = matchAt(new RegExp(TRAIL, "y"));
const isPairClosed = and(isAt(")"), gt(get("depth"), 0));
const isPathEnd = and(not(isPairClosed), isTrail);

const pathPart = matchAt(/[^\s()!"&'*,.:;<?\]_~]+|[^]/y);

const DEPTHS = { "(": 1, ")": -1 };

const takePathPart = pipe(
  all({ cursor: identity, part: pipe(pathPart, first) }),
  tap(({ cursor, part }) => {
    cursor.position += part.length;
    cursor.depth += DEPTHS[part] ?? 0;
  })
);

function* takePath(cursor) {
  while (!isPathEnd(cursor)) {
    yield takePathPart(cursor);
  }
}

const readPath = pipe(set("depth", 0), tap(pipe(takePath, Array.from)));

const charBefore = ({ text, position }) => text.at(position - 1);

const isFirst = eq(get("position"), 0);

const matches = (regex) => (char) => regex.test(char);

const isAfter = (regex) => or(isFirst, pipe(charBefore, matches(regex)));

const readWhen = ({ test, read }) => switchCase(test, read, null);

const withLink =
  ({ read, prefix }) =>
  (cursor) =>
    pipe(
      cursor,
      read,
      unless(isEmpty, ({ position }) => ({
        ...cursor,
        node: toLink({
          prefix,
          value: cursor.text.slice(cursor.position, position),
        }),
        position,
      }))
    );

const isEmailDomain = and(callProp("includes", "."), (domain) =>
  /[A-Za-z]$/.test(domain)
);

const readEmail = pipe(
  readMatch({
    regex: /[A-Za-z0-9+\-._]+@((?:[-_A-Za-z0-9]|\.(?=[A-Za-z0-9]))+)/y,
    toValues: ([, domain]) => ({ domain }),
  }),
  switchCase(
    and(Boolean, pipe(get("domain", ""), isEmailDomain)),
    identity,
    null
  )
);

// The link at a position, or null
export const readAutolink = readFirst([
  readWhen({
    test: isAfter(/[^A-Za-z0-9+\-._/]/),
    read: withLink({ read: readEmail, prefix: "mailto:" }),
  }),
  readWhen({
    test: isAfter(/[(*_[\]~\s]/),
    read: withLink({
      read: readAll([
        // It only looks at www, which is in the domain
        readMatch({ regex: /(?=www\.[^])/iy }),
        readValidDomain,
        readPath,
      ]),
      prefix: "http://",
    }),
  }),
  readWhen({
    test: isAfter(/[^A-Za-z]/),
    read: withLink({
      read: readAll([
        readMatch({
          regex: new RegExp(
            `https?://(?![\\s\\0-\\x1F\\x7F${PUNCTUATION}]|$)`,
            "iyu"
          ),
        }),
        readValidDomain,
        readPath,
      ]),
    }),
  }),
]);
