# Event handling

An event handler is a property named after the native DOM event handler: `onclick`, `oninput`,
`onkeyup`, `onchange`, `onsubmit` and so on. It receives the native event.

The examples below use these tags:

```js
const {
  article,
  section,
  h1,
  div,
  form,
  label,
  button,
  input,
  select,
  option,
} = bau.tags;
```

## Button

### onclick inline

`onclick` is called when the button is clicked. Here the function is written inline:

```js
const TestButtonClickInline = () =>
  section(
    h1("Button onclick inline"),
    button(
      {
        onclick: (event) => {
          alert("Clicked");
        },
      },
      "Click me",
    ),
  );
```

### onclick function

The handler can be a function of its own:

```js
const TestButtonClickMethod = () => {
  const buttonOnclick = (event) => {
    alert("Clicked");
  };

  return section(
    h1("Button onclick method"),
    button({ onclick: buttonOnclick }, "Click me"),
  );
};
```

### onclick curried

Prefer currying when a handler needs extra parameters: `say` takes a message and returns an
`onclick` handler directly (`onclick: say("Hello")`), avoiding `(event) => say({ message, event })`
and an extra wrapper object allocation on every event:

```js
const TestButtonClickMethodCurried = () => {
  const say = (message) => (event) => {
    alert(`Clicked ${message}`);
  };

  return section(
    h1("Button onclick method curried"),
    button({ onclick: say("Hello") }, "Say hello"),
    button({ onclick: say("Bye") }, "Say bye"),
  );
};
```

## Input

### oninput with bau.state

A state holds the text of the input. The button reads it from `inputState.val`:

```js
const TestInputOninput = () => {
  const inputState = bau.state("");

  return article(
    h1("Input oninput with bau.state"),
    input({
      placeholder: "Enter username",
      value: inputState,
      oninput: ({ target }) => (inputState.val = target.value),
    }),
    button({ onclick: () => alert(inputState.val) }, "Login"),
  );
};
```

### A form, without bau.state

The input keeps what the user typed: no state is needed to read it once, when the form is
submitted. The form is submitted by the button or by the Enter key; `onsubmit` reads the fields
by their name from `form.elements`:

```js
const TestFormOnsubmit = () => {
  const onsubmit = (event) => {
    event.preventDefault();
    const { username } = event.currentTarget.elements;
    alert(username.value);
  };

  return article(
    h1("A form, without bau.state"),
    form(
      { onsubmit },
      input({
        name: "username",
        placeholder: "Enter username",
        required: true,
      }),
      button("Login"),
    ),
  );
};
```

Do not keep the input in a variable to read its value from another handler: the handler gets what
it needs from its event.

### Checkbox

A state holds whether the checkbox is checked:

```js
const TestInputCheckboxOninput = () => {
  const checkedState = bau.state(false);

  return article(
    h1("Input checkbox oninput with bau.state"),
    input({
      type: "checkbox",
      checked: checkedState,
      oninput: ({ target }) => (checkedState.val = target.checked),
    }),
    div("Is checked: ", () => (checkedState.val ? "Checked" : "Not Checked")),
  );
};
```

### Radio buttons

A state holds the value of the selected radio button:

```js
const TestInputRadio = () => {
  const choiceState = bau.state("one");
  const oninput = ({ target }) => (choiceState.val = target.value);

  return article(
    h1("Input radio"),
    input({
      type: "radio",
      id: "one",
      name: "radio",
      value: "one",
      checked: true,
      oninput,
    }),
    label({ for: "one" }, "One"),
    input({ type: "radio", id: "two", name: "radio", value: "two", oninput }),
    label({ for: "two" }, "Two"),
    div("Choice: ", choiceState),
  );
};
```

## Select

A select signals a change with `onchange`:

```js
const TestSelect = () => {
  const selectState = bau.state("volvo");

  const onchange = ({ target }) => (selectState.val = target.value);

  return article(
    h1("Select"),
    label({ for: "cars" }, "Choose a car: "),
    select(
      { name: "cars", id: "cars", onchange },
      option({ value: "audi" }, "Audi"),
      option({ value: "volvo", selected: true }, "Volvo"),
      option({ value: "saab" }, "Saab"),
    ),
    div("Selected: ", selectState),
  );
};
```

## TypeScript

The handlers are typed: the event of `oninput` is an `InputEvent`, and its `target` is the element
itself, so `target.value` needs no cast.

```ts
input({
  oninput: ({ target }) => (inputState.val = target.value), // target: HTMLInputElement
});
```
