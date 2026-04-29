import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const token = req.cookies.get("sb-access-token")?.value;

    const res = await fetch("http://localhost:8000/your-fastapi-endpoint", {
        headers: {
            "Cookie": `sb-access-token=${token || ""}`,
        },
    });

    const data = await res.json();

    return NextResponse.json(data);
}