import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/auth.action";
import ProfileForm from "@/components/ProfileForm";

const ProfilePage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 pt-36 pb-20 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="section-title">User Profile</h1>
        <p className="text-white/40 font-medium">Manage your account settings and profile picture</p>
      </div>
      
      <ProfileForm user={user} />
    </div>
  );
};

export default ProfilePage;
