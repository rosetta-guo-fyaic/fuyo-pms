import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
    label?: string;
  };
  icon?: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "accent";
  className?: string;
}

export function KPICard({
  title,
  value,
  unit,
  trend,
  icon,
  variant = "default",
  className,
}: KPICardProps) {
  const variantClasses = {
    default: "",
    success: "kpi-card-success",
    warning: "kpi-card-warning",
    danger: "kpi-card-danger",
    accent: "kpi-card-accent",
  };

  const trendColors = {
    up: "text-success",
    down: "text-destructive",
    neutral: "text-muted-foreground",
  };

  const TrendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus,
  };

  return (
    <div className={cn("kpi-card", variantClasses[variant], className)}>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {unit && (
              <span className="text-sm text-muted-foreground">{unit}</span>
            )}
          </div>
        </div>
        {icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          {(() => {
            const Icon = TrendIcon[trend.direction];
            return <Icon className={cn("h-4 w-4", trendColors[trend.direction])} />;
          })()}
          <span className={cn("text-sm font-medium", trendColors[trend.direction])}>
            {trend.direction === "up" ? "+" : trend.direction === "down" ? "-" : ""}
            {Math.abs(trend.value)}%
          </span>
          {trend.label && (
            <span className="text-sm text-muted-foreground">{trend.label}</span>
          )}
        </div>
      )}
    </div>
  );
}
