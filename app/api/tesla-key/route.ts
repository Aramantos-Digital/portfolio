import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

export async function GET() {
  const pem = readFileSync(
    join(process.cwd(), "public/.well-known/appspecific/com.tesla.3p.public-key.pem"),
    "utf-8"
  );
  return new NextResponse(pem, {
    headers: { "Content-Type": "application/x-pem-file" },
  });
}
