export interface WebsiteLink {
  text: string;
  href: string;
}

export interface WebsiteImage {
  src: string;
  alt: string;
}

export interface WebsiteButton {
  text: string;
  type: "button" | "submit" | "reset" | "unknown";
}

export interface WebsiteSnapshot {
  url: string;
  title: string;
  description: string;
  headings: string[];
  paragraphs: string[];
  links: WebsiteLink[];
  buttons: WebsiteButton[];
  images: WebsiteImage[];
  navigation: WebsiteLink[];
  lists: string[][];
}

function stripHtml(value: string): string {
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeAttribute(value: string): string {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .trim();
}

function extractFirst(
  html: string,
  pattern: RegExp,
): string {
  const match = html.match(pattern);
  return match?.[1] ? stripHtml(match[1]) : "";
}

function extractAll(
  html: string,
  pattern: RegExp,
): string[] {
  return [...html.matchAll(pattern)]
    .map((match) => stripHtml(match[1] ?? ""))
    .filter(Boolean);
}

function extractLinks(
  html: string,
  baseUrl: string,
): WebsiteLink[] {
  return [...html.matchAll(
    /<a\b([^>]*)>([\s\S]*?)<\/a>/gi,
  )]
    .map((match) => {
      const attributes = match[1] ?? "";
      const text = stripHtml(match[2] ?? "");
      const hrefMatch = attributes.match(
        /href=["']([^"']*)["']/i,
      );

      if (!text || !hrefMatch?.[1]) {
        return null;
      }

      try {
        return {
          text,
          href: new URL(
            decodeAttribute(hrefMatch[1]),
            baseUrl,
          ).href,
        };
      } catch {
        return {
          text,
          href: decodeAttribute(hrefMatch[1]),
        };
      }
    })
    .filter((link): link is WebsiteLink => link !== null)
    .slice(0, 30);
}

function extractImages(
  html: string,
  baseUrl: string,
): WebsiteImage[] {
  return [...html.matchAll(/<img\b([^>]*)>/gi)]
    .map((match) => {
      const attributes = match[1] ?? "";

      const srcMatch = attributes.match(
        /\bsrc=["']([^"']+)["']/i,
      );

      if (!srcMatch?.[1]) {
        return null;
      }

      const altMatch = attributes.match(
        /\balt=["']([^"']*)["']/i,
      );

      try {
        return {
          src: new URL(
            decodeAttribute(srcMatch[1]),
            baseUrl,
          ).href,
          alt: decodeAttribute(altMatch?.[1] ?? ""),
        };
      } catch {
        return {
          src: decodeAttribute(srcMatch[1]),
          alt: decodeAttribute(altMatch?.[1] ?? ""),
        };
      }
    })
    .filter((image): image is WebsiteImage => image !== null)
    .slice(0, 30);
}

function extractButtons(html: string): WebsiteButton[] {
  const buttons: WebsiteButton[] = [];

  for (const match of html.matchAll(
    /<button\b([^>]*)>([\s\S]*?)<\/button>/gi,
  )) {
    const attributes = match[1] ?? "";
    const text = stripHtml(match[2] ?? "");

    if (!text) {
      continue;
    }

    const typeMatch = attributes.match(
      /\btype=["']([^"']+)["']/i,
    );

    const type = typeMatch?.[1];

    buttons.push({
      text,
      type:
        type === "button" ||
        type === "submit" ||
        type === "reset"
          ? type
          : "unknown",
    });
  }

  for (const match of html.matchAll(
    /<input\b([^>]*)>/gi,
  )) {
    const attributes = match[1] ?? "";

    const typeMatch = attributes.match(
      /\btype=["']([^"']+)["']/i,
    );

    const type = typeMatch?.[1]?.toLowerCase();

    if (type !== "button" && type !== "submit") {
      continue;
    }

    const valueMatch = attributes.match(
      /\bvalue=["']([^"']*)["']/i,
    );

    const text = decodeAttribute(valueMatch?.[1] ?? "");

    if (!text) {
      continue;
    }

    buttons.push({
      text,
      type,
    });
  }

  return buttons.slice(0, 20);
}

function extractNavigation(
  html: string,
  baseUrl: string,
): WebsiteLink[] {
  const navigationMatch = html.match(
    /<nav\b[^>]*>([\s\S]*?)<\/nav>/i,
  );

  if (!navigationMatch?.[1]) {
    return [];
  }

  return extractLinks(navigationMatch[1], baseUrl).slice(0, 15);
}

function extractLists(html: string): string[][] {
  return [...html.matchAll(
    /<(ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi,
  )]
    .map((match) =>
      extractAll(
        match[2] ?? "",
        /<li\b[^>]*>([\s\S]*?)<\/li>/gi,
      ).slice(0, 20),
    )
    .filter((items) => items.length > 0)
    .slice(0, 10);
}

export async function fetchWebsite(
  url: string,
): Promise<WebsiteSnapshot> {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "BlueprintAI/0.1",
      Accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(
      `Website returned HTTP ${response.status}`,
    );
  }

  const html = await response.text();

  const title =
    extractFirst(
      html,
      /<title[^>]*>([\s\S]*?)<\/title>/i,
    ) || new URL(url).hostname;

  const description =
    extractFirst(
      html,
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i,
    ) ||
    extractFirst(
      html,
      /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i,
    );

  const headings = [
    ...extractAll(
      html,
      /<h1[^>]*>([\s\S]*?)<\/h1>/gi,
    ),
    ...extractAll(
      html,
      /<h2[^>]*>([\s\S]*?)<\/h2>/gi,
    ),
    ...extractAll(
      html,
      /<h3[^>]*>([\s\S]*?)<\/h3>/gi,
    ),
  ].slice(0, 20);

  const paragraphs = extractAll(
    html,
    /<p[^>]*>([\s\S]*?)<\/p>/gi,
  ).slice(0, 30);

  const links = extractLinks(html, url);
  const images = extractImages(html, url);
  const buttons = extractButtons(html);
  const navigation = extractNavigation(html, url);
  const lists = extractLists(html);

  return {
    url,
    title,
    description,
    headings,
    paragraphs,
    links,
    buttons,
    images,
    navigation,
    lists,
  };
}
