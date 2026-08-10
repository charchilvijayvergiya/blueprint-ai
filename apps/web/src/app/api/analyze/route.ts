import {
  analyzeWebsiteSnapshot,
  fetchWebsite,
} from "@blueprint-ai/analyzer";


export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      body.type !== "website" ||
      typeof body.url !== "string"
    ) {
      return Response.json(
        {
          error: "A website URL is required.",
        },
        { status: 400 },
      );
    }

    const url = body.url.trim();

    if (!url) {
      return Response.json(
        {
          error: "A website URL is required.",
        },
        { status: 400 },
      );
    }

    const snapshot = await fetchWebsite(url);

    const blueprint = analyzeWebsiteSnapshot(snapshot);

    return Response.json({
      blueprint,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to analyze website.";

    return Response.json(
      {
        error: message,
      },
      { status: 500 },
    );
  }
}
