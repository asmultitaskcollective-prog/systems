// D'Workbench's routes: one page for each kind of business (/dworkbench/<slug>/), all from this list.
// `live` is true only when that kind of business can use it today in the real product. Until then the
// page says it launches next. Change it here and every badge, button and description follows.
export interface Shot { src: string; alt: string; caption: string; }
export interface DwRoute {
  slug: string;
  name: string;
  /** Who it is for, as it reads after "D'Workbench for". */
  forWho: string;
  live: boolean;
  h1: string;
  /** The problems this owner deals with, each beside what changes. */
  fixes: { problem: string; fix: string }[];
  lede: string;
  card: string;
  seoTitle: string;
  description: string;
  hero: Shot;
  second: Shot;
  secondHeading: string;
  secondText: string;
  parts: { heading: string; points: string[] }[];
  day: { stage: string; risk: string }[];
  ask: string;
}

const shot = (name: string, alt: string, caption: string): Shot => ({ src: `/screens/dw-${name}.webp`, alt, caption: `Demonstration data. ${caption}` });

export const DW_ROUTES: DwRoute[] = [
  {
    slug: "trades",
    name: "Trades",
    forWho: "trades and installers",
    live: true,
    h1: "Know where every job stands without asking anyone",
    lede: "The customer rings and the answer is in someone's inbox, van or head. D'Workbench keeps every email, call, visit, order and invoice on the job, so whoever picks up can answer.",
    fixes: [
      { problem: "A customer was promised a call and nobody made it.", fix: "Give each job a next step and a date, and overdue jobs come first on the Today screen." },
      { problem: "The fitters are booked and the materials haven't arrived.", fix: "Supplier orders sit on the job, so a missing delivery shows before the fitting date." },
      { problem: "The work is finished and the invoice hasn't gone.", fix: "The balance shows on the job until it's paid." },
    ],
    card: "Enquiries, surveys, quotes, fitting, invoices and aftercare on one job record.",
    seoTitle: "D'Workbench for Trades: CRM, Jobs and Invoices in One Place",
    description: "D'Workbench for trades and installers: a shared inbox, job records, surveys, quotes, supplier orders, invoices and aftercare, all on the job they belong to.",
    hero: shot("trades-today", "D'Workbench Today screen: the customer waiting longest on the left, the team's workload in the middle, and a list of priority work, visits and follow-ups with the next step for each.", "The new Today screen, arriving in the next release, with the next step for every customer."),
    second: shot("trades-inbox", "D'Workbench inbox: a customer's question and a drafted reply on the left, with their job, fitting date, payments and orders beside it.", "The new inbox, arriving in the next release: a customer's question with their job, visit and balance beside it."),
    secondHeading: "Answer the customer without leaving the message",
    secondText: "In the new inbox, arriving in the next release, the job, the visit, the materials and the balance sit beside the conversation. Anyone in the office can see the answer and send it.",
    parts: [
      { heading: "Win the work", points: ["Website enquiries arrive as leads, with where they came from", "Surveys booked straight into the calendar", "Quotes sent as a PDF from the customer's record"] },
      { heading: "Do the work", points: ["Visits, crew and materials on the job", "Supplier orders with delivery dates and what's still missing", "Photos, notes and sign-off from site"] },
      { heading: "Get paid", points: ["Deposits, stage payments and final invoices", "What each job has cost and what it's worth", "Aftercare cases linked to the original job"] },
    ],
    day: [
      { stage: "Enquiry", risk: "Answered from the shared inbox and filed to the customer." },
      { stage: "Survey", risk: "Booked in the calendar, with the address and notes ready." },
      { stage: "Quote", risk: "Sent from the record, with the next step dated on the job." },
      { stage: "Fitting", risk: "Crew, materials and customer confirmed before the day." },
      { stage: "Paid", risk: "Invoiced from the job, with the balance in view." },
    ],
    ask: "Tell us what you install or repair, how many people are in the office and on site, and what you use to run jobs today.",
  },
  {
    slug: "retail",
    name: "Retail",
    forWho: "shops",
    live: false,
    h1: "Know what sold, what's left and who owes you",
    lede: "D'Workbench joins the till, the stock and the customer's account. Ring up a sale and all three are up to date before the customer leaves the counter.",
    fixes: [
      { problem: "You find out an item has run out when a customer asks for it.", fix: "The stock list shows how many days each item will last and how many to order." },
      { problem: "Credit is written in a notebook.", fix: "Each customer has an account with a limit, every sale on it and every payment against it." },
      { problem: "The drawer doesn't match at closing time.", fix: "Cash and card takings are counted separately as the day goes." },
    ],
    card: "Till, stock, customer accounts and supplier orders in one system.",
    seoTitle: "D'Workbench for Shops: Till, Stock and Customers Together",
    description: "Launching next: D'Workbench for hardware and retail shops, with a till with barcode scanning, live stock, customer accounts with limits, returns and supplier orders in one system.",
    hero: shot("shop-till", "D'Workbench till: products with prices and stock on the left, and a sale of three items on the right with the tax inside the price and a button to take payment.", "A sale at the till, with the stock left on every item."),
    second: shot("shop-stock", "D'Workbench stock list: each item with how many are left, how many sell in a week, how long it will last and its supplier, with a suggestion to reorder light bulbs.", "The stock list, with what to reorder, how many and why."),
    secondHeading: "Order the right amount, and see why",
    secondText: "D'Workbench uses how fast each item sells, what you have left and the supplier's delivery time. It suggests the order and shows the sum behind it.",
    parts: [
      { heading: "Sell", points: ["Scan a barcode or type a name", "One sale paid in more than one way", "Sell the same item by the piece or by the box"] },
      { heading: "Keep the shelves full", points: ["Stock comes down with every sale", "How long each item will last at the rate it sells", "Reorder from the supplier in one step"] },
      { heading: "Know your customers", points: ["Buy now, pay later, up to a limit you set", "What each customer owes, sale by sale", "Returns checked against the original sale"] },
    ],
    day: [
      { stage: "Open", risk: "See what's running low and what's on order." },
      { stage: "Sell", risk: "Scan, take payment, give the right change." },
      { stage: "Returns", risk: "Find the sale and take back part or all of it." },
      { stage: "Reorder", risk: "Order the quantity the sales figures call for." },
      { stage: "Close", risk: "See the day's takings by cash and card." },
    ],
    ask: "Tell us what you sell, roughly how many products you carry, how many tills you need, and what you use today.",
  },
  {
    slug: "salon",
    name: "Salons",
    forWho: "salons",
    live: false,
    h1: "Keep every chair booked and every client coming back",
    lede: "D'Workbench shows the whole day by stylist: who's in the chair, who's late and who needs something before their appointment, with each client's formula and history one click away.",
    fixes: [
      { problem: "A client is late and the front desk hasn't noticed.", fix: "Late arrivals come to the top of the screen with their phone number." },
      { problem: "The colour formula is in another stylist's notes.", fix: "Formulas, allergy tests and past visits stay on the client's record for the whole team." },
      { problem: "Clients leave without booking the next visit.", fix: "The next appointment is offered as they pay." },
    ],
    card: "Appointments by stylist, client history, payments and rebooking.",
    seoTitle: "D'Workbench for Salons: Calendar, Clients and Payments",
    description: "Launching next: D'Workbench for hair and beauty salons, with a calendar by stylist, client notes and colour formulas, allergy test reminders, payments, rebooking and marketing.",
    hero: shot("salon-calendar", "D'Workbench salon calendar: three stylists side by side, one client marked ten minutes late, a colour appointment flagged because an allergy test is missing, and a prompt at the top to ring the late client.", "The day by stylist, with a late client and a missing allergy test picked out."),
    second: shot("salon-client", "A salon client's record in D'Workbench: contact details, colour formula, allergy test date, upcoming visits and what they bought before.", "A client's record: colour formula, allergy test, visits and past purchases."),
    secondHeading: "Every stylist sees each client's history",
    secondText: "The colour formula, the allergy test and what they had last time are on one record.",
    parts: [
      { heading: "Fill the chairs", points: ["A calendar column for each stylist", "A waiting list for cancelled slots", "Late arrivals and no-shows flagged as they happen"] },
      { heading: "Remember every client", points: ["Colour formulas, preferences and past visits", "Allergy tests with their dates", "Everything they've bought before"] },
      { heading: "Bring them back", points: ["Rebook before they leave", "Offers to clients who haven't been in for a while", "Products and services on one bill"] },
    ],
    day: [
      { stage: "Book", risk: "By phone or in person, with the right stylist." },
      { stage: "Arrive", risk: "Marked in, with last visit's notes on screen." },
      { stage: "Service", risk: "Formula and extras added as you work." },
      { stage: "Pay", risk: "Services and products on one bill." },
      { stage: "Return", risk: "The next visit booked before they leave." },
    ],
    ask: "Tell us how many stylists or therapists you have, how clients book now, and what you use for payments.",
  },
  {
    slug: "restaurant",
    name: "Restaurants",
    forWho: "restaurants",
    live: false,
    h1: "See the whole restaurant on one screen",
    lede: "D'Workbench puts your own floor plan on screen. Every table shows its guests, its bill and what it's waiting for, and the kitchen sees each order as it's placed.",
    fixes: [
      { problem: "A table has waited ten minutes and nobody has taken the order.", fix: "Tables that need someone turn red, and the first thing to do is at the top of the screen." },
      { problem: "An allergy was mentioned at the table and missed in the kitchen.", fix: "The allergy is marked on the table and on the kitchen's order." },
      { problem: "Splitting the bill holds up the next booking.", fix: "Split it evenly or by amount, and take more than one kind of payment." },
    ],
    card: "Your own floor plan, table orders, kitchen screen and bills.",
    seoTitle: "D'Workbench for Restaurants: Tables, Kitchen and Bills",
    description: "Launching next: D'Workbench for restaurants, with your own floor plan, orders taken at the table, a kitchen screen with allergies marked, and split bills.",
    hero: shot("food-floor", "D'Workbench restaurant floor plan: eight tables around a bar, kitchen, entrance and exit, coloured by what each needs, with the open bill shown on every busy table.", "The floor plan, with the tables that need someone now in red."),
    second: shot("food-kitchen", "D'Workbench kitchen screen: one order for table five waiting fourteen minutes with a nut allergy marked, and a warning that sea bass is running low.", "The kitchen screen: how long an order has waited, with the allergy marked."),
    secondHeading: "The kitchen sees what the floor sees",
    secondText: "Each order shows how long it has waited and any allergy at the table. Dishes that are running out show before someone orders one.",
    parts: [
      { heading: "Run the floor", points: ["Draw your own layout: tables, seats, bar and kitchen", "Free, booked, busy and waiting tables by colour", "Bookings, walk-ins and takeaways together"] },
      { heading: "Connect the kitchen", points: ["Orders go straight to the kitchen screen", "Allergies marked on the order", "Dishes that are running out, before they're ordered"] },
      { heading: "Settle the bill", points: ["Split evenly or by amount", "Several ways to pay one bill", "The night's takings as they come in"] },
    ],
    day: [
      { stage: "Seat", risk: "Match the party to a table on the plan." },
      { stage: "Order", risk: "Taken at the table, with allergies noted." },
      { stage: "Cook", risk: "Shown in the kitchen with the time waiting." },
      { stage: "Serve", risk: "The floor sees when food is ready." },
      { stage: "Pay", risk: "Split it, settle it and free the table." },
    ],
    ask: "Tell us how many tables you have, whether you take bookings or takeaways, and what you use at the till today.",
  },
];

/** The official logo for dark backgrounds, made by the logo script in the design package. */
export const DW_LOGO = { src: "/brand/dworkbench-on-dark.svg", width: 575, height: 134, alt: "D'Workbench" };

export const dwPath = (route: DwRoute) => `/dworkbench/${route.slug}/`;
export const dwStatus = (route: DwRoute) => (route.live ? "Available now" : "Launching next");
