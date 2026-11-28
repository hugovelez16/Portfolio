import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ski Vesotel | SaaS de gestión de jornadas",
};

export default function VesotelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
