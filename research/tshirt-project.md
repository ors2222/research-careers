# T-shirt brand project as a portfolio case study

**Related work:** [IS117 Brand Studio repository](https://github.com/ors2222/is117-brand-studio)  
**Current implementation record:** [BRAND-001 storefront and research, merged PR #3](https://github.com/ors2222/is117-brand-studio/pull/3)  
**Live storefront demos:** [Version A](https://ors2222.github.io/is117-brand-studio/) · [Version B](https://ors2222.github.io/is117-brand-studio/version-b.html) · [Final hybrid](https://ors2222.github.io/is117-brand-studio/final.html)  
**Latest published storefront update:** [Final product and map polish, merged PR #17](https://github.com/ors2222/is117-brand-studio/pull/17) adds a branded fabric-weight card while preserving the headline and refines the ZIP-area illustration. [Pages run #186](https://github.com/ors2222/is117-brand-studio/actions/runs/48214750311) passed and published the update. The ZIP lookup supplies an approximate city/state and map center; the map is an illustrative neighborhood graphic, not street-accurate and not live shipment tracking. Only the entered ZIP is sent to the approved Zippopotam.us service, and no ZIP, coordinates, or personal details are saved. The $35 price, sizing chart, owner-supplied fit/material details, and payment marks remain prototype content, not independently verified claims or real payment processing. The final hybrid is the main route; A and B remain available for comparison.
**Competitive report:** [U.S. White T-Shirt Competitive Landscape](https://github.com/ors2222/is117-brand-studio/blob/main/docs/research/competitive-landscape-us.md)  
**Competitive research captured:** November 3, 2026.

This is a separate class project for creative shoppers who may want a shirt that expresses a point of view; this audience remains a hypothesis. PR #3 merged December 4, and the Version B color-stage update in PR #10 merged December 6 (Eastern). GitHub Actions published both versions. The course storefront deliverable is complete, including the final hybrid and both comparison versions. Audience demand, product fit, and garment details remain unvalidated. The portfolio links all three versions separately from the repository; Brand Studio remains the source of truth.

## What the existing research observed

The report compares different buying models, not interchangeable T-shirt brands:

- **UNIQLO:** direct apparel retail. The captured page showed product-first presentation, color/size controls, a size guide, price and add-to-cart; a Bestseller label and review count were visible social-proof cues. An add-to-cart attempt was interrupted, so the final cart/checkout path was not observed.
- **Michaels / Gildan:** a craft retailer's listing for a Gildan blank shirt. The captured size-L cart showed $3.29. This is evidence about Michaels' listing and cart, not Gildan's own store.
- **Custom Ink:** customized apparel and group-order tooling. The report observed a blank-shirt design flow and choices around shipping, collecting sizes, and group payment. A captured starting price was $7.75 per item, not a final quote.
- **Gildan's U.S. site:** access was denied during the capture, so the report does not claim a direct Gildan website review.

The report also includes a separate Stüssy fit-reference note. It describes one other shirt and is not evidence for the learner's product fit.

The displayed values above are dated snapshots from different products and order paths. Prices, offers, stock, ratings, and page behavior can change. No order was placed and final shipping/payment checkout was not completed.

## Design and persuasion lenses

The report uses archetypes, Cialdini's principles, and modernist/postmodernist tendencies as **interpretive lenses** on visible interfaces. It does not claim that companies self-identify with these labels or that a cue caused sales.

- UNIQLO's restrained, product-first page is read as modernist-leaning; the observed rating and bestseller marker are social proof cues.
- Michaels presented a practical catalog with promotional layers; the report says a sale banner alone is not enough to assign a persuasion principle.
- Custom Ink combines a guided order interface with open-ended user design. A rating and popularity markers are visible social proof. Voluntarily investing in the design tool may be a possible consistency mechanism, not proof of intent or effect.

These observations can prompt product questions: what detail does a shopper need before choosing a size, what is included in a customization offer, and how can a page stay easy to scan without overwhelming the product?

## What the project can show

| Evidence area | Existing record | What a portfolio case study should say |
| --- | --- | --- |
| Competitive research | Dated report and captured competitor screenshots in the Brand Studio project | Explain the buying-path observation and the limits of each snapshot. |
| User focus | A creative person who may want to express an individual point of view is recorded as a primary hypothesis; a child/activity/gift use is a contrasting hypothesis. | These are hypotheses, not validated customer segments. |
| Product and brand choices | Issue #1 records the learner's postmodernist-leaning hero choice and predictions for its effect. “Blank Theory” remains a working name in the issue. | Attribute choices and predicted effects to the project record; do not present predictions as user research. |
| Prototype | PR #3 describes a storefront, style-guide explorations, and an accessible size/demo-bag interaction. | State that both prototypes are live and identify the latest implementation PR. Do not imply that user demand or product fit has been validated. |
| Testing | The PR description reports automated checks for its own branch. | Attribute reported checks to that PR. A passing check is not evidence of market demand, fit, or customer satisfaction. |

## Portfolio peer feedback and layout decision

The classmate's source review is recorded on [issue #13](https://github.com/ors2222/research-careers/issues/13). In their review, they reported finding the target role, both case studies, my contribution, résumé, profiles, and all three repositories; the links worked. They found the portfolio manageable to view and search, while suggesting simpler navigation and less scrolling. I kept the three-line quick-navigation control, simplified how project destinations are grouped, and fixed the control at the upper right so it stays reachable while browsing. The final fixed position is my requested polish and was not separately peer-retested. The peer's review preferred a compact project-first organization while appreciating the personality in Build A; my chosen direction retains Build A's context and story while making evidence easier to reach. See the live [Build A/B record](https://ors2222.github.io/research-careers/build.html).

The separate T-shirt shop feedback is on [Brand Studio issue #4](https://github.com/ors2222/is117-brand-studio/issues/4). The classmate preferred Version B's direct product flow while valuing Version A's stronger brand introduction. They suggested cart quantity controls and making Version A's intro non-blocking. The chosen direction combines B's product-first color feel with A's expressive motion. In class, on my laptop, the classmate tested the final hybrid: checkout completed, order history remained after reload, the Blank Theory wordmark returned to the hybrid, and A and B stayed accessible. The approximate ZIP lookup worked. This is owner-reported peer feedback; the classmate did not leave these exact observations in their own comment. The map's final illustration and fabric-weight callout were added afterward in [merged PR #17](https://github.com/ors2222/is117-brand-studio/pull/17); they are visual refinements, and the ZIP lookup behavior is unchanged. The map shows an approximate area from the lookup, not an exact street map or shipment tracking. The checkout is fictional and does not take payment or create an order.

The hybrid opens with a centered Blank Theory motion intro, an X close control, and an Enter the shop action. Its product page preserves the “Turn your creativity into art and wear it as your statement” headline and gives “Heavyweight cotton jersey (around 190–240 GSM)” its own rounded fabric/weight callout. That material description and the fit guidance are owner-supplied concept details and have not been independently verified. [PR #17](https://github.com/ors2222/is117-brand-studio/pull/17) is merged, and [Pages run #186](https://github.com/ors2222/is117-brand-studio/actions/runs/48214750311) passed. [Issue #4](https://github.com/ors2222/is117-brand-studio/issues/4) records the peer retest and is closed; [issue #15](https://github.com/ors2222/is117-brand-studio/issues/15) tracks the final polish and is closed.

## Portfolio Improve: peer feedback and change

The live portfolio peer feedback is recorded on [issue #13](https://github.com/ors2222/research-careers/issues/13). The classmate reported finding everything, including the résumé, case studies, work, role research, profiles, and project links, and said the portfolio was manageable to view and search. They suggested reducing navigation clutter while keeping the three-line menu. I simplified project navigation and made the menu stay reachable at the top right. The fixed-position adjustment is my final polish and was not separately peer-tested. The updated portfolio and review record are live at [Build A/B](https://ors2222.github.io/research-careers/build.html). [Issue #13](https://github.com/ors2222/research-careers/issues/13) is closed with the feedback and change documented.

## Honest next evidence to gather

1. Ask a small number of classmates to complete one simple page-finding task and describe where they hesitate. Record the exact task and observations; do not claim statistical significance.
2. Ask what they believe the shirt allows them to do after seeing the page. Compare their understanding with the product facts that can actually be verified.
3. Separate an observed behavior from an interpretation: “three people missed the size guide” is an observation if it happened; “people prefer the modernist design” is a broader claim that needs more evidence.
4. Record one revision and why it follows from the feedback. Keep the current Brand Studio issue/PR as the source of truth for that project's decisions.

The learner's current interest in Product Management fits the research, prioritization, communication, and feedback loop illustrated here. AI Solutions Engineering would require a separate technical prototype and evaluation exercise; this project alone does not demonstrate AI engineering or production deployment.

## Sources

- [Version A T-shirt storefront](https://ors2222.github.io/is117-brand-studio/)
- [Version B T-shirt storefront](https://ors2222.github.io/is117-brand-studio/version-b.html)
- [Initial storefront and research PR #3, merged December 4, 2026](https://github.com/ors2222/is117-brand-studio/pull/3)
- [Version B color-stage PR #10, merged December 6 Eastern](https://github.com/ors2222/is117-brand-studio/pull/10)
- [Successful GitHub Pages publish run, December 6 Eastern](https://github.com/ors2222/is117-brand-studio/actions/runs/47744250970)
- [Brand Studio issue #1: Give the shirt a point of view](https://github.com/ors2222/is117-brand-studio/issues/1)
- [Brand Studio issue #2: Add a gallery from supplied shirt photos](https://github.com/ors2222/is117-brand-studio/issues/2) — the project says this remains blocked until learner-provided photos are available.
- [U.S. White T-Shirt Competitive Landscape (captured Nov. 3, 2026)](https://github.com/ors2222/is117-brand-studio/blob/main/docs/research/competitive-landscape-us.md)
- [UNIQLO U.S. women's Crew Neck T-Shirt, product ID 483456](https://www.uniqlo.com/us/en/products/E424873-000/00?colorDisplayCode=00)
- [Michaels search for “blank t-shirt”](https://www.michaels.com/search?q=blank%20t-shirt)
- [Custom Ink products](https://www.customink.com/products/)
- [Stüssy Derby Tee - White](https://www.stussy.com/collections/tees/products/1905206-derby-tee-white)
- [Cialdini's Seven Principles of Persuasion](https://www.influenceatwork.com/7-principles-of-persuasion/)
- Victoria and Albert Museum: [Modernism](https://www.vam.ac.uk/articles/what-was-modernism) and [Postmodernism](https://www.vam.ac.uk/articles/what-is-postmodernism)

The full competitor report contains additional price, source, and checkout qualifications. Consult it before reusing a specific snapshot.
