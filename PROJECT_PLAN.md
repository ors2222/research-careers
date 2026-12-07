# Project plan: Research Careers

**Project:** a public, student-owned website about Product Management, AI Solutions Engineering, and the portfolio evidence that could support these exploratory paths.
**Primary direction:** Product Manager (exploratory).  
**Research checked:** December 3, 2026, unless a source capture says otherwise.

## Purpose

Connect the learner's interest in understanding user needs, improving product satisfaction, guiding a team, and connecting people across languages and perspectives to real job descriptions and concrete portfolio work.

The T-shirt brand project is a case study and learning artifact. It is separate, with its own decisions, evidence, releases, and limitations. This site links to it rather than implying that career research validates the shirt concept.

## Product boundaries

- Keep Product Management the primary career exploration; include AI Solutions Engineering as a secondary, exploratory path, using an adjacent employer role only when its actual title is stated accurately.
- Use employer job pages for role requirements and the Bureau of Labor Statistics (BLS) for adjacent occupational context. Label indirect data clearly; do not present BLS project-management-specialist statistics as a Product Manager outlook.
- Distinguish role requirements from portfolio ideas. Do not claim the learner has skills or experience that the available project does not demonstrate.
- Preserve research dates, source links, role level, and location; job listings and pay can change.
- Clearly label original diagrams and page mockups as visual concepts, not screenshots, employer material, measured results, or market data.
- Keep the full reflection and personal eligibility details private to Canvas. Include résumé contact and education details on the public page only because the learner approved publication of the résumé.

## Release 1.0: researched, reviewable career site

| Issue | Workstream | Deliverable | Completion evidence |
| --- | --- | --- | --- |
| [#1](https://github.com/ors2222/research-careers/issues/1) | Product Manager research | Google Product Manager I, Ads posting with New York option; responsibilities, qualifications, learner-relevant portfolio evidence; careful BLS context | Dated source notes and linked role card |
| [#2](https://github.com/ors2222/research-careers/issues/2) | AI Solutions Engineering research | Databricks Associate Forward Deployed Engineer posting; NYC hub, hybrid expectation, Data & AI responsibilities, requirements, and honest role-fit caveats | Dated notes, primary-source link, actual title distinguished from career direction |
| [#3](https://github.com/ors2222/research-careers/issues/3) | T-shirt case study | Connect the existing brand site and competitor report to portfolio skills without redoing that project | Source-linked case study with assumptions and unverified items labeled |
| [#4](https://github.com/ors2222/research-careers/issues/4) | Website | Responsive, accessible multi-page site with career motivation, role research, labor context, contribution evidence, and a React project-path filter | Published pages, keyboard/mobile checks, source links, and filter results |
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
- **Visual direction:** a colorful postmodern editorial portfolio that keeps the existing research site's clear hierarchy while adding vivid color, collage-like shapes, expressive type, and lightweight motion. Use HTML/CSS and small progressive enhancements; avoid blocking preloaders and make WebGL optional future work so content remains fast, usable on phones, keyboard-accessible, and comfortable with reduced motion.
- **LinkedIn:** [Omari Sellers](https://www.linkedin.com/in/omari-sellers-94310a454/) may be linked publicly.
- **Résumé:** the learner requested a colorful, same-site HTML résumé page using the contents of the provided résumé. The HTML page replaces the public PDF. Use the confirmed LinkedIn profile [linkedin.com/in/omari-sellers-94310a454](https://www.linkedin.com/in/omari-sellers-94310a454/).
- **React documentary:** the learner's takeaway is recorded below. The earlier interactive filter for three proposed project directions was removed from the recruiter-facing homepage when that directory was trimmed; do not describe the current site as having that filter.
- **Peer feedback:** six open issues (#8–#13) from `itssfariha-lab` were verified on December 4, 2026. The learner chose Fix for all six. Keep them open until the fixes are published and the reviewer can retry them.

## Review 2 public plan

### Target and audience

- Target role: Product Manager.
- Reader: recruiters, hiring managers, and other professionals assessing career interest and evidence.
- Goal: communicate the ability to learn business needs, translate them into technology-enabled priorities, explain tradeoffs, and document a practical next step.

### Layout alternatives compared

| Option | Strength | Tradeoff |
| --- | --- | --- |
| Editorial fieldnotes (Build A) | Tells the career story and role-research context in Omari's voice | Long research and concept sections can delay access to project evidence |
| Project-first portfolio (Build B) | Groups projects, contribution proof, résumé, profiles, and repositories for a fast recruiter scan | Makes career motivation and role research less prominent |
| **Build A with Build B's evidence organization — selected** | Keeps the career story while moving case studies and professional links near the top | Needs concise sections and direct quick links so recruiters are not asked to read everything |

Omari chose to keep Build A as the main portfolio and adopt Build B's quick-access organization after the peer preferred B. The updated Build A places the T-shirt case study, both live demos, repository, résumé, profiles, and Morrow contribution evidence near the top. It removes proposed project directions and repeated business-interest, BLS, and visual-concept sections from the homepage; fuller source notes remain in the research files. Any motion remains optional, responsive, keyboard-accessible, and reduced-motion aware.

### Tools considered

| Tool approach | Strength | Tradeoff |
| --- | --- | --- |
| **Semantic HTML and CSS, with React for the project-path filter — selected** | Keeps the multi-page site and URLs stable while giving the three proposed project directions interactive, reusable filter state | Adds a small dependency/build step; the filter still needs keyboard, mobile, and reduced-motion checks |
| Rebuild the whole site in React with a WebGL library such as Three.js | Reusable interactive components and room for immersive 3D scenes | Adds broader migration, loading/performance, keyboard-access, reduced-motion, and phone-support work not needed for this filter |

The site remains primarily static HTML/CSS; only the proposed project-path filter uses React state. A 3D/WebGL scene is an optional future experiment, not a required deliverable. A blocking preloader is not selected: the page should show its useful content immediately, with decorative motion treated as enhancement.

### User stories and verification

A **user story** is a short description of what a particular visitor wants to do and why. Use “As a [reader], I want [goal], so I can [reason].” The **check** says what you would inspect or test to confirm the story works.

1. **As a recruiter**, I want to understand the target role in 30 seconds, so I can decide whether to keep reading.
   **Check:** the homepage names Product Management, the reader goal, and a brief career direction near the top.
2. **As a recruiter**, I want to understand Omari's contribution to the Morrow Beauty Studio group project and open its code on a phone, so I can inspect teamwork evidence.
   **Check:** the story says Omari researched competing salon websites and created the Home Services page/content and its styling, with research and QA documentation; it links the merged implementation and review pull requests and opens at a 375-pixel viewport.
3. **As a recruiter**, I want to understand the T-shirt branding class project's audience research, decision, and current status, so I can distinguish evidence from hypotheses.
   **Check:** the story provides separate direct links to [Version A](https://ors2222.github.io/is117-brand-studio/), [Version B](https://ors2222.github.io/is117-brand-studio/version-b.html), and [source repository](https://github.com/ors2222/is117-brand-studio), plus the [competitive research report](https://github.com/ors2222/is117-brand-studio/blob/main/docs/research/competitive-landscape-us.md); it labels audience and fit as unvalidated and opens at a 375-pixel viewport.
4. **As a hiring manager**, I want to read the résumé on the portfolio site and verify the GitHub and LinkedIn profiles, so I can find public professional information without opening a separate tab for the résumé.
   **Check:** the top quick-access panel and dedicated résumé page link the approved résumé and confirmed GitHub/LinkedIn profiles; no private reflection or eligibility details are linked.
5. **As a classmate or instructor**, I want to open the T-shirt, group, and portfolio repositories and find the public Plan, so I can review project evidence and the testing process.
   **Check:** every repository link is direct and labeled; the Plan contains dated decisions, stories, measures, privacy checks, and peer-feedback status.

### Project stories and public links

- **Group project:** [Morrow Beauty Studio — IS117 Group Business](https://github.com/cf344/is117-group-business). Omari's merged [Home Services implementation PR #2](https://github.com/cf344/is117-group-business/pull/2) created `services.html`, integrated the section into `index.html`, and updated shared styling plus research, QA, and README documentation. His merged [salon research and form review PR #4](https://github.com/cf344/is117-group-business/pull/4) records competitor research, design rationale, and a peer review linked to issue #3. His [individual learning reflection PR #8](https://github.com/cf344/is117-group-business/pull/8) documents those contributions and learning. Describe this as individual work within a collaborative group project, not sole authorship of the full site.
- **T-shirt branding class project:** [Version A storefront](https://ors2222.github.io/is117-brand-studio/), [Version B](https://ors2222.github.io/is117-brand-studio/version-b.html), [source repository](https://github.com/ors2222/is117-brand-studio), [competitive-landscape research](https://github.com/ors2222/is117-brand-studio/blob/main/docs/research/competitive-landscape-us.md), and [initial storefront and research PR #3](https://github.com/ors2222/is117-brand-studio/pull/3), [Version B PR #10](https://github.com/ors2222/is117-brand-studio/pull/10). Both versions are published; audience and product-fit assumptions remain unvalidated.
- **Portfolio:** [Research Careers repository](https://github.com/ors2222/research-careers) and [published Career Fieldnotes site](https://ors2222.github.io/research-careers/).
- **Public profiles and résumé:** [GitHub profile](https://github.com/ors2222), confirmed [LinkedIn profile](https://www.linkedin.com/in/omari-sellers-94310a454/), and [same-site résumé page](resume.html).
- **Privacy boundary:** keep the full career reflection and personal eligibility details in Canvas; the learner explicitly approved publishing the résumé's contact and education details on the résumé page.

### React documentary connection

**Learner's takeaway:** “Smaller pieces, clearer flow: When state lives in clear spots and flows predictably, features stay easier to change without breaking unrelated parts.”

**Connection to this site:** the learner's takeaway is that small, understandable pieces make changes easier to review. The current portfolio uses semantic HTML/CSS sections and links; the earlier React filter was removed with the proposed-project directory because it was not needed for the recruiter task. Do not claim the current site demonstrates an active React filter.

### Accessibility, privacy, testing, and measurement

- **Keyboard check:** tab through navigation, section links, résumé contact links, and source links; confirm visible focus and no keyboard trap. The skip link must be first and usable.
- **Phone check:** after the latest layout change, inspect the quick-access links and case-study cards at 320, 375, and 768 pixels wide; verify wrapping, touch targets, keyboard focus, and no horizontal overflow. Record this check only after it is run.
- **Privacy check:** do not publish the 250–350-word reflection, work authorization, or private eligibility details. The learner explicitly approved the résumé content, including contact details and expected graduation year, for the public résumé page.
- **Measure:** project-link success rate. Tool: manual test in a phone-sized browser, with pass/fail notes for every repository and source link.

**Browser check recorded December 3, 2026:** the homepage, résumé, and revisions pages were opened at 320-, 375-, and 768-pixel viewport widths. Each stayed within the viewport with no horizontal overflow; primary navigation links are at least 44 pixels high. On the résumé page, the first keyboard stop is “Skip to content,” followed by the site wordmark; keyboard focus is visible, and résumé navigation stays on the site. This is a browser viewport check, not a substitute for testing on a physical phone.

**React filter check recorded December 4, 2026:** Product, Business, and Technology each show their matching card; All restores all three. Keyboard Enter activates the filters, the result count is announced, and widths of 320, 375, and 768 pixels have no horizontal overflow. Reduced-motion mode disables the card entrance animation. The learner also reported that links and buttons worked during a physical-phone check.

### AI and peer-review process

AI may organize comparisons and drafts, but the learner will verify role cards against each official source and revise unsupported claims. Peer feedback must be received in a GitHub issue, pull request, or documented comment before it is classified as Fix, Investigate, Save for later, or Decline. The issue number must be linked in the related commit or pull request, and the reviewer should retry before closure.

## Peer-feedback status and Review 2 checklist

### Current status

As of December 4, 2026, six open issues from `itssfariha-lab` are present in `ors2222/research-careers`. The learner chose to fix all six and requested the following:

- Generate styled HTML research pages from the Markdown notes, retaining the original Markdown as source.
- Make the Morrow Beauty Studio contributions prominent, accurate, and one click from their merged PR evidence; keep the T-shirt project separate.
- Add a visible résumé Print / Save as PDF action.
- Use December 3, 2026 as the actual logged source-check date.
- Provide separate links to both real interactive T-shirt versions and their repository. Initial Brand Studio PR #3 merged December 4; Version B PR #10 merged December 6 (Eastern), and the latest GitHub Pages workflow published both versions. The project remains in progress while audience and product-fit assumptions await validation.

The issues remain open until the changes are published and the classmate can retry them.

- [#8](https://github.com/ors2222/research-careers/issues/8) — duplicate `portfolio` IDs can send the Portfolio case link to the proposed paths instead of the T-shirt case study; asks for unique IDs and navigation checks across all three pages. The learner also asked for contributions and evidence to be easier to find.
- [#9](https://github.com/ors2222/research-careers/issues/9) — research links open raw Markdown; the learner requested readable HTML generated from the existing Markdown source.
- [#10](https://github.com/ors2222/research-careers/issues/10) — the peer said Morrow Beauty Studio contributions and PR evidence were hard to find, suggested a short entry naming the contribution and linking its PRs, and asked that the T-shirt project stay separate and be labeled in progress. On December 5, the peer confirmed the contribution evidence was easier to find, verified PRs #2, #4, and #8, and reported live-site browser access was unavailable. The separate live T-shirt demo/repository links are an additional update for the current project requirements; ask the peer to retry them in both layouts.
- [#11](https://github.com/ors2222/research-careers/issues/11) — the HTML résumé has print styles but no visible print action; the learner requested a Print / Save as PDF option while keeping the colorful HTML résumé.
- [#12](https://github.com/ors2222/research-careers/issues/12) — the peer observed December 4 date labels as future-dated on December 3; the learner confirmed the source-check record should show December 3, 2026.
- [#13](https://github.com/ors2222/research-careers/issues/13) — a detailed recruiter user story for making a specific Morrow Beauty Studio contribution findable, with one-click PR evidence, accurate ownership, keyboard access, and phone checks; the learner agreed to make contributions easier to find and verify. Related to #10.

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

1. **React documentary — completed:** explain one idea using your site. The learner's recorded takeaway is that small pieces and predictable state flow make features easier to change safely; the role/project cards and a possible portfolio filter are the site examples.
2. **Write the target-role sentence:** name Product Management, the recruiter/hiring-manager reader, and the evidence goal.
3. **Compare the layout options** in the public plan and retain the selected postmodern editorial layout, with readable content and accessible, lightweight motion.
4. **Finalize 3–5 user stories** using the existing plan, with a practical check for each.
5. **Plan project links:** include the T-shirt repository, the verified group repository and contribution links, portfolio repository, résumé, GitHub and LinkedIn profiles, and public Plan.
6. **React explanation — completed:** the project-path cards are reusable React content, and the selected filter is local component state; other pages remain static.
7. **Plan verification:** a keyboard check, a phone check, and a privacy-data check.
8. **Plan one measurement:** project-link success rate on a phone, with a pass/fail result for each link.
9. **Request classmate review** of one story and its test.
10. **Record real feedback — completed:** six issues (#8–#13) from the classmate are open in the repository.
11. **Categorize each real issue — completed:** the learner selected Fix for #8–#13.
12. **Explain the category decision** in the issue or documentation.
13. **If changing code or content, link the issue number** in the commit or pull request.
14. **Ask the reviewer to retry** and close the issue only after verified improvement or explain why it is intentionally not changing.
15. **Submit one direct link** to the readable public Plan: [https://ors2222.github.io/research-careers/plan.html](https://ors2222.github.io/research-careers/plan.html). Paste this URL into the Plan field/entry in the existing project record. The original [Markdown Plan source](PROJECT_PLAN.md) remains available from the HTML page. Add the peer-feedback record that shaped it when available; do not imply feedback exists before it is received.

### Feedback while waiting

If the classmate has not yet added feedback:

- Do not close existing issues as peer-reviewed.
- Record the request in the documentation or issue comments.
- Continue work that does not depend on another person's feedback.
- Ask the reviewer again if a deadline approaches.
- Contact Professor Williams if reviewer contact remains unresolved.

## Review 3 — Build A/B

**Build record:** [Review 3 Build A/B](https://ors2222.github.io/research-careers/build.html)

**Build A:** [Editorial Career Fieldnotes](https://ors2222.github.io/research-careers/)

**Build B:** [Project-first portfolio](https://ors2222.github.io/research-careers/projects.html)

Both layouts link the T-shirt and Morrow Beauty Studio case studies, résumé draft, real GitHub and LinkedIn profiles, and the T-shirt, group, and portfolio repositories. They also link the [live Morrow Beauty Studio team website](https://cf344.github.io/is117-group-business/) separately from the team repository and Omari's individual merged PR evidence. The T-shirt prototype is live at [its GitHub Pages demo](https://ors2222.github.io/is117-brand-studio/) and separately linked to its [source repository](https://github.com/ors2222/is117-brand-studio) and [merged PR #3](https://github.com/ors2222/is117-brand-studio/pull/3). The class project remains in progress because audience and fit assumptions are not validated. Completed group work is limited to Omari's documented contributions and linked merged PRs.

The Build page records what the learner decided and reviewed, how AI assisted with layout comparison, HTML/CSS drafting, content organization, and test ideas, plus the repository setup commands. The full career reflection and personal eligibility details remain private to Canvas.

**Peer-review status:** the classmate left comments on issues [#8–#13](https://github.com/ors2222/research-careers/issues/13). Their review verified source links and Morrow PRs, preferred Build B's grouping, and reported that live portfolio pages and LinkedIn could not be opened; it was not a timed human browser walkthrough. Omari keeps Build A with Build B's organization. The updated homepage and direct article have been published; remaining live link, keyboard, mobile, and same-task retry checks must be recorded in the [Build A/B review](https://ors2222.github.io/research-careers/build.html).
