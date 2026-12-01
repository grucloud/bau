# Event Handling

An event handler is a property named after the native DOM event handler: `onclick`, `oninput`, `onkeyup`, `onchange` and so on. It receives the native event.

The examples below use these tags:

```js
const { article, section, h1, div, label, button, input, select, option } =
  bau.tags;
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
      "Click me"
    )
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
    button({ onclick: buttonOnclick }, "Click me")
  );
};
```

### onclick curried

`say` takes a message and returns an `onclick` handler:

```js
const TestButtonClickMethodCurried = () => {
  const say = (message) => (event) => {
    alert(`Clicked ${message}`);
  };

  return section(
    h1("Button onclick method curried"),
    button({ onclick: say("Hello") }, "Say hello"),
    button({ onclick: say("Bye") }, "Say bye")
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
    button({ onclick: () => alert(inputState.val) }, "Login")
  );
};
```

### onkeyup without bau.state

The input element is kept in a variable, _inputEl_, and the handlers read its value:

```js
const TestInputOnkeyupElement = () => {
  const inputEl = input({
    placeholder: "Enter username",
    onkeyup: ({ key }) => {
      if (key == "Enter") {
        alert(inputEl.value);
      }
    },
  });

  return article(
    h1("Input onkeyup without bau.state"),
    inputEl,
    button({ onclick: () => alert(inputEl.value) }, "Login")
  );
};
```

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
    div("Is checked: ", () => (checkedState.val ? "Checked" : "Not Checked"))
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
    div("Choice: ", choiceState)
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
      option({ value: "saab" }, "Saab")
    ),
    div("Selected: ", selectState)
  );
};
```

## TypeScript

The handlers are typed: the event of `oninput` is an `InputEvent`, and its `target` is the element itself, so `target.value` needs no cast.

```ts
input({
  oninput: ({ target }) => (inputState.val = target.value), // target: HTMLInputElement
});
```
