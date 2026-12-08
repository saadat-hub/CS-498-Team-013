import { Link } from 'react-router-dom';
import { PageHeading } from '../ui';

const sections = [
  {
    title: 'Getting started',
    questions: [
      [
        'Do I need to know how to code?',
        'You can start without coding experience. Begin with clear instructions and AI literacy exercises. Programming and machine-learning challenges introduce more specialized topics and include context to help you.',
      ],
      [
        'What is a prompt?',
        'A prompt is the message or instruction you give an AI tool. It can include a question, useful background, rules, and an example of the answer you want.',
      ],
      [
        'Where should I begin?',
        'Try Hello, function, or choose an AI literacy exercise from Challenges. Read the task and its requirements, write your response in your own words, and submit it for feedback. You can explore the five levels in any order.',
      ],
      [
        'Do I need an account?',
        'You can browse challenges without signing in. Sign in to submit attempts, save drafts, and keep your progress. When running the site on your own computer, Start local session creates a local learning session.',
      ],
    ],
  },
  {
    title: 'Challenges and feedback',
    questions: [
      [
        'Should I write a prompt, an answer, or code?',
        'Follow the instructions in each challenge. Programming exercises usually ask you to write a prompt requesting the work. Decision exercises ask you to choose answers and explain your reasoning. Some tasks specify a format, such as two letters followed by sentences.',
      ],
      [
        'What are tokens and the token budget?',
        'Tokens are small pieces of text that an AI system processes. A word may use one or several tokens. The token budget limits the length of your submission so you can practice being clear and concise. An estimated count may differ from the AI provider’s count.',
      ],
      [
        'Why did a reasonable answer fail?',
        'Checks look for the requirements of that particular exercise. Some use wording patterns, so a valid idea can occasionally be missed. Read the failed check, make the requirement explicit, and try again. Use the hint if you need a starting point.',
      ],
      [
        'What does Compare Attempts show?',
        'After two graded attempts on the same challenge, Compare Attempts shows your previous and latest prompts, highlighted edits, token counts, and changes in saved checks. Queued attempts and attempts that ended with an error are excluded.',
      ],
      [
        'What are XP and badges?',
        'XP means experience points. You earn points and achievements as you complete challenges. They help you track practice. Use the feedback to judge what you understand and what you want to revisit.',
      ],
      [
        'Why is AI feedback unavailable?',
        'Some exercises need an AI service connected by the person running the site. If that connection is unavailable, the workspace tells you. You can practice exercises that use local checks while the connection is being set up.',
      ],
      [
        'Does passing guarantee the AI answer is correct?',
        'A pass means the exercise’s required checks passed. Automated checks and AI reviewers can miss mistakes. Verify important claims using original sources and test code before relying on it.',
      ],
    ],
  },
  {
    title: 'Your work and further learning',
    questions: [
      [
        'Where is my work saved?',
        'Signed-in drafts save automatically. Wait for Draft saved before closing the page. A locally run copy stores progress on that computer. An online copy stores progress with that site, so a local session and an online account can have different histories.',
      ],
      [
        'What information should I put in a challenge?',
        'Use the supplied examples or invented information. Keep passwords, private documents, and other people’s personal information out of your submissions. Exercises using AI review send submitted content to the configured AI service for processing.',
      ],
      [
        'Can I export or delete my account data?',
        'Sign in and open Settings to export your data or request account deletion. The deletion screen explains the timing and asks you to confirm before proceeding.',
      ],
      [
        'Do I need to pay for an outside course?',
        'You can practice the available local-check exercises without buying an outside course. The Resources page includes courses, documentation, newsletters, and creators. Outside providers set their own prices and account requirements.',
      ],
    ],
  },
];

export default function Faq() {
  return (
    <div className="learn-page">
      <PageHeading
        eyebrow="HELP & FAQ"
        title="A few answers before you begin."
        text="Plain-language help for your first challenge, your feedback, and your saved work."
      />
      <nav className="learn-jump-links" aria-label="FAQ topics">
        {sections.map((s, i) => (
          <a key={s.title} href={`#faq-${i}`}>
            {s.title}
          </a>
        ))}
      </nav>
      {sections.map((section, i) => (
        <section className="learn-section" key={section.title} aria-labelledby={`faq-${i}`}>
          <h2 id={`faq-${i}`}>{section.title}</h2>
          <div className="card faq-list">
            {section.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <div className="callout">
        <div>
          <strong>Want an example to follow?</strong>
          <p>
            <Link className="learn-link" to="/about">
              See a clearer prompt on the About page
            </Link>{' '}
            or{' '}
            <Link className="learn-link" to="/resources">
              find a learning resource
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
