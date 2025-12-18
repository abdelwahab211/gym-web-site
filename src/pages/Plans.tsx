import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Check, Users } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    id: 1,
    name: "Basic",
    description: "Perfect for beginners",
    price: { monthly: 29, yearly: 290 },
    features: [
      "Access to gym equipment",
      "Locker room access",
      "1 guest pass per month",
      "Basic fitness assessment",
    ],
    popular: false,
    activeMembers: 280,
    status: "active",
  },
  {
    id: 2,
    name: "Standard",
    description: "Most popular choice",
    price: { monthly: 59, yearly: 590 },
    features: [
      "Everything in Basic",
      "Group fitness classes",
      "2 personal training sessions",
      "Nutrition consultation",
      "Sauna & steam room",
    ],
    popular: true,
    activeMembers: 520,
    status: "active",
  },
  {
    id: 3,
    name: "Premium",
    description: "Complete fitness experience",
    price: { monthly: 99, yearly: 990 },
    features: [
      "Everything in Standard",
      "Unlimited personal training",
      "Priority class booking",
      "Exclusive member events",
      "Free parking",
      "Guest passes (unlimited)",
    ],
    popular: false,
    activeMembers: 340,
    status: "active",
  },
  {
    id: 4,
    name: "Corporate",
    description: "For businesses",
    price: { monthly: 199, yearly: 1990 },
    features: [
      "Everything in Premium",
      "Dedicated account manager",
      "Custom wellness programs",
      "On-site fitness classes",
      "Health analytics dashboard",
    ],
    popular: false,
    activeMembers: 45,
    status: "inactive",
  },
];

export default function Plans() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <DashboardLayout
      title="Membership Plans"
      subtitle="Manage pricing and features"
      showAddButton
      addButtonLabel="Create Plan"
    >
      <div className="space-y-6">
        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 p-4 bg-card rounded-xl border border-border animate-fade-in">
          <span className={cn("font-medium", !isYearly && "text-primary")}>Monthly</span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span className={cn("font-medium", isYearly && "text-primary")}>
            Yearly
            <Badge variant="success" className="ml-2">Save 17%</Badge>
          </span>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={cn(
                "relative bg-card rounded-xl border-2 p-6 shadow-sm transition-all duration-300 hover:shadow-lg animate-fade-in",
                plan.popular
                  ? "border-primary shadow-glow"
                  : plan.status === "inactive"
                  ? "border-border opacity-60"
                  : "border-border hover:border-primary/50"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="gradient-primary border-0 px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <Badge variant={plan.status === "active" ? "success" : "expired"}>
                    {plan.status === "active" ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-muted-foreground">/{isYearly ? "year" : "month"}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <div className="mt-0.5 rounded-full bg-success/10 p-0.5">
                      <Check className="h-3.5 w-3.5 text-success" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-4 pt-4 border-t border-border">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {plan.activeMembers} active members
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className={cn("flex-1", plan.popular && "gradient-primary border-0")}
                >
                  Edit Plan
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-xl border border-border p-5 animate-fade-in">
            <p className="text-sm text-muted-foreground mb-1">Total Active Plans</p>
            <p className="text-2xl font-bold text-foreground">3</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-5 animate-fade-in" style={{ animationDelay: "100ms" }}>
            <p className="text-sm text-muted-foreground mb-1">Total Members</p>
            <p className="text-2xl font-bold text-foreground">1,185</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-5 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <p className="text-sm text-muted-foreground mb-1">Est. Monthly Revenue</p>
            <p className="text-2xl font-bold text-foreground">$62,450</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
