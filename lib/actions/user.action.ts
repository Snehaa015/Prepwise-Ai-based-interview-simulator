"use server";

import { db } from "@/firebase/admin";
import { revalidatePath } from "next/cache";

export async function updateUser(params: {
  userId: string;
  name?: string;
  profileURL?: string;
}) {
  const { userId, name, profileURL } = params;

  try {
    const updateData: any = {};
    if (name) updateData.name = name;
    if (profileURL) updateData.profileURL = profileURL;

    if (Object.keys(updateData).length === 0) {
      return { success: false, message: "No data to update" };
    }

    await db.collection("users").doc(userId).update(updateData);

    revalidatePath("/profile");
    revalidatePath("/");

    return { success: true, message: "Profile updated successfully" };
  } catch (error: any) {
    console.error("Error updating user:", error);
    return { success: false, message: error.message || "Failed to update profile" };
  }
}
