import { DeveloperSidebar } from "@/components/developer/DeveloperSidebar";
import { DeveloperTopBar } from "@/components/developer/DeveloperTopBar";

export default function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Mocked until ticketing lands — PRD §7.8 message count feeds the sidebar badge.
  const mockMessageCount = 3;

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <DeveloperSidebar messageCount={mockMessageCount} />
      <div className="flex flex-1 flex-col">
        <DeveloperTopBar />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
