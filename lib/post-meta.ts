export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  creditsHeading?: string;
  credits?: string;
};

export function parsePostFrontmatter(
  source: string,
  slug: string
): PostMeta {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    throw new Error(`Post "${slug}" is missing YAML frontmatter.`);
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    if (key) data[key] = value;
  }

  if (!data.title) {
    throw new Error(`Post "${slug}" is missing a title.`);
  }

  return {
    slug,
    title: data.title,
    description: data.description ?? "",
    date: data.date ?? "",
    creditsHeading: data.creditsHeading,
    credits: data.credits,
  };
}
