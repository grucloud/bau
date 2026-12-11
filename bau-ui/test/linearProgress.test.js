import { describe, it, expect } from "vitest";

import linearProgress from "../linearProgress";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("linearProgress", () => {
  const { LinearProgress } = linearProgress(context);

  it("a progress bar named Loading, running with a state", async () => {
    const running = context.bau.state(false);
    const el = mount(LinearProgress({ running }));
    expect(el.getAttribute("role")).toBe("progressbar");
    expect(el.getAttribute("aria-label")).toBe("Loading");
    expect(el.classList.contains("running")).toBe(false);
    running.val = true;
    await nextFrame();
    expect(el.classList.contains("running")).toBe(true);
    await expectAccessible(el);
  });

  it("another name", () => {
    const el = mount(
      LinearProgress({ running: true, "aria-label": "Uploading" })
    );
    expect(el.getAttribute("aria-label")).toBe("Uploading");
  });

  itMeetsWcag((design) => LinearProgress({ ...design, running: true }));

  it("without props: the defaults", () => {
    expect(mount(LinearProgress()).isConnected).toBe(true);
  });
});
