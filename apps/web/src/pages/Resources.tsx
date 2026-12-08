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

interface CourseCategory {
  title: string;
  items: Resource[];
}

type ResourceGroup = { title: string; intro: string } & (
  | { items: Resource[] }
  | { categories: CourseCategory[] }
);

const aiFluencyCourse = 'https://academy.claude.com/courses/ai-fluency-framework-foundations';
const freeClaudeCourse = 'Free. Sign in to save your progress.';
const claudeApiCourse =
  'Free course. Running the exercises requires an API key and may incur charges.';

const groups: ResourceGroup[] = [
  {
    title: 'Courses & learning paths',
    intro:
      'Start with AI basics, practice building and evaluating AI tools, or follow a longer learning path.',
    categories: [
      {
        title: 'AI foundations',
        items: [
          {
            title: 'AI Fluency: Framework and foundations',
            url: aiFluencyCourse,
            kind: 'Anthropic · Beginner · 4 hr',
            text: 'Decide what to delegate, describe what you need, and check AI responses before using them.',
            access: freeClaudeCourse,
          },
          {
            title: 'AI Capabilities and Limitations',
            url: 'https://academy.claude.com/courses/ai-capabilities-and-limitations',
            kind: 'Anthropic · Beginner · 3.5 hr',
            text: 'Learn why language models can give convincing wrong answers and how to spot situations that call for closer review.',
            access: freeClaudeCourse,
          },
          {
            title: 'AI Fluency for Students',
            url: 'https://academy.claude.com/courses/ai-fluency-for-students',
            kind: 'Anthropic · Beginner · 3 hr',
            text: 'Use AI to study, reflect on what you learned, and prepare for career conversations while keeping ownership of your work.',
            access: freeClaudeCourse,
          },
          {
            title: 'Introduction to Generative AI',
            url: 'https://www.skills.google/course_templates/536',
            kind: 'Google Skills · Beginner · 45 min',
            text: 'Get a short overview of what generative AI does and how it differs from traditional machine learning.',
            access: 'Sign in to Google Skills to track progress and earn the badge.',
          },
          {
            title: 'Google AI Essentials',
            url: 'https://www.grow.google/ai-essentials/',
            kind: 'Google · Beginner · Under 5 hr',
            text: 'Practice using AI for everyday tasks, writing prompts, and reviewing results responsibly.',
            access: 'Check enrollment pricing and financial aid options with the course provider.',
          },
        ],
      },
      {
        title: 'Building and evaluating AI systems',
        items: [
          {
            title: 'Machine Learning Crash Course',
            url: 'https://developers.google.com/machine-learning/crash-course',
            kind: 'Google for Developers · Intermediate',
            text: 'Practice regression and classification, then explore neural networks, embeddings, and language models through interactive exercises.',
            access: 'Free. Familiarity with Python and algebra is recommended.',
          },
          {
            title: 'Building with the Claude API',
            url: 'https://academy.claude.com/courses/building-with-the-claude-api',
            kind: 'Anthropic · Intermediate · 9 hr',
            text: 'Make API requests in Python, work with structured output, and build applications that retrieve information and call tools.',
            access: claudeApiCourse,
          },
          {
            title: 'Tool Use with the Messages API',
            url: 'https://academy.claude.com/courses/tool-use-with-the-messages-api',
            kind: 'Anthropic · Intermediate · 1.5 hr',
            text: 'Learn how to define tools for Claude, run requested tool calls in your application, and pass the results back to the model.',
            access: claudeApiCourse,
          },
          {
            title: 'Introduction to Evals',
            url: 'https://academy.claude.com/courses/introduction-to-evals',
            kind: 'Anthropic · Intermediate · 1 hr',
            text: 'Build a small set of test cases, grade model answers, and use the results to improve a prompt or choose a model.',
            access: claudeApiCourse,
          },
          {
            title: 'Introduction to Model Context Protocol',
            url: 'https://academy.claude.com/courses/introduction-to-model-context-protocol',
            kind: 'Anthropic · Advanced · 1 hr',
            text: 'Build a Python client and server that expose tools, resources, and reusable prompts through MCP.',
            access:
              'Free course. Assumes Python and API familiarity. Later exercises require an API key.',
          },
        ],
      },
      {
        title: 'Learning paths and guided practice',
        items: [
          {
            title: 'Google Cloud AI and Machine Learning',
            url: 'https://cloud.google.com/learn/training/machinelearning-ai',
            kind: 'Google Cloud · Beginner to advanced',
            text: 'Explore learning paths for developing, deploying, and maintaining machine learning systems on Google Cloud.',
            access: 'Some labs and training paths may require credits or a subscription.',
          },
          {
            title: 'GitHub Learn',
            url: 'https://learn.github.com/',
            kind: 'GitHub · Beginner onward',
            text: 'Explore GitHub’s learning hub for working with code, collaborating on projects, and using developer tools.',
            access: 'Some hands-on activities require a GitHub account.',
          },
        ],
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

  function renderCards(items: Resource[], Heading: 'h3' | 'h4') {
    return (
      <div className="learn-grid">
        {items.map((item) => (
          <article className="card learn-card resource-card" key={item.url}>
            <span className="resource-kind">{item.kind}</span>
            <Heading className="resource-title">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Heading>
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
    );
  }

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
          Try the AI Fluency foundations course first. Choose one lesson, practice the idea in
          Prompt Lab, and reflect on what changed in your next attempt.
        </p>
        <a className="btn primary" href={aiFluencyCourse} target="_blank" rel="noopener noreferrer">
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
          {'categories' in group
            ? group.categories.map((category, j) => (
                <section
                  className="resource-category"
                  key={category.title}
                  aria-labelledby={`resources-${i}-category-${j}`}
                >
                  <h3 id={`resources-${i}-category-${j}`}>{category.title}</h3>
                  {renderCards(category.items, 'h4')}
                </section>
              ))
            : renderCards(group.items, 'h3')}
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
