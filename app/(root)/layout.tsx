import { ReactNode } from "react";
import { redirect } from "next/navigation";

import { isAuthenticated, getCurrentUser } from "@/lib/actions/auth.action";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

import SmoothScroll from "@/components/SmoothScroll";
import SupportBot from "@/components/SupportBot";

// export const dynamic = "force-dynamic";

const Layout = async ({ children }: { children: ReactNode }) => {
  const user = await getCurrentUser();

  return (
    <SmoothScroll>
      <Navbar user={user} />
      <main className="min-h-screen">
        {children}
      </main>

      <Footer />
      <SupportBot />
    </SmoothScroll>
  );
};

export default Layout;
