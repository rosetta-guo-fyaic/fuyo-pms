import {
  Package,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { KPICard } from "@/components/dashboard/KPICard";
import {
  OrderTrendChart,
  ProductDistributionChart,
  RegionOrderChart,
} from "@/components/dashboard/Charts";
import { ExceptionList } from "@/components/dashboard/ExceptionList";
import { RecentOrders } from "@/components/dashboard/RecentOrders";

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">运营驾驶舱</h1>
          <p className="page-description">
            产品运营管理系统 · 数据更新时间: 2024-01-29 10:30
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KPICard
          title="今日订单"
          value={168}
          unit="单"
          trend={{ value: 12.5, direction: "up", label: "较昨日" }}
          icon={<ShoppingCart className="h-5 w-5 text-accent" />}
          variant="accent"
        />
        <KPICard
          title="OTD准时率"
          value="99.2"
          unit="%"
          trend={{ value: 0.3, direction: "up", label: "较上周" }}
          icon={<CheckCircle2 className="h-5 w-5 text-success" />}
          variant="success"
        />
        <KPICard
          title="轨迹完整率"
          value="100"
          unit="%"
          trend={{ value: 0, direction: "neutral" }}
          icon={<TrendingUp className="h-5 w-5 text-accent" />}
          variant="accent"
        />
        <KPICard
          title="活跃产品"
          value={45}
          unit="个"
          trend={{ value: 3, direction: "up", label: "本月新增" }}
          icon={<Package className="h-5 w-5 text-accent" />}
          variant="accent"
        />
        <KPICard
          title="活跃供应商"
          value={28}
          unit="家"
          icon={<Truck className="h-5 w-5 text-accent" />}
          variant="accent"
        />
        <KPICard
          title="待处理异常"
          value={3}
          unit="条"
          trend={{ value: 2, direction: "down", label: "较昨日" }}
          icon={<AlertTriangle className="h-5 w-5 text-warning" />}
          variant="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <OrderTrendChart className="lg:col-span-2" />
        <ProductDistributionChart />
      </div>

      {/* Bottom Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <RecentOrders className="lg:col-span-2" />
        <ExceptionList />
      </div>

      {/* Region Chart */}
      <div className="grid gap-4 lg:grid-cols-2">
        <RegionOrderChart />
        {/* Placeholder for more charts */}
        <div className="rounded-xl border border-dashed border-border bg-muted/20 p-6">
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <div className="text-center">
              <Package className="mx-auto h-12 w-12 opacity-50" />
              <p className="mt-2 text-sm">更多数据分析模块</p>
              <p className="text-xs">敬请期待</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
