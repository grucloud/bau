export default function (context) {
  const { bau, css } = context;
  const { ul, li } = bau.tags;

  const className = css`
    margin: 1rem;
    border: 2px dotted grey;
    list-style: none;
    padding: 0;
    & li {
      cursor: move;
    }
  `;

  const findBelow = (event) => {
    let _elemBelow = null;
    let _index = 0;
    const ulEl = event.target.closest("ul");
    [...ulEl.querySelectorAll("li:not(.dragging)")].some((el) => {
      const rect = el.getBoundingClientRect();
      // Dropped above the middle of this item: insert before it
      if (rect.y + rect.height / 2 > event.clientY) {
        _elemBelow = el;
        return true;
      } else {
        _index++;
      }
    });
    return { belowEl: _elemBelow, index: _index };
  };

  function ListDropDrop(props) {
    const { items, renderItem } = props;

    const itemsState = bau.state(items);

    const ondragstart = (event) => {
      console.log("dragstart id", event.target, "clientY", event.clientY);
      event.target.classList.add("dragging");
      event.dataTransfer.setData("text/plain", event.target.id);
      event.dataTransfer.effectAllowed = "move";
      // Hidden once the browser took its picture for the drag. With opacity,
      // not visibility: a focused input in the card keeps the focus
      setTimeout(() => {
        event.target.style.opacity = "0";
      }, 0);
    };

    const ondragover = (event) => {
      event.preventDefault();
    };

    const ondragend = (event) => {
      event.target.classList.remove("dragging");
      // Show the item again: dropped in the list, its element is moved, not
      // rendered again
      event.target.style.opacity = "";
    };

    const ondrop = (event) => {
      event.preventDefault();
      const id = event.dataTransfer.getData("text/plain");
      const { index } = findBelow(event);
      const draggedIndex = itemsState.val.findIndex((item) => item.id == id);
      const toMove = itemsState.val[draggedIndex];
      itemsState.val.splice(draggedIndex, 1);
      itemsState.val.splice(index, 0, toMove);
    };

    return bau.loop(
      itemsState,
      ul({ class: className, ondragover, ondragend, ondrop }),
      (item) =>
        li(
          {
            id: item.id,
            draggable: true,
            ondragstart,
          },
          renderItem(item)
        )
    );
  }

  return { ListDropDrop };
}
