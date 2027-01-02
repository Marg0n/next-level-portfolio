
import "server-only";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export async function verifyAdmin() {
  try {
    const token = (await cookies()).get("admin-token")?.value;

    if (!token) {
      return null;
    }

    const decoded = verifyToken(token);

    if (
      typeof decoded === "string" ||
      decoded.email !== process.env.ADMIN_EMAIL
    ) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}
