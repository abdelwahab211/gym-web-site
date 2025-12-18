import { UserPlus, CreditCard, Calendar, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "member",
    title: "New member joined",
    description: "Sarah Connor signed up for Premium plan",
    time: "2 min ago",
    icon: UserPlus,
    color: "text-success bg-success/10",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment received",
    description: "$99.00 from Mike Johnson",
    time: "15 min ago",
    icon: CreditCard,
    color: "text-primary bg-primary/10",
  },
  {
    id: 3,
    type: "session",
    title: "Session booked",
    description: "HIIT Training - 5 participants",
    time: "1 hour ago",
    icon: Calendar,
    color: "text-accent bg-accent/10",
  },
  {
    id: 4,
    type: "achievement",
    title: "Milestone reached",
    description: "1000th active member!",
    time: "3 hours ago",
    icon: Award,
    color: "text-warning bg-warning/10",
  },
];

export function RecentActivity() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-sm animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">Latest updates</p>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          View all
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
            <div className={cn("p-2 rounded-lg", activity.color)}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{activity.title}</p>
              <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
