import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Look = "primary" | "ghost" | "ivory";
const cls: Record<Look, string> = {
  primary: "btn btn-primary",
  ghost: "btn btn-ghost",
  ivory: "btn btn-ivory",
};

export function ButtonLink({
  href,
  look = "primary",
  children,
  external,
  className = "",
  ...rest
}: {
  href: string;
  look?: Look;
  children: ReactNode;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  const classes = `${cls[look]} ${className}`.trim();
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
