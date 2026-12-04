# Reactivity: bau.state

`bau.state` creates a reactive state, built on a JavaScript Proxy: Bau intercepts the changes of
the state and updates the DOM that depends on it.

> For Vue developers, `bau.state` is the equivalent of
> [ref](https://vuejs.org/guide/essentials/reactivity-fundamentals.html).

The examples below use these tags:

```js
const { article, h1, p, div, span, button } = bau.tags;
```

## Creation

```js
const myBoolState = bau.state(false);
const myNumberState = bau.state(1);
const myStringState = bau.state("foo");
const myArrayState = bau.state(["foo", "bar"]);
const myObjectState = bau.state({ name: "Freddy", rank: 2 });
```

## Read and write

The value is read and written with the `val` property.

```js
const myStringState = bau.state("foo");
// Read
console.log(myStringState.val); // "foo"
// Write
myStringState.val = "bar";
// Read
console.log(myStringState.val); // "bar"
```

### Object

The properties of an object state are reactive too:

```js
const myObjectState = bau.state({ score: 0, rank: 2 });
// Read
console.log(myObjectState.val.rank); // 2
// Write
myObjectState.val.rank = 3;
// Read
console.log(myObjectState.val.rank); // 3
```

### Array

See [arrays.md](arrays.md).

## Reactive state

A state given as a child of an element is reactive: the text follows its value.

### Reactive number

_counterState_ holds a number and is placed inside a _div_:

```js
const TestReactiveStateNumber = () => {
  const counterState = bau.state(0);
  return article(
    h1("State Number"),
    button({ onclick: () => counterState.val++ }, "Increment"),
    div(counterState),
  );
};
```

### Reactive string

_messageState_ holds a string and is placed inside a _span_. When the _button_ is clicked, the
value of _messageState_ changes, and so does the text of the _span_:

```js
const TestReactiveStateString = () => {
  const messageState = bau.state("Ciao");
  return article(
    h1("State String"),
    button(
      { onclick: () => (messageState.val = `${messageState.val} Bello`) },
      "Add Bello",
    ),
    span(messageState),
  );
};
```

### A state among other children

Prefer a state as a child, between strings, to a function building a template string: only the
text of the state is updated.

```js
// Prefer
p("Clicked ", counterState, " times");
// Rather than
p(() => `Clicked ${counterState.val} times`);
```

## Reactive function

A function can be placed in the element tree. Bau records the states it reads; when one of them
changes, the function runs again and its result replaces the previous one. It can return an
element, a string, an array of them, or nothing (`false`, `null`, `undefined`, `""`).

```js
const TestReactiveFunction = () => {
  const showState = bau.state(true);
  return article(
    h1("Reactive Function"),
    button({ onclick: () => (showState.val = !showState.val) }, () =>
      showState.val ? "HIDE" : "SHOW",
    ),
    () => showState.val && "Stuff to show",
  );
};
```

The states are recorded on every run, not only the first one. In the next example, _textState_ is
not read while _showState_ is false; it is recorded once _showState_ becomes true:

```js
const TestConditionalDependency = () => {
  const showState = bau.state(false);
  const textState = bau.state("Hello");
  return p(() => (showState.val ? textState.val : ""));
};
```

A function only reads the states it needs: everything it reads makes it run again. Keep the
creation of a large component out of a function that reads a frequently changing state.

Reading `.val` outside a reactive function, in the plain code of a component, reads the value
once and subscribes to nothing.

## Reactive property

A state or a function can be given as a property.

### A state as a property

```js
const TestReactiveDisabled = () => {
  const disabledState = bau.state(true);
  return article(
    button(
      { onclick: () => (disabledState.val = !disabledState.val) },
      "Toggle",
    ),
    button({ disabled: disabledState }, "Save"),
  );
};
```

### style property

The style property is reactive when it is a function:

```js
const TestReactiveStyle = () => {
  const colorState = bau.state(false);

  return article(
    h1("Reactive style"),
    div(
      {
        style: () => (colorState.val ? "color:red;" : ""),
      },
      button(
        { onclick: () => (colorState.val = !colorState.val) },
        "Click to change the style",
      ),
      p("My Text"),
    ),
  );
};
```

### class property

The class property is reactive when it is a function. First, define a class in your CSS file:

```css
/* Your CSS file */
.active {
  color: green;
  border-bottom: 2px dashed green;
}
```

When the button is clicked, the class toggles between none and _active_:

```js
// Your JavaScript file
const TestReactiveClass = () => {
  const colorState = bau.state(false);

  return article(
    h1("Reactive class"),
    div(
      {
        class: () => (colorState.val ? "active" : ""),
      },
      button(
        { onclick: () => (colorState.val = !colorState.val) },
        "Click to change the class",
      ),
      p("My Text"),
    ),
  );
};
```

The class can also be an array; the empty values are left out:

```js
div({ class: () => ["card", colorState.val && "active"] });
```

## When the DOM is updated

A state changes at once. The DOM is updated in a microtask, once the code that changed the states
returns, before the next paint: several changes in a row update the DOM once. A state changed by
a render, while the DOM is being updated, is applied at the next frame: a render that changes a
state each time cannot block the page.

An element updates only while it is in the document. Bau drops the bindings of the elements
removed from the document, so that they can be garbage collected.
