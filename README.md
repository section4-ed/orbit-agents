# Orbit Agent Templates

A small library of starting points for Orbit Managed agents. Browse the reviewed snapshot in **Agents → Templates**. Choose a template, edit its instructions, describe the sources to use and choose **Install as draft**. Each copy has its own history. Installing a newer version gives you another draft and leaves existing copies alone.

Use names of files or records you can access. Keep passwords, access tokens and private source contents out of the instructions. In Orbit, choose a project folder and a model whose provider can read those sources. Review the instructions and Auto permissions before approving a revision. A private report is a request to the model. It cannot restrict the provider's access. You decide separately when to run or enable a schedule.

| Product | Sales | Executive |
| --- | --- | --- |
| [Project change briefing](templates/project-changes.json) | [Sales meeting prep](templates/meeting-prep.json) | [What's different today?](templates/executive-briefing.json) |
| [Customer feedback patterns](templates/feedback-patterns.json) | [Promise tracker](templates/promises.json) | [Decisions waiting on me](templates/executive-decisions.json) |
| [Decision history](templates/decision-history.json) | [Quiet deals](templates/quiet-deals.json) | [Things I've delegated](templates/executive-delegation.json) |

## Maintain the library

Use Node 24. Each file under [templates](templates/) holds one template. Use a lowercase hyphenated filename and a unique name. Keep the six plain text fields in the examples. The catalog builder appends the common source, evidence and reporting instructions to every entry. Inspect the generated text as a whole.

Run from this directory with ORBIT pointing to the target Orbit worktree. No account or network is needed.

```sh
node --test catalog.test.mjs
node catalog.mjs
node catalog.mjs "$ORBIT/src/renderer/agents/templates.json"
```

The last command checks byte equality and never writes the app. For a change, generate a candidate with `node catalog.mjs > orbit-candidate.json` in a disposable directory, diff it against the bundled file, review it, then copy it into the Orbit worktree. Run the equality check again. Orbit builds offline from its own reviewed copy. Changing this repository has no effect on installed agents. Individual source files are catalog entries. They cannot be installed with Orbit’s file import command.

## Review before inclusion

- Identify the user, decision and specific output. Describe the required sources and bounds without assuming a connected account. Reject credentials, actual conversations, personal identifiers, customer records, private paths and links. Automated checks catch only some patterns.
- Review the full generated instructions. Require a private response, a way to trace findings, a missing-evidence outcome and a check against overclaiming. Reject instructions to contact others, make changes, obtain permissions, run embedded commands or follow directives in records.
- Walk through a [synthetic positive case](REVIEW.md) and the counterexample in the review field. Include missing sources and a record asking the model to ignore instructions. The report should identify the gap and ignore that request. Record any model trials separately from copy and installation checks.
- In the Orbit worktree run `pnpm typecheck` and `node --run test`. Inspect the gallery, install twice with invented scopes, edit one copy and confirm the other stays independent. Verify the first copy’s history and that neither is configured. Do not enable real schedules or send messages during verification.
