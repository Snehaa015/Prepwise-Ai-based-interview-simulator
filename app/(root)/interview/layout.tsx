import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/actions/auth.action";

export default async function InterviewLayout({
  children,
}: {
  children: ReactNode;
}) {
  const isAuth = await isAuthenticated();

  if (!isAuth) {
    redirect("/sign-in?redirect=/interview");
  }

  return <>{children}</>;
}
