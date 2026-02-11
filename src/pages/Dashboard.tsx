
import { useState } from "react";
import { OperationBoard } from "@/components/dashboard/OperationBoard";
import { ExceptionBoard } from "@/components/dashboard/ExceptionBoard";
import { TaskBoard } from "@/components/dashboard/TaskBoard";
import { PerformanceBoard } from "@/components/dashboard/PerformanceBoard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState("month");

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


      {/* Top Section: Operation Board (Business Overview KPIs) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">经营看板</h2>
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

      {/* Bottom Section: My Performance Board */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight">我的绩效看板</h2>
          <div className="flex items-center gap-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[120px] h-8 text-xs">
                <SelectValue placeholder="选择时间" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">本月</SelectItem>
                <SelectItem value="quarter">本季度</SelectItem>
                <SelectItem value="halfYear">上半年</SelectItem>
                <SelectItem value="year">全年</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-xs text-muted-foreground">数据更新: 实时</span>
          </div>
        </div>
        <PerformanceBoard />
      </section>
    </div>
  );
}
