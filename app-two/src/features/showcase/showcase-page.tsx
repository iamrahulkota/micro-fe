import { useState } from "react";
import {
  // UI Components
  Button,
  buttonVariants,
  Input,
  Textarea,
  Label,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
  Badge,
  badgeVariants,
  Separator,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  Checkbox,
  Switch,
  RadioGroup,
  RadioGroupItem,
  Slider,
  Progress,
  Skeleton,
  Avatar,
  AvatarImage,
  AvatarFallback,
  ScrollArea,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Alert,
  AlertTitle,
  AlertDescription,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Toaster,
  // Common Components
  PageLoader,
  EmptyState,
  ErrorState,
  ConfirmationDialog,
  // Layout
  PageContainer,
  // Providers & Hooks
  useTheme,
  // Utilities
  cn,
} from "@micro-fe/shared-ui";

import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  PlusIcon,
  TerminalIcon,
  AlertCircleIcon,
  MailIcon,
  BellIcon,
  SearchIcon,
  CalendarIcon,
  UserIcon,
  SettingsIcon,
  InfoIcon,
  TrashIcon,
} from "lucide-react";

export function ShowcasePage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertDialogOpen, setAlertDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState([60]);
  const [progressValue] = useState(60);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [radioValue, setRadioValue] = useState("option-1");
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <PageContainer
      title="Component Showcase"
      description="Every shared component from @micro-fe/shared-ui — App Two (Teal Theme)"
    >
      <Toaster />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ---- 1. Buttons ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>
              All variants, sizes, icon buttons, and disabled state
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Variants</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="default">Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Icon &amp; Disabled</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="icon">
                  <PlusIcon />
                </Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">As link (buttonVariants)</p>
              <a href="#" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
                Link styled as Button
              </a>
            </div>
          </CardContent>
        </Card>

        {/* ---- 2. Badges ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>All 4 badge variants</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
            <p className="text-muted-foreground text-xs">
              Using <code className="text-xs">badgeVariants</code>:{" "}
              <a href="#" className={cn(badgeVariants({ variant: "secondary" }), "no-underline")}>
                Link as Badge
              </a>
            </p>
          </CardContent>
        </Card>

        {/* ---- 3. Inputs & Forms ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Inputs &amp; Forms</CardTitle>
            <CardDescription>
              Input, Textarea, Label, Checkbox, Switch, RadioGroup, Slider, Select
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="text-input">Name</Label>
              <Input id="text-input" type="text" placeholder="Enter your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-input">Email</Label>
              <Input id="email-input" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="disabled-input">Disabled Input</Label>
              <Input id="disabled-input" disabled placeholder="Cannot edit" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="textarea">Bio</Label>
              <Textarea id="textarea" placeholder="Tell us about yourself..." />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={checkboxChecked}
                onCheckedChange={(v) => setCheckboxChecked(v === true)}
              />
              <Label htmlFor="terms">Accept terms and conditions</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="notifications"
                checked={switchChecked}
                onCheckedChange={setSwitchChecked}
              />
              <Label htmlFor="notifications">Enable notifications</Label>
            </div>
            <div className="space-y-2">
              <Label>Preferred contact</Label>
              <RadioGroup value={radioValue} onValueChange={setRadioValue}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-1" id="r1" />
                  <Label htmlFor="r1">Email</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-2" id="r2" />
                  <Label htmlFor="r2">Phone</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-3" id="r3" />
                  <Label htmlFor="r3">SMS</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label>Volume ({sliderValue[0]}%)</Label>
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                step={1}
              />
            </div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Countries</SelectLabel>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="in">India</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* ---- 4. Cards ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Card Example</CardTitle>
            <CardDescription>
              Demonstrates Card with all sub-components
            </CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">
                <SettingsIcon className="mr-1 h-4 w-4" /> Settings
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This card uses CardHeader, CardTitle, CardDescription, CardContent,
              CardFooter, and CardAction. It serves as a container for grouped
              information.
            </p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="ghost">Cancel</Button>
            <Button>Save</Button>
          </CardFooter>
        </Card>

        {/* ---- 5. Tabs ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>A tabbed interface with 3 panels</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="account">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="mt-4 space-y-2">
                <p className="text-sm">
                  Manage your account details and preferences here.
                </p>
                <Input placeholder="Display name" />
              </TabsContent>
              <TabsContent value="password" className="mt-4 space-y-2">
                <p className="text-sm">
                  Update your password to keep your account secure.
                </p>
                <Input type="password" placeholder="New password" />
              </TabsContent>
              <TabsContent value="settings" className="mt-4 space-y-2">
                <p className="text-sm">
                  Configure application settings and notification preferences.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* ---- 6. Accordion ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Accordion</CardTitle>
            <CardDescription>Collapsible content sections</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>What is this design system?</AccordionTrigger>
                <AccordionContent>
                  A shared component library built on top of Radix UI and Tailwind
                  CSS, providing consistent styling across micro-frontends.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I use it?</AccordionTrigger>
                <AccordionContent>
                  Import components from <code>@micro-fe/shared-ui</code> and use
                  them in your React application. All theming is handled
                  automatically.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Can I customize the theme?</AccordionTrigger>
                <AccordionContent>
                  Yes! Use the <code>useTheme</code> hook to toggle between light,
                  dark, and system themes. CSS variables control the color palette.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* ---- 7. Table ---- */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Table</CardTitle>
            <CardDescription>Tabular data with status badges</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>Team members directory</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Alice Johnson</TableCell>
                  <TableCell>alice@example.com</TableCell>
                  <TableCell>Admin</TableCell>
                  <TableCell>
                    <Badge variant="default">Active</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Bob Smith</TableCell>
                  <TableCell>bob@example.com</TableCell>
                  <TableCell>Developer</TableCell>
                  <TableCell>
                    <Badge variant="default">Active</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Carol White</TableCell>
                  <TableCell>carol@example.com</TableCell>
                  <TableCell>Designer</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Away</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dave Brown</TableCell>
                  <TableCell>dave@example.com</TableCell>
                  <TableCell>QA Engineer</TableCell>
                  <TableCell>
                    <Badge variant="destructive">Offline</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* ---- 8. Dialog ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Dialog</CardTitle>
            <CardDescription>Modal dialog with form fields</CardDescription>
          </CardHeader>
          <CardContent>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <UserIcon className="mr-2 h-4 w-4" /> Edit Profile
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>
                    Update your profile information below. Click save when you are
                    done.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="dialog-name">Name</Label>
                    <Input id="dialog-name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dialog-email">Email</Label>
                    <Input
                      id="dialog-email"
                      type="email"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button onClick={() => setDialogOpen(false)}>Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* ---- 9. Alert Dialog ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Dialog</CardTitle>
            <CardDescription>Confirmation before destructive action</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <TrashIcon className="mr-2 h-4 w-4" /> Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your
                    account and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => setAlertDialogOpen(false)}>
                    Yes, delete account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        {/* ---- 10. Sheet ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Sheet</CardTitle>
            <CardDescription>Slide-out side panel</CardDescription>
          </CardHeader>
          <CardContent>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline">
                  <SettingsIcon className="mr-2 h-4 w-4" /> Open Settings
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Settings</SheetTitle>
                  <SheetDescription>
                    Adjust your application preferences here.
                  </SheetDescription>
                </SheetHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="sheet-name">Display Name</Label>
                    <Input id="sheet-name" placeholder="Your name" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch id="sheet-dark" />
                    <Label htmlFor="sheet-dark">Dark mode</Label>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </CardContent>
        </Card>

        {/* ---- 11. Dropdown Menu ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Dropdown Menu</CardTitle>
            <CardDescription>Context menu with groups and separators</CardDescription>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions <ChevronDownIcon className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <UserIcon className="mr-2 h-4 w-4" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <SettingsIcon className="mr-2 h-4 w-4" /> Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BellIcon className="mr-2 h-4 w-4" /> Notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <TrashIcon className="mr-2 h-4 w-4" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        {/* ---- 12. Popover ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Popover</CardTitle>
            <CardDescription>Floating content on trigger</CardDescription>
          </CardHeader>
          <CardContent>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <InfoIcon className="mr-2 h-4 w-4" /> More Info
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Dimensions</h4>
                  <p className="text-sm text-muted-foreground">
                    Set the dimensions for the layer. These values control the
                    width and height of the component.
                  </p>
                  <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                      <Label htmlFor="width">Width</Label>
                      <Input
                        id="width"
                        defaultValue="100%"
                        className="col-span-2"
                      />
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                      <Label htmlFor="height">Height</Label>
                      <Input
                        id="height"
                        defaultValue="25px"
                        className="col-span-2"
                      />
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>

        {/* ---- 13. Tooltip ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Tooltip</CardTitle>
            <CardDescription>Hover hints on interactive elements</CardDescription>
          </CardHeader>
          <CardContent>
            <TooltipProvider>
              <div className="flex flex-wrap gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                      <MailIcon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Send email</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                      <BellIcon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Notifications</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                      <SearchIcon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Search</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon">
                      <CalendarIcon className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Calendar</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </CardContent>
        </Card>

        {/* ---- 14. Breadcrumb ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Breadcrumb</CardTitle>
            <CardDescription>Navigation trail</CardDescription>
          </CardHeader>
          <CardContent>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Products</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Product Detail</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </CardContent>
        </Card>

        {/* ---- 15. Alert ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Alert</CardTitle>
            <CardDescription>Default and destructive alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <TerminalIcon className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                You can add components to your app using the CLI.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircleIcon className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Your session has expired. Please log in again.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* ---- 16. Progress ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            <CardDescription>Progress bar at {progressValue}%</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progressValue} />
          </CardContent>
        </Card>

        {/* ---- 17. Skeleton ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Skeleton</CardTitle>
            <CardDescription>Loading placeholder pattern</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ---- 18. Avatar ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Avatar</CardTitle>
            <CardDescription>User avatar with image fallback</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>BS</AvatarFallback>
              </Avatar>
            </div>
          </CardContent>
        </Card>

        {/* ---- 19. Toggle & Toggle Group ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Toggle &amp; Toggle Group</CardTitle>
            <CardDescription>
              Text formatting toggles with icons
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Single Toggle</p>
              <Toggle aria-label="Toggle italic">
                <ItalicIcon className="h-4 w-4" />
              </Toggle>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Toggle Group</p>
              <ToggleGroup type="multiple">
                <ToggleGroupItem value="bold" aria-label="Toggle bold">
                  <BoldIcon className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label="Toggle italic">
                  <ItalicIcon className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline" aria-label="Toggle underline">
                  <UnderlineIcon className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </CardContent>
        </Card>

        {/* ---- 20. Collapsible ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Collapsible</CardTitle>
            <CardDescription>Expandable content section</CardDescription>
          </CardHeader>
          <CardContent>
            <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen}>
              <div className="flex items-center justify-between space-x-4">
                <h4 className="text-sm font-semibold">
                  3 starred repositories
                </h4>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <ChevronsUpDownIcon className="h-4 w-4" />
                    <span className="sr-only">Toggle</span>
                  </Button>
                </CollapsibleTrigger>
              </div>
              <div className="rounded-md border px-4 py-2 mt-2 font-mono text-sm">
                @micro-fe/shared-ui
              </div>
              <CollapsibleContent className="space-y-2 mt-2">
                <div className="rounded-md border px-4 py-2 font-mono text-sm">
                  @micro-fe/app-one
                </div>
                <div className="rounded-md border px-4 py-2 font-mono text-sm">
                  @micro-fe/app-two
                </div>
              </CollapsibleContent>
            </Collapsible>
          </CardContent>
        </Card>

        {/* ---- 21. Scroll Area ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Scroll Area</CardTitle>
            <CardDescription>Scrollable content region</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-48 w-full rounded-md border p-4">
              {Array.from({ length: 20 }, (_, i) => (
                <div key={i} className="py-2 text-sm">
                  Item {i + 1} — This is a scrollable list entry
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* ---- 22. Separator ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Separator</CardTitle>
            <CardDescription>Visual divider between content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Section A</h4>
              <p className="text-sm text-muted-foreground">
                Content above the separator.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="text-sm font-medium">Section B</h4>
              <p className="text-sm text-muted-foreground">
                Content below the separator.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ---- 23. Common Components ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Common Components</CardTitle>
            <CardDescription>PageLoader, EmptyState, ErrorState, and ConfirmationDialog</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm font-medium mb-2">PageLoader</p>
              <PageLoader className="min-h-30" message="Fetching data..." />
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium mb-2">ErrorState</p>
              <ErrorState
                className="min-h-30"
                title="Failed to load"
                description="Could not fetch the requested data."
                onRetry={() => alert("Retry clicked")}
              />
            </div>
            <Separator />
            <div>
              <p className="text-sm font-medium mb-2">EmptyState</p>
              <EmptyState
                className="min-h-30"
                title="No results found"
                description="Try adjusting your search or filter to find what you are looking for."
              />
            </div>
            <Separator />
            <ConfirmationDialog
              open={confirmDialogOpen}
              onOpenChange={setConfirmDialogOpen}
              title="Confirm Action"
              description="Are you sure you want to proceed with this action?"
              onConfirm={() => setConfirmDialogOpen(false)}
            />
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(true)}
            >
              Open Confirmation Dialog
            </Button>
          </CardContent>
        </Card>

        {/* ---- 24. Theme ---- */}
        <Card>
          <CardHeader>
            <CardTitle>Theme</CardTitle>
            <CardDescription>
              Current theme: <span className="font-semibold">{theme}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Switch Theme</Label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger>
                  <SelectValue placeholder="Select theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
