declare module "@grucloud/bau-ui/dataTable" {
  type ReadonlyState<T> = import("@grucloud/bau").ReadonlyState<T>;
  type Color = import("../constants").Color;
  type ChildDom = import("@grucloud/bau").ChildDom;

  type FieldBase = {
    // The key of the value in a row
    name: string;
    // The header of the column
    label: string;
  };

  export type EnumValue = {
    value: string;
    label: string;
    // The color of its chip; without, its label
    color?: Color;
  };

  // How a value is shown, and how it is filtered: a text to search, a range
  // of numbers or dates, some of the values of an enum
  // The values of the filters by key, like the query of the url: the name
  // of a string or an enum, the name and a bound for a number or a date; the
  // values of an enum joined by commas:
  // { payee: "acme", "amount-min": "100", status: "paid,unpaid" }
  export type Filter = Record<string, string | undefined>;

  // Where the values of the filters are kept, the query for instance:
  // values() read in a render, set(changes) changing some keys, removing
  // those undefined
  export type FilterSource = {
    values: () => Filter;
    set: (changes: Filter) => void;
  };

  // The filter of a column, next to its name: a component of dataFilter.
  // Reads and changes the keys of its field in filter.
  export type FilterComponent = (props: {
    field: Field;
    filter: FilterSource;
  }) => HTMLElement;

  export type Field = FieldBase & {
    filter?: FilterComponent;
    // The content of a cell, in place of the value shown by its type: a
    // link, a button. The type still aligns it, the filter still reads the
    // value. Called for each row, each time the rows change.
    renderCell?: (props: { value: any; row: Row; field: Field }) => ChildDom;
    // The content of the header, in place of the label: an icon, a tooltip.
    // The label still names the filter of the column.
    renderHeader?: (props: { field: Field }) => ChildDom;
    // With a sort: false, its name is not a button sorting the rows
    sortable?: boolean;
  } & (
      | { type: "string" }
      // Two decimals, aligned to the right
      | { type: "number" }
      // An ISO date, "2026-12-15", shown in the language of the browser
      | { type: "date" }
      | { type: "enum"; values: EnumValue[] }
    );

  export type FieldType = Field["type"];

  // The columns of the table, in order
  export type Schema = Field[];

  export type Row = { id: string } & Record<string, any>;

  // Where the order of the columns is kept, localStorage or a server:
  // values() the names of the fields, read in a render, set(names) once
  // a column is moved. The fields not in it come after, in the order of
  // the schema.
  export type ColumnOrder = {
    values: () => string[];
    set: (names: string[]) => void;
  };

  // Where the widths of the columns are kept, in pixels by name: values()
  // read in a render, set(widths) once a column is resized, with the widths
  // of all the columns. Empty: the widths of their content.
  export type ColumnWidths = {
    values: () => Record<string, number>;
    set: (widths: Record<string, number>) => void;
  };

  // The column the rows are sorted by, "amount", or "-amount" descending,
  // undefined when not sorted; read in a render, set by a click on a name.
  // Kept in the query of the url for instance: ?sort=-amount
  export type SortSource = {
    values: () => string | undefined;
    set: (sort: string | undefined) => void;
  };

  // The rows sorted by the column of sort, in a new array: numbers, ISO
  // dates, texts in the order of the language, enums in the order of their
  // values. Without sort, the rows as they are; no value, last.
  export function sortRows<T extends Row>(input: {
    schema: Schema;
    rows: T[];
    sort?: string;
  }): T[];

  export type DataTableProps = {
    // The caption of the table
    label: string;
    schema: Schema;
    // In a state, or derived from the filter: the body follows them
    rows: ReadonlyState<Row[]>;
    // Read and changed by the filters of the fields
    filter?: FilterSource;
    // The order of the columns; without, the schema's and fixed
    order?: ColumnOrder;
    // The widths of the columns; without, the widths of their content
    widths?: ColumnWidths;
    // The column the rows are sorted by; without, the names are not buttons
    sort?: SortSource;
  } & Record<string, any>;

  export type DataTableOptions = {
    class?: string;
    // The language of the numbers and dates; the browser's by default
    locale?: string;
  };

  export default function (
    context: any,
    options?: DataTableOptions
  ): { DataTable: (props: DataTableProps) => HTMLTableElement };
}
