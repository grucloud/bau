# Conditional rendering

How to render an element depending on a state. Each pattern is a
[reactive function](reactivity.md#reactive-function), or a reactive property.

The examples below use these tags:

```js
const { article, section, h1, div, p, button } = bau.tags;
```

## Logical &&

`condition && element` renders the element when the condition is true, and nothing otherwise:

```js
const TestConditionalAnd = () => {
  const showState = bau.state(true);
  return section(
    h1("Logical &&"),
    button({ onclick: () => (showState.val = !showState.val) }, "Toggle"),
    p(() => showState.val && "ON"),
  );
};
```

## Ternary operator

`condition ? a : b` renders one element or the other:

```js
const TestConditionalTernary = () => {
  const showState = bau.state(true);
  return section(
    h1("Conditional with a ternary operator"),
    button({ onclick: () => (showState.val = !showState.val) }, "Toggle"),
    () => (showState.val ? p("ON") : p("OFF")),
  );
};
```

## if else

A reactive function can hold any JavaScript, such as `if` and `else`:

```js
const TestConditionalIfElse = () => {
  const showState = bau.state(true);
  return section(
    h1("Conditional with if else"),
    button({ onclick: () => (showState.val = !showState.val) }, "Toggle"),
    () => {
      if (showState.val) {
        return p("ON");
      } else {
        return p("OFF");
      }
    },
  );
};
```

## A map as an enum

An object maps a name to a component:

```js
const UserView = () => div("User View");
const AdminView = () => div("Admin View");

const viewMap = {
  user: UserView,
  admin: AdminView,
};

const TestConditionalMap = () => {
  const showViewState = bau.state("user");
  return section(
    h1("Conditional with a map"),
    button({ onclick: () => (showViewState.val = "admin") }, "Admin"),
    button({ onclick: () => (showViewState.val = "user") }, "User"),
    () => viewMap[showViewState.val](),
  );
};
```

## style: "display:none"

The element stays in the DOM but is taken out of the layout, with the CSS property _display_ set
to _none_. Unlike the patterns above, the element is not created again: it keeps its state, such
as the text typed in an input.

```js
const TestConditionalDisplayNone = () => {
  const hideState = bau.state(false);
  return section(
    h1('Conditional with style: "display:none"'),
    button({ onclick: () => (hideState.val = !hideState.val) }, "Toggle"),
    p({ style: () => (hideState.val ? "display:none" : "") }, "ON"),
  );
};
```

## style: "visibility:hidden"

The element is hidden with the CSS property _visibility_ set to _hidden_. It keeps its place in
the layout.

```js
const TestConditionalVisibilityHidden = () => {
  const hideState = bau.state(false);
  return article(
    h1('Conditional with style: "visibility:hidden"'),
    button({ onclick: () => (hideState.val = !hideState.val) }, "Toggle"),
    p({ style: () => (hideState.val ? "visibility:hidden" : "") }, "ON"),
  );
};
```

## The hidden attribute

The `hidden` attribute does the same as `display:none`, with a state:

```js
const TestConditionalHidden = () => {
  const hideState = bau.state(false);
  return section(
    button({ onclick: () => (hideState.val = !hideState.val) }, "Toggle"),
    p({ hidden: hideState }, "ON"),
  );
};
```
