import type {
  DerivedProp,
  PropValue,
  ReadonlyState,
  TemplateFactory,
  TemplateProp,
} from "./bau.js";

type TemplateSlots<Item> = {
  text(
    read: (
      item: Item,
      index?: number
    ) =>
      | string
      | number
      | null
      | undefined
      | false
      | ReadonlyState<string | number>
  ): Text;
  prop(
    read: (
      item: Item,
      index?: number
    ) => PropValue | ReadonlyState<PropValue> | DerivedProp
  ): TemplateProp;
};

declare function template<Item, Element extends HTMLElement = HTMLElement>(
  build: (slots: TemplateSlots<Item>) => Element
): (item: Item, index?: number) => Element;

declare const templateFactory: TemplateFactory<typeof template>;
export default templateFactory;
