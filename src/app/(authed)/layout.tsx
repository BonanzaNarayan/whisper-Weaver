import AppSidebar from "@/components/app-sidebar";
import BackgroundParticles from "@/components/background-particles";

export default function AuthedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <BackgroundParticles />
      <AppSidebar />
      <main className="flex-1 pl-0 md:pl-64">
        {children}
      </main>
    </div>
  );
}
