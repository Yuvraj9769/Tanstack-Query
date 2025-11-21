import { getCurrentUser } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user)
      return NextResponse.json(
        {
          user: null,
          message:
            "Unauthorized. Please log in. Jwt may be missing or invalid.",
          status: 401,
          success: false,
        },
        { status: 401 }
      );

    const response = NextResponse.json(
      {
        message: "Logout successful",
        status: 200,
        success: true,
      },
      { status: 200 }
    );

    response.cookies.delete("token");

    return response;
  } catch (error: unknown) {
    return NextResponse.json(
      {
        message:
          (error as any)?.response?.data?.message ||
          (error as any)?.message ||
          "Failed to log out. Please try again.",
        status: 500,
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}
