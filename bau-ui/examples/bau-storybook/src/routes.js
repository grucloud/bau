import landingPage from "./landingPage";

import pagesList from "./pagesList";
import gettingStarted from "./pages/gettingStarted";

import accordionExamples from "./pages/accordion/accordion.examples";
import alertExamples from "./pages/alert/alert.examples";
import alertStackExamples from "./pages/alertStack/alertStack.examples";
import animateExamples from "./pages/animate/animate.examples";
import avatarExamples from "./pages/avatar/avatar.examples";
import autocompleteExamples from "./pages/autocomplete/autocomplete.examples";
import badgeExamples from "./pages/badge/badge.examples";
import breadcrumbExamples from "./pages/breadcrumbs/breadcrumb.examples";
import buttonExamples from "./pages/button/button.examples";
import buttonGroupExamples from "./pages/buttonGroup/buttonGroup.examples";
import calendarExamples from "./pages/calendar/calendar.examples";
import carouselExamples from "./pages/carousel/carousel.examples";
import chipExamples from "./pages/chip/chip.examples";
import checkboxExamples from "./pages/checkbox/checkbox.examples";
import collapsibleExamples from "./pages/collapsible/collapsible.examples";
import copyButtonExamples from "./pages/copyButton/copyButton.examples";
import dataTableExamples from "./pages/dataTable/dataTable.examples";
import dividerExamples from "./pages/divider/divider.examples";
import drawerExamples from "./pages/drawer/drawer.examples";
import dropdownMenuExamples from "./pages/dropdownMenu/dropdownMenu.examples";
import drillDownMenuExamples from "./pages/drilldownMenu/drillDownMenu.examples";
import fileInputExamples from "./pages/fileInput/fileInput.examples";
import formExamples from "./pages/form/form.examples";
import inputExamples from "./pages/input/input.examples";
import inputSearchExamples from "./pages/inputSearch/inputSearch.examples";
import keyValueListExamples from "./pages/keyValueList/keyValueList.examples";
import lazyExamples from "./pages/lazy/lazy.examples";
import linearProgressExamples from "./pages/linearProgress/linearProgress.examples";
import loadingButtonExamples from "./pages/loadingButton/loadingButton.examples";
import listExamples from "./pages/list/list.examples";
import modalExamples from "./pages/modal/modal.examples";
import multiSelectExamples from "./pages/multiSelect/multiSelect.examples";
import popoverExamples from "./pages/popover/popover.examples";
import paginationNavigationExamples from "./pages/paginationNavigation/paginationNavigation.examples";
import paperExamples from "./pages/paper/paper.examples";
import radioButtonExamples from "./pages/radioButton/radioButton.examples";
import radioButtonGroupExamples from "./pages/radioButtonGroup/radioButtonGroup.examples";
import resizableExamples from "./pages/resizable/resizable.examples";
import selectExamples from "./pages/select/select.examples";
import selectNativeExamples from "./pages/selectNative/select-native.examples";
import skeletonExamples from "./pages/skeleton/skeleton.examples";
import sliderExamples from "./pages/slider/slider.examples";
import spinnerExamples from "./pages/spinner/spinner.examples";
import stepperExamples from "./pages/stepper/stepper.examples";
import switchExamples from "./pages/switch/switch.examples";
import tabsExamples from "./pages/tabs/tabs.examples";
import tableExamples from "./pages/table/table.examples";
import tableOfContentExamples from "./pages/tableOfContent/tableOfContent.examples";
import tablePaginationExamples from "./pages/tablePagination/tablePagination.examples";
import textareaAutosizeExamples from "./pages/textareaAutosize/textareaAutosize.examples";
import textViewerExamples from "./pages/textViewer/textViewer.examples";
import toggleExamples from "./pages/toggle/toggle.examples";
import toggleGroupExamples from "./pages/toggleGroup/toggleGroup.examples";
import tooltipExamples from "./pages/tooltip/tooltip.examples";
import themeSwitchExamples from "./pages/themeSwitch/themeSwitch.examples";
import treeViewExamples from "./pages/treeView/treeView.examples";
import virtualListExamples from "./pages/virtualList/virtualList.examples";
import zoomableImageExamples from "./pages/zoomableImage/zoomableImage.examples";
import fileTreeExamples from "./pages/fileTree/fileTree.examples";
import gallery from "./pages/gallery";
import { notFoundRoute } from "./notFoundRoute";

export const createRoutes = ({ context, LayoutDefault }) => {
  const { Gallery } = gallery(context);

  const pages = [
    {
      path: "",
      action: () => ({
        title: () => "Bau UI",
        component: landingPage(context).Main,
      }),
    },
    {
      path: "GettingStarted",
      action: () => ({
        title: () => "Getting Started",
        component: gettingStarted(context).GettingStarted,
      }),
    },
    {
      path: "components",
      action: () => ({
        title: () => "Component",
        component: Gallery,
      }),
      children: [
        {
          path: "accordion",
          action: () => ({
            title: () => "Accordion",
            component: accordionExamples(context).AccordionExamples,
          }),
        },
        {
          path: "alert",
          action: () => ({
            title: () => "Alert",
            component: alertExamples(context).AlertExamples,
          }),
        },
        {
          path: "alertStack",
          action: () => ({
            title: () => "Alert Stack",
            component: alertStackExamples(context).AlertStackExamples,
          }),
        },
        {
          path: "animate",
          action: () => ({
            title: () => "Animate",
            component: animateExamples(context).AnimateExamples,
          }),
        },
        {
          path: "autocomplete",
          action: () => ({
            title: () => "Autocomplete",
            component: autocompleteExamples(context).AutocompleteExamples,
          }),
        },
        {
          path: "avatar",
          action: () => ({
            title: () => "Avatar",
            component: avatarExamples(context).AvatarExamples,
          }),
        },

        {
          path: "badge",
          action: () => ({
            title: () => "Badge",
            component: badgeExamples(context).BadgeExamples,
          }),
        },
        {
          path: "breadcrumb",
          action: () => ({
            title: () => "Breadcrumb",
            component: breadcrumbExamples(context).BreadcrumbExamples,
          }),
        },
        {
          path: "button",
          action: () => ({
            title: () => "Button",
            component: buttonExamples(context).ButtonExamples,
          }),
        },
        {
          path: "buttonGroup",
          action: () => ({
            title: () => "Button Group",
            component: buttonGroupExamples(context).ButtonGroupExamples,
          }),
        },
        {
          path: "calendar",
          action: () => ({
            title: () => "Calendar",
            component: calendarExamples(context).CalendarExamples,
          }),
        },
        {
          path: "carousel",
          action: () => ({
            title: () => "Carousel",
            component: carouselExamples(context).CarouselExamples,
          }),
        },
        {
          path: "chip",
          action: () => ({
            title: () => "Chip",
            component: chipExamples(context).ChipExamples,
          }),
        },
        {
          path: "checkbox",
          action: () => ({
            title: () => "Checkbox",
            component: checkboxExamples(context).CheckboxExamples,
          }),
        },
        {
          path: "collapsible",
          action: () => ({
            title: () => "Collapsible",
            component: collapsibleExamples(context).CollapsibleExamples,
          }),
        },
        {
          path: "copyButton",
          action: () => ({
            title: () => "Copy Button",
            component: copyButtonExamples(context).CopyButtonExamples,
          }),
        },
        {
          path: "dataTable",
          action: () => ({
            title: () => "Data Table",
            component: dataTableExamples(context).DataTableExamples,
          }),
        },
        {
          path: "divider",
          action: () => ({
            title: () => "Divider",
            component: dividerExamples(context).DividerExamples,
          }),
        },
        {
          path: "drawer",
          action: () => ({
            title: () => "Drawer",
            component: drawerExamples(context).DrawerExamples,
          }),
        },
        {
          path: "dropdownMenu",
          action: () => ({
            title: () => "Dropdown Menu ",
            component: dropdownMenuExamples(context).DropdownMenuExamples,
          }),
        },
        {
          path: "drillDownMenu",
          action: () => ({
            title: () => "DrillDown Menu",
            component: drillDownMenuExamples(context).DrillDownMenuExamples,
          }),
        },
        {
          path: "fileInput",
          action: () => ({
            title: () => "File Input",
            component: fileInputExamples(context).FileInputExamples,
          }),
        },
        {
          path: "form",
          action: () => ({
            title: () => "Form",
            component: formExamples(context).FormExamples,
          }),
        },
        {
          path: "input",
          action: () => ({
            title: () => "Input",
            component: inputExamples(context).InputExamples,
          }),
        },
        {
          path: "inputSearch",
          action: () => ({
            title: () => "Input Search",
            component: inputSearchExamples(context).InputSearchExamples,
          }),
        },
        {
          path: "keyValueList",
          action: () => ({
            title: () => "Key Value List",
            component: keyValueListExamples(context).KeyValueListExamples,
          }),
        },
        {
          path: "lazy",
          action: () => ({
            title: () => "Lazy",
            component: lazyExamples(context).LazyExamples,
          }),
        },

        {
          path: "linearProgress",
          action: () => ({
            title: () => "Linear Progress",
            component: linearProgressExamples(context).LinearProgressExamples,
          }),
        },
        {
          path: "list",
          action: () => ({
            title: () => "List",
            component: listExamples(context).ListExamples,
          }),
        },
        {
          path: "loadingButton",
          action: () => ({
            title: () => "Loading Button",
            component: loadingButtonExamples(context).LoadingButtonExamples,
          }),
        },
        {
          path: "modal",
          action: () => ({
            title: () => "Modal",
            component: modalExamples(context).ModalExamples,
          }),
        },
        {
          path: "multiSelect",
          action: () => ({
            title: () => "Multi Select",
            component: multiSelectExamples(context).MultiSelectExamples,
          }),
        },
        //
        {
          path: "paginationNavigation",
          action: () => ({
            title: () => "Pagination Navigation",
            component:
              paginationNavigationExamples(context)
                .PaginationNavigationExamples,
          }),
        },
        {
          path: "paper",
          action: () => ({
            title: () => "Paper",
            component: paperExamples(context).PaperExamples,
          }),
        }, //
        {
          path: "popover",
          action: () => ({
            title: () => "Popover",
            component: popoverExamples(context).PopoverExamples,
          }),
        },
        {
          path: "radioButton",
          action: () => ({
            title: () => "Radio Button",
            component: radioButtonExamples(context).RadioButtonExamples,
          }),
        },
        {
          path: "radioButtonGroup",
          action: () => ({
            title: () => "Radio Button Group",
            component:
              radioButtonGroupExamples(context).RadioButtonGroupExamples,
          }),
        },
        {
          path: "select",
          action: () => ({
            title: () => "Select",
            component: selectExamples(context).SelectExamples,
          }),
        },
        {
          path: "resizable",
          action: () => ({
            title: () => "Resizable",
            component: resizableExamples(context).ResizableExamples,
          }),
        },
        {
          path: "selectNative",
          action: () => ({
            title: () => "Select Native",
            component: selectNativeExamples(context).SelectNativeExamples,
          }),
        },
        {
          path: "skeleton",
          action: () => ({
            title: () => "Skeleton",
            component: skeletonExamples(context).SkeletonExamples,
          }),
        },
        {
          path: "slider",
          action: () => ({
            title: () => "Slider",
            component: sliderExamples(context).SliderExamples,
          }),
        },
        {
          path: "spinner",
          action: () => ({
            title: () => "Spinner",
            component: spinnerExamples(context).SpinnerExamples,
          }),
        },
        {
          path: "stepper",
          action: () => ({
            title: () => "Stepper",
            component: stepperExamples(context).StepperExamples,
          }),
        },
        {
          path: "switch",
          action: () => ({
            title: () => "Switch",
            component: switchExamples(context).SwitchExamples,
          }),
        },
        {
          path: "table",
          action: () => ({
            title: () => "Table",
            component: tableExamples(context).TableExamples,
          }),
        },
        {
          path: "tableOfContent",
          action: () => ({
            title: () => "Table",
            component: tableOfContentExamples(context).TableOfContentExamples,
          }),
        },
        {
          path: "tablePagination",
          action: () => ({
            title: () => "Table Pagination",
            component: tablePaginationExamples(context).TablePaginationExamples,
          }),
        },
        {
          path: "tabs",
          action: () => ({
            title: () => "Tabs",
            component: tabsExamples(context).TabsExamples,
          }),
        },
        {
          path: "textareaAutosize",
          action: () => ({
            title: () => "Textarea Autosize",
            component:
              textareaAutosizeExamples(context).TextareaAutosizeExamples,
          }),
        },
        {
          path: "textViewer",
          action: () => ({
            title: () => "Text Viewer",
            component: textViewerExamples(context).TextViewerExamples,
          }),
        },
        {
          path: "toggle",
          action: () => ({
            title: () => "Toggle",
            component: toggleExamples(context).ToggleExamples,
          }),
        },
        {
          path: "toggleGroup",
          action: () => ({
            title: () => "Toggle Group",
            component: toggleGroupExamples(context).ToggleGroupExamples,
          }),
        },
        {
          path: "tooltip",
          action: () => ({
            title: () => "Tooltip",
            component: tooltipExamples(context).TooltipExamples,
          }),
        },
        {
          path: "themeSwitch",
          action: () => ({
            title: () => "Theme Switch",
            component: themeSwitchExamples(context).ThemeSwitchExamples,
          }),
        },
        {
          path: "fileTree",
          action: () => ({
            title: () => "File Tree",
            component: fileTreeExamples(context).FileTreeExamples,
          }),
        },
        {
          path: "treeView",
          action: () => ({
            title: () => "Tree View",
            component: treeViewExamples(context).TreeViewExamples,
          }),
        },
        {
          path: "virtualList",
          action: () => ({
            title: () => "Virtual List",
            component: virtualListExamples(context).VirtualListExamples,
          }),
        },
        {
          path: "zoomableImage",
          action: () => ({
            title: () => "Zoomable Image",
            component: zoomableImageExamples(context).ZoomableImageExamples,
          }),
        },
      ],
    },
    {
      path: "pages",
      action: () => ({
        title: () => "Pages",
        component: pagesList(context).PagesList,
      }),
    },
  ];

  // The pages in the layout, then the page not found for any other path
  return [
    {
      path: "",
      layout: LayoutDefault,
      children: [...pages, notFoundRoute(context)],
    },
  ];
};
