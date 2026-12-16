import { Activity, Users, CreditCard, TrendingUp } from "lucide-react";
import {
  PageContainer,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Button,
} from "@micro-fe/shared-ui";

const stats = [
  {
    title: "Total Users",
    value: "2,841",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Active Sessions",
    value: "1,203",
    change: "+8.2%",
    icon: Activity,
  },
  {
    title: "Revenue",
    value: "$45,231",
    change: "+20.1%",
    icon: CreditCard,
  },
  {
    title: "Growth Rate",
    value: "23.6%",
    change: "+4.3%",
    icon: TrendingUp,
  },
];

export function DashboardPage() {
  return (
    <PageContainer title="Dashboard" description="Welcome to App One">
      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="text-muted-foreground size-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground text-xs">
                <span className="text-emerald-600">{stat.change}</span> from
                last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Component Showcase */}
      <Card>
        <CardHeader>
          <CardTitle>Component Showcase</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Buttons */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Buttons</h3>
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          {/* Badges */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Badges</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
