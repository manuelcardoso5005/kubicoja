import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email === "user@test.com" && password === "1234") {
    const response = NextResponse.json({ success: true });

    response.cookies.set("token", "fake-token", {
      httpOnly: true,
      secure: true,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  }

  return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
}