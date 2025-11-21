import { cookies } from "next/headers";
import { verifyJwt } from "@/lib/jwt";

export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    return verifyJwt(token);
  } catch (error: unknown) {
    return null;
  }
}
