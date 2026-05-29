import { NextResponse } from "next/server";
import * as cheerio from "cheerio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json(
      { error: "Missing 'url' query parameter" },
      { status: 400 }
    );
  }

  try {
    // Basic validation
    new URL(targetUrl);

    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
        "Upgrade-Insecure-Requests": "1"
      },
      signal: AbortSignal.timeout(8000), // 8 second timeout
    });

    if (!response.ok) {
      console.warn(`Failed to fetch metadata from ${targetUrl}, status: ${response.status}. Returning empty metadata.`);
      return NextResponse.json({ title: "", thumbnail: "" });
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract Title (OG > Twitter > Title Tag)
    let title =
      $('meta[property="og:title"]').attr("content") ||
      $('meta[name="twitter:title"]').attr("content") ||
      $("title").text();

    // Extract Thumbnail (OG > Twitter > Icon)
    let thumbnail =
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content");

    // Fallback for icon if no OG image
    if (!thumbnail) {
      let icon = $('link[rel="icon"]').attr("href") || $('link[rel="shortcut icon"]').attr("href") || $('link[rel="apple-touch-icon"]').attr("href");
      if (icon) {
        if (!icon.startsWith("http")) {
          const baseUrl = new URL(targetUrl);
          if (icon.startsWith("//")) {
            thumbnail = `${baseUrl.protocol}${icon}`;
          } else if (icon.startsWith("/")) {
            thumbnail = `${baseUrl.origin}${icon}`;
          } else {
            thumbnail = `${baseUrl.origin}/${icon}`;
          }
        } else {
          thumbnail = icon;
        }
      }
    }

    return NextResponse.json({
      title: title?.trim() || "",
      thumbnail: thumbnail?.trim() || "",
    });
  } catch (error) {
    console.error("Error fetching metadata:", error);
    return NextResponse.json(
      { error: "Failed to fetch metadata" },
      { status: 500 }
    );
  }
}
