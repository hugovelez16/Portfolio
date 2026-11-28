import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal Pisos | SaaS para propietarios",
};

export default function PisosLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
