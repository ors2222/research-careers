# Project plan: Research Careers

**Project:** a public, student-owned website about Product Management, AI Solutions Engineering, and the portfolio evidence that could support these exploratory paths.
**Primary direction:** Product Manager (exploratory).  
**Research checked:** December 4, 2026, unless a source capture says otherwise.

## Purpose

Connect the learner's interest in understanding user needs, improving product satisfaction, guiding a team, and connecting people across languages and perspectives to real job descriptions and concrete portfolio work.

The T-shirt brand project is a case study and learning artifact. It is a separate project with its own decisions, evidence, open pull request, and limitations. This site must link to it rather than imply that career research validates the shirt concept.

## Product boundaries

- Keep Product Management the primary career exploration; include AI Solutions Engineering as a secondary, exploratory path, using an adjacent employer role only when its actual title is stated accurately.
- Use employer job pages for role requirements and the Bureau of Labor Statistics (BLS) for adjacent occupational context. Label indirect data clearly; do not present BLS project-management-specialist statistics as a Product Manager outlook.
- Distinguish role requirements from portfolio ideas. Do not claim the learner has skills or experience that the available project does not demonstrate.
- Preserve research dates, source links, role level, and location; job listings and pay can change.
- Clearly label original diagrams and page mockups as visual concepts, not screenshots, employer material, measured results, or market data.
- Keep public personal details limited to the career motivation the learner provided for this site.

## Release 1.0: researched, reviewable career site

| Issue | Workstream | Deliverable | Completion evidence |
| --- | --- | --- | --- |
| [#1](https://github.com/ors2222/research-careers/issues/1) | Product Manager research | Google Product Manager I, Ads posting with New York option; responsibilities, qualifications, learner-relevant portfolio evidence; careful BLS context | Dated source notes and linked role card |
| [#2](https://github.com/ors2222/research-careers/issues/2) | AI Solutions Engineering research | Databricks Associate Forward Deployed Engineer posting; NYC hub, hybrid expectation, Data & AI responsibilities, requirements, and honest role-fit caveats | Dated notes, primary-source link, actual title distinguished from career direction |
| [#3](https://github.com/ors2222/research-careers/issues/3) | T-shirt case study | Connect the existing brand site and competitor report to portfolio skills without redoing that project | Source-linked case study with assumptions and unverified items labeled |
| [#4](https://github.com/ors2222/research-careers/issues/4) | Website | Responsive, accessible static site with career motivation, role research, labor context, portfolio path, and sources | Published page, keyboard/mobile checks, source links |
| [#5](https://github.com/ors2222/research-careers/issues/5) | Plan and revisions | Put this Markdown plan and a maintained change log in the website navigation | Navigation entry and dated revision records |
| [#6](https://github.com/ors2222/research-careers/issues/6) | Visual concepts | Original diagrams that explain PM work, AI Solutions Engineering (using the adjacent FDE example), and the T-shirt project evidence; every visual labeled as a concept | Accessible captions/alt text and visible concept labels |
| [#7](https://github.com/ors2222/research-careers/issues/7) | Publish and maintain | GitHub Pages workflow, final checks, and linkable public release | Successful Pages deployment and live URL |

## Work sequence

1. Establish the source-backed role notes and project plan.
2. Build the site's page structure and concise research narrative.
3. Add the revision/changelog navigation and labeled original visuals.
4. Publish through GitHub Pages and record the release.
5. Update each issue with its commit and evidence, then close only completed work.

## Initial acceptance checks

- A visitor can understand the career direction and why it interests the learner without reading the repository.
- Each selected job posting includes the date checked, role level/location where visible, responsibilities, skills, and an honest portfolio example.
- BLS figures are explicitly tied to their named occupation and years, with a warning that they are not a Product Manager-specific forecast.
- The portfolio case study links to existing T-shirt research and distinguishes observed facts, hypotheses, and work still pending.
- The site has working navigation, semantic headings, visible keyboard focus, responsive layouts, and no broken local links.
- The plan and change log are reachable from the site navigation.
- Illustrations are labeled concepts, use text equivalents, and do not look like captured employer pages.
- The public Pages URL loads successfully over HTTPS.

## Decisions still open

- Product Manager is the main direction to explore, not a final career commitment. AI Solutions Engineering is a secondary interest, not a claim of current technical qualification.
- The T-shirt project's proposed audience and brand direction remain hypotheses unless supported by real user evidence.
- Future research, job targets, portfolio changes, and releases should be added as dated revisions rather than silently replacing earlier notes.

## Review 1 and Review 2 clarification record

**Recorded:** December 3, 2026.

The learner approved the following decisions for the portfolio implementation:

- **Primary target role:** Product Manager.
- **Main reader:** recruiters and hiring managers.
- **Portfolio goal:** show that the learner can identify business needs, connect them to technology, and prioritize features that may improve success.
- **Job-location preference:** prioritize New Jersey/New York or U.S.-remote roles; if a role requires hybrid work, the hybrid location should be in New Jersey or New York. The PM Google posting lists New York (arrangement not stated); the Databricks adjacent FDE posting lists NYC as a hub with a hybrid office expectation.
- **Role-card level:** the assignment asks for two original employer postings, not a fixed job level. The selected postings have experience requirements, which are documented without claiming personal eligibility.
- **AI role search:** on December 4, 2026, the learner asked for an employer posting titled AI Solutions Engineer in New York/New Jersey or remote in the U.S.; after the listings reviewed did not yield an exact-title match in those locations, the learner authorized using the Databricks NYC hybrid Associate Forward Deployed Engineer posting as a closely related example. Preserve its actual title and its 2+ years of experience, degree, technical-skill, hybrid, and travel requirements; do not imply the learner currently qualifies.
- **Visual direction:** a balanced page that begins with a brief career direction, then moves to project, role, and research cards.
- **LinkedIn:** [Omari Sellers](https://www.linkedin.com/in/omari-sellers-94310a454/) may be linked publicly.
- **Resume:** the learner approved publication of [Omari-Sellers-Resume.pdf](assets/Omari-Sellers-Resume.pdf). The PDF is publicly accessible in the website assets.
- **React documentary:** the learner will watch it before writing the component/state explanation.
- **Peer feedback:** no verified feedback from `itssfariha-lab` was found in the repository's issues or pull requests. That collaborator check remains open and must not be treated as received feedback.

## Review 2 public plan

### Target and audience

- Target role: Product Manager.
- Reader: recruiters, hiring managers, and other professionals assessing career interest and evidence.
- Goal: communicate the ability to learn business needs, translate them into technology-enabled priorities, explain tradeoffs, and document a practical next step.

### Layout alternatives compared

| Option | Strength | Tradeoff |
| --- | --- | --- |
| Editorial fieldnotes | Strong personal voice and a memorable research narrative | Can require more reading before a visitor reaches projects |
| Project-first portfolio | Leads with visible work and a quick recruiter scan | May make career motivation and research appear secondary |
| **Balanced — selected** | Briefly establishes direction, then presents roles and projects in equal-weight cards | Requires clear headings and labels so that proposed work is not mistaken for completed work |

The selected balanced layout supports a hiring-focused first impression: clear career direction, immediate access to projects, then source-backed role evidence.

### User stories and verification

1. **As a recruiter**, I want to understand the target role in 30 seconds, so I can decide whether to keep reading.
   **Check:** the homepage names Product Management, the reader goal, and a brief career direction near the top.
2. **As a recruiter**, I want to understand Omari's contribution to the group project and open its code on a phone, so I can inspect teamwork evidence.
   **Check:** the planned group-project story names only verified contributions, links the team repository and relevant issue/commit, and opens at a 375-pixel viewport.
3. **As a recruiter**, I want to understand the T-shirt project's audience research, decision, and current status, so I can distinguish evidence from hypotheses.
   **Check:** the story links the T-shirt repository and a source artifact, labels unvalidated audience assumptions, and opens at a 375-pixel viewport.
4. **As a hiring manager**, I want to view the résumé and verify the real GitHub and LinkedIn profiles, so I can find public professional information.
   **Check:** the résumé opens, the GitHub and LinkedIn links resolve to the learner's profiles, and no private eligibility or reflection details appear.
5. **As a classmate or instructor**, I want to open the T-shirt, group, and portfolio repositories and find the public Plan, so I can review project evidence and the testing process.
   **Check:** every repository link is direct and labeled; the Plan contains dated decisions, stories, measures, privacy checks, and peer-feedback status.

### Project stories and public links

- **Group project:** [Omari's archetype_design_persusion repository](https://github.com/ors2222/archetype_design_persusion). Its README names [Minh's completed team repository](https://github.com/mnguyenht/Minh_-archetype_design_persusion). Before writing the story, verify Omari's specific contribution from the relevant commit, issue, or pull request; do not imply sole authorship of team work.
- **T-shirt project:** [IS117 Brand Studio repository](https://github.com/ors2222/is117-brand-studio), [competitive-landscape research](https://github.com/ors2222/is117-brand-studio/blob/feature/brand-001/docs/research/competitive-landscape-us.md), and [Brand Studio pull request #3](https://github.com/ors2222/is117-brand-studio/pull/3).
- **Portfolio:** [Research Careers repository](https://github.com/ors2222/research-careers) and [published Career Fieldnotes site](https://ors2222.github.io/research-careers/).
- **Public profiles and résumé:** [GitHub profile](https://github.com/ors2222), [LinkedIn profile](https://www.linkedin.com/in/omari-sellers-94310a454/), and [public résumé PDF](assets/Omari-Sellers-Resume.pdf).
- **Privacy boundary:** keep the full career reflection and personal eligibility details in Canvas; only publish the résumé and profile links already approved for this site.

### React component and state plan

After the learner watches the React documentary, the site plan will explain one reuseable component and one state example in plain language. A likely component is a project card; it could accept a title, status, summary, evidence links, and a “proposed/completed” label. A likely state example is a filter that changes which portfolio projects are visible. No React implementation is required for this static project; this is a concept explanation tied to the existing site.

### Accessibility, privacy, testing, and measurement

- **Keyboard check:** tab through navigation, project links, and source links; confirm visible focus and no keyboard trap.
- **Phone check:** inspect at approximately 375 pixels wide and 768 pixels wide; verify wrapping, tap targets, and horizontal overflow.
- **Privacy check:** do not publish the 250–350-word reflection, graduation date, work authorization, or private eligibility details. Public notes should include only the approved professional motivation and links.
- **Measure:** project-link success rate. Tool: manual test in a phone-sized browser, with pass/fail notes for every repository and source link.

### AI and peer-review process

AI may organize comparisons and drafts, but the learner will verify role cards against each official source and revise unsupported claims. Peer feedback must be received in a GitHub issue, pull request, or documented comment before it is classified as Fix, Investigate, Save for later, or Decline. The issue number must be linked in the related commit or pull request, and the reviewer should retry before closure.

## Peer-feedback status and Review 2 checklist

### Current status

As of December 3, 2026, no issue, pull request, or documented repository comment from `itssfariha-lab` was found in `ors2222/research-careers`. This means the plan should state that peer feedback is **pending**, not that it was received or declined. No useful issues should be invented.

### What the peer should review

Ask one classmate to review the public career site and existing project record. In a pair, review each other's work. The review should cover these items:

1. Can the reviewer explain the target role and intended reader?
2. Can the reviewer explain one user story and describe how to test it?
3. Does the plan distinguish completed work from proposed work?
4. Can the reviewer open the résumé, GitHub and LinkedIn profiles, T-shirt repository, group-project repository, and portfolio repository links on a phone?
5. Can the reviewer find the keyboard, phone, privacy, and measurement plan?
6. Are there any unclear labels, broken links, unsupported claims, or private-data risks?

Each actual review should produce 3–5 useful GitHub issues per project. Every issue should state:

- What the reviewer noticed.
- Why it matters.
- What to try next.
- The relevant page, section, or file.
- A clear verification step.

### Step-by-step Review 2 process

1. **Watch the React documentary** and take brief, original notes on components and state.
2. **Write the target-role sentence:** name Product Management, the recruiter/hiring-manager reader, and the evidence goal.
3. **Compare the layout options** in the public plan and retain the selected balanced layout.
4. **Finalize 3–5 user stories** using the existing plan, with a practical check for each.
5. **Plan project links:** include the T-shirt repository, the verified group repository and contribution links, portfolio repository, résumé, GitHub and LinkedIn profiles, and public Plan.
6. **Write the React explanation:** explain one reusable component and one changing state value using the existing site.
7. **Plan verification:** a keyboard check, a phone check, and a privacy-data check.
8. **Plan one measurement:** project-link success rate on a phone, with a pass/fail result for each link.
9. **Request classmate review** of one story and its test.
10. **Record real feedback** in GitHub Issues. Do not create issue content on behalf of a classmate who has not reviewed the project.
11. **Categorize each real issue:** Fix, Investigate, Save for later, or Decline.
12. **Explain the category decision** in the issue or documentation.
13. **If changing code or content, link the issue number** in the commit or pull request.
14. **Ask the reviewer to retry** and close the issue only after verified improvement or explain why it is intentionally not changing.
15. **Submit one direct link** to the public Plan page or repository Plan file, including the peer-feedback record that shaped it.

### Feedback while waiting

If the classmate has not yet added feedback:

- Do not close existing issues as peer-reviewed.
- Record the request in the documentation or issue comments.
- Continue work that does not depend on another person's feedback.
- Ask the reviewer again if a deadline approaches.
- Contact Professor Williams if reviewer contact remains unresolved.
