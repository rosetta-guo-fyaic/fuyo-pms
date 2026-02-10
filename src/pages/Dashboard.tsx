
import { OperationBoard } from "@/components/dashboard/OperationBoard";
import { ExceptionBoard } from "@/components/dashboard/ExceptionBoard";
import { TaskBoard } from "@/components/dashboard/TaskBoard";
import { PerformanceBoard } from "@/components/dashboard/PerformanceBoard";

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">驾驶舱</h1>
          <p className="page-description">
            产品运营管理系统 · 综合指挥中心
          </p>
        </div>
      </div>

      {/* Top Section: My Performance Board */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">我的绩效看板</h2>
          <span className="text-xs text-muted-foreground">数据更新: 实时</span>
        </div>
        <PerformanceBoard />
      </section>

      {/* Top Section: Operation Board (Business Overview KPIs) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">经营概览</h2>
          <span className="text-xs text-muted-foreground">数据更新: 10:30 AM</span>
        </div>
        <OperationBoard />
      </section>

      {/* Main Grid Layout: 2 Columns for Kanban View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Column 1: Exception Board */}
        <section className="flex flex-col gap-4">
          <ExceptionBoard />
        </section>

        {/* Column 2: Task Board */}
        <section className="flex flex-col gap-4">
          <TaskBoard />
        </section>
      </div>
    </div>
  );
}
