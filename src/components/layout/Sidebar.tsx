import { useState, useEffect } from "react";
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
  ShieldCheck,
  MapPin,
  FileText,
  Users,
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
    title: "驾驶舱",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    title: "产品中心",
    icon: Package,
    href: "/products",
    children: [
      { title: "产品目录", href: "/products" },
      { title: "产品规格管理", href: "/products/specs" },
      { title: "产品定价", href: "/products/pricing" },
      { title: "库存管理", href: "/products/inventory" },
      { title: "资源管理", href: "/products/resources" },
    ],
  },
  {
    title: "履约中心",
    icon: ClipboardList,
    href: "/fulfillment",
    children: [
      { title: "产品调度", href: "/fulfillment/dispatch" },
      { title: "关务操作", href: "/fulfillment/customs" },
      { title: "单证操作", href: "/fulfillment/documents" },
      { title: "账务操作", href: "/fulfillment/finance" },
      { title: "异常处理", href: "/fulfillment/exceptions" },
    ],
  },
  {
    title: "支持中心",
    icon: ShieldCheck,
    href: "/support",
    children: [
      { title: "财务清算", href: "/support/finance" },
      { title: "审计审批", href: "/support/audit" },
    ],
  },
  {
    title: "配置中心",
    icon: Settings,
    href: "/configuration",
    children: [
      { title: "规则配置", href: "/configuration/rules" },
      { title: "地址库", href: "/configuration/address" },
      { title: "系统配置", href: "/configuration/system" },
    ],
  },
];

const bottomNavItems: NavItem[] = [];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();

  useEffect(() => {
    // Check if any item's children match current path and expand it
    navItems.forEach(item => {
      if (item.children) {
        const hasActiveChild = item.children.some(child => {
          if (child.href === "/") return location.pathname === "/";
          return location.pathname.startsWith(child.href);
        });
        
        if (hasActiveChild) {
          setExpandedItems(prev => 
            prev.includes(item.title) ? prev : [...prev, item.title]
          );
        }
      }
    });
  }, [location.pathname]);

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
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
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
                      (isActive(item.href) || item.children?.some(child => isActive(child.href))) && "bg-sidebar-primary/10 text-sidebar-primary"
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
                            end={child.href === item.href}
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
                      isActive && "bg-sidebar-primary/10 text-sidebar-primary"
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
                    isActive && "bg-sidebar-primary/10 text-sidebar-primary"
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
