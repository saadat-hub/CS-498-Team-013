import { Link } from 'react-router-dom';
import { PageHeading } from '../ui';

export default function About() {
  return (
    <div className="learn-page">
      <PageHeading
        eyebrow="ABOUT PROMPT LAB"
        title="An AI education platform for beginners and intermediate learners"
        text="Explore how AI works, practice using it on concrete tasks, and learn to judge its answers for yourself."
      />
      <section className="card learn-intro" aria-labelledby="why-prompt-lab">
        <h2 id="why-prompt-lab">Why Prompt Lab exists</h2>
        <p>
          AI is becoming part of how students learn and how technologists build software. Using it
          responsibly takes practice. You need to know when to ask for help, what to check, and
          which decisions you need to make yourself.
        </p>
        <p>
          You can open an AI chat and try a prompt on your own. Prompt Lab gives that practice a
          starting point with curated challenges, examples, clear requirements, and feedback you can
          use to revise. You can begin without coding experience, find a topic that interests you,
          and follow it further through courses and documentation.
        </p>
        <div className="inline-actions">
          <Link className="btn primary" to="/challenges">
            Browse the challenges
          </Link>
          <Link className="btn secondary" to="/resources">
            Explore learning resources
          </Link>
        </div>
      </section>
      <section className="learn-section" aria-labelledby="practice-title">
        <h2 id="practice-title">What you’ll practice in 40 challenges</h2>
        <p className="learn-description">
          Write prompts and explain decisions within a token budget. Tokens are the pieces of text
          an AI model processes. A small budget asks you to choose the details that matter and state
          the requirements clearly. Use the feedback to revise and Compare Attempts to see what
          changed.
        </p>
        <div className="learn-grid">
          {[
            [
              'Prompting fundamentals',
              'Describe a task, include the context it needs, and specify what a successful answer should contain.',
            ],
            [
              'Machine learning with scikit-learn',
              'Work through Python examples that ask you to choose an evaluation metric, diagnose data leakage, or test a fix.',
            ],
            [
              'AI agents',
              'Set boundaries for an AI tool that can take multiple steps. Define what success looks like, then verify what the agent actually did.',
            ],
            [
              'AI literacy',
              'Check a claim against its source, ask for a hint, and explain whether a convincing answer holds up.',
            ],
          ].map(([title, text]) => (
            <article className="card learn-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="card learn-intro" aria-labelledby="independent-thinking">
        <h2 id="independent-thinking">Keep the thinking in your hands</h2>
        <p>
          Make your own attempt first. When you’re stuck, ask for a hint or a question that helps
          you see the next step. When you’re designing something, decide what it should do and how
          you’ll test it before asking an AI agent to build it. You should be able to explain your
          reasoning and defend your choices after the AI is gone.
        </p>
        <blockquote className="prompt-example">
          “I’ve made an attempt. Ask me one question about my reasoning and wait for my answer
          before giving me a hint.”
        </blockquote>
        <p>
          The AI Fluency for Students course in our Resources collection explores AI as a learning
          partner. You can put that idea into practice with study or learning modes, or ask a chat
          model to tutor you Socratically by asking questions like the one above. Then try the
          problem again and explain the solution in your own words.
        </p>
        <div className="inline-actions">
          <Link className="btn secondary" to="/challenge/ask-for-a-hint">
            Try the hint challenge
          </Link>
          <Link className="text-button" to="/roadmap">
            Explore the learning roadmap
          </Link>
        </div>
      </section>
    </div>
  );
}
