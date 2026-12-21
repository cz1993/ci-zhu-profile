# Profile reference package

One record of the facts behind Ci Zhu's public profile, and a check that every
place the profile appears still agrees with it. It exists so that a new resume,
a site edit or a LinkedIn update starts from the same facts, and so that a
figure changed in one place is caught everywhere else.

## What is here

| File | What it holds |
|---|---|
| `facts.json` | The record: roles and dates, education, each claim with its status and its wording limits, projects and their status, and the rules the check applies. Public facts only. |
| `credentials.json` | Approved certificate titles, dates and available public verification details. The homepage and its structured data both read this file. |
| `context.mjs` | Generates a short Markdown brief or a structured JSON reference from approved fields and public site content. |
| `check.mjs` | The integrity check. Reads each surface, compares it with the record, prints what differs. Standard library only; GitHub is read through the GitHub CLI. |
| `private.example.json` | The shape of the private overlay. |
| `local.json` | Not committed. Points to the folder that holds the private overlay. |
| `../tests/profile-check.test.mjs` | Tests for the check itself. |

## Public and private

This public repository contains only information approved for publication.
A private overlay outside the repository holds the following material.

- the resume files and the figures that appear only on a resume;
- additional qualifications and résumé-only information;
- wording that must not appear on a given surface;
- claim boundaries (what is supported and what is not) and open questions;
- earlier resume versions, in a dated `Resume History` folder with a short log.

For a renewed certificate, check the issuer’s public record before updating
`credentials.json`. Match the name, title, issue date, expiry date, credential ID
and certificate number. A renewal can change the number while keeping the ID.
If no public verification is available, show the recorded award date and title
without claiming current status.

`local.json` contains one line, `{ "privateDir": "<folder>" }`. Without it the
check runs on the public record alone.

## Reuse the profile

Use the brief to draft a bio, tailor a résumé or prepare for an interview.
Both formats include the leadership examples and the current team by function.
Keep the mix of direct and dotted-line reports at team level.
The JSON adds the underlying cases, limits on claims and
links from academic definitions through practical techniques to outcomes.
A case’s `relevantTraining` entries refer to `id` values in `certifications`.
They identify related training. The examples explain how a concept applies
without implying that Ci deployed every example in a project.

Run these commands from the repository root to recreate the two shareable files.

```bash
mkdir -p outputs
npm run --silent profile:context > outputs/Ci-Zhu-Profile-Context.md
npm run --silent profile:context -- --json > outputs/Ci-Zhu-Profile-Context.json
(cd outputs && zip -q - Ci-Zhu-Profile-Context.md Ci-Zhu-Profile-Context.json > Ci-Zhu-Profile-Context.zip)
```

The exporter disables the private overlay and checks both formats before
writing to standard output. Share only these generated files. Keep the source
records and the private folder separate. The date comes from `facts.json`.
Update that record and rerun the export when the underlying facts change.

The `context` section maps the website's Impact and Scale cards to claims.
It groups six cases into three areas of selected work and keeps supporting
commerce experience in career history. Keep the methods, measurement scope
and publication limits with the relevant claim. Use `npm run test:profile`
to verify the exported content and references.

## Run the check

```bash
npm run profile:check
```

Add the live site and GitHub (needs network and a signed-in GitHub CLI):

```bash
node profile/check.mjs --live
```

The check reports four kinds of problem:

1. **A figure differs.** A surface states a number the record does not allow, for example a different licence count.
2. **Retired wording.** A surface uses a phrase the owner has withdrawn.
3. **A role or credential is missing or altered.** Titles, date ranges, schools, credentials and the certifications a surface features must appear on every surface that lists them.
4. **GitHub disagrees** (with `--live`). The profile's name or website differs from the record, a project repository in the record is missing, private or archived, or a star count claimed as a floor (such as "90+") no longer holds.

It also prints which figures each surface states, so a figure missing from one
surface is visible. It exits with an error when any problem is found.

Test the check itself with `npm run test:profile`.

## Update the profile

1. **Change the record first.** Edit `facts.json` (or the private overlay for resume-only facts). Give a new claim a status: `confirmed`, `self-reported`, `project-reported` or `volatile`, and a note on how it may be worded.
2. **Add a rule when the claim carries a number.** One entry under `checks.metrics`: a pattern that finds the number in running text, and the values allowed.
3. **Edit the surfaces.** Site copy is in `content/site.ts`, `content/connections.ts`, `content/universe.ts`, `content/foundations.ts` and `content/case-details.ts`. The resume is a Word file listed in the private overlay. Before replacing the resume, copy the outgoing file into `Resume History` as `YYYY-MM-DD <file name>` and add a row to its log.
4. **Run the check** and fix what it reports.
5. **Update LinkedIn by hand.** It trails the resume by design and is not checked.

To retire a phrase, add it under `checks.forbid` with the reason. To add a
surface, add it under `surfaces` with its kind (`text` or `docx`), its paths,
and whether it must list roles, education or certifications. To tie a figure
to a GitHub repository, give its metric a `repo` (`owner/name`); the allowed
value is then also a floor the live star count must meet.

## Limits

- The check matches wording patterns. A figure phrased in a new way is not seen until its pattern is widened; the figures table shows a blank when that happens.
- It confirms that surfaces agree with the record, not that the record is true. Statuses in `facts.json` say how each claim is supported.
- LinkedIn is not read. GitHub is read only with `--live`, through the GitHub CLI's own sign-in; the check never handles a token.
