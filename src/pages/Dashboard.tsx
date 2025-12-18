import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { MembershipChart } from "@/components/dashboard/MembershipChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingSessions } from "@/components/dashboard/UpcomingSessions";
import { Users, UserCheck, DollarSign, AlertTriangle } from "lucide-react";

export default function Dashboard() {
  return (
    <DashboardLayout
      title="Dashboard"
      subtitle="Welcome back! Here's your gym overview"
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Members"
            value="1,247"
            change={{ value: 12.5, isPositive: true }}
            icon={Users}
            variant="primary"
          />
          <KPICard
            title="Active Memberships"
            value="1,140"
            change={{ value: 8.2, isPositive: true }}
            icon={UserCheck}
            variant="success"
          />
          <KPICard
            title="Monthly Revenue"
            value="$22,100"
            change={{ value: 15.3, isPositive: true }}
            icon={DollarSign}
            variant="accent"
          />
          <KPICard
            title="Expired Plans"
            value="107"
            change={{ value: 3.1, isPositive: false }}
            icon={AlertTriangle}
            variant="warning"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <MembershipChart />
        </div>

        {/* Activity & Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity />
          <UpcomingSessions />
        </div>
      </div>
    </DashboardLayout>
  );
}
