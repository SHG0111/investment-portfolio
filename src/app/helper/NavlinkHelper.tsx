"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  activeClass?: string;
}

export default function NavLink({
  href,
  children,
  activeClass = "active",
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className={isActive ? activeClass : ""}>
      {children}
    </Link>
  );
}
