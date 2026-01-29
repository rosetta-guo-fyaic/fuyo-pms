import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Settings,
  ChevronLeft,
  ChevronRight,
  Box,
  BarChart3,
  AlertTriangle,
  DollarSign,
  Warehouse,
} from "lucide-react";

interface NavItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: number;
  children?: { title: string; href: string }[];
}

const navItems: NavItem[] = [
  {
    title: "首页",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    title: "产品枢纽",
    icon: Package,
    href: "/products",
    children: [
      { title: "产品目录", href: "/products" },
      { title: "白皮书管理", href: "/products/whitepaper" },
      { title: "组装池管理", href: "/products/poolkeys" },
      { title: "SOP管理", href: "/products/sop" },
    ],
  },
  {
    title: "履约中心",
    icon: ClipboardList,
    href: "/fulfillment",
    children: [
      { title: "订单管理", href: "/fulfillment/orders" },
      { title: "调度台", href: "/fulfillment/dispatch" },
      { title: "履约执行", href: "/fulfillment/execution" },
    ],
  },
  {
    title: "价格中心",
    icon: DollarSign,
    href: "/pricing",
    children: [
      { title: "价格管理", href: "/pricing/management" },
      { title: "报价管理", href: "/pricing/quotes" },
    ],
  },
  {
    title: "库存中心",
    icon: Warehouse,
    href: "/inventory",
    children: [
      { title: "需求预测", href: "/inventory/forecast" },
      { title: "库存计划", href: "/inventory/planning" },
      { title: "临时采买", href: "/inventory/procurement" },
    ],
  },
  {
    title: "异常中心",
    icon: AlertTriangle,
    href: "/exceptions",
    badge: 3,
    children: [
      { title: "异常监控", href: "/exceptions/monitor" },
      { title: "异常处理", href: "/exceptions/handling" },
    ],
  },
  {
    title: "报表中心",
    icon: BarChart3,
    href: "/reports",
    children: [
      { title: "运营洞察", href: "/reports/insights" },
      { title: "报表列表", href: "/reports/list" },
    ],
  },
];

const bottomNavItems: NavItem[] = [
  {
    title: "系统设置",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
              <Box className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">
                产品运营
              </span>
              <span className="text-xs text-sidebar-foreground/60">
                管理系统
              </span>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.title}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleExpand(item.title)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                      isActive(item.href) && "bg-sidebar-accent text-sidebar-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left">{item.title}</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            expandedItems.includes(item.title) && "rotate-90"
                          )}
                        />
                      </>
                    )}
                  </button>
                  {!collapsed && expandedItems.includes(item.title) && (
                    <ul className="ml-8 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <NavLink
                            to={child.href}
                            className={({ isActive }) =>
                              cn(
                                "block rounded-lg px-3 py-2 text-sm text-sidebar-foreground/60 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                                isActive && "bg-sidebar-primary/20 text-sidebar-primary"
                              )
                            }
                          >
                            {child.title}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                      isActive && "bg-sidebar-accent text-sidebar-foreground"
                    )
                  }
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-xs font-medium text-destructive-foreground">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-sidebar-border px-2 py-4">
        <ul className="space-y-1">
          {bottomNavItems.map((item) => (
            <li key={item.title}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    isActive && "bg-sidebar-accent text-sidebar-foreground"
                  )
                }
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.title}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
