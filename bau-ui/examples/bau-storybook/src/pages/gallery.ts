import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

import accordionItem from "./accordion/accordion-grid-item";
import alertItem from "./alert/alert-grid-item";
import autocompleteItem from "./autocomplete/autocomplete-grid-item";
import avatarItem from "./avatar/avatar-grid-item";
import badgeItem from "./badge/badge-grid-item";
import breadcrumbsItem from "./breadcrumbs/breadcrumbs-grid-item";
import buttonItem from "./button/button-grid-item";
import buttonGroupItem from "./buttonGroup/buttonGroup-grid-item";
import calendarItem from "./calendar/calendar-grid-item";
import checkboxItem from "./checkbox/checkbox-grid-item";
import chipItem from "./chip/chip-grid-item";
import drilldownMenuItem from "./drilldownMenu/drilldownMenu-grid-item";
import fileInputItem from "./fileInput/fileInput-grid-item";
import inputItem from "./input/input-grid-item";
import inputSearchItem from "./inputSearch/inputSearch-grid-item";

import linearProgressItem from "./linearProgress/linearProgress-grid-item";
import loadingButtonItem from "./loadingButton/loadingButton-grid-item";
import modalGridItem from "./modal/modal-grid-item";

import radioButtonGridItem from "./radioButton/radioButton-grid-item";

import selectItem from "./select/select-grid-item";
import selectNativeItem from "./selectNative/select-native-grid-item";

import sliderItem from "./slider/slider-grid-item";
import spinnerItem from "./spinner/spinner-grid-item";
import createSwitchItem from "./switch/switch-grid-item";
import tabsItem from "./tabs/tabs-grid-item";
import createThemeSwitchItem from "./themeSwitch/themeSwitch-grid-item";
import toggleItem from "./toggle/toggle-grid-item";
import toggleGroupItem from "./toggleGroup/toggleGroup-grid-item";
import tooltipItem from "./tooltip/tooltip-grid-item";
import treeViewItem from "./treeView/treeView-grid-item";
import componentGrid from "./componentGrid";
import carouselItem from "./carousel/carousel-grid-item";
import collapsibleItem from "./collapsible/collapsible-grid-item";
import dropdownMenuItem from "./dropdownMenu/dropdownMenu-grid-item";
import listItem from "./list/list-grid-item";
import multiSelectItem from "./multiSelect/multiSelect-grid-item";
import paginationNavigationItem from "./paginationNavigation/paginationNavigation-grid-item";
import stepperItem from "./stepper/stepper-grid-item";
import tableOfContentItem from "./tableOfContent/tableOfContent-grid-item";
import textareaAutosizeItem from "./textareaAutosize/textareaAutosize-grid-item";

import { alertStackSpec } from "./alertStack/alertStack.examples";
import { animateSpec } from "./animate/animate.examples";
import { copyButtonSpec } from "./copyButton/copyButton.examples";
import { dataTableSpec } from "./dataTable/dataTable.examples";
import { dividerSpec } from "./divider/divider.examples";
import { drawerSpec } from "./drawer/drawer.examples";
import { fileTreeSpec } from "./fileTree/fileTree.examples";
import { formSpec } from "./form/form.examples";
import { keyValueListSpec } from "./keyValueList/keyValueList.examples";
import { lazySpec } from "./lazy/lazy.examples";
import { paperSpec } from "./paper/paper.examples";
import { popoverSpec } from "./popover/popover.examples";
import { radioButtonGroupSpec } from "./radioButtonGroup/radioButtonGroup.examples";
import { resizableSpec } from "./resizable/resizable.examples";
import { skeletonSpec } from "./skeleton/skeleton.examples";
import { tableSpec } from "./table/table.examples";
import { textViewerSpec } from "./textViewer/textViewer.examples";
import { virtualListSpec } from "./virtualList/virtualList.examples";
import { zoomableImageSpec } from "./zoomableImage/zoomableImage.examples";
import { tablePaginationSpec } from "./tablePagination/tablePagination.examples";

export default (context: Context) => {
  const { bau, css, config } = context;
  const { section, div, h1, h2, p, ul, li, a } = bau.tags;

  const { ComponentGrid } = componentGrid(context);

  const { Button } = button(context);

  const components = [
    {
      name: "Accordion",
      Item: accordionItem(context).GridItem,
    },
    {
      name: "Alert",
      Item: alertItem(context).GridItem,
    },
    {
      name: "Autocomplete",
      Item: autocompleteItem(context).GridItem,
    },
    {
      name: "Avatar",
      Item: avatarItem(context).GridItem,
    },
    {
      name: "Badge",
      Item: badgeItem(context).GridItem,
    },
    {
      name: "Breadcrumbs",
      Item: breadcrumbsItem(context).GridItem,
    },
    {
      name: "Button",
      Item: buttonItem(context).GridItem,
    },
    {
      name: "Button Group",
      Item: buttonGroupItem(context).GridItem,
    },
    {
      name: "Calendar",
      Item: calendarItem(context).GridItem,
    },
    {
      name: "Carousel",
      Item: carouselItem(context).GridItem,
    },
    {
      name: "Checkbox",
      Item: checkboxItem(context).GridItem,
    },
    {
      name: "Chip",
      Item: chipItem(context).GridItem,
    },
    {
      name: "Collapsible",
      Item: collapsibleItem(context).GridItem,
    },
    {
      name: "DrillDown Menu",
      Item: drilldownMenuItem(context, {
        base: "/components",
        hashBased: true,
      }).GridItem,
    },
    {
      name: "Dropdown Menu",
      Item: dropdownMenuItem(context).GridItem,
    },
    {
      name: "File Input",
      Item: fileInputItem(context).GridItem,
    },
    {
      name: "Input",
      Item: inputItem(context).GridItem,
    },
    {
      name: "Input Search",
      Item: inputSearchItem(context).GridItem,
    },
    {
      name: "Linear Progress",
      Item: linearProgressItem(context).GridItem,
    },
    {
      name: "List",
      Item: listItem(context).GridItem,
    },
    {
      name: "Loading Button",
      Item: loadingButtonItem(context).GridItem,
    },
    {
      name: "Modal",
      Item: modalGridItem(context).GridItem,
    },
    {
      name: "Multi Select",
      Item: multiSelectItem(context).GridItem,
    },
    {
      name: "Pagination Navigation",
      Item: paginationNavigationItem(context).GridItem,
    },
    {
      name: "Radio Button",
      Item: radioButtonGridItem(context).GridItem,
    },
    {
      name: "Select",
      Item: selectItem(context).GridItem,
    },
    {
      name: "Select Native",
      Item: selectNativeItem(context).GridItem,
    },
    {
      name: "Slider",
      Item: sliderItem(context).GridItem,
    },
    {
      name: "Spinner",
      Item: spinnerItem(context).GridItem,
    },
    {
      name: "Stepper",
      Item: stepperItem(context).GridItem,
    },
    {
      name: "Switch",
      Item: createSwitchItem(context).GridItem,
    },
    {
      name: "Table Of Content",
      Item: tableOfContentItem(context).GridItem,
    },
    {
      name: "Tabs",
      Item: tabsItem(context).TabsGridItem,
    },
    {
      name: "Textarea Autosize",
      Item: textareaAutosizeItem(context).GridItem,
    },
    {
      name: "Theme Switch",
      Item: createThemeSwitchItem(context).GridItem,
    },
    {
      name: "Toggle",
      Item: toggleItem(context).GridItem,
    },
    {
      name: "Toggle Group",
      Item: toggleGroupItem(context).GridItem,
    },
    {
      name: "Tooltip",
      Item: tooltipItem(context).GridItem,
    },
    {
      name: "Tree View",
      Item: treeViewItem(context).GridItem,
    },
  ];
  // The components without colors and variants: their first example, with
  // a link to their page
  const exampleComponents = [
    alertStackSpec,
    animateSpec,
    copyButtonSpec,
    dataTableSpec,
    dividerSpec,
    drawerSpec,
    fileTreeSpec,
    formSpec,
    keyValueListSpec,
    lazySpec,
    paperSpec,
    popoverSpec,
    radioButtonGroupSpec,
    resizableSpec,
    skeletonSpec,
    tableSpec,
    tablePaginationSpec,
    textViewerSpec,
    virtualListSpec,
    zoomableImageSpec,
  ].map((spec) => ({
    name: spec.title,
    href: `${config.base}/components/${spec.package}`,
    // The examples take their own props: none here
    Example: spec.examples[0].createComponent(context).Example as (
      props: any
    ) => HTMLElement,
  }));

  // All the components, by name: a grid of their colors and variants, or
  // their first example
  const allComponents: {
    name: string;
    Item?: any;
    href?: string;
    Example?: (props: any) => HTMLElement;
  }[] = [...components, ...exampleComponents].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const blockClass = css`
    border: 1px dotted var(--color-emphasis-400);
    padding: 1rem;
    margin: 1rem;
  `;

  const NavList = (items: { name: string }[]) =>
    ul(
      {
        class: css`
          display: inline-flex;
          flex-wrap: wrap;
          gap: 1rem;
          list-style: none;
          padding: 1rem;
        `,
      },
      items.map(({ name }) =>
        li(
          Button(
            {
              color: "primary",
              variant: "solid",
              href: `#${name}`,
              size: "sm",
            },
            name
          )
        )
      )
    );

  const Gallery = () =>
    section(
      {
        class: css`
          overflow-y: scroll;
        `,
      },
      h1("Bau Component Gallery"),
      p(
        "This page displays the components, in their colors and variants when they have some."
      ),
      NavList(allComponents),
      allComponents.map(({ name, Item, href, Example }) =>
        div(
          { id: name, class: blockClass },
          Item
            ? ComponentGrid({ name, Item })
            : [h2(a({ href }, name)), Example!({})]
        )
      )
    );

  return { Gallery };
};
