"use client";

import * as React from "react";
import * as TanStack from "@tanstack/react-table";
import * as Accordion from "../components/liquid-glass/accordion";
import * as Alert from "../components/liquid-glass/alert";
import * as AlertDialog from "../components/liquid-glass/alert-dialog";
import * as Avatar from "../components/liquid-glass/avatar";
import * as Badge from "../components/liquid-glass/badge";
import * as Breadcrumb from "../components/liquid-glass/breadcrumb";
import * as Button from "../components/liquid-glass/button";
import * as Calendar from "../components/liquid-glass/calendar";
import * as Card from "../components/liquid-glass/card";
import * as Carousel from "../components/liquid-glass/carousel";
import * as Checkbox from "../components/liquid-glass/checkbox";
import * as Collapsible from "../components/liquid-glass/collapsible";
import * as Combobox from "../components/liquid-glass/combobox";
import * as Command from "../components/liquid-glass/command";
import * as ContextMenu from "../components/liquid-glass/context-menu";
import * as DataTable from "../components/liquid-glass/data-table";
import * as DatePicker from "../components/liquid-glass/date-picker";
import * as Dialog from "../components/liquid-glass/dialog";
import * as Drawer from "../components/liquid-glass/drawer";
import * as DropdownMenu from "../components/liquid-glass/dropdown-menu";
import * as Field from "../components/liquid-glass/field";
import * as Fieldset from "../components/liquid-glass/fieldset";
import * as Form from "../components/liquid-glass/form";
import * as HoverCard from "../components/liquid-glass/hover-card";
import * as ImageCard from "../components/liquid-glass/image-card";
import * as Input from "../components/liquid-glass/input";
import * as InputGroup from "../components/liquid-glass/input-group";
import * as InputOTP from "../components/liquid-glass/input-otp";
import * as Label from "../components/liquid-glass/label";
import * as Marquee from "../components/liquid-glass/marquee";
import * as Menubar from "../components/liquid-glass/menubar";
import * as Meter from "../components/liquid-glass/meter";
import * as NavigationMenu from "../components/liquid-glass/navigation-menu";
import * as NumberField from "../components/liquid-glass/number-field";
import * as Pagination from "../components/liquid-glass/pagination";
import * as Popover from "../components/liquid-glass/popover";
import * as Progress from "../components/liquid-glass/progress";
import * as RadioGroup from "../components/liquid-glass/radio-group";
import * as Resizable from "../components/liquid-glass/resizable";
import * as ScrollArea from "../components/liquid-glass/scroll-area";
import * as Select from "../components/liquid-glass/select";
import * as Separator from "../components/liquid-glass/separator";
import * as Sheet from "../components/liquid-glass/sheet";
import * as Sidebar from "../components/liquid-glass/sidebar";
import * as Skeleton from "../components/liquid-glass/skeleton";
import * as Slider from "../components/liquid-glass/slider";
import * as Sonner from "../components/liquid-glass/sonner";
import * as Switch from "../components/liquid-glass/switch";
import * as Table from "../components/liquid-glass/table";
import * as Tabs from "../components/liquid-glass/tabs";
import * as Textarea from "../components/liquid-glass/textarea";
import * as Toast from "../components/liquid-glass/toast";
import * as Toggle from "../components/liquid-glass/toggle";
import * as ToggleGroup from "../components/liquid-glass/toggle-group";
import * as Toolbar from "../components/liquid-glass/toolbar";
import * as Tooltip from "../components/liquid-glass/tooltip";
import sourceText from "./components.tsx?raw";

const source = sourceText.replaceAll("\r\n", "\n");

// demo:accordion
function AccordionDemo() {
  return <Accordion.Accordion defaultValue={["material"]} className="w-full max-w-sm">
    <Accordion.AccordionItem value="material"><Accordion.AccordionTrigger>When should I use glass?</Accordion.AccordionTrigger><Accordion.AccordionContent>Use it on floating controls that sit above moving content.</Accordion.AccordionContent></Accordion.AccordionItem>
    <Accordion.AccordionItem value="keyboard"><Accordion.AccordionTrigger>Can I use a keyboard?</Accordion.AccordionTrigger><Accordion.AccordionContent>Focus a header and press Enter or Space to expand it.</Accordion.AccordionContent></Accordion.AccordionItem>
  </Accordion.Accordion>;
}
// enddemo

// demo:alert
function AlertDemo() {
  return <Alert.Alert className="max-w-sm"><Alert.AlertTitle>Workspace updated</Alert.AlertTitle><Alert.AlertDescription>Your team can now open the new report.</Alert.AlertDescription></Alert.Alert>;
}
// enddemo

// demo:alert-dialog
function AlertDialogDemo() {
  const [removed, setRemoved] = React.useState(false);
  return <div className="grid justify-items-start gap-3">
    <AlertDialog.AlertDialog>
      <AlertDialog.AlertDialogTrigger render={<Button.Button variant="outline" />}>Remove draft</AlertDialog.AlertDialogTrigger>
      <AlertDialog.AlertDialogContent>
        <AlertDialog.AlertDialogTitle>Remove this draft?</AlertDialog.AlertDialogTitle><AlertDialog.AlertDialogDescription>This draft will be permanently removed from your workspace.</AlertDialog.AlertDialogDescription>
        <AlertDialog.AlertDialogFooter><AlertDialog.AlertDialogCancel>Keep draft</AlertDialog.AlertDialogCancel><AlertDialog.AlertDialogAction onClick={() => setRemoved(true)}>Remove draft</AlertDialog.AlertDialogAction></AlertDialog.AlertDialogFooter>
      </AlertDialog.AlertDialogContent>
    </AlertDialog.AlertDialog>
    <output className="text-sm">{removed ? "Draft removed" : "Draft available"}</output>
  </div>;
}
// enddemo

// demo:avatar
function AvatarDemo() {
  return <Avatar.AvatarGroup>{["MJ", "ET", "YK"].map(name => <Avatar.Avatar key={name} size="lg"><Avatar.AvatarFallback>{name}</Avatar.AvatarFallback>{name === "MJ" && <Avatar.AvatarBadge />}</Avatar.Avatar>)}</Avatar.AvatarGroup>;
}
// enddemo

// demo:badge
function BadgeDemo() {
  return <div className="flex flex-wrap gap-2"><Badge.Badge>Draft</Badge.Badge><Badge.Badge variant="primary">In review</Badge.Badge><Badge.Badge variant="outline">Archived</Badge.Badge></div>;
}
// enddemo

// demo:breadcrumb
function BreadcrumbDemo() {
  const [page, setPage] = React.useState("Report");
  return <Breadcrumb.Breadcrumb><Breadcrumb.BreadcrumbList>
    <Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbLink href="#workspace" onClick={event => { event.preventDefault(); setPage("Workspace"); }}>Workspace</Breadcrumb.BreadcrumbLink></Breadcrumb.BreadcrumbItem>
    <Breadcrumb.BreadcrumbSeparator />
    <Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbLink href="#reports" onClick={event => { event.preventDefault(); setPage("Reports"); }}>Reports</Breadcrumb.BreadcrumbLink></Breadcrumb.BreadcrumbItem>
    <Breadcrumb.BreadcrumbSeparator /><Breadcrumb.BreadcrumbItem><Breadcrumb.BreadcrumbPage>{page}</Breadcrumb.BreadcrumbPage></Breadcrumb.BreadcrumbItem>
  </Breadcrumb.BreadcrumbList></Breadcrumb.Breadcrumb>;
}
// enddemo

// demo:button
function ButtonDemo() {
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  React.useEffect(() => {
    if (status !== "saving") return;
    const timer = window.setTimeout(() => setStatus("saved"), 850);
    return () => window.clearTimeout(timer);
  }, [status]);
  return <div className="flex flex-wrap items-center gap-3">
    <Button.Button variant="primary" loading={status === "saving"} loadingLabel="Saving changes…" complete={status === "saved"} completeLabel="Changes saved" onClick={() => setStatus("saving")}>Save changes</Button.Button>
    <Button.Button variant="outline" disabled={status === "saving"} onClick={() => setStatus("idle")}>Reset</Button.Button>
  </div>;
}
// enddemo

// demo:calendar
function CalendarDemo() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 11, 3));
  return <Calendar.Calendar mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11)} footer={day ? day.toLocaleDateString() : "Select a date"} />;
}
// enddemo

// demo:card
function CardDemo() {
  const [saved, setSaved] = React.useState(false);
  return <Card.Card className="w-full max-w-xs" variant="flat">
    <Card.CardHeader><Card.CardTitle>At a glance</Card.CardTitle><Card.CardDescription>Monthly workspace activity</Card.CardDescription></Card.CardHeader>
    <Card.CardContent><span className="text-3xl font-semibold tabular-nums">2,480</span> visits</Card.CardContent>
    <Card.CardFooter><Button.Button variant="outline" complete={saved} completeLabel="Remove bookmark" onClick={() => setSaved(value => !value)}>Bookmark report</Button.Button></Card.CardFooter>
  </Card.Card>;
}
// enddemo

// demo:carousel
function CarouselDemo() {
  return <Carousel.Carousel className="w-[min(21rem,calc(100%-4rem))]" aria-label="Field notes">
    <Carousel.CarouselContent>{["Field notes", "Studio index", "Color studies"].map(title => <Carousel.CarouselItem key={title}><Card.Card className="m-1 min-h-28 justify-center text-center" variant="flat"><Card.CardContent>{title}</Card.CardContent></Card.Card></Carousel.CarouselItem>)}</Carousel.CarouselContent>
    <Carousel.CarouselPrevious /><Carousel.CarouselNext />
  </Carousel.Carousel>;
}
// enddemo

// demo:checkbox
function CheckboxDemo() {
  const [checked, setChecked] = React.useState(false);
  return <label className="inline-flex items-center gap-2 text-sm"><Checkbox.Checkbox checked={checked} onCheckedChange={value => setChecked(value === true)} />{checked ? "Workspace updates enabled" : "Receive workspace updates"}</label>;
}
// enddemo

// demo:collapsible
function CollapsibleDemo() {
  return <Collapsible.Collapsible className="w-full max-w-xs"><Collapsible.CollapsibleTrigger>Connection details</Collapsible.CollapsibleTrigger><Collapsible.CollapsibleContent><p className="p-3 text-sm">Last synced today at 09:24.</p></Collapsible.CollapsibleContent></Collapsible.Collapsible>;
}
// enddemo

// demo:combobox
function ComboboxDemo() {
  const id = React.useId();
  return <div className="w-full max-w-xs"><Combobox.Combobox items={["Busan", "London", "Seoul", "Tokyo"]}>
    <label className="mb-2 block text-sm font-semibold" htmlFor={id}>Search time zones</label>
    <Combobox.ComboboxInput id={id} placeholder="Search by city…" />
    <Combobox.ComboboxContent><Combobox.ComboboxEmpty>No matching cities.</Combobox.ComboboxEmpty><Combobox.ComboboxList>{(city: string) => <Combobox.ComboboxItem key={city} value={city}>{city}</Combobox.ComboboxItem>}</Combobox.ComboboxList></Combobox.ComboboxContent>
  </Combobox.Combobox></div>;
}
// enddemo

// demo:command
function CommandDemo() {
  const [action, setAction] = React.useState("Choose a command");
  return <div className="grid w-full max-w-xs gap-2"><Command.Command><Command.CommandInput placeholder="Type a command…" /><Command.CommandList><Command.CommandEmpty>No commands found.</Command.CommandEmpty><Command.CommandGroup heading="Workspace">
    {["Open projects", "View members", "Manage access"].map(item => <Command.CommandItem key={item} onSelect={() => setAction(item)}>{item}</Command.CommandItem>)}
  </Command.CommandGroup></Command.CommandList></Command.Command><output className="text-sm">{action}</output></div>;
}
// enddemo

// demo:context-menu
function ContextMenuDemo() {
  const [action, setAction] = React.useState("No action selected");
  return <div className="grid w-full max-w-xs gap-3"><ContextMenu.ContextMenu>
    <ContextMenu.ContextMenuTrigger tabIndex={0} className="grid min-h-24 place-items-center rounded-xl border border-dashed border-[var(--lg-border)] p-2 text-center text-sm">Right-click or press Shift + F10</ContextMenu.ContextMenuTrigger>
    <ContextMenu.ContextMenuContent>{["Duplicate", "Rename", "Archive"].map(item => <ContextMenu.ContextMenuItem key={item} onClick={() => setAction(item)}>{item}</ContextMenu.ContextMenuItem>)}</ContextMenu.ContextMenuContent>
  </ContextMenu.ContextMenu><output className="text-sm">{action}</output></div>;
}
// enddemo

// demo:data-table
function DataTableDemo() {
  type Project = { id: string; project: string; members: number };
  const features = React.useMemo(() => TanStack.tableFeatures({
    rowSortingFeature: TanStack.rowSortingFeature, rowPaginationFeature: TanStack.rowPaginationFeature,
    columnVisibilityFeature: TanStack.columnVisibilityFeature, rowSelectionFeature: TanStack.rowSelectionFeature,
    sortedRowModel: TanStack.createSortedRowModel(), paginatedRowModel: TanStack.createPaginatedRowModel(),
    sortFns: { alphanumeric: TanStack.sortFn_alphanumeric },
  }), []);
  const data = React.useMemo<Project[]>(() => [
    { id: "a", project: "Atlas", members: 12 }, { id: "b", project: "Begonia", members: 4 },
    { id: "c", project: "Cedar", members: 18 }, { id: "d", project: "Dawn", members: 10 },
  ], []);
  const columns = React.useMemo<TanStack.ColumnDef<typeof features, Project>[]>(() => [
    { accessorKey: "project", header: ({ column }) => <DataTable.DataTableColumnHeader column={column} title="Project" /> },
    { accessorKey: "members", header: ({ column }) => <DataTable.DataTableColumnHeader column={column} title="Members" /> },
  ], []);
  const table = TanStack.useTable({ features, data, columns, getRowId: row => row.id, initialState: { pagination: { pageIndex: 0, pageSize: 2 } } });
  return <div className="grid w-full max-w-md gap-3"><DataTable.DataTable table={table} caption="Workspace projects" /><DataTable.DataTablePagination table={table} pageSizes={[2, 4]} /></div>;
}
// enddemo

// demo:date-picker
function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 11, 3));
  return <div className="w-full max-w-xs"><DatePicker.DatePicker label="Review date" value={date} onValueChange={setDate} /></div>;
}
// enddemo

// demo:dialog
function DialogDemo() {
  const [label, setLabel] = React.useState("Studio North");
  const [draft, setDraft] = React.useState(label);
  return <div className="grid justify-items-start gap-3"><Dialog.Dialog onOpenChange={open => { if (open) setDraft(label); }}>
    <Dialog.DialogTrigger render={<Button.Button />}>Edit workspace</Dialog.DialogTrigger>
    <Dialog.DialogContent>
      <Dialog.DialogHeader><Dialog.DialogTitle>Edit workspace</Dialog.DialogTitle><Dialog.DialogDescription>Choose a name your teammates can recognize in their workspace switcher.</Dialog.DialogDescription></Dialog.DialogHeader>
      <Label.Label>Workspace name<Input.Input value={draft} onChange={event => setDraft(event.target.value)} className="mt-2" /></Label.Label>
      <Dialog.DialogFooter><Dialog.DialogClose render={<Button.Button variant="outline" />}>Cancel</Dialog.DialogClose><Dialog.DialogClose render={<Button.Button variant="primary" disabled={!draft.trim()} />} onClick={() => setLabel(draft.trim())}>Save changes</Dialog.DialogClose></Dialog.DialogFooter>
    </Dialog.DialogContent>
  </Dialog.Dialog><output className="text-sm">{label}</output></div>;
}
// enddemo

// demo:drawer
function DrawerDemo() {
  return <Drawer.Drawer swipeDirection="down"><Drawer.DrawerTrigger render={<Button.Button />}>Quick settings</Drawer.DrawerTrigger>
    <Drawer.DrawerContent><Drawer.DrawerHeader><Drawer.DrawerTitle>Quick settings</Drawer.DrawerTitle><Drawer.DrawerDescription>Choose how this workspace updates.</Drawer.DrawerDescription></Drawer.DrawerHeader>
    <label className="flex items-center gap-3 px-5"><Switch.Switch defaultChecked /> Enable updates</label><Drawer.DrawerFooter><Drawer.DrawerClose render={<Button.Button variant="primary" />}>Done</Drawer.DrawerClose></Drawer.DrawerFooter></Drawer.DrawerContent>
  </Drawer.Drawer>;
}
// enddemo

// demo:dropdown-menu
function DropdownMenuDemo() {
  const [selected, setSelected] = React.useState("No action selected");
  return <div className="grid justify-items-start gap-3"><DropdownMenu.DropdownMenu>
    <DropdownMenu.DropdownMenuTrigger render={<Button.Button />}>Workspace actions</DropdownMenu.DropdownMenuTrigger>
    <DropdownMenu.DropdownMenuContent align="start"><DropdownMenu.DropdownMenuGroup><DropdownMenu.DropdownMenuLabel>Current project</DropdownMenu.DropdownMenuLabel>
      {["Rename project", "Duplicate project", "Export project"].map(item => <DropdownMenu.DropdownMenuItem key={item} onClick={() => setSelected(item)}>{item}</DropdownMenu.DropdownMenuItem>)}
    </DropdownMenu.DropdownMenuGroup></DropdownMenu.DropdownMenuContent>
  </DropdownMenu.DropdownMenu><output className="text-sm">{selected}</output></div>;
}
// enddemo

// demo:field
function FieldDemo() {
  return <Field.Field name="displayName" className="w-full max-w-xs"><Field.FieldLabel>Display name</Field.FieldLabel><Field.FieldControl required defaultValue="Jamie" /><Field.FieldDescription>This name appears beside your comments.</Field.FieldDescription><Field.FieldError match="valueMissing">Enter a display name.</Field.FieldError></Field.Field>;
}
// enddemo

// demo:fieldset
function FieldsetDemo() {
  return <Fieldset.Fieldset className="w-full max-w-xs"><Fieldset.FieldsetLegend>Profile</Fieldset.FieldsetLegend>
    <Field.Field name="city"><Field.FieldLabel>City</Field.FieldLabel><Field.FieldControl defaultValue="Seoul" /></Field.Field>
    <Field.Field name="team"><Field.FieldLabel>Team</Field.FieldLabel><Field.FieldControl defaultValue="Design" /></Field.Field>
  </Fieldset.Fieldset>;
}
// enddemo

// demo:form
function FormDemo() {
  const [name, setName] = React.useState("Jamie");
  const [saved, setSaved] = React.useState(name);
  return <Form.Form className="grid w-full max-w-xs gap-3" onFormSubmit={() => setSaved(name)} onReset={() => setName(saved)}>
    <Field.Field name="name"><Field.FieldLabel>Display name</Field.FieldLabel><Field.FieldControl value={name} onValueChange={setName} required /><Field.FieldError match="valueMissing">Enter your name.</Field.FieldError></Field.Field>
    <div className="flex flex-wrap gap-2"><Button.Button type="submit" variant="primary">Save profile</Button.Button><Button.Button type="reset" variant="outline">Reset</Button.Button></div>
    <output className="text-sm">Saved profile · {saved}</output>
  </Form.Form>;
}
// enddemo

// demo:hover-card
function HoverCardDemo() {
  return <HoverCard.HoverCard>
    <HoverCard.HoverCardTrigger render={<a href="mailto:jules@example.com" className="font-semibold underline underline-offset-4" />}>Jules Patel</HoverCard.HoverCardTrigger>
    <HoverCard.HoverCardContent><strong>Jules Patel</strong><p className="text-sm text-[var(--lg-muted)]">Design systems lead · Studio North</p></HoverCard.HoverCardContent>
  </HoverCard.HoverCard>;
}
// enddemo

// demo:image-card
function ImageCardDemo() {
  return <ImageCard.ImageCard src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=82" alt="Mountain ridges reflected in a lake" caption="Alpine reflections · Field notes" />;
}
// enddemo

// demo:input
function InputDemo() {
  return <Label.Label className="grid w-full max-w-xs gap-2">Workspace URL<Input.Input type="url" placeholder="https://example.com" /></Label.Label>;
}
// enddemo

// demo:input-group
function InputGroupDemo() {
  const [query, setQuery] = React.useState("");
  return <InputGroup.InputGroup className="w-full max-w-xs">
    <InputGroup.InputGroupAddon><InputGroup.InputGroupText>Find</InputGroup.InputGroupText></InputGroup.InputGroupAddon>
    <InputGroup.InputGroupInput aria-label="Search projects" placeholder="Search projects…" value={query} onChange={event => setQuery(event.target.value)} />
    <InputGroup.InputGroupAddon align="inline-end"><InputGroup.InputGroupButton variant="ghost" onClick={() => setQuery("")}>Clear</InputGroup.InputGroupButton></InputGroup.InputGroupAddon>
  </InputGroup.InputGroup>;
}
// enddemo

// demo:input-otp
function InputOTPDemo() {
  const [digits, setDigits] = React.useState("");
  return <div className="grid gap-2"><InputOTP.InputOTP aria-label="Verification code" maxLength={6} value={digits} onChange={setDigits} inputMode="numeric" pattern="[0-9]*">
    <InputOTP.InputOTPGroup>{[0, 1, 2].map(index => <InputOTP.InputOTPSlot key={index} index={index} />)}</InputOTP.InputOTPGroup>
    <InputOTP.InputOTPSeparator />
    <InputOTP.InputOTPGroup>{[3, 4, 5].map(index => <InputOTP.InputOTPSlot key={index} index={index} />)}</InputOTP.InputOTPGroup>
  </InputOTP.InputOTP><output className="text-sm">{digits.length === 6 ? "Code ready" : "Enter your six-digit code"}</output></div>;
}
// enddemo

// demo:label
function LabelDemo() {
  const id = React.useId();
  return <div className="grid w-full max-w-xs gap-2"><Label.Label htmlFor={id}>Project name</Label.Label><Input.Input id={id} defaultValue="Studio North" /></div>;
}
// enddemo

// demo:marquee
function MarqueeDemo() {
  return <Marquee.Marquee className="w-full max-w-sm" items={["Design", "Engineering", "Editorial", "Research"]} label="Workspace teams" duration={16} />;
}
// enddemo

// demo:menubar
function MenubarDemo() {
  const [last, setLast] = React.useState("Ready");
  return <div className="grid gap-3"><Menubar.Menubar aria-label="Document commands">
    <Menubar.MenubarMenu><Menubar.MenubarTrigger>File</Menubar.MenubarTrigger><Menubar.MenubarContent><Menubar.MenubarItem onClick={() => setLast("New file")}>New file</Menubar.MenubarItem><Menubar.MenubarItem onClick={() => setLast("Exported")}>Export</Menubar.MenubarItem></Menubar.MenubarContent></Menubar.MenubarMenu>
    <Menubar.MenubarMenu><Menubar.MenubarTrigger>Edit</Menubar.MenubarTrigger><Menubar.MenubarContent><Menubar.MenubarItem onClick={() => setLast("Undone")}>Undo</Menubar.MenubarItem></Menubar.MenubarContent></Menubar.MenubarMenu>
  </Menubar.Menubar><output className="text-sm">{last}</output></div>;
}
// enddemo

// demo:meter
function MeterDemo() {
  const [percent, setPercent] = React.useState(64);
  return <div className="grid w-full max-w-xs gap-3"><Meter.Meter value={percent}>
    <div className="flex justify-between"><Meter.MeterLabel>Workspace storage</Meter.MeterLabel><Meter.MeterValue /></div>
    <Meter.MeterTrack><Meter.MeterIndicator /></Meter.MeterTrack>
  </Meter.Meter><Slider.Slider value={percent} onValueChange={value => setPercent(value)} thumbLabels={["Percent used"]} /></div>;
}
// enddemo

// demo:navigation-menu
function NavigationMenuDemo() {
  const [section, setSection] = React.useState("Overview");
  return <div className="grid gap-3"><NavigationMenu.NavigationMenu aria-label="Studio navigation">
    <NavigationMenu.NavigationMenuList>
      <NavigationMenu.NavigationMenuItem><NavigationMenu.NavigationMenuTrigger>Discover</NavigationMenu.NavigationMenuTrigger><NavigationMenu.NavigationMenuContent>
        {["Collections", "Stories"].map(item => <NavigationMenu.NavigationMenuLink key={item} href="#discover" onClick={event => { event.preventDefault(); setSection(item); }}>{item}</NavigationMenu.NavigationMenuLink>)}
      </NavigationMenu.NavigationMenuContent></NavigationMenu.NavigationMenuItem>
      <NavigationMenu.NavigationMenuItem><NavigationMenu.NavigationMenuLink href="#overview" onClick={event => { event.preventDefault(); setSection("Overview"); }}>Overview</NavigationMenu.NavigationMenuLink></NavigationMenu.NavigationMenuItem>
    </NavigationMenu.NavigationMenuList><NavigationMenu.NavigationMenuViewport />
  </NavigationMenu.NavigationMenu><output className="text-sm">Current section · {section}</output></div>;
}
// enddemo

// demo:number-field
function NumberFieldDemo() {
  const id = React.useId();
  return <NumberField.NumberField id={id} defaultValue={3} min={1} max={12} className="w-fit"><label htmlFor={id} className="text-sm font-semibold">Seats</label><NumberField.NumberFieldGroup>
    <NumberField.NumberFieldDecrement aria-label="Remove one seat" /><NumberField.NumberFieldInput /><NumberField.NumberFieldIncrement aria-label="Add one seat" />
  </NumberField.NumberFieldGroup></NumberField.NumberField>;
}
// enddemo

// demo:pagination
function PaginationDemo() {
  const [page, setPage] = React.useState(1);
  return <div className="grid gap-3 text-center"><Pagination.Pagination><Pagination.PaginationContent>
    {[1, 2, 3].map(item => <Pagination.PaginationItem key={item}><Pagination.PaginationLink href={"#page-" + item} isActive={page === item} onClick={event => { event.preventDefault(); setPage(item); }}>{item}</Pagination.PaginationLink></Pagination.PaginationItem>)}
  </Pagination.PaginationContent></Pagination.Pagination><output className="text-sm">Page {page} of 3</output></div>;
}
// enddemo

// demo:popover
function PopoverDemo() {
  const [digest, setDigest] = React.useState(false);
  return <Popover.Popover><Popover.PopoverTrigger render={<Button.Button />}>Notifications</Popover.PopoverTrigger><Popover.PopoverContent>
    <Popover.PopoverTitle>Notification preferences</Popover.PopoverTitle><Popover.PopoverDescription>Schedule a summary of activity instead of individual updates.</Popover.PopoverDescription>
    <label className="flex items-center justify-between gap-3 text-sm">Daily digest <Switch.Switch checked={digest} onCheckedChange={setDigest} /></label><Popover.PopoverClose render={<Button.Button variant="outline" />}>Done</Popover.PopoverClose>
  </Popover.PopoverContent></Popover.Popover>;
}
// enddemo

// demo:progress
function ProgressDemo() {
  const [progress, setProgress] = React.useState(45);
  return <div className="grid w-full max-w-xs gap-3"><div className="flex justify-between text-sm"><span>Import progress</span><output>{progress}%</output></div>
    <Progress.Progress value={progress} aria-label="Import progress" /><Button.Button className="w-fit" onClick={() => setProgress(value => value === 100 ? 0 : Math.min(100, value + 15))}>{progress === 100 ? "Restart" : "Import more"}</Button.Button>
  </div>;
}
// enddemo

// demo:radio-group
function RadioGroupDemo() {
  return <RadioGroup.RadioGroup aria-label="Preferred layout" name="layout" defaultValue="grid">
    <label className="flex items-center gap-2"><RadioGroup.RadioGroupItem value="grid" />Grid view</label><label className="flex items-center gap-2"><RadioGroup.RadioGroupItem value="list" />List view</label>
  </RadioGroup.RadioGroup>;
}
// enddemo

// demo:resizable
function ResizableDemo() {
  return <div className="h-40 w-full max-w-sm overflow-hidden rounded-xl border border-[var(--lg-border)]"><Resizable.ResizablePanelGroup orientation="horizontal">
    <Resizable.ResizablePanel defaultSize="40%" minSize="25%"><div className="grid h-full place-items-center p-2 text-sm">Projects</div></Resizable.ResizablePanel>
    <Resizable.ResizableHandle withHandle /><Resizable.ResizablePanel defaultSize="60%" minSize="30%"><div className="grid h-full place-items-center p-2 text-sm">Details</div></Resizable.ResizablePanel>
  </Resizable.ResizablePanelGroup></div>;
}
// enddemo

// demo:scroll-area
function ScrollAreaDemo() {
  return <ScrollArea.ScrollArea className="h-36 w-full max-w-xs rounded-xl border border-[var(--lg-border)]" viewportProps={{ "aria-label": "Recent drafts", tabIndex: 0 }}>
    <ul className="m-0 grid gap-3 p-4 text-sm">{["Atlas", "Brighton", "Cedar", "Dawn", "Elm", "Field notes", "Gallery"].map(item => <li key={item}>{item}</li>)}</ul>
  </ScrollArea.ScrollArea>;
}
// enddemo

// demo:select
function SelectDemo() {
  const [region, setRegion] = React.useState("seoul");
  return <div className="grid w-full max-w-xs gap-3">
    <Select.Select value={region} onValueChange={value => { if (value) setRegion(value); }} items={{ seoul: "Seoul", berlin: "Berlin", toronto: "Toronto" }}>
      <Select.SelectTrigger aria-label="Region"><Select.SelectValue /></Select.SelectTrigger>
      <Select.SelectContent><Select.SelectItem value="seoul">Seoul</Select.SelectItem><Select.SelectItem value="berlin">Berlin</Select.SelectItem><Select.SelectItem value="toronto">Toronto</Select.SelectItem></Select.SelectContent>
    </Select.Select>
    <label className="grid gap-2 text-sm">Native select<Select.NativeSelect value={region} onChange={event => setRegion(event.target.value)}>
      <Select.NativeSelectOption value="seoul">Seoul</Select.NativeSelectOption><Select.NativeSelectOption value="berlin">Berlin</Select.NativeSelectOption><Select.NativeSelectOption value="toronto">Toronto</Select.NativeSelectOption>
    </Select.NativeSelect></label>
  </div>;
}
// enddemo

// demo:separator
function SeparatorDemo() {
  return <div className="grid w-full max-w-xs gap-3"><strong>Workspace settings</strong><Separator.Separator /><p className="text-sm text-[var(--lg-muted)]">Manage members and access.</p></div>;
}
// enddemo

// demo:sheet
function SheetDemo() {
  const [focusMode, setFocusMode] = React.useState(false);
  return <Sheet.Sheet><Sheet.SheetTrigger render={<Button.Button />}>Open preferences</Sheet.SheetTrigger><Sheet.SheetContent side="right">
    <Sheet.SheetHeader><Sheet.SheetTitle>Preferences</Sheet.SheetTitle><Sheet.SheetDescription>Manage your workspace display.</Sheet.SheetDescription></Sheet.SheetHeader>
    <label className="flex items-center gap-3"><Switch.Switch checked={focusMode} onCheckedChange={setFocusMode} /> Focus mode</label>
    <Sheet.SheetFooter><Sheet.SheetClose render={<Button.Button variant="primary" />}>Done</Sheet.SheetClose></Sheet.SheetFooter>
  </Sheet.SheetContent></Sheet.Sheet>;
}
// enddemo

// demo:sidebar
function SidebarDemo() {
  const [page, setPage] = React.useState("Projects");
  return <Sidebar.SidebarProvider className="min-h-48 max-w-lg overflow-hidden rounded-xl border border-[var(--lg-border)]">
    <Sidebar.Sidebar collapsible="offcanvas" variant="floating"><Sidebar.SidebarHeader>Studio North</Sidebar.SidebarHeader><Sidebar.SidebarContent><Sidebar.SidebarMenu>
      {["Projects", "People"].map(item => <Sidebar.SidebarMenuItem key={item}><Sidebar.SidebarMenuButton isActive={page === item} onClick={() => setPage(item)}>{item}</Sidebar.SidebarMenuButton></Sidebar.SidebarMenuItem>)}
    </Sidebar.SidebarMenu></Sidebar.SidebarContent></Sidebar.Sidebar>
    <Sidebar.SidebarInset className="min-w-0 gap-3 p-4"><Sidebar.SidebarTrigger /><output className="text-sm">{page}</output></Sidebar.SidebarInset>
  </Sidebar.SidebarProvider>;
}
// enddemo

// demo:skeleton
function SkeletonDemo() {
  const [loading, setLoading] = React.useState(true);
  return <div className="grid w-full max-w-xs gap-3">
    {loading ? <div aria-label="Loading profile" role="status" className="flex items-center gap-3"><Skeleton.Skeleton className="size-10 rounded-full" /><div className="grid flex-1 gap-2"><Skeleton.Skeleton className="h-3 w-3/4" /><Skeleton.Skeleton className="h-3 w-1/2" /></div></div> : <div className="flex min-h-10 items-center gap-3 text-sm"><Avatar.Avatar><Avatar.AvatarFallback>MN</Avatar.AvatarFallback></Avatar.Avatar> Min Nguyen · Editor</div>}
    <Button.Button variant="outline" className="w-fit" onClick={() => setLoading(value => !value)}>{loading ? "Show content" : "Show skeleton"}</Button.Button>
  </div>;
}
// enddemo

// demo:slider
function SliderDemo() {
  const [volume, setVolume] = React.useState(42);
  return <div className="grid w-full max-w-xs"><div className="flex justify-between text-sm"><span>Volume</span><output>{volume}%</output></div><Slider.Slider value={volume} onValueChange={value => setVolume(value)} thumbLabels={["Volume"]} /></div>;
}
// enddemo

// demo:sonner
function SonnerDemo() {
  return <div><Sonner.Toaster /><Button.Button onClick={() => Sonner.toast.success("Import complete", { description: "Three records were added." })}>Show notification</Button.Button></div>;
}
// enddemo

// demo:switch
function SwitchDemo() {
  const [enabled, setEnabled] = React.useState(true);
  return <label className="flex items-center gap-3 text-sm font-medium"><Switch.Switch checked={enabled} onCheckedChange={setEnabled} />{enabled ? "Sync enabled" : "Sync paused"}</label>;
}
// enddemo

// demo:table
function TableDemo() {
  return <Table.Table><Table.TableCaption>Workspace team members</Table.TableCaption>
    <Table.TableHeader><Table.TableRow><Table.TableHead scope="col">Name</Table.TableHead><Table.TableHead scope="col">Role</Table.TableHead><Table.TableHead scope="col">Status</Table.TableHead></Table.TableRow></Table.TableHeader>
    <Table.TableBody><Table.TableRow><Table.TableCell>Min Nguyen</Table.TableCell><Table.TableCell>Editor</Table.TableCell><Table.TableCell><Badge.Badge>Active</Badge.Badge></Table.TableCell></Table.TableRow><Table.TableRow><Table.TableCell>Erin Turner</Table.TableCell><Table.TableCell>Designer</Table.TableCell><Table.TableCell><Badge.Badge variant="outline">Invited</Badge.Badge></Table.TableCell></Table.TableRow></Table.TableBody>
  </Table.Table>;
}
// enddemo

// demo:tabs
function TabsDemo() {
  return <Tabs.Tabs defaultValue="overview" className="w-full max-w-xs">
    <Tabs.TabsList aria-label="Workspace view"><Tabs.TabsTrigger value="overview">Overview</Tabs.TabsTrigger><Tabs.TabsTrigger value="activity">Activity</Tabs.TabsTrigger></Tabs.TabsList>
    <Tabs.TabsContent value="overview" className="py-2 text-sm">Your workspace has 12 active projects.</Tabs.TabsContent>
    <Tabs.TabsContent value="activity" className="py-2 text-sm">Three reports were updated this week.</Tabs.TabsContent>
  </Tabs.Tabs>;
}
// enddemo

// demo:textarea
function TextareaDemo() {
  const [message, setMessage] = React.useState("");
  return <Label.Label className="grid w-full max-w-xs gap-2">Project note<Textarea.Textarea value={message} onChange={event => setMessage(event.target.value)} placeholder="Share an update…" maxLength={180} /><span className="justify-self-end text-xs text-[var(--lg-muted)]">{message.length} / 180</span></Label.Label>;
}
// enddemo

// demo:toast
function ToastDemo() {
  function Notify() {
    const manager = Toast.useToast();
    return <Button.Button onClick={() => manager.add({ title: "Draft saved", description: "Your team can review the latest version.", timeout: 4000, type: "success" })}>Show toast</Button.Button>;
  }
  return <Toast.ToastProvider><Notify /><Toast.Toaster /></Toast.ToastProvider>;
}
// enddemo

// demo:toggle
function ToggleDemo() {
  return <Toggle.Toggle aria-label="Bookmark report">Bookmark</Toggle.Toggle>;
}
// enddemo

// demo:toggle-group
function ToggleGroupDemo() {
  return <ToggleGroup.ToggleGroup aria-label="View density" defaultValue={["Comfortable"]}><ToggleGroup.ToggleGroupItem value="Compact">Compact</ToggleGroup.ToggleGroupItem><ToggleGroup.ToggleGroupItem value="Comfortable">Comfortable</ToggleGroup.ToggleGroupItem></ToggleGroup.ToggleGroup>;
}
// enddemo

// demo:toolbar
function ToolbarDemo() {
  const [feedback, setFeedback] = React.useState("Ready to edit");
  return <div className="grid gap-3"><Toolbar.Toolbar aria-label="Editing tools"><Toolbar.ToolbarGroup><Toolbar.ToolbarButton onClick={() => setFeedback("Made bold")}>Bold</Toolbar.ToolbarButton><Toolbar.ToolbarButton onClick={() => setFeedback("Made italic")}>Italic</Toolbar.ToolbarButton></Toolbar.ToolbarGroup><Toolbar.ToolbarSeparator /><Toolbar.ToolbarButton onClick={() => setFeedback("Formatting cleared")}>Clear</Toolbar.ToolbarButton></Toolbar.Toolbar><output className="text-sm">{feedback}</output></div>;
}
// enddemo

// demo:tooltip
function TooltipDemo() {
  return <Tooltip.TooltipProvider delay={250}><Tooltip.Tooltip><Tooltip.TooltipTrigger render={<Button.Button variant="outline" />}>Usage details</Tooltip.TooltipTrigger><Tooltip.TooltipContent>Includes workspaces created in the last 30 days.</Tooltip.TooltipContent></Tooltip.Tooltip></Tooltip.TooltipProvider>;
}
// enddemo

const examples = {
  "accordion": [AccordionDemo, "value / defaultValue, multiple, onValueChange"],
  "alert": [AlertDemo, "variant, role, title and description slots"],
  "alert-dialog": [AlertDialogDemo, "open / defaultOpen, onOpenChange, initialFocus, finalFocus"],
  "avatar": [AvatarDemo, "size, image, fallback, avatar group, status badge"],
  "badge": [BadgeDemo, "variant, className"],
  "breadcrumb": [BreadcrumbDemo, "href, current page, separator, ellipsis"],
  "button": [ButtonDemo, "variant, size, disabled, loading and loadingLabel, complete and completeLabel"],
  "calendar": [CalendarDemo, "mode, selected, onSelect, disabled, locale, numberOfMonths"],
  "card": [CardDemo, "variant, header, content, action and footer slots"],
  "carousel": [CarouselDemo, "orientation, opts, plugins, setApi, previous and next labels"],
  "checkbox": [CheckboxDemo, "checked / defaultChecked, onCheckedChange, indeterminate, name, required"],
  "collapsible": [CollapsibleDemo, "open / defaultOpen, onOpenChange, disabled"],
  "combobox": [ComboboxDemo, "items, value / defaultValue, onValueChange, inputValue, filter"],
  "command": [CommandDemo, "value / defaultValue, onSelect, filter, shouldFilter, dialog"],
  "context-menu": [ContextMenuDemo, "open / defaultOpen, onOpenChange, collisionPadding, submenu"],
  "data-table": [DataTableDemo, "table, caption, emptyMessage, column sorting and pagination"],
  "date-picker": [DatePickerDemo, "value, onValueChange, locale, disabledDates, startMonth, endMonth"],
  "dialog": [DialogDemo, "open / defaultOpen, onOpenChange, modal, initialFocus, finalFocus, showCloseButton"],
  "drawer": [DrawerDemo, "open / defaultOpen, swipeDirection, snapPoints, onOpenChange"],
  "dropdown-menu": [DropdownMenuDemo, "side, align, collisionPadding, checkbox groups, radio groups, submenus"],
  "field": [FieldDemo, "name, invalid, label, control, description and errors"],
  "fieldset": [FieldsetDemo, "disabled, legend, grouped controls"],
  "form": [FormDemo, "onFormSubmit, onReset, errors, validationMode"],
  "hover-card": [HoverCardDemo, "delay, closeDelay, open / defaultOpen, side, align"],
  "image-card": [ImageCardDemo, "src, alt, caption, imageClassName"],
  "input": [InputDemo, "type, name, value / defaultValue, onChange, aria-invalid, disabled"],
  "input-group": [InputGroupDemo, "addon alignment, input, textarea, text and button slots"],
  "input-otp": [InputOTPDemo, "maxLength, pattern, value / defaultValue, onChange, onComplete"],
  "label": [LabelDemo, "htmlFor, disabled visual state"],
  "marquee": [MarqueeDemo, "items, dir, duration, defaultPaused, pauseLabel, resumeLabel"],
  "menubar": [MenubarDemo, "orientation, menu groups, item types, roving keyboard focus"],
  "meter": [MeterDemo, "value, min, max, label and value slots, format"],
  "navigation-menu": [NavigationMenuDemo, "value / defaultValue, delay, list, content, link and viewport"],
  "number-field": [NumberFieldDemo, "value / defaultValue, onValueChange, onValueCommitted, min, max, step, locale"],
  "pagination": [PaginationDemo, "isActive, href, previous, next, ellipsis"],
  "popover": [PopoverDemo, "open / defaultOpen, onOpenChange, side, align, offsets"],
  "progress": [ProgressDemo, "value, min, max, indeterminate, accessible label"],
  "radio-group": [RadioGroupDemo, "name, value / defaultValue, onValueChange, orientation, required"],
  "resizable": [ResizableDemo, "orientation, defaultSize, minSize, withHandle"],
  "scroll-area": [ScrollAreaDemo, "viewportProps, className, children"],
  "select": [SelectDemo, "value / defaultValue, onValueChange, items, side, align, NativeSelect"],
  "separator": [SeparatorDemo, "orientation, decorative"],
  "sheet": [SheetDemo, "side, open / defaultOpen, onOpenChange, closeLabel, initialFocus"],
  "sidebar": [SidebarDemo, "open / defaultOpen, onOpenChange, side, variant, collapsible, mobileTitle"],
  "skeleton": [SkeletonDemo, "className, width and height utilities, reduced motion"],
  "slider": [SliderDemo, "value / defaultValue, onValueChange, min, max, step, orientation, thumbLabels"],
  "sonner": [SonnerDemo, "position, duration, visibleToasts, toastOptions, imported toast API"],
  "switch": [SwitchDemo, "name, checked / defaultChecked, onCheckedChange, disabled"],
  "table": [TableDemo, "containerProps, caption, body and footer"],
  "tabs": [TabsDemo, "value / defaultValue, onValueChange, orientation, activationMode"],
  "textarea": [TextareaDemo, "rows, maxLength, value / defaultValue, onChange, aria-invalid"],
  "toast": [ToastDemo, "ToastProvider, useToast, add, close, timeout and actionProps"],
  "toggle": [ToggleDemo, "pressed / defaultPressed, onPressedChange, size, disabled"],
  "toggle-group": [ToggleGroupDemo, "value / defaultValue, multiple, orientation, onValueChange"],
  "toolbar": [ToolbarDemo, "orientation, loopFocus, grouped buttons, links and separators"],
  "tooltip": [TooltipDemo, "delay, closeDelay, side, align, collisionPadding"],
} satisfies Record<string, [React.ComponentType, string]>;

function snippet(slug: string) {
  const body = source.split("// demo:" + slug + "\n")[1]?.split("// enddemo")[0]?.trim();
  if (!body) throw new Error("Missing component example for " + slug);
  const imports = source.split("\n").filter(line => {
    const alias = line.match(/^import \* as (\w+) from /)?.[1];
    return alias && new RegExp("\\b" + alias + "\\.").test(body);
  }).map(line => line.replace("../components/liquid-glass/", "@/components/liquid-glass/"));
  return ['"use client";', "", ...imports, "", "export default " + body].join("\n");
}

export const componentDemos: Record<string, { Demo: React.ComponentType; code: string; options: string }> = Object.fromEntries(
  Object.entries(examples).map(([slug, [Demo, options]]) => [slug, { Demo, code: snippet(slug), options }]),
);
