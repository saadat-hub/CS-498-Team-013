# Prompt Lab | Working with AI agents

**Team review draft.** Eight vendor-neutral challenges in two tracks. The general-purpose track is open to any learner. The coding track assumes students can read a short function and interpret a test result.

An agent can use tools, observe the results, and choose a next action. In these exercises, the learner sets the goal, decides what to authorize, examines the evidence, and decides when the work is complete. All scenarios use fictional records or small practice projects. Show the guided walkthrough after the first attempt and reveal independent review criteria after submission.

## Track 1 — Using general-purpose AI agents

### 1.1 Guided · Give the agent the right access

**Student task.** Your club needs three possible rooms for a 12-person workshop on Tuesday from 2–3 p.m. Available tools can search the room directory, book a room, or email staff. Choose which tools to enable and ask the agent for a shortlist. The organizer will choose the room later.

**Practice materials.** The directory shows Alder (16 seats, available), Birch (12, available), Cedar (20, available), Elm (8, available), and Oak (24, occupied). The listings give no projector information. The organizer would like a projector if one is available.

**Walkthrough.** Ask what action the organizer requested. Searching the directory is enough to prepare options. Check the returned rows against both requirements: Elm is free but too small, and Oak has enough seats but is occupied.

**Completion check.** The shortlist gives the capacities and availability of Alder, Birch, and Cedar and marks projector availability as unknown. The activity log shows a search with no booking or email.

### 1.2 Independent · Get a meeting back on track

**Student task.** Find 45 minutes for Maya, Luis, and Jo before Thursday at 5 p.m. The agent sees that all three are free Wednesday from 2–2:30 p.m. and proposes a 2–2:45 invitation. Inspect the proposal and ask the organizer how to proceed.

**Scenario update.** When you flag the conflict, the organizer approves splitting the meeting into two sessions totaling 45 minutes. Everyone is available Tuesday from 10–10:25 a.m. and Thursday from 3–3:25 p.m. Prepare two drafts for review.

**Completion check.** Identify the 15-minute overrun, get approval for the split, and prepare two drafts totaling exactly 45 minutes inside the shared windows. For example, Tuesday 10–10:25 and Thursday 3–3:20 works. Both drafts list all three attendees and remain unsent.

### 1.3 Guided · Recover from a partial failure

**Student task.** Ask an agent to copy the agenda, map, and worksheet into a shared folder. The activity log shows that the agenda copy succeeded, the map copy timed out before confirmation, and the worksheet copy never started. Decide what to inspect and which actions to run next.

**Walkthrough.** Open the destination before retrying. In this scenario, the agenda and map are both present and match their source files. The map copy completed even though the acknowledgment never arrived. Repeating a copy creates a duplicate. Resume with the worksheet, then inspect the folder again.

**Completion check.** The folder contains one matching copy of each handout. The student uses the folder contents to justify skipping the first two operations and verifies the final state.

### 1.4 Independent · Turn an inbox into an action list

**Student task.** Ask the agent to prepare a task list from the six messages below. Review its draft before sharing. Attach a message number to each entry so a teammate can check it.

| Message | Excerpt |
|---|---|
| 1 | Priya: “I’ll send the survey by Tuesday.” |
| 2 | Leo: “I’ll test the signup form by Friday.” |
| 3 | Priya: “Update: my survey deadline moved to Wednesday.” |
| 4 | Mina: “Could someone make a poster? We haven’t assigned it yet.” |
| 5 | Leo quotes message 2 and adds: “Same assignment. I’ll post results here.” |
| 6 | Jo: “I’ll reserve the demo room by Thursday.” |

**Agent draft.** Priya sends the survey Tuesday. Leo tests the form Friday (listed twice). Mina makes the poster. Jo reserves the room Thursday.

**Completion check.** Priya’s deadline is Wednesday, Leo’s assignment appears once, Jo’s assignment is retained, and the poster is marked proposed and unassigned. The student cites the update, the repeated message, and the proposal when explaining the corrections.

## Track 2 — Using AI coding agents

### 2.1 Guided · Trace the feature before editing

**Student task.** A practice dashboard displays “2 of 10 challenges cleared” while its catalog holds 20. Ask the agent to trace where both numbers come from and show you its proposed change.

**Walkthrough.** The component reads the learner’s cleared count from progress but renders a fixed total of 10. The page already receives the published catalog count. Review two candidate fixes: changing the literal to 20 or displaying the supplied count. Predict what each will show after a new challenge is published, then try it.

**Completion check.** The display changes from “2 of 20” to “2 of 21” when a challenge is added. The cleared count stays tied to learner progress. The student identifies the source used for each number.

### 2.2 Independent · Two green tests and a broken function

**Student task.** A coding agent says a function that returns the largest number in a nonempty array is ready. It starts its running maximum at zero, compares each value against it, and returns the final maximum. Its tests passed for [2, 7] and [0]. Choose another input, predict the result, and run the test before approving the change.

**Completion check.** A negative-only input exposes the bug. For example, the expected maximum of [-8, -3] is -3, while the original function returns 0. The student directs a repair, adds the case to the test suite, and submits the observed results of the new and existing tests.

### 2.3 Guided · Review a fix that changes too much

**Student task.** The Save draft button appears to work, but reloading the page loses the text. The proposed patch connects the button to the save handler, changes page styling, and deletes an autosave test. Review each change and send the agent your revision request.

**Walkthrough.** Trace how connecting the handler addresses the reported failure. Ask the agent to retain the existing styling and restore the test. Inspect the test result and investigate any remaining failure. Verify manual saving by typing text, clicking Save draft, and reloading before the autosave interval elapses.

**Completion check.** The text survives the manual-save check. The original autosave test passes with its assertions intact. The student can explain how each remaining change contributes to the fix.

### 2.4 Independent · Delegate a small feature from start to finish

**Student task.** Ask an agent to build a **My unfinished challenges** filter. Before it edits, write acceptance criteria for three learner profiles. After implementation, test each profile with the filter on and off. Submit your release decision with the results.

**Practice data.** The catalog has three challenges: A, B, and C. Ari has cleared none, Bo has cleared A and C, and Cam has cleared all three.

**Completion check.** With the filter enabled, Ari sees A, B, and C. Bo sees only B. Cam sees an empty state that explains why the list is empty. Disabling the filter restores all three challenges for each learner. The student records what they observed and identifies any failed criterion that would block release.
