# Effects and refs

useEffect, useLayoutEffect and useRef. Part of the [React to Bau.js skill](../SKILL.md).

## useEffect

A `useEffect` runs code when a state changes, updates the DOM, subscribes on mount, or fetches
data: each has its own way, in [hook-useEffect.md](hook-useEffect.md).

## useLayoutEffect

`bauMounted` runs when the element is added to the document, before the paint: to measure it. See
[hook-useLayoutEffect.md](hook-useLayoutEffect.md).

## useRef

A component does not keep its own element: a handler gets it from its event. A value that is not
rendered is a `let` in the factory. See [hook-useRef.md](hook-useRef.md).
