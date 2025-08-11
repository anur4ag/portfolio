import { ImageResponse } from "next/og";
import siteJson from "@/../data/site.json";
import { SiteSchema } from "@/lib/schema";

export const runtime = "edge";

export function GET() {
  const parsed = SiteSchema.safeParse(siteJson);
  const site = parsed.success ? parsed.data : siteJson;
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: site.meta.theme.colors.bg,
          color: "white",
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        {site.meta.name} — {site.meta.title}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
