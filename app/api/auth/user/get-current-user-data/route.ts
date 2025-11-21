import { getCurrentUser } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user)
      return NextResponse.json(
        {
          user: null,
          message: "Unauthorized. Please log in.",
          status: 401,
          success: false,
        },
        { status: 401 }
      );

    console.log("Current User: ", user);

    return NextResponse.json(
      { user, status: 200, success: true },
      {
        status: 200,
      }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      {
        message:
          (error as any)?.response?.data?.message ||
          (error as any)?.message ||
          "Failed to retrieve user data. Please try again.",
        status: 500,
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}
