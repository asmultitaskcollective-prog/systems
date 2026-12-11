import type { QA } from "./services";

// Site-wide questions for /faq/ and the home page. Answers are visible on the page,
// word for word, wherever FAQPage markup is used.
export const FAQ_GROUPS: { title: string; items: QA[] }[] = [
  {
    title: "Working with ASMC",
    items: [
      { q: "Who is behind ASMC?", a: "ASMC (AS Multi-Task Collective) is a small practice led by Aaron Suarez, who works remotely from Valencia City in the Philippines. Aaron does the CRM and automation work himself, so the person on the call is the person doing the work." },
      { q: "Which businesses do you work with?", a: "Home-improvement and trade businesses (roofing, windows and doors, sunrooms and installations), property rental and letting businesses, and home-service businesses: usually small teams with an owner who still carries a lot of the admin." },
      { q: "Where are your clients?", a: "We work with businesses in the UK and the US, and we're glad to welcome Australian businesses too. We're based in the Philippines, so our working day overlaps with Australian business hours, and we cover UK or US hours by arrangement." },
      { q: "What does it cost?", a: "Every project is scoped and quoted after a free call. The quote lists the deliverables and boundaries before any work starts." },
      { q: "Are you taking on new clients?", a: "Yes, a small number at a time, so each one gets proper attention. Book a call and we'll tell you honestly whether we're a good fit." },
    ],
  },
  {
    title: "How projects run",
    items: [
      { q: "What happens on the first call?", a: "We talk through what you sell, how leads and jobs move through the business, and where they slip. There's no pitch deck. If we can help, we follow up with a written scope and quote." },
      { q: "Do we need to give you access to our systems?", a: "For an audit, read-only access is enough, and nothing in your account changes. For a build, we ask for the least access the work needs, and you can remove it at any time." },
      { q: "Who owns what you build?", a: "You do. We work inside your own accounts, so your data and workflows stay yours, and the handover notes are written so another person could take over." },
      { q: "Do we have to sign up for monthly support?", a: "No. Projects are scoped one at a time. Managed support is optional, and its monthly scope is agreed in writing." },
    ],
  },
  {
    title: "What we do and don't do",
    items: [
      { q: "Do you run ads or social media?", a: "No. We build the systems that capture, answer, book and track leads. Campaigns and creative stay with you or your ad agency, and we're glad to work alongside them." },
      { q: "Do you guarantee more leads or sales?", a: "No. We make sure the leads you already get are answered, booked and followed through, and that you can see what happens to them. Anyone promising guaranteed numbers before seeing your business is guessing." },
      { q: "Do you use AI?", a: "Where it helps, for drafting and checking work, always with a person approving anything that is sent or changed. Nothing runs unattended on your customers." },
    ],
  },
];

export const HOME_FAQ: QA[] = [
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[0].items[1],
  FAQ_GROUPS[0].items[3],
  FAQ_GROUPS[2].items[0],
  FAQ_GROUPS[1].items[2],
];
