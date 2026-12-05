# The main hooks

The hooks found in most React apps, and those of React 18 and 19, a file each: the problem the
hook solves and its use cases, then a React example and its Bau.js way. Part of the [React to
Bau.js skill](../SKILL.md).

- [useState](hook-useState.md): A value that changes, and renders the component again when it does.
- [useEffect](hook-useEffect.md): Code run after a render, when one of its dependencies changed.
- [useContext](hook-useContext.md): A value given by a Provider to all the components below it.
- [useRef](hook-useRef.md): A reference to an element, or a value kept between renders without
  rendering again.
- [useReducer](hook-useReducer.md): A state changed by actions, through a reducer function.
- [useMemo](hook-useMemo.md): A value computed from others, kept between renders until they change.
- [useCallback](hook-useCallback.md): The same function between renders, so that a memoized child
  does not render again.
- [useLayoutEffect](hook-useLayoutEffect.md): Code run after the DOM is updated, before the paint,
  to measure an element.
- [useId](hook-useId.md): A unique id, stable between renders, to link a label to its input.
- [useSyncExternalStore](hook-useSyncExternalStore.md): A value from outside React that can change.
- [useImperativeHandle](hook-useImperativeHandle.md): Functions given to the parent through a ref,
  to drive a child.
- [useTransition](hook-useTransition.md): An update marked as not urgent, with its `isPending`.
- [useDeferredValue](hook-useDeferredValue.md): An old value shown while a heavy part renders the
  new one.
- [useOptimistic](hook-useOptimistic.md): The result of an action shown before the server confirms
  it.
- [useActionState](hook-useActionState.md): The result of a form action, and whether it is pending.
- [useFormStatus](hook-useFormStatus.md): The status of the form a component is in, without props.
- [use](hook-use.md): The value of a promise, read while rendering, with `Suspense`.
- [useInsertionEffect](hook-useInsertionEffect.md): Styles inserted before the layout is read, for
  CSS-in-JS libraries.
- [useEffectEvent](hook-useEffectEvent.md): A function an effect calls to read the latest values,
  without depending on them.
- [useDebugValue](hook-useDebugValue.md): A label for a custom hook in React DevTools.

## Custom hooks

The hooks an app writes itself become plain functions returning states: the rules are in
[custom-hooks.md](custom-hooks.md). The most common, a file each:

- [useFetch](hook-useFetch.md): Data loaded from a URL, with its loading and error states.
- [useLocalStorage](hook-useLocalStorage.md): A state saved in the browser, kept across reloads.
- [useDebounce](hook-useDebounce.md): A value that follows another once it stops changing.
- [useMediaQuery](hook-useMediaQuery.md): Whether a media query matches, kept up to date.
- [useOnClickOutside](hook-useOnClickOutside.md): A handler called on a click outside an element.
