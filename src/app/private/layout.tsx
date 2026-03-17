import { AuthGate } from "@/components/shared/auth-gate";

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
