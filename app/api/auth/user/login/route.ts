import { signJwt } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        {
          message: "Email and password are required",
          status: 400,
          success: false,
        },
        {
          status: 400,
        }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!dbUser) {
      return NextResponse.json(
        {
          message: "Account does not exist. Please register.",
          status: 401,
          success: false,
        },
        {
          status: 401,
        }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, dbUser.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          message: "Invalid credentials. Please try again.",
          status: 401,
          success: false,
        },
        {
          status: 401,
        }
      );
    }

    const token = signJwt({ email: dbUser.email });

    if (!token) {
      return NextResponse.json(
        {
          message: "Token creation failed. Please try again.",
          status: 500,
          success: false,
        },
        {
          status: 500,
        }
      );
    }

    const response = NextResponse.json({
      message: "Login successful",
      status: 200,
      success: true,
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 5,
    });

    return response;
  } catch (error: unknown) {
    return NextResponse.json(
      {
        message: (error as any)?.message || "Internal Server Error",
        status: 500,
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}
