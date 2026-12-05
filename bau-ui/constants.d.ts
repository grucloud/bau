export type Variant = "plain" | "outline" | "soft" | "solid" | "none";
export type Size = "sm" | "md" | "lg";
export type Color =
  | "primary"
  | "neutral"
  | "success"
  | "danger"
  | "warning"
  | "none";

export const Variants: Variant[];
export const Colors: Color[];
export const Sizes: Size[];
export const ofColor: string;

export type DefaultDesignProps = {
  variant?: Variant;
  size?: Size;
  color?: Color;
};
