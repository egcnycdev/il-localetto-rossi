import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/ops/current-user";
import { LoginForm } from "@/components/ops/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getCurrentUser();
  const { next } = await searchParams;
  const dest = next && next.startsWith("/ops") && !next.startsWith("/ops/login") ? next : "/ops";

  if (user) redirect(dest);

  return (
    <div className="ops-root">
      <div className="ops-login">
        <div className="ops-login__card">
          <div className="ops-login__brand">
            <div className="ops-login__wordmark">Il Localetto Rossi</div>
          </div>
          <div className="ops-login__sub">Operations Console</div>
          <LoginForm next={dest} />
        </div>
      </div>
    </div>
  );
}
