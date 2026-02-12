# PMS 产品管理系统 (Product Management System)

一个功能完整的产品全生命周期管理系统，涵盖产品中心、履约中心、价格中心、库存中心、异常中心和报表中心。

## 系统架构

### 核心模块



## 项目结构

```
src/
├── components/
│   ├── dashboard/        # 仪表盘组件
│   ├── layout/           # 布局组件 (Header, Sidebar, MainLayout)
│   ├── orders/           # 订单相关组件
│   ├── poolkeys/         # PoolKey组件
│   ├── products/         # 产品组件
│   └── ui/               # shadcn/ui 基础组件
├── hooks/                # 自定义Hooks
├── lib/                  # 工具函数
├── pages/                # 页面组件
│   ├── Dashboard.tsx     # 首页驾驶舱
│   ├── Products.tsx      # 产品目录
│   ├── Orders.tsx        # 订单管理
│   ├── Dispatch.tsx      # 调度台
│   ├── Execution.tsx     # SOP执行
│   ├── PriceManagement.tsx    # 价格管理
│   ├── QuoteManagement.tsx    # 报价管理
│   ├── Forecast.tsx           # 需求预测
│   ├── InventoryPlanning.tsx  # 库存计划
│   ├── Procurement.tsx        # 临采管理
│   ├── ExceptionMonitor.tsx   # 异常监控
│   ├── ExceptionHandling.tsx  # 异常处理
│   ├── ReportInsights.tsx     # 报表洞察
│   └── ...
└── App.tsx               # 路由配置
```
