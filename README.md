# PMS 产品管理系统 (Product Management System)

一个功能完整的产品全生命周期管理系统，涵盖产品中心、履约中心、价格中心、库存中心、异常中心和报表中心。

## 系统架构

### 核心模块

| 模块 | 功能 | 关键页面 |
|------|------|----------|
| **首页 (Dashboard)** | 经营驾驶舱，展示核心KPI、图表和异常预警 | Dashboard.tsx |
| **产品中心** | 产品目录、白皮书、PoolKey、SOP管理 | Products, Whitepaper, PoolKeys, SOPManagement |
| **履约中心** | 订单管理、调度台、SOP执行 | Orders, Dispatch, Execution |
| **价格中心** | 四层洋葱定价模型、报价审批流程 | PriceManagement, QuoteManagement |
| **库存中心** | 需求预测、库存三道防线、临采管理 | Forecast, InventoryPlanning, Procurement |
| **异常中心** | 实时监控、工单处理 | ExceptionMonitor, ExceptionHandling |
| **报表中心** | BI分析、报表列表 | ReportInsights, ReportList |

### 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI组件库**: shadcn/ui + Radix UI
- **样式方案**: Tailwind CSS
- **图表库**: Recharts
- **路由**: React Router v6
- **状态管理**: TanStack Query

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

## 快速开始

### 环境要求

- Node.js 18+
- npm 或 bun

### 安装依赖

```bash
npm install
# 或
bun install
```

### 启动开发服务器

```bash
npm run dev
# 或
bun dev
```

### 构建生产版本

```bash
npm run build
```

## 核心功能说明

### 四层洋葱定价模型

价格中心实现了完整的四层洋葱定价模型：
1. **成本层** - 采购成本 + 物流成本
2. **内部价** - 成本 + 内部利润率
3. **目录价** - 内部价 + 渠道加成
4. **成交价** - 目录价 - 折扣/促销

### 库存三道防线

库存中心实现了三道防线预警机制：
- **第一道防线**: 安全库存预警
- **第二道防线**: 最低库存预警
- **第三道防线**: 紧急采购触发

### SOP执行引擎

履约中心支持完整的SOP流程执行：
- 节点任务追踪
- 文档上传与审核
- 执行进度可视化

## 开发团队

由 [Lovable](https://lovable.dev) AI 辅助开发

## License

MIT License
