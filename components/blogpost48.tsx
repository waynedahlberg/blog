import { cn } from "cn";
import { ArrowLeft } from "lucide-react";
import type { CSSProperties } from "react";

type CoverShape = "inbox" | "themes" | "roadmap" | "loop";
type CoverTone = "well" | "ink" | "lime";

interface PostAuthor {
  name: string;
  photo: string;
}

interface PostSummary {
  title: string;
  description: string;
  category: string;
  minutes: number;
  date: string;
  href: string;
  author: PostAuthor;
  image?: string;
  imageAlt?: string;
  shape: CoverShape;
  tone: CoverTone;
}

type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "quote"; text: string };

interface Blogpost48Props {
  backLabel: string;
  backHref: string;
  post: PostSummary;
  tocLabel: string;
  body: ArticleBlock[];
  relatedHeading: string;
  related: PostSummary[];
  className?: string;
}

type Props = Partial<Blogpost48Props>;

const defaultProps: Blogpost48Props = {
  backLabel: "Blog",
  backHref: "#",
  post: {
    title: "Why we count every message, not just the loud ones",
    description:
      "Sampling feedback feels efficient until it hides the request your biggest customers keep making. Here's how Chorus decides what matters, and why counting comes first.",
    category: "Thinking",
    minutes: 2,
    date: "Nov 24, 2026",
    href: "#",
    author: {
      name: "Maya Okafor",
      photo:
        "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/team/maya-okafor.jpg",
    },
    image:
      "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/blog/count-every-message.jpg",
    imageAlt: "A wall covered in sticky notes",
    shape: "themes",
    tone: "ink",
  },
  tocLabel: "On this page",
  body: [
    {
      type: "paragraph",
      text: "Most teams don't read their feedback. They read some of it: the escalations, the tickets someone forwarded, the call that went badly. That's not laziness. When a thousand conversations arrive every week, a sample is the only thing a person can get through.",
    },
    {
      type: "paragraph",
      text: "The trouble is what a sample is good at. It's good at finding things that are loud. It's bad at finding things that are common.",
    },
    {
      type: "heading",
      id: "the-bug-that-hid-in-plain-sight",
      text: "The bug that hid in plain sight",
    },
    {
      type: "paragraph",
      text: "Before Chorus, I ran support at a scheduling company. A bug in recurring events, where repeating shifts only synced their first week to Outlook, was reported fifty-two times over eight months. It never made our top ten.",
    },
    {
      type: "paragraph",
      text: 'It didn\'t make the list because it never arrived in one place with one name. In Zendesk it was a "calendar issue". In Intercom it was "Outlook not updating". In sales calls it was a note at the bottom of the page. Each version looked small. Added up, it was the most requested fix in the company.',
    },
    {
      type: "quote",
      text: "Three of the customers asking had cancelled before anyone added them up.",
    },
    {
      type: "heading",
      id: "counting-comes-before-weighting",
      text: "Counting comes before weighting",
    },
    {
      type: "paragraph",
      text: "So Chorus starts by counting everything. Every ticket, chat, review, call and thread is read, and the ones asking for the same thing are grouped into a theme. Nothing is sampled and nothing needs tagging by hand.",
    },
    {
      type: "paragraph",
      text: "Only then do we weigh. A theme shows how many customers raised it, how fast it's growing, and how much revenue sits behind those customers. You can sort by any of those, but you can't skip the count. A request from forty small teams and a request from one large one are both real; you deserve to see both before you decide.",
    },
    {
      type: "heading",
      id: "show-the-quote-every-time",
      text: "Show the quote, every time",
    },
    {
      type: "paragraph",
      text: "Numbers are persuasive and easy to argue with. Quotes are harder to dismiss. Every theme in Chorus keeps the words customers actually used, linked back to the original conversation, so the person deciding can read what was said instead of trusting a label.",
    },
    {
      type: "paragraph",
      text: 'It also makes the decision easier to explain. "Thirty-seven customers, $214k in ARR, and here\'s what three of them wrote" ends a roadmap meeting a lot faster than "people keep asking about calendars".',
    },
    {
      type: "heading",
      id: "what-this-means-for-you",
      text: "What this means for you",
    },
    {
      type: "paragraph",
      text: "If you're starting with Chorus, resist the urge to set up categories first. Connect a source, let it read the last ninety days, and look at what it found before you decide what you expected to find. In our experience the top theme is rarely the one the team would have guessed.",
    },
  ],
  relatedHeading: "Keep reading",
  related: [
    {
      title: "New: spike alerts in Slack",
      description:
        "When a theme doubles in a week, Chorus now posts it to the Slack channel of your choice, with the quotes that caused it.",
      category: "Product",
      minutes: 1,
      date: "Dec 4, 2026",
      href: "#",
      author: {
        name: "Tomás Ruiz",
        photo:
          "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/team/tomas-ruiz.jpg",
      },
      image:
        "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/blog/spike-alerts-in-slack.jpg",
      imageAlt: "A team working side by side at laptops",
      shape: "inbox",
      tone: "lime",
    },
    {
      title: "A field guide to naming themes",
      description:
        "A good theme name tells an engineer what's broken and tells a salesperson who's waiting. Five rules we use, with before-and-after examples.",
      category: "Guides",
      minutes: 1,
      date: "Oct 30, 2026",
      href: "#",
      author: {
        name: "Sana Iqbal",
        photo:
          "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/team/sana-iqbal.jpg",
      },
      image:
        "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/blog/naming-themes.jpg",
      imageAlt: "A team working through ideas at a whiteboard",
      shape: "roadmap",
      tone: "well",
    },
    {
      title: "How Kelpie's support team got product to listen",
      description:
        "Kelpie's support lead stopped sending a Friday spreadsheet and started sending links to themes. Planning meetings got shorter, and churn on their top request fell.",
      category: "Customers",
      minutes: 1,
      date: "Sep 18, 2026",
      href: "#",
      author: {
        name: "Owen Gallagher",
        photo:
          "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/team/owen-gallagher.jpg",
      },
      image:
        "https://cdn.shadcnblocks.com/shadcnblocks/block/chorus/blog/kelpie-support-and-product.jpg",
      imageAlt: "A team talking around a table",
      shape: "loop",
      tone: "well",
    },
  ],
};

const MAX_RELATED = 3;

const CONTAINER = "container mx-auto max-w-7xl px-6";

const RAILS_STYLE: CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(90deg, transparent 0 26px, var(--rail-seam, color-mix(in oklch, var(--card) 85%, transparent)) 26px 28px), linear-gradient(90deg, var(--chart-1), var(--chart-2) 45%, var(--chart-3) 80%, var(--chart-1) 100%)",
};

const TONES: Record<CoverTone, string> = {
  well: "bg-muted dark:bg-[color-mix(in_oklch,var(--muted)_50%,var(--background))]",
  ink: "bg-foreground dark:bg-muted",
  lime: "bg-chart-1/35",
};

// Chorus's prose palette. The inline vars win over prose-invert, so the quote
// rule and bullets read from block vars that dark mode swaps to a dim hairline,
// as the source's prose-invert does.
const PROSE_BODY = "color-mix(in oklch, var(--foreground) 82%, transparent)";
const PROSE_VARS = {
  "--tw-prose-body": PROSE_BODY,
  "--tw-prose-headings": "var(--foreground)",
  "--tw-prose-links": "var(--foreground)",
  "--tw-prose-bold": "var(--foreground)",
  "--tw-prose-quotes": "var(--foreground)",
  "--tw-prose-quote-borders": "var(--blogpost48-quote-rule)",
  "--tw-prose-bullets": "var(--blogpost48-bullet)",
  "--tw-prose-counters": "var(--muted-foreground)",
  "--tw-prose-hr": "var(--border)",
  "--tw-prose-invert-body": PROSE_BODY,
  "--tw-prose-invert-headings": "var(--foreground)",
  "--tw-prose-invert-links": "var(--foreground)",
  "--tw-prose-invert-bold": "var(--foreground)",
  "--tw-prose-invert-quotes": "var(--foreground)",
  "--tw-prose-invert-quote-borders": "var(--blogpost48-quote-rule)",
  "--tw-prose-invert-bullets": "var(--blogpost48-bullet)",
  "--tw-prose-invert-counters": "var(--muted-foreground)",
  "--tw-prose-invert-hr": "var(--border)",
} as CSSProperties;

const CoverShapeArt = ({
  name,
  className,
}: {
  name: CoverShape;
  className?: string;
}) => {
  const lime = "var(--chart-1)";
  const teal = "var(--chart-2)";
  const cobalt = "var(--chart-3)";
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={className}>
      {name === "inbox" && (
        <>
          <rect x="9" y="10.5" width="18" height="5.5" rx="2.75" fill={lime} />
          <rect x="9" y="17.25" width="22" height="5.5" rx="2.75" fill={teal} />
          <rect x="9" y="24" width="13" height="5.5" rx="2.75" fill={cobalt} />
        </>
      )}
      {name === "themes" && (
        <>
          <circle cx="15.5" cy="16" r="7" fill={lime} />
          <circle cx="24.5" cy="17" r="6" fill={teal} fillOpacity="0.9" />
          <circle cx="19" cy="25" r="5.5" fill={cobalt} fillOpacity="0.9" />
        </>
      )}
      {name === "roadmap" && (
        <>
          <rect x="9" y="23" width="7" height="8" rx="2" fill={lime} />
          <rect x="16.5" y="16" width="7" height="15" rx="2" fill={teal} />
          <rect x="24" y="9" width="7" height="22" rx="2" fill={cobalt} />
        </>
      )}
      {name === "loop" && (
        <g fill="none" strokeWidth="3.5" strokeLinecap="round">
          <path d="M9.5 27a10.5 10.5 0 1 1 21 0" stroke={lime} />
          <path d="M15 27a5 5 0 1 1 10 0" stroke={teal} />
          <circle cx="20" cy="27" r="2.25" fill={cobalt} stroke="none" />
        </g>
      )}
    </svg>
  );
};

const PostCover = ({
  post,
  eager = false,
  className,
}: {
  post: PostSummary;
  eager?: boolean;
  className?: string;
}) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-3xl",
      TONES[post.tone],
      className,
    )}
  >
    {post.image ? (
      <>
        <img
          src={post.image}
          alt={post.imageAlt ?? ""}
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        <span
          aria-hidden
          className={cn(
            "absolute bottom-4 left-4 grid size-11 place-items-center rounded-xl shadow-sm",
            TONES[post.tone],
          )}
        >
          <CoverShapeArt name={post.shape} className="size-full" />
        </span>
      </>
    ) : (
      <>
        <CoverShapeArt
          name={post.shape}
          className="absolute top-1/2 left-[58%] h-[150%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
        <CoverShapeArt
          name={post.shape}
          className="absolute bottom-[12%] left-[8%] h-[18%] opacity-60"
        />
      </>
    )}
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-1 [--rail-seam:transparent]"
      style={RAILS_STYLE}
    />
  </div>
);

const Byline = ({
  author,
  date,
  className,
}: {
  author: PostAuthor;
  date: string;
  className?: string;
}) => (
  <span className={cn("flex items-center gap-2.5 text-sm", className)}>
    <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-muted dark:bg-[color-mix(in_oklch,var(--muted)_50%,var(--background))]">
      <img
        src={author.photo}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
    </span>
    <span className="min-w-0">
      <span className="block leading-tight">{author.name}</span>
      <span className="block text-xs text-muted-foreground">{date}</span>
    </span>
  </span>
);

const PostMeta = ({
  post,
  dot = false,
  className,
}: {
  post: PostSummary;
  dot?: boolean;
  className?: string;
}) => (
  <p
    className={cn(
      "flex items-center gap-2 font-mono text-xs text-muted-foreground",
      className,
    )}
  >
    {dot && <span aria-hidden className="size-1.5 rounded-xs bg-chart-1" />}
    <span className="text-foreground">{post.category}</span>
    <span aria-hidden>·</span>
    {post.minutes} min read
  </p>
);

const Blogpost48 = (props: Props) => {
  const {
    backLabel,
    backHref,
    post,
    tocLabel,
    body,
    relatedHeading,
    related,
    className,
  } = { ...defaultProps, ...props };

  const headings = body.filter(
    (block): block is Extract<ArticleBlock, { type: "heading" }> =>
      block.type === "heading",
  );
  const posts = related.slice(0, MAX_RELATED);

  return (
    <section className={cn("font-text antialiased", className)}>
      <article>
        <header className="pt-16 pb-10 lg:pt-24">
          <div className={CONTAINER}>
            <a
              href={backHref}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {backLabel}
            </a>
            <PostMeta post={post} dot className="mt-10" />
            <h1 className="mt-4 max-w-4xl text-5xl leading-[1.04] font-normal tracking-[-0.02em] text-balance sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
              {post.description}
            </p>
            <Byline author={post.author} date={post.date} className="mt-8" />
            <PostCover
              post={post}
              eager
              className="mt-12 aspect-16/10 sm:aspect-21/9"
            />
          </div>
        </header>

        <div
          className={cn(
            CONTAINER,
            "grid gap-12 pb-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16",
          )}
        >
          {headings.length > 2 ? (
            <nav aria-label={tocLabel} className="hidden lg:block">
              <div className="sticky top-24">
                <p className="font-mono text-xs text-muted-foreground">
                  {tocLabel}
                </p>
                <ol className="mt-4 space-y-2.5 border-l text-sm">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="-ml-px flex gap-2 border-l border-transparent pl-4 leading-snug text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          ) : (
            <div className="hidden lg:block" />
          )}

          <div
            style={PROSE_VARS}
            className="prose prose-lg max-w-2xl [--blogpost48-bullet:var(--chart-4)] [--blogpost48-quote-rule:var(--chart-4)] dark:prose-invert dark:[--blogpost48-bullet:color-mix(in_oklch,var(--foreground)_35%,transparent)] dark:[--blogpost48-quote-rule:color-mix(in_oklch,var(--foreground)_22%,transparent)] prose-h2:scroll-mt-24 prose-h2:font-display prose-h2:font-normal prose-h2:tracking-[-0.02em] prose-h2:text-balance prose-a:underline-offset-[3px] prose-blockquote:font-normal prose-blockquote:not-italic [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none [&>:first-child]:mt-[1.3333333em] [&>:last-child]:mb-[1.3333333em]"
          >
            {body.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2 key={block.id} id={block.id}>
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote key={index}>
                    <p>{block.text}</p>
                  </blockquote>
                );
              }
              return <p key={index}>{block.text}</p>;
            })}
          </div>
        </div>
      </article>

      {posts.length > 0 && (
        <div className="py-16 lg:py-20">
          <div className={CONTAINER}>
            <h2 className="border-t pt-8 text-2xl font-normal tracking-[-0.02em]">
              {relatedHeading}
            </h2>
            <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((item) => (
                <li key={item.title}>
                  <a href={item.href} className="group grid gap-6">
                    <PostCover post={item} className="aspect-16/10" />
                    <div>
                      <PostMeta post={item} />
                      <h3 className="mt-3 text-2xl leading-tight font-normal tracking-[-0.02em] text-balance decoration-1 underline-offset-4 group-hover:underline">
                        {item.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <Byline
                        author={item.author}
                        date={item.date}
                        className="mt-6"
                      />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export { Blogpost48 };
