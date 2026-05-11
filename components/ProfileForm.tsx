"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { updateUser } from "@/lib/actions/user.action";
import { signOut } from "@/lib/actions/auth.action";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner";
import { Camera, User, Loader2, Check, X, Shield, Mail, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new window.Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const size = 300; // Define target size here
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          // Calculate scale and top-left position for center crop
          const scale = Math.max(size / img.width, size / img.height);
          const x = (size / 2) - (img.width / 2) * scale;
          const y = (size / 2) - (img.height / 2) * scale;
          
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

interface ProfileFormProps {
  user: {
    id: string;
    name: string;
    email: string;
    profileURL?: string;
  };
}

const ProfileForm = ({ user }: ProfileFormProps) => {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [isUploading, setIsUploading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [previewURL, setPreviewURL] = useState(user.profileURL || "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state with user prop when it changes (after router.refresh)
  useEffect(() => {
    setName(user.name);
    if (!selectedFile) {
      setPreviewURL(user.profileURL || "");
    }
  }, [user, selectedFile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a valid image file (JPG, PNG, or WEBP)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    setSelectedFile(file);
    setPreviewURL(URL.createObjectURL(file));
  };

  const handleClearSelection = () => {
    setSelectedFile(null);
    setPreviewURL(user.profileURL || "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUpdating) return;
    
    setIsUpdating(true);

    try {
      let profileURL = user.profileURL;

      if (selectedFile) {
        setIsUploading(true);
        console.log("Compressing profile photo to Base64...");
        
        // Compress and convert to Base64 on the client
        profileURL = await compressImage(selectedFile);
        
        console.log("Compression successful, saving to database...");
        setIsUploading(false);
      }

      console.log("Updating user record in Firestore...");
      const res = await updateUser({
        userId: user.id,
        name: name.trim(),
        profileURL,
      });

      if (res.success) {
        toast.success("Profile updated successfully");
        setSelectedFile(null);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast.error(`Update failed: ${error.message || "unknown error"}`);
    } finally {
      setIsUpdating(false);
      setIsUploading(false);
    }
  };

  const hasChanges = name.trim() !== user.name || selectedFile !== null;

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary-200/20 blur-[100px] rounded-full -z-10 animate-pulse"></div>
          
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className={cn(
              "size-44 rounded-[40px] overflow-hidden border-2 border-border dark:border-white/10 relative bg-muted dark:bg-dark-200 shadow-2xl transition-all duration-500 group-hover:border-primary-200/50 group-hover:scale-[1.02]",
              selectedFile && "border-primary-200 ring-4 ring-primary-200/10"
            )}>
              {previewURL ? (
                <Image
                  src={previewURL}
                  alt="Profile"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-foreground/10 dark:text-white/10 gap-2">
                  <User className="size-16" />
                  <span className="text-[10px] uppercase font-black tracking-widest text-foreground/20 dark:text-white/20">Initials</span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Change Photo</span>
              </div>

              {isUploading && (
                <div className="absolute inset-0 bg-dark-100/80 backdrop-blur-sm flex items-center justify-center z-20">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="size-10 text-primary-200 animate-spin" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary-200">Uploading...</span>
                  </div>
                </div>
              )}
            </div>
            
            <button
              type="button"
              className="absolute -bottom-3 -right-3 p-4 bg-primary-200 text-dark-100 rounded-[20px] shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 z-10 border-4 border-background dark:border-dark-100 group-hover:rotate-12"
            >
              <Camera className="size-6" />
            </button>

            {selectedFile && !isUploading && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearSelection();
                }}
                className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 z-10 border-4 border-dark-100"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-4xl font-black text-foreground tracking-tighter sm:text-5xl">
              {user.name || "Set your name"}
            </h1>
            <BadgeCheck className="size-6 text-primary-200 fill-primary-200/10" />
          </div>
          <p className="text-foreground/40 dark:text-white/40 font-medium tracking-wide flex items-center justify-center gap-2">
            <Mail className="size-4 opacity-50" />
            {user.email}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Info/Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-morphism p-6 rounded-[32px] border border-border dark:border-white/5 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/30 dark:text-white/30 flex items-center gap-2">
              <Shield className="size-4" /> Account Safety
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-border dark:border-white/5">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 dark:text-white/40 mb-1">Status</p>
                <div className="text-sm font-bold text-success-100 flex items-center gap-2">
                  <div className="size-2 rounded-full bg-success-100 animate-pulse"></div>
                  Verified Account
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-border dark:border-white/5">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 dark:text-white/40 mb-1">Role</p>
                <p className="text-sm font-bold text-foreground">Advanced Practitioner</p>
              </div>
            </div>
          </div>

          <div className="glass-morphism p-6 rounded-[32px] border border-border dark:border-white/5">
            <p className="text-[11px] leading-relaxed text-foreground/30 dark:text-white/30 font-medium italic">
              "Your profile information is used across PrepWise to personalize your interview experience and tracking."
            </p>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleUpdateProfile} className="glass-morphism p-8 sm:p-10 rounded-[40px] border border-border dark:border-white/5 space-y-10 relative overflow-hidden group/form">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-200/5 blur-[100px] -z-10 group-hover/form:bg-primary-200/10 transition-colors duration-700"></div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between ml-1">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 dark:text-white/40">
                    Display Name
                  </Label>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest transition-colors",
                    name.length > 0 ? "text-primary-200/60" : "text-amber-500"
                  )}>
                    {name.length > 0 ? "Public" : "Required"}
                  </span>
                </div>
                <div className="relative group/input">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 size-5 text-foreground/20 dark:text-white/20 group-focus-within/input:text-primary-200 transition-colors duration-300" />
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-16 py-8 bg-black/5 dark:bg-white/5 border-border dark:border-white/10 focus:bg-black/10 dark:focus:bg-white/[0.08] focus:border-primary-200/30 rounded-[24px] text-lg font-bold text-foreground dark:text-white transition-all duration-300 placeholder:text-foreground/10 dark:placeholder:text-white/10"
                    placeholder="Enter your name"
                    required
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 dark:text-white/40 ml-1">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 size-5 text-foreground/10 dark:text-white/10" />
                  <Input
                    value={user.email}
                    disabled
                    className="pl-16 py-8 bg-black/[0.02] dark:bg-white/[0.02] border-border dark:border-white/5 rounded-[24px] text-lg font-bold text-foreground/30 dark:text-white/30 cursor-not-allowed italic"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Button
                type="submit"
                disabled={isUpdating || !hasChanges}
                className={cn(
                  "w-full py-9 text-base font-black uppercase tracking-[0.3em] rounded-[24px] transition-all duration-500 shadow-2xl overflow-hidden relative group/btn",
                  hasChanges 
                    ? "bg-foreground text-background dark:bg-white dark:text-dark-100 hover:scale-[1.01] hover:shadow-foreground/10 dark:hover:shadow-white/10" 
                    : "bg-black/5 dark:bg-white/5 text-foreground/20 dark:text-white/20 border border-border dark:border-white/5 cursor-not-allowed"
                )}
              >
                {isUpdating ? (
                  <div className="flex items-center gap-3">
                    <Loader2 className="size-5 animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Check className={cn("size-5 transition-transform duration-500", hasChanges && "group-hover:scale-125")} />
                    <span>Save Changes</span>
                  </div>
                )}
                
                {hasChanges && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></div>
                )}
              </Button>
              
              {!hasChanges && !isUpdating && (
                <p className="text-center text-[10px] font-bold text-white/10 mt-6 uppercase tracking-widest animate-pulse">
                  Change a field to enable saving
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
      
      <div className="mt-20 text-center opacity-30 group">
        <div className="flex items-center justify-center gap-8 mb-4">
          <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-foreground/20 dark:to-white/20"></div>
          <p className="text-[11px] font-black text-foreground dark:text-white uppercase tracking-[0.5em] group-hover:tracking-[0.6em] transition-all duration-700">
            PrepWise Identity System
          </p>
          <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-foreground/20 dark:to-white/20"></div>
        </div>
        <p className="text-[9px] font-medium text-foreground/40 dark:text-white/40 uppercase tracking-widest">
          Secured by Firebase Cloud Infrastructure
        </p>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/jpeg,image/png,image/jpg,image/webp"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ProfileForm;
