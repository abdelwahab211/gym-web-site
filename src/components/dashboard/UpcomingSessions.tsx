import { Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const sessions = [
  {
    id: 1,
    name: "Morning Yoga",
    trainer: "Emma Wilson",
    time: "07:00 AM",
    duration: "60 min",
    capacity: { current: 12, max: 15 },
    status: "available",
  },
  {
    id: 2,
    name: "HIIT Training",
    trainer: "John Smith",
    time: "09:30 AM",
    duration: "45 min",
    capacity: { current: 20, max: 20 },
    status: "full",
  },
  {
    id: 3,
    name: "Strength Training",
    trainer: "Mike Davis",
    time: "11:00 AM",
    duration: "50 min",
    capacity: { current: 8, max: 12 },
    status: "available",
  },
  {
    id: 4,
    name: "Spin Class",
    trainer: "Sarah Lee",
    time: "02:00 PM",
    duration: "45 min",
    capacity: { current: 18, max: 20 },
    status: "limited",
  },
];

export function UpcomingSessions() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-sm animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Today's Sessions</h3>
          <p className="text-sm text-muted-foreground">Upcoming classes</p>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          View calendar
        </button>
      </div>
      <div className="space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground">{session.name}</p>
                <Badge
                  variant={
                    session.status === "full"
                      ? "expired"
                      : session.status === "limited"
                      ? "warning"
                      : "success"
                  }
                >
                  {session.status === "full" ? "Full" : session.status === "limited" ? "2 spots" : "Available"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{session.trainer}</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{session.time}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{session.capacity.current}/{session.capacity.max}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
