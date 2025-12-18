import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showAddButton?: boolean;
  addButtonLabel?: string;
  onAddClick?: () => void;
}

export function DashboardLayout({
  children,
  title,
  subtitle,
  showAddButton,
  addButtonLabel,
  onAddClick,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <TopNav
          title={title}
          subtitle={subtitle}
          showAddButton={showAddButton}
          addButtonLabel={addButtonLabel}
          onAddClick={onAddClick}
        />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
