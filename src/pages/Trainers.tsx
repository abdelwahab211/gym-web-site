import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Phone, Star, Calendar } from "lucide-react";

const trainers = [
  {
    id: 1,
    name: "Emma Wilson",
    email: "emma.wilson@gymflow.com",
    phone: "+1 234 567 890",
    specialties: ["Yoga", "Pilates", "Meditation"],
    rating: 4.9,
    sessions: 128,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    status: "available",
  },
  {
    id: 2,
    name: "John Smith",
    email: "john.smith@gymflow.com",
    phone: "+1 234 567 891",
    specialties: ["HIIT", "CrossFit", "Strength"],
    rating: 4.8,
    sessions: 256,
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&h=200&fit=crop&crop=face",
    status: "busy",
  },
  {
    id: 3,
    name: "Mike Davis",
    email: "mike.davis@gymflow.com",
    phone: "+1 234 567 892",
    specialties: ["Bodybuilding", "Nutrition", "Strength"],
    rating: 4.7,
    sessions: 189,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face",
    status: "available",
  },
  {
    id: 4,
    name: "Sarah Lee",
    email: "sarah.lee@gymflow.com",
    phone: "+1 234 567 893",
    specialties: ["Spin", "Cardio", "Dance"],
    rating: 4.9,
    sessions: 167,
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face",
    status: "available",
  },
  {
    id: 5,
    name: "Alex Turner",
    email: "alex.turner@gymflow.com",
    phone: "+1 234 567 894",
    specialties: ["Boxing", "MMA", "Kickboxing"],
    rating: 4.6,
    sessions: 98,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    status: "busy",
  },
  {
    id: 6,
    name: "Rachel Green",
    email: "rachel.green@gymflow.com",
    phone: "+1 234 567 895",
    specialties: ["Swimming", "Aqua Aerobics"],
    rating: 4.8,
    sessions: 145,
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop&crop=face",
    status: "available",
  },
];

export default function Trainers() {
  return (
    <DashboardLayout
      title="Trainers"
      subtitle="Manage your training staff"
      showAddButton
      addButtonLabel="Add Trainer"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {trainers.map((trainer, index) => (
          <div
            key={trainer.id}
            className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary/20">
                  <AvatarImage src={trainer.avatar} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {trainer.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{trainer.name}</h3>
                  <Badge variant={trainer.status === "available" ? "success" : "warning"}>
                    {trainer.status === "available" ? "Available" : "In Session"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                {trainer.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                {trainer.phone}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {trainer.specialties.map((specialty) => (
                <Badge key={specialty} variant="secondary" className="text-xs">
                  {specialty}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold text-foreground">{trainer.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{trainer.sessions} sessions</span>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="flex-1">
                View Profile
              </Button>
              <Button variant="default" size="sm" className="flex-1">
                Schedule
              </Button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
