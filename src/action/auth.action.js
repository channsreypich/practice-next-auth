"use server";

import { signIn } from "@/auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function loginAction(data) {
  const { email, password } = data;
  try {
    const res = await signIn("credentials", {
      email: email,
      password: password,
      redirectTo: "/",
    });
    if (res.error) {
      throw new Error("Unauthorized");
    } else {
      return res;
    }
  } catch (error) {
    console.log("This is error : ", error);
    if (isRedirectError(error)) {
      throw new Error(error.message);
    }
  }
}
