import { useState } from 'react';
import { publications, type Publication } from '../../../../packages/shared/src/publications';
import { PublicationPreview } from '../components/PublicationPreview';
import { PageHeading } from '../ui';

interface Resource {
  title: string;
  url: string;
  kind: string;
  text: string;
  access: string;
  publication?: Publication;
}

const groups: { title: string; intro: string; items: Resource[] }[] = [
  {
    title: 'Courses and guided practice',
    intro:
      'Start with AI fluency, then try a practical course or learn how projects are shared on GitHub.',
    items: [
      {
        title: 'Anthropic · Claude Academy',
        url: 'https://academy.claude.com/collections/ai-fluency',
        kind: 'Courses · Beginner',
        text: 'Learn how to describe a task, delegate work, and evaluate AI answers. Start with AI Fluency: Framework and foundations.',
        access: 'Browse the lessons and check course sign-in requirements.',
      },
      {
        title: 'Google AI Essentials',
        url: 'https://grow.google/ai-essentials/',
        kind: 'Course · Beginner',
        text: 'Practice using AI for everyday tasks, writing prompts, and reviewing results responsibly. No previous experience is required.',
        access:
          'Enrollment is through Coursera. Check current pricing and financial assistance options.',
      },
      {
        title: 'GitHub Learn',
        url: 'https://learn.github.com/',
        kind: 'Guided learning · Beginner onward',
        text: 'Explore GitHub’s learning hub for working with code, collaborating on projects, and using developer tools.',
        access: 'Some hands-on activities require a GitHub account.',
      },
    ],
  },
  {
    title: 'Recommended reading',
    intro:
      'Read practical examples and different perspectives. Try an idea yourself and check the evidence behind it.',
    items: [
      ...publications.map((publication) => ({
        title: publication.title,
        url: publication.url,
        kind: 'Substack',
        text: publication.text,
        access: publication.author,
        publication,
      })),
      {
        title: 'Simon Willison’s Weblog',
        url: 'https://simonwillison.net/',
        kind: 'Creator & newsletter · Some technical detail',
        text: 'Hands-on experiments with AI tools and coding agents, including what worked, what failed, and how results were checked.',
        access: 'Public blog. Technical posts are best explored after the introductory challenges.',
      },
    ],
  },
  {
    title: 'Documentation you can return to',
    intro:
      'Documentation comes from the people maintaining a tool. Use it to check instructions and understand how something works.',
    items: [
      {
        title: 'Claude prompting documentation',
        url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
        kind: 'Official documentation · Intermediate',
        text: 'Explore prompt-writing techniques and ways to define and test a successful answer. Useful when you want to improve a specific prompt.',
        access:
          'Public reading. Running API examples requires a separate service account and may cost money.',
      },
      {
        title: 'GitHub Hello World',
        url: 'https://docs.github.com/en/get-started/using-github/hello-world',
        kind: 'Official tutorial · Beginner',
        text: 'Learn how to save a project, make a separate version of a change, and open a pull request for review. No coding experience is needed.',
        access: 'Public tutorial. A GitHub account is needed to follow the exercise.',
      },
      {
        title: 'MDN Learn web development',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
        kind: 'Documentation & tutorials · Beginner onward',
        text: 'Build your understanding of HTML, CSS, and JavaScript so you can review and improve the websites an AI helps you create.',
        access: 'Public learning materials. Start with the getting-started sections.',
      },
    ],
  },
];

export default function Resources() {
  const [publication, setPublication] = useState<Publication | null>(null);
  return (
    <div className="learn-page">
      <PageHeading
        eyebrow="LEARNING RESOURCES"
        title="Keep learning beyond the challenge."
        text="Courses, independent voices, and original documentation to help you understand the tools you use."
      />
      <section className="card learn-intro">
        <h2>New to AI? Start small.</h2>
        <p>
          Try the AI fluency collection first. Choose one lesson, practice the idea in Prompt Lab,
          and reflect on what changed in your next attempt.
        </p>
        <a
          className="btn primary"
          href="https://academy.claude.com/collections/ai-fluency"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore AI fluency<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
      <nav className="learn-jump-links" aria-label="Resource categories">
        {groups.map((group, i) => (
          <a href={`#resources-${i}`} key={group.title}>
            {group.title}
          </a>
        ))}
      </nav>
      {groups.map((group, i) => (
        <section className="learn-section" key={group.title} aria-labelledby={`resources-${i}`}>
          <h2 id={`resources-${i}`}>{group.title}</h2>
          <p className="learn-description">{group.intro}</p>
          <div className="learn-grid">
            {group.items.map((item) => (
              <article className="card learn-card resource-card" key={item.url}>
                <span className="resource-kind">{item.kind}</span>
                <h3>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p>{item.text}</p>
                <p className="resource-access">{item.access}</p>
                {item.publication && (
                  <button
                    className="btn resource-preview-button"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Preview recent articles from ${item.title}`}
                    onClick={() => setPublication(item.publication ?? null)}
                  >
                    Preview recent articles
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
      {publication && (
        <PublicationPreview
          key={publication.id}
          publication={publication}
          onClose={() => setPublication(null)}
        />
      )}
      <p className="learn-description">
        Links reviewed December 8, 2026. External resources open in a new tab. Course availability,
        pricing, and account requirements can change. These providers manage their own content.
      </p>
    </div>
  );
}
