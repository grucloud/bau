declare module "@grucloud/bau-ui/dataTable" {
  type ReadonlyState<T> = import("@grucloud/bau").ReadonlyState<T>;
  type State<T> = import("@grucloud/bau").State<T>;
  type Color = import("../constants").Color;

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

  // How a value is shown, and later how it is filtered: a text to search, a
  // range of numbers or dates, a choice among the values of an enum
  // The filter of each field, by name: a text for a string, a range for a
  // number or a date, a value for an enum; "" or absent lets all through
  export type Filter = Record<
    string,
    | string
    | { min?: number; max?: number }
    | { from?: string; to?: string }
    | undefined
  >;

  // The filter of a column, under its header: a component of dataFilter.
  // Writes the filter of its field in filter; its inputs belong to form,
  // the id of the form clearing them.
  export type FilterComponent = (props: {
    field: Field;
    filter: State<Filter>;
    form: string;
  }) => HTMLElement;

  export type Field = FieldBase & {
    filter?: FilterComponent;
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

  export type DataTableProps = {
    // The caption of the table
    label: string;
    schema: Schema;
    // In a state, or derived from the filter: the body follows them
    rows: ReadonlyState<Row[]>;
    // Written by the filters of the fields; {} when cleared
    filter?: State<Filter>;
  } & Record<string, any>;

  export type DataTableOptions = {
    class?: string;
    // The language of the numbers and dates; the browser's by default
    locale?: string;
  };

  export default function (
    context: any,
    options?: DataTableOptions
  ): (props: DataTableProps) => HTMLElement;
}
