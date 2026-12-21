import type { ComponentType } from "react";

declare const __COMPONENT_DEPENDENCIES__: Record<string, string[]>;
type ComponentDemo = {
  Demo: ComponentType;
  code: string;
  options: string;
  exampleItems: string[];
  examplePackages: string[];
};
const modules = import.meta.glob<{ default: ComponentType }>("./components/*.tsx");
const sources = import.meta.glob<string>("./components/*.tsx", {
  query: "?raw",
  import: "default",
});

const options = {
  accordion: "value / defaultValue, multiple, onValueChange",
  alert: "variant, role, title and description slots",
  "alert-dialog": "open / defaultOpen, onOpenChange, initialFocus, finalFocus",
  avatar: "size, image, fallback, avatar group, status badge",
  badge: "variant (default, neutral, primary, soft, outline, destructive), render, className",
  breadcrumb: "href, current page, separator, ellipsis",
  button: "variant, size, disabled, loading and loadingLabel, complete and completeLabel",
  calendar: "mode, selected, onSelect, disabled, locale, numberOfMonths",
  card: 'Use variant="glass" over an image or scrolling content. Other surfaces include raised (default), accent, soft, inset and flat. Compose the header, content, action and footer slots.',
  carousel: "orientation, opts, plugins, setApi, previous and next labels",
  checkbox:
    'checked / defaultChecked, onCheckedChange, name, required. Use checked="indeterminate" for a mixed selection.',
  collapsible: "open / defaultOpen, onOpenChange, disabled",
  combobox:
    "items, value / defaultValue, onValueChange, inputValue, filter, autoHighlight, trigger and clear controls",
  command:
    "label, value / defaultValue, loop, filter, keywords, onSelect. CommandDialog accepts a DialogTrigger through trigger.",
  "context-menu": "open / defaultOpen, onOpenChange, collisionPadding, submenu",
  "data-table": "table, caption, emptyMessage, column sorting and pagination",
  "date-picker": "value, onValueChange, locale, disabledDates, startMonth, endMonth",
  dialog: "open / defaultOpen, onOpenChange, modal, initialFocus, finalFocus, showCloseButton",
  drawer: "open / defaultOpen, swipeDirection, snapPoints, onOpenChange",
  "dropdown-menu":
    "Set side, align and collisionPadding on DropdownMenuContent and DropdownMenuSubContent. Each menu can have its own spacing from the viewport edges.",
  field:
    "Set name and invalid on Field. Use FieldLabel, FieldControl, FieldDescription and FieldError for the contents.",
  fieldset: "disabled, legend, grouped controls",
  form: "onFormSubmit, onReset, errors, validationMode",
  "hover-card": "delay, closeDelay, open / defaultOpen, side, align",
  "image-card": "src, alt, caption, captionPlacement (below / overlay), imageClassName",
  input: "type, name, value / defaultValue, onChange, aria-invalid, disabled",
  "input-group": "addon alignment, input, textarea, text and button slots",
  "input-otp": "maxLength, pattern, value / defaultValue, onChange, onComplete",
  label:
    'Match htmlFor to the input id. For disabled styling, place Label after the input and give the input className="peer".',
  marquee: "items, dir, duration, defaultPaused, pauseLabel, resumeLabel",
  menubar: "orientation, menu groups, item types, roving keyboard focus",
  meter: "value, min, max, label and value slots, format",
  "navigation-menu": "value / defaultValue, delay, list, content, link and viewport",
  "number-field": "value / defaultValue, onValueChange, onValueCommitted, min, max, step, locale",
  pagination: "isActive, href, previous, next, ellipsis",
  popover:
    "open / defaultOpen, onOpenChange, side, align, offsets. Set keepMounted on PopoverContent to retain its controls while closed.",
  progress:
    "value, min, max, aria-label. Pass value={null} while the amount of progress is unknown.",
  "radio-group": "name, value / defaultValue, onValueChange, orientation, required",
  resizable: "orientation, defaultSize, minSize, withHandle",
  "scroll-area": "viewportProps, className, children",
  select: "value / defaultValue, onValueChange, items, option groups, disabled items, NativeSelect",
  separator: "orientation, decorative",
  sheet: "side, open / defaultOpen, onOpenChange, closeLabel, initialFocus",
  sidebar: "open / defaultOpen, onOpenChange, side, variant, collapsible, mobileTitle",
  skeleton: "className, width and height utilities, reduced motion",
  slider: "value / defaultValue, onValueChange, min, max, step, orientation, thumbLabels",
  sonner: "position, duration, visibleToasts, toastOptions, imported toast API",
  switch: "name, checked / defaultChecked, onCheckedChange, disabled",
  table: "containerProps, caption, body and footer",
  tabs: "value / defaultValue, onValueChange, orientation, TabsList variant (default or line), activateOnFocus (true by default for line), loopFocus",
  textarea: "rows, maxLength, value / defaultValue, onChange, aria-invalid",
  toast: "ToastProvider, useToast, add, close, timeout and actionProps",
  toggle: "pressed / defaultPressed, onPressedChange, size, disabled",
  "toggle-group": "value / defaultValue, multiple, orientation, onValueChange",
  toolbar: "orientation, loopFocus, grouped buttons, links and separators",
  tooltip:
    "Set delay and closeDelay on TooltipProvider. Use side, align and collisionPadding on TooltipContent.",
};

export const componentDemoLoaders: Record<string, () => Promise<ComponentDemo>> =
  Object.fromEntries(
    Object.entries(options).map(([slug, options]) => [
      slug,
      async () => {
        const path = "./components/" + slug + ".tsx";
        const [{ default: Demo }, source] = await Promise.all([modules[path](), sources[path]()]);
        const code = source
          .trim()
          .replaceAll("@liquid-glass/registry/components/", "@/components/liquid-glass/");
        const installed = new Set([
          slug,
          "react",
          "react-dom",
          ...__COMPONENT_DEPENDENCIES__[slug],
        ]);
        const imports = [
          ...new Set(Array.from(code.matchAll(/from\s+["']([^"']+)["']/g), (match) => match[1])),
        ];
        const prefix = "@/components/liquid-glass/";
        const exampleItems = imports
          .filter((name) => name.startsWith(prefix))
          .map((name) => name.slice(prefix.length))
          .filter((name) => !installed.has(name));
        for (const item of exampleItems)
          __COMPONENT_DEPENDENCIES__[item].forEach((name) => installed.add(name));
        const examplePackages = imports.filter(
          (name) => !name.startsWith(prefix) && !installed.has(name),
        );
        return { Demo, code, options, exampleItems, examplePackages };
      },
    ]),
  );
