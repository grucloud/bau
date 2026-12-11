import { describe, it, expect } from "vitest";

import tableContainer from "../tableContainer";
import { context, mount, expectAccessible } from "./helpers";

describe("tableContainer", () => {
  const { table, thead, tbody, tr, th, td, caption } = context.bau.tags;
  const { TableContainer } = tableContainer(context);

  it("wraps a table, with its caption and headers", async () => {
    const el = mount(
      TableContainer(
        { id: "users" },
        table(
          caption("Users"),
          thead(tr(th("Name"), th("Age"))),
          tbody(tr(td("Ada"), td("36")))
        )
      )
    );
    expect(el.id).toBe("users");
    expect(el.querySelector("table caption").textContent).toBe("Users");
    await expectAccessible(el);
  });
});
