import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Clock, Users, MapPin } from "lucide-react";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const currentWeekDates = [16, 17, 18, 19, 20, 21, 22];

const sessions = [
  {
    id: 1,
    name: "Morning Yoga",
    trainer: "Emma Wilson",
    time: "07:00",
    duration: 60,
    room: "Studio A",
    capacity: { current: 12, max: 15 },
    day: 0,
    color: "bg-primary",
  },
  {
    id: 2,
    name: "HIIT Training",
    trainer: "John Smith",
    time: "09:30",
    duration: 45,
    room: "Main Hall",
    capacity: { current: 20, max: 20 },
    day: 0,
    color: "bg-accent",
  },
  {
    id: 3,
    name: "Spin Class",
    trainer: "Sarah Lee",
    time: "11:00",
    duration: 45,
    room: "Spin Room",
    capacity: { current: 18, max: 20 },
    day: 0,
    color: "bg-success",
  },
  {
    id: 4,
    name: "Pilates",
    trainer: "Emma Wilson",
    time: "08:00",
    duration: 50,
    room: "Studio B",
    capacity: { current: 8, max: 12 },
    day: 1,
    color: "bg-primary",
  },
  {
    id: 5,
    name: "CrossFit",
    trainer: "John Smith",
    time: "10:00",
    duration: 60,
    room: "CrossFit Zone",
    capacity: { current: 15, max: 15 },
    day: 1,
    color: "bg-accent",
  },
  {
    id: 6,
    name: "Boxing",
    trainer: "Alex Turner",
    time: "14:00",
    duration: 60,
    room: "Boxing Ring",
    capacity: { current: 6, max: 10 },
    day: 2,
    color: "bg-warning",
  },
  {
    id: 7,
    name: "Aqua Aerobics",
    trainer: "Rachel Green",
    time: "09:00",
    duration: 45,
    room: "Pool",
    capacity: { current: 10, max: 12 },
    day: 2,
    color: "bg-primary",
  },
  {
    id: 8,
    name: "Strength Training",
    trainer: "Mike Davis",
    time: "16:00",
    duration: 50,
    room: "Weight Room",
    capacity: { current: 8, max: 10 },
    day: 3,
    color: "bg-success",
  },
  {
    id: 9,
    name: "Dance Fitness",
    trainer: "Sarah Lee",
    time: "18:00",
    duration: 45,
    room: "Main Hall",
    capacity: { current: 22, max: 25 },
    day: 4,
    color: "bg-accent",
  },
  {
    id: 10,
    name: "Weekend Warrior",
    trainer: "John Smith",
    time: "10:00",
    duration: 90,
    room: "Main Hall",
    capacity: { current: 28, max: 30 },
    day: 5,
    color: "bg-warning",
  },
];

export default function Sessions() {
  const [selectedDay, setSelectedDay] = useState(0);

  const filteredSessions = sessions.filter((session) => session.day === selectedDay);

  return (
    <DashboardLayout
      title="Sessions"
      subtitle="Manage classes and bookings"
      showAddButton
      addButtonLabel="Book Session"
    >
      <div className="space-y-6">
        {/* Calendar Navigation */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h3 className="font-semibold text-lg">December 2024</h3>
              <Button variant="ghost" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              Today
            </Button>
          </div>

          {/* Week View */}
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => (
              <button
                key={day}
                onClick={() => setSelectedDay(index)}
                className={cn(
                  "flex flex-col items-center p-3 rounded-xl transition-all duration-200",
                  selectedDay === index
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "hover:bg-secondary text-foreground"
                )}
              >
                <span className="text-xs font-medium opacity-80">{day}</span>
                <span className="text-lg font-bold">{currentWeekDates[index]}</span>
                {sessions.filter(s => s.day === index).length > 0 && (
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full mt-1",
                    selectedDay === index ? "bg-primary-foreground" : "bg-accent"
                  )} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sessions List */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">
            {weekDays[selectedDay]}, December {currentWeekDates[selectedDay]}
          </h3>
          
          {filteredSessions.length === 0 ? (
            <div className="bg-card rounded-xl border border-border p-12 text-center animate-fade-in">
              <p className="text-muted-foreground">No sessions scheduled for this day</p>
              <Button variant="accent" className="mt-4">
                Schedule a Session
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredSessions.map((session, index) => (
                <div
                  key={session.id}
                  className="bg-card rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <div className={cn("w-1.5 h-full lg:h-16 rounded-full hidden lg:block", session.color)} />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-lg text-foreground">{session.name}</h4>
                            <Badge
                              variant={
                                session.capacity.current === session.capacity.max
                                  ? "expired"
                                  : session.capacity.current >= session.capacity.max * 0.8
                                  ? "warning"
                                  : "success"
                              }
                            >
                              {session.capacity.current === session.capacity.max
                                ? "Full"
                                : `${session.capacity.max - session.capacity.current} spots left`}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">with {session.trainer}</p>
                        </div>
                        
                        <Button
                          variant={session.capacity.current === session.capacity.max ? "outline" : "default"}
                          disabled={session.capacity.current === session.capacity.max}
                        >
                          {session.capacity.current === session.capacity.max ? "Join Waitlist" : "Book Now"}
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          <span>{session.time} • {session.duration} min</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          <span>{session.room}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="h-4 w-4" />
                          <span>{session.capacity.current}/{session.capacity.max} enrolled</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
