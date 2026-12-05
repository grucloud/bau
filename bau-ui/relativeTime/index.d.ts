declare module "@grucloud/bau-ui/relativeTime" {
  type Context = import("@grucloud/bau-ui/context").Context;

  type DateInput = Date | number | string;

  export type RelativeTimeOptions = {
    // The language, the browser's by default
    locale?: string;
    // "5m ago" (narrow, the default), "5 min. ago" (short), "5 minutes ago"
    // (long)
    style?: Intl.RelativeTimeFormatStyle;
  };

  // The text of a date from now: "now", "5m ago", "yesterday", "in 2d";
  // "" when the date is invalid
  export function formatRelativeTime(
    input: { date: DateInput; now?: number } & RelativeTimeOptions
  ): string;

  // A function giving the text of a date from now, kept up to date when read
  // in a reactive function: span(() => ago(message.createdAt)). Create it
  // once for the app: one clock for all the dates.
  export default function relativeTime(
    context: Context,
    options?: RelativeTimeOptions & {
      // How often the texts are computed again, in ms; 30,000 by default
      interval?: number;
    }
  ): (date: DateInput) => string;
}
