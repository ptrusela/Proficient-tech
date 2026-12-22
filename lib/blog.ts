export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  readTime: string;
  category: string;
  body: BlogBlock[];
}

export const posts: BlogPost[] = [
  {
    slug: "dual-pricing-for-contractors-how-it-works-when-it-makes-sense",
    title: "Dual Pricing for Contractors: How It Works and When It Makes Sense",
    excerpt:
      "Contractors run on thin margins and large tickets, which is exactly where a 3 percent card fee hurts most. Dual pricing lets the job pay for itself instead of the fee eating the profit. Here is how it works, the math on a real job, and when it is and is not the right fit.",
    date: "2026-12-22",
    readTime: "7 min read",
    category: "Payments",
    body: [
      {
        type: "p",
        text: "A contractor bids a $60,000 kitchen remodel at a 10 percent net margin. That is $6,000 of profit for months of coordination, labor, materials, and risk. The homeowner pays the final invoice by credit card. At a 3 percent effective rate, the card fee is $1,800. Nearly a third of the profit on the job just went to the card network, the issuing bank, and the processor.",
      },
      {
        type: "p",
        text: "Most contractors know this and absorb it anyway, because the alternative sounds like an argument with the customer. Dual pricing is the structure that removes the argument. It is also one of the few changes a contractor can make to margin without raising a single customer's total price.",
      },
      {
        type: "h3",
        text: "Why Contractors Feel Card Fees More Than Almost Anyone",
      },
      {
        type: "p",
        text: "Retail businesses take thousands of small transactions where the fee on each one is a few dollars. Contractors take a small number of very large ones. A single deposit, progress payment, or final invoice can run from several thousand dollars to tens of thousands. The fee scales with the ticket, and on a thin-margin job the fee is not a rounding error. It is a line item that competes directly with profit.",
      },
      {
        type: "p",
        text: "Three things make it worse for contractors specifically:",
      },
      {
        type: "list",
        items: [
          "Large, keyed, card-not-present payments. Invoices paid through a link or entered by phone typically price higher than swiped consumer transactions, and premium rewards cards carry some of the highest interchange in the system.",
          "Thin and unpredictable margins. Material costs move, change orders happen, and a job that was a 12 percent margin at bid can be 6 percent at closeout. Fixed percentage costs do not flex with that.",
          "Customers who have other ways to pay. Commercial clients, property managers, and many homeowners can pay by check or ACH just as easily. Absorbing a card fee on a payment that could have been free is a choice, not a requirement.",
        ],
      },
      {
        type: "h3",
        text: "How Dual Pricing Works",
      },
      {
        type: "p",
        text: "Under dual pricing, the business presents two prices for the same job: a card price and a cash price. The cash price applies when the customer pays by check, ACH, or cash. The card price applies when the customer pays by credit or debit card. The difference between the two is sized to cover the cost of accepting the card.",
      },
      {
        type: "p",
        text: "On the $60,000 remodel, the contractor's standard price is the card price. A customer who pays by ACH receives a cash discount that reflects the processing cost avoided. A customer who prefers to put it on a rewards card pays the standard price and keeps their points. In both cases the contractor nets the same amount after fees. The customer is the one choosing which path they want, and nobody is surprised at the end of the job.",
      },
      {
        type: "p",
        text: "The structure matters. Card network rules and federal law permit businesses to offer a discount for non-card payment, provided it is disclosed clearly before the customer commits. That is why dual pricing is built around a posted, disclosed price difference rather than a fee added at the register. The disclosure belongs on the estimate, the contract, and the invoice, and it should be impossible to miss.",
      },
      {
        type: "h3",
        text: "Dual Pricing vs. Surcharging",
      },
      {
        type: "p",
        text: "Surcharging is the related approach: the price stays the same, and a disclosed fee is added when the customer pays by card. Both recover the cost of acceptance. They are not interchangeable.",
      },
      {
        type: "list",
        items: [
          "Dual pricing is framed as a discount for paying without a card. It is often easier to present to customers because nobody is being charged extra, and it is not subject to the same caps and restrictions that apply to surcharges.",
          "Surcharging adds a line item when a card is used. It is capped by the card brands, restricted or prohibited on some card types, and limited by law in a number of states, so it needs more careful handling.",
          "Which one fits depends on the business, the state, and how customers expect to see pricing. Proficient configures either model rather than forcing every contractor into the same one.",
        ],
      },
      {
        type: "h3",
        text: "The Math on a Real Month",
      },
      {
        type: "p",
        text: "Take a contractor billing $150,000 a month, with $60,000 of that arriving by card at a 3 percent effective rate. The monthly card cost is $1,800, or $21,600 a year. That is the number to defeat.",
      },
      {
        type: "p",
        text: "Under dual pricing, two things happen. Customers who would have paid by card but can just as easily pay by ACH now have a reason to switch, and every dollar that moves to ACH costs nothing to process. Customers who stay on cards pay the card price, which covers the processing cost. If a third of the card volume moves to ACH, $20,000 a month stops incurring a fee, and the remaining card volume no longer reduces the contractor's net. Depending on how the program is structured, that can return somewhere between $1,000 and $1,800 a month to the business without changing the total any individual customer agreed to pay.",
      },
      {
        type: "p",
        text: "Over a year, that is $12,000 to $21,600 retained on the same revenue. For a contractor running at a 10 percent net margin, recovering that amount is equivalent to winning roughly $120,000 to $216,000 of additional revenue, without the sales effort, the added labor, or the new jobs to manage.",
      },
      {
        type: "h3",
        text: "When Dual Pricing Makes Sense for a Contractor",
      },
      {
        type: "list",
        items: [
          "Average ticket above roughly $1,000. The larger the payment, the larger the fee, and the more a customer notices a meaningful discount for paying by ACH.",
          "A meaningful share of customers who can pay by check or ACH. Commercial work, property management, repeat clients, and homeowners paying from savings are all strong candidates.",
          "Thin margins where the fee is a visible share of profit. If the card fee is eating 20 to 30 percent of net on large jobs, the case is easy to make.",
          "Progress billing and deposits. Staged payments multiply the number of large transactions, and each one is an opportunity to route the payment cheaply.",
          "Work sold through estimates rather than posted prices. A written estimate is the natural place to present both prices clearly before the customer signs.",
        ],
      },
      {
        type: "h3",
        text: "When It Is Not the Right Fit",
      },
      {
        type: "p",
        text: "Dual pricing is not universal, and honest advice includes the cases where it does not fit.",
      },
      {
        type: "list",
        items: [
          "Highly price-compared bids. If customers collect several quotes and compare the headline number, the card price is the one on the page. In heavily competitive bid situations, the pricing structure and disclosure need to be designed so the contractor is not losing jobs on the headline figure.",
          "Small-ticket service calls. On a $150 repair, the fee is small enough that the complexity may not be worth it. Dual pricing earns its place on larger tickets.",
          "Businesses that cannot disclose clearly. The model depends on the customer seeing both prices before they commit. A contractor who cannot put it on the estimate and the contract should not use it.",
          "Jurisdictions or card types with their own rules. State law and card brand rules vary, and the details are worth confirming for the specific business before launch.",
        ],
      },
      {
        type: "h3",
        text: "What a Contractor Needs to Get It Right",
      },
      {
        type: "p",
        text: "The pricing model is the easy part. Execution is where contractors either keep the savings or lose them to confusion.",
      },
      {
        type: "list",
        items: [
          "Disclosure on every document. The estimate, the contract, the invoice, and the payment page should all show the same two prices in the same language.",
          "A payment flow that makes ACH the easy path. If the invoice link defaults to a card form and buries the bank option, customers will pay by card and the program saves nothing.",
          "A processing relationship that supports it. A merchant account that treats large keyed transactions as high risk can undo the savings through higher rates or holds. The account and the pricing model have to be built together.",
          "Documentation that holds up in a dispute. Large-ticket contractor work is a common source of chargebacks, particularly when a customer is unhappy with a finished job. Signed contracts, change-order approvals, progress photos, and delivery of the disclosed terms are the evidence that defends a payment later.",
        ],
      },
      {
        type: "h3",
        text: "How Proficient Sets It Up",
      },
      {
        type: "p",
        text: "Proficient deploys dual pricing for contractors through RapidPayLink, the payment software that handles the checkout logic, the customer-facing disclosure, and the payment flow. Invoices carry both prices, the payment page presents ACH as the clear lower-cost option, and the compliance language is built in rather than left to the contractor to write.",
      },
      {
        type: "p",
        text: "The merchant account underneath is placed to match how contractors actually get paid: large tickets, deposits, progress billing, and keyed or link-based payments. That is the part software alone cannot fix, and it is why the pricing model and the processing relationship are set up together.",
      },
      {
        type: "p",
        text: "If your business processes $50,000 or more per month and you want to see what your statement looks like under a dual pricing model, <a href=\"https://proficient.tech/savings-audit\">submit your statement here</a> for a free audit, or reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a>. The audit is free, and the conversation starts with your numbers.",
      },
    ],
  },
  {
    slug: "tokenized-deposits-vs-stablecoins-regulators-drew-the-line",
    title: "Tokenized Deposits vs. Stablecoins: Why Regulators Just Drew a Line Between \"Moves Like Cash\" and \"Counts as Cash\"",
    excerpt:
      "Both tokenized deposits and stablecoins settle instantly and run on blockchain rails. But regulators just made clear they are not the same thing — and for merchants, platforms, and finance teams, the difference determines settlement finality, deposit insurance, accounting treatment, and what you can actually hold on a balance sheet.",
    date: "2026-12-01",
    readTime: "8 min read",
    category: "Payments",
    body: [
      {
        type: "p",
        text: "Until recently, the conversation about digital dollars tended to blur two very different things together. Tokenized deposits and stablecoins both move value on blockchain rails. Both settle fast. Both look like dollars on a screen. The pitch for each one often uses the same language: programmable money, real-time settlement, 24/7 availability.",
      },
      {
        type: "p",
        text: "Regulators have now drawn a line between them — and the line is not about the technology. It is about whether the instrument counts as a bank deposit. That distinction has significant downstream consequences for merchants accepting digital-dollar payments, platforms deciding what to hold in treasury, and finance teams figuring out how to account for what they receive.",
      },
      {
        type: "p",
        text: "The short version: a tokenized deposit moves like cash and counts as cash. A stablecoin moves like cash and does not.",
      },
      {
        type: "h3",
        text: "What a Tokenized Deposit Actually Is",
      },
      {
        type: "p",
        text: "A tokenized deposit is a bank deposit represented as a token on a blockchain or distributed ledger. The underlying instrument — the deposit — is still a liability of a regulated bank. It is still subject to FDIC insurance up to the applicable limit. It is still inside the Federal Reserve's payment settlement architecture. The bank has just moved the record of that deposit onto a programmable ledger so it can move faster, settle with finality, and interact with smart contracts.",
      },
      {
        type: "p",
        text: "JPMorgan's JPM Coin operates on this model, used for intraday institutional settlement between JPMorgan accounts. Citi Token Services moves commercial client deposits across borders using the same architecture — the client's money never leaves the banking system; the token is just a faster representation of a deposit that already exists. Wells Fargo's internal settlement network runs on comparable logic. These are not new types of money. They are deposits on better rails.",
      },
      {
        type: "p",
        text: "The key characteristic is that the issuer is a chartered, regulated bank. The deposit sits on that bank's balance sheet as a liability. If the bank fails, deposit insurance applies. If you hold a tokenized deposit from your bank, you hold the same legal claim on the same institution as you would hold with a conventional deposit — just represented in a form that can settle in seconds instead of days.",
      },
      {
        type: "h3",
        text: "What a Stablecoin Actually Is",
      },
      {
        type: "p",
        text: "A stablecoin is a token whose value is designed to track a reference asset — most commonly the US dollar. The major stablecoins in circulation today are USDC (Circle), USDT (Tether), and PayPal USD (PYUSD). Each claims 1:1 backing by dollars or dollar-equivalent reserves. Each moves instantly across blockchain rails. Each looks like a dollar when you receive it.",
      },
      {
        type: "p",
        text: "What none of them are — under the GENIUS Act framework finalized this year and the OCC's October 2026 stablecoin rules — is a bank deposit. The issuer is not necessarily a chartered bank. The reserves backing the token are not insured deposits. If the issuer fails, the holder's claim is against those reserves, not against a deposit insurance system. Redemption depends on the issuer's operational continuity, not on federal deposit protection.",
      },
      {
        type: "p",
        text: "The GENIUS Act created a specific category for these instruments: payment stablecoins. It defines them as instruments that are redeemable for a fixed amount of monetary value, issued by a permitted payment stablecoin issuer, and not structured as a bank deposit or share in a money market fund. That last clause is the entire regulatory thesis: a payment stablecoin is explicitly not a deposit, even if it holds dollar reserves and redeems at par.",
      },
      {
        type: "h3",
        text: "Where Regulators Drew the Line",
      },
      {
        type: "p",
        text: "The legal distinction comes down to three things: the nature of the issuer, the status of the backing, and what happens in an insolvency.",
      },
      {
        type: "list",
        items: [
          "Issuer: A tokenized deposit is issued by a chartered depository institution subject to federal or state bank regulation. A payment stablecoin can be issued by a bank, a nonbank licensed payment stablecoin issuer, or in some cases a foreign entity — each with different regulatory obligations and protections.",
          "Backing: Tokenized deposits are backed by the bank's balance sheet and subject to bank capital requirements. Payment stablecoin reserves are held separately — high-quality liquid assets, Treasuries, cash — but are not deposits and do not carry deposit insurance.",
          "Insolvency: A tokenized deposit is a claim against a FDIC-supervised institution. In failure, deposit insurance applies. A stablecoin is a claim against a reserve pool held by an issuer. In failure, the holder's position depends on the structure of the reserve, applicable insolvency law, and the issuer's jurisdiction.",
        ],
      },
      {
        type: "p",
        text: "The OCC's October rules reinforced this framework by clarifying which activities national banks can conduct with each instrument. Banks can issue tokenized deposits as an extension of their existing deposit-taking authority. Banks can also custody stablecoins and conduct stablecoin reserve activities — but issuing a stablecoin is treated as a distinct activity from accepting deposits, with different capital and reserve requirements.",
      },
      {
        type: "h3",
        text: "Settlement Finality Is Not the Same Thing",
      },
      {
        type: "p",
        text: "Both instruments settle fast. The difference is what \"settlement\" means legally in each case.",
      },
      {
        type: "p",
        text: "When a tokenized deposit moves between two banks, settlement occurs inside the banking system. The transfer is a debit to one bank's account and a credit to another's. It is final in the same sense that any interbank settlement is final — governed by the same legal framework that makes Fedwire transfers irrevocable. The blockchain is an efficiency layer on top of an existing settlement architecture.",
      },
      {
        type: "p",
        text: "When a stablecoin moves between wallets, the on-chain transfer is confirmed by the blockchain. But if the recipient wants to convert that stablecoin into dollars in a bank account, they need to redeem it with the issuer — which requires the issuer to process the redemption and initiate an ACH or wire. That is a separate step, with its own processing time, its own operational dependencies, and its own counterparty risk. The on-chain movement was fast. The settlement into the banking system was not.",
      },
      {
        type: "p",
        text: "For merchants accepting payment, this distinction matters. Receiving a tokenized deposit from a customer is functionally equivalent to receiving a bank transfer — the money is in the banking system, moving through the banking system, settling with banking-system finality. Receiving a stablecoin is receiving a claim on a reserve — fast to receive, but requiring a redemption step to access as conventional bank funds.",
      },
      {
        type: "h3",
        text: "What This Means for Merchants Accepting Digital Dollars",
      },
      {
        type: "p",
        text: "Most merchants today who accept stablecoins do so through a payment processor that handles conversion — the customer pays in USDC, the processor converts to dollars, the merchant receives dollars. The stablecoin risk is absorbed by the processor during the conversion window. This is the same model PayPal and Stripe use for crypto-to-dollar checkout flows.",
      },
      {
        type: "p",
        text: "The question that the new regulatory framework raises is: what does your processor actually hold between the customer's on-chain transfer and your bank settlement? If the processor is holding stablecoin reserves during that window, they are exposed to stablecoin operational risk. If they convert immediately to a tokenized deposit or a bank transfer, the exposure is minimal. Most processors do not publish this detail. It is worth asking.",
      },
      {
        type: "p",
        text: "For merchants who want to accept digital-dollar payments and hold the proceeds in a stablecoin rather than converting to bank funds — for yield, for programmability, or for use in a DeFi treasury strategy — the GENIUS Act creates new compliance requirements. Holding payment stablecoins as business treasury is not the same as holding cash. The accounting treatment, the risk disclosure obligations, and the regulatory capital treatment for platforms holding stablecoins on behalf of users are all being written into rule now.",
      },
      {
        type: "h3",
        text: "What This Means for Platforms",
      },
      {
        type: "p",
        text: "Payment platforms operating in the stablecoin space — accepting stablecoins from users, holding them in custodial accounts, and enabling transfers — are now operating under a framework that distinguishes between being a bank (deposit-taking) and being a payment stablecoin issuer or transmitter (not deposit-taking).",
      },
      {
        type: "p",
        text: "The practical implications are significant. A platform that holds user stablecoin balances must decide whether it is a money transmitter under state law, a payment stablecoin issuer under the GENIUS Act, or a custodian. Each answer requires a different license, different capital treatment, and different user disclosure. The fact that the instrument \"moves like cash\" does not determine which regulatory box it falls into. The nature of the issuer and the structure of the arrangement does.",
      },
      {
        type: "p",
        text: "Tokenized deposits sidestep most of this complexity — but only if the platform's banking partner is actually issuing tokenized deposits, which requires a chartered bank issuer and the infrastructure to support it. That is not off-the-shelf today. It is an institutional arrangement that most platforms are not in a position to build in the near term.",
      },
      {
        type: "h3",
        text: "The Near-Term Practical Picture",
      },
      {
        type: "p",
        text: "For most merchants and platforms, the near-term reality is that stablecoins — specifically USDC and USDT — remain the dominant digital-dollar instrument for payments. They are widely supported, liquid, and fast. The regulatory framework does not prohibit using them. It just clarifies what they are and what they are not.",
      },
      {
        type: "list",
        items: [
          "If you accept stablecoins and immediately convert to bank funds through your processor, your exposure to the stablecoin regulatory framework is minimal — you're using a payment rail, not holding a new class of asset",
          "If you hold stablecoin balances in a business treasury account, the accounting and risk-disclosure picture is now different than holding cash — your auditor will want to know which stablecoin, who issued it, and what the reserve structure is",
          "If you are building a platform that holds user stablecoin balances, the GENIUS Act has opinion on what license you need — and 'we just hold crypto' is not a sufficient answer",
          "Tokenized deposits are coming, but are not widely accessible for most businesses yet — this is a 2027-2028 infrastructure story, not a switch to flip today",
        ],
      },
      {
        type: "h3",
        text: "Why the Line Was Drawn Here",
      },
      {
        type: "p",
        text: "The regulatory logic behind treating stablecoins as a category separate from deposits is not primarily about protecting the stablecoin holder — it is about protecting the deposit system. If stablecoin holdings were treated as deposits, every stablecoin issuer would need FDIC insurance, Fed supervision, and capital requirements. The regulatory overhead would eliminate most current issuers.",
      },
      {
        type: "p",
        text: "Instead, the GENIUS Act created a parallel track: regulated payment stablecoins, issued by permitted entities, backed 1:1 by high-quality reserves, subject to audit and disclosure requirements — but explicitly not deposits. The tradeoff is clarity. Stablecoins are now a defined instrument with defined rules. The ambiguity that allowed the same instrument to be treated as currency in some contexts and a commodity in others is closing.",
      },
      {
        type: "p",
        text: "For merchants and platforms, the practical implication is that the payment infrastructure layer you use to move digital dollars matters more than it did a year ago. Whether your stack touches bank-issued tokenized deposits, GENIUS Act-compliant payment stablecoins, or legacy crypto payment flows has compliance, accounting, and counterparty-risk implications that are now defined in federal regulation rather than industry convention. If you want to understand how your current payment setup intersects with the new digital dollar framework, reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a> or <a href=\"https://proficient.tech/savings-audit\">submit your statement for a free review</a>.",
      },
    ],
  },
  {
    slug: "chatgpt-wallet-agentic-checkout-merchants-visa-adyen-mastercard",
    title: "ChatGPT Wallet and the Agentic Checkout: What Merchants Need Before AI Agents Start Buying",
    excerpt:
      "OpenAI's ChatGPT Wallet turns the world's most-used AI into a payment actor. Visa, Adyen, and Mastercard have all launched or announced AI-agent payment programs in the same window. The infrastructure is arriving before the volume does. Here is what merchants need to have in place before it doesn't.",
    date: "2026-11-20",
    readTime: "8 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "OpenAI's ChatGPT Wallet announcement changes the scale of the agentic payment conversation. It is one thing to say AI agents will eventually buy things. It is another to watch the company behind the most widely-used AI in the world add a payment credential store that lets ChatGPT act as a payment actor on behalf of hundreds of millions of users.",
      },
      {
        type: "p",
        text: "In the same window, Visa announced its Intelligent Commerce program for AI-agent payments, Adyen released its agent commerce payment infrastructure, and Mastercard continued building out Verifiable Intent — the specification that links a cardholder's authorization to an agent's purchase in a tamper-resistant record. The infrastructure layer is not waiting for the volume to justify it. The volume is coming to meet infrastructure that is already being built.",
      },
      {
        type: "p",
        text: "What most merchants have not done is prepare their payment layer for it. That gap closes either by design or by incident. This post is about closing it by design.",
      },
      {
        type: "h3",
        text: "What ChatGPT Wallet Actually Is",
      },
      {
        type: "p",
        text: "ChatGPT Wallet is OpenAI's credential store for AI-initiated payments. A user connects a payment method — card, bank account, or other instrument — and grants ChatGPT permission to use it on their behalf, within parameters the user sets. When a ChatGPT agent is instructed to complete a purchase, book a service, or pay a vendor, it draws on those stored credentials to execute the transaction without returning to the user for card details.",
      },
      {
        type: "p",
        text: "This is the same architecture as a saved wallet in any e-commerce checkout — the difference is that the entity initiating the charge is an AI agent completing a task, not a human clicking a button. The user's permission is established in advance, the agent acts within those permissions, and the merchant receives a transaction from an entity that holds a valid, authorized payment credential.",
      },
      {
        type: "p",
        text: "The significance is not technical — wallets and tokenized credentials are not new. The significance is distribution. ChatGPT has more than 500 million weekly active users as of late 2026. When a meaningful fraction of those users connect a payment method and begin delegating purchases, the volume of AI-agent transactions hitting merchant checkout flows will not ramp slowly. It will arrive in a step function, the way GPT-4 changed enterprise AI adoption overnight.",
      },
      {
        type: "h3",
        text: "Visa Intelligent Commerce: Spending Permissions for Agents",
      },
      {
        type: "p",
        text: "Visa's Intelligent Commerce program is the network-level infrastructure for AI-agent payments. It allows cardholders to issue a credential to a specific AI agent — a token with defined spending permissions — rather than granting an AI platform access to their full card number and balance.",
      },
      {
        type: "p",
        text: "The permissions a cardholder can set are specific: merchant category restrictions (this agent can only buy software and professional services), per-transaction spending limits, aggregate monthly caps, time-bounded authorization (active only during business hours), and geographic restrictions. The agent operates within those parameters. Any transaction that falls outside them is declined at the network level before it reaches the merchant.",
      },
      {
        type: "p",
        text: "For merchants, Visa Intelligent Commerce transactions look like tokenized card payments. The agent presents a network token and cryptogram; the merchant's payment infrastructure processes it the same way it would process any tokenized transaction. The difference is what the token represents — a scoped, agent-issued credential rather than a direct card token — and what that means for the evidence record if the transaction is later disputed.",
      },
      {
        type: "p",
        text: "A cardholder who disputes a Visa Intelligent Commerce transaction cannot simply claim they did not authorize it. The authorization is embedded in the credential they issued to the agent. The dispute logic shifts: the question is not whether the card was used without permission, but whether the agent acted within the scope of the permissions the cardholder granted. That is a materially different dispute to defend — and to win.",
      },
      {
        type: "h3",
        text: "Adyen Agent Commerce: Infrastructure for the Processor Layer",
      },
      {
        type: "p",
        text: "Adyen's agent commerce program is payment infrastructure for the processors and platforms sitting between AI agents and merchants. Where Visa Intelligent Commerce operates at the network credential level, Adyen's program operates at the acquiring and processing layer — giving merchants and platforms the tools to accept, route, and reconcile agent-initiated payments at scale.",
      },
      {
        type: "p",
        text: "The key capability Adyen has built for agentic commerce is off-session payment processing with full audit trail retention. An off-session payment is a charge initiated when the customer — or in this case, the agent acting for the customer — is not actively present at checkout. Subscription billing runs on off-session payments. So does recurring billing, usage-based billing, and now agentic purchasing.",
      },
      {
        type: "p",
        text: "What Adyen adds for the agent context is structured metadata capture: at the time of an agent-initiated transaction, the payment record stores the agent's identity, the authorization reference, the instruction the user gave, and the merchant interaction that triggered the charge. This is the data that matters when a dispute arrives — not three weeks after the fact, but captured in the moment, attached to the order record, retrievable in the format dispute resolution requires.",
      },
      {
        type: "p",
        text: "The infrastructure implication for merchants is straightforward: if your payment processor supports Adyen's agent commerce stack, the metadata capture is handled for you. If it does not, you are building that audit trail manually — or not at all — and your dispute position on agent-initiated chargebacks will reflect that gap.",
      },
      {
        type: "h3",
        text: "Mastercard Verifiable Intent: Closing the Authorization Gap",
      },
      {
        type: "p",
        text: "Mastercard's Verifiable Intent specification — developed with Google and covered here last month — addresses the question that tokens alone cannot answer: not whether the credential was legitimate, but what the buyer actually authorized. A network token proves the payment instrument is valid and the agent has access to it. Verifiable Intent proves the cardholder gave the agent a specific instruction that led to this specific purchase.",
      },
      {
        type: "p",
        text: "The practical value of Verifiable Intent for merchants is in dispute resolution. When a cardholder disputes an agent-initiated transaction, the standard fraud defense — this transaction matches the card, billing address, and device of the cardholder — is insufficient. The cardholder already knows it matches. Their claim is that the agent exceeded its authority or they did not intend this specific purchase. Verifiable Intent provides the merchant with a tamper-resistant record linking the cardholder's original instruction to the agent's actions to the transaction outcome. That record is what the dispute turns on.",
      },
      {
        type: "p",
        text: "Merchants who do not have a Verifiable Intent record for an agent-initiated transaction are in the same position as a card-not-present merchant with no order documentation — defending a dispute against a cardholder who may technically be correct that this was not what they intended, with nothing but the transaction itself as evidence.",
      },
      {
        type: "h3",
        text: "What the Three Programs Have in Common",
      },
      {
        type: "p",
        text: "Visa Intelligent Commerce, Adyen agent commerce, and Mastercard Verifiable Intent are solving the same problem from three different positions in the payment stack: how do you process a payment where no human is present at the moment of authorization, and preserve the evidence chain that makes the transaction defensible?",
      },
      {
        type: "list",
        items: [
          "Visa Intelligent Commerce answers at the network credential level — the token carries the scoped permission, so the authorization record is embedded in the payment instrument itself",
          "Adyen agent commerce answers at the processor level — the payment infrastructure captures the agent identity, instruction reference, and authorization metadata at transaction time",
          "Mastercard Verifiable Intent answers at the evidence level — the tamper-resistant record links cardholder intent to agent action to transaction outcome in a way that survives dispute review",
        ],
      },
      {
        type: "p",
        text: "ChatGPT Wallet is what brings the volume. These three programs are what make that volume processable without creating a chargeback crisis on the other side of it.",
      },
      {
        type: "h3",
        text: "What Merchants Need Before the Volume Arrives",
      },
      {
        type: "p",
        text: "The window between infrastructure availability and volume arrival is where preparation happens. Here is what that preparation looks like:",
      },
      {
        type: "list",
        items: [
          "Confirm network token support with your processor. Agent-initiated payments from ChatGPT Wallet, Visa Intelligent Commerce, and similar programs will arrive as network tokens with cryptograms. If your gateway cannot accept and validate a network token and cryptogram, those transactions either fail or fall back to less secure processing paths that increase your dispute exposure.",
          "Ask your processor about Adyen agent commerce compatibility or equivalent metadata capture. If your processor is running on Adyen's acquiring stack, ask specifically whether agent commerce metadata capture is enabled on your account. If your processor is not on Adyen, ask what structured audit trail it retains for off-session and agent-initiated transactions.",
          "Decide where Verifiable Intent records live. When ChatGPT or another agent platform provides a Verifiable Intent reference, your order management system needs to store it attached to the order record — not in a separate log that is hard to retrieve at dispute time. This is a data architecture decision, not a payment infrastructure decision.",
          "Set your own agent authorization thresholds. Both Visa Intelligent Commerce and Mastercard's framework allow merchants to configure when an agent purchase requires additional human confirmation. Set those thresholds based on your own risk tolerance and product category — do not inherit the defaults from a platform you have no visibility into.",
          "Review your dispute response process for agent-initiated transactions. The evidence a dispute reviewer needs for an agent-initiated chargeback is different from a standard CNP dispute. Update your response templates and evidence collection workflow before the first agent-initiated dispute arrives, not after.",
        ],
      },
      {
        type: "h3",
        text: "The Platform Question",
      },
      {
        type: "p",
        text: "Merchants selling through Shopify will get much of this by default through Shop Pay's integration with Mastercard Agent Pay and its Visa token infrastructure — the same way they get fraud tools and dispute support today, through a platform that handles the infrastructure so they do not have to.",
      },
      {
        type: "p",
        text: "The tradeoff is the same one it has always been: the platform owns the relationship between the agent, the buyer, and the transaction record. When an agent-initiated chargeback arrives, Shopify's dispute infrastructure is handling it on your behalf, with their evidence, against their policies. You are a beneficiary of that system, not an owner of it.",
      },
      {
        type: "p",
        text: "Merchants on open stacks — Medusa, custom commerce backends, direct API integrations — carry the responsibility and get the ownership. The token reference, the agent identity, the authorization record, and the settlement result are yours to store and yours to defend. That is a heavier infrastructure requirement. It is also the reason your dispute position can be better-informed than the platform's one-size policy, and your fraud thresholds can be calibrated to your specific category and customer mix rather than the median Shopify merchant.",
      },
      {
        type: "p",
        text: "AI agent payment volume will not arrive with advance notice. It will show up in your transaction log as off-session charges from unfamiliar credential types, and your payment infrastructure will either handle it cleanly or produce a dispute backlog that takes months to unwind. The time to make that choice is now. If you want to understand what your current payment setup supports and what it does not, reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a> or <a href=\"https://proficient.tech/savings-audit\">submit your statement for a free audit</a>.",
      },
    ],
  },
  {
    slug: "mastercard-virtual-cards-bridge-ai-agents-merchants-shopify",
    title: "Mastercard Says Virtual Cards Are Only a Bridge for AI Agents. What Happens to Merchants Outside Shopify?",
    excerpt:
      "On its Q3 earnings call, Mastercard's CEO called virtual card numbers a bridge to fully tokenized agentic payments — and named Shopify as the first large deployment. If you sell on Shopify, much of this is being decided for you. If you run an open stack, you have to answer it yourself.",
    date: "2026-11-09",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Mastercard has picked a side in how AI agents should pay. On its Q3 earnings call on October 29, CEO Michael Miebach said virtual card numbers should be \"only a bridge.\" The destination, in his words, is \"fully tokenized all the way through agentic pay or an equivalent.\"",
      },
      {
        type: "p",
        text: "On the same call he named a large early deployment of that model: Shopify, through Shop Pay.",
      },
      {
        type: "p",
        text: "If you sell on Shopify, much of this is being decided for you. If you run an open commerce stack like Medusa, you have to answer it yourself. I think that is an advantage, as long as you start before agent volume shows up.",
      },
      {
        type: "h3",
        text: "What Mastercard Actually Said",
      },
      {
        type: "p",
        text: "This is not a ban. Miebach called a virtual card \"a processor decision that is a bridge to get ready for a fully tokenized transaction.\" He also said Mastercard is working with processors to keep it that way. What he rejected is the one-time card as a permanent layer \"fronting a transaction,\" which he said \"fundamentally breaks a transaction.\"",
      },
      {
        type: "p",
        text: "The difference matters because of what each model tells the network. Tokens let an authorized agent pay from the user's own card, while a single-use virtual card sits in between. Card companies are wary of the second model because a purchase is harder to tie to a specific person — and that linkage is what preserves fraud protections, rewards, and dispute evidence.",
      },
      {
        type: "p",
        text: "The two models compared:",
      },
      {
        type: "list",
        items: [
          "One-time virtual card — the agent pays with a separate single-use card; the link to the cardholder is harder to establish; Mastercard's position: a bridge only",
          "Network token — the agent pays with a token standing in for the user's own card; the cardholder link is preserved; the user keeps their rewards and fraud protections; Mastercard's position: the way to go",
        ],
      },
      {
        type: "p",
        text: "Tokens answer one question: is this credential legitimate? Mastercard's Verifiable Intent goes after the next one: what did the buyer actually authorize? It is an open specification, developed with Google, that links the cardholder, their instructions, and the agent's interaction with the merchant in one tamper-resistant record.",
      },
      {
        type: "h3",
        text: "Shop Pay Went First, and That Was Predictable",
      },
      {
        type: "p",
        text: "Miebach said Shopify, \"through Shop Pay, is using Agent Pay and our network tokens.\" Shopify has reportedly added token technology from Visa and American Express as well. The agent never sees the real card number, and the buyer keeps their rewards and fraud protections.",
      },
      {
        type: "p",
        text: "Shopify could move early because it controls the pieces that matter: the checkout, the saved credentials, and a large base of buyers. One integration covers a very long tail of stores.",
      },
      {
        type: "p",
        text: "That convenience has a price, and it isn't only the fee line. The platform sits between the merchant and the record of how an agent came to buy. When agents become a real channel, that record will decide who wins disputes and whose fraud models get better.",
      },
      {
        type: "h3",
        text: "What This Means on an Open Stack",
      },
      {
        type: "p",
        text: "Open-platform merchants aren't locked out, but the work moves to them. For app-authorized wallet access, a Shopify merchant gets a session that runs on Shopify. A non-Shopify merchant can receive an encrypted card number or a network token with a cryptogram, then process the payment itself — which requires PCI compliance.",
      },
      {
        type: "p",
        text: "Medusa shows the building blocks arriving. Version 2.22.3, released November 4, added off-session payments to its Adyen provider, days after Adyen became an official provider. Medusa built this for recurring and subscription flows, and it isn't agentic tokenization. But charging when the customer isn't at checkout is the same situation an agent creates.",
      },
      {
        type: "p",
        text: "Here is where an open stack can do better than a closed one. You can decide that the token reference, the agent's identity, the buyer's authorization, and the settlement result all live on one order record that you own. I build on a simple belief: verified state should control the movement of money. Agentic checkout is that idea under the hardest conditions, with nobody present when the money moves.",
      },
      {
        type: "h3",
        text: "What to Do Before the Volume Arrives",
      },
      {
        type: "p",
        text: "There is time, but not much. Miebach said the numbers \"are not yet significant in the grand scheme,\" while growing quickly week to week, and he expects that to build through the holidays. Five things are worth doing now:",
      },
      {
        type: "list",
        items: [
          "Ask your processor which model it uses. If agent transactions run on virtual cards, ask what the plan is when the bridge ends.",
          "Check your payment layer for token support. Confirm it can accept a network token and cryptogram, and know your PCI position if you process them yourself.",
          "Keep the authorization evidence with the order. Verifiable Intent is built to share only what a fraud check or dispute needs, so plan where that record will live.",
          "Decide when an agent purchase needs a human. Mastercard says merchants can use verification data to require extra confirmation. Set those thresholds yourself instead of inheriting someone else's.",
          "Don't rebuild checkout around agents. Mastercard's own CFO said, \"I don't think agentic is going to be the only mode of commerce.\" Treat agents as one more channel on the same payment record.",
        ],
      },
      {
        type: "p",
        text: "The networks are deciding how agents prove who they are. Merchants still get to decide who holds the proof. That is the part I would not hand over.",
      },
    ],
  },
  {
    slug: "stablecoin-settlement-boring-mastercard-hsbc-fsb-g20",
    title: "Stablecoin Settlement Is Getting Boring. That's the Point.",
    excerpt:
      "Mastercard is using stablecoins to settle transactions between its bank issuers. HSBC is settling wholesale interbank payments on tokenized rails. The Financial Stability Board issued a formal warning to the G20 about systemic stablecoin risk. None of these made the front page. That's how you know it's working.",
    date: "2026-11-03",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "There is a reliable signal for when a financial technology has crossed from experiment to infrastructure: the press releases stop being exciting. The stories shift from \"company X is piloting blockchain payments\" to \"Mastercard expands stablecoin settlement to additional issuer partners\" — a sentence that would have been remarkable three years ago and now lands somewhere between a rate card update and a routing table change.",
      },
      {
        type: "p",
        text: "That normalization is happening right now. Mastercard is settling transactions between its bank issuers using stablecoins. HSBC is using tokenized deposits and stablecoin-adjacent rails for wholesale interbank settlement. The Financial Stability Board — the body that advises the G20 on risks to the global financial system — has issued a formal warning about systemic stablecoin risk. You do not issue a systemic risk warning about something that is still a laboratory project.",
      },
      {
        type: "p",
        text: "The consumer checkout moment never arrived. The back-office moment has been building quietly for two years. It is now boring enough that the regulators are worried about what happens when it breaks.",
      },
      {
        type: "h3",
        text: "Mastercard: Settlement as a Network Function",
      },
      {
        type: "p",
        text: "Mastercard's expansion of stablecoin settlement into its issuer network is significant because of what Mastercard is, not just what it is doing. Mastercard is not a fintech running a pilot. It is one of two global card networks that carry the majority of consumer payment volume on the planet. When Mastercard embeds stablecoin settlement into the way its bank issuers settle obligations to each other and to Mastercard itself, that is a structural change to how trillions of dollars in annual payment volume moves.",
      },
      {
        type: "p",
        text: "The mechanism is interbank settlement — the end-of-day process by which card-issuing banks net their obligations to the network and to each other. Traditional settlement runs through correspondent banking relationships and central bank payment systems, with settlement finality typically occurring on a T+1 or same-day basis depending on the jurisdiction. Stablecoin settlement compresses that to near-instantaneous, 24/7, with on-chain finality replacing the batch clearing cycle.",
      },
      {
        type: "p",
        text: "For merchants, the downstream effect is faster settlement availability and reduced settlement risk in the chain between a transaction and the merchant's bank account. The mechanism is invisible to the merchant. The outcome — settlement that does not stop at 5pm on a Friday — is not.",
      },
      {
        type: "p",
        text: "Mastercard's Multi-Token Network (MTN) is the infrastructure layer enabling this: a regulated, permissioned token network that allows Mastercard's banking partners to transact using tokenized assets, including stablecoins compliant with jurisdictional requirements, without exposing the network to unregulated or non-compliant assets. The MTN is, structurally, how a card network rebuilds its settlement layer on programmable rails without losing the regulatory controls that make it usable by regulated banks.",
      },
      {
        type: "h3",
        text: "HSBC: Wholesale Settlement Moves On-Chain",
      },
      {
        type: "p",
        text: "HSBC's activity in stablecoin and tokenized-deposit settlement is happening at the wholesale level — the large-value interbank transactions that do not involve consumers at all, but that underpin the liquidity of the entire correspondent banking system.",
      },
      {
        type: "p",
        text: "Through its Orion tokenization platform and participation in multi-bank infrastructure initiatives including Project Agora — the BIS-coordinated effort to build unified ledger infrastructure for wholesale cross-border payments — HSBC has been moving a portion of its interbank settlement activity onto tokenized rails. The settlement assets are tokenized deposits: bank liabilities denominated in national currency, represented on-chain, settling with the finality and programmability that tokenization enables.",
      },
      {
        type: "p",
        text: "The distinction between tokenized deposits and stablecoins is regulatory rather than functional. A tokenized deposit is a claim on a regulated bank, backed by the bank's balance sheet and covered by deposit insurance frameworks where applicable. A stablecoin is a claim on a non-bank issuer, backed by reserve assets. Both move on the same kind of infrastructure. Both settle in seconds. The regulatory treatment differs; the settlement mechanics do not. HSBC's move into tokenized deposit settlement is the bank-issued version of what Circle and PayPal are doing with USDC and PYUSD — and it is proceeding on the same timeline.",
      },
      {
        type: "h3",
        text: "The FSB's Warning to the G20",
      },
      {
        type: "p",
        text: "The Financial Stability Board does not issue warnings to the G20 about things that are speculative. Its mandate is systemic risk — the kind of interconnected failure that cascades across the financial system in ways that no single regulator can contain. When the FSB warns the G20 about stablecoins, it is because stablecoins have become large enough and embedded enough in payment infrastructure that a failure in the stablecoin ecosystem would transmit stress to the broader financial system.",
      },
      {
        type: "p",
        text: "The FSB's specific concerns, as articulated in its G20 reporting, center on three areas. First, dollar-stablecoin concentration: the global stablecoin market is overwhelmingly denominated in US dollars, creating a channel through which dollar liquidity dynamics — interest rate changes, Treasury market stress, US banking system events — propagate instantaneously into payment systems worldwide, including in emerging market economies with limited ability to buffer those shocks.",
      },
      {
        type: "p",
        text: "Second, reserve asset risk: the reserve assets backing the largest stablecoins are concentrated in short-term US government securities. A large-scale stablecoin redemption event — a run — would require rapid liquidation of those reserves, potentially amplifying stress in the Treasury market at exactly the moment when that market is already under pressure. The FSB's concern is not that stablecoins are fraudulent; it is that compliant, properly-reserved stablecoins are now large enough that their normal redemption mechanics could destabilize the markets they hold reserves in.",
      },
      {
        type: "p",
        text: "Third, regulatory fragmentation: stablecoins operating under the GENIUS Act in the United States, MiCA in Europe, and a patchwork of national frameworks elsewhere create arbitrage opportunities and supervision gaps that no single regulator can close. The FSB is pushing for coordinated global standards — a framework where a stablecoin issuer registered in one jurisdiction does not escape the prudential requirements of the jurisdictions where it operates.",
      },
      {
        type: "p",
        text: "The FSB warning is, paradoxically, validation. Financial stability bodies do not worry about edge cases. They worry about things that matter to the system. Stablecoins are now a thing that matters to the system.",
      },
      {
        type: "h3",
        text: "What Getting Boring Actually Means",
      },
      {
        type: "p",
        text: "Infrastructure gets boring at a specific moment in its lifecycle: when it stops being a project and starts being a dependency. Nobody writes press releases about the ACH network. Nobody holds conferences about SWIFT's settlement mechanics. These things are boring because they work, and because enough of the financial system depends on them that the only interesting news they generate is when something goes wrong.",
      },
      {
        type: "p",
        text: "Stablecoin settlement is approaching that threshold. Mastercard is using it because it is better than what it replaces. HSBC is using it because the economics of wholesale settlement on tokenized rails are more favorable than correspondent banking for the transaction types they are running through it. The FSB is warning about it because it is now large enough to matter to financial stability. None of these things would be true of a technology that was still experimental.",
      },
      {
        type: "p",
        text: "The consumer narrative — crypto at checkout, digital wallets replacing bank accounts, stablecoins for retail payments — turned out to be the interesting story that did not happen. The institutional narrative — settlement, prefunding, wholesale liquidity, interbank netting — turned out to be the boring story that did.",
      },
      {
        type: "h3",
        text: "What This Means Going Forward",
      },
      {
        type: "p",
        text: "For merchants and platforms, the near-term implication is that the settlement infrastructure improvements being built at the Mastercard and HSBC layer will eventually surface as product features: faster settlement availability, lower cross-border costs, more flexible payout timing. The mechanism will be invisible. The outcome will be a line on the fee schedule that is lower than it used to be, and a settlement window that does not close on weekends.",
      },
      {
        type: "p",
        text: "The FSB's regulatory coordination push matters for platforms building stablecoin-native products. A coherent global standard — even a conservative one — is better for product roadmaps than the current patchwork. Knowing that a stablecoin product compliant with the GENIUS Act will also be acceptable in the EU and in Singapore is worth more than the specific requirements any one jurisdiction imposes. That coherence is what the FSB is pushing toward, and the G20's engagement with the framework suggests it is closer than the absence of press coverage implies.",
      },
      {
        type: "p",
        text: "The series of moves from Visa Direct, Marqeta, StraitsX, Mastercard, and HSBC are not isolated announcements. They are the same transition described from different institutional vantage points: the payment networks, the card issuers, the correspondent banks, and the card schemes are all rebuilding their settlement layers on programmable rails at the same time, on compatible infrastructure, under converging regulatory frameworks. The exciting phase of that transition is over. The durable phase has started.",
      },
      {
        type: "p",
        text: "If you want to understand how your payment infrastructure connects to what is being built at the network level — what settlement improvements are already available, what the timeline looks like for your volume and category, and how the GENIUS Act framework affects the stablecoin-adjacent products your processor or platform may be running — reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a>.",
      },
    ],
  },
  {
    slug: "genius-act-stablecoin-rules-final-january-2027",
    title: "GENIUS Act Stablecoin Rules Are Final: What Merchants and Platforms Need Before January 18",
    excerpt:
      "The OCC finalized its stablecoin rule on October 21, operationalizing the GENIUS Act's federal framework for payment stablecoins. The compliance deadline is January 18. If your business issues, holds, or facilitates stablecoin transactions — or runs on infrastructure that does — here is what changes and what you need to have in place.",
    date: "2026-10-26",
    readTime: "9 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "The OCC published its final stablecoin rule on October 21, giving effect to the GENIUS Act's federal framework for payment stablecoins. The rule establishes who can issue a payment stablecoin in the United States, what reserve and disclosure requirements apply, and what obligations fall on the platforms and businesses that use those stablecoins in payment infrastructure. The compliance deadline is January 18.",
      },
      {
        type: "p",
        text: "Most coverage of this rule is aimed at stablecoin issuers — Circle, PayPal, the banks applying for issuer status. That is the right primary audience. But the OCC's framework also creates obligations and decisions for merchants, payment platforms, and SaaS businesses that interact with stablecoins further down the stack: through settlement infrastructure, through embedded payment products, or through third-party processors who use stablecoins as a settlement rail. Understanding where your business sits relative to the rule is the first step toward knowing what needs to change before January 18.",
      },
      {
        type: "h3",
        text: "What the GENIUS Act Established",
      },
      {
        type: "p",
        text: "The Guiding and Establishing National Innovation for US Stablecoins Act created a dual-track federal and state regulatory path for payment stablecoin issuers. At the federal level, the OCC supervises national bank-chartered issuers and federally chartered nonbank issuers. At the state level, state-chartered issuers can operate under a regime that must meet or exceed the federal floor.",
      },
      {
        type: "p",
        text: "The GENIUS Act's scope is specific: it covers payment stablecoins — digital assets denominated in dollars (or other national currencies), redeemable at par on demand, backed 1:1 by qualifying reserve assets. It explicitly excludes algorithmic stablecoins whose value is maintained by software-managed supply mechanics rather than direct asset backing. It also excludes central bank digital currencies and general-purpose digital assets that are not designed for payment use.",
      },
      {
        type: "p",
        text: "The October 21 OCC rule operationalizes that framework with the specific reserve composition requirements, audit timelines, redemption standards, and AML/KYC obligations that issuers and affiliated platforms must now meet.",
      },
      {
        type: "h3",
        text: "What the Final Rule Requires of Issuers",
      },
      {
        type: "p",
        text: "For permitted payment stablecoin issuers — the entities directly regulated — the OCC's final rule requires:",
      },
      {
        type: "list",
        items: [
          "1:1 reserve backing at all times in qualifying assets: US coins and currency, demand deposits at FDIC-insured institutions, Treasury bills with 93 days or less to maturity, overnight reverse repurchase agreements collateralized by Treasuries, and shares in qualifying government money market funds",
          "Monthly reserve attestation published publicly, with an annual independent audit of reserve composition",
          "Redemption at par within one business day for retail holders, with no redemption gate or suspension permitted during normal operating conditions",
          "Segregation of reserve assets from the issuer's general corporate assets, with clear priority of holder claims in an insolvency",
          "Full BSA/AML program including transaction monitoring, suspicious activity reporting, and OFAC screening on all issuances and redemptions",
          "Registration as a permitted payment stablecoin issuer before conducting any issuance activity — the rule establishes the application process and grandfathering window for existing issuers",
        ],
      },
      {
        type: "p",
        text: "USDC (Circle), PYUSD (PayPal), and several bank-issued stablecoins already in market have stated they meet or are in the process of meeting these requirements. Issuers that cannot demonstrate compliance by January 18 must cease issuance.",
      },
      {
        type: "h3",
        text: "What Changes for Platforms That Facilitate Stablecoin Transactions",
      },
      {
        type: "p",
        text: "The OCC rule includes provisions for what it defines as stablecoin service providers — platforms and businesses that do not issue stablecoins themselves but provide custody, wallet, exchange, settlement, or transfer services for payment stablecoins on behalf of others. If your platform enables users to hold, send, receive, or spend a payment stablecoin — including as part of an embedded payment product or a checkout flow — you fall within scope.",
      },
      {
        type: "p",
        text: "The key obligations for stablecoin service providers under the final rule:",
      },
      {
        type: "list",
        items: [
          "You may only facilitate transactions in stablecoins issued by permitted payment stablecoin issuers — facilitating transactions in a non-permitted stablecoin after January 18 creates regulatory exposure",
          "You must implement AML/KYC obligations commensurate with the transaction volume and type — the rule specifies minimum program elements for platforms above defined volume thresholds",
          "Customer disclosures must clearly state which stablecoin is being used, who issued it, and that the stablecoin is not FDIC-insured (the GENIUS Act explicitly prohibits implying federal deposit insurance coverage)",
          "If you hold stablecoin balances on behalf of users, those balances must be segregated from your operational funds and held in a way that protects user claims in an insolvency",
          "You must maintain records sufficient to reconstruct transactions and demonstrate compliance upon OCC examination",
        ],
      },
      {
        type: "p",
        text: "Platforms that use stablecoins in their settlement or prefunding infrastructure — including the Visa Direct, Marqeta, and StraitsX arrangements discussed previously — need to verify that their stablecoin counterparty has achieved or applied for permitted issuer status before January 18. Using a non-permitted stablecoin in settlement infrastructure after the deadline is not grandfathered.",
      },
      {
        type: "h3",
        text: "What Changes for Merchants",
      },
      {
        type: "p",
        text: "Merchants who accept stablecoins directly — at checkout, through a payment link, or through a payment processor that converts stablecoin to fiat at settlement — face the narrowest set of new obligations, but they are not zero.",
      },
      {
        type: "p",
        text: "The primary merchant obligation under the OCC rule is disclosure: if you accept payment in a specific stablecoin, your checkout flow and terms must identify the stablecoin issuer and must not imply that the stablecoin is bank-guaranteed or FDIC-insured. This is a documentation change for most merchants, not an operational one.",
      },
      {
        type: "p",
        text: "The more significant merchant obligation is counterparty selection. Merchants currently accepting USDC, PYUSD, or another named stablecoin need to confirm their payment processor is routing those transactions through a permitted issuer's infrastructure. If your processor accepts stablecoins and converts them to fiat — a flow used by some high-risk merchants and international sellers — the processor's stablecoin handling must comply with the service provider requirements under the rule. Ask your processor directly whether they have reviewed the January 18 obligations.",
      },
      {
        type: "p",
        text: "Merchants who do not accept stablecoins and whose payment processor does not use stablecoins in its settlement infrastructure have no direct obligations under this rule.",
      },
      {
        type: "h3",
        text: "The Branded Stablecoin Question",
      },
      {
        type: "p",
        text: "The GENIUS Act and OCC rule have significant implications for any platform considering issuing its own branded stablecoin — a store-of-value token pegged to the dollar, used within a marketplace or ecosystem for in-platform payments, rewards, or settlement.",
      },
      {
        type: "p",
        text: "Under the final rule, issuing a branded stablecoin requires either a national bank charter, a federal nonbank permitted issuer charter through the OCC, or qualification under a state regime that meets the federal floor. There is no unregulated path for a platform stablecoin that is redeemable at par in dollars if that platform has any US users.",
      },
      {
        type: "p",
        text: "Platforms that have been exploring branded stablecoins as a payments or loyalty mechanism need to make a decision before January 18: apply for permitted issuer status, restructure the product so it does not qualify as a payment stablecoin under the rule's definition, or discontinue it. Operating a non-compliant branded stablecoin after January 18 is not a gray area under the final rule.",
      },
      {
        type: "h3",
        text: "The January 18 Checklist",
      },
      {
        type: "p",
        text: "For merchants and platforms assessing their obligations before the deadline:",
      },
      {
        type: "list",
        items: [
          "Determine whether your business issues, holds on behalf of users, or facilitates transactions in any asset that qualifies as a payment stablecoin under the rule — 1:1 dollar-pegged, redeemable on demand, not algorithmic",
          "If you accept stablecoins at checkout or in payment flows, confirm your processor's stablecoin counterparties have applied for or received permitted issuer status — USDC (Circle) and PYUSD (PayPal) have indicated they are pursuing compliance; verify the current status of any other stablecoin you use",
          "Review your checkout and terms disclosures for any language that could be read as implying FDIC insurance or bank guarantee on stablecoin balances — update before January 18",
          "If your platform holds stablecoin balances on behalf of users, assess whether your current custody and segregation setup meets the service provider requirements under the rule",
          "If you are building a branded stablecoin or stable-value in-platform currency, get legal review of whether it falls within the rule's definition and what path forward looks like",
          "If your payment processor uses stablecoins in settlement or prefunding, request their written confirmation of GENIUS Act compliance status before December 31 — leave time to switch processors if needed",
        ],
      },
      {
        type: "h3",
        text: "What Regulatory Clarity Actually Means for Payment Infrastructure",
      },
      {
        type: "p",
        text: "The GENIUS Act framework and the OCC's final rule represent the end of the regulatory ambiguity that slowed institutional adoption of stablecoin infrastructure for the past several years. The issuers that meet the permitted issuer standard will now operate under a clear federal charter. The platforms and processors using those stablecoins in settlement and prefunding have a defined compliance path. The businesses that do not interact with stablecoins at all are unaffected.",
      },
      {
        type: "p",
        text: "This is a clarifying event, not a disruptive one — for businesses that were already building on compliant stablecoin infrastructure. The disruption falls on platforms that were operating in the ambiguity: branded stablecoins without a clear regulatory structure, payment processors using non-permitted stablecoins, and platforms with user-held stablecoin balances and no formal custody framework.",
      },
      {
        type: "p",
        text: "If you are unsure where your payment infrastructure sits relative to the January 18 deadline — whether your processor's stablecoin exposure creates obligations for you, whether anything in your product roadmap touches the rule's definition of a payment stablecoin, or whether the settlement infrastructure you are building on is compliant — that is the right conversation to have now. Reach out to Proficient at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a>. The window to assess and adjust before January 18 is closing.",
      },
    ],
  },
  {
    slug: "stablecoins-back-office-settlement-prefunding-occ-2026",
    title: "Stablecoins Are Not Coming to Your Checkout. They Are Already in Your Settlement Layer.",
    excerpt:
      "Visa Direct, Marqeta with Coinbase, and StraitsX with Visa have all moved stablecoins into settlement and prefunding infrastructure — not consumer checkout. The OCC is expected to finalize its stablecoin framework by October 31. The consumer hype has cooled. The back-office buildout has not.",
    date: "2026-10-19",
    readTime: "8 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "When stablecoin search interest was at its peak, the conversation was about shopper checkout — paying with USDC at Shopify, crypto debit cards, DeFi wallets replacing bank accounts. Most of that did not materialize at scale. The consumer behavior change never arrived, and the narrative faded.",
      },
      {
        type: "p",
        text: "What did not fade was the institutional buildout happening one layer down. While the checkout conversation was losing steam, Visa Direct, Marqeta, Coinbase, and StraitsX were embedding stablecoins into the infrastructure that businesses never see but depend on entirely: settlement, prefunding, cross-border liquidity, and treasury movement between financial institutions.",
      },
      {
        type: "p",
        text: "This is a more significant development than crypto checkout would have been — because it does not require any change in consumer behavior. It operates in the plumbing. And with the OCC expected to finalize its stablecoin regulatory framework by October 31, the window between institutional deployment and regulatory clarity is closing faster than most businesses tracking this space realize.",
      },
      {
        type: "h3",
        text: "What the Back Office Actually Is",
      },
      {
        type: "p",
        text: "Most businesses have a rough mental model of how payments work: card swipe, money moves, done. The actual path of that money involves settlement cycles, prefunding requirements, nostro and vostro accounts, correspondent banking relationships, and FX conversion points — most of which add time, cost, and friction that the merchant never sees itemized but always absorbs.",
      },
      {
        type: "p",
        text: "Settlement is the process by which the acquiring bank delivers funds to the merchant after a transaction. Standard next-day ACH settlement means the merchant is effectively extending credit to the acquiring bank for 24 hours on every transaction. Same-day settlement costs extra. Instant settlement costs more, and in some categories is not available at all.",
      },
      {
        type: "p",
        text: "Prefunding is the liquidity a payment processor or issuer must hold in advance to guarantee settlement obligations — a reserve that sits idle, earning nothing, because the rails underneath require it. For processors doing cross-border volume, prefunding requirements in each operating currency multiply the trapped capital significantly.",
      },
      {
        type: "p",
        text: "FX movement is where cross-border transactions lose a second percentage point or more — embedded in the spread between the rate a bank publishes and the rate the merchant actually receives, compounded by the correspondent banking chain through which the conversion happens.",
      },
      {
        type: "p",
        text: "These are the problems stablecoins solve well. Not because they introduce a new asset class to consumers — but because they move value between institutions programmatically, on-chain, in seconds, without a correspondent banking chain in the middle.",
      },
      {
        type: "h3",
        text: "Visa Direct and the Settlement Use Case",
      },
      {
        type: "p",
        text: "Visa Direct is Visa's real-time push payment network — the infrastructure behind instant payouts to gig workers, insurance disbursements, and earned wage access. Visa has been piloting stablecoin-based settlement for Visa Direct transactions, using USDC to move funds between Visa's treasury and its acquiring partners rather than routing through traditional ACH or wire settlement windows.",
      },
      {
        type: "p",
        text: "The implication is structural, not cosmetic. If the settlement leg of a Visa Direct payout moves over a blockchain rail instead of through correspondent banking, the settlement time compresses from hours to minutes, the settlement window becomes 24/7 rather than banking-hours-only, and the infrastructure cost of maintaining nostro accounts in each settlement currency shrinks. The cardholder or recipient never knows. The transaction looks identical from their side. The difference is entirely in how the money moved between the institutions processing it.",
      },
      {
        type: "p",
        text: "For merchants and platforms relying on Visa Direct for payouts — gig platforms, insurance carriers, healthcare reimbursement systems — this eventually means faster access to the settlement infrastructure itself, without a custom integration or a premium product tier. The benefit flows downstream as the network adopts it.",
      },
      {
        type: "h3",
        text: "Marqeta, Coinbase, and the Prefunding Problem",
      },
      {
        type: "p",
        text: "Marqeta is the card-issuing infrastructure behind many of the most recognizable fintech debit and prepaid products in the market. Their partnership with Coinbase brings stablecoin-based prefunding into Marqeta's issuing stack — allowing programs running on Marqeta to hold USDC as the prefunding asset rather than idle fiat in a bank account.",
      },
      {
        type: "p",
        text: "Prefunding is one of the most capital-inefficient requirements in payment infrastructure. A card program must maintain sufficient liquidity to cover expected settlement obligations before transactions occur. That capital earns nothing while it sits. For programs doing significant volume — or operating across multiple currencies — the prefunding requirement is a meaningful drag on the economics of the program.",
      },
      {
        type: "p",
        text: "Stablecoin-based prefunding addresses this by making the prefunding asset itself programmable and instantly movable. USDC held as a prefunding reserve can be deployed at transaction time, settled instantly on-chain, and replenished programmatically rather than through the 24-to-48-hour cycle of traditional wire or ACH funding. For card programs doing high volume or operating in time-sensitive disbursement contexts, the working capital implication is real.",
      },
      {
        type: "h3",
        text: "StraitsX, Visa, and Cross-Border Settlement in Southeast Asia",
      },
      {
        type: "p",
        text: "StraitsX — the digital currency infrastructure subsidiary of Xfers — has partnered with Visa to use its Singapore Dollar stablecoin (XSGD) and US Dollar stablecoin (XUSD) for cross-border settlement across Southeast Asian corridors. This is significant because it targets the exact geography where correspondent banking overhead is highest: a region with multiple currencies, fragmented banking infrastructure, and high remittance volumes that have historically been expensive to move.",
      },
      {
        type: "p",
        text: "The StraitsX and Visa arrangement is not a retail product. It is settlement infrastructure for the financial institutions and payment processors operating in the region — embedding stablecoin rails into the interbank settlement layer, not the consumer checkout flow. The businesses whose payments are processed through these institutions benefit from the improved settlement economics without knowing the mechanism.",
      },
      {
        type: "p",
        text: "The pattern is consistent with what Visa Direct is doing in real-time payouts and what Marqeta is doing in card program prefunding: stablecoins are being adopted where they solve a specific, documented infrastructure problem — not where they require a new consumer habit.",
      },
      {
        type: "h3",
        text: "The OCC Framework and Why October 31 Matters",
      },
      {
        type: "p",
        text: "The Office of the Comptroller of the Currency has been moving toward a finalized regulatory framework for bank-issued stablecoins and bank participation in stablecoin infrastructure. The expected October 31 finalization date represents a meaningful shift in the regulatory posture that has kept some institutional participants on the sideline.",
      },
      {
        type: "p",
        text: "The specific questions the OCC framework is expected to address: whether national banks can issue stablecoins directly, what reserve and audit requirements apply to stablecoin issuers with banking charters, and what the permissible activities are for banks participating in stablecoin settlement infrastructure without directly issuing. These are not academic questions. They determine whether the institutions that hold most of the settlement infrastructure in the United States can deepen their stablecoin integration without regulatory ambiguity blocking the path.",
      },
      {
        type: "p",
        text: "Regulatory clarity tends to accelerate institutional adoption faster than any specific product announcement. When the OCC finalizes this framework, it removes the compliance uncertainty that has caused most large bank treasury departments to watch rather than participate. The firms that have already built the settlement infrastructure — Visa, Marqeta, StraitsX — will be positioned to expand deployments immediately. The firms waiting for clarity will be starting from scratch.",
      },
      {
        type: "h3",
        text: "What This Means for Businesses That Process Payments",
      },
      {
        type: "p",
        text: "In the near term, most merchants will not see a direct change to how their payment infrastructure works. The stablecoin settlement buildout is happening at the interbank and processor level — not the merchant-facing gateway level.",
      },
      {
        type: "p",
        text: "The medium-term implications are more concrete. As stablecoin settlement becomes standard in the networks that carry merchant transactions, the pressure on traditional settlement timelines — the reasons that same-day settlement costs more than next-day, that cross-border payouts are slower and more expensive than domestic ones, that prefunding requirements trap working capital — begins to ease. Those economics eventually flow to merchants as options: faster settlement at the same cost, lower cross-border fees, more flexible payout structures.",
      },
      {
        type: "p",
        text: "The businesses that will see the benefit earliest are those operating at the intersection of where stablecoin settlement is being deployed: high-volume payout platforms, cross-border merchants, card program operators, and any business where settlement timing currently constrains working capital. The infrastructure is being built for them — they just have not been handed the invoice yet.",
      },
      {
        type: "h3",
        text: "The Infrastructure Bet",
      },
      {
        type: "p",
        text: "The lesson of every prior technology transition in payments is that the infrastructure layer moves first, the product layer follows, and the businesses that were already aligned with the new infrastructure when the product layer arrived captured the most value. ACH modernization, card-present to card-not-present, real-time payments rails — in each case, the institutions building the back-office plumbing were years ahead of the consumer-facing products that ran on top of it.",
      },
      {
        type: "p",
        text: "Stablecoins in the back office follow the same pattern. The consumer checkout use case failed to materialize at scale. The settlement, prefunding, and cross-border liquidity use cases are materializing right now, inside institutions that will not issue a press release about the mechanism — just the outcome. Faster payouts. Lower cross-border costs. More efficient capital deployment across the processing chain.",
      },
      {
        type: "p",
        text: "Understanding where your payment infrastructure sits relative to that transition — which networks carry your volume, what settlement products you are eligible for, what the actual cost of your current settlement cycle is — is the practical starting point for a conversation about whether any of this is relevant to your business now, or in the next 12 to 18 months. Proficient works with merchants on exactly that analysis. Reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a>.",
      },
    ],
  },
  {
    slug: "fill-the-gaps-development-payments-capital",
    title: "Three Gaps Most Growing Businesses Have — and How Proficient Fills All of Them",
    excerpt:
      "Most businesses that feel stuck are not stuck everywhere. They have one relationship that almost works, one process that costs too much, one system that has never connected to the others. Development augmentation, payment processing, and capital access are the three places that gap shows up most often — and the three areas Proficient was built to close.",
    date: "2026-10-16",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Growth creates infrastructure debt. Not all at once — slowly, as the business adds tools, opens accounts, hires people, and builds processes that solve immediate problems without connecting to anything adjacent. The payment setup that was fine at $30,000 a month starts showing its limits at $300,000. The operations tool that worked when four people used it breaks down when the team doubles. The capital need that felt like a one-time problem turns out to repeat every quarter.",
      },
      {
        type: "p",
        text: "The gaps that slow businesses down are almost never mysterious. They are predictable, they occur in the same places across different industries, and they compound when left unaddressed — because a gap in technology means manual work, a gap in payment structure means unnecessary cost, and a gap in capital access means growth constrained by timing instead of opportunity.",
      },
      {
        type: "p",
        text: "Proficient was built to close all three. Not as three separate vendors who have to be coordinated — as one relationship that understands how the three connect and builds around that rather than handing you off.",
      },
      {
        type: "h3",
        text: "Gap One: Technology That Does Not Connect to the Operation",
      },
      {
        type: "p",
        text: "The technology gap in most businesses is not a missing tool. It is a missing layer — the integration between tools that already exist, the automation that should have been built but was not, the AI layer that could be reading the data the business generates but currently is not.",
      },
      {
        type: "p",
        text: "Development augmentation means building that layer. Not replacing what is working — extending it. The CRM that holds client data but does not surface it at the moment a decision needs to be made. The payment dashboard that shows transaction history but does not connect to the operations tool where exceptions are handled. The reporting process that pulls from three systems manually because no one has built the pipeline that would make it automatic.",
      },
      {
        type: "p",
        text: "Proficient approaches development augmentation the same way a good internal engineering team would — starting from the workflow, not the technology. What is slow? What requires manual steps that should not be manual? Where is information available in the system but not reaching the person who needs it? The build follows the answers. The technology is selected to serve the operation, not the other way around.",
      },
      {
        type: "list",
        items: [
          "AI-powered workflows that read from your CRM, payment stack, and operations tools and surface the right information without manual retrieval",
          "Automated reconciliation and exception-handling that routes the routine cases without human intervention and queues only the genuinely complex ones",
          "Custom reporting pipelines that replace the manual export-and-paste cycle with structured, scheduled outputs delivered where the team already works",
          "Payment intelligence layers that surface approval rate anomalies, chargeback trends, and volume shifts in real time rather than on the monthly statement",
          "Integration work that connects the systems already in place — no replacement required, just the connective tissue that makes them behave as one stack instead of three",
        ],
      },
      {
        type: "p",
        text: "The businesses that benefit most from this work are not early-stage. They are businesses with real operations, real data, and real friction — teams where something is taking longer than it should, and the answer is a layer of technology that has not been built yet.",
      },
      {
        type: "h3",
        text: "Gap Two: Payment Processing That Was Never Aligned to the Business",
      },
      {
        type: "p",
        text: "Most businesses have a payment structure that was chosen for convenience, not fit. A Stripe account opened in an afternoon. A Square terminal that came with a reader. A gateway that the e-commerce platform recommended and the merchant accepted without evaluating. These arrangements work until they do not — and when they stop working, the cost shows up in one of three ways.",
      },
      {
        type: "p",
        text: "The first is margin. Processing fees that were acceptable at $50,000 per month represent a meaningful drag at $500,000. The effective rate is the same; the dollar impact is ten times larger. Businesses that grew into their payment structure often have rates and fee arrangements calibrated for their volume two years ago, not today.",
      },
      {
        type: "p",
        text: "The second is category. Consumer gateways — Stripe, Square, PayPal, WooPayments — are built for the median merchant. Businesses operating outside the median find out through account holds, reserves, and terminations that the processing relationship they have was never built to accommodate what they actually do. Recovery from a termination is disruptive and expensive. Avoiding it requires a processing relationship designed for the specific business model, not the generic one.",
      },
      {
        type: "p",
        text: "The third is architecture. Businesses with more complex payment needs — subscription billing with trial structures, multi-currency volume, high average ticket sizes, or recurring billing at scale — often find that the gateway they are on was not designed for those patterns. The workarounds compound over time and become technical debt that eventually has to be unwound.",
      },
      {
        type: "p",
        text: "Proficient closes the payment gap through a statement audit and a structured conversation about how the business actually generates revenue. The audit benchmarks the current effective rate against what an aligned structure looks like. The conversation identifies whether the current gateway and merchant account structure fit the business model — or whether the risk of a disruption is larger than the merchant recognizes. Where a realignment makes sense, Proficient places the accounts, builds the architecture, and manages the underwriting relationship directly.",
      },
      {
        type: "h3",
        text: "Gap Three: Capital Access That Does Not Connect to the Processing Relationship",
      },
      {
        type: "p",
        text: "Capital access for growing businesses should be straightforward. The revenue is real. The processing history shows it. The growth trajectory is visible in the data. But most businesses that need capital run into the same problem: the lenders they approach do not understand the processing relationship, and the processor they work with does not have a capital product.",
      },
      {
        type: "p",
        text: "The result is that merchants end up applying to MCA providers who charge 40 to 60 cents on the dollar, or to bank products they do not qualify for, or to revenue-based lenders who apply category restrictions that mirror the same logic that got them declined for a merchant account. The capital market for businesses with complex payment profiles is smaller than it should be, and the products available to them are more expensive than the underlying risk warrants.",
      },
      {
        type: "p",
        text: "Proficient approaches capital differently — because the processing relationship is already in place. A merchant processing through Proficient has a processing history that Proficient can speak to directly in the capital conversation. The underwriting starts from a complete picture of the business: revenue, volume, category, chargeback profile, and the structure underneath the account. That context changes what is available and on what terms.",
      },
      {
        type: "list",
        items: [
          "Working capital and merchant cash advances structured to the processing volume, not against it",
          "Revenue-based financing for businesses with recurring billing and predictable monthly volume",
          "Equipment financing for businesses where physical infrastructure drives revenue capacity",
          "Commercial real estate and expansion lending brokered through Proficient's lending relationships",
          "Bridge capital for businesses navigating a transition — a platform migration, a category expansion, a new market entry",
        ],
      },
      {
        type: "p",
        text: "The capital conversation is faster and more complete when the lender already understands the payment infrastructure underneath the business. That is the advantage of having the processing relationship and the capital access in the same place.",
      },
      {
        type: "h3",
        text: "Why the Three Connect",
      },
      {
        type: "p",
        text: "Technology, payments, and capital are not three separate problems. They are three faces of the same infrastructure gap — and they compound each other when left unaddressed.",
      },
      {
        type: "p",
        text: "A business with a misaligned payment structure is paying more than it should every month and accumulating chargeback risk it does not have visibility into. An AI layer connected to that payment data would surface the risk early. A capital product structured to the processing relationship would let the business invest in the growth that justifies the processing volume.",
      },
      {
        type: "p",
        text: "Most vendors solve one problem and hand the other two back. A processor builds an account but does not build the technology around it. A development shop builds the integration but does not understand the payment infrastructure it is connecting to. A capital provider reads the bank statements but does not know the processing relationship that generated the deposits.",
      },
      {
        type: "p",
        text: "Proficient operates across all three because the businesses that benefit most are the ones where the gaps are interconnected — where solving one in isolation leaves the other two unaddressed, and where solving all three together compounds the value of each. One relationship, one advisor, one place where the technology, the payment infrastructure, and the capital access are designed to work together.",
      },
      {
        type: "p",
        text: "If you want to understand where the gaps are in your operation and what closing them looks like, reach out at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a> or <a href=\"https://proficient.tech/savings-audit\">submit your processing statement for a free audit</a>. The conversation starts with the business as it is — not a pitch for what you should change.",
      },
    ],
  },
  {
    slug: "visa-compelling-evidence-3-chargeback-changes-october-2026",
    title: "Visa Compelling Evidence 3.0 Changes on Oct 24: What Merchants Need to Know",
    excerpt:
      "Visa's updated Compelling Evidence 3.0 rules take effect October 24. CE 3.0 lets merchants fight CNP fraud chargebacks using prior transaction history — but only if your systems have been collecting the right data. Here is what changed, what qualifies, and what to do before the deadline.",
    date: "2026-10-12",
    readTime: "8 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "October 24 is the effective date for Visa's updated Compelling Evidence 3.0 framework — a significant revision to how merchants can fight card-not-present fraud chargebacks. If you process online transactions and have been hit by friendly fraud, CE 3.0 is the most important rule change Visa has made in years. If you are not ready for it, you will keep losing disputes you should be winning.",
      },
      {
        type: "p",
        text: "This post covers what CE 3.0 is, what changed, what your systems need to have in place to use it, and what the October 24 update means for merchants who are already fighting chargebacks today.",
      },
      {
        type: "h3",
        text: "What Visa Compelling Evidence 3.0 Is",
      },
      {
        type: "p",
        text: "Compelling Evidence 3.0 is Visa's framework for allowing merchants to contest Reason Code 10.4 chargebacks — Other Fraud: Card-Absent Environment — by presenting historical transaction data that shows the cardholder has successfully transacted with the merchant before, from the same device or network, without ever disputing those prior transactions.",
      },
      {
        type: "p",
        text: "Before CE 3.0, merchants fighting a CNP fraud chargeback were limited to presenting order documentation, delivery confirmation, and communication records. That evidence was often insufficient against a cardholder claiming they never authorized the transaction. CE 3.0 changes the playing field: if you can demonstrate that the same customer — same device fingerprint, same IP address, same account credentials — completed prior purchases and never disputed them, the chargeback is reclassified from a fraud dispute to a cardholder dispute. That reclassification removes it from your fraud chargeback ratio, which is what card networks use to determine whether to fine you or place you in a monitoring program.",
      },
      {
        type: "p",
        text: "That distinction matters significantly. Fraud chargebacks count against your Visa Dispute Monitoring Program (VDMP) threshold. Cardholder disputes do not. For merchants operating near those thresholds, successfully converting a 10.4 dispute under CE 3.0 can be the difference between clean standing and a monitoring program enrollment.",
      },
      {
        type: "h3",
        text: "What the October 24 Update Changes",
      },
      {
        type: "p",
        text: "The October 24 update tightens and clarifies the qualifying criteria for CE 3.0 evidence, closes loopholes that allowed marginal submissions, and adjusts the timeline requirements that govern which prior transactions can be used as evidence. Key changes:",
      },
      {
        type: "list",
        items: [
          "Prior transaction window: the qualifying prior transactions must now fall within a defined lookback period relative to the dispute date — Visa has clarified the acceptable range and merchants using transactions outside that window will have their submissions rejected",
          "Matching criteria enforcement: Visa is tightening which combinations of device ID, IP address, email, and account credentials satisfy the matching requirement — partial matches that were previously accepted are being scrutinized more closely",
          "Minimum prior transaction count: two prior undisputed transactions from the same cardholder remain the minimum, but both must now satisfy the full matching criteria independently, not in combination",
          "Evidence submission format: updated technical requirements for how CE 3.0 evidence is packaged and submitted through the Visa Resolve Online (VROL) platform",
          "Issuer response timeline: changes to how quickly issuers must respond to a CE 3.0 challenge, giving merchants clearer resolution windows",
        ],
      },
      {
        type: "p",
        text: "Merchants who have been submitting CE 3.0 evidence under the prior framework should review their current evidence packages against the updated criteria before October 24. Submissions that were previously accepted may not meet the stricter standards going forward.",
      },
      {
        type: "h3",
        text: "What Qualifies as Compelling Evidence Under CE 3.0",
      },
      {
        type: "p",
        text: "To use CE 3.0 against a 10.4 chargeback, you need at least two prior transactions from the same cardholder that meet all of the following conditions:",
      },
      {
        type: "list",
        items: [
          "The prior transactions were completed, not declined or refunded",
          "The prior transactions were never disputed by the cardholder",
          "Each prior transaction matches the disputed transaction on at least two of the following: device ID or device fingerprint, IP address, email address or account login",
          "The prior transactions fall within Visa's defined lookback window relative to the dispute transaction date",
          "The merchant has documentary evidence of each qualifying prior transaction — order record, transaction ID, timestamp, and the matching data points",
        ],
      },
      {
        type: "p",
        text: "The matching requirement is where most merchants fail. Device fingerprint and IP address data are only available if your checkout or payment flow was collecting and storing them at the time of each transaction. If you were not capturing device ID at the transaction level — or if you were capturing it but not storing it in a retrievable format tied to the transaction record — you cannot meet the CE 3.0 matching criteria, regardless of how many prior purchases the customer made.",
      },
      {
        type: "h3",
        text: "The Data Problem Most Merchants Have",
      },
      {
        type: "p",
        text: "CE 3.0 is, at its core, a data infrastructure requirement masquerading as a dispute rule. Whether a merchant can use it depends almost entirely on what data was captured and stored at checkout — not on what happened after the chargeback arrived.",
      },
      {
        type: "p",
        text: "Merchants processing through Stripe, Square, or other consumer gateways often do not have direct access to the transaction-level device and IP data that CE 3.0 requires. The gateway may collect it; the merchant may not be able to retrieve it in the format Visa requires. This is one of the structural disadvantages of consumer gateway arrangements — you do not own the data layer, and when a dispute rule change requires that data, you cannot extract it.",
      },
      {
        type: "p",
        text: "Merchants who process through infrastructure where they own the transaction record, collect device fingerprints at checkout, and store that data in a retrievable format are positioned to use CE 3.0 effectively. Merchants routing through a consumer gateway layer often are not, even if the underlying transactions would technically qualify.",
      },
      {
        type: "h3",
        text: "What to Do Before October 24",
      },
      {
        type: "p",
        text: "If you are currently fighting 10.4 chargebacks and want to use CE 3.0 after October 24, the immediate action items are:",
      },
      {
        type: "list",
        items: [
          "Audit your transaction records — verify that you have device ID or device fingerprint, IP address, and email address stored at the transaction level for your prior purchases, not just the most recent one",
          "Check your evidence packages — if you have open CE 3.0 submissions under the prior framework, review them against the updated matching criteria before October 24",
          "Confirm your data retrieval path — verify that you can pull transaction-level device and IP data from your payment infrastructure on a per-transaction basis; if you cannot, you cannot build a CE 3.0 evidence package regardless of what the checkout collected",
          "Implement device fingerprinting if you have not — for future disputes, this needs to be in place at checkout now; prior transactions cannot be reconstructed retroactively",
          "Update your chargeback response process — CE 3.0 submissions require specific evidence formatting; ensure whoever is handling your disputes knows the October 24 changes",
        ],
      },
      {
        type: "h3",
        text: "What CE 3.0 Does Not Cover",
      },
      {
        type: "p",
        text: "CE 3.0 applies specifically to Visa Reason Code 10.4 — Other Fraud: Card-Absent Environment. It does not apply to other fraud reason codes, to consumer dispute codes (13.x series), or to Mastercard chargebacks, which have their own evidence rules under their dispute framework.",
      },
      {
        type: "p",
        text: "It also does not apply to first-time transactions. If the disputed transaction is the customer's first purchase from your business, there are no prior transactions to use as compelling evidence, and CE 3.0 is not available as a dispute response. Merchants with high first-order fraud rates need to address that problem at the authorization layer — through velocity controls, 3DS, or risk scoring — not at the dispute layer.",
      },
      {
        type: "p",
        text: "CE 3.0 is also not a guarantee of success. Even with qualifying evidence, the issuer reviews the submission and makes the final determination. Well-prepared CE 3.0 submissions from merchants with clean data significantly improve win rates on 10.4 disputes — but the submission quality, the evidence format, and the completeness of the matching data all affect the outcome.",
      },
      {
        type: "h3",
        text: "Why This Matters for Merchants Processing Above Threshold",
      },
      {
        type: "p",
        text: "Visa's Dispute Monitoring Program places merchants in Early Warning, Standard, or High-Risk status based on monthly dispute rates. Merchants at or above 0.65 percent dispute rate (by transaction count) or $75,000 in dispute volume are in Early Warning. At 0.9 percent or $250,000, they are in Standard — which triggers fines. CE 3.0 is relevant to any merchant watching those numbers.",
      },
      {
        type: "p",
        text: "A 10.4 chargeback that is successfully challenged under CE 3.0 is reclassified. It no longer counts as a fraud chargeback in your VDMP ratio calculation. For a merchant processing $500,000 per month with a dispute rate near threshold, successfully converting even a fraction of fraud chargebacks to non-fraud disputes can move the numbers meaningfully. The mechanics of that conversion — and whether a given merchant's data infrastructure supports it — is exactly the kind of analysis that changes operating outcomes.",
      },
      {
        type: "p",
        text: "If you are processing online transactions and want to understand whether your current infrastructure supports CE 3.0 evidence collection, or if you are managing chargeback exposure and want a second opinion on your dispute rate trajectory, reach out to Proficient at <a href=\"mailto:info@proficient.tech\">info@proficient.tech</a>. The October 24 deadline is close enough that the time to assess the gap is now.",
      },
    ],
  },
  {
    slug: "work-smarter-ai-augmentation-dual-pricing",
    title: "Work Smarter with Proficient: AI Augmentation, Payment Alignment, and Two Models for Keeping More of What You Earn",
    excerpt:
      "Most businesses are losing value in two places at once: technology that was not built for how they actually work, and payment processing fees they never questioned. Proficient aligns both — custom AI development that fits your operation, and a dual pricing model that lets you decide what happens to those fees. Filter up.",
    date: "2026-10-06",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Working smarter is not about adding more tools. Most businesses already have more tools than they use well. It is about aligning the tools you have to how you actually operate — and closing the gaps where value is leaking out quietly, every day, in ways that feel fixed but are not.",
      },
      {
        type: "p",
        text: "Proficient works at the intersection of two of those gaps: technology that is not fully integrated into the operation, and payment processing costs that compound against the business without anyone having made a deliberate choice to absorb them. Addressing both together is what it means to filter up — to strip away the friction, align the infrastructure, and reach operating leverage that generic software and generic processing never deliver.",
      },
      {
        type: "h3",
        text: "Technology Augmentation Through AI Development",
      },
      {
        type: "p",
        text: "AI augmentation is not a subscription. It is not a chatbot tab open next to your CRM. It is the work of identifying where your team's time is going to tasks that should be handled by connected, intelligent systems — and building those systems to the exact shape of your operation.",
      },
      {
        type: "p",
        text: "The standard version of AI adoption looks like this: a team adopts a general-purpose AI tool, uses it for writing and summarizing, and calls it done. The result is a productivity improvement for individuals, not a structural change in how the business operates. The bottlenecks move around. The reporting is still manual. The data still lives in three disconnected systems. The decision that takes 45 minutes to support still takes 45 minutes.",
      },
      {
        type: "p",
        text: "AI augmentation through Proficient starts from the bottleneck, not the tool. What decision are you making too slowly? What report requires too many manual steps? What information is available in your systems but not surfaced to the person who needs it at the moment they need it? The build connects the relevant data — from your CRM, your payment stack, your operations platform, your reconciliation files — and puts the right output in the right place without requiring human movement between systems.",
      },
      {
        type: "list",
        items: [
          "Processing anomalies, approval rate shifts, and category drift surfaced automatically before they show up on a monthly statement",
          "Reconciliation exceptions flagged and queued for human review without manual pass-through",
          "Lead and account activity synthesized across CRM and communication tools without manual update",
          "Underwriting file context pulled and formatted for review without per-file retrieval work",
          "Operations reporting generated from live data rather than rebuilt from exports",
        ],
      },
      {
        type: "p",
        text: "The businesses that get the most from this work are already running a real operation — they know their workflow, they know where the friction lives, and they want a technology partner who builds around that instead of asking them to change it. If that describes your team, the conversation with Proficient starts with what is slow, not with which AI model to use.",
      },
      {
        type: "h3",
        text: "Payment Processing Alignment",
      },
      {
        type: "p",
        text: "Payment processing is the most consistent operating cost most businesses have never actually evaluated. It is not like rent or payroll — it does not show up as a single line item. It arrives fragmented: interchange on one rate, processor markup on another, gateway fees on a third, monthly minimums somewhere else. Most business owners know the effective rate on their statement but could not reconstruct how it was calculated.",
      },
      {
        type: "p",
        text: "Processing alignment means building a payment structure that fits how the business actually generates revenue — the volume, the ticket size, the channel mix, the card type distribution, the chargeback exposure profile — and connecting that to an acquiring relationship where the rate reflects the actual risk of that profile, not the median risk of all merchants on a shared platform.",
      },
      {
        type: "p",
        text: "This is what a free statement audit does. Proficient reviews the actual statement — not an approximation, the real file — and produces an estimated analysis of what the business is paying, where the cost is concentrated, and what a restructured arrangement looks like. For businesses processing $50,000 or more per month, the difference between an aligned structure and a default platform arrangement is often material. For businesses in the $250,000 to $1M+ range, it is a strategic decision, not a procurement one.",
      },
      {
        type: "h3",
        text: "Two Models for What Happens to Processing Fees",
      },
      {
        type: "p",
        text: "The decision every business processing cards makes — whether deliberately or by default — is what happens to the card fee. There are two models, and they have different financial outcomes. Proficient supports both. The right choice depends on the business, the customer base, and what the revenue structure can absorb.",
      },
      {
        type: "h3",
        text: "Model One: Fees Absorbed",
      },
      {
        type: "p",
        text: "In this model, the business prices its products or services at a single price point and absorbs the card fee on every transaction. The customer sees one price. The business receives that price minus the processing cost. At 2.7 percent on a $100 transaction, the business nets $97.30. At $500,000 per month in volume, that is $13,500 per month in fees going to the processing chain instead of the business.",
      },
      {
        type: "p",
        text: "This model makes sense when the customer relationship depends on price simplicity, when the customer base is unlikely to respond well to a visible fee line, or when the business operates in a category where passing fees is not standard practice. It also makes sense when the processing cost itself has been aligned — so the 2.7 percent is not the number on the table, and the business has extracted whatever savings are available on the cost side.",
      },
      {
        type: "p",
        text: "The lever in this model is not the fee structure — it is the processing rate. A business absorbing fees should be absorbing them at the lowest defensible rate for their transaction profile. That is the conversation Proficient has when the statement audit comes back.",
      },
      {
        type: "h3",
        text: "Model Two: Dual Pricing — More Revenue Retained",
      },
      {
        type: "p",
        text: "In the dual pricing model, the business presents two prices: a card price and a cash or ACH price. The difference between the two reflects the card fee. A customer paying by bank transfer or cash pays the lower price. A customer paying by card pays the higher price. The business nets the same amount either way — but customers who choose non-card payment methods generate revenue with no processing cost taken out.",
      },
      {
        type: "p",
        text: "For businesses with any meaningful share of ACH-eligible transactions — B2B companies, service businesses, healthcare providers, recurring-billing operations — the dual pricing model changes the math. If 30 percent of volume shifts to ACH at zero processing cost, the blended fee rate on total revenue drops by roughly 30 percent of whatever the card fee was. On $500,000 per month, that can be $3,000 to $4,500 back into the business each month without changing the price a single customer pays.",
      },
      {
        type: "p",
        text: "Dual pricing is fully compliant with card network rules when disclosed correctly, and Proficient deploys it through RapidPayLink — the payment software that handles the checkout logic, the customer-facing disclosure, and the payment flow without requiring the business to build or maintain anything. The disclosure is built in. The compliance is handled. The business just retains more of what it earns.",
      },
      {
        type: "p",
        text: "A related mechanism is surcharging — passing the card fee directly to card-paying customers as a disclosed line item while keeping the advertised price intact. Surcharging is the right model for certain business types and customer relationships where dual pricing is not available or not preferred. Proficient configures either approach depending on what the business's structure and customer mix supports.",
      },
      {
        type: "h3",
        text: "The Combination: Why Technology and Payment Alignment Work Together",
      },
      {
        type: "p",
        text: "Technology augmentation and payment alignment are not separate conversations. They are the same conversation about operational leverage — about what the business is spending, where the friction is, and what it would look like if both were addressed together.",
      },
      {
        type: "p",
        text: "A business that builds an AI layer connected to its payment data can surface processing anomalies before they become chargeback trends. It can flag approval rate drops the day they happen, not when the month-end statement arrives. It can generate the reconciliation output that finance needs without the manual pass-through that currently takes hours per week. The payment infrastructure and the intelligence layer reinforce each other — and both run better when the processing relationship itself has been aligned to the business's actual profile.",
      },
      {
        type: "p",
        text: "Filter up with Proficient means removing what is extracting value quietly — processing fees absorbing margin on every transaction, technology that fits the median business instead of yours — and replacing it with infrastructure that is built around how you actually operate. That is the work. The output is a business that earns more from the revenue it is already generating, with systems that support that rather than add to the overhead.",
      },
      {
        type: "p",
        text: "If you are processing $50,000 or more per month and want to see what your statement audit looks like, <a href=\"https://proficient.tech/savings-audit\">submit your statement here</a> for a free audit, or reach out to Proficient at info@proficient.tech. The audit is free. The conversation starts with your numbers, not a pitch.",
      },
    ],
  },
  {
    slug: "proficient-internal-ai-solutions-team-workflow",
    title: "Your Team Shouldn't Adapt to AI. The AI Should Adapt to Your Team.",
    excerpt:
      "Every business now has access to the same AI tools. The competitive difference is not which subscription you have — it is whether your AI is connected to your actual systems, your actual data, and your actual way of working. Proficient builds the internal AI layer that makes that true.",
    date: "2026-10-02",
    readTime: "6 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Every business in your industry has access to the same AI. The same large language models, the same chat interfaces, the same off-the-shelf automation tools. If competitive advantage came from having AI, everyone would have it already. It does not. It comes from how AI is deployed inside the operation — whether it is connected to the systems that actually run the business, whether it works the way the team already works, and whether it surfaces the right information to the right people at the right time.",
      },
      {
        type: "p",
        text: "Most businesses are not there yet. They have a ChatGPT tab open next to their CRM. They have an AI writing tool that is not connected to their data. They have automation software that required them to restructure their workflow to fit the tool's logic. The result is AI as a productivity enhancement for individuals — faster emails, faster summaries, faster drafts — rather than AI as operational infrastructure that changes what the team can do.",
      },
      {
        type: "p",
        text: "Proficient builds the second kind. Custom internal AI solutions that connect to the systems already in place, learn from the data already being generated, and work the way the team actually operates — not the way a SaaS product designed for the median customer assumes they operate.",
      },
      {
        type: "h3",
        text: "The System Connection Problem",
      },
      {
        type: "p",
        text: "Most businesses run their operations across a fragmented stack: a CRM that does not talk to the accounting system, a payment processor whose dashboard does not connect to the fulfillment platform, an operations tool that outputs reports no other system ingests. The data exists. The information is in there. But extracting it, correlating it, and turning it into something a team member can act on requires manual work — copying data between tools, running reports, reconciling numbers across spreadsheets, and losing hours every week to information that should move automatically.",
      },
      {
        type: "p",
        text: "AI does not fix a fragmented stack by itself. A language model with no access to your actual data will hallucinate useful-sounding answers that are not grounded in what is actually happening in your business. The first step in building internal AI that works is connecting it to the systems that hold the data — and building the pipelines that move information between them in a structured, reliable way.",
      },
      {
        type: "p",
        text: "This is an integration problem before it is an AI problem. And it is the piece most businesses skip, because it is less exciting than a demo of a conversational interface. The conversational interface is the last mile. The integration layer is the foundation. Building the interface without the foundation produces a tool your team opens twice and stops using.",
      },
      {
        type: "h3",
        text: "What Built-for-You Actually Means",
      },
      {
        type: "p",
        text: "Off-the-shelf AI tools are designed for the median version of a workflow. The median sales process. The median invoice cycle. The median customer support interaction. If your team operates close to that median, these tools work well. If you operate differently — more complexity, more custom logic, more edge cases that matter — you end up bending your workflow to fit the tool, or you get a tool that handles 80 percent of the workflow and leaves the hard 20 percent to manual handling.",
      },
      {
        type: "p",
        text: "Built-for-you internal AI starts from the opposite direction. What does your team actually do, in what sequence, with what information, producing what outputs for whom? The AI is designed around those answers, not around a generic workflow template. The result is a system your team adopts because it fits what they already do — not a system they resist because it asks them to work differently to get the benefit.",
      },
      {
        type: "list",
        items: [
          "An operations manager who reviews daily processing reports gets an AI layer that surfaces anomalies, flags category drift, and calls out approval rate changes — without logging into three separate dashboards",
          "An underwriting team evaluating merchant applications gets an AI assistant that pulls the relevant history, formats the file context, and surfaces comparable precedents — cutting review time without reducing review quality",
          "A finance team reconciling invoices against processing statements gets an automated matching layer that handles the routine cases and queues only the exceptions for human review",
          "A sales team tracking leads across CRM, email, and proposal tools gets a unified view where AI reads the activity across all three and writes the next-step summary without manual update",
          "A customer operations team handling support tickets gets an AI triage layer that reads the ticket, pulls the relevant account history from the payment system, and drafts a response grounded in what actually happened",
        ],
      },
      {
        type: "p",
        text: "None of these require replacing the systems already in place. They require connecting them, and building an AI layer that reads from them, reasons about the data, and puts the right output in front of the right person.",
      },
      {
        type: "h3",
        text: "The Financial Data Advantage",
      },
      {
        type: "p",
        text: "Most internal AI development starts from general-purpose tooling and tries to add business context afterward. Proficient starts from a different position: deep knowledge of how financial data flows, how payment systems are structured, how merchant accounts relate to transaction history, and how the data that lives inside a payment stack can be used as a signal for broader business intelligence.",
      },
      {
        type: "p",
        text: "For businesses where payment data is operationally central — which is most businesses — this matters. A cash flow anomaly shows up in the processing dashboard before it shows up in the bank account. A chargeback trend signals a customer service problem before the support queue reflects it. A drop in authorization rates indicates a gateway or category issue that is worth catching on day one, not on the monthly reconciliation call.",
      },
      {
        type: "p",
        text: "Internal AI that is connected to the payment layer can surface these signals automatically, in the context of the other operational data the business generates. That is a different level of operational intelligence than what you get from AI that can only see what you paste into it.",
      },
      {
        type: "h3",
        text: "What the Build Process Looks Like",
      },
      {
        type: "p",
        text: "Proficient approaches internal AI projects in three phases, in order, without skipping.",
      },
      {
        type: "p",
        text: "The first phase is systems mapping. What tools does the team use? What data lives where? What information currently requires manual movement between systems? What decisions does the team make repeatedly that could be informed by data that exists but is not being surfaced? This phase produces a clear picture of where AI can create operational leverage — and identifies the integration work that has to happen before AI can be useful.",
      },
      {
        type: "p",
        text: "The second phase is integration and pipeline work. Connecting the relevant systems, building the data flows that move information between them, and establishing the structured inputs the AI layer will read from. This is not glamorous work. It is the work that makes everything after it function reliably instead of sporadically.",
      },
      {
        type: "p",
        text: "The third phase is the AI layer itself: the reasoning logic, the user interface (which is often not a chat interface — it is a dashboard widget, an alert, a pre-filled form, or an automated output delivered to the right system without anyone asking for it), and the feedback loops that let the system improve over time based on what the team accepts, edits, or rejects.",
      },
      {
        type: "h3",
        text: "The Platforms We Build With",
      },
      {
        type: "p",
        text: "Proficient builds internal AI solutions on the platforms that are actually leading the field — not legacy automation tools rebranded with an AI label. The three we rely on most heavily are Claude (Anthropic), ChatGPT (OpenAI), and devs.ai.",
      },
      {
        type: "p",
        text: "Claude powers the reasoning-heavy work: document analysis, structured data extraction, underwriting file review, and any workflow where nuanced judgment and long-context accuracy matter. Its ability to read and reason across large documents without losing context makes it the right choice when the task involves complexity rather than speed.",
      },
      {
        type: "p",
        text: "ChatGPT handles conversational interfaces, agent workflows that require broad general knowledge, and integration tasks where the OpenAI ecosystem's tooling (function calling, assistants API, fine-tuning) offers a direct path to the outcome. For businesses already invested in OpenAI's infrastructure, this is the natural fit.",
      },
      {
        type: "p",
        text: "devs.ai is where a significant portion of the development and orchestration work happens. It provides the collaborative AI development environment — a space where Proficient's team and the client's team can build, test, and iterate on AI workflows together, with the models and tools available in one place rather than scattered across separate environments. For teams that want visibility into how their internal AI is being built, devs.ai makes the process transparent and collaborative rather than a black box.",
      },
      {
        type: "p",
        text: "The right platform for a given workflow depends on the task, the data, and how the output needs to be delivered. Proficient selects and configures the stack for each build — the client gets the outcome, not a preference fight about which model to use.",
      },
      {
        type: "h3",
        text: "Who This Is For",
      },
      {
        type: "p",
        text: "Internal AI development makes the most sense for teams that are already running a real operation and feel the friction of doing it across disconnected tools. The pain is specific: a task that takes too long, a report that requires too many manual steps, a decision that requires pulling information from too many places. That friction is exactly where custom internal AI has the highest return.",
      },
      {
        type: "p",
        text: "It is not for teams that are still figuring out their core workflow. If the process itself is not defined, automating it produces automated chaos. The best candidates are businesses that know how they work, know where the manual overhead lives, and want a technology partner who will build around that rather than asking them to change it.",
      },
      {
        type: "p",
        text: "If that describes your team, reach out to Proficient. Describe how your operation runs — the tools, the handoffs, the reports, the decisions that happen every week. That conversation is where the build starts.",
      },
    ],
  },
  {
    slug: "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    title: "Future-Proofing for AI and Orchestration: Designing a Multi-Rail, Autonomous Transaction Ecosystem",
    excerpt:
      "AI agents are becoming economic actors — booking, purchasing, billing, and reconciling without a human in the loop. The payment infrastructure built for human-driven checkout was not designed for this. Here is what the architecture looks like when it is.",
    date: "2026-09-22",
    readTime: "8 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "For most of the history of digital commerce, a payment was the end of a human decision. A person chose a product, added it to a cart, entered a card number, and clicked submit. The infrastructure underneath that action — the gateway, the processor, the acquirer, the card network — was optimized for that specific interaction: a human-initiated, synchronous, single-rail transaction.",
      },
      {
        type: "p",
        text: "That model is breaking down. Not slowly. Fast.",
      },
      {
        type: "p",
        text: "AI agents are executing transactions autonomously. They are purchasing API calls, booking services, paying vendors, renewing subscriptions, and routing funds between accounts — without a human initiating each action. The businesses deploying these agents are discovering that their payment infrastructure was not designed for machine-initiated, asynchronous, multi-step financial workflows. The gateway was built for a checkout page. The checkout page assumed a person.",
      },
      {
        type: "p",
        text: "What comes next is a different architecture entirely: multi-rail, orchestrated, and built to run with or without a human in the loop. This is what future-proofing for AI looks like in payment infrastructure — and why the decisions being made today about payment stack design will determine whether a business can participate in the next phase of autonomous commerce or gets left managing legacy plumbing while competitors automate around them.",
      },
      {
        type: "h3",
        text: "What Multi-Rail Actually Means",
      },
      {
        type: "p",
        text: "Multi-rail is not redundancy. Most people who hear the term think it means having a backup processor in case the primary one goes down. That is table stakes. Multi-rail architecture is about intelligent, dynamic routing across multiple acquiring relationships based on real-time signals — approval probability, transaction cost, category fit, velocity context, and latency — with routing decisions made by the infrastructure rather than by a human configuring static rules.",
      },
      {
        type: "p",
        text: "In a single-rail setup, every transaction goes to one processor. If that processor declines a transaction, the decline is final. If that processor's interchange rate for a specific card type is unfavorable, the business absorbs it. If that processor has no appetite for a particular product category or average ticket size, every transaction in that category gets declined at the same rate.",
      },
      {
        type: "p",
        text: "In a multi-rail setup, the orchestration layer evaluates each transaction against the available processing relationships and routes it to the acquirer most likely to approve it at the best cost for that specific transaction type. A $14,000 ticket from a corporate card routes differently than a $49 subscription renewal from a consumer debit card. A transaction from a European issuer routes differently than one from a domestic credit union. The routing logic is not set once and forgotten — it learns, adjusts, and improves as the dataset grows.",
      },
      {
        type: "h3",
        text: "The Orchestration Layer",
      },
      {
        type: "p",
        text: "The orchestration layer is the intelligence between the storefront or application and the processing infrastructure beneath it. In a traditional single-rail setup, this layer does not exist — there is a gateway, and the gateway connects to one processor. In a multi-rail architecture, the orchestration layer becomes the most important component in the stack.",
      },
      {
        type: "p",
        text: "What the orchestration layer does:",
      },
      {
        type: "list",
        items: [
          "Routes transactions across acquirers based on real-time signals — card type, issuer, ticket size, velocity, category, and historical approval data for that transaction profile",
          "Manages retry logic autonomously — if a transaction declines on one rail for a soft decline reason (insufficient funds, do not honor, bank timeout), the orchestrator retries on an alternative rail with appropriate logic rather than surfacing a failed payment to the user or requiring manual intervention",
          "Normalizes the API surface — the application or AI agent makes one call; the orchestrator handles the translation to each acquirer's specific protocol, response mapping, and error taxonomy",
          "Streams structured event data — every authorization, capture, decline, refund, and chargeback event is emitted as a structured webhook payload that AI systems, analytics tools, and reconciliation engines can consume without custom integration work",
          "Manages descriptor logic dynamically — the statement descriptor, the billing name, and the customer-facing payment confirmation can be configured at the transaction level rather than statically at the account level",
          "Surfaces routing analytics — approval rate by rail, cost per transaction by card type, decline reason distribution, and retry success rates are all observable in real time rather than reconstructed from monthly processor statements",
        ],
      },
      {
        type: "p",
        text: "For AI agents operating in this environment, the orchestration layer is the interface to financial infrastructure. The agent does not need to understand the difference between Visa interchange rates and processor markup. It sends a transaction request with the relevant parameters and receives a structured response. The complexity is handled one level down.",
      },
      {
        type: "h3",
        text: "Autonomous Transaction Logic",
      },
      {
        type: "p",
        text: "The shift from human-initiated to AI-initiated transactions changes several assumptions that traditional payment infrastructure takes for granted.",
      },
      {
        type: "p",
        text: "Human-initiated checkout assumes synchronous interaction. A person is waiting for the result. If the transaction declines, they can enter a different card. If there is a verification step, they can complete it. This assumption is baked into the design of every checkout UI ever built — the loading spinner, the error message, the try again button.",
      },
      {
        type: "p",
        text: "AI-initiated transactions are asynchronous and headless. There is no loading spinner. There is no person who will try a different card. If a transaction fails, the failure needs to be handled by the system itself — through retry logic, alternative routing, escalation to a human operator, or graceful degradation of the downstream workflow that depended on the payment succeeding. This requires infrastructure that emits events, not just returns synchronous responses.",
      },
      {
        type: "p",
        text: "Autonomous transaction logic also requires richer context at the transaction level than traditional payment stacks expose. An AI agent managing vendor payments for a business needs to know not just whether a payment succeeded, but which vendor, which invoice, which purchase order, and which account the funds should be attributed to — in a structured format the agent can act on. Payment metadata is not a nice-to-have in an autonomous stack. It is the connective tissue between the financial layer and every other system the agent touches.",
      },
      {
        type: "h3",
        text: "Why Underwriting Still Anchors Everything",
      },
      {
        type: "p",
        text: "Here is what AI orchestration cannot do: it cannot route around the merchant account structure underneath. This is the piece that most architectural discussions about autonomous payments miss.",
      },
      {
        type: "p",
        text: "Every rail in a multi-rail architecture is backed by a merchant account. Every merchant account was underwritten for a specific business model, a specific category, a specific average ticket size, and a specific monthly volume band. An AI agent routing transactions autonomously is still routing within the constraints of what those merchant accounts were approved to process.",
      },
      {
        type: "p",
        text: "This means the underwriting architecture has to be designed for the business you intend to run — not the business you are running today. If an AI agent will be executing high-ticket purchases across multiple business categories, the processing structure underneath it needs merchant accounts underwritten for those categories and that ticket profile. If the business will expand into new verticals, the processing infrastructure needs to accommodate that expansion before the AI starts routing into it.",
      },
      {
        type: "p",
        text: "This is where Proficient operates. The orchestration layer is the software. The merchant account structure, the acquiring relationships, and the category underwriting are the infrastructure those rails run on. You cannot build a multi-rail autonomous system on top of processing infrastructure that was designed for a single-rail, human-initiated checkout. The foundation has to be engineered for what you are building, not retrofitted after the fact.",
      },
      {
        type: "h3",
        text: "The Practical Architecture",
      },
      {
        type: "p",
        text: "For businesses designing this stack today, the architecture looks like this:",
      },
      {
        type: "list",
        items: [
          "Application or agent layer — the AI system, the headless commerce frontend, the SaaS platform, or the autonomous workflow that initiates transaction requests",
          "Orchestration API — a single, normalized interface that accepts transaction requests, manages routing, handles retries, and emits structured event data; this is what the application layer talks to",
          "Multi-rail processing layer — two or more acquiring relationships, each underwritten for specific transaction types, with routing logic managed by the orchestration layer above them",
          "Event stream — every transaction event (authorization, capture, decline, chargeback, refund, void) emitted as a structured webhook payload consumable by AI systems, reconciliation engines, and analytics tools",
          "Merchant account architecture — the legal and banking structure that the rails run on, engineered to match the actual business model and category mix rather than a generic merchant account",
        ],
      },
      {
        type: "p",
        text: "For businesses building on headless commerce infrastructure like Medusa.js, this architecture is already partially in place. The Medusa payment provider abstraction is exactly the right interface for an orchestration layer — it accepts transaction requests from the commerce engine and handles routing to the underlying processing infrastructure. The missing piece, for most Medusa deployments, is the multi-rail processing layer and the merchant account structure built to accommodate it. That is the piece Proficient provides.",
      },
      {
        type: "h3",
        text: "What AI Changes About Risk and Fraud",
      },
      {
        type: "p",
        text: "AI-initiated transactions introduce fraud and risk patterns that traditional fraud systems were not built to detect. A human-initiated transaction has a behavioral fingerprint — the time of day, the device, the browsing path that preceded checkout, the typing speed on the card number field. These signals underpin almost every consumer-facing fraud detection model in production today.",
      },
      {
        type: "p",
        text: "An AI agent initiating a transaction has none of those signals. It is, by definition, anomalous by the standards of a fraud model trained on human behavior. The transaction arrives headlessly, often at machine speed, from a server IP, with perfect form completion. Every fraud model built on human behavioral baselines will flag this differently than a human checkout.",
      },
      {
        type: "p",
        text: "The implication is that fraud and risk logic for AI-initiated transactions needs to be built at the orchestration level — around the business logic context (what is this agent authorized to purchase, in what amount, from what vendors, under what conditions) rather than around behavioral signals the agent will never produce. This is a different problem from consumer fraud detection, and it requires a different approach.",
      },
      {
        type: "h3",
        text: "Building Now for What Comes Next",
      },
      {
        type: "p",
        text: "The businesses that will operate most effectively in an AI-orchestrated transaction environment are not the ones that will retrofit their payment stack when AI agents become mainstream. They are the ones building the right foundation now — before the routing decisions are being made at machine speed, before the volume justifies multi-rail optimization, before the autonomous workflows are in production.",
      },
      {
        type: "p",
        text: "The sequence matters. You cannot bolt multi-rail architecture onto a payment stack that was designed for a single gateway. You cannot add autonomous routing logic to a merchant account structure that was underwritten for a static business model. The infrastructure has to be designed for the destination, not the starting point.",
      },
      {
        type: "p",
        text: "Proficient works with businesses at the architecture stage — before the stack is locked in, before the merchant accounts are placed, before the integration is live. If you are building a platform, a headless storefront, an agentic application, or any system where AI will be involved in initiating or routing transactions, the time to design the processing infrastructure is now. The rails you build on today determine what you can route across tomorrow.",
      },
    ],
  },
  {
    slug: "high-risk-spectrum-capital-access-gap",
    title: "High-Risk Isn't a Category, It's a Spectrum — And No One Offers Capital Across All of It",
    excerpt:
      "The same risk flags that get a merchant's processing account terminated are the ones that kill their capital application. Banks and lenders use the same category logic processors do. Proficient closes that gap — because the processing relationship already tells the underwriting story.",
    date: "2026-09-02",
    readTime: "7 min read",
    category: "Finance",
    body: [
      {
        type: "p",
        text: "When a processor terminates a merchant's account for being high-risk, the damage doesn't stop with payments. The same risk flags — the category label, the chargeback history, the MATCH listing, the business model a bank compliance officer has never seen before — follow the business into every capital conversation it tries to have afterward.",
      },
      {
        type: "p",
        text: "The term high-risk gets applied to an enormous range of businesses: nutraceutical brands moving $80,000 a month in subscription volume, telehealth platforms operating legally in 40 states, adult content creators with five-figure monthly revenue and zero chargebacks, firearms accessories retailers in full compliance with federal law, debt collection agencies, travel businesses, cannabis-adjacent wellness companies. These businesses have almost nothing in common with each other except that conventional financial infrastructure — banks, lenders, mainstream processors — was not designed with them in mind.",
      },
      {
        type: "p",
        text: "The result is that high-risk merchants have the worst capital access in the market. Not occasionally. Structurally.",
      },
      {
        type: "h3",
        text: "Why Capital Access Fails These Businesses",
      },
      {
        type: "p",
        text: "Traditional business lending starts with the same checklist that processor risk teams use: business category, chargeback history, prior terminations, principal background. A nutraceutical company triggers a flag before the underwriter reads a single line of the financials. An adult content platform gets auto-declined before the revenue figures land. A business with a MATCH listing — regardless of whether the listing reflects actual fraud or a processor's category policy — cannot get approved at most banks or online lenders at any rate.",
      },
      {
        type: "p",
        text: "Online lenders — the MCA and revenue-based lending platforms that emerged over the last decade — were supposed to solve this. They use bank statement analysis and revenue data instead of traditional credit underwriting. In practice, they still apply category restrictions. Many will not touch the same verticals that Stripe won't. The business owner who was told their industry is too risky for payment processing gets the same answer when they ask for working capital.",
      },
      {
        type: "p",
        text: "And yet these businesses have real revenue, real inventory, real payroll, real growth constraints. The problem is not that the business is unbankable. The problem is that the standard underwriting model was built for a different kind of business.",
      },
      {
        type: "h3",
        text: "The Spectrum Problem",
      },
      {
        type: "p",
        text: "High-risk is not a single risk profile. It is a spectrum with very different positions on it.",
      },
      {
        type: "list",
        items: [
          "A $40,000-per-month nutraceutical brand with clean processing history and a documented return policy is a very different risk from a newly launched supplement company with no history",
          "A telehealth platform operating under state medical board oversight is a very different risk from an unregulated telemedicine service",
          "A firearms accessories retailer selling legal products is categorically different from a business operating in a legally gray area",
          "An adult content creator on a platform-regulated site with verified age compliance is a very different risk from an unlicensed operation",
          "A travel agency with documented fulfillment and refund history is a very different risk from a travel business that has been terminated for failure to deliver",
        ],
      },
      {
        type: "p",
        text: "Conventional lenders cannot make these distinctions because they do not have the context to make them. A bank underwriter sees a category code and a business description. A merchant cash advance platform sees bank deposits and a revenue trend. Neither one sees the actual business — the volume composition, the customer mix, the chargeback cause and cure history, the model's regulatory standing in its operating states.",
      },
      {
        type: "p",
        text: "The processing relationship sees all of that. And that is the gap Proficient is positioned to close.",
      },
      {
        type: "h3",
        text: "How the Processing Relationship Changes Capital Access",
      },
      {
        type: "p",
        text: "A lender who already processes for a business — or who has underwritten and placed the processing account — holds a fundamentally different informational position than a bank receiving a loan application cold.",
      },
      {
        type: "p",
        text: "The MID structure tells you how the business routes volume, which payment methods it accepts, and what the category breakdown looks like. The processing statements tell you actual revenue, not revenue self-reported on a loan application. The chargeback history tells you whether elevated ratios were operational (refund policy gaps, customer confusion) or structural (fraud, fulfillment failure). The underwriting file tells you the principal background context — why a prior termination happened, what changed, whether the business model is sustainable.",
      },
      {
        type: "p",
        text: "This is information that does not appear on a bank statement or a credit report. It is the difference between knowing that a business processes $120,000 per month in nutraceutical subscriptions and knowing that the category is nutraceuticals. One is data. The other is context. Capital underwriting for high-risk merchants requires both.",
      },
      {
        type: "h3",
        text: "What Proficient Offers Across the Spectrum",
      },
      {
        type: "p",
        text: "Proficient brokers and facilitates access to commercial capital across the products most relevant to the businesses it serves. Not every product fits every merchant — but across the spectrum of high-risk business types, the right structure varies significantly.",
      },
      {
        type: "list",
        items: [
          "Merchant Cash Advances — for businesses with consistent card volume and short-cycle capital needs; repayment tied to daily receivables, which aligns repayment to actual revenue rather than a fixed monthly obligation",
          "Revenue-Based Lending — for businesses with predictable monthly revenue that want longer repayment windows and lower factor rates than a standard MCA",
          "Accounts Receivable Financing — for B2B merchants or service businesses with outstanding invoices; advance against receivables to smooth cash flow without taking on fixed debt",
          "Invoice Factoring — for businesses that sell their receivables outright to free up capital immediately, particularly where collection timelines are long",
          "Equipment Financing — for businesses investing in physical infrastructure: production equipment, inventory hardware, professional tools, studio buildouts",
          "Lines of Credit — for businesses that need flexible, reusable capital rather than a lump-sum advance",
          "SBA Programs — for eligible businesses where the structure fits and timeline allows; Proficient identifies applicability and facilitates access",
          "Working Capital Loans — for general operational financing where the business needs capital against revenue and existing assets rather than future receivables",
        ],
      },
      {
        type: "p",
        text: "The product that fits a cannabis-adjacent wellness company moving $60,000 per month in card volume is different from the one that fits a telehealth platform billing $500,000 per month in subscription fees. The processing context helps identify which structure makes sense — and makes the application story to a capital provider legible in a way that a cold application from a high-risk merchant usually is not.",
      },
      {
        type: "h3",
        text: "The Real Differentiator",
      },
      {
        type: "p",
        text: "Proficient is not a lender. It is a payment and financial infrastructure company that understands high-risk merchants as businesses — not as category codes. When a merchant's processing history, MID structure, and operational context inform a capital conversation, the outcome changes.",
      },
      {
        type: "p",
        text: "High-risk merchants have been told no enough times — by processors, by banks, by lenders — that many stop asking. The processing relationship Proficient builds is designed to be the beginning of a longer relationship, not just a payment account. Capital access is part of that.",
      },
      {
        type: "p",
        text: "If your business has been declined for capital because of your category, your processing history, or a prior termination — reach out to Proficient. The information that makes conventional lenders hesitate is the same information that, in the right context, makes the case for why the business should be funded.",
      },
    ],
  },
  {
    slug: "high-risk-spectrum-headless-forced-move",
    title: "High-Risk Isn't a Category, It's a Spectrum — And Shopify Treats All of It the Same",
    excerpt:
      "When Shopify Payments terminates your account, you don't get an explanation. You get a form letter and a deadline. For thousands of merchants, the exit from platform-native commerce wasn't a strategic choice — it was an eviction. Proficient made the forced move survivable.",
    date: "2026-09-02",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Shopify built one of the most effective distribution machines in the history of retail software. It also built one of the most efficient merchant eviction systems. When Shopify Payments decides a business is too risky — a category flag, a chargeback threshold, a compliance signal from the banking partner behind the gateway — the merchant receives a termination notice with a short window to find an alternative. The business model is irrelevant. The revenue history is irrelevant. The risk profile within the category is irrelevant. The automated system made a decision.",
      },
      {
        type: "p",
        text: "What happens next depends on how the merchant responds. Most try to patch the payment layer with a third-party gateway while staying on Shopify. Some migrate to platforms they believe will be more tolerant. A smaller group — often the ones with the most sophisticated businesses — exit the Shopify ecosystem entirely and move to headless commerce.",
      },
      {
        type: "p",
        text: "That last group rarely made the choice voluntarily. Most of them were pushed.",
      },
      {
        type: "h3",
        text: "The Eviction-to-Headless Pipeline",
      },
      {
        type: "p",
        text: "Headless commerce — a storefront built on a framework like Next.js or Nuxt, backed by a commerce engine like Medusa.js, with payment infrastructure provided by a processor rather than a platform — is typically positioned as a choice for developers and technically sophisticated teams who want maximum control over their stack. That is accurate for some of the merchants in this architecture. But it is not the origin story for a significant portion of them.",
      },
      {
        type: "p",
        text: "For high-risk merchants, the path to headless often looks like this: Shopify Payments termination → scramble for a third-party gateway → discover that Stripe, Braintree, and Square have the same category restrictions → realize that staying on Shopify with a restricted payment layer still means restricted checkout and limited processing options → exit the platform entirely.",
      },
      {
        type: "p",
        text: "The merchant did not want the complexity of headless commerce. They wanted to sell their product online and accept payments without a platform deciding whether their business is allowed. The architecture was forced on them.",
      },
      {
        type: "h3",
        text: "Why the Forced Move Is Survivable Now",
      },
      {
        type: "p",
        text: "Until recently, the forced migration to headless was genuinely punishing. The merchant could get off Shopify — but rebuilding a storefront took months, required engineering resources most small and mid-sized merchants do not have, and still left them exposed on the payment side if they ended up routing through Stripe, which would terminate them again.",
      },
      {
        type: "p",
        text: "Three things changed. First, Medusa.js matured into a production-ready headless commerce engine with a robust open-source community, a plugin ecosystem, and official migration tooling. Second, AI-assisted development reduced the engineering lift for headless builds dramatically — merchants who previously would have needed a full development team can now launch a Medusa storefront with a fraction of that overhead. Third, Proficient built a native payment provider plugin for Medusa.js.",
      },
      {
        type: "p",
        text: "That third piece is the one that changes the economics of the forced move entirely.",
      },
      {
        type: "h3",
        text: "The Payment Layer Is the Whole Problem",
      },
      {
        type: "p",
        text: "Every headless commerce tutorial, every Medusa.js starter kit, and every headless agency's default recommendation routes payment through Stripe. Stripe installs in minutes, has excellent documentation, and handles the vast majority of merchant accounts without issues.",
      },
      {
        type: "p",
        text: "It also has the same category restrictions as Shopify Payments, because they share the same banking infrastructure and risk logic. A nutraceutical merchant who left Shopify because of Shopify Payments will be terminated by Stripe within the same business cycle. A telehealth platform that built a custom Medusa storefront and wired it to Stripe is not safer than it was on Shopify — it just has a more complex stack and the same payment problem.",
      },
      {
        type: "p",
        text: "The forced move to headless only solves the problem if the payment layer underneath it is built for the actual business. That means a processor who can underwrite the category, a merchant account structured to the business model, and a native integration that connects the storefront to that processing relationship without routing through a gateway that will terminate the account again.",
      },
      {
        type: "h3",
        text: "What the Spectrum Looks Like in Headless",
      },
      {
        type: "p",
        text: "High-risk is not a uniform category in headless commerce any more than it is anywhere else. The businesses building custom Medusa storefronts after being pushed out of Shopify span a wide range of risk profiles, revenue levels, and technical requirements.",
      },
      {
        type: "list",
        items: [
          "Nutraceuticals and supplements — often $50,000 to $500,000+ per month in subscription volume; need recurring billing architecture, flexible descriptor management, and a processor that understands the return rate profile of the category",
          "Telehealth and telemedicine — legally licensed, state-regulated platforms that mainstream processors treat as high-risk by default; need a processor who can read the actual regulatory standing, not the category code",
          "Adult content — high-volume, low-chargeback businesses when properly structured; need age verification integration, specialized banking, and checkout architecture that mainstream platforms will not support",
          "High-ticket coaching and consulting — large average order values, high refund exposure in the eyes of automated systems, but verifiable fulfillment and sustainable models when reviewed by a human underwriter",
          "Firearms accessories and tactical gear — legal products, federally compliant merchants, terminated by platforms for reputational risk rather than legal or compliance issues",
          "Cannabis-adjacent wellness — hemp, CBD, and wellness products operating in a regulatory environment that mainstream banking still treats as a blanket restriction",
        ],
      },
      {
        type: "p",
        text: "Each of these categories has different checkout requirements, different fraud profiles, different chargeback patterns, and different compliance considerations. Headless architecture lets each one build a storefront and checkout flow that actually fits — instead of operating within the constraints Shopify imposes on a storefront designed for a median retail merchant.",
      },
      {
        type: "h3",
        text: "The Integration That Makes It Work",
      },
      {
        type: "p",
        text: "Proficient's native Medusa.js payment provider connects a Medusa storefront directly to Proficient's processing infrastructure. It installs via npm, registers in the Medusa config, and handles the full transaction lifecycle — authorization, capture, void, and refund — without requiring changes to the storefront or checkout UI.",
      },
      {
        type: "p",
        text: "The plugin is not the interesting part. The interesting part is what is behind it: a merchant account underwritten for the actual business model, by underwriters who have reviewed the category and evaluated the specific file — not an automated system that applied a category restriction and returned a decline.",
      },
      {
        type: "p",
        text: "For the merchant who was evicted from Shopify, rebuilt their storefront on Medusa, and is now processing on Proficient's infrastructure, the outcome looks like this: a faster, more customizable storefront than what Shopify provided; a checkout flow designed around their product and customer mix; no platform transaction fee; no category restriction; no automated termination risk from a banking partner who never saw the business. The forced move became an upgrade.",
      },
      {
        type: "h3",
        text: "Who Should Be Reading This",
      },
      {
        type: "p",
        text: "If your business was terminated by Shopify Payments, Stripe, Square, or any mainstream processor because of your category — and you rebuilt or are considering rebuilding outside those platforms — this is the infrastructure gap that matters. The storefront is solvable. Medusa.js, the migration tooling, and AI-assisted development have made the technical rebuild faster than it has ever been. The payment layer is where most high-risk merchants get stuck again.",
      },
      {
        type: "p",
        text: "Proficient underwrites the accounts that Shopify Payments declines and builds the processing infrastructure behind the headless storefronts that replace them. If you are rebuilding — or considering it — reach out before you route your new storefront through Stripe and repeat the cycle.",
      },
    ],
  },
  {
    slug: "rapidpaylink-eliminate-card-processing-fees",
    title: "Every Business Has a Card Processing Fee Problem. RapidPayLink Is How We Solve It.",
    excerpt:
      "Card processing fees are the most predictable expense most businesses never question. RapidPayLink — the payment software Proficient offers — gives businesses the tools to eliminate those fees, get paid faster, and automate the entire receivables process.",
    date: "2026-08-25",
    readTime: "6 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Every time a customer swipes a card, the business on the other side loses 2.5 to 3.5 percent of the sale. On a $50,000 revenue month, that is $1,250 to $1,750 gone before anything else happens. Most business owners treat this as a fixed cost — a toll you pay to accept payments. It does not have to be.",
      },
      {
        type: "p",
        text: "RapidPayLink is a payment software platform that Proficient deploys for businesses that want to stop absorbing card fees, get paid faster, and automate the receivables process without overhauling how they work. It handles the full payment workflow — invoicing, recurring billing, payment links, virtual terminals, and a customer-facing portal — while giving businesses the tools to offset or eliminate what card networks charge.",
      },
      {
        type: "h3",
        text: "How the Fee Problem Gets Solved",
      },
      {
        type: "p",
        text: "RapidPayLink approaches card fee elimination through two compliant mechanisms: dual pricing and surcharging.",
      },
      {
        type: "p",
        text: "Dual pricing gives customers a choice at checkout — pay the standard price with a card, or pay a lower price with cash or ACH (bank transfer). The difference covers the card fee. The customer opts into a card payment knowingly; the business keeps full margin either way. For businesses with any volume of ACH-eligible customers — service businesses, B2B companies, healthcare providers, nonprofits — dual pricing has a measurable and immediate impact on net revenue.",
      },
      {
        type: "p",
        text: "Surcharging passes card processing costs to the customer transparently, keeping the business's advertised price intact while moving the fee to those who choose to pay by card. Both approaches are fully disclosed, compliant with card network rules, and built into the RapidPayLink checkout flow — so there is no workaround logic to maintain and no liability exposure for the business.",
      },
      {
        type: "h3",
        text: "What the Platform Actually Does",
      },
      {
        type: "p",
        text: "Fee strategy is the headline, but the operational software underneath it is what makes RapidPayLink practical for businesses running real receivables volume.",
      },
      {
        type: "list",
        items: [
          "Smart Invoicing — create invoices with installment schedules, automated payment reminders, late fees, and early-payment discounts; send via email, text, or WhatsApp so customers can pay in a few clicks",
          "Recurring Payments — set up retainers, memberships, or payment plans with a single customer authorization; revenue arrives on schedule without chasing",
          "Payment Links and QR Codes — generate a payment link or QR code in minutes and share it anywhere, or embed it directly on a website with an HTML snippet — no checkout page to build",
          "Client Portal — give customers a branded portal to view invoices, make payments, and store preferred payment methods for faster repeat checkout",
          "Virtual Terminal — take payments in person, over the phone, or at a desk; automatic past-due balance calculation surfaces what is owed without manual lookup",
          "Donation Pages — branded, flexible donation pages for nonprofits and faith-based organizations, with one-time and recurring giving options",
          "QuickBooks Online Integration — two-way sync keeps invoices, payments, and customer records aligned in both systems with no manual entry or reconciliation",
          "Stored Payment Methods — securely store cards and bank accounts on file for instant repeat billing and faster checkout",
          "Payments API — embed RapidPayLink's payment capabilities into any software, kiosk, or POS system through a developer-friendly API",
        ],
      },
      {
        type: "h3",
        text: "The Numbers Behind It",
      },
      {
        type: "p",
        text: "RapidPayLink is used by more than 4,600 businesses that have collectively processed over $4.5 billion through the platform and saved more than $22.1 million in processing fees. Those numbers are not marketing projections — they are the outcome of a dual-pricing and surcharging model applied consistently across real volume.",
      },
      {
        type: "p",
        text: "The math works at any scale. A business processing $30,000 per month in card volume at a 3 percent effective rate is paying $900 a month — $10,800 a year — to accept cards. Shifting even 40 percent of that volume to ACH and applying dual pricing to the rest can cut the effective rate to well under one percent. For most businesses, the software pays for itself in the first month.",
      },
      {
        type: "h3",
        text: "Why the Processing Relationship Matters",
      },
      {
        type: "p",
        text: "RapidPayLink is software. The payment infrastructure behind it — the merchant account, the banking relationship, the category underwriting — is what Proficient brings to the table. The two pieces have to work together.",
      },
      {
        type: "p",
        text: "Most businesses that come to Proficient have a payment problem that is either a cost problem (fees too high), a capability problem (can't get approved elsewhere, need more than a basic gateway), or both. RapidPayLink addresses the cost side. Proficient's merchant account placement and underwriting address the approval and infrastructure side. For high-risk categories — nutraceuticals, telehealth, subscriptions, high-ticket services — Proficient's ability to underwrite the account directly means the business actually gets live, not just gets software.",
      },
      {
        type: "p",
        text: "A dual-pricing platform on top of a fragile or category-restricted merchant account solves the wrong problem. Getting RapidPayLink deployed through Proficient means the processing relationship underneath the software is built to match — stable, appropriate to the business model, and structured to last.",
      },
      {
        type: "h3",
        text: "Who This Is Built For",
      },
      {
        type: "list",
        items: [
          "Service businesses billing clients on invoice — contractors, agencies, consultants, professional services firms running high per-transaction averages",
          "Healthcare and wellness providers — medical practices, physical therapists, wellness clinics processing recurring patient billing",
          "B2B companies with ACH-eligible customers — where dual pricing naturally migrates a portion of volume away from card fees",
          "Nonprofits and faith-based organizations — where donation page flexibility and fee reduction directly increase net proceeds",
          "Subscription and membership businesses — where recurring payment automation and stored credentials reduce churn from failed charges",
          "High-ticket retail and coaching — where per-transaction fees on large sales are the most expensive line item in the business",
        ],
      },
      {
        type: "h3",
        text: "Getting Started",
      },
      {
        type: "p",
        text: "Getting RapidPayLink deployed through Proficient starts with a conversation about the business's current processing setup — volume, category, current fees, and any prior account issues. From there, Proficient handles the merchant account structuring and onboarding, and RapidPayLink is configured to the business's specific billing workflow.",
      },
      {
        type: "p",
        text: "If your business is paying card processing fees it does not have to pay, or running receivables through a manual process that software could automate, reach out to Proficient and ask about RapidPayLink. The savings math is concrete — and the platform is built to show you exactly what it is before you commit to anything.",
      },
    ],
  },
  {
    slug: "woocommerce-to-medusa-migration-proficient-payments",
    title: "WooCommerce to Medusa: The Migration Just Got Easier — and the Payment Upgrade Comes With It",
    excerpt:
      "Medusa's new AI-powered migration tool moves WooCommerce products, inventory, and categories into a modern commerce backend in hours. For merchants who have been held back by plugin overhead and payment restrictions, the case for making the switch has never been cleaner.",
    date: "2026-08-18",
    readTime: "6 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Medusa released a WooCommerce migration tool that uses an AI agent to transfer store data — products, variants, pricing, images, inventory, categories, and tags — from a WooCommerce installation into a Medusa project. The process runs through Medusa's MCP server and requires little more than a prompt to start. What previously required custom scripts, manual data mapping, and days of engineering work can now be handled in a single agent-driven workflow.",
      },
      {
        type: "p",
        text: "For WooCommerce merchants who have been considering the move but waiting for the migration story to mature, this is the release that removes the last significant technical barrier. But data migration is only part of the case. The platform architecture that WooCommerce runs on has structural limitations that no migration tool fixes — and the payment layer, which most WooCommerce merchants have never had real control over, is where the long-term value of the switch actually lives.",
      },
      {
        type: "h3",
        text: "Why WooCommerce Merchants Are Looking for an Exit",
      },
      {
        type: "p",
        text: "WooCommerce was built as a commerce plugin on top of WordPress — a twenty-year-old CMS that was designed for publishing, not transaction processing. Product catalogs live in WordPress posts. Business logic is implemented through hooks and filters. Custom functionality requires plugins, and plugins require maintenance, compatibility testing, and the ongoing operational overhead of a stack that was never purpose-built for ecommerce.",
      },
      {
        type: "p",
        text: "For merchants who started on WooCommerce and grew into it, the friction is familiar: a payment plugin that conflicts with a shipping plugin, a theme update that breaks checkout, a security patch that requires four hours of testing. The platform works — until it doesn't, and when it doesn't, the root cause is almost always architectural.",
      },
      {
        type: "p",
        text: "The payment situation compounds it. Most WooCommerce merchants run on WooPayments — which is built on Stripe — or on the Stripe plugin directly. That means the same category restrictions, the same risk filters, the same automated account reviews, and the same approval logic that Stripe applies to every business regardless of industry, volume, or relationship. A merchant who has been processing successfully for three years is one algorithm update away from a hold.",
      },
      {
        type: "h3",
        text: "What the Migration Tool Actually Transfers",
      },
      {
        type: "p",
        text: "Medusa's migration tool connects to WooCommerce through its REST API and transfers the full product catalog: products, variants, pricing, product options, images, inventory levels, and category and tag structures. Images are re-hosted to Medusa's storage rather than referencing the original WordPress CDN. Category trees are migrated in full, including WooCommerce's global attribute system mapped to Medusa's options format.",
      },
      {
        type: "p",
        text: "The tool supports two approaches. The custom API method is idempotent and resumable — the migration can be triggered via CLI, scheduled, or run from the admin, and it picks up where it left off if interrupted. This is the right path for merchants with large catalogs, complex variant structures, or inventory that needs to transfer accurately. The CSV method converts a WooCommerce product export into Medusa's import format without requiring API credentials — faster for straightforward migrations, but it does not include inventory quantities and keeps images as external URLs.",
      },
      {
        type: "p",
        text: "Orders and customers can be added to the migration scope through extended configuration. The AI agent asks which approach to use if it is not specified, builds the necessary flows, executes the import, and verifies the migrated data before reporting any gaps.",
      },
      {
        type: "h3",
        text: "What Medusa Solves That WooCommerce Cannot",
      },
      {
        type: "p",
        text: "Medusa is a modern Node.js commerce backend built around modules, workflows, and a documented REST API. The architecture was designed for ecommerce from the ground up — not adapted from a publishing platform. Custom business logic lives in workflows, not WordPress hooks. Integrations connect through a headless API, not a plugin marketplace where compatibility is a constant variable. The platform is AI-native, with an MCP server, AI-friendly CLI, and the kind of structured extensibility that does not require workarounds.",
      },
      {
        type: "p",
        text: "Medusa Cloud adds managed hosting with preview environments, monitoring, and scaling — while keeping the code and data fully exportable. There are no GMV fees and no transaction taxes on top of whatever the merchant's payment processor charges. The platform cost is the platform cost, and it does not compound with revenue.",
      },
      {
        type: "h3",
        text: "The Payment Layer Is Where the Real Change Happens",
      },
      {
        type: "p",
        text: "Migrating from WooCommerce to Medusa replaces the platform. It does not automatically replace the payment infrastructure. A Medusa store with the Stripe plugin installed is still routing transactions through Stripe's risk layer, still subject to Stripe's category restrictions, and still paying Stripe's pricing structure. The commerce architecture improved. The payment situation did not.",
      },
      {
        type: "p",
        text: "Medusa's payment system is built around modular provider plugins — any processor can be integrated without touching the storefront or the checkout flow. That architecture is specifically what makes a processor-direct integration possible, and it is why the Medusa migration creates an opportunity to upgrade the payment layer at the same time as the platform.",
      },
      {
        type: "h3",
        text: "What Proficient Adds to a Medusa Migration",
      },
      {
        type: "p",
        text: "Proficient builds direct payment integrations for Medusa. A native provider plugin installs via npm and handles the full transaction lifecycle — authorization, capture, void, and refund — connected to Proficient's own processing infrastructure, with no Stripe layer in the middle and no platform taking a cut of the volume.",
      },
      {
        type: "list",
        items: [
          "Processor-direct routing — transactions go from Medusa straight to Proficient's acquiring relationships, with no consumer-gateway risk filter applied on top of card network rules",
          "In-house underwriting — approval decisions are made by underwriters who understand the merchant's business model, not by an automated matrix calibrated for low-risk averages. Categories that WooPayments and Stripe routinely flag — nutraceuticals, telehealth, subscriptions with trial structures, high-ticket services, adult, and others — are categories Proficient was built to approve",
          "No transaction markup on top of interchange — the merchant's processing cost is the merchant's processing cost, without a consumer-gateway margin sitting between interchange and the rate",
          "Configurable routing logic — optimized for approval rate, cost reduction, or category-specific performance depending on the transaction profile",
          "Capital access through the processing relationship — merchants processing through Proficient can access working capital, revenue-based financing, and equipment lending without starting a separate lender conversation from scratch",
        ],
      },
      {
        type: "h3",
        text: "How to Approach the Migration",
      },
      {
        type: "p",
        text: "The practical sequence for a WooCommerce merchant moving to Medusa with Proficient handling payments: set up a Medusa Cloud organization and project, run the migration tool to transfer catalog and inventory, integrate the Proficient payment provider plugin, work through merchant account underwriting with Proficient, build or adapt the storefront, and go live.",
      },
      {
        type: "p",
        text: "The underwriting conversation — merchant account structure, gateway architecture, category-specific requirements — is the step with the most lead time, and it should start at the same time as the Medusa setup, not after the storefront is complete. A merchant who begins the Proficient conversation early can have payment infrastructure ready before the migration finishes.",
      },
      {
        type: "p",
        text: "For WooCommerce merchants who have been running on plugin debt and Stripe-imposed restrictions, the combination of Medusa's migration tool and Proficient's payment infrastructure removes both problems at once. The platform migration is now a matter of hours. The payment upgrade happens at the same time.",
      },
      {
        type: "p",
        text: "If you are evaluating a WooCommerce migration and want to understand what the payment side looks like on the other side, reach out at info@proficient.tech. We scope the merchant account structure, advise on the Medusa payment integration, and give a straight assessment of whether the switch makes sense for your specific business.",
      },
    ],
  },
  {
    slug: "medusa-shopify-migration-tool-proficient-payments",
    title: "Medusa Just Made Leaving Shopify Dramatically Easier. Here's What Comes Next.",
    excerpt:
      "Medusa's new AI-powered migration tool transfers your Shopify catalog, inventory, and pricing automatically. The data moves in hours. The payment layer still needs to be built — and that's where the real cost savings live.",
    date: "2026-08-18",
    readTime: "6 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Medusa published a migration tool on August 6, 2026 that changes the calculus on leaving Shopify. The tool integrates directly into Medusa's MCP server and uses an AI agent to transfer ecommerce data — products, variants, pricing, images, inventory levels, and collections — from a Shopify store to a Medusa project, with minimal manual intervention. What used to take weeks of data mapping and custom scripting can now be handled in a single agent-driven workflow.",
      },
      {
        type: "p",
        text: "For merchants who have been waiting for the migration story to mature before making the move, this is the release worth paying attention to. But a clean data migration is only the first part of the equation. The payment layer — the part of the switch that actually changes what a merchant pays on every transaction — still needs to be handled separately, and it is where most of the long-term cost savings live.",
      },
      {
        type: "h3",
        text: "What the Migration Tool Actually Does",
      },
      {
        type: "p",
        text: "Medusa's migration tool supports two approaches. The first pulls data directly through Shopify's API — an idempotent, resumable process that can be triggered via CLI, scheduled, or run through the admin. It handles full inventory quantities and stores images natively. The second converts a Shopify product export CSV into Medusa's import format, which is faster for one-time migrations but does not include inventory quantities and references the original Shopify CDN URLs rather than re-hosting images.",
      },
      {
        type: "p",
        text: "By default, the agent migrates products, variants, pricing, product images, inventory levels, and collections and categories. Orders and customers can be added through extended configuration. The agent asks which approach to use if it is not specified, builds the necessary flows and customizations, and guides the merchant through verifying the import before going live.",
      },
      {
        type: "p",
        text: "For most mid-size merchants, the custom API method is the cleaner path: inventory quantities transfer correctly, images are re-hosted, and the import is resumable if something interrupts the process. For a merchant that wants to move quickly and can rebuild inventory separately, the CSV method gets catalog data into Medusa in a single pass.",
      },
      {
        type: "h3",
        text: "The Cost Argument Has Always Been Strong. Now the Migration Story Matches It.",
      },
      {
        type: "p",
        text: "Medusa Cloud is priced at approximately one-tenth the cost of Shopify Plus. There are no transaction fees. There are no GMV taxes. A merchant doing $2 million per year on Shopify Plus pays $24,000 annually in platform fees before a single transaction fee is counted. On Medusa Cloud, the equivalent hosting and infrastructure cost is a fraction of that — and the transaction fee structure is determined entirely by the payment processor the merchant chooses, not by the platform.",
      },
      {
        type: "p",
        text: "That last point is where the real money lives. Shopify's transaction fees — 0.5% to 2% on every sale processed outside of Shopify Payments — are a platform-level penalty that compounds with every dollar of revenue. At $2 million in annual volume, a 1% transaction fee is $20,000 per year paid to Shopify for the privilege of not using their payment processor. At $5 million, it is $50,000. None of that converts into anything. It simply leaves.",
      },
      {
        type: "h3",
        text: "Moving the Data Is the Easier Problem",
      },
      {
        type: "p",
        text: "The new migration tool solves the data problem efficiently. Products, variants, pricing, and inventory transfer in hours. What it does not solve is the payment layer — and for merchants paying Shopify transaction fees, or operating in categories where Shopify Payments applies restrictions, the payment layer is where the migration actually pays for itself.",
      },
      {
        type: "p",
        text: "Medusa's payment architecture is built around modular provider plugins. Any payment provider can be dropped in without changing the storefront or the checkout flow. That structure is specifically what allows a direct processor integration — one that routes transactions straight to the acquiring bank, with no consumer-facing gateway in the middle and no platform taking a cut of the volume.",
      },
      {
        type: "h3",
        text: "What Proficient Adds to a Medusa Migration",
      },
      {
        type: "p",
        text: "Proficient builds direct payment integrations for Medusa. A native provider plugin installs via npm, registers in the Medusa config, and handles the full transaction lifecycle — authorization, capture, void, and refund — connected to Proficient's own processing infrastructure. No Shopify checkout. No platform transaction fee. No consumer gateway deciding which product categories it is comfortable approving.",
      },
      {
        type: "list",
        items: [
          "No transaction fees on top of processing costs — the fee structure is between the merchant and the processor, with no platform layer taking a percentage of volume",
          "In-house underwriting for every merchant type — including the categories Shopify Payments and Stripe routinely decline: nutraceuticals, telehealth, subscriptions with trial structures, high-ticket services, adult, and others",
          "Direct acquiring relationships — authorization decisions happen at the processor level, not filtered through a gateway applying its own risk layer on top of card network rules",
          "Configurable routing logic — optimized for approval rate, cost, or category-specific performance depending on the merchant's transaction profile",
          "Capital access wired to processing history — merchants processing through Proficient can access working capital, revenue-based financing, and equipment lending without starting a separate lender conversation from scratch",
        ],
      },
      {
        type: "h3",
        text: "The Sequence That Makes the Move Make Sense",
      },
      {
        type: "p",
        text: "The practical migration sequence for a merchant moving from Shopify to Medusa with Proficient handling payments is straightforward. Set up a Medusa Cloud project. Run the migration tool to transfer catalog and inventory. Integrate the Proficient payment provider plugin. Configure the merchant account with Proficient — which involves underwriting conversations that Shopify never required because Shopify Payments handled it in the background. Build or migrate the storefront. Go live.",
      },
      {
        type: "p",
        text: "The payment infrastructure conversation — underwriting, merchant account structure, gateway architecture — is the part that takes the most lead time, which is why it should start early in the migration process, not after the storefront is built. A merchant who starts the Proficient conversation at the same time they start the Medusa setup can have payment infrastructure ready before the migration is complete.",
      },
      {
        type: "h3",
        text: "Who This Migration Story Is Right For",
      },
      {
        type: "p",
        text: "The Medusa migration tool lowers the effort threshold for a move that was already financially justified for a significant share of Shopify merchants. The merchants for whom this makes the most immediate sense are those already feeling the constraints:",
      },
      {
        type: "list",
        items: [
          "Merchants paying Shopify transaction fees every month because their category or volume structure does not fit Shopify Payments",
          "Merchants who need checkout customization that Shopify's APIs do not support",
          "Merchants in restricted categories who want a processing relationship built around their actual business model",
          "Merchants approaching the revenue scale where platform fees are a visible line item on the P&L",
          "Merchants building for B2B, marketplaces, subscriptions, or other workflows that Shopify's extension model handles poorly",
        ],
      },
      {
        type: "p",
        text: "For those merchants, Medusa's migration tool removes the last significant friction point in the switch — the catalog transfer. The platform fee savings start on the day the merchant goes live on Medusa. The transaction fee savings start the moment the first order processes through Proficient instead of Shopify Payments.",
      },
      {
        type: "p",
        text: "If you are evaluating a Shopify migration and want to understand what the payment infrastructure looks like on the other side, that is the conversation to start at info@proficient.tech. We scope the merchant account structure, advise on the Medusa payment integration, and give an honest assessment of whether the migration economics make sense for the specific business.",
      },
    ],
  },
  {
    slug: "mca-vs-accounts-receivable-vs-factoring-comparison",
    title: "MCA, Accounts Receivable Financing, and Factoring: What Each Is, When Each Fits, and Why Most Businesses End Up in the Wrong One",
    excerpt:
      "Merchant cash advances, AR lines, and factoring are three distinct capital structures that solve three distinct cash flow problems. The businesses that end up in the wrong product usually got there because the lender they talked to only offered one. Proficient offers all three.",
    date: "2026-08-06",
    readTime: "7 min read",
    category: "Finance",
    body: [
      {
        type: "p",
        text: "When a business needs capital quickly, the first product it finds is usually the product it ends up with — not because it was the right fit, but because a lender pitched it and the business did not know to ask for something different. Merchant cash advances, accounts receivable financing, and factoring all solve cash flow problems. They solve different cash flow problems, through different structures, with different costs and tradeoffs.",
      },
      {
        type: "p",
        text: "Most lenders offer one. A merchant cash advance shop will structure everything as an MCA. A factoring company will structure everything as a factored receivable. Neither is wrong, exactly — but neither is necessarily right for the business in front of them.",
      },
      {
        type: "p",
        text: "Understanding the difference between these three structures is how a business avoids paying for the wrong product.",
      },
      {
        type: "h3",
        text: "Merchant Cash Advance (MCA)",
      },
      {
        type: "p",
        text: "An MCA is not a loan. It is a purchase of future revenue. A lender advances a lump sum today in exchange for a fixed amount of future sales, collected as a percentage of daily or weekly card volume — or, in some structures, total business revenue. There is no fixed term, no fixed monthly payment, and no interest rate in the traditional sense. The cost is expressed as a factor rate: a 1.3 factor rate on a $100,000 advance means the business repays $130,000 total, collected automatically as a percentage of sales until the total is reached.",
      },
      {
        type: "p",
        text: "Because repayment scales with revenue, slower months produce smaller payments and faster months produce larger ones. The advance does not require collateral in the traditional sense — the future revenue itself is the collateral. Approval is based primarily on processing volume and consistency, not credit score or financial statements.",
      },
      {
        type: "p",
        text: "MCAs fund quickly — often within one to two business days — with minimal documentation. That speed and accessibility make them the default product for businesses that need capital fast, have limited credit history, or operate in categories that traditional lenders approach cautiously.",
      },
      {
        type: "p",
        text: "The tradeoff is cost. Factor rates of 1.2 to 1.5 — sometimes higher for shorter-history or higher-risk profiles — translate to effective annual rates that are meaningfully higher than conventional debt. For a business that can qualify for an AR line or a factoring arrangement, an MCA is almost always the more expensive path. For a business that cannot, it may be the only available path.",
      },
      {
        type: "h3",
        text: "Accounts Receivable Financing",
      },
      {
        type: "p",
        text: "Accounts receivable financing is a revolving credit line secured by outstanding invoices. The business pledges its receivables as collateral and draws against an approved borrowing base — typically 75% to 90% of eligible invoices — as needed. It is debt: the business retains ownership of its receivables, continues to collect from customers directly, and repays the drawn balance as invoices are paid.",
      },
      {
        type: "p",
        text: "The structure is well-suited to B2B businesses with recurring, creditworthy customers and predictable invoice cycles. As receivables grow, the available credit grows with them. As invoices are collected, the balance is repaid and the capacity is restored. Unlike a term loan, an AR line is not sized to a specific need — it scales with the business.",
      },
      {
        type: "p",
        text: "The cost is interest on the outstanding drawn balance, which is typically lower than an MCA factor rate on an annualized basis. Setup involves an underwriting process — lenders evaluate receivables quality, customer creditworthiness, and business financials — so it is not as fast as an MCA. But for a business with strong receivables that qualifies, it is usually the most efficient revolving capital structure available.",
      },
      {
        type: "p",
        text: "The key requirement: the business needs to have real B2B receivables. AR financing does not work for consumer businesses, businesses paid immediately at point of sale, or businesses with a single customer who represents most of the receivables balance.",
      },
      {
        type: "h3",
        text: "Factoring",
      },
      {
        type: "p",
        text: "Factoring is the sale of receivables, not a loan against them. A business sells its outstanding invoices to a factor at a discount — typically receiving 75% to 95% of the invoice value immediately. The factor then owns the invoices, collects directly from the business's customers, and releases the remaining balance (minus fees) once the invoice is paid.",
      },
      {
        type: "p",
        text: "Because the business is selling an asset rather than borrowing against it, factoring does not create debt on the balance sheet. The cost is a discount rate — typically 1.5% to 3% per 30 days — applied to the invoice value. Funding is fast: same-day to 24 hours in most cases once the relationship is established.",
      },
      {
        type: "p",
        text: "The approval decision in factoring is based primarily on the creditworthiness of the business's customers, not the business itself. A company with a short history or imperfect credit can often factor invoices that its customers — large, creditworthy companies — are obligated to pay. That makes factoring available to younger businesses and industries where customer payment terms are long.",
      },
      {
        type: "p",
        text: "The structural difference from AR financing is important: in factoring, the factor collects directly from customers. The business's customer now knows their invoice was factored — in some structures, they pay the factor directly. For most B2B relationships, this is not a problem. For some, it matters. Businesses with sensitive customer relationships that need to remain confidential typically prefer an AR line, which keeps collections entirely in-house.",
      },
      {
        type: "h3",
        text: "The Direct Comparison",
      },
      {
        type: "list",
        items: [
          "What secures it — MCA: future revenue stream. AR line: receivables pledged as collateral. Factoring: receivables sold outright.",
          "Who holds the debt — MCA: the business (advance to be repaid). AR line: the business. Factoring: no debt — asset sold.",
          "Repayment structure — MCA: automatic percentage of daily or weekly sales. AR line: as invoices are collected by the business. Factoring: factor collects from customers directly.",
          "Typical cost — MCA: 1.2 to 1.5 factor rate. AR line: interest on drawn balance, generally lowest annualized cost. Factoring: 1.5% to 3% per 30 days on invoice value.",
          "Speed to fund — MCA: 1 to 2 business days. AR line: 1 to 3 weeks to set up, then fast draws. Factoring: same-day to 24 hours once established.",
          "Business type — MCA: any business with consistent revenue; strong fit for B2C and card-heavy operations. AR line: B2B businesses with recurring invoices. Factoring: B2B businesses with slow-paying customers.",
          "Approval basis — MCA: processing volume and consistency. AR line: receivables quality and business financials. Factoring: customer creditworthiness.",
          "Collections — MCA: business collects from customers normally. AR line: business collects from customers normally. Factoring: factor collects from customers.",
          "Balance sheet treatment — MCA: liability. AR line: liability. Factoring: off-balance-sheet (sale of asset).",
        ],
      },
      {
        type: "h3",
        text: "When to Use Each",
      },
      {
        type: "p",
        text: "An MCA makes sense when the business needs capital quickly, processes meaningful card volume or consistent revenue, and either does not qualify for an AR line or factoring or needs funding faster than those structures allow. It is also the right structure when repayment flexibility matters — a business with seasonal revenue cycles may prefer a repayment that moves with sales rather than a fixed obligation.",
      },
      {
        type: "p",
        text: "Accounts receivable financing makes sense for a B2B business with a steady flow of invoices, creditworthy customers, and a need for ongoing revolving access to capital. It is the most cost-efficient structure for businesses that qualify, and the revolving nature means it does not need to be re-underwritten every time the business needs to draw.",
      },
      {
        type: "p",
        text: "Factoring makes sense when the business has large invoices with long payment terms, customers who pay slowly but reliably, and a tolerance for the factor collecting directly. It is particularly valuable for younger businesses that cannot qualify for a conventional AR line but have strong customer relationships underlying their receivables — and for businesses that do not want to carry the debt on their balance sheet.",
      },
      {
        type: "h3",
        text: "The Reason Businesses End Up in the Wrong Product",
      },
      {
        type: "p",
        text: "The most common reason a business takes an MCA when it should have factored — or takes a factoring arrangement when an AR line would have been cheaper — is that the lender it talked to only offered one product. An MCA provider has no incentive to explain that a factoring relationship would be more efficient. A factoring company has no mechanism to offer a revolving AR line. The business does not know to shop differently because it does not know the products are different.",
      },
      {
        type: "p",
        text: "The result is predictable: businesses in expensive products they did not need to be in, paying factor rates on capital that could have been accessed through a revolving line at a fraction of the cost, or carrying unnecessary debt when a factoring sale would have kept the balance sheet cleaner.",
      },
      {
        type: "h3",
        text: "What Proficient Offers Across All Three",
      },
      {
        type: "p",
        text: "Proficient works with businesses on merchant cash advances, accounts receivable financing, and factoring — including recourse, non-recourse, and international factoring structures. The starting point is the business's actual situation: what it needs the capital for, what assets it has to work with, how repayment interacts with its cash flow cycle, and what the customers on the other side of the receivables look like.",
      },
      {
        type: "p",
        text: "For businesses that process payments through Proficient, that conversation is shorter — processing history, revenue consistency, and transaction patterns are already known, which accelerates underwriting across all three structures and typically results in better sizing.",
      },
      {
        type: "p",
        text: "For businesses approaching the conversation cold, the same framework applies: assess the situation, identify the right structure, match to the right lending relationship. Not every business needs an MCA. Not every business qualifies for an AR line. The goal is to find the structure that fits — not the one the lender happened to be selling that day.",
      },
      {
        type: "p",
        text: "If you are trying to understand which structure fits your business, that is the conversation to start at info@proficient.tech.",
      },
    ],
  },
  {
    slug: "medusa-proficient-vs-shopify-plus-headless",
    title: "Medusa + Proficient vs. Shopify Plus Headless: A Straight Comparison for Operators Who Need Payment Control",
    excerpt:
      "Shopify Headless and Medusa solve the same surface-level problem — custom commerce — but they represent fundamentally different ownership models. For most merchants who need control over payments, categories, or checkout, the distinction is the entire decision.",
    date: "2026-07-29",
    readTime: "8 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "The pitch for headless commerce sounds the same regardless of which platform it comes from: own your storefront, build what you want, decouple the frontend from the backend. Shopify Plus Headless and Medusa both make that promise. The difference is which parts of the promise they actually keep.",
      },
      {
        type: "p",
        text: "Shopify Headless gives merchants a custom storefront on top of Shopify's commerce engine — one that Shopify hosts, controls, and sets the rules for. Medusa gives merchants a customizable storefront and a customizable commerce engine. The merchant controls both. That distinction looks small on a feature comparison slide. In practice, it determines whether a merchant can use the processor they need, build the checkout they designed, and operate in the product categories their business actually serves.",
      },
      {
        type: "h3",
        text: "What Shopify Plus Headless Actually Is",
      },
      {
        type: "p",
        text: "Shopify describes Hydrogen as its headless toolkit and Oxygen as its global storefront hosting layer. Merchants can also build on Next.js or another frontend framework. But the commerce engine — products, orders, customers, inventory, checkout — runs on Shopify's infrastructure, under Shopify's policies, through Shopify's checkout architecture.",
      },
      {
        type: "p",
        text: "What that means operationally: the storefront is yours. The commerce engine is not. Checkout customization is still gated by what Shopify exposes through its APIs, and the checkout page itself remains under Shopify's control. Payment processing runs through Shopify's ecosystem — third-party processors are permitted, but Shopify's rules and transaction fees apply. The merchant has decoupled the presentation layer. Everything underneath it belongs to Shopify.",
      },
      {
        type: "h3",
        text: "What Medusa Actually Is",
      },
      {
        type: "p",
        text: "Medusa is an open-source headless commerce engine. It handles the backend of a commerce operation — product catalog, inventory, orders, fulfillment, promotions, customer data — through APIs that any frontend can connect to. The storefront, the checkout, the admin interface, the data model: all of it is the merchant's to build, host, and modify.",
      },
      {
        type: "p",
        text: "Medusa's payment architecture is built around modular provider plugins. A payment provider manages authorization, capture, voids, refunds, and saved methods — and any provider can be swapped in without changing the storefront or the checkout flow. That modular design is specifically what makes Medusa structurally compatible with a processor-direct integration like Proficient's, rather than requiring the merchant to route through a consumer-facing gateway.",
      },
      {
        type: "p",
        text: "Medusa Cloud reduces the operational burden significantly by providing managed deployment, databases, Redis, storage, scaling, and storefront hosting — while keeping the code and data exportable. Medusa currently advertises a 0% GMV platform fee. Hosting and development still cost money, but the merchant is not paying a percentage of every sale to the platform.",
      },
      {
        type: "h3",
        text: "The Direct Comparison",
      },
      {
        type: "p",
        text: "Across the dimensions that matter most for merchants evaluating the two platforms:",
      },
      {
        type: "list",
        items: [
          "Commerce backend — Shopify Plus Headless: Shopify-hosted and controlled. Medusa: open-source, extensible, merchant-owned.",
          "Checkout — Shopify Plus Headless: primarily Shopify's checkout, limited by what its APIs expose. Medusa: fully customizable, built and owned by the merchant.",
          "Payments — Shopify Plus Headless: closely tied to Shopify's payment ecosystem; third-party processors permitted but subject to transaction fees. Medusa: processor-agnostic payment modules; integrate NMI or any other provider without a platform fee.",
          "Source code ownership — Shopify Plus Headless: merchant owns the storefront code, not Shopify's core platform. Medusa: merchant owns storefront and backend code.",
          "Hosting — Shopify Plus Headless: Shopify hosts the backend; Oxygen can host Hydrogen. Medusa: Medusa Cloud or self-hosted.",
          "Platform fee — Shopify Plus Headless: subscription plus payment and transaction-related costs. Medusa: 0% GMV platform fee; hosting and development costs apply.",
          "Vendor lock-in — Shopify Plus Headless: moderate to high. Medusa: low.",
          "Custom business logic — Shopify Plus Headless: limited to Shopify's extension model. Medusa: deep backend, workflow, and data-model customization.",
          "Specialized industries — Shopify Plus Headless: subject to Shopify and processor policies. Medusa: greater freedom, subject to the chosen bank and processor.",
          "Deployment speed — Shopify Plus Headless: generally faster. Medusa: more engineering work required.",
          "Operational burden — Shopify Plus Headless: lower. Medusa: higher, especially when self-hosted.",
        ],
      },
      {
        type: "h3",
        text: "Where Shopify Plus Wins",
      },
      {
        type: "p",
        text: "Shopify Plus is the stronger choice when the merchant wants proven enterprise infrastructure without the engineering investment to build and maintain it. The administrative experience is polished and merchant-friendly. International selling through Shopify Markets is mature and well-integrated. The app ecosystem, agency network, and third-party integrations are large enough that most standard functionality already exists. Shopify's checkout conversion is well-optimized.",
      },
      {
        type: "p",
        text: "For an established mainstream brand that processes through conventional channels, sells in standard categories, and wants a custom storefront without rebuilding the entire commerce operation underneath it — Shopify Plus Headless delivers that outcome faster and with less infrastructure responsibility.",
      },
      {
        type: "h3",
        text: "Where Medusa Wins",
      },
      {
        type: "p",
        text: "Medusa is stronger when the merchant needs something Shopify's architecture structurally cannot provide:",
      },
      {
        type: "list",
        items: [
          "Direct control over the checkout and payment layer — not limited to what Shopify exposes through its APIs",
          "A specific acquiring relationship: NMI, a specialized processor, or a direct banking line that Shopify's transaction fee structure would penalize",
          "Custom authorization and capture rules — subscription trial logic, B2B net terms, multi-vendor split payments, or anything outside the standard card-present model",
          "Unique business workflows: B2B ordering, marketplace payouts, subscription management, or fulfillment logic that does not fit Shopify's extension model",
          "Full ownership of the backend code and commerce data — not just the storefront",
          "Freedom from Shopify's platform policies and the transaction fee penalty for not using Shopify Payments",
          "A path for product categories that Shopify Payments or Stripe may not comfortably support: nutraceuticals, telehealth, high-ticket coaching, adult content, certain subscription structures",
        ],
      },
      {
        type: "h3",
        text: "The Payment Distinction — Why Headless Shopify Is Not Processor-Agnostic",
      },
      {
        type: "p",
        text: "This is the point most comparisons miss. Going headless on Shopify does not make a merchant processor-agnostic. The storefront is decoupled from the commerce engine — but the merchant is still operating through Shopify's checkout architecture, still subject to Shopify's payment policies, and still paying Shopify's transaction fees on third-party processors. A custom frontend changes what the customer sees. It does not change what happens when they click pay.",
      },
      {
        type: "p",
        text: "Medusa separates all three layers: the storefront, the commerce engine, and the payment provider. Each can be replaced independently. That architecture is what makes a processor-direct integration possible — and it is the reason Proficient built its integration on Medusa rather than on any Shopify surface.",
      },
      {
        type: "h3",
        text: "What Proficient Adds to the Medusa Stack",
      },
      {
        type: "p",
        text: "A Medusa storefront with Proficient as the payment provider connects directly to Proficient's processing infrastructure. There is no consumer-facing gateway in the middle, no Shopify transaction fee on top of processing costs, and no automated risk filter from a platform that does not know the merchant's business model.",
      },
      {
        type: "list",
        items: [
          "Transactions route from Medusa directly to Proficient's acquiring relationships — authorization decisions happen at the processor level",
          "In-house underwriting covers the categories Shopify Payments and Stripe routinely decline: nutraceuticals, telehealth, subscriptions with trial structures, high-ticket services, and others",
          "Routing logic is configurable at the processor level — optimized for approval rate, cost, or category-specific performance",
          "No per-transaction gateway fee stacked on top of interchange and processor margin",
          "The merchant account and the commerce platform are owned by the same relationship — when the business changes, the payment infrastructure can change with it",
        ],
      },
      {
        type: "h3",
        text: "The Decision Framework",
      },
      {
        type: "p",
        text: "The right answer depends on what the business actually needs. If the primary goal is a custom-looking storefront with enterprise reliability and a fast implementation, Shopify Plus Headless achieves that. If the primary goal is control — over payments, checkout, product categories, or the infrastructure underneath the commerce operation — Shopify Headless does not solve the problem, because the constraint is not the storefront. It is the platform beneath it.",
      },
      {
        type: "p",
        text: "Merchants who have been declined by Shopify Payments, who are paying transaction fees on every sale as a penalty for using a different processor, who need a checkout flow that Shopify's APIs do not support, or who are building for a category that a consumer-facing gateway approaches cautiously — those are not problems a headless Shopify frontend solves. Those are problems that require a different commerce engine underneath, and a payment partner that was built for the merchant's specific business model.",
      },
      {
        type: "p",
        text: "If that is the situation, the Medusa and Proficient combination is the architecture worth evaluating. The storefront, the commerce engine, and the payment infrastructure are all owned by the merchant — not borrowed from a platform that can reprice, restrict, or terminate any of it.",
      },
      {
        type: "p",
        text: "Start that conversation at info@proficient.tech.",
      },
    ],
  },
  {
    slug: "shopify-to-medusa-migration-case-proficient",
    title: "The Case for Leaving Shopify: Why Medusa.js and Proficient Change the Math",
    excerpt:
      "Shopify works until it doesn't — transaction fees on every sale, Shopify Payments rejecting entire product categories, checkout you cannot touch, and a platform that owns your customer relationship as much as you do. Medusa.js gives you the stack back. Proficient handles payments, underwriting, and the migration.",
    date: "2026-07-23",
    readTime: "7 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Shopify is an excellent product for a specific merchant: one selling physical goods in a conventional category, processing through Shopify Payments, and growing at a pace where platform constraints have not yet become a ceiling. For that merchant, the tradeoffs are invisible. The fees are a cost of doing business. The restrictions on checkout customization are somebody else's problem.",
      },
      {
        type: "p",
        text: "For every other merchant — the one in a restricted category, the one paying 0.5 to 2 percent transaction fees because Shopify Payments won't approve them, the one whose checkout flow is limited by what Shopify exposes through its APIs, the one building a brand that needs to own its customer experience end to end — the platform is a ceiling, not a foundation.",
      },
      {
        type: "p",
        text: "This is the conversation Proficient has regularly with merchants who have outgrown the platform they started on. It is not a case against Shopify. It is a case for understanding exactly what you are paying for — and whether the cost still makes sense.",
      },
      {
        type: "h3",
        text: "What Shopify Actually Costs",
      },
      {
        type: "p",
        text: "The advertised monthly plan cost is the smallest part of the bill. The real Shopify cost structure for a merchant not using Shopify Payments looks like this:",
      },
      {
        type: "list",
        items: [
          "Transaction fees: 0.5 to 2 percent on every sale, every month, forever — on top of whatever your payment processor charges",
          "App fees: the functionality Shopify does not include out of the box is sold back to you through its app marketplace, often at $50 to $200 per month per app",
          "Theme and storefront constraints: meaningful design and UX control requires either a developer working within Shopify's Liquid templating system or a costly headless Shopify setup that still keeps you on Shopify's infrastructure",
          "Checkout lock-in: Shopify controls the checkout page. Custom checkout flows, branded experiences, and non-standard purchase structures require Shopify Plus at $2,000 per month minimum",
          "Category restrictions: Shopify Payments does not support nutraceuticals, certain supplements, adult products, firearms accessories, high-ticket coaching, certain travel products, and dozens of other legitimate categories — forcing merchants into third-party processors and the transaction fee penalty that comes with them",
        ],
      },
      {
        type: "p",
        text: "For a merchant doing $500,000 per year in revenue, a 1.5 percent transaction fee is $7,500 annually paid directly to Shopify for the privilege of using a non-Shopify processor — before processing fees, app fees, or plan costs. At $2 million in revenue, that number is $30,000. It does not compound into anything. It just leaves.",
      },
      {
        type: "h3",
        text: "What Medusa.js Is",
      },
      {
        type: "p",
        text: "Medusa.js is an open-source headless commerce engine. It handles the backend of an e-commerce operation — product catalog, inventory, orders, fulfillment, customer data, promotions — through a set of APIs that any frontend can connect to. The storefront, the checkout, the customer account experience: all of it is yours to build however you want.",
      },
      {
        type: "p",
        text: "There are no transaction fees. There is no app marketplace where core functionality is sold back to you. There is no checkout page that Medusa controls. You own the infrastructure, the data, and the customer relationship in a way that a SaaS platform structurally cannot allow.",
      },
      {
        type: "p",
        text: "Medusa 2.0 introduced a modular architecture that makes the platform genuinely production-grade for complex merchant operations — multi-region pricing, advanced inventory management, flexible fulfillment, and a plugin ecosystem built around open standards rather than a proprietary marketplace.",
      },
      {
        type: "h3",
        text: "The Payment Problem — and Why Proficient Solves It",
      },
      {
        type: "p",
        text: "The most common objection to leaving Shopify is payments. Shopify Payments, for all its restrictions, is simple: it is already there, it is already set up, and the merchant does not have to think about it. Moving to Medusa means choosing a payment provider, integrating it, and getting the merchant account set up separately.",
      },
      {
        type: "p",
        text: "Proficient built a native Medusa.js payment provider plugin that routes transactions directly to Proficient's processing infrastructure. It installs via npm, handles the full transaction lifecycle, and requires no changes to the storefront or checkout UI.",
      },
      {
        type: "p",
        text: "More importantly: Proficient works with banking partners who can approve the merchant accounts Shopify Payments rejects — the ones paying transaction fees every month as a penalty. Moving from Shopify to Medusa with Proficient handling payments removes the transaction fee, removes the category restriction, and gives the merchant a processing infrastructure built around their business.",
      },
      {
        type: "h3",
        text: "The Benefits of Making the Move",
      },
      {
        type: "list",
        items: [
          "No platform transaction fees — 0.5 to 2 percent saved on every sale, compounding at scale",
          "Full checkout ownership — design, copy, flow, upsells, and purchase structure are entirely yours",
          "No category restrictions — Proficient underwrites the product categories Shopify Payments declines",
          "Storefront freedom — build in Next.js, Nuxt, Remix, or any frontend framework without a theme system imposing structure",
          "Direct payment infrastructure — one npm install connects Medusa to Proficient's processing infrastructure",
          "Better data ownership — customer, order, and transaction data lives in your infrastructure, not a platform you are renting",
          "Lower total cost at scale — Medusa is open source; the cost of infrastructure replaces the cost of platform fees rather than adding to them",
          "Access to business capital — Proficient's merchant accounts include access to capital tied directly to processing history, available to Medusa merchants on the same terms",
        ],
      },
      {
        type: "h3",
        text: "What the Migration Actually Looks Like",
      },
      {
        type: "p",
        text: "A Shopify-to-Medusa migration is a technical project, not a copy-paste. The backend data — products, customers, orders, inventory — migrates through standard export and import processes. The storefront is rebuilt in whatever frontend framework the merchant or their development team prefers. The payment integration is a single Proficient provider plugin.",
      },
      {
        type: "p",
        text: "The realistic scope for a mid-size merchant with an established catalog and customer base is four to twelve weeks of development work, depending on the complexity of the storefront and any custom functionality that was handled by Shopify apps. Proficient consults on the payment and infrastructure side of the migration — scoping the gateway architecture, setting up the merchant account, and ensuring the payment layer is live and tested before the storefront goes public.",
      },
      {
        type: "p",
        text: "The merchants for whom this makes the most sense are those who are already feeling the platform constraints: paying transaction fees, hitting checkout customization limits, operating in a restricted category, or approaching the revenue scale where the platform fees are a line item worth examining.",
      },
      {
        type: "h3",
        text: "When to Have This Conversation",
      },
      {
        type: "p",
        text: "The right time to evaluate a platform migration is before the cost of staying is obvious — not after years of transaction fees that could have funded the development work several times over. Merchants who do the math at $500,000 in annual revenue find the decision much easier than those who wait until $3 million and are calculating how much they have already paid.",
      },
      {
        type: "p",
        text: "Proficient offers a free consultation for merchants evaluating the move. We scope the payment infrastructure, advise on merchant account structure, and give an honest assessment of whether the migration economics make sense for the specific business — without selling a project that is not justified.",
      },
      {
        type: "p",
        text: "If you are processing on Shopify and want to understand what leaving the platform would actually cost and save, that is the conversation to start at info@proficient.tech.",
      },
    ],
  },
  {
    slug: "business-capital-for-payment-processing-merchants",
    title: "Your Sales History Is Already an Approval. You Just Haven't Used It Yet.",
    excerpt:
      "Cash flow gaps, equipment needs, inventory timing, hiring — the same problems slow every growing business down. If you are already processing payments with Proficient, you have something most borrowers spend months trying to prove: a live record of what your business actually earns.",
    date: "2026-07-23",
    readTime: "5 min read",
    category: "Finance",
    body: [
      {
        type: "p",
        text: "Every merchant hits the same walls. A seasonal spike is coming and inventory needs to be bought now. A piece of equipment breaks and the replacement cannot wait for a bank to schedule an underwriting call. A marketing campaign that would double customer acquisition is sitting on hold because the cash is not there yet. A new hire that would free up 20 hours a week goes unfilled because payroll is already tight.",
      },
      {
        type: "p",
        text: "These are not signs of a failing business. They are signs of a growing one. The problem is that traditional financing was not built for the way merchants actually operate — it was built for businesses that can wait weeks for an approval, survive a credit pull, and produce two years of audited financials on demand.",
      },
      {
        type: "p",
        text: "Proficient Business Capital is different because it starts from a different place entirely.",
      },
      {
        type: "h3",
        text: "The Problems Merchants Face Every Day",
      },
      {
        type: "p",
        text: "Before talking about capital, it helps to name what actually stops merchants from growing:",
      },
      {
        type: "list",
        items: [
          "Cash flow gaps between when expenses hit and when revenue arrives",
          "Equipment failures or upgrades that cannot wait for a slow approval process",
          "Marketing and customer acquisition campaigns that require upfront spend",
          "Inventory that needs to be purchased ahead of demand — before the sales exist to fund it",
          "Hiring and expansion that is ready to happen but the cash is not",
          "Bank timelines that turn a two-week opportunity into a missed one",
        ],
      },
      {
        type: "p",
        text: "None of these problems are signs of poor management. They are the normal friction of building a business in real time. The merchants who solve them faster grow faster.",
      },
      {
        type: "h3",
        text: "You Are Already Processing. That Data Already Exists.",
      },
      {
        type: "p",
        text: "If you are processing payments through Proficient, you are already generating the data that most lenders spend months trying to verify. Your sales volume, consistency, seasonality, and trajectory are not things you need to prove — they are things we can already see.",
      },
      {
        type: "p",
        text: "Business Capital uses that processing history to unlock funding without the paperwork, credit checks, or waiting periods that make bank loans impractical for merchants operating on real business timelines. The approval is not based on what a credit bureau says about you from three years ago. It is based on what your business is actually doing right now.",
      },
      {
        type: "h3",
        text: "How It Works",
      },
      {
        type: "p",
        text: "The process is designed to stay out of the way of running your business:",
      },
      {
        type: "list",
        items: [
          "Pre-approved offer in your portal — your loan amount is calculated from your actual sales history, not a generic formula",
          "Simple application — complete in just a few clicks, no credit checks, no lengthy paperwork",
          "Fast funding — accepted offers typically fund within 1 to 2 business days",
          "Automatic repayment — paid back as a percentage of your daily sales, so payments scale with revenue instead of hitting at a fixed date regardless of how business is going",
          "One simple fixed fee — no interest, no late fees, no compounding surprises",
        ],
      },
      {
        type: "h3",
        text: "When Merchants Use It",
      },
      {
        type: "p",
        text: "Business Capital tends to be most useful at specific moments in the business cycle:",
      },
      {
        type: "list",
        items: [
          "Seasonal peaks — buying inventory, staffing up, or running promotions before the revenue wave arrives",
          "Growth phases — opening a second location, adding a product line, or scaling a channel that is already working",
          "Equipment or infrastructure needs — replacing or upgrading tools that the business runs on",
          "After onboarding — new merchants who see early traction and want to move faster",
          "During account reviews — when expansion conversations naturally surface the capital question",
        ],
      },
      {
        type: "h3",
        text: "Capital That Fits How You Actually Run a Business",
      },
      {
        type: "p",
        text: "Traditional financing asks you to slow down so it can catch up. It requires documentation of what you have already done, evaluated through a process that takes longer than most business decisions have to wait.",
      },
      {
        type: "p",
        text: "Business Capital through Proficient is the opposite. Because the payment relationship already exists, the data already exists, and the underwriting can move at the speed the business actually requires. No disruption to operations. No invasive process. Just access to capital that is already tied to how well your business is performing.",
      },
      {
        type: "p",
        text: "If you are processing payments with Proficient and want to know what your pre-approved offer looks like, the conversation starts with your account team — or reach us directly at info@proficient.tech.",
      },
    ],
  },
  {
    slug: "commercial-finance-full-suite-proficient-lending-partners",
    title: "The Full Spectrum of Commercial Finance: What Proficient's Lending Partners Can Do",
    excerpt:
      "Most businesses know about bank loans. Far fewer know about the non-bank commercial financing options that cover the gaps — asset-based lines, factoring, purchase-order funding, equipment capital, and growth financing up to $40 million. Proficient's lending partners offer all of it.",
    date: "2026-07-08",
    readTime: "6 min read",
    category: "Finance",
    body: [
      {
        type: "p",
        text: "Bank financing is designed for businesses that already look like they do not need it: strong balance sheets, clean credit, predictable cash flow, and assets that fit a conventional underwriting box. The businesses that most need capital are often the ones that do not fit that profile.",
      },
      {
        type: "p",
        text: "Proficient's commercial finance partner network operates outside the bank model. Non-bank lenders with facilities ranging from $50,000 to $40 million, advance rates of 75% to 95% on eligible assets, same-day funding in certain cases, and no monthly minimums — structured around how businesses actually operate rather than how a bank wants them to look on paper.",
      },
      {
        type: "p",
        text: "Here is the full suite of what is available through our lending relationships.",
      },
      {
        type: "h3",
        text: "Asset-Based Revolving Lines of Credit",
      },
      {
        type: "p",
        text: "Senior-secured revolving facilities backed primarily by accounts receivable and inventory. Unlike a traditional term loan, a revolving line scales with the business — as receivables and inventory grow, the available credit grows with them. This is one of the most flexible structures available for businesses with strong asset bases but variable or seasonal revenue cycles.",
      },
      {
        type: "p",
        text: "Asset-based lending extends this further: flexible credit secured by a combination of receivables, inventory, and equipment. Businesses that carry multiple asset types can borrow against the full collateral pool rather than being limited to one category.",
      },
      {
        type: "h3",
        text: "Factoring",
      },
      {
        type: "p",
        text: "Factoring converts unpaid invoices into immediate working capital without taking on debt. A business sells its receivables to a lender at a discount and receives cash now rather than waiting 30, 60, or 90 days for customers to pay.",
      },
      {
        type: "p",
        text: "Proficient's lending partners offer the full range of factoring structures:",
      },
      {
        type: "list",
        items: [
          "Recourse factoring: the business retains credit risk if the customer does not pay",
          "Non-recourse factoring: the lender absorbs the credit risk on approved invoices",
          "International factoring: cross-border receivables financing for businesses with overseas customers",
          "Receivables management: collections, credit protection, and ongoing receivables administration as part of the facility",
        ],
      },
      {
        type: "p",
        text: "For businesses that invoice other businesses and carry significant outstanding receivables at any given time, factoring can replace a working capital loan entirely — turning the receivables ledger itself into a liquidity facility.",
      },
      {
        type: "h3",
        text: "Inventory Financing",
      },
      {
        type: "p",
        text: "For businesses where the asset is inventory rather than receivables, inventory financing uses eligible stock as collateral to fund operations. Retailers, distributors, and manufacturers that carry significant inventory between purchase and sale can borrow against that inventory rather than waiting for it to convert to cash through sales.",
      },
      {
        type: "h3",
        text: "Purchase-Order Financing",
      },
      {
        type: "p",
        text: "Purchase-order financing solves a specific problem: a business has a firm order from a creditworthy customer but does not have the cash to produce or source the product to fulfill it. The lender finances the cost of goods or production tied directly to the confirmed order, the order is fulfilled, and the lender is repaid when the customer pays.",
      },
      {
        type: "p",
        text: "This structure is purpose-built for businesses that win orders larger than their current working capital can support — manufacturers, importers, distributors, and product companies that need to close the gap between receiving an order and receiving payment.",
      },
      {
        type: "h3",
        text: "Equipment Financing",
      },
      {
        type: "p",
        text: "Equipment financing covers both directions: acquiring new assets and extracting capital from assets already owned. Structures include equipment leases and equipment-finance agreements for purchasing machinery, vehicles, technology, or other essential business equipment.",
      },
      {
        type: "p",
        text: "For businesses that own unencumbered equipment, sale-leaseback structures allow the business to monetize existing assets while retaining use of the equipment — converting a fixed asset into immediate working capital without disrupting operations.",
      },
      {
        type: "h3",
        text: "CPG+ Growth Capital",
      },
      {
        type: "p",
        text: "Consumer-product brands have specific capital needs that general commercial lenders often underserve: inventory-heavy balance sheets, long cash conversion cycles, seasonal demand patterns, and retail payment terms that can stretch 60 to 90 days. CPG+ growth capital is non-dilutive financing designed specifically for established consumer brands navigating exactly these dynamics.",
      },
      {
        type: "p",
        text: "This structure allows brands to fund growth — new SKUs, retail expansion, seasonal inventory builds — without giving up equity or taking on debt that does not fit the seasonality of the business.",
      },
      {
        type: "h3",
        text: "Industries Our Partners Work In",
      },
      {
        type: "p",
        text: "Non-bank commercial lenders are specifically suited to industries that conventional banks approach cautiously. Proficient's lending partners actively serve:",
      },
      {
        type: "list",
        items: [
          "Construction and contracting",
          "Staffing and professional employer organizations",
          "Transportation and logistics",
          "Manufacturing and distribution",
          "Ammunition and firearms accessories",
          "Cannabis and ancillary cannabis businesses",
          "Oilfield services and energy",
          "Professional services",
          "Consumer packaged goods",
          "Importers and exporters with international receivables",
        ],
      },
      {
        type: "p",
        text: "Many of these industries are either underserved or explicitly excluded by traditional bank underwriting. Non-bank commercial finance was built for this territory.",
      },
      {
        type: "h3",
        text: "What the Structure Looks Like",
      },
      {
        type: "p",
        text: "Facilities range from $50,000 for smaller working-capital needs up to $40 million for established middle-market businesses. Advance rates on eligible receivables typically run from 75% to 95%, depending on the quality of the receivables and the structure of the facility. Factoring rates generally fall between 1.5% and 3% per 30 days depending on the transaction. Same-day funding is available in qualifying situations, and facilities are structured without monthly minimums that penalize businesses for variable draw patterns.",
      },
      {
        type: "p",
        text: "The right structure depends on what the business needs the capital for, what assets it has to secure the facility, and how the repayment interacts with actual cash flow timing. Proficient's role is to match the business to the right structure and the right lender — not to fit every situation into the same product.",
      },
      {
        type: "p",
        text: "If your business has been told it does not qualify for conventional financing, or if the products a bank offers simply do not fit how your business operates, that is exactly the situation our commercial finance network is designed for. Reach out to start the conversation.",
      },
    ],
  },
  {
    slug: "medusa-2-17-2-async-payments-pending-authorization",
    title: "Medusa 2.17.2 Just Made Async Payment Methods First-Class. Here's Why Marketplace Builders Should Care.",
    excerpt:
      "Medusa's 2.17.2 release shipped native support for asynchronous payment methods built around a new pending_authorization status. If you're building a marketplace, selling B2B, or serving markets where bank-based payments dominate — this is the release that removes a wall people have been climbing over for two years.",
    date: "2026-07-08",
    readTime: "6 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Medusa's 2.17.2 release (July 1, 2026) shipped something that looks like a small changelog line and is actually a structural change to how money can move through a Medusa store: native support for asynchronous payment methods, built around a new pending_authorization payment status.",
      },
      {
        type: "p",
        text: "If you only ever take cards, you can skip this one. If you're building a marketplace, selling B2B, or serving customers in markets where bank-based payments dominate — this is the release that removes a wall people have been climbing over for two years.",
      },
      {
        type: "h3",
        text: "The Problem It Solves",
      },
      {
        type: "p",
        text: "Card payments are synchronous. The customer confirms, the processor answers in about two seconds, and the checkout knows immediately whether it can place the order. Medusa's payment lifecycle was built around that assumption: a payment session moves from pending to authorized in one request, and the order is created on the far side of authorization.",
      },
      {
        type: "p",
        text: "A large share of real-world payment methods do not work that way. ACH debits in the US take one to three business days to settle and can fail days after they are initiated. SEPA Direct Debit in Europe behaves similarly. Bank transfers, Pix-style push payments, boleto-style vouchers, and payment links all share the same shape: the customer commits at checkout, but confirmation arrives later, out-of-band, via a webhook from the provider.",
      },
      {
        type: "p",
        text: "Until now, Medusa had no intermediate state between processing and authorized. There was no sanctioned way to say this payment is legitimately in flight — create the order and confirm it later. Teams that needed async methods ended up forking the payment workflows, abusing manual-capture semantics, or building shadow order states outside the core — all of which meant every Medusa upgrade became a merge-conflict negotiation.",
      },
      {
        type: "h3",
        text: "What Actually Changed",
      },
      {
        type: "p",
        text: "2.17.2 introduces a pending_authorization status that a payment provider can return during authorization. When it does, Medusa allows the order to be created before the payment is authorized, and the authorization confirmation flows in later through the provider's webhook handling. The support runs through the Payment module, the core checkout workflows, the first-party Stripe provider, the JS SDK, and the admin dashboard — so the deferred state is visible and handled consistently everywhere an order's payment status matters.",
      },
      {
        type: "p",
        text: "Two design choices are worth appreciating. First, it is opt-in at the provider level: a payment provider that never returns pending_authorization behaves exactly as before, so nothing breaks for existing integrations. Second, it puts the async decision where it belongs — in the provider, which is the only component that actually knows whether a given payment method confirms synchronously or not.",
      },
      {
        type: "h3",
        text: "It Unlocks the High-Ticket Segment",
      },
      {
        type: "p",
        text: "The economics of async rails are the whole point. Card processing costs roughly 2.9% plus 30 cents; ACH typically costs a fraction of a percent, often capped at a few dollars. On an $80 consumer order, nobody cares. On a $12,000 B2B wholesale order, the difference is real margin — and B2B buyers frequently prefer bank debit because it maps to how their accounts-payable process already works. B2B commerce on headless platforms has been growing fast; the payment rail that segment wants was the one Medusa could not cleanly support until this release.",
      },
      {
        type: "h3",
        text: "It Changes the Risk Model — and That's an Operations Problem",
      },
      {
        type: "p",
        text: "With cards, payment failure happens before the order exists. With async methods, failure happens after — an ACH debit can return unpaid (insufficient funds, closed account, disputed authorization) days later, when the order is already in your fulfillment pipeline. Supporting pending_authorization at the platform level is necessary but not sufficient: you still need policy.",
      },
      {
        type: "list",
        items: [
          "When do you reserve inventory — on authorization or on capture?",
          "Do you gate fulfillment on capture, or ship on pending authorization?",
          "What is your dunning flow when a debit bounces?",
          "Who eats the loss on a marketplace — the platform or the vendor?",
        ],
      },
      {
        type: "p",
        text: "These are underwriting and treasury questions wearing an engineering costume, and they are exactly the questions that separate we integrated a gateway from we built a payments operation.",
      },
      {
        type: "h3",
        text: "For Marketplaces, It Compounds",
      },
      {
        type: "p",
        text: "Marketplace payments already involve split funds, platform fees, and vendor payout timing. Add async methods and you get a new question: when a $10,000 ACH order is pending authorization, when does the vendor's share become payable? The safe answer — hold transfers until the debit clears — requires your split-payment logic and your payment-status logic to talk to each other.",
      },
      {
        type: "p",
        text: "Platforms that get this right can offer vendors something genuinely differentiated: low-fee, high-ticket bank payments without eating the return risk blindly. That is a meaningful competitive advantage in B2B and wholesale marketplace categories where payment cost is a real line item.",
      },
      {
        type: "h3",
        text: "If You Maintain a Payment Provider (or Plan To)",
      },
      {
        type: "p",
        text: "The upgrade path for provider authors is pleasantly small. Your authorization path returns pending_authorization for payment method types that confirm out-of-band, and your webhook handler maps the provider's confirmation event to the authorized action when it lands. Card-only providers can ignore the feature entirely.",
      },
      {
        type: "p",
        text: "If you are building against the release, note one adjacent detail: 2.17.0 shipped a worker-mode startup regression, so target 2.17.1 or later — practically, just go straight to 2.17.2.",
      },
      {
        type: "p",
        text: "We are building in this space ourselves: our open-source Stripe Connect onboarding and split-payments plugin for Medusa v2 targets 2.17.2, with async method support (ACH and SEPA via pending_authorization) on the near-term roadmap precisely because of this release.",
      },
      {
        type: "h3",
        text: "The Bigger Signal",
      },
      {
        type: "p",
        text: "Platform maturity in commerce tends to follow the same arc: first the catalog, then the checkout, then the money movement — and the money movement is always last because it is the hardest to abstract. Medusa adding a deferred authorization state to its core is a signal that the platform is graduating from cards work to payments infrastructure, the layer where marketplaces, B2B, and regional payment methods live.",
      },
      {
        type: "p",
        text: "That layer is also where most teams underestimate the work. The status enum is the easy part; the underwriting, onboarding, fee logic, and failure handling around it are where projects stall.",
      },
      {
        type: "p",
        text: "Proficient builds payment infrastructure for headless commerce — gateway integrations, merchant underwriting and KYB onboarding, split payments, and PayFac architecture on Medusa and adjacent platforms. If you are wrestling with async payments, marketplace splits, or vendor onboarding, reach out at proficient.tech.",
      },
    ],
  },
  {
    slug: "medusa-js-payment-partner-proficient",
    title: "Medusa.js Commerce Deserves a Payment Partner That Builds Too",
    excerpt:
      "Medusa.js gives merchants full ownership of their commerce stack. But the payment layer is where that control usually ends. Proficient changes that — with a direct plugin, direct underwriting, and infrastructure that scales with what merchants are actually building.",
    date: "2026-06-20",
    readTime: "5 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Medusa.js gives merchants something most commerce platforms do not: genuine ownership of the stack. Custom storefront, custom admin, custom data, custom workflows. The platform is built for teams that do not want to be constrained by what someone else decided commerce should look like.",
      },
      {
        type: "p",
        text: "But payment infrastructure has historically been the exception to that ownership. Even on a fully custom Medusa build, most merchants end up routing through Stripe — which means accepting Stripe's risk filters, Stripe's pricing, Stripe's approval logic, and Stripe's definition of which businesses are allowed to process.",
      },
      {
        type: "p",
        text: "Proficient changes that. A direct Medusa.js payment provider plugin connects to Proficient's own processing infrastructure, and the merchant's payment layer becomes as configurable and controllable as the rest of their stack.",
      },
      {
        type: "h3",
        text: "Who the Proficient and Medusa.js Partnership Is Built For",
      },
      {
        type: "p",
        text: "Not every Medusa merchant needs to move off Stripe. But several categories consistently hit friction that a direct processing relationship resolves:",
      },
      {
        type: "list",
        items: [
          "High-risk product categories — nutraceuticals, telehealth, supplements, adult content, travel, and others that Stripe flags or terminates without warning",
          "High-volume merchants whose interchange costs warrant direct rate negotiation rather than standard gateway markup",
          "Subscription and recurring businesses with trial-to-paid structures and elevated cancellation or refund rates",
          "Marketplaces and multi-vendor platforms that need split payment logic and per-seller risk tracking",
          "B2B merchants running invoice-based or net-terms payment workflows",
          "International merchants needing multi-currency routing and cross-border settlement optimization",
          "Agencies and platform builders creating white-label commerce experiences for clients who need their own payment identity",
        ],
      },
      {
        type: "h3",
        text: "What a Direct Integration Unlocks",
      },
      {
        type: "p",
        text: "When Proficient is the payment provider in a Medusa build, the merchant gets more than a working checkout. They get a processing relationship that is aligned to their actual business:",
      },
      {
        type: "list",
        items: [
          "Transactions route directly to Proficient's processing infrastructure — built for low latency and direct risk evaluation",
          "Authorization decisions are made by underwriters who know the business model, not by an automated matrix calibrated for low-risk averages",
          "Routing logic is configurable at the processor level — optimized for approval rate, cost, or category-specific performance",
          "The full transaction lifecycle (authorization, capture, void, refund) is handled by the same relationship — not split across a gateway and a processor",
          "No per-transaction gateway fee on top of interchange and processing margin",
        ],
      },
      {
        type: "h3",
        text: "Approval Rates Are a Revenue Problem",
      },
      {
        type: "p",
        text: "One of the fastest places the Proficient integration pays for itself is authorization rate improvement. Gateway-layer processors apply their own approval filters before the transaction reaches the card network — which means a legitimate order can fail not because the customer's bank declined it, but because the processor's risk layer flagged the transaction type.",
      },
      {
        type: "p",
        text: "With Proficient, routing decisions are made at the processor level with direct acquiring relationships calibrated to the merchant's specific transaction profile. Higher approval rates on legitimate orders translate directly to revenue — and for high-volume Medusa merchants, even small percentage improvements compound quickly.",
      },
      {
        type: "h3",
        text: "Chargeback Defense Connected to the Transaction",
      },
      {
        type: "p",
        text: "When chargebacks happen on a Stripe integration, the dispute data lives in Stripe. The merchant has to pull it manually and build their defense from a system that is separate from their Medusa order data. When Proficient is the processor, chargeback data connects directly to the transaction record — the processing relationship owns both the authorization and the dispute.",
      },
      {
        type: "p",
        text: "That connection matters for merchants in categories with elevated chargeback exposure, for Medusa merchants running subscription businesses, and for anyone building a multi-vendor marketplace where dispute patterns need to be tracked at the seller level and fed back into underwriting decisions.",
      },
      {
        type: "h3",
        text: "Capital Access for Medusa Merchants That Are Scaling",
      },
      {
        type: "p",
        text: "Merchants running meaningful volume through Proficient have access to commercial finance relationships that come with the processing partnership. Revenue-based financing, working capital, equipment lending, and lines of credit can be structured around actual processing data rather than backward-looking financials.",
      },
      {
        type: "p",
        text: "For Medusa merchants that are scaling — adding product categories, entering new markets, building out fulfillment infrastructure, or acquiring inventory ahead of a peak season — having capital access through the same relationship as payment infrastructure removes a friction point that usually requires starting an entirely separate conversation with an unrelated lender.",
      },
      {
        type: "h3",
        text: "White-Label for Agencies Building on Medusa",
      },
      {
        type: "p",
        text: "Medusa.js is a common foundation for agencies and platform builders creating commerce experiences under a client's brand. Proficient's white-label processing works the same way: the client's checkout, the client's domain, the client's brand — with Proficient operating the gateway and banking infrastructure behind it.",
      },
      {
        type: "p",
        text: "For agencies building on Medusa, this means offering clients a complete commerce stack that includes payment infrastructure — without depending on a consumer-facing gateway that can terminate the account without notice, without explanation, and without regard for the agency's relationship with the client.",
      },
      {
        type: "h3",
        text: "The Plugin Is the Starting Point",
      },
      {
        type: "p",
        text: "The Proficient Medusa payment provider installs via npm, registers in the Medusa config, and handles authorization, capture, void, and refund without requiring changes to the storefront or checkout UI. It is designed to drop into an existing Medusa build with minimal friction.",
      },
      {
        type: "p",
        text: "But the plugin is just the entry point. What comes with it — the underwriting relationship, the processing infrastructure, the capital access, the chargeback defense, and the white-label capability — is the part that makes Medusa commerce genuinely ownable at every layer.",
      },
      {
        type: "p",
        text: "If you are building on Medusa and want payment infrastructure that matches the quality of the rest of your stack, that is the conversation Proficient is built for.",
      },
    ],
  },
  {
    slug: "protecting-your-business-proficients-holistic-view",
    title: "Protection Isn't a Product. It's a System.",
    excerpt:
      "Most businesses assemble a patchwork of solutions — a fraud tool here, a processor there, a lender somewhere else. The gaps between those solutions are where revenue is lost. Proficient is built to close them.",
    date: "2026-06-20",
    readTime: "5 min read",
    category: "Strategy",
    body: [
      {
        type: "p",
        text: "Most businesses treat payment protection as a checklist — add a fraud tool, pick a processor, find a lender when needed. Each solution solves a narrow problem. None of them talk to each other.",
      },
      {
        type: "p",
        text: "The gaps between point solutions are where revenue quietly disappears: a fraud tool that does not share data with the gateway, a processor that does not understand the business model, a chargeback that could have been defended but was not because nobody owned it.",
      },
      {
        type: "p",
        text: "Proficient was built around a different belief: that protecting a business requires seeing the whole picture, not just one corner of it.",
      },
      {
        type: "h3",
        text: "The Patchwork Problem",
      },
      {
        type: "p",
        text: "When protection is fragmented across vendors, each vendor optimizes for their own metric — not for the health of the business as a whole. The fraud tool optimizes for declined transactions. The processor optimizes for approved volume. The dispute manager optimizes for response rates. None of them share context.",
      },
      {
        type: "p",
        text: "The result is a business that is technically covered at every layer but genuinely protected at none of them — because no single partner has the visibility to see how one layer is affecting the others.",
      },
      {
        type: "h3",
        text: "Three Pillars, One Partner",
      },
      {
        type: "p",
        text: "Proficient operates across three areas that most businesses treat as separate relationships:",
      },
      {
        type: "list",
        items: [
          "Payments — custom payment gateways, processing infrastructure, and merchant account placement across every category including high-risk",
          "Technology — payment software, platform integrations, gateway architecture, routing logic, and the tooling built around the processing relationship",
          "Finance — commercial capital access across working capital, equipment financing, revenue-based lending, merchant cash advances, lines of credit, invoice factoring, and SBA programs",
        ],
      },
      {
        type: "p",
        text: "When all three operate under one relationship, information flows between them. Processing data informs capital underwriting. Underwriting alignment improves approval rates. Fraud signals from transactions inform post-purchase risk decisions. The whole system is more accurate than any of its parts in isolation.",
      },
      {
        type: "h3",
        text: "Fraud Prevention That Sees the Full Lifecycle",
      },
      {
        type: "p",
        text: "Most fraud tools see the checkout moment and nothing else. Proficient's view of fraud prevention extends across the full transaction lifecycle — before the sale, during the sale, and after the sale — because that is where fraud actually lives today.",
      },
      {
        type: "p",
        text: "Pre-transaction controls, checkout optimization, post-purchase claims intelligence, chargeback defense, and returns abuse detection are not separate functions. They are one connected system. A business that manages all of them from one vantage point has a significant advantage over one that handles each in isolation.",
      },
      {
        type: "h3",
        text: "Underwriting That Knows the Business",
      },
      {
        type: "p",
        text: "One of the most common failure points in payment relationships is misaligned underwriting — a merchant account approved for a business model the processor does not actually understand, or a capital product sized for the wrong repayment structure.",
      },
      {
        type: "p",
        text: "Because Proficient connects merchants with banking partners whose decisions are based on how the business actually operates — not on how it fits into a risk matrix built for someone else — the alignment produces better approval rates, more stable accounts, and capital structures that fit the actual cash flow.",
      },
      {
        type: "h3",
        text: "Capital That Connects to Processing",
      },
      {
        type: "p",
        text: "Access to capital through a relationship that already knows your processing history is a different experience from applying to a lender cold. The data is already there — revenue volume, seasonality, transaction consistency, chargeback exposure. The underwriting conversation is faster and the sizing is more accurate.",
      },
      {
        type: "p",
        text: "For businesses that are growing, expanding into new categories, or managing cash flow gaps between revenue cycles, having capital access wired into the same relationship as payment infrastructure removes a significant coordination burden.",
      },
      {
        type: "h3",
        text: "What a Holistic Partner Actually Changes",
      },
      {
        type: "list",
        items: [
          "One relationship that understands how the business model, processing setup, fraud exposure, and capital needs interact",
          "Fraud decisions informed by transaction history, not just rule sets",
          "Underwriting aligned to the actual business, not a generic risk category",
          "Capital access that uses live processing data rather than backward-looking financials",
          "Post-purchase protection that connects to pre-transaction controls",
          "A processor that can grow with the business without requiring a new relationship at every inflection point",
        ],
      },
      {
        type: "p",
        text: "Patchwork solutions create patchwork protection. The gaps are invisible until they cost something.",
      },
      {
        type: "p",
        text: "Proficient is built for businesses that want a partner with the full picture — one that sees payments, technology, fraud, capital, and underwriting as a single system rather than a list of separate problems.",
      },
      {
        type: "p",
        text: "If your current setup requires you to manage multiple vendors to cover what should be one relationship, that is the conversation we are built for.",
      },
    ],
  },
  {
    slug: "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle",
    title: "Fraud Doesn't End at Checkout",
    excerpt:
      "For many merchants, fraud prevention begins and ends at checkout. In reality, that is often where a different kind of fraud begins — and why revenue protection has to extend before, during, and after the sale.",
    date: "2026-06-20",
    readTime: "7 min read",
    category: "Strategy",
    body: [
      {
        type: "p",
        text: "For many merchants, fraud prevention still begins and ends at checkout. The transaction is approved, the order ships, and the assumption is that the risk has passed. In reality, that is often where a different kind of fraud begins.",
      },
      {
        type: "p",
        text: "Modern commerce fraud is no longer limited to stolen cards and fake identities. It now extends into returns abuse, false claims, chargebacks, friendly fraud, refund manipulation, reseller abuse, and policy exploitation. In other words, a merchant can win the transaction and still lose the revenue.",
      },
      {
        type: "p",
        text: "That is why revenue protection cannot be viewed as a single fraud tool at checkout. It has to be approached as a full lifecycle strategy — one that protects the business before the sale, during the sale, and after the sale.",
      },
      {
        type: "h3",
        text: "The Old View of Fraud Is Too Narrow",
      },
      {
        type: "p",
        text: "Traditional fraud prevention has focused almost entirely on the payment event itself:",
      },
      {
        type: "list",
        items: [
          "Is the card stolen?",
          "Does AVS match?",
          "Does the billing address look risky?",
          "Is the transaction likely to chargeback immediately?",
        ],
      },
      {
        type: "p",
        text: "Those checks still matter, but they only address one part of the problem. Fraud today often shows up after the order has already been accepted and fulfilled. Merchants are increasingly dealing with customers — or organized bad actors — who know how to exploit return policies, file false item-not-received claims, abuse warranties, or dispute legitimate purchases with their bank.",
      },
      {
        type: "p",
        text: "This creates a dangerous blind spot. A merchant may believe they have strong fraud controls because they are blocking suspicious orders, while margin is quietly being lost through post-purchase abuse.",
      },
      {
        type: "h3",
        text: "Fraud Has Moved Beyond the Checkout Page",
      },
      {
        type: "p",
        text: "The ecommerce and retail landscape has changed. Fraud is no longer just about preventing unauthorized transactions. It is also about identifying and limiting behavior that erodes revenue after the payment clears. Common examples include:",
      },
      {
        type: "h3",
        text: "Friendly Fraud and Chargeback Abuse",
      },
      {
        type: "p",
        text: "A legitimate customer receives the product, keeps it, and then disputes the charge anyway. Sometimes it is confusion. Sometimes it is opportunistic abuse. Either way, the merchant can lose the product, the revenue, the shipping cost, and incur chargeback fees on top of it.",
      },
      {
        type: "h3",
        text: "Return and Refund Abuse",
      },
      {
        type: "p",
        text: "Customers may wear, use, or resell products and then return them outside the spirit of the policy. Others repeatedly buy multiple versions of an item with the intent to send most of them back, creating significant operational and margin drag. In higher-risk cases, merchants face empty-box returns, item swaps, or false damage claims.",
      },
      {
        type: "h3",
        text: "Policy Gaming",
      },
      {
        type: "p",
        text: "Bad actors often learn exactly how a merchant's support, warranty, exchange, or refund process works and then exploit it. If a business has generous policies but no visibility into repeat abuse patterns, those policies can become a liability rather than a growth lever.",
      },
      {
        type: "h3",
        text: "False Claims After Fulfillment",
      },
      {
        type: "p",
        text: "Item never arrived. The box was empty. The product was damaged. Some of these claims are legitimate and need to be handled well. Some are not. The problem is that merchants who lack post-purchase risk intelligence are often forced to make expensive decisions with incomplete information.",
      },
      {
        type: "h3",
        text: "The Real Cost of Fraud Is Larger Than the Chargeback",
      },
      {
        type: "p",
        text: "When merchants think about fraud, they often focus on direct payment loss. But the real cost is much broader. Fraud and abuse create downstream damage across the business:",
      },
      {
        type: "list",
        items: [
          "Lost product and lost revenue",
          "Chargeback fees and dispute overhead",
          "Increased refund volume",
          "Shipping and restocking costs",
          "Higher customer support burden",
          "Lower team efficiency",
          "Increased processor scrutiny and risk exposure",
          "Reduced margins and weaker retention economics",
        ],
      },
      {
        type: "p",
        text: "This is why fraud prevention should not be isolated inside a checkout tool or treated as a narrow risk function. It directly affects profitability, customer experience, operational workload, and long-term merchant health.",
      },
      {
        type: "h3",
        text: "Revenue Protection Requires a Full Lifecycle Approach",
      },
      {
        type: "p",
        text: "At Proficient, we believe merchants need to think about fraud and revenue protection as a connected system rather than a one-time event. The strongest strategy protects revenue across three stages.",
      },
      {
        type: "h3",
        text: "Before the Sale: Prevent Bad Transactions Before They Happen",
      },
      {
        type: "p",
        text: "Revenue protection starts before an order is ever placed. This is where the foundation matters most: merchant setup, payment infrastructure, underwriting alignment, fraud controls, and clear operational policies. The goal is to reduce preventable risk without damaging conversion. That includes:",
      },
      {
        type: "list",
        items: [
          "Structuring payment flows correctly",
          "Using fraud tools and rules that fit the business model",
          "Reducing unnecessary false declines",
          "Building clear policies around shipping, returns, and exchanges",
          "Making sure the merchant account and acquiring setup can support the business long term",
        ],
      },
      {
        type: "p",
        text: "This stage is about creating the right operating environment. A merchant with poor payment infrastructure or weak pre-transaction controls will often feel the effects later in the form of disputes, losses, and processor pressure.",
      },
      {
        type: "h3",
        text: "During the Sale: Optimize Approval, Detect Risk, and Preserve Good Orders",
      },
      {
        type: "p",
        text: "The checkout moment is still critical. Merchants need to identify truly bad transactions while preserving legitimate sales. Overly aggressive fraud settings block good customers; overly permissive settings let bad orders through. During the sale, revenue protection means:",
      },
      {
        type: "list",
        items: [
          "Screening for fraud signals without killing conversion",
          "Optimizing payment routing and acceptance",
          "Reducing false declines",
          "Using human review or layered decisioning where needed",
          "Capturing the right transaction data for downstream dispute defense",
        ],
      },
      {
        type: "p",
        text: "This is not just about stopping fraud. It is about maximizing good revenue while controlling avoidable loss.",
      },
      {
        type: "h3",
        text: "After the Sale: Protect Revenue from Returns Abuse, Claims, and Friendly Fraud",
      },
      {
        type: "p",
        text: "This is the stage too many merchants underinvest in — and where a growing amount of revenue is lost. Post-purchase revenue protection means watching what happens after the payment is approved:",
      },
      {
        type: "list",
        items: [
          "Are there repeat refund abusers?",
          "Are certain customers or order patterns tied to chargebacks?",
          "Are false item-not-received claims increasing?",
          "Are return policies being exploited by repeat offenders?",
          "Are exchanges being used strategically to preserve revenue instead of defaulting to refunds?",
        ],
      },
      {
        type: "p",
        text: "A merchant that lacks visibility here may think they have a fraud problem at checkout when the real issue is happening in returns, support, and disputes. The best merchants are now treating post-purchase operations as a core part of risk management. They understand that customer experience and fraud prevention are no longer separate functions. They overlap.",
      },
      {
        type: "h3",
        text: "Customer Experience and Fraud Prevention Are Now Connected",
      },
      {
        type: "p",
        text: "Fraud prevention used to be viewed as a gatekeeper function, while customer experience was viewed as a growth function. In reality, merchants need both working together.",
      },
      {
        type: "p",
        text: "A merchant that blocks too many legitimate customers creates friction and loses sales. A merchant that makes returns or support painful damages loyalty. But a merchant that gives away refunds, accepts abusive claims, and overlooks repeat policy abuse will slowly erode margin.",
      },
      {
        type: "p",
        text: "The answer is not to become more aggressive across the board. It is to become more intelligent. Merchants need better visibility into who they are serving, how customers behave over time, and where abuse is actually occurring. That means connecting payment performance, fraud signals, chargeback patterns, support behavior, returns data, and operational policies into a more complete picture.",
      },
      {
        type: "h3",
        text: "The Future of Fraud Prevention Is Revenue Protection",
      },
      {
        type: "p",
        text: "The merchants that win over the next several years will not be the ones that simply add another checkout fraud filter. They will be the ones that understand revenue protection as an operating discipline. That means asking bigger questions:",
      },
      {
        type: "list",
        items: [
          "How do we stop bad transactions before they happen?",
          "How do we increase approval rates without increasing fraud?",
          "How do we reduce false declines and preserve legitimate revenue?",
          "How do we limit chargebacks and friendly fraud?",
          "How do we prevent returns, claims, and refund abuse from draining margin?",
          "How do we create a better customer experience while still protecting the business?",
        ],
      },
      {
        type: "p",
        text: "Those questions cannot be answered by one tool alone. They require the right payment infrastructure, the right risk controls, the right post-purchase processes, and the right strategic partner.",
      },
      {
        type: "h3",
        text: "Final Thoughts",
      },
      {
        type: "p",
        text: "Fraud does not end when a payment is approved. In many cases, it has only changed form.",
      },
      {
        type: "p",
        text: "If merchants want to protect revenue in today's environment, they need to stop viewing fraud as a checkout problem and start treating it as a full customer-lifecycle challenge. That means protecting the business before the sale, during the sale, and after the sale.",
      },
      {
        type: "p",
        text: "At Proficient, that is how we think about revenue protection. It is not just about blocking bad transactions. It is about helping merchants build stronger payment infrastructure, improve approval performance, reduce losses, and keep more of the revenue they earn.",
      },
      {
        type: "p",
        text: "Because in modern commerce, the sale is only the beginning of the risk — and protecting revenue requires seeing the full picture.",
      },
    ],
  },
  {
    slug: "commercial-finance-capital-lending-fuel-your-business",
    title: "Adding Fuel to Growth: Capital Lending in Many Forms for the Businesses We Process",
    excerpt:
      "Access to capital is not a separate conversation from payment processing — it is a natural extension of it. Proficient connects businesses to commercial finance partners across every lending category, because growth requires more than a gateway.",
    date: "2026-06-18",
    readTime: "5 min read",
    category: "Finance",
    body: [
      {
        type: "p",
        text: "Every business that processes payments has a cash flow story. Revenue comes in, expenses go out, and somewhere in between sits the capital needed to hire, expand, purchase equipment, manage inventory, or bridge a slow season. Most businesses treat the payment processor and the lending conversation as two entirely separate relationships. They do not have to be.",
      },
      {
        type: "p",
        text: "Proficient works with a network of commercial finance lenders across every major lending category. Because we see the cash flow directly through processing, the businesses we work with are positioned to access capital faster, with better context behind the application, and in the form that actually fits how their business operates.",
      },
      {
        type: "h3",
        text: "Why payment processors and capital belong in the same conversation",
      },
      {
        type: "p",
        text: "A lender evaluating a business application is trying to answer one question: can this business repay? Processing data answers that question more directly than a tax return or a balance sheet. Revenue volume, transaction consistency, seasonality patterns, and chargeback ratios tell a complete story about how a business actually performs — not just how it looked at year-end.",
      },
      {
        type: "p",
        text: "When the processor and the lender are working from the same data, the underwriting conversation is faster and the approval is more accurately sized to what the business can actually support. That is the advantage of sourcing capital through a relationship that already knows your numbers.",
      },
      {
        type: "h3",
        text: "The forms capital takes",
      },
      {
        type: "p",
        text: "Different business needs call for different capital structures. Proficient connects businesses to lenders across all of the following:",
      },
      {
        type: "list",
        items: [
          "Working capital loans — short-term funding for payroll, inventory, and operational gaps between revenue cycles",
          "Revenue-based financing — capital repaid as a percentage of monthly revenue, sized to cash flow rather than a fixed schedule",
          "Equipment financing and leasing — dedicated funding for machinery, technology, vehicles, or infrastructure with the asset itself as collateral",
          "Merchant cash advances — lump-sum advances repaid through a portion of daily card volume, available quickly with minimal documentation",
          "Business lines of credit — revolving access to capital drawn as needed, ideal for businesses with variable or seasonal cash flow",
          "Invoice factoring — immediate liquidity against outstanding receivables, converting unpaid invoices into working capital without waiting on customer payment cycles",
          "SBA-backed programs — government-supported lending for qualified businesses seeking longer terms and lower rates for expansion or acquisition",
          "Commercial real estate financing — purchase, refinance, or construction funding for businesses investing in their physical footprint",
        ],
      },
      {
        type: "h3",
        text: "Matching the capital to the need",
      },
      {
        type: "p",
        text: "The wrong type of capital is expensive even when the rate looks right. A business that takes a 24-month term loan to solve a 90-day cash flow gap is paying interest on money it does not need for most of the loan period. A business that uses a revolving line to fund equipment it will use for seven years is refinancing that equipment every year.",
      },
      {
        type: "p",
        text: "Proficient's role is to match the structure to the actual need. We look at what the capital is for, how long it needs to last, how the repayment will interact with cash flow, and which lending partners have the appetite and the product for that specific situation. The goal is not to find any capital — it is to find the right capital.",
      },
      {
        type: "h3",
        text: "Capital for businesses that processing relationships already support",
      },
      {
        type: "p",
        text: "High-risk merchants, newer businesses, and operators in specialized industries are often told they do not qualify for conventional financing. The same factors that make a business harder to place with a standard processor — product category, revenue concentration, chargeback history — can create friction in a standard lending application.",
      },
      {
        type: "p",
        text: "Because Proficient already works in these categories on the processing side, our lending relationships extend into them as well. A merchant we process for has a documented cash flow history, a cleared underwriting relationship, and a processor that can speak to their business model. That context opens doors that a standalone lending application often cannot.",
      },
      {
        type: "p",
        text: "If you are a business that processes with Proficient — or one that is looking to — the capital conversation is available alongside the processing conversation. Growth requires more than a gateway. We can help with both.",
      },
    ],
  },
  {
    slug: "custom-payment-system-built-around-your-business",
    title: "Your Payment System Should Be Built for Your Business, Not Borrowed from Someone Else's",
    excerpt:
      "Off-the-shelf processors are built for the average merchant. If your business is not average — different pricing models, complex routing needs, high-risk categories, or platform-scale volume — the average solution will cost you.",
    date: "2026-06-18",
    readTime: "5 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "The default payment stack most businesses inherit was designed to onboard as many merchants as possible with as little friction as possible. That is not the same as being designed for your business. When your revenue model is subscription-based, your checkout is embedded in a platform you built, your customer base operates internationally, or your product category sits outside the standard risk matrix — the default stack starts showing its edges.",
      },
      {
        type: "p",
        text: "Proficient designs payment systems from the infrastructure up, built around what your business actually does rather than adapted from what a standard processor already offers.",
      },
      {
        type: "h3",
        text: "What off-the-shelf costs you",
      },
      {
        type: "p",
        text: "An off-the-shelf processor charges what it charges and routes how it routes. You get a merchant account, an API, and a rate schedule that was built for their margin, not yours. If you want a different routing path, a custom risk tolerance, a specific settlement window, or a gateway that integrates directly with software you built — you are working against the product instead of with it.",
      },
      {
        type: "p",
        text: "The cost shows up in basis points you cannot negotiate, authorization rates lower than they should be, development time spent working around API limitations, and eventual termination risk when your volume or category no longer fits the processor's appetite. A payment system that was never designed for your business will eventually make that clear.",
      },
      {
        type: "h3",
        text: "What designing for your business actually looks like",
      },
      {
        type: "p",
        text: "Building a payment system around a specific business starts with understanding what the business does — not at the product level, but at the transaction level. How does money move? Who initiates the payment? What triggers a refund? What does a dispute pattern look like for this category? What volume is expected in month one versus month twelve? What happens at peak?",
      },
      {
        type: "p",
        text: "From that picture, the architecture follows. Proficient builds across four layers that are configured specifically for each business relationship:",
      },
      {
        type: "list",
        items: [
          "Gateway architecture — custom routing logic, failover paths, and network selection based on your transaction profile and volume",
          "Underwriting parameters — risk tolerance and approval criteria set around your actual business model, not a category average",
          "Software and tooling — APIs, webhooks, dashboards, and reporting built to connect with your existing stack rather than requiring you to adapt to ours",
          "Banking lines — direct relationships with acquiring banks selected for your category, volume tier, and geographic footprint",
        ],
      },
      {
        type: "h3",
        text: "Business models that standard processors handle poorly",
      },
      {
        type: "p",
        text: "Some business models are structurally difficult for off-the-shelf processors to support well. Not because the businesses are problematic, but because the standard product was not designed with them in mind.",
      },
      {
        type: "list",
        items: [
          "Subscription and recurring billing businesses with trial-to-paid conversion structures and high cancellation rates",
          "Marketplaces and platforms that split payments across multiple sellers with variable payout timing",
          "High-ticket merchants in services, coaching, or professional categories where individual transaction size is well above standard averages",
          "High-risk verticals — nutraceuticals, telehealth, adult, travel, firearms accessories — where the standard processor relationship ends at the first chargeback spike",
          "Software platforms embedding payments as a feature inside a product they built and own",
          "International merchants processing in multiple currencies with cross-border settlement complexity",
        ],
      },
      {
        type: "p",
        text: "Each of these situations benefits from a payment system designed with the business model in mind from the start — not retrofitted into one that was built for someone else.",
      },
      {
        type: "h3",
        text: "The difference between configuration and architecture",
      },
      {
        type: "p",
        text: "Most processors offer some degree of configuration: you can adjust retry logic, set velocity limits, add descriptor text. Configuration works within the boundaries of the existing system. Architecture sets the boundaries.",
      },
      {
        type: "p",
        text: "When Proficient builds a payment system for a specific business, the routing decisions, the risk parameters, the settlement structure, and the software layer are all built for that business from the start. If the business changes — new product line, new geography, new volume tier — the system can change with it, because the team that built it is still running it.",
      },
      {
        type: "h3",
        text: "Starting the conversation",
      },
      {
        type: "p",
        text: "The starting point is not a form or a rate quote. It is a conversation about what your business does, where it is going, and what the current payment setup is costing you — in fees, in declined transactions, in development time, or in risk.",
      },
      {
        type: "p",
        text: "If you have outgrown the processor you started with, or if you are building something new and want the payment infrastructure designed correctly from the beginning, that is the conversation Proficient is built for.",
      },
    ],
  },
  {
    slug: "intelligent-returns-claims-portal-retain-revenue",
    title: "Intelligent Returns and Claims: Turning Post-Purchase Costs into Revenue",
    excerpt:
      "Most businesses treat returns and claims as damage control. The ones that win treat them as the last chance to keep a customer — and build a system that makes that the default outcome.",
    date: "2026-06-18",
    readTime: "5 min read",
    category: "Strategy",
    body: [
      {
        type: "p",
        text: "A customer who files a return or submits a claim has already made a decision: they are not satisfied with the outcome of the transaction. What happens next determines whether they become a repeat buyer or a chargeback.",
      },
      {
        type: "p",
        text: "Most returns and claims portals are built to process, not to retain. The merchant gets a refund request, issues the credit, and absorbs the loss. The customer gets their money back and buys from someone else. The only winner is the cost center that just grew.",
      },
      {
        type: "p",
        text: "An intelligent returns and claims system changes the goal. The objective is not to process the return faster. It is to make the exchange, the replacement, or the resolution so seamless that the customer sees no reason to go anywhere else.",
      },
      {
        type: "h3",
        text: "Why most post-purchase operations fail on revenue",
      },
      {
        type: "p",
        text: "The default returns flow treats every customer identically: submit a form, receive a label, wait for a refund. There is no differentiation between a first-time buyer who received a defective unit and a repeat customer with a history of high-value orders. There is no logic that asks whether this person might prefer an exchange over a refund, or whether a credit toward their next order would resolve the issue at a fraction of the cost.",
      },
      {
        type: "p",
        text: "That uniformity is expensive. A blanket refund issued to a customer who would have accepted an exchange at a lower cost is lost revenue. A claims process that routes every dispute to manual review is a staffing cost that scales with volume. A portal with no personalization is a churn machine.",
      },
      {
        type: "h3",
        text: "What an AI-driven portal does differently",
      },
      {
        type: "p",
        text: "Intelligent returns infrastructure reads the context of each request before presenting options. Order history, customer lifetime value, reason for return, product category, fulfillment data, and prior claim history all feed a decision layer that determines what resolution to offer first.",
      },
      {
        type: "list",
        items: [
          "High-value repeat customers are routed to instant exchange or credit options before a refund is presented",
          "First-time buyers with defective-unit claims receive proactive replacement offers with no return required",
          "Customers flagged for return abuse patterns are handled through manual review rather than instant approval",
          "Reason codes are parsed to surface fulfillment issues before they generate a second wave of returns",
          "Every resolution path is tracked for downstream revenue impact, not just cost reduction",
        ],
      },
      {
        type: "p",
        text: "The result is a portal that behaves differently for different customers — not because the rules are arbitrary, but because the data supports a better outcome for both sides.",
      },
      {
        type: "h3",
        text: "Turning refunds into exchanges",
      },
      {
        type: "p",
        text: "A refund ends the relationship. An exchange continues it. The gap between those two outcomes is almost always a UX problem: the customer defaults to refund because that option is presented first, is easiest to complete, and requires the least decision-making.",
      },
      {
        type: "p",
        text: "An intelligent portal reverses the default. It surfaces exchange options with pre-populated alternatives based on what the customer originally bought, offers instant credit that does not require a return shipment for lower-cost items, and makes the exchange path faster than the refund path. When the path of least resistance leads to a retained order, more customers take it.",
      },
      {
        type: "h3",
        text: "Claims as a trust signal",
      },
      {
        type: "p",
        text: "A claim — damage in transit, missing item, wrong product — is a moment of high emotional investment for the customer. They are not just dissatisfied. They are waiting to find out whether the business will do the right thing without making them fight for it.",
      },
      {
        type: "p",
        text: "Businesses that resolve claims quickly, without friction, and without requiring the customer to prove their case three times, create loyalty that a discount code never could. The customer remembers that the problem was fixed, not that the problem happened. That memory is worth more than the cost of the replacement.",
      },
      {
        type: "p",
        text: "Automating that resolution — instant approval for claims under a defined threshold, pre-authorized replacements for documented carrier issues, real-time status updates — removes the friction that turns a minor incident into a chargeback or a negative review.",
      },
      {
        type: "h3",
        text: "From cost center to profit driver",
      },
      {
        type: "p",
        text: "Post-purchase operations become a profit driver when three things are true: the resolution cost is lower than a refund for most customers, the retained customer spends again, and the data from returns feeds upstream decisions about fulfillment, product quality, and fraud.",
      },
      {
        type: "list",
        items: [
          "Resolution cost per case drops when automation handles the high-volume, low-complexity requests",
          "Exchange and credit resolutions retain the order value instead of removing it from revenue",
          "Return reason data identifies fulfillment and product issues before they compound",
          "Fraud detection on claims patterns reduces write-offs without increasing friction for legitimate customers",
          "Customer lifetime value increases when the post-purchase experience matches the pre-purchase promise",
        ],
      },
      {
        type: "p",
        text: "Proficient builds intelligent returns and claims infrastructure as part of a broader revenue protection strategy. The same processing relationship that handles authorization and chargeback management also supports the post-purchase layer — because revenue protection does not end when the payment is approved.",
      },
      {
        type: "p",
        text: "If your current returns process measures success by refunds processed, it is measuring the wrong thing. The number that matters is revenue retained.",
      },
    ],
  },
  {
    slug: "medusa-js-direct-integration-no-middle-gateway",
    title: "Proficient integrates directly with Medusa.js — no middle gateway",
    excerpt:
      "Most Medusa.js payment plugins route transactions through a third-party gateway before they reach a processor. Proficient connects directly to Medusa — one fewer layer, one fewer point of failure, and no extra fee in the middle.",
    date: "2026-06-17",
    readTime: "4 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Medusa.js has become the go-to headless commerce framework for teams that want full control over their stack. You own the storefront, the admin, and the data — but the moment a customer clicks pay, most setups quietly route that transaction through a third-party gateway before it ever reaches a processor. That middle layer adds latency, introduces another failure point, and almost always costs something.",
      },
      {
        type: "p",
        text: "Proficient built a direct Medusa payment plugin that connects straight to Proficient's processing infrastructure.",
      },
      {
        type: "h3",
        text: "How most Medusa payment setups work",
      },
      {
        type: "p",
        text: "The typical integration looks like this: Medusa talks to Stripe (or Braintree, or Adyen), which talks to a card network, which talks to the issuing bank. Every hop in that chain is a place where the transaction can time out, get declined for the wrong reason, or cost you basis points you never agreed to.",
      },
      {
        type: "p",
        text: "For standard merchants, the convenience of that model is usually worth the tradeoff. For merchants with higher volume, complex product categories, or elevated chargeback exposure, the middle gateway becomes the weakest link — and the one you have the least visibility into.",
      },
      {
        type: "h3",
        text: "What a direct integration changes",
      },
      {
        type: "list",
        items: [
          "Transactions go from Medusa directly to our processing infrastructure",
          "Authorization decisions happen at the processor level, not filtered through a gateway's own risk rules",
          "Routing logic is configurable — you can optimize for approval rate, cost, or both depending on the transaction",
          "Chargebacks and disputes surface directly in your Medusa admin, not buried in a separate gateway dashboard",
          "No per-transaction gateway fee stacked on top of interchange and processor margin",
        ],
      },
      {
        type: "h3",
        text: "Built for merchants Stripe declines",
      },
      {
        type: "p",
        text: "One of the main reasons teams come to us is that their product category gets flagged by consumer-facing gateways. Nutraceuticals, telehealth, subscription boxes with free-trial structures, high-ticket coaching — these are not unprocessable categories. They are categories that need a direct underwriting relationship and a processor that is not applying a consumer-gateway risk filter on top of card network rules.",
      },
      {
        type: "p",
        text: "Because our Medusa plugin connects to our own infrastructure, the underwriting conversation happens with us — not with a gateway that will pass the merchant through to a processor they do not know and cannot talk to.",
      },
      {
        type: "h3",
        text: "Drop-in, not a rebuild",
      },
      {
        type: "p",
        text: "The integration is a standard Medusa payment provider. It installs via npm, registers in your Medusa config, and handles the full transaction lifecycle: authorization, capture, void, and refund. Your storefront does not change. Your checkout flow does not change. The only thing that changes is what is behind it.",
      },
      {
        type: "p",
        text: "If you are already on Medusa and hitting a wall with your current payment setup — declined applications, gateway-level risk flags, or per-transaction costs that do not scale — reach out. We will walk through what a direct integration would look like for your specific setup.",
      },
    ],
  },
  {
    slug: "protecting-revenue-before-during-after-the-sale",
    title: "Protecting Revenue Before the Sale, During the Sale, and After the Sale",
    excerpt:
      "Most businesses think about payment processing only when a customer clicks Buy Now. The reality is that revenue protection begins long before the transaction occurs and continues long after.",
    date: "2026-06-17",
    readTime: "5 min read",
    category: "Strategy",
    body: [
      {
        type: "p",
        text: "Most businesses think about payment processing only when a customer clicks Buy Now. The reality is that revenue protection begins long before the transaction occurs and continues long after the payment is approved.",
      },
      {
        type: "p",
        text: "At Proficient.tech, we believe that payments are only one component of a larger revenue protection strategy. Every business faces threats to profitability from fraudulent transactions, declining authorization rates, unnecessary processing costs, chargebacks, return abuse, and customer attrition. Addressing only one part of the equation leaves revenue exposed.",
      },
      {
        type: "h3",
        text: "Before the Sale: Preventing Bad Transactions",
      },
      {
        type: "p",
        text: "Revenue protection starts before an order is ever placed.",
      },
      {
        type: "p",
        text: "Fraudulent purchases, account takeovers, card testing attacks, and high-risk transactions can create costly chargebacks, increase operational burden, and jeopardize processor relationships. Proficient helps businesses implement intelligent risk controls designed to identify suspicious activity before it becomes a problem.",
      },
      {
        type: "p",
        text: "By reducing fraudulent transactions before authorization, merchants can protect margins, preserve customer trust, and maintain healthier processing environments.",
      },
      {
        type: "h3",
        text: "During the Sale: Optimizing Payment Performance",
      },
      {
        type: "p",
        text: "Every approved transaction matters.",
      },
      {
        type: "p",
        text: "Many businesses unknowingly lose revenue through excessive processing costs, poor authorization performance, outdated payment infrastructure, or unnecessary friction during checkout. Even small improvements in acceptance rates and transaction costs can have a significant impact on profitability over time.",
      },
      {
        type: "p",
        text: "Proficient works with merchants to optimize payment infrastructure, improve transaction routing, increase approval rates, and reduce unnecessary costs. The goal is simple: maximize legitimate sales while minimizing payment-related friction and expense.",
      },
      {
        type: "p",
        text: "When payments work efficiently, businesses capture more revenue from customers who are already ready to buy.",
      },
      {
        type: "h3",
        text: "After the Sale: Defending Revenue and Increasing Retention",
      },
      {
        type: "p",
        text: "The customer journey does not end after payment approval.",
      },
      {
        type: "p",
        text: "Returns, claims, friendly fraud, chargebacks, and customer dissatisfaction can quickly erode margins if not managed properly. Many merchants focus heavily on acquiring customers while overlooking the revenue leakage that occurs after fulfillment.",
      },
      {
        type: "p",
        text: "Proficient helps businesses implement post-purchase strategies that reduce losses from claims, disputes, and abuse while creating opportunities to retain customers through improved service experiences. The result is stronger customer relationships, increased lifetime value, and greater revenue retention.",
      },
      {
        type: "h3",
        text: "The Revenue Protection Mindset",
      },
      {
        type: "p",
        text: "The most successful businesses do not view payments as a standalone function. They view revenue protection as a continuous process that spans the entire customer lifecycle.",
      },
      {
        type: "list",
        items: [
          "Before the sale, stop bad transactions.",
          "During the sale, optimize acceptance and reduce costs.",
          "After the sale, protect revenue and strengthen customer retention.",
        ],
      },
      {
        type: "p",
        text: "This holistic approach allows merchants to keep more of what they earn while creating better experiences for legitimate customers.",
      },
      {
        type: "p",
        text: "At Proficient.tech, our mission is simple: help businesses protect, optimize, and grow revenue at every stage of the transaction lifecycle.",
      },
      {
        type: "p",
        text: "Because the best revenue is not just the revenue you generate—it's the revenue you keep.",
      },
    ],
  },
  {
    slug: "why-most-isos-cant-save-high-risk-merchants",
    title: "Why most ISOs can't save high-risk merchants",
    excerpt:
      "Most processors decline first and ask questions never. Here's what actually determines whether a high-risk account gets approved — and stays approved.",
    date: "2026-05-04",
    readTime: "5 min read",
    category: "Underwriting",
    body: [
      {
        type: "p",
        text: "A merchant gets declined by three processors in a row and assumes the business itself is the problem. Usually it isn't. Most ISOs resell risk appetite from a bank they don't control, so the moment an account looks even slightly outside the box, the application gets routed straight to decline — not because the underwriting says no, but because nobody upstream wants to spend time finding out.",
      },
      {
        type: "h3",
        text: "Risk tolerance is borrowed, not owned",
      },
      {
        type: "p",
        text: "When a processor routes every file through a third-party risk matrix, the decision is made by someone who has never seen the business. That matrix is built for the average merchant, not yours. CBD, nutraceuticals, travel, telehealth, adult, firearms accessories, high-ticket coaching — none of these are uninsurable categories. They're categories that require a real conversation with the right banking partner instead of an automated score.",
      },
      {
        type: "p",
        text: "Proficient works with banking partners who can actually say yes to something a matrix would auto-reject — and back that decision with a real relationship instead of a policy document.",
      },
      {
        type: "h3",
        text: "What we actually look at",
      },
      {
        type: "list",
        items: [
          "Real processing history, not just a credit score",
          "Chargeback ratio trend, not just the current number",
          "How the business actually fulfills — not just what the website says",
          "Whether the founder can explain the model in plain language",
        ],
      },
      {
        type: "p",
        text: "Approval is the easy part. The harder problem is staying approved through volume spikes, seasonality, and the occasional bad batch of chargebacks — which is why we build the relationship to last past the first statement.",
      },
    ],
  },
  {
    slug: "the-real-cost-of-reselling-someone-elses-gateway",
    title: "The real cost of reselling someone else's gateway",
    excerpt:
      "White-label sounds simple until your roadmap depends on a vendor's roadmap. Here's what actually breaks when you resell instead of build.",
    date: "2026-04-18",
    readTime: "4 min read",
    category: "Platform",
    body: [
      {
        type: "p",
        text: "Every reseller pitch sounds the same: launch fast, skip the engineering, take a cut of the volume. What the pitch leaves out is what happens eighteen months in, when your biggest merchant needs a feature the underlying gateway has no roadmap for, and you're stuck relaying support tickets to a vendor who doesn't know your business exists.",
      },
      {
        type: "h3",
        text: "You don't control the thing your brand is named on",
      },
      {
        type: "p",
        text: "A resold gateway means someone else decides uptime, someone else decides which card networks get supported first, and someone else decides when (or if) a bug gets fixed. Your name is on the checkout page. Your support line takes the call. But the actual lever that fixes the problem belongs to a company that has never heard of your merchants.",
      },
      {
        type: "h3",
        text: "What building instead of reselling actually buys you",
      },
      {
        type: "list",
        items: [
          "Direct control over uptime, routing logic, and release timing",
          "The ability to underwrite edge cases a resold platform would auto-decline",
          "A pricing structure that isn't padded by three layers of markup",
          "A support relationship where the person who built it answers the phone",
        ],
      },
      {
        type: "p",
        text: "White-label still has a place — it's how we run the REDO.com style partnerships, where a brand keeps its name on every screen while we operate the gateway underneath. The difference is who's actually holding the infrastructure. If it's a reseller three layers removed from the rails, the roadmap was never yours to begin with.",
      },
    ],
  },
  {
    slug: "what-underwriting-actually-looks-at-before-you-go-live",
    title: "What underwriting actually looks at before you go live",
    excerpt:
      "Most merchants treat underwriting as a black box. It isn't — it's a short list of signals, and most applications fail on the same two or three.",
    date: "2026-03-22",
    readTime: "4 min read",
    category: "Underwriting",
    body: [
      {
        type: "p",
        text: "Underwriting gets treated like a black box because most processors never explain what's actually being evaluated. In practice, it's a short, repeatable list — and most declines come down to the same two or three gaps showing up over and over.",
      },
      {
        type: "h3",
        text: "The signals that matter most",
      },
      {
        type: "list",
        items: [
          "Business model clarity — can you explain how money moves in one sentence?",
          "Fulfillment proof — shipping records, delivery confirmations, service logs",
          "Processing history — prior statements, even if they're imperfect",
          "Refund and chargeback policy — written, visible, and actually enforced",
          "Principal background — open judgments, prior terminations, MATCH list status",
        ],
      },
      {
        type: "p",
        text: "None of these need to be perfect. A merchant with a documented chargeback spike from a single bad supplier is a very different file than one with no explanation at all. The fix in the first case is a paragraph of context. The fix in the second case is months of guesswork from an underwriter who has no reason to extend the benefit of the doubt.",
      },
      {
        type: "h3",
        text: "Bring the context, not just the application",
      },
      {
        type: "p",
        text: "The fastest approvals we process aren't the lowest-risk merchants — they're the ones who show up with the story already documented. Three months of statements, a one-paragraph explanation of the model, and a refund policy that's actually live on the site turns a multi-week underwriting cycle into a same-week approval.",
      },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export const relatedPostsMap: Record<string, string[]> = {
  "dual-pricing-for-contractors-how-it-works-when-it-makes-sense": [
    "rapidpaylink-eliminate-card-processing-fees",
    "work-smarter-ai-augmentation-dual-pricing",
    "business-capital-for-payment-processing-merchants",
  ],
  "tokenized-deposits-vs-stablecoins-regulators-drew-the-line": [
    "genius-act-stablecoin-rules-final-january-2027",
    "stablecoin-settlement-boring-mastercard-hsbc-fsb-g20",
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
  ],
  "chatgpt-wallet-agentic-checkout-merchants-visa-adyen-mastercard": [
    "mastercard-virtual-cards-bridge-ai-agents-merchants-shopify",
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    "custom-payment-system-built-around-your-business",
  ],
  "mastercard-virtual-cards-bridge-ai-agents-merchants-shopify": [
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    "stablecoin-settlement-boring-mastercard-hsbc-fsb-g20",
    "custom-payment-system-built-around-your-business",
  ],
  "stablecoin-settlement-boring-mastercard-hsbc-fsb-g20": [
    "genius-act-stablecoin-rules-final-january-2027",
    "stablecoins-back-office-settlement-prefunding-occ-2026",
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
  ],
  "genius-act-stablecoin-rules-final-january-2027": [
    "stablecoins-back-office-settlement-prefunding-occ-2026",
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    "custom-payment-system-built-around-your-business",
  ],
  "stablecoins-back-office-settlement-prefunding-occ-2026": [
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    "custom-payment-system-built-around-your-business",
    "fill-the-gaps-development-payments-capital",
  ],
  "fill-the-gaps-development-payments-capital": [
    "proficient-internal-ai-solutions-team-workflow",
    "rapidpaylink-eliminate-card-processing-fees",
    "business-capital-for-payment-processing-merchants",
  ],
  "visa-compelling-evidence-3-chargeback-changes-october-2026": [
    "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle",
    "protecting-your-business-proficients-holistic-view",
    "custom-payment-system-built-around-your-business",
  ],
  "work-smarter-ai-augmentation-dual-pricing": [
    "proficient-internal-ai-solutions-team-workflow",
    "rapidpaylink-eliminate-card-processing-fees",
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
  ],
  "proficient-internal-ai-solutions-team-workflow": [
    "future-proofing-ai-orchestration-multi-rail-payment-ecosystem",
    "medusa-js-payment-partner-proficient",
    "custom-payment-system-built-around-your-business",
  ],
  "future-proofing-ai-orchestration-multi-rail-payment-ecosystem": [
    "medusa-js-direct-integration-no-middle-gateway",
    "high-risk-spectrum-headless-forced-move",
    "custom-payment-system-built-around-your-business",
  ],
  "high-risk-spectrum-capital-access-gap": [
    "mca-vs-accounts-receivable-vs-factoring-comparison",
    "business-capital-for-payment-processing-merchants",
    "why-most-isos-cant-save-high-risk-merchants",
  ],
  "high-risk-spectrum-headless-forced-move": [
    "medusa-proficient-vs-shopify-plus-headless",
    "medusa-js-direct-integration-no-middle-gateway",
    "why-most-isos-cant-save-high-risk-merchants",
  ],
  "rapidpaylink-eliminate-card-processing-fees": [
    "mca-vs-accounts-receivable-vs-factoring-comparison",
    "business-capital-for-payment-processing-merchants",
    "protecting-your-business-proficients-holistic-view",
  ],
  "woocommerce-to-medusa-migration-proficient-payments": [
    "shopify-to-medusa-migration-case-proficient",
    "medusa-js-direct-integration-no-middle-gateway",
    "medusa-js-payment-partner-proficient",
  ],
  "medusa-shopify-migration-tool-proficient-payments": [
    "shopify-to-medusa-migration-case-proficient",
    "medusa-proficient-vs-shopify-plus-headless",
    "medusa-js-direct-integration-no-middle-gateway",
  ],
  "mca-vs-accounts-receivable-vs-factoring-comparison": [
    "commercial-finance-full-suite-proficient-lending-partners",
    "business-capital-for-payment-processing-merchants",
    "commercial-finance-capital-lending-fuel-your-business",
  ],
  "medusa-proficient-vs-shopify-plus-headless": [
    "shopify-to-medusa-migration-case-proficient",
    "medusa-js-payment-partner-proficient",
    "medusa-js-direct-integration-no-middle-gateway",
  ],
  "shopify-to-medusa-migration-case-proficient": [
    "medusa-proficient-vs-shopify-plus-headless",
    "medusa-js-direct-integration-no-middle-gateway",
    "medusa-js-payment-partner-proficient",
  ],
  "business-capital-for-payment-processing-merchants": [
    "commercial-finance-full-suite-proficient-lending-partners",
    "commercial-finance-capital-lending-fuel-your-business",
    "what-underwriting-actually-looks-at-before-you-go-live",
  ],
  "commercial-finance-full-suite-proficient-lending-partners": [
    "business-capital-for-payment-processing-merchants",
    "commercial-finance-capital-lending-fuel-your-business",
    "why-most-isos-cant-save-high-risk-merchants",
  ],
  "medusa-2-17-2-async-payments-pending-authorization": [
    "medusa-js-payment-partner-proficient",
    "medusa-js-direct-integration-no-middle-gateway",
  ],
  "medusa-js-payment-partner-proficient": [
    "medusa-2-17-2-async-payments-pending-authorization",
    "medusa-js-direct-integration-no-middle-gateway",
    "custom-payment-system-built-around-your-business",
  ],
  "protecting-your-business-proficients-holistic-view": [
    "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle",
    "protecting-revenue-before-during-after-the-sale",
    "intelligent-returns-claims-portal-retain-revenue",
  ],
  "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle": [
    "protecting-revenue-before-during-after-the-sale",
    "intelligent-returns-claims-portal-retain-revenue",
    "protecting-your-business-proficients-holistic-view",
  ],
  "commercial-finance-capital-lending-fuel-your-business": [
    "business-capital-for-payment-processing-merchants",
    "commercial-finance-full-suite-proficient-lending-partners",
  ],
  "custom-payment-system-built-around-your-business": [
    "the-real-cost-of-reselling-someone-elses-gateway",
    "why-most-isos-cant-save-high-risk-merchants",
    "medusa-js-direct-integration-no-middle-gateway",
  ],
  "intelligent-returns-claims-portal-retain-revenue": [
    "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle",
    "protecting-revenue-before-during-after-the-sale",
    "protecting-your-business-proficients-holistic-view",
  ],
  "medusa-js-direct-integration-no-middle-gateway": [
    "medusa-js-payment-partner-proficient",
    "custom-payment-system-built-around-your-business",
    "medusa-2-17-2-async-payments-pending-authorization",
  ],
  "protecting-revenue-before-during-after-the-sale": [
    "fraud-doesnt-end-at-checkout-revenue-protection-lifecycle",
    "intelligent-returns-claims-portal-retain-revenue",
    "protecting-your-business-proficients-holistic-view",
  ],
  "why-most-isos-cant-save-high-risk-merchants": [
    "what-underwriting-actually-looks-at-before-you-go-live",
    "the-real-cost-of-reselling-someone-elses-gateway",
    "custom-payment-system-built-around-your-business",
  ],
  "the-real-cost-of-reselling-someone-elses-gateway": [
    "why-most-isos-cant-save-high-risk-merchants",
    "custom-payment-system-built-around-your-business",
    "what-underwriting-actually-looks-at-before-you-go-live",
  ],
  "what-underwriting-actually-looks-at-before-you-go-live": [
    "why-most-isos-cant-save-high-risk-merchants",
    "the-real-cost-of-reselling-someone-elses-gateway",
    "business-capital-for-payment-processing-merchants",
  ],
};

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
