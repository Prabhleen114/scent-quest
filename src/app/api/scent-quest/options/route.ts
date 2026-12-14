import { NextResponse } from "next/server";
import { getScentQuestCatalog } from "@/lib/scent-quest-catalog";

export async function GET() {
  try {
    const catalog = getScentQuestCatalog();
    return NextResponse.json(catalog, {
      headers: {
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
      },
    });
  } catch (err) {
    console.error("GET /api/scent-quest/options error:", err);
    return NextResponse.json({ error: "Failed to load Scent Quest options" }, { status: 500 });
  }
}
