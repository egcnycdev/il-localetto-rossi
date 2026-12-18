import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/ops/current-user";
import { LoginForm } from "@/components/ops/LoginForm";
import { OpsLogo } from "@/components/ops/OpsLogo";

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
          <div className="ops-login__brand" style={{ display: "flex", justifyContent: "center" }}>
            <OpsLogo tone="light" center />
          </div>
          <div className="ops-login__sub" style={{ marginTop: 14 }}>Operations Console</div>
          <LoginForm next={dest} />
        </div>
      </div>
    </div>
  );
}
