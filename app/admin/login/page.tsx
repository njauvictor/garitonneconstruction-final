import { redirect } from "next/navigation";
import { isAuthConfigured } from "@/lib/auth/server";

export const metadata = {
  title: "Admin Login | Garitonne Construction",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  if (isAuthConfigured) {
    redirect("/auth?redirect=/admin");
  }
  redirect("/admin");
}
