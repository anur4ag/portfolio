import { NextResponse } from "next/server";
import { loadSiteData } from "@/lib/data";

export function GET() {
  const site = loadSiteData();
  return NextResponse.json(site, { status: 200 });
}
