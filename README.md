# Deploy Sprint LMS Dashboard

<p align="center">
  <img src="https://deploysprint.knurdz.org/logo/deploy-sprint-wordmark.svg?v=17" alt="Deploy Sprint" width="420" />
</p>

<p align="center">
  <img src="https://deploysprint.knurdz.org/_next/image?url=%2Flogo%2Forganizers-light-3.png%3Fv%3D17&w=1080&q=75" alt="Organizers" width="520" />
</p>

Welcome to the Deploy Sprint Virtual Qualifier. Your team will work with this
LMS dashboard template to show that you can use Git, GitHub, GitHub Actions, and
collaborative review practices in a realistic workflow.

Your team must have exactly 3 or 4 members.

## AI Coding Tools

Using coding AI agents or assistants is allowed. Your team is still responsible
for every change that is committed or submitted. Review all generated code,
remove temporary notes or review markers, make sure you understand the changes,
and test the project before opening pull requests.

## What You Need To Do

1. Fork this repository with all branches.
2. Clone your fork and confirm these branches exist in your fork:
   - `main`
   - `challenge/rebase-insights`
   - `challenge/conflict-deadlines`
3. Fix the GitHub Pages workflow by reading [docs/workflow-fix.md](docs/workflow-fix.md).
4. Bring the completed work from `challenge/rebase-insights` into your `main`
   branch using a rebase-based workflow.
5. Bring the completed work from `challenge/conflict-deadlines` into your
   `main` branch. This branch is expected to produce a merge conflict. Resolve
   the conflict so that the dashboard keeps the useful changes from both sides.
6. Create a new branch named `feature/<your-feature-name>` from your updated
   `main` branch and add one small dashboard improvement of your own.
7. Open a pull request from your feature branch to your fork's `main` branch.
8. Ask at least one teammate to review that pull request. The review must include
   at least one inline comment on a changed file.
9. Merge your feature pull request into your fork's `main` branch.
10. Open one final pull request from your fork's `main` branch to the upstream
    repository's `main` branch. Use the pull request template.

## Local Development

```bash
npm install
npm run dev
```

Run the production build before submitting your final pull request:

```bash
npm run build
```

## Helpful Git Commands

Add the upstream remote after cloning your fork:

```bash
git remote add upstream <UPSTREAM_REPOSITORY_URL>
git fetch upstream
git branch -a
```

Rebase a challenge branch onto your main branch:

```bash
git switch challenge/rebase-insights
git rebase main
git switch main
git merge --ff-only challenge/rebase-insights
```

When resolving the conflict branch, read the conflicted file carefully and keep
the useful dashboard content from both versions before committing the resolution.

## Submission Checklist

- [ ] Team has 3 or 4 members.
- [ ] Fork includes all challenge branches.
- [ ] GitHub Pages workflow is fixed.
- [ ] Rebase challenge is integrated into `main`.
- [ ] Conflict challenge is integrated into `main`.
- [ ] Team feature was created in a separate branch.
- [ ] Team feature was reviewed by a teammate with an inline file comment.
- [ ] Any AI-assisted code was reviewed, cleaned up, and tested by the team.
- [ ] Final pull request uses the provided template.
