import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  const { email, password, confirmPassword } = await request.json();

  if (!email || !password || !confirmPassword) {
    return NextResponse.json(
      {
        message: "Email, password and confirm password are required",
        status: 400,
        success: false,
      },
      {
        status: 400,
      }
    );
  }

  //Exta validation for password confirmation already added in frontend.

  if (password !== confirmPassword) {
    return NextResponse.json(
      {
        message: "Password and confirm password do not match",
      },
      {
        status: 400,
      }
    );
  }

  const isUserExist = await prisma.user.findUnique({
    where: { email },
  });

  if (isUserExist) {
    return NextResponse.json(
      {
        message: "User with this email already exists",
      },
      {
        status: 400,
      }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  console.log("New user created:", newUser);

  return NextResponse.json(
    {
      message: "User registered successfully",
      status: 201,
      success: true,
    },
    {
      status: 201,
    }
  );
}
