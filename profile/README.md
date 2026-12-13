# Profile reference package

One record of the facts behind Ci Zhu's public profile, and a check that every
place the profile appears still agrees with it. It exists so that a new resume,
a site edit or a LinkedIn update starts from the same facts, and so that a
figure changed in one place is caught everywhere else.

## What is here

| File | What it holds |
|---|---|
| `facts.json` | The record: roles and dates, education, each claim with its status and its wording limits, projects and their status, and the rules the check applies. Public facts only. |
| `check.mjs` | The integrity check. Reads each surface, compares it with the record, prints what differs. Standard library only. |
| `private.example.json` | The shape of the private overlay. |
| `local.json` | Not committed. Points to the folder that holds the private overlay. |
| `../tests/profile-check.test.mjs` | Tests for the check itself. |

## Public and private

This repository is public, so the record here holds only what the live site
already publishes. Everything else lives in a private overlay outside the
repository:

- the resume files and the figures that appear only on a resume;
- wording that must not appear on a given surface;
- claim boundaries (what is supported and what is not) and open questions.

`local.json` contains one line, `{ "privateDir": "<folder>" }`. Without it the
check runs on the public record alone.

## Run the check

```bash
npm run profile:check
```

Add the live site (needs network):

```bash
node profile/check.mjs --live
```

The check reports three kinds of problem:

1. **A figure differs.** A surface states a number the record does not allow, for example a different licence count.
2. **Retired wording.** A surface uses a phrase the owner has withdrawn.
3. **A role or credential is missing or altered.** Titles, date ranges, schools and credentials must appear on every surface that lists them.

It also prints which figures each surface states, so a figure missing from one
surface is visible. It exits with an error when any problem is found.

Test the check itself with `npm run test:profile`.

## Update the profile

1. **Change the record first.** Edit `facts.json` (or the private overlay for resume-only facts). Give a new claim a status: `confirmed`, `self-reported`, `project-reported` or `volatile`, and a note on how it may be worded.
2. **Add a rule when the claim carries a number.** One entry under `checks.metrics`: a pattern that finds the number in running text, and the values allowed.
3. **Edit the surfaces.** Site copy is in `content/site.ts` and `content/case-details.ts`; the resume is a Word file listed in the private overlay.
4. **Run the check** and fix what it reports.
5. **Update what the check cannot read.** LinkedIn and the GitHub profile are edited by hand; compare them with `facts.json` when a role, date or headline changes.

To retire a phrase, add it under `checks.forbid` with the reason. To add a
surface, add it under `surfaces` with its kind (`text` or `docx`), its paths,
and whether it must list roles and education.

## Limits

- The check matches wording patterns. A figure phrased in a new way is not seen until its pattern is widened; the figures table shows a blank when that happens.
- It confirms that surfaces agree with the record, not that the record is true. Statuses in `facts.json` say how each claim is supported.
- LinkedIn and the GitHub profile are not read automatically.
