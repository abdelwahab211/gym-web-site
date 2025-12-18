import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  icon: LucideIcon;
  variant?: "default" | "primary" | "accent" | "success" | "warning";
}

const variantStyles = {
  default: {
    card: "bg-card",
    icon: "bg-secondary text-secondary-foreground",
  },
  primary: {
    card: "bg-card",
    icon: "bg-primary/10 text-primary",
  },
  accent: {
    card: "bg-card",
    icon: "bg-accent/10 text-accent",
  },
  success: {
    card: "bg-card",
    icon: "bg-success/10 text-success",
  },
  warning: {
    card: "bg-card",
    icon: "bg-warning/10 text-warning",
  },
};

export function KPICard({ title, value, change, icon: Icon, variant = "default" }: KPICardProps) {
  const styles = variantStyles[variant];

  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border border-border p-5 shadow-sm transition-all duration-300 hover:shadow-md animate-fade-in",
      styles.card
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl lg:text-3xl font-bold text-foreground">{value}</p>
          {change && (
            <div className="flex items-center gap-1">
              <span className={cn(
                "text-sm font-medium",
                change.isPositive ? "text-success" : "text-destructive"
              )}>
                {change.isPositive ? "+" : ""}{change.value}%
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl", styles.icon)}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
