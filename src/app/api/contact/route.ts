import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };

    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "name, email, and message are required" },
        { status: 400 }
      );
    }

    const sql = `
      INSERT INTO contact_messages (name, email, message)
      VALUES (?, ?, ?)
    `;

    await pool.execute(sql, [name, email, message]);

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send message";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}


