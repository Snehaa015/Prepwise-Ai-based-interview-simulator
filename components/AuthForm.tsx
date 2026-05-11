"use client";

import { z } from "zod";
import Link from "next/link";
import { toast } from "sonner";
import { auth } from "@/firebase/client";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import { signIn, signUp } from "@/lib/actions/auth.action";
import FormField from "./FormField";
import { useRouteLoader } from "./providers/LoaderProvider";

const authFormSchema = (type: FormType) => {
  return z.object({
    name: type === "sign-up" ? z.string().min(3) : z.string().optional(),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Minimum 6 characters"),
  });
};

const AuthForm = ({ type }: { type: FormType }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const { startLoading, stopLoading } = useRouteLoader();

  const formSchema = authFormSchema(type);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      startLoading();
      if (type === "sign-up") {
        const { name, email, password } = data;
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const result = await signUp({
          uid: userCredential.user.uid,
          name: name!,
          email,
          password,
        });
        if (!result.success) {
          toast.error(result.message);
          return;
        }
        toast.success("Account created!");
        router.push("/sign-in");
      } else {
        const { email, password } = data;
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const idToken = await userCredential.user.getIdToken();
        if (!idToken) {
          toast.error("Sign in failed.");
          return;
        }
        await signIn({ email, idToken });
        toast.success("Welcome back!");
        router.push(redirect || "/");
      }
    } catch (error: any) {
      stopLoading();
      toast.error(error.message);
    }
  };

  const isSignIn = type === "sign-in";

  return (
    <div className="w-full bg-white/60 dark:bg-black/40 backdrop-blur-3xl border border-white/50 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl transition-all duration-500">
      <div className="flex flex-col gap-6">
        {/* Simple Header */}
        <div className="text-center space-y-1">
          <h2 className="text-xl font-bold text-foreground">
            {isSignIn ? "Login" : "Sign up"}
          </h2>
          <p className="text-[12px] text-foreground/60 dark:text-white/30">
            {isSignIn ? "Enter your email to continue" : "Create an account to start"}
          </p>
        </div>

        {/* Compact Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {!isSignIn && (
              <FormField
                control={form.control}
                name="name"
                label="Full Name"
                placeholder="John Doe"
                type="text"
              />
            )}

            <FormField
              control={form.control}
              name="email"
              label="Email Address"
              placeholder="name@example.com"
              type="email"
            />

            <FormField
              control={form.control}
              name="password"
              label="Password"
              placeholder="Minimum 6 characters"
              type="password"
            />

            <Button 
              className="w-full h-11 rounded-xl bg-foreground text-background dark:bg-white dark:text-dark-100 text-xs font-bold uppercase tracking-widest hover:bg-foreground/90 dark:hover:bg-white/90 transition-all mt-2" 
              type="submit"
            >
              {isSignIn ? "Login" : "Create Account"}
            </Button>
          </form>
        </Form>

        {/* Minimal Footer */}
        <div className="pt-4 border-t border-black/5 dark:border-white/5 flex flex-col items-center gap-2">
          <p className="text-[11px] text-foreground/50 dark:text-white/20">
            {isSignIn ? "Don't have an account?" : "Already have an account?"}
          </p>
          <Link
            href={isSignIn ? "/sign-up" : "/sign-in"}
            className="text-[11px] font-bold text-primary-200 hover:text-foreground dark:hover:text-white transition-colors uppercase tracking-widest"
          >
            {isSignIn ? "Create one" : "Login"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
