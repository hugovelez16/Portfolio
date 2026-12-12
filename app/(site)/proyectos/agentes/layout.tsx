import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flujo de agentes | Implementación autónoma con límites",
};

export default function AgentsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
