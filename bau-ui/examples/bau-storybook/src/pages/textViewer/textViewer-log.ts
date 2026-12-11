import textViewer from "@grucloud/bau-ui/textViewer";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, form, label, input, button } = bau.tags;

  const { TextViewer, revealLine } = textViewer(context);

  const className = css`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & form {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 0.5rem;
    }
    & input {
      width: 7rem;
    }
  `;

  // A log of 100,000 lines: only those in view are in the page
  const levels = ["INFO", "INFO", "INFO", "DEBUG", "WARN", "ERROR"];
  const text = Array.from(
    { length: 100_000 },
    (_, i) =>
      `2026-12-05T10:${String(Math.floor(i / 6000) % 60).padStart(
        2,
        "0"
      )}:${String(Math.floor(i / 100) % 60).padStart(2, "0")}.${String(
        i % 1000
      ).padStart(3, "0")}Z ${levels[i % levels.length].padEnd(
        5
      )} GET /api/items/${i} ${200 + (i % 7 == 0 ? 304 - 200 : 0)} ${
        (i * 37) % 900
      }ms`
  ).join("\n");

  const onsubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const { line } = (event.currentTarget as HTMLFormElement).elements as any;
    revealLine({ line: Number(line.value), smooth: true });
  };

  const Example = () =>
    section(
      { class: className },
      form(
        { onsubmit },
        label({ for: "text-viewer-line" }, "Line"),
        input({
          id: "text-viewer-line",
          name: "line",
          type: "number",
          min: 1,
          max: 100_000,
          value: 50_000,
          required: true,
        }),
        button({ type: "submit" }, "Go")
      ),
      TextViewer({ text, title: "server.log", style: "height: 24rem" })
    );

  return { Example };
};
