# Derived states and side effects: bau.derive

`bau.derive` creates a state whose value is computed from other states. When one of them changes,
the value is computed again. `bau.derive` also handles _side effects_.

```js
const myState = bau.state("");
const derivation = () => {
  // Runs again when myState changes, e.g. myState.val = "My next text"
  return myState.val.length < 2;
};

const myDerivedState = bau.derive(derivation);

console.log(myDerivedState.val); // true: "" is shorter than 2 characters
myState.val = "my text";
console.log(myDerivedState.val); // false
```

The derived value is up to date as soon as the state changes; the DOM that shows it is updated
once the code that changed the state returns, before the next paint.

> For Vue developers, `bau.derive` is the equivalent of
> [computed](https://vuejs.org/guide/essentials/computed.html).

Like a [reactive function](reactivity.md#reactive-function), the derivation records the states it
reads on every run: a state read behind a condition is recorded once the condition is true.

Two rules:

1. Do not write to _myDerivedState_. TypeScript prevents it: its type is read-only.

   ```js
   myDerivedState.val = false; // DON'T
   ```

2. Do not write, inside the derivation, to a state it reads. Bau doesn't loop forever: a state
   written by the derivation is left out of its dependencies. So the derivation no longer runs
   when that state changes:

   ```js
   const countState = bau.state(0);

   // DON'T: reads and writes countState
   bau.derive(() => {
     countState.val = countState.val + 1;
   });
   console.log(countState.val); // 1

   countState.val = 10; // the derivation does not run again
   console.log(countState.val); // 10
   ```

   Return the computed value instead, and read it from the derived state:

   ```js
   const countState = bau.state(0);
   const nextState = bau.derive(() => countState.val + 1);

   countState.val = 10;
   console.log(nextState.val); // 11
   ```

A derivation is never unsubscribed: create it once, in a component factory or a store, not in a
function that runs on every render.

The derivation is given its previous value, `undefined` on the first run. When it throws, the error
goes to the `onError` of `Bau({ onError })`, `console.error` by default, and the derived state
keeps its previous value; it is computed again when a state read before the throw changes. Read
the states first: a derivation that throws before reading any never runs again.

```js
const text = bau.state('{"a":1}');
const parsed = bau.derive(() => JSON.parse(text.val));
text.val = "{bad"; // logged; parsed.val is still { a: 1 }
text.val = '{"a":2}'; // parsed.val is { a: 2 }
```

## Use cases

The examples below use these tags:

```js
const { section, input, button } = bau.tags;
```

### Enable or disable a button

The button is disabled while the input has fewer than 2 characters:

```js
const TestDerived = () => {
  const inputState = bau.state("");
  const buttonDisabledState = bau.derive(() => inputState.val.length < 2);

  return section(
    "Test Derived",
    input({
      placeholder: "Enter username",
      value: inputState,
      oninput: ({ target }) => (inputState.val = target.value),
    }),
    button(
      {
        disabled: buttonDisabledState,
        onclick: () => {
          /* do stuff */
        },
      },
      "Login",
    ),
  );
};
```

### Derive a value or an array from an array

In the [todoapp](../../../../examples/todoapp) example, the number of completed todos and the list
of the todos shown are derived from the todos:

```js
const nowShowingState = bau.state("all");
const todosState = bau.state([]);

// The number of completed todos
const completedCountState = bau.derive(
  () => todosState.val.filter(({ completed }) => completed).length,
);

// The todos shown: all, active or completed
const todosShowingState = bau.derive(() =>
  todosState.val.filter(showTodos(nowShowingState.val)),
);
```

### Side effects

`bau.derive` also runs side effects when states change. The returned state is not used:

```js
const inputState = bau.state("");
bau.derive(() => {
  console.log("inputState: ", inputState.val);
});
```

The function runs when `bau.derive` is called, then on every change of the states it reads.

> For React developers, `bau.derive` is similar to
> [useEffect](https://react.dev/reference/react/useEffect), without a list of dependencies: they
> are recorded when the function runs.
