import { Shell } from "@/components/ops/Shell";
import { requireUser } from "@/lib/ops/require-user";

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <Shell role={user.role} name={user.name}>
      {children}
    </Shell>
  );
}
