import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homelab | Proxmox, GitOps & Kubernetes",
};

export default function ServerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
