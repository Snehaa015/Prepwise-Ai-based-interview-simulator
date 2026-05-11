"use client";

import { useState } from "react";
import { LogOut, Loader2, ShieldAlert } from "lucide-react";
import { auth as clientAuth } from "@/firebase/client";
import { signOut as firebaseSignOut } from "firebase/auth";
import { signOut } from "@/lib/actions/auth.action";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useRouteLoader } from "./providers/LoaderProvider";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const LogoutButton = ({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) => {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { startLoading } = useRouteLoader();



  const handleLogout = async () => {
    setIsLoggingOut(true);
    startLoading();
    try {
      // Clear client-side Firebase auth state
      await firebaseSignOut(clientAuth);
      // Clear server-side session cookie
      await signOut();
      
      toast.success("Successfully logged out");
      router.refresh();
      router.replace("/sign-in");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <AlertDialog onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>
        <button
          disabled={isLoggingOut}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[11px] font-bold text-destructive-100/70 hover:text-destructive-100 hover:bg-destructive-100/10 transition-all group disabled:opacity-50 cursor-pointer"
        >
          {isLoggingOut ? (
            <Loader2 size={14} className="animate-spin text-primary-200" />
          ) : (
            <LogOut size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          )}
          <span>Logout</span>
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="size-10 rounded-xl bg-primary-200/10 border border-primary-200/20 flex items-center justify-center">
              <ShieldAlert className="size-5 text-primary-200" />
            </div>
            <AlertDialogTitle>Logout Session?</AlertDialogTitle>
          </div>
          <AlertDialogDescription>
            This will end your current session and securely sign you out of PrepWise. Are you sure you want to proceed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleLogout} className="bg-primary-200 hover:bg-primary-100 text-dark-100 font-bold">
            Logout
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default LogoutButton;
