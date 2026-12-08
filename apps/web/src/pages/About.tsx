import { Link } from 'react-router-dom';
import { PageHeading } from '../ui';

export default function About() {
  return (
    <div className="learn-page">
      <PageHeading
        eyebrow="ABOUT PROMPT LAB"
        title="Learn to work with AI, one small task at a time."
        text="A place to practice asking clear questions, checking answers, and deciding what to do next. Start with what you know."
      />
      <section className="card learn-intro">
        <h2>You can start here.</h2>
        <p>
          If you have ever typed a question into an AI chat, you have written a prompt. A prompt is
          simply the instruction you give an AI tool. Prompt Lab helps you make that instruction
          clearer and judge whether the answer is useful.
        </p>
        <p>
          You can begin without coding experience. Some later challenges introduce programming and
          machine learning, which means teaching a computer to find patterns in examples.
        </p>
        <Link className="btn primary" to="/challenge/hello-function">
          Try your first challenge
        </Link>
      </section>
      <section className="learn-section" aria-labelledby="practice-title">
        <h2 id="practice-title">What you will practice</h2>
        <div className="learn-grid">
          {[
            [
              'Make a clear request',
              'Say what you want, add the facts the AI needs, and set limits on the answer.',
            ],
            [
              'Check the evidence',
              'Notice missing information, made-up claims, and answers that sound convincing but need checking.',
            ],
            [
              'Guide an AI agent',
              'An agent can use tools to take several steps. Practice setting boundaries and checking what it actually finished.',
            ],
            [
              'Improve your next attempt',
              'Use feedback and Compare Attempts to see which edits helped and which requirements still need attention.',
            ],
          ].map(([title, text]) => (
            <article className="card learn-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="card learn-intro">
        <h2>What does a clearer prompt look like?</h2>
        <div className="learn-grid prompt-example">
          <div>
            <h3>A starting point</h3>
            <p>“Explain AI.”</p>
          </div>
          <div>
            <h3>A more specific request</h3>
            <p>
              “Explain how a spam filter learns from examples. Write three short sentences for a
              beginner and use everyday words.”
            </p>
          </div>
        </div>
        <p>
          The second request names the topic, the reader, and the length. You can then check the
          answer against those requirements.
        </p>
      </section>
      <section className="card learn-intro">
        <h2>Learn by trying, then reviewing.</h2>
        <p>
          Choose a challenge, read its requirements, and write your response in your own words.
          Submit it for feedback, revise it, and compare your attempts. A passing result means your
          response met the exercise’s checks. Keep reviewing important facts and any code before
          using them elsewhere.
        </p>
        <div className="inline-actions">
          <Link className="btn secondary" to="/roadmap">
            Explore the learning roadmap
          </Link>
          <Link className="text-button" to="/faq">
            Read the FAQ
          </Link>
        </div>
      </section>
    </div>
  );
}
