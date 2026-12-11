// The saved items, with a filter and a sort

import type { AppContext } from "../context";
import { itemTime } from "../stores/dataStore";
import empty from "./empty";
import { searchTerms } from "./format";
import itemList from "./itemList";

export default function saved(context: AppContext) {
  const { bau, stores } = context;
  const { data } = stores;
  const { div, label, input, select, option } = bau.tags;
  const { Empty } = empty(context);
  const { ItemList } = itemList(context);

  function PageSaved() {
    const filter = bau.state("");
    const sort = bau.state(data.prefs.savedSort);
    const getItems = () => {
      const terms = searchTerms(filter.val);
      const entries = data
        .savedItems()
        .filter(({ item }) => terms.every((term) => `${item.title} ${item.summary}`.toLowerCase().includes(term)));
      entries.sort((a, b) => (sort.val == "saved" ? b.savedAt - a.savedAt : itemTime(b.item) - itemTime(a.item)));
      return entries.map(({ item }) => item);
    };
    return ItemList({
      title: "Saved",
      groupByDay: false,
      getItems: () => (data.marksRev.val, getItems()),
      intro: div(
        { class: "filters" },
        div(
          { class: "field" },
          label({ for: "saved-filter" }, "Search saved"),
          input({
            id: "saved-filter",
            class: "input",
            type: "search",
            placeholder: "Title or text",
            oninput: (event: any) => {
              filter.val = event.target.value;
              data.invalidateList();
            },
          }),
        ),
        div(
          { class: "field" },
          label({ for: "saved-sort" }, "Sort by"),
          select(
            {
              id: "saved-sort",
              class: "input",
              onchange: (event: any) => {
                sort.val = event.target.value;
                data.setPrefs({ savedSort: event.target.value });
                data.invalidateList();
              },
            },
            option({ value: "saved", selected: data.prefs.savedSort == "saved" }, "Date saved"),
            option({ value: "published", selected: data.prefs.savedSort == "published" }, "Date published"),
          ),
        ),
      ),
      empty: () =>
        filter.val
          ? Empty("search", "No saved item matches", `Nothing saved matches “${filter.val}”.`)
          : Empty("bookmark", "Nothing saved yet", "Use the bookmark button of an item, or press S, to keep it here for later."),
    });
  }

  return { PageSaved };
}
