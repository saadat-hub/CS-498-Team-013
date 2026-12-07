# Curriculum and content authoring

Prompt Lab teaches clear requirements, deliberate constraints, structured outputs, debugging from evidence, and small application design. The five levels contain 40 challenges covering foundations, machine learning, AI literacy and agents.

Challenge YAML lives in `packages/content/challenges`. `levels.yaml` defines the roadmap; each other challenge file has a stable slug, level, position, brief, hint, budget, XP, context, optional model run, and check definitions. `daily-overrides.yaml` can pin daily assignments.

1. Edit or add a definition, preserving existing slugs.
2. Include concrete acceptance criteria, starter/failure evidence where useful, and official research references.
3. Add positive/negative examples under `__golden__` and test the actual grading behavior.
4. Run `npm run check`. Open a review before deploying content changes.
5. Synchronize through `npm run release` or the author/admin sync action.

Content synchronization validates keys/configurations and inserts a new immutable version when canonical content changes. Submissions retain their original version. Missing definitions are unpublished rather than deleted. Never overwrite learner history to make a new challenge fit.

## Evaluation policy

Local checks look for decisions, evidence and constraints. They reject copied briefs and selected contradictions. Wording can affect the results. For the five advanced ML tasks, the model reviews what the student asks for. Students can request code, verification and sources in their own words.

The ML exercises cover audience, accuracy, library choice, missing evidence, model reports, scaling, cleaning, training goals, leakage and failing tests.

Use the admin dry run to inspect grading without creating submissions or XP; provider usage still counts toward caps. Golden fixtures use scripted providers in tests and cannot establish real-model evaluation quality. Before launch, run a representative real-provider review set with both correct and misleading submissions and record false-positive/false-negative rates.
