# Component Reference

## UI Components

All UI components are built on [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/) primitives.

### Form Components

#### Button
```tsx
import { Button } from "@micro-fe/shared-ui";

<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><IconComponent /></Button>
```

#### Input
```tsx
import { Input } from "@micro-fe/shared-ui";

<Input type="text" placeholder="Enter text..." />
<Input type="email" placeholder="Email" disabled />
```

#### Textarea
```tsx
import { Textarea } from "@micro-fe/shared-ui";

<Textarea placeholder="Type your message here." />
```

#### Select
```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@micro-fe/shared-ui";

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

#### Checkbox
```tsx
import { Checkbox } from "@micro-fe/shared-ui";

<Checkbox id="terms" />
<label htmlFor="terms">Accept terms</label>
```

#### Switch
```tsx
import { Switch } from "@micro-fe/shared-ui";

<Switch checked={value} onCheckedChange={setValue} />
```

#### Label
```tsx
import { Label } from "@micro-fe/shared-ui";

<Label htmlFor="email">Email</Label>
```

### Navigation Components

#### Tabs
```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@micro-fe/shared-ui";

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

#### DropdownMenu
```tsx
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@micro-fe/shared-ui";

<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item 1</DropdownMenuItem>
    <DropdownMenuItem>Item 2</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Feedback Components

#### Dialog
```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@micro-fe/shared-ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description text.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

#### Alert
```tsx
import { Alert, AlertTitle, AlertDescription } from "@micro-fe/shared-ui";

<Alert>
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>You can add components to your app.</AlertDescription>
</Alert>
```

#### Toaster (Sonner)
```tsx
import { Toaster } from "@micro-fe/shared-ui";
import { toast } from "sonner";

// In your app root:
<Toaster />

// To trigger a toast:
toast("Event has been created.");
```

### Data Display

#### Table
```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@micro-fe/shared-ui";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
      <TableCell>Active</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

#### Badge
```tsx
import { Badge } from "@micro-fe/shared-ui";

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
```

## Layout Components

#### AppLayout
```tsx
import { AppLayout, AppHeader, AppSidebar } from "@micro-fe/shared-ui";

<AppLayout
  sidebar={<AppSidebar groups={navGroups} onNavigate={handleNavigate} />}
  header={<AppHeader title="My App" />}
>
  {children}
</AppLayout>
```

#### PageContainer
```tsx
import { PageContainer } from "@micro-fe/shared-ui";

<PageContainer title="Page Title" description="Page description" actions={<Button>Action</Button>}>
  {content}
</PageContainer>
```

## Common Components

#### PageLoader
```tsx
import { PageLoader } from "@micro-fe/shared-ui";

<PageLoader message="Loading data..." />
```

#### EmptyState
```tsx
import { EmptyState } from "@micro-fe/shared-ui";

<EmptyState
  title="No items"
  description="Create your first item to get started."
  action={<Button>Create Item</Button>}
/>
```

#### ErrorState
```tsx
import { ErrorState } from "@micro-fe/shared-ui";

<ErrorState
  title="Failed to load data"
  description="An error occurred while fetching the data."
  onRetry={() => refetch()}
/>
```

#### ConfirmationDialog
```tsx
import { ConfirmationDialog } from "@micro-fe/shared-ui";

<ConfirmationDialog
  open={open}
  onOpenChange={setOpen}
  title="Delete item?"
  description="This action cannot be undone."
  onConfirm={handleDelete}
/>
```

## Providers

#### ThemeProvider
```tsx
import { ThemeProvider, useTheme } from "@micro-fe/shared-ui";

// Wrap your app
<ThemeProvider defaultTheme="system" storageKey="my-app-theme">
  <App />
</ThemeProvider>

// Use in components
function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  return <Button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>Toggle</Button>;
}
```
