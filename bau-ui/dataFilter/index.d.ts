declare module "@grucloud/bau-ui/dataFilter" {
  type Schema = import("@grucloud/bau-ui/dataTable").Schema;
  type Row = import("@grucloud/bau-ui/dataTable").Row;
  type FilterComponent = import("@grucloud/bau-ui/dataTable").FilterComponent;

  // The values of the filters by key, like the query; "" or absent lets all
  // through
  export type Filter = import("@grucloud/bau-ui/dataTable").Filter;
  export type FilterSource = import("@grucloud/bau-ui/dataTable").FilterSource;
  type Field = import("@grucloud/bau-ui/dataTable").Field;

  // The key of a field, or of one of its bounds: payee, amount-min
  export function keyOf(field: Field, bound?: string): string;

  // The rows passing the filter of every field
  export function filterRows<T extends Row>(input: {
    schema: Schema;
    rows: T[];
    filter: Filter;
  }): T[];

  // The filters of the columns, by type, given to the fields of the schema:
  // { name: "payee", label: "Pay to", type: "string", filter: filters.string }
  export default function (
    context: any,
    options?: { class?: string; locale?: string }
  ): {
    // A search input: the values containing the text
    string: FilterComponent;
    // A min and a max
    number: FilterComponent;
    // A from and a to, included
    date: FilterComponent;
    // A checkbox per value: several chosen, "paid,unpaid"
    enum: FilterComponent;
  };
}
