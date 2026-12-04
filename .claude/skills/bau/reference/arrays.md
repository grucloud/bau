# Arrays: bau.loop

How to display an array state, and update the DOM when the array changes.

The examples below use these tags:

```js
const { article, h1, form, input, button, ul, li, table, tbody, tr, td } =
  bau.tags;
```

## Creation

```js
// An empty array
const todosState = bau.state([]);

// With initial items
const todosState = bau.state([{ label: "a1" }, { label: "b1" }]);
```

## Mutation

Use the standard JavaScript array methods on `todosState.val`, the array itself:

1. Append items at the end: `push`

   ```js
   todosState.val.push({ label: "my-label" });
   todosState.val.push({ label: "my-label" }, { label: "other-label" });
   ```

2. Remove the last item: `pop`

   ```js
   todosState.val.pop();
   ```

3. Prepend items at the beginning: `unshift`

   ```js
   todosState.val.unshift({ label: "my-label" });
   ```

4. Remove the first item: `shift`

   ```js
   todosState.val.shift();
   ```

5. Remove items at an index, and add items there: `splice`

   ```js
   // Remove the third item
   todosState.val.splice(2, 1);
   // Replace the second item with two new ones
   todosState.val.splice(1, 1, { label: "x" }, { label: "y" });
   ```

6. Replace an item, or change one of its properties

   ```js
   todosState.val[0] = { label: "first" };
   todosState.val[0].label = "first again";
   ```

7. Reorder: `sort` and `reverse`

   ```js
   todosState.val.sort((a, b) => a.label.localeCompare(b.label));
   ```

8. Replace the whole array

   ```js
   todosState.val = [{ label: "new list" }];
   ```

## Render a list: bau.loop

`bau.loop(arrayState, container, renderItem)` renders each item of the array into the container,
and returns the container.

`renderItem(item, index)` returns the element of an item. When the array changes, `bau.loop`
applies the change to the DOM: a `push` appends an element, a `splice` removes and inserts
elements, a change of an item renders that item again. The other items are not rendered again.

In the two examples below, a form adds the text typed to the array. The text of the input is a
state, emptied once the item is added.

### With ul and li

```js
const TestLoopUl = () => {
  const arrayState = bau.state([]);
  const textState = bau.state("");
  const renderItem = (value, index) => li(index, " ", value);

  const onsubmit = (event) => {
    event.preventDefault();
    arrayState.val.push(textState.val);
    textState.val = "";
  };

  return article(
    h1("Loop with ul and li"),
    form(
      { onsubmit },
      input({
        autofocus: true,
        placeholder: "Enter text",
        value: textState,
        oninput: ({ target }) => (textState.val = target.value),
      }),
      button("Add"),
    ),
    bau.loop(arrayState, ul(), renderItem),
  );
};
```

### With table, tbody, tr and td

```js
const TestLoopTable = () => {
  const arrayState = bau.state([]);
  const textState = bau.state("");
  const renderItem = (value, index) => tr(td(index), td(value));

  const onsubmit = (event) => {
    event.preventDefault();
    arrayState.val.push(textState.val);
    textState.val = "";
  };

  return article(
    h1("Loop with table, tbody, tr and td"),
    form(
      { onsubmit },
      input({
        placeholder: "Enter text",
        value: textState,
        oninput: ({ target }) => (textState.val = target.value),
      }),
      button("Add"),
    ),
    table(bau.loop(arrayState, tbody(), renderItem)),
  );
};
```

`index` is the index of the item when its element is rendered. After an `unshift` or a `splice`,
the elements of the items that moved are not rendered again, so an index shown in them can be out
of date. To show positions, render from a reactive function instead, or use a CSS counter.

### A reactive function

A [reactive function](reactivity.md#reactive-function) that maps the array also works, and
renders the whole list on every change. It is the simplest choice for a short list, or for a list
derived from other states:

```js
const TodoList = () => ul(() => todosState.val.map((todo) => li(todo.label)));
```

## Examples

Examples that display arrays:

- [todo list minimal](../../../../examples/todo-minimal)
- [TodoMVC](../../../../examples/todoapp)
- [benchmark](../../../../examples/benchmark)
