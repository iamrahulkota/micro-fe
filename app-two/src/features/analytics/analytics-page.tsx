import {
  PageContainer,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@micro-fe/shared-ui";
import { DollarSignIcon, UsersIcon, ShoppingCartIcon, ActivityIcon } from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    icon: <DollarSignIcon className="size-4" />,
  },
  {
    title: "Users",
    value: "2,350",
    change: "+180.1%",
    icon: <UsersIcon className="size-4" />,
  },
  {
    title: "Sales",
    value: "+12,234",
    change: "+19%",
    icon: <ShoppingCartIcon className="size-4" />,
  },
  {
    title: "Active Now",
    value: "573",
    change: "+201",
    icon: <ActivityIcon className="size-4" />,
  },
];

export function AnalyticsPage() {
  return (
    <PageContainer
      title="Analytics"
      description="App Two analytics overview"
    >
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <span className="text-muted-foreground">{stat.icon}</span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-muted-foreground text-xs">
                    <Badge variant="secondary" className="mr-1">
                      {stat.change}
                    </Badge>
                    from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>
                Detailed reports will be available here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                No reports generated yet. Check back later for comprehensive
                analytics reports.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
