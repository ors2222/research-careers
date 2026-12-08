# Research Careers

A source-backed career exploration and portfolio site about Product Management and AI Solutions Engineering.

**Open the published website:** [Career Fieldnotes](https://ors2222.github.io/research-careers/)

## Start here

- [Open the published career research website](https://ors2222.github.io/research-careers/)
- [Review 3 Build A/B comparison, setup, and peer-test record](https://ors2222.github.io/research-careers/build.html)
- [Build A: editorial fieldnotes](https://ors2222.github.io/research-careers/)
- [Build B: project-first portfolio](https://ors2222.github.io/research-careers/projects.html)
- [View the homepage HTML source](index.html)
- [Styled project plan and issue map](https://ors2222.github.io/research-careers/plan.html)
- [Project plan Markdown source](PROJECT_PLAN.md)
- [Revisions and change log](CHANGELOG.md)
- [Product Manager role notes](research/product-manager.md)
- [AI Solutions Engineer research](research/ai-solutions-engineer.md)
- [T-shirt brand project case study](research/tshirt-project.md)
- [Morrow Beauty Studio case study](research/morrow-beauty-studio.md)
- [Try T-shirt storefront Version A](https://ors2222.github.io/is117-brand-studio/)
- [Try T-shirt storefront Version B](https://ors2222.github.io/is117-brand-studio/version-b.html)
- [T-shirt project repository](https://github.com/ors2222/is117-brand-studio)
- [Initial storefront PR #3](https://github.com/ors2222/is117-brand-studio/pull/3)
- [Version B update PR #10](https://github.com/ors2222/is117-brand-studio/pull/10)
- [Dedicated résumé page](resume.html)
- [Morrow Beauty Studio group project](https://github.com/cf344/is117-group-business)
- [Live Morrow Beauty Studio website](https://cf344.github.io/is117-group-business/)
- [Omari's Home Services implementation PR #2](https://github.com/cf344/is117-group-business/pull/2)
- [Omari's salon research and form review PR #4](https://github.com/cf344/is117-group-business/pull/4)
- [Omari's individual learning reflection PR #8](https://github.com/cf344/is117-group-business/pull/8)
- [GitHub profile](https://github.com/ors2222)
- [LinkedIn profile](https://www.linkedin.com/in/omari-sellers-94310a454/)

The site uses employer career pages for job responsibilities and qualifications. BLS figures are adjacent occupational context and are not presented as Product Manager-specific projections. The T-shirt brand project is separate; its assumptions and pending work remain labeled.

The Build A/B page is the direct Review 3 project-record link. It includes a repeatable classmate test; human test results remain pending until a classmate completes it. Both layouts are built and published from this repository's `main` branch through GitHub Pages.

## Run locally

Install dependencies and build the static site before serving it:

```sh
npm ci
npm run build
python -m http.server 8000 --directory site
```

Open `http://localhost:8000`. The build creates `site/`, including styled HTML versions of the Markdown research notes; the `.md` files remain available as source documents. Edit the source files, then rerun the build.

## Project tracking

Work is split across the linked GitHub issues in the [styled project plan](https://ors2222.github.io/research-careers/plan.html) and its [Markdown source](PROJECT_PLAN.md). Each issue records acceptance criteria, and completed issues include the relevant commit and verification evidence.
