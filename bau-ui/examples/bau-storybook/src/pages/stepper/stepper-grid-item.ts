import stepper, { type StepperPage } from "@grucloud/bau-ui/stepper";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, p } = bau.tags;
  const { Stepper } = stepper(context);

  const stepperDefs: StepperPage[] = ["1", "2", "3"].map((step) => ({
    name: `step${step}`,
    Header: () => `Step ${step}`,
    Content: () => p(`The content of step ${step}`),
  }));

  // A stepper keeps its step in the url, under its name: one per item
  const GridItem = (props: any, { index }: any) =>
    section(
      Stepper({ ...props, stepperDefs, stepperName: `gallery-${index}` })
    );

  return { GridItem };
};
