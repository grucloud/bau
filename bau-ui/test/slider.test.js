import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import slider from "../slider";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("slider", () => {
  const { Slider } = slider(context);

  it("a range moved with the arrow keys", async () => {
    const el = mount(
      Slider({ min: 0, max: 10, value: 5, "aria-label": "Volume" })
    );
    expect(el.type).toBe("range");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(el.value).toBe("7");
    await userEvent.keyboard("{Home}");
    expect(el.value).toBe("0");
    await expectAccessible(el);
  });

  itMeetsWcag((design) => Slider({ ...design, "aria-label": "Volume" }));
});
