// The style of the report: dark theme
export const STYLE = `
  :root {
    --bg: #0f1117;
    --panel: #161a23;
    --border: #262b36;
    --ink: #e6e8ee;
    --dim: #8b93a7;
    --accent: #7dd3fc;
    color-scheme: dark;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: var(--ink);
    background: var(--bg);
    font: 14px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .num, .value, .score, .chip, .ratio {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  }
  main { max-width: 1200px; margin: 0 auto; padding: 40px 24px 80px; }
  h1 { margin: 0; font-size: 28px; font-weight: 650; letter-spacing: -0.01em; }
  .subtitle { margin: 6px 0 20px; color: var(--dim); font-size: 16px; }
  .about { max-width: 80ch; margin-bottom: 28px; color: var(--ink); font-size: 15px; }
  .about p { margin: 0 0 10px; }
  a { color: var(--accent); }
  .versus { color: var(--c); font-weight: 700; }
  .podiums { margin-bottom: 24px; }
  .podiums h2 { margin-top: 0; }
  .podium-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .podium-card {
    min-width: 0;
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--panel);
  }
  .podium-card h3 { display: flex; align-items: center; gap: 7px; margin: 0 0 12px; font-size: 15px; font-weight: 650; }
  .podium-category-icon { width: 36px; height: 36px; flex: none; color: var(--dim); }
  .podium-detail { font-size: 12px; font-weight: normal; color: var(--dim); }
  .podium-places {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: end;
    gap: 8px;
    padding: 0;
    margin: 0;
    list-style: none;
  }
  .podium-places[data-count="1"] { grid-template-columns: minmax(0, 1fr); }
  .podium-places[data-count="2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .podium-places[data-count="3"] .podium-place { grid-row: 1; }
  .podium-places[data-count="3"] .podium-place:nth-child(1) { grid-column: 2; }
  .podium-places[data-count="3"] .podium-place:nth-child(2) { grid-column: 1; }
  .podium-places[data-count="3"] .podium-place:nth-child(3) { grid-column: 3; }
  .podium-place {
    display: flex;
    flex-direction: column;
    justify-content: start;
    align-items: center;
    gap: 3px;
    min-height: 78px;
    padding: 6px;
    border: 1px solid var(--border);
    border-top: 2px solid var(--c);
    border-radius: 6px;
    background: var(--bg);
    text-align: center;
  }
  .podium-place:nth-child(1) { min-height: 106px; }
  .podium-place:nth-child(2) { min-height: 92px; }
  .podium-rank { color: var(--c); font-weight: 700; font-size: 18px; }
  .podium-gap { color: var(--dim); font-size: 12px; }
  @media (max-width: 700px) {
    .podium-grid { grid-template-columns: minmax(0, 1fr); }
  }
  /* Stays at the top of the page while scrolling */
  .banner {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 -24px 14px;
    padding: 12px 24px 14px;
    background: var(--bg);
    border-bottom: 1px solid transparent;
  }
  .banner.stuck { border-bottom-color: var(--border); box-shadow: 0 8px 16px -12px rgba(0, 0, 0, 0.8); }
  .compared { font-size: 26px; font-weight: 650; letter-spacing: -0.01em; }
  .compared .versus { display: inline-flex; align-items: center; gap: 8px; vertical-align: bottom; }
  .compared .icon { width: 28px; height: 28px; }
  .icon { width: 1.15em; height: 1.15em; flex: none; }
  .fw { display: inline-flex; align-items: center; gap: 7px; }
  .fw .name { font-size: 15px; white-space: nowrap; }
  table.summary .fw .name { font-size: 16px; }
  .version { margin-left: 6px; color: var(--dim); font-size: 11px; font-weight: normal; }
  .picker { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .picker button {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 6px 12px;
    font: inherit; color: var(--c);
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 999px;
    cursor: pointer;
  }
  .picker button:hover { border-color: var(--c); }
  .picker button.is-reference { border-color: var(--c); background: rgba(255, 255, 255, 0.06); font-weight: 600; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
  .chip {
    padding: 3px 10px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--dim);
    font-size: 12px;
  }
  table.summary tbody tr[data-name] { cursor: pointer; }
  table.summary tbody th { border-left: 3px solid var(--c); font-weight: 600; white-space: nowrap; text-align: left; }
  table.summary tbody th, table.summary td.metric { padding: 12px 16px; height: 50px; }
  table.summary tbody th .fw { color: var(--c); }
  /* The reference: no row, the others are compared to it */
  table.summary tr.is-reference { display: none; }
  table.summary th.measure { text-align: left; }
  td.metric { cursor: help; }
  thead th[data-name] { cursor: pointer; }
  /* The column of the reference: the others are compared to it */
  table:not(.summary) .is-reference[data-name] { display: none; }
  td.metric { background: var(--bg-r); }
  .score { font-size: 20px; font-weight: 700; color: var(--r); }
  .score span { font-size: 13px; margin-left: 1px; }
  .score small { margin-left: 4px; font: 600 12px system-ui, -apple-system, sans-serif; white-space: nowrap; }
  h2 { margin: 36px 0 12px; font-size: 20px; font-weight: 650; }
  .table-wrap {
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--panel);
    overflow-x: auto;
  }
  table { width: 100%; border-collapse: collapse; }
  thead th {
    padding: 12px 16px;
    text-align: left;
    font-weight: 600;
    color: var(--dim);
    border-bottom: 1px solid var(--border);
  }
  .fw { color: var(--c); }
  tbody tr { border-bottom: 1px solid var(--border); }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: rgba(255, 255, 255, 0.02); }
  th.bench { text-align: left; font-weight: normal; padding: 7px 16px; width: 30%; cursor: help; }
  .label { font-weight: 600; }
  td { padding: 7px 16px; vertical-align: middle; min-width: 110px; }
  td.cell { cursor: help; }
  td.empty { color: var(--dim); }
  td.cell { background: var(--bg-r); border-left: 1px solid var(--bg); }
  .ratio { color: var(--r); font-size: 18px; font-weight: 700; line-height: 1.2; }
  .ratio small { font-size: 12px; margin-left: 1px; font-weight: 600; }
  .ratio.big { font-size: 22px; }
  #scale { display: flex; gap: 6px; }
  .legend { display: flex; align-items: center; gap: 6px; margin: 16px 0 0; color: var(--dim); font-size: 12px; }
  .swatch {
    padding: 4px 10px;
    border-radius: 6px;
    color: var(--r);
    background: var(--bg-r);
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-weight: 600;
  }
  tfoot th, tfoot td { padding: 14px 16px; border-top: 1px solid var(--border); }
  tfoot th { text-align: left; font-weight: 600; }
  footer { margin-top: 24px; color: var(--dim); font-size: 13px; max-width: 80ch; }
  footer b { color: var(--ink); font-weight: 600; }
`;
