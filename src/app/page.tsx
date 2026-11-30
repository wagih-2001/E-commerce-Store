import { ThemeToggle } from "@/shared/components/global/theme-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <ThemeToggle />
    </main>
  );
}
