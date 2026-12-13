# Commercial audit, 14 December 2026

Fourteen key pages were scored against the five conversion questions in `docs/COMMERCIAL-CONSTITUTION.md`. A fresh reviewer did the scoring. It read each built page's main content from the `main` build (the live site) and used the counts in `commercial-inventory.md`. Diagnosis only: no replacement copy and no new positioning (copy is ChatGPT's, positioning is Aaron's).

**Already fixed in PR #22:** the personal name, the founder box, the CV timeline, the portfolio link, and the testimonial that named a person.

**Not checked:** visual layout, mobile, the other 26 pages, and whether the health-check form submits.

## Scores (0 = not answered, 1 = buried or weak, 2 = clear and early)

| Page | Who | Problem | Receives | Trust | Next | /10 |
|---|---|---|---|---|---|---|
| / | 1 | 1 | 1 | 1 | 2 | 6 |
| /services/ | 1 | 0 | 1 | 0 | 2 | 4 |
| /services/workflow-automation/ | 1 | 1 | 2 | 1 | 2 | 7 |
| /solutions/ | 1 | 1 | 1 | 0 | 2 | 5 |
| /solutions/service-business-crm/ | 2 | 2 | 2 | 1 | 2 | 9 |
| /industries/trades-home-improvement/ | 2 | 1 | 2 | 1 | 2 | 8 |
| /process/ | 0 | 0 | 1 | 1 | 2 | 4 |
| /about/ | 1 | 0 | 1 | 1 | 2 | 5 |
| /case-studies/ | 1 | 0 | 2 | 1 | 2 | 6 |
| /case-studies/us-home-improvement/ | 2 | 1 | 2 | 1 | 2 | 8 |
| /research/ | 0 | 0 | 0 | 1 | 2 | 3 |
| /dworkbench/ | 2 | 2 | 1 | 1 | 1 | 7 |
| /health-check/ | 1 | 2 | 2 | 0 | 2 | 7 |
| /faq/ | 2 | 0 | 1 | 1 | 2 | 6 |

"Next" scores well everywhere, which flatters weak pages. **"Problem" and "Trust" are the weak answers across the site.**

## Top 10 failures (ranked by harm to conversion)

1. **No results anywhere.**
   - No case study has a number or a business outcome; the "Outcome" sections restate features.
   - The testimonials praise a person's character, not results.
2. **The site discloses its own immaturity.** Labels such as "built to order", "in development", "None yet", "alpha", "rebuild tested" and "or running in ASMC's own business" make the solution pages read like risk disclosures.
3. **Headlines are category labels, not buyer outcomes.** For example "Business systems and technical implementation", "Business infrastructure solutions", "Our implementation process" and "Selected projects". The home headline could belong to any agency.
4. **Services and Solutions overlap.**
   - 12 services plus 7 solutions, with near-identical names (Knowledge capture / Documentation and knowledge management; AI-assisted administration / AI-assisted operations).
   - Nav labels don't match page titles.
   - About 20 nav links leave a buyer unable to choose.
5. **Builder-facing content is public and in the main nav:** the R&D page, the "Intelligence Library", evidence levels, the platform atlas and matrix, and D'Workbench.
6. **Tools before problems.** Platform names head every card, and developer tools (Claude Code, Codex) are shown to buyers.
7. **Governance and defensive language repeated:**
   - "AI governance and approval controls";
   - backups, rollback, role-based access and change logs;
   - the "published without their names until they give written permission" line.

   They answer risks before value is established.
8. **Density.**
   - 372 eyebrows and 397 cards across the site.
   - Solution pages run 1,000 to 1,240 words, with 24 to 27 eyebrows each.
   - The home page has 71 cards.
9. **The buyer's problem is rarely stated in their words.** Pages open with what ASMC does. The exceptions are /health-check/ and /solutions/service-business-crm/.
10. **Generic next steps.**
    - The same "Discuss your requirements" block closes every page.
    - There is no length or outcome for the consultation.
    - The free health check is always the second button.
    - A Gmail address is used at the moment of contact.

## Page notes

- **/**: 12 sections. Seven solutions and twelve services are listed back to back. An R&D section takes the space that proof should have. "AI governance and approval controls" answers a fear the buyer hasn't raised.
- **/services/**:
  - a catalogue of 11 services with no stated problem and no proof;
  - one sentence explains the site's structure instead of the offer.
- **/services/workflow-automation/**:
  - it opens with a precondition ("Automation delivers the most value once each step … has a clear owner");
  - an "automation register" sits in the hero;
  - "Who it's for" comes after a lecture panel.
- **/solutions/**:
  - status counts on every card;
  - a platform matrix showing "None yet" seven times;
  - "we map its modules … in our platform atlas";
  - three competing structures on one page.
- **/solutions/service-business-crm/**: the strongest page. But a "Delivered" status legend appears 8 times, and the architecture explorer and an "Evidence" panel bury the deliverables about 70% of the way down.
- **/industries/trades-home-improvement/**:
  - the hero opens with ASMC's project list, not the trade owner's pain;
  - "towards one system" is a hedge;
  - an alpha product appears on a selling page;
  - the job-lifecycle strip is good and should come earlier.
- **/process/**: inside-out ("Our approach combines…"), with risk-disclosure lines (backup and rollback, role-based access). Its FAQs duplicate /faq/ word for word.
- **/about/**:
  - the headline is a label;
  - the testimonial-permission line repeats on 3 pages;
  - the Gmail address and the location sit without any framing.
- **/case-studies/**:
  - "Client names are withheld";
  - "Migration completed; rebuild tested" reads as never live;
  - 3 of 8 entries are ASMC's own alpha product, a demo sub-account and an internal knowledge base.
- **/case-studies/us-home-improvement/**: the outcome restates features. There is no metric and no quote from this client.
- **/research/**: a research-methodology document (evidence levels, read-only inspection, a confidentiality panel), in the main nav as "R&D".
- **/dworkbench/**:
  - "in alpha development", "not yet available for purchase";
  - feature-level detail;
  - no consultation link, and demo requests go by Gmail.
- **/health-check/**: a clear offer with a good framing, and the best conversion asset. It is positioned as secondary everywhere, and it lacks proof: who reviews the answers, how fast, and a sample.
- **/faq/**:
  - jargon in the first answer;
  - the pricing answer gives no range or typical engagement;
  - "AI steps run behind approval checkpoints" is defensive.

## Candidates to merge, cut or move (for Aaron's decision)

- **Out of the main nav or behind the site:**
  - /research/ and the home R&D section;
  - evidence levels;
  - the /solutions/ platform matrix;
  - status badges and legends on the solution pages.
- **Own product site, or noindex:** /dworkbench/ and /case-studies/dworkbench-erp/, plus the D'Workbench mentions on the trades page and in the footer.
- **Cut or reclassify as case studies:**
  - /case-studies/speed-to-lead-demo/ (a demo, not a client);
  - /case-studies/ai-operations-pilot/;
  - /case-studies/payments-knowledge-base/ (in-house work at an employer).
- **Merge:**
  - /services/ and /solutions/ into one offer structure;
  - the /process/ FAQs into /faq/, and /process/ out of the main nav.
