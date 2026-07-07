/* Levels 1-4: Absolute Beginner, Market Basics, Reading Charts, TA Foundations */
window.COURSE = window.COURSE || { levels: [] };

/* ================= LEVEL 1 ================= */
COURSE.levels.push({
  id: 1, title: "Absolute Beginner", icon: "🌱",
  lessons: [
    {
      id: "1-1", title: "What is a stock, really?", topics: ["Stocks & ownership"],
      blocks: [
        { t: 'md', md: `### The simplest possible explanation
A **stock** (also called a *share* or *equity*) is a tiny slice of ownership in a real company. If a company is cut into 1,000,000 shares and you buy 100 of them, you own 0.01% of that business — its brand, its factories, its future profits.

### Why do companies sell pieces of themselves?
To raise money. When a company "goes public" through an **IPO** (Initial Public Offering), it sells shares to the public to fund growth. After the IPO, those shares trade between investors on an **exchange** — the company isn't involved in those trades at all.

### Why does a stock have value?
Two reasons:
- **Claim on profits.** Some companies pay you a slice of profit directly (a **dividend**). Others reinvest profits to grow, making your slice more valuable.
- **Someone else will pay for it.** A share is worth exactly what the next buyer will pay. Day to day, that's driven by supply and demand — which is what we'll spend this entire course learning to read.` },
        { t: 'example', md: `In 1997 Amazon went public at $18 per share. The business was a small online bookstore losing money. One share (adjusted for splits) bought at the IPO would be worth tens of thousands of dollars today — because the *business* behind the share grew enormously. The share price followed the business. That's investing.\n\nTrading is different: traders profit from the *price movement itself* over days, hours, or minutes — sometimes without caring what the company even does. This course teaches trading, but you must understand what you're trading first.` },
        { t: 'md', md: `### Investing vs Trading — know which game you're playing
- **Investor:** buys a business, holds for years, cares about profits and growth.
- **Trader:** buys and sells price movement, holds for minutes to weeks, cares about *supply, demand, and crowd psychology*.

Both can make money. Mixing them up — "I bought it as a trade but now I'm holding it as an investment because it dropped" — is one of the most expensive mistakes in markets. We'll return to that trap many times.` },
        { t: 'tip', md: `A stock is not a lottery ticket or a video game token. Behind every ticker symbol is a real company with real revenue. Even pure technical traders are better when they remember this.` }
      ],
      alt: [
        { label: "Like I'm 10", md: `Imagine your friend has a lemonade stand and needs $100 to buy a bigger table. She cuts her stand into 100 pieces of paper, each worth $1, and says "each paper gets you 1% of all the money the stand ever makes." You buy 10 papers. You now own 10% of the lemonade stand. If the stand becomes famous, people will offer you $5 per paper. That paper is a stock.` },
        { label: "Video game analogy", md: `Think of a stock like a rare skin in a game. Its "official" usefulness matters a bit, but its price is really set by what other players will pay in the marketplace. If everyone suddenly wants it, the price rockets — even if the skin itself never changed. Stocks work the same way in the short term. In the long term, though, stocks are backed by a company earning real money — like a skin that also paid you coins every month for holding it.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Stocks & ownership",
          q: "You buy 500 shares of a company that has 1,000,000 total shares. What do you actually own?",
          opts: [
            { text: "A loan the company must repay you", why: "That describes a bond, not a stock. Bondholders lend money and get interest; shareholders own a piece of the company." },
            { text: "0.05% ownership of the company", why: "" },
            { text: "The right to work at the company", why: "Owning shares gives you no job or role — just ownership, voting rights, and a claim on profits." },
            { text: "A guaranteed payout every year", why: "Nothing is guaranteed. Dividends are optional and many companies pay none at all." }
          ],
          correct: 1,
          why: "500 ÷ 1,000,000 = 0.0005 = 0.05%. A share is fractional ownership — nothing more, nothing less.",
          reteach: "Think of the company as a pizza cut into 1,000,000 slices. You bought 500 slices. Your fraction of the pizza is 500 out of a million.",
          retry: { q: "A company has 200 shares total. You own 20. What percent of the company is yours?", opts: ["1%", "10%", "20%", "2%"], correct: 1, why: "20 ÷ 200 = 10%. Same math, smaller numbers." }
        },
        {
          t: 'mc', topic: "Stocks & ownership",
          q: "After a company's IPO, you buy its shares on an exchange. Where does your money go?",
          opts: [
            { text: "To the company", why: "The company only receives money when it sells shares itself (at IPO or later offerings). Regular trades are between investors." },
            { text: "To the seller — another investor", why: "" },
            { text: "To the stock exchange", why: "The exchange charges tiny fees for facilitating trades but doesn't receive the purchase amount." },
            { text: "To the government", why: "You may owe taxes on profits later, but the purchase money goes to whoever sold the shares." }
          ],
          correct: 1,
          why: "After the IPO, shares trade investor-to-investor on the secondary market. The company is a bystander. This is why 'the stock market' is fundamentally a giant auction between people.",
        },
        {
          t: 'mc', topic: "Investing vs trading",
          q: "You bought a stock planning to sell it within a week for a quick profit. It drops 15%, so you decide to 'just hold it long-term instead.' What is this?",
          opts: [
            { text: "Smart flexibility — plans should adapt", why: "Adapting a plan means re-analyzing with fresh eyes, not refusing to take a loss. This 'flexibility' is really loss-avoidance in disguise." },
            { text: "A classic mistake: turning a losing trade into an unplanned investment", why: "" },
            { text: "Fine, because stocks always come back eventually", why: "They don't. Plenty of stocks fall 80-100% and never recover (Enron, Lehman, countless small caps)." },
            { text: "A hedging strategy", why: "Hedging means holding an offsetting position to reduce risk. Holding a loser and hoping is not a hedge." }
          ],
          correct: 1,
          why: "This is one of the most common ways traders blow up. The trade was made with a trader's plan (short-term price move). When it failed, the plan failed — the correct response is to exit, not to invent a new justification for holding. We'll build this discipline throughout the course.",
        },
        {
          t: 'fill', topic: "Stocks & ownership",
          q: "The event where a private company first sells shares to the public is called an ____ (3-letter abbreviation).",
          a: ["IPO", "initial public offering"],
          why: "IPO = Initial Public Offering. It's the only time (aside from later offerings) the company itself receives your money for shares."
        }
      ]
    },
    {
      id: "1-2", title: "How prices actually move: the order book", topics: ["Supply & demand", "Order book"],
      blocks: [
        { t: 'md', md: `### Forget "buyers and sellers agree on a price"
Here's what really happens. At any moment, a stock has two prices:
- The **bid** — the highest price anyone is currently willing to *pay*.
- The **ask** (or offer) — the lowest price anyone is currently willing to *sell for*.

The gap between them is the **spread**. The "price" you see quoted is just the last trade that happened.` },
        { t: 'ascii', text: `                 THE ORDER BOOK  (stock XYZ)
        SELLERS (asks)                 BUYERS (bids)
   ┌──────────┬──────────┐      ┌──────────┬──────────┐
   │  Price   │  Shares  │      │  Price   │  Shares  │
   ├──────────┼──────────┤      ├──────────┼──────────┤
   │  $50.05  │   1,200  │      │  $49.98  │     900  │  ← best bid
   │  $50.10  │   3,000  │      │  $49.95  │   2,500  │
   │  $50.25  │     800  │      │  $49.90  │   5,000  │
   └──────────┴──────────┘      └──────────┴──────────┘
        ↑ best ask $50.05          spread = $0.07`, cap: "A simplified order book. Real ones update thousands of times per second." },
        { t: 'md', md: `### Why prices move
Price moves when someone gets **impatient**:
- An impatient *buyer* accepts the ask price → trade prints at $50.05. If they buy ALL 1,200 shares there, the next ask becomes $50.10. **Price just went up.**
- An impatient *seller* hits the bid → trade prints at $49.98. Enough selling eats through the bids and price falls.

That's it. That is the entire mechanism behind every candlestick, every rally, every crash: **aggressive buyers eat through sellers → price rises. Aggressive sellers eat through buyers → price falls.**

### Liquidity
**Liquidity** = how many shares are resting in the book near the current price. A liquid stock (like Apple) can absorb huge orders with barely any price change. An illiquid stock moves violently on small orders — which is why beginners get wrecked trading tiny companies.` },
        { t: 'warn', md: `Illiquid stocks are where beginners lose fastest. Wide spreads mean you lose money the instant you enter (buy at $5.20 ask, can only sell at $5.00 bid = instant -3.8%). Until you're experienced, stick to heavily traded stocks and ETFs.` }
      ],
      alt: [
        { label: "Like I'm 10", md: `Imagine a school card-trading table. Kids who want to BUY a rare card shout prices they'd pay: "I'll pay $9!" "I'll pay $10!" Kids who want to SELL shout too: "I'll sell for $12!" "$11!" The highest buyer shout ($10) is the bid. The lowest seller shout ($11) is the ask. Nothing happens until someone gets impatient — a kid who really wants the card NOW pays the $11. If lots of kids get impatient and keep paying whatever sellers ask, the sellers start asking more and more. That's a price going up.` },
        { label: "Sports analogy", md: `Think of it like a tug-of-war between two teams: buyers pull the price up, sellers pull it down. But here's the twist — the rope only moves when one side gets *aggressive*. A million people "interested" in buying does nothing until they actually start lifting the offers. Volume tells you how many people are pulling; price movement tells you who's winning.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Order book",
          q: "Stock ABC shows: bid $20.00 (500 shares), ask $20.10 (300 shares). You place a market order to buy 200 shares immediately. What price do you pay?",
          opts: [
            { text: "$20.00", why: "$20.00 is the bid — what buyers are offering. You can't buy at the bid unless a seller comes down to meet it. As an impatient buyer, you pay the sellers' price." },
            { text: "$20.05, the midpoint", why: "Trades don't automatically execute at the midpoint. Your market order takes whatever sellers are asking." },
            { text: "$20.10, the ask", why: "" },
            { text: "Whatever price you choose", why: "That's a limit order. A market order takes the best available price on the other side — the ask." }
          ],
          correct: 2,
          why: "A market buy order 'crosses the spread' and pays the ask. This spread cost is real: you're down $0.10/share the instant you enter. On liquid stocks it's pennies; on illiquid ones it can be brutal.",
          retry: { q: "Same stock: you place a market order to SELL 100 shares. What price do you get?", opts: ["$20.10 (the ask)", "$20.00 (the bid)", "$20.05 (midpoint)", "The last traded price"], correct: 1, why: "Impatient sellers hit the bid — the best price buyers are currently offering." }
        },
        {
          t: 'mc', topic: "Supply & demand",
          q: "A stock's price is rising rapidly. Mechanically, what is happening in the order book?",
          opts: [
            { text: "More people 'like' the stock", why: "Sentiment alone moves nothing. Someone must actually place aggressive orders. Interest without orders is invisible to the market." },
            { text: "Aggressive buyers are consuming all shares offered at each ask level, forcing the next trades higher", why: "" },
            { text: "The company is issuing good news", why: "News often *triggers* buying, but the price only moves via the mechanism: orders eating through the book. News with no aggressive orders = no move." },
            { text: "The exchange raises the price to match demand", why: "Exchanges never set prices. Prices emerge purely from the auction between orders." }
          ],
          correct: 1,
          why: "Every price move, from a quiet uptick to the GameStop squeeze, is the same mechanism: one side aggressively consuming the other side's resting orders.",
        },
        {
          t: 'match', topic: "Order book",
          q: "Match each term to its definition:",
          pairs: [
            ["Bid", "Highest price a buyer will currently pay"],
            ["Ask", "Lowest price a seller will currently accept"],
            ["Spread", "Gap between the bid and the ask"],
            ["Liquidity", "How easily size can be traded without moving price"]
          ],
          why: "These four words come up constantly. Make sure they're automatic."
        },
        {
          t: 'mc', topic: "Liquidity",
          q: "Why are very small, thinly-traded stocks dangerous for beginners?",
          opts: [
            { text: "They are illegal to trade", why: "They're perfectly legal — just risky." },
            { text: "Wide spreads and low liquidity mean big instant costs and violent price moves", why: "" },
            { text: "They never go up", why: "They can go up dramatically — that's the lure. The danger is the mechanics, not the direction." },
            { text: "Brokers charge more commission on them", why: "Commissions are mostly zero nowadays. The hidden cost is the spread and slippage, which can be far larger than any commission ever was." }
          ],
          correct: 1,
          why: "In an illiquid stock you might buy at $5.20 and find the best bid is $5.00 — you're down almost 4% before anything happened. Add violent moves from small orders, and it's a beginner meat-grinder.",
        }
      ]
    },
    {
      id: "1-3", title: "Order types: your basic toolkit", topics: ["Order types"],
      blocks: [
        { t: 'md', md: `### The three orders you must master
**1. Market order** — "Fill me NOW at whatever the best price is."
Guaranteed to execute; NOT guaranteed a price. Fine on liquid stocks in calm conditions; dangerous on illiquid stocks or during fast moves.

**2. Limit order** — "Fill me only at my price or better."
Buy limit at $50 = you'll pay $50 or less. Guaranteed price; NOT guaranteed to execute. This is the professional's default order.

**3. Stop order (stop-loss)** — "If price reaches X, get me out."
A sell stop at $48 sits dormant until price touches $48, then becomes a market order. It's your seatbelt — the tool that caps how much one trade can hurt you.

### The combo: stop-limit
A stop that triggers a *limit* order instead of a market order. More price control, but risk of not filling in a crash. For most purposes early on, a plain stop is safer — being out matters more than the exact exit price.` },
        { t: 'table', head: ["Order", "Guarantees execution?", "Guarantees price?", "Main use"], rows: [
          ["Market", "Yes", "No", "Getting in/out NOW on liquid stocks"],
          ["Limit", "No", "Yes", "Entering at your chosen price"],
          ["Stop (stop-loss)", "Yes (once triggered)", "No", "Capping losses automatically"],
          ["Stop-limit", "No", "Yes (if filled)", "Controlled exits, riskier in crashes"]
        ]},
        { t: 'example', md: `**Flash Crash, May 6, 2010.** The market plunged ~9% in minutes, then mostly recovered within the hour. Traders using stop-*market* orders got blown out at absurd prices (some stocks briefly traded at $0.01). Traders with no stops rode a terrifying dip that recovered. Traders using sensible stop placement on liquid instruments took manageable, planned losses. Lesson: orders are tools — each has a failure mode, and you must know it *before* the emergency.` },
        { t: 'tip', md: `Professionals enter with limits and protect with stops. Beginners enter with market orders (paying the spread every time) and use no stops (unlimited downside). Flip both habits from day one.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Order types",
          q: "You want to buy stock XYZ, currently trading at $102, but only if it dips to $100. Which order do you place?",
          opts: [
            { text: "Market order", why: "A market order fills immediately at ~$102 — it can't wait for your price." },
            { text: "Buy limit at $100", why: "" },
            { text: "Buy stop at $100", why: "A buy STOP at $100 below current price makes no sense here — buy stops trigger when price RISES to the stop level (used for breakout entries). For 'buy cheaper', you want a limit." },
            { text: "Sell limit at $100", why: "That's an order to sell — the opposite of what you want." }
          ],
          correct: 1,
          why: "A buy limit at $100 rests in the book and fills only if price comes down to $100 or better. You control the price; the market controls whether it happens.",
          retry: { q: "You own shares at $50 and want to automatically exit if price falls to $47. Which order?", opts: ["Sell limit at $47", "Sell stop at $47", "Buy stop at $47", "Market order now"], correct: 1, why: "A sell stop at $47 lies dormant, then fires if price touches $47 — your automatic seatbelt." }
        },
        {
          t: 'mc', topic: "Order types",
          q: "What's the main risk of a stop-LIMIT order compared to a plain stop order?",
          opts: [
            { text: "It costs more in commissions", why: "Commissions don't differ meaningfully between order types at most brokers." },
            { text: "In a fast crash, price can blow through your limit and you stay stuck in the falling position", why: "" },
            { text: "It executes too quickly", why: "Speed isn't the issue — non-execution is." },
            { text: "It can only be used on options", why: "Stop-limits work on stocks, ETFs, futures and options alike." }
          ],
          correct: 1,
          why: "A stop-limit says 'exit at my price or better' — but in a waterfall drop there may be no buyers at your price. Your safety exit never fills while the loss grows. A plain stop guarantees you get OUT, just not at what price.",
        },
        {
          t: 'match', topic: "Order types",
          q: "Match the trader's goal to the correct order:",
          pairs: [
            ["Exit instantly, price doesn't matter", "Market order"],
            ["Buy only at $25 or cheaper", "Buy limit at $25"],
            ["Auto-exit a long if price falls to $19", "Sell stop at $19"],
            ["Buy only if price breaks above $31", "Buy stop at $31"]
          ],
          why: "Note the last one: buy STOPS above price are how breakout traders automate entries."
        }
      ]
    },
    {
      id: "1-4", title: "Reading a quote & choosing a broker", topics: ["Quotes", "Brokers"],
      blocks: [
        { t: 'md', md: `### Anatomy of a stock quote
When you look up a stock you'll see something like this:

**AAPL — Apple Inc.  ·  $232.50  ▲ +2.10 (+0.91%)**
- **Last:** $232.50 — the most recent trade price.
- **Change:** vs *yesterday's close*, not vs this morning.
- **Bid/Ask:** 232.48 × 232.51 — the live auction.
- **Volume:** 48.2M — shares traded today. High volume = high interest = easier trading.
- **Avg volume:** compare today to normal. 3× average volume means something is happening.
- **Market cap:** share price × total shares = the whole company's price tag.
- **52-week high/low:** the year's range — instant context for where price sits.

### Pre-market and after-hours
The main US session runs 9:30am–4:00pm ET. Trading also happens before (4:00–9:30am) and after (4:00–8:00pm) with thin liquidity and wide spreads. Big news (earnings!) usually drops outside regular hours — prices can gap massively before you can react. More on gaps in Level 3.

### Choosing a broker (what actually matters)
- **Regulation & insurance** — a major, regulated broker (SIPC-insured in the US).
- **Costs** — commissions are ~zero for stocks now; watch options contract fees and margin rates.
- **Tools** — decent charts, fast order entry, good mobile app.
- **Paper trading** — a practice mode with fake money. **You will use this for months before risking real dollars.** Non-negotiable.` },
        { t: 'warn', md: `**The PDT rule (US):** with under $25,000 in a margin account, you're limited to 3 day trades per rolling 5 business days. Plan around it — many new traders are forced into swing trading by this rule, which is honestly a blessing in disguise.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Quotes",
          q: "A quote shows 'Change: +3.40 (+2.1%)' at 10:15am. This change is measured from…",
          opts: [
            { text: "The price at 9:30am today (the open)", why: "Change from the open is a different (useful!) number, but the standard quoted change uses yesterday's close." },
            { text: "Yesterday's closing price", why: "" },
            { text: "The price one hour ago", why: "No standard quote measures from an hour ago." },
            { text: "The 52-week low", why: "That would show huge percentages on almost every stock." }
          ],
          correct: 1,
          why: "Quoted daily change is always vs the previous close. If a stock closed at $100, gapped up overnight to open at $105, and now trades at $103, it shows +3% on the day even though it has FALLEN since the open. Traders get fooled by this constantly.",
        },
        {
          t: 'mc', topic: "Quotes",
          q: "Stock A trades 40M shares/day. Stock B trades 80,000 shares/day. All else equal, which is safer for a beginner to trade and why?",
          opts: [
            { text: "B, because low volume means less competition", why: "You aren't competing with volume — you're relying on it. Low volume means nobody's there to take the other side of your trade at a fair price." },
            { text: "A, because high volume means tight spreads and easy exits", why: "" },
            { text: "B, because it can move faster", why: "It CAN move faster — including violently against you, with no liquidity to exit into. That's a bug for beginners, not a feature." },
            { text: "They're identical in risk", why: "Liquidity is one of the biggest practical differences between two stocks." }
          ],
          correct: 1,
          why: "Liquidity is a beginner's best friend: tight spreads, instant fills, orderly moves. Learn on liquid names; earn the right to touch illiquid ones later (or never — many pros don't).",
        },
        {
          t: 'fill', topic: "Brokers",
          q: "Before trading real money, you should spend months practicing in a broker's ____ trading mode (fake money, real prices).",
          a: ["paper"],
          why: "Paper trading lets you make every beginner mistake for free. The market charges full tuition for the same lessons."
        }
      ]
    }
  ],
  summary: `You now understand the foundation everything else builds on:
- A **stock** is fractional ownership of a real business; after the IPO, shares trade investor-to-investor.
- Prices move through the **order book**: aggressive buyers lift asks (price up), aggressive sellers hit bids (price down). Nothing else moves price — news, hype and fear all act *through* this mechanism.
- **Market orders** trade certainty of execution for uncertainty of price. **Limit orders** do the opposite. **Stops** are your automatic seatbelt.
- **Liquidity** determines how fairly and easily you can trade. Beginners belong in liquid names.
- Quoted daily change is measured from **yesterday's close** — watch out for gaps.`,
  cheatsheet: `- Bid = best buyer price · Ask = best seller price · Spread = ask − bid
- Market order → pays the spread, always fills. Limit order → your price or better, may not fill.
- Sell stop BELOW price = protection. Buy stop ABOVE price = breakout entry.
- Impatient buyers → price up. Impatient sellers → price down.
- PDT rule: <$25k margin account = max 3 day trades per 5 days (US).`,
  mistakes: [
    "Using market orders on illiquid stocks and donating the spread",
    "Trading without ever placing a stop order",
    "Turning a failed short-term trade into a long-term 'investment'",
    "Confusing daily % change (vs yesterday's close) with change since the open",
    "Starting with real money instead of paper trading"
  ],
  flashcards: [
    { f: "Stock / share", b: "A unit of fractional ownership in a company" },
    { f: "IPO", b: "Initial Public Offering — first sale of shares to the public" },
    { f: "Bid", b: "Highest price a buyer is currently willing to pay" },
    { f: "Ask (offer)", b: "Lowest price a seller is currently willing to accept" },
    { f: "Spread", b: "Difference between the ask and the bid; a hidden cost of every trade" },
    { f: "Liquidity", b: "How much size can trade without moving the price; comes from resting orders" },
    { f: "Market order", b: "Execute immediately at the best available price (execution guaranteed, price not)" },
    { f: "Limit order", b: "Execute only at a specified price or better (price guaranteed, execution not)" },
    { f: "Stop-loss order", b: "Dormant order that triggers an exit when price hits a chosen level" },
    { f: "Volume", b: "Number of shares traded in a period; measures activity and interest" },
    { f: "Market cap", b: "Share price × total shares outstanding — the company's total price tag" },
    { f: "PDT rule", b: "US rule: under $25k in a margin account, max 3 day trades per 5 business days" }
  ],
  challenge: `**Assignment:** Open any free finance site (Yahoo Finance, TradingView). Pick 3 well-known stocks. For each, write down: last price, day's change, bid, ask, spread in cents, today's volume vs average volume, and market cap. Then answer: which of the three would be cheapest to trade actively, and why?`
});

/* ================= LEVEL 2 ================= */
COURSE.levels.push({
  id: 2, title: "Market Basics", icon: "🏛️",
  lessons: [
    {
      id: "2-1", title: "Who's in the market with you", topics: ["Market participants"],
      blocks: [
        { t: 'md', md: `### You are not trading against "the market." You're trading against people and machines.
- **Retail traders** — individuals like you. Roughly 10–20% of volume. Mostly untrained, emotional, and predictable — which is exactly why studying psychology (Level 11) gives you an edge.
- **Institutions** — pension funds, mutual funds. Enormous size, slow-moving. They can't buy their full position at once, so they accumulate over days/weeks — leaving footprints in volume that we'll learn to read (Level 9).
- **Hedge funds** — aggressive professionals running every strategy imaginable, long and short.
- **Market makers** — firms paid to constantly quote bids and asks. They profit from the spread, not direction. They are why you can trade instantly.
- **HFT / algos** — high-frequency algorithms doing most of the raw volume. You cannot out-speed them. You don't need to — you compete on *timeframe and patience*, not speed.

### The key insight
Every trade needs a counterparty. When you buy, someone with different information, timeframe, or reasoning is selling to you. Always ask: **"Who is on the other side of my trade, and why might they be smarter than me?"** If you can't answer, you're probably the sucker at the table.` },
        { t: 'story', md: `Poker players say: if you can't spot the fish at the table in 30 minutes, you're the fish. Markets are the biggest poker table on Earth. The good news: unlike poker, you can choose when to play. Waiting for only the best setups is a superpower institutions (who MUST stay invested) don't have.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Market participants",
          q: "Why do institutional footprints appear in the market over days or weeks rather than in one moment?",
          opts: [
            { text: "Regulations force them to trade slowly", why: "There are some rules, but the main reason is practical: size." },
            { text: "Their orders are so large that buying at once would spike the price against them, so they accumulate gradually", why: "" },
            { text: "They only trade on Fridays", why: "Institutions trade every day." },
            { text: "They use slow computers", why: "Their technology is excellent — their constraint is order size vs available liquidity." }
          ],
          correct: 1,
          why: "A fund buying $500M of a stock would eat the entire order book and pay terrible prices. So they buy quietly in pieces. This gradual accumulation creates patterns in price and volume that technical analysis tries to detect — a core idea behind Wyckoff (Level 9).",
        },
        {
          t: 'mc', topic: "Market participants",
          q: "As a small retail trader, what is your genuine structural advantage over big institutions?",
          opts: [
            { text: "Better information", why: "Institutions have armies of analysts, data feeds, and direct company access. You will not out-inform them." },
            { text: "Faster execution", why: "HFT firms measure speed in microseconds. That race is unwinnable and not worth entering." },
            { text: "You can wait indefinitely for perfect setups and enter/exit instantly without moving the price", why: "" },
            { text: "None — retail always loses", why: "Retail as a *group* underperforms, but individuals with discipline exploit real advantages: patience, size, and no career risk forcing them to chase performance." }
          ],
          correct: 2,
          why: "Your size means zero market impact, and no client forces you to trade this quarter. Patience + selectivity is the entire retail edge. Guard it: every impulsive trade throws away your one advantage.",
        }
      ]
    },
    {
      id: "2-2", title: "Indices, ETFs, and sectors", topics: ["Indices & ETFs"],
      blocks: [
        { t: 'md', md: `### The scoreboard: market indices
- **S&P 500** — 500 large US companies. THE benchmark. "The market was up today" = the S&P was up.
- **Nasdaq 100** — 100 largest non-financial Nasdaq stocks; tech-heavy, moves faster both ways.
- **Dow Jones** — 30 big companies, price-weighted (quirky, old, still quoted on TV).
- **Russell 2000** — 2000 small companies; the small-cap barometer.
- **VIX** — the "fear index": expected volatility of the S&P over the next 30 days. Spikes when markets panic. Under ~15 = calm; over ~30 = fear; over ~50 = crisis.

### ETFs: tradable baskets
An **ETF** (exchange-traded fund) wraps a whole basket of stocks into one share you trade like a stock:
- **SPY / VOO** — the S&P 500 in a single ticker (SPY is the most traded security on Earth).
- **QQQ** — Nasdaq 100.
- **IWM** — Russell 2000.
- Sector ETFs: **XLE** (energy), **XLF** (financials), **XLK** (tech), etc.

### Why traders care about sectors
Money rotates. Some weeks tech leads; other weeks energy or banks. A stock's move is roughly: **~40% market direction + ~30% sector direction + ~30% the stock itself.** Buying a great chart in a collapsing sector is swimming upstream — always check the market and sector context first.` },
        { t: 'tip', md: `Make checking SPY, QQQ and the VIX the first 30 seconds of any trading session. Trading a stock without knowing what the overall market is doing is like sailing without checking the weather.` }
      ],
      quiz: [
        {
          t: 'match', topic: "Indices & ETFs",
          q: "Match the ticker to what it tracks:",
          pairs: [
            ["SPY", "S&P 500 — the broad US market"],
            ["QQQ", "Nasdaq 100 — tech-heavy large caps"],
            ["IWM", "Russell 2000 — small caps"],
            ["VIX", "Expected 30-day volatility (the 'fear index')"]
          ],
          why: "These four tickers form the dashboard every US trader glances at all day."
        },
        {
          t: 'mc', topic: "Indices & ETFs",
          q: "The VIX jumps from 14 to 38 in two days. What does this tell you?",
          opts: [
            { text: "Stocks are guaranteed to crash further", why: "The VIX measures expected volatility, not a guaranteed direction. Big VIX spikes often occur near short-term bottoms, in fact." },
            { text: "The market expects violent moves; fear is elevated and option prices are expensive", why: "" },
            { text: "Nothing — the VIX is random", why: "The VIX is mathematically derived from S&P option prices and is very informative about market stress." },
            { text: "It's a good time to sell everything", why: "Panic-selling into a VIX spike is what the crowd does, usually at the worst moment." }
          ],
          correct: 1,
          why: "VIX ≈ the price of insurance on the market. At 38, insurance is expensive because people are scared. For traders this means: bigger swings, wider stops needed, and option premium is rich (relevant in Levels 14-15).",
        },
        {
          t: 'mc', topic: "Sectors",
          q: "You find a beautiful bullish chart setup on a bank stock, but the financial sector ETF (XLF) and SPY are both in sharp downtrends. What's the smart read?",
          opts: [
            { text: "Take the trade — the chart is all that matters", why: "Roughly 70% of a stock's move comes from market + sector. Ignoring that context turns a good setup into a coin flip." },
            { text: "The setup is fighting both market and sector currents — lower the odds, skip or wait", why: "" },
            { text: "Buy twice as much since it's outperforming", why: "Relative strength IS a real concept, but 'nice chart while everything falls' isn't confirmed strength — wait for the tide to at least stop going out." },
            { text: "Short it instead", why: "Shorting a bullish setup just because the sector is weak is also low-quality — you'd be fighting the stock's own strength." }
          ],
          correct: 1,
          why: "Trade with the tide when possible. The same setup in a rising market and sector has dramatically better odds. Context first, chart second.",
        }
      ]
    },
    {
      id: "2-3", title: "Bulls, bears, and famous crashes", topics: ["Market cycles"],
      blocks: [
        { t: 'md', md: `### The vocabulary
- **Bull market** — sustained rising prices (roughly, +20% off a low). Optimism feeds on itself.
- **Bear market** — a 20%+ decline from highs. Fear feeds on itself.
- **Correction** — a 10–20% dip inside a bull market. Normal, happens most years.
- **Crash** — a violent, fast collapse. Rare, unforgettable, and where fortunes transfer.

### Three crashes every trader must know
**1929 → The Great Depression.** After a euphoric decade fueled by margin (borrowed money), the market lost ~89% peak-to-trough over 3 years. Lesson: leverage turns downturns into wipeouts, and "buying the dip" fails when the dip keeps dipping for years.

**2000 → Dot-com bust.** The Nasdaq quintupled on internet euphoria — profitless companies valued in billions because "the internet changes everything." (It did! And the Nasdaq still fell 78%.) Lesson: being right about the story doesn't mean the price is right. Amazon itself fell ~95% before becoming Amazon.

**2008 → Global Financial Crisis.** Housing leverage collapsed the banking system; S&P fell ~57%. Lesson: correlations go to 1 in a crisis — "diversified" portfolios all fell together. Cash and the ability to survive mattered more than being clever.

**Bonus — March 2020 (COVID).** Fastest 30%+ drop in history (~23 trading days)... followed by one of the fastest recoveries ever. Lesson: panic and opportunity arrive in the same envelope, and nobody rings a bell at the bottom.` },
        { t: 'story', md: `In every crash, the same two traders exist. Trader A had oversized positions, no stops, and margin debt — they got liquidated near the bottom and left the game. Trader B risked small, kept cash reserves, and survived to buy the recovery. Same market, opposite outcomes. The difference wasn't prediction — neither saw it coming. The difference was **risk management**, which is why Level 10 is the most important level in this course.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Market cycles",
          q: "What officially distinguishes a 'bear market' from a 'correction'?",
          opts: [
            { text: "Bear = 20%+ decline from highs; correction = 10-20% dip", why: "" },
            { text: "Bear markets only happen in recessions", why: "Bear markets often accompany recessions but can occur without one (e.g., 1987)." },
            { text: "A correction lasts longer", why: "Usually the opposite — corrections are typically shorter." },
            { text: "There's no difference", why: "The 10% and 20% thresholds are the standard definitions used across finance." }
          ],
          correct: 0,
          why: "Arbitrary thresholds, but universal language: -10% = correction, -20% = bear market. Corrections happen almost every year; genuine bear markets a few times per decade.",
        },
        {
          t: 'mc', topic: "Market cycles",
          q: "The dot-com bust proved that internet companies were a bad idea. True or false — and why?",
          opts: [
            { text: "True — the crash proved the skeptics right", why: "The internet skeptics were wrong about the technology — it truly did change everything. The bulls were wrong about *price*. Both can be wrong at once." },
            { text: "False — the story was right, but the prices were absurd. Amazon fell 95% and still became a giant", why: "" },
            { text: "True — none of those companies survived", why: "Amazon, eBay, Priceline (Booking) and others survived and thrived." },
            { text: "False — the crash never really happened", why: "The Nasdaq fell 78% from 2000 to 2002. It happened." }
          ],
          correct: 1,
          why: "The deepest lesson in market history: **a great story does not justify any price.** You can correctly predict the future and still lose 95% by overpaying. Price and value are different things; traders survive by respecting price.",
        },
        {
          t: 'fill', topic: "Market cycles",
          q: "In 1929 and 2008 alike, the force that turned a decline into a wipeout for many traders was borrowed money, known in trading as ____.",
          a: ["margin", "leverage"],
          why: "Leverage amplifies both directions. In a crash, it forces you to sell at the worst moment (margin call) — you don't get to wait for the recovery."
        }
      ]
    }
  ],
  summary: `- The market is an ecosystem: retail, institutions, market makers, algos. Your edge is **patience and small size**, never speed or information.
- **SPY, QQQ, IWM, VIX** form the market dashboard. A stock's move is mostly market + sector — check the tide before swimming.
- Bull, bear, correction, crash — cycles repeat because human nature repeats. Every crash transfers money from the leveraged and panicked to the prepared and patient.
- Being right about a story doesn't make the price right (dot-com's great lesson).`,
  cheatsheet: `- Correction = -10%. Bear market = -20%. Both are normal parts of the cycle.
- VIX: <15 calm · 20-30 nervous · >30 fear · >50 crisis
- Stock move ≈ 40% market + 30% sector + 30% stock — context first!
- Ask on every trade: "who's on the other side, and why might they be smarter?"`,
  mistakes: [
    "Trading individual stocks without checking SPY/QQQ direction first",
    "Believing a great story justifies any price",
    "Using leverage before understanding drawdowns",
    "Thinking you can out-speed or out-inform professionals instead of out-waiting them"
  ],
  flashcards: [
    { f: "Bull market", b: "Sustained rising market (+20% off lows); optimism-driven" },
    { f: "Bear market", b: "A 20%+ decline from highs; fear-driven" },
    { f: "Correction", b: "A 10–20% dip within a larger uptrend; normal and frequent" },
    { f: "Index", b: "A basket of stocks used as a market benchmark (e.g., S&P 500)" },
    { f: "ETF", b: "Exchange-traded fund — a basket of assets trading as a single share" },
    { f: "SPY", b: "ETF tracking the S&P 500; most traded security in the world" },
    { f: "VIX", b: "Index of expected 30-day S&P volatility — the 'fear gauge'" },
    { f: "Market maker", b: "Firm continuously quoting bids/asks, profiting from the spread" },
    { f: "Sector rotation", b: "The flow of institutional money between industry groups" },
    { f: "Margin / leverage", b: "Trading with borrowed money — amplifies gains AND losses" }
  ],
  challenge: `**Assignment:** Look up a chart of the S&P 500 from 2007–2010 and from 2020. For each: identify the peak, the bottom, and the % decline. Then write 3 sentences on what a trader with 100% of their savings, on margin, would have experienced vs a trader risking 1% per trade. This exercise is the seed of Level 10.`
});

/* ================= LEVEL 3 ================= */
COURSE.levels.push({
  id: 3, title: "Reading Charts", icon: "📊",
  lessons: [
    {
      id: "3-1", title: "Candlesticks: the language of price", topics: ["Candlestick anatomy"],
      blocks: [
        { t: 'md', md: `### Why candles?
A candlestick compresses four numbers from a time period into one visual: **O**pen, **H**igh, **L**ow, **C**lose (OHLC). On a daily chart each candle = one day; on a 5-minute chart, each candle = 5 minutes. Same grammar at every timeframe.` },
        { t: 'ascii', text: `        BULLISH (close > open)         BEARISH (close < open)

               high  ─┬─                     high ─┬─
                      │  ← upper wick             │
               close ┌┴┐                    open ┌┴┐
                     │█│ ← body                  │▒│
                     │█│    (green)              │▒│  (red)
               open  └┬┘                   close └┬┘
                      │  ← lower wick             │
               low   ─┴─                     low ─┴─`, cap: "Body = open→close battle result. Wicks = the failed excursions." },
        { t: 'md', md: `### How to READ a candle (this is the skill)
Every candle is a story about a battle:
- **Big body, tiny wicks** — one side dominated start to finish. Conviction.
- **Long lower wick** ("hammer" shape) — sellers pushed price down hard... and buyers slammed it all the way back up. Sellers FAILED. Potentially bullish, especially after a decline.
- **Long upper wick** — buyers pushed up and got rejected. Buyers failed.
- **Tiny body, wicks both sides (doji)** — stalemate. Indecision. Meaningful mostly after a strong trend (the trend's engine may be stalling).

**The single most important idea:** a candle's meaning comes from *where it appears*. A hammer after a long decline into support = buyers defending. The identical candle in the middle of nowhere = noise. Context is everything — this theme will repeat through Levels 5–9.` },
        { t: 'chart', data: [[100,102,99,101.5],[101.5,103,101,102.5],[102.5,103,98,98.5],[98.5,99,94,94.8],[94.8,95.5,90,91],[91,92,87,87.5],[87.5,88.5,84,88.2],[88.2,91,87.8,90.5],[90.5,93,90,92.7],[92.7,95,92,94.6]],
          opts: { annotations: [{ index: 6, text: "hammer: sellers rejected", above: false }] },
          cap: "A decline ending in a hammer (long lower wick), followed by recovery. The wick shows sellers lost control." },
        { t: 'md', md: `### Timeframes
- **1m/5m** — day trading noise and precision.
- **1h/4h** — swing trading structure.
- **Daily** — the most-watched timeframe in the world; where the big money decisions show.
- **Weekly** — the tide.

Rule of thumb: **trade on one timeframe, get context from the one above it.** A 5-minute buy signal against a daily downtrend is usually a trap.` }
      ],
      alt: [
        { label: "Like I'm 10", md: `A candle is like the score summary of one round of tug-of-war. The fat part shows where the round started and ended. The skinny lines (wicks) show the farthest each team dragged the rope before getting pulled back. A long skinny line at the bottom means the red team dragged it way down but got yanked all the way back — they wasted all that effort and lost the round. That's why traders get excited: the red team looks exhausted.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Candlestick anatomy",
          q: "A daily candle: open $50, high $58, low $49.50, close $50.80. What does this candle tell you?",
          opts: [
            { text: "Strongly bullish — it closed higher than it opened", why: "It closed up only $0.80 after reaching $58. Technically green, but the story is the giant failed rally." },
            { text: "Buyers pushed price up $8 intraday but got almost fully rejected — a warning for bulls", why: "" },
            { text: "Nothing — one candle means nothing", why: "One candle is never a complete signal, but an $8 rejection wick is real information about where sellers are." },
            { text: "The stock will crash tomorrow", why: "Candles show probabilities and pressure, never certainties. A rejection wick is a caution flag, not a crash forecast." }
          ],
          correct: 1,
          why: "The body is tiny (+0.80) but the upper wick is huge ($7.20 of rejected gains). Someone sold hard into that rally. Read candles as battles: buyers charged, sellers held the hill.",
          retry: { q: "A candle after a long downtrend: open $30, low $26, close $29.80, high $30.10. The dominant feature is…", opts: ["A long upper wick — bearish rejection", "A long lower wick — sellers pushed to $26 and buyers fully reversed it", "A giant body — strong trend day", "A doji — pure indecision"], correct: 1, why: "Price fell $4 and recovered nearly all of it — a hammer. After a downtrend, that's the sellers-are-failing signature." }
        },
        {
          t: 'mc', topic: "Candlestick anatomy",
          q: "Where does a doji (tiny body, wicks both sides) carry the MOST meaning?",
          opts: [
            { text: "In the middle of a sideways, choppy range", why: "In chop, indecision candles are everywhere and mean nothing — the whole range is indecision." },
            { text: "After a long, steep trend", why: "" },
            { text: "It always means the same thing anywhere", why: "Context determines meaning. The same candle is signal in one spot and noise in another." },
            { text: "On the 1-second chart", why: "Ultra-short timeframes are dominated by noise; individual candle patterns carry little weight there." }
          ],
          correct: 1,
          why: "After a strong trend, a doji says the winning side suddenly couldn't push further — the engine stalling. That's information. The same doji inside chop is just more chop. Location, location, location.",
        },
        {
          t: 'match', topic: "Candlestick anatomy",
          q: "Match the candle description to its story:",
          pairs: [
            ["Big green body, no wicks", "Buyers dominated the entire period"],
            ["Long lower wick after a decline", "Sellers pushed down and failed — potential reversal"],
            ["Long upper wick after a rally", "Buyers pushed up and were rejected"],
            ["Tiny body, long wicks both sides", "Stalemate / indecision"]
          ],
          why: "Candle reading = translating shapes into who-won-the-battle stories."
        }
      ]
    },
    {
      id: "3-2", title: "Volume: the lie detector", topics: ["Volume basics"],
      blocks: [
        { t: 'md', md: `### Price tells you WHAT happened. Volume tells you HOW MUCH it matters.
Volume = shares traded per candle, drawn as bars under the chart. It measures participation — how much money voted on that move.

**The core principle: moves on high volume are trustworthy; moves on low volume are suspect.**
- Breakout on 4× average volume → real money committed. Respect it.
- Breakout on half average volume → few participants; likely to fail and reverse ("fakeout").
- A trend rising on *shrinking* volume → running out of believers. Caution.
- Panic selloff into *enormous* volume after a long decline → possible **capitulation**: the last scared holders dumping to big buyers. Often near bottoms.` },
        { t: 'chart', volume: true, data: [[50,51,49.5,50.5,800],[50.5,51.5,50,51,900],[51,52,50.5,51.8,850],[51.8,52,50.8,51.2,700],[51.2,52.1,51,52,750],[52,54.5,51.9,54.2,4200],[54.2,55.5,53.8,55.1,3800],[55.1,56,54.5,55.8,2900],[55.8,56.2,55,55.5,1200],[55.5,56.5,55.2,56.2,1400]],
          opts: { volume: true, lines: [{ y: 52, label: "resistance", color: "#f85149" }], annotations: [{ index: 5, text: "breakout + 5x volume", above: true }] },
          cap: "A breakout through resistance on 5× normal volume — participation confirms the move." },
        { t: 'warn', md: `The #1 volume mistake: buying a breakout WITHOUT checking volume. Low-volume breakouts are among the most common traps in trading — the move has no fuel, and the snap-back stops you out. Volume is your free lie detector. Use it on every breakout, always.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Volume basics",
          q: "Stock breaks above a 3-month resistance level... on 40% of its average daily volume. Best interpretation?",
          opts: [
            { text: "Bullish — a breakout is a breakout", why: "The level breaking matters far less than WHO broke it. Almost nobody participated in this one." },
            { text: "Suspicious — low participation makes this a likely fakeout", why: "" },
            { text: "Bearish — low volume means the stock is dying", why: "Low volume on a random day means little. It's specifically low volume ON A BREAKOUT that signals weakness of the move." },
            { text: "Volume is irrelevant to breakouts", why: "Volume is the single best confirmation tool for breakouts — it separates real moves from traps." }
          ],
          correct: 1,
          why: "A real breakout requires real money pushing through the sellers stationed at resistance. On 40% volume, that money didn't show up — a snap-back is likely. Wait for volume, or for a successful retest.",
        },
        {
          t: 'mc', topic: "Volume basics",
          q: "After falling for 6 weeks, a stock drops 12% in one day on the highest volume in a year, then stabilizes. What might this be?",
          opts: [
            { text: "Capitulation — panicked holders dumping en masse, often near a bottom", why: "" },
            { text: "Proof it's going to zero", why: "Possible, but extreme-volume flushes after long declines historically mark exhaustion more often than acceleration — the panic sellers are finally out." },
            { text: "A low-volume fakeout", why: "This is the opposite — record HIGH volume." },
            { text: "Institutional accumulation at the top", why: "Accumulation happens quietly at lows; this describes a public panic event. (Though note: someone WAS buying all those panicked shares…)" }
          ],
          correct: 0,
          why: "Capitulation: the last scared holders finally puke their shares — and note that every panicked sale requires a willing BUYER. Record volume means big money absorbed the panic. It doesn't guarantee a bottom, but it often marks seller exhaustion.",
        },
        {
          t: 'fill', topic: "Volume basics",
          q: "A price move on unusually high volume is considered more ____ than the same move on low volume.",
          a: ["reliable", "trustworthy", "meaningful", "significant", "valid"],
          why: "Volume = participation = conviction. Big moves need big money behind them to stick."
        }
      ]
    },
    {
      id: "3-3", title: "Gaps: when price teleports", topics: ["Gaps"],
      blocks: [
        { t: 'md', md: `### What is a gap?
A **gap** is empty space between one candle's close and the next candle's open — price "teleported" without trading in between. On daily charts, gaps come from overnight news: earnings, upgrades, macro events.

### The four gap types
- **Common gap** — small, no news, in a range. Usually fills fast (price returns to close the gap). Noise.
- **Breakaway gap** — gaps OUT of a long consolidation on news + volume. Starts new trends. Often does NOT fill for a long time.
- **Continuation gap** — mid-trend gap in the trend's direction. The trend is healthy.
- **Exhaustion gap** — a final euphoric gap late in an extended trend, which then reverses. The last buyers arriving at the party as smart money leaves.

### "Gaps always fill" — the myth
You'll hear this constantly. Common gaps usually fill *eventually*; breakaway gaps may not fill for years. "It has to fill the gap" is not a trading plan — it's a hope with a slogan.` },
        { t: 'example', md: `**NVIDIA, May 25, 2023.** After a blowout AI-driven earnings report, NVDA gapped up ~24% overnight — from ~$305 close to ~$385 open. Traders waiting to "buy the gap fill" never got it; the stock kept climbing for a year. A breakaway/continuation gap on historic news and volume is fuel, not a discount coupon. Meanwhile, thousands of small overnight gaps on no-news stocks fill by lunchtime the same day. Classify the gap before you trade it.` },
        { t: 'warn', md: `**Gap risk is why overnight positions carry danger.** Your stop-loss cannot protect you through a gap: if you hold with a stop at $48 and bad earnings gap the stock from $50 to $38, you're filled near $38, not $48. This is why traders cut size (or use options) around earnings — Level 13 covers this in depth.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Gaps",
          q: "You hold shares at $50 with a stop-loss at $48. Terrible news hits overnight and the stock opens at $38. Where does your stop get you out?",
          opts: [
            { text: "$48 — that's what stops are for", why: "A stop is not a force field. It triggers when price trades at/through the level, then fills at the best available price — which after a gap is near the open, $38." },
            { text: "Around $38 — the stop triggers at the open, the first available price", why: "" },
            { text: "It cancels automatically on news", why: "Stops don't know about news. It simply triggered at the first opportunity — far below your level." },
            { text: "$50 — you're insured at your entry", why: "No such insurance exists in stock trading (a protective PUT option is the closest thing — Level 15)." }
          ],
          correct: 1,
          why: "Stops protect you DURING market hours, not ACROSS them. Gap risk must be managed by position size (Level 10) or options (Level 15) — never assume the stop price is guaranteed.",
        },
        {
          t: 'mc', topic: "Gaps",
          q: "A stock consolidates sideways for 5 months, then gaps up 12% on massive volume after a game-changing product announcement. Which gap type, and the usual implication?",
          opts: [
            { text: "Common gap — will fill by Friday", why: "Common gaps are small, newsless, inside ranges. This one has news, volume and a range escape — the opposite profile." },
            { text: "Breakaway gap — often the start of a new trend, may not fill for a long time", why: "" },
            { text: "Exhaustion gap — the end is near", why: "Exhaustion gaps come LATE in extended trends. This one is escaping a long base — the beginning, not the end." },
            { text: "All gaps are the same", why: "Gap type (position in trend + news + volume) dramatically changes the odds." }
          ],
          correct: 1,
          why: "Breakaway gap: long base + catalyst + volume = institutions repricing the stock. Waiting for 'the fill' on these means missing the trend. Classify, then act.",
        }
      ]
    }
  ],
  summary: `- Candles encode the open/high/low/close battle. **Bodies = conviction, wicks = rejection.** Meaning comes from context, not the shape alone.
- **Volume is the lie detector**: high-volume moves are real; low-volume breakouts are traps; record-volume panics often mark exhaustion.
- **Gaps** teleport price past your stops. Classify them (common / breakaway / continuation / exhaustion) — never chant "gaps always fill."
- Trade one timeframe; take context from the one above.`,
  cheatsheet: `- Long lower wick after decline = hammer = sellers failed (bullish clue)
- Long upper wick after rally = rejection (bearish clue)
- Doji = stalemate; matters after strong trends only
- Breakout valid? → check volume (want 1.5-3×+ average)
- Stops do NOT protect through gaps — size does.`,
  mistakes: [
    "Memorizing candle names without reading the battle they describe",
    "Trading breakouts without checking volume",
    "Believing every gap must fill",
    "Holding oversized positions through earnings, trusting a stop-loss to save them"
  ],
  flashcards: [
    { f: "OHLC", b: "Open, High, Low, Close — the four prices in every candle" },
    { f: "Candle body", b: "The open-to-close range; shows which side won the period" },
    { f: "Wick (shadow)", b: "The failed excursion beyond the body — rejected prices" },
    { f: "Doji", b: "Tiny body, wicks both sides — indecision; meaningful after trends" },
    { f: "Hammer", b: "Long lower wick after a decline — sellers pushed down and failed" },
    { f: "Volume", b: "Shares traded per candle — measures participation/conviction" },
    { f: "Capitulation", b: "Panic selling climax on huge volume, often near bottoms" },
    { f: "Gap", b: "Empty space between one close and the next open — price teleported" },
    { f: "Breakaway gap", b: "Gap out of a long base on news+volume; starts trends, rarely fills soon" },
    { f: "Exhaustion gap", b: "Late-trend euphoric gap that reverses — the last buyers arriving" },
    { f: "Gap risk", b: "Stops can't protect across gaps; overnight news can jump right past them" }
  ],
  challenge: `**Assignment:** Open a free chart (TradingView) of any large stock on the DAILY timeframe. Find and screenshot/sketch: (1) one candle with a dominant body, (2) one hammer-type rejection, (3) one gap. For each, write one sentence: who won the battle and how do you know?`
});

/* ================= LEVEL 4 ================= */
COURSE.levels.push({
  id: 4, title: "Technical Analysis Foundations", icon: "🧭",
  lessons: [
    {
      id: "4-1", title: "Why technical analysis works (and when it doesn't)", topics: ["TA philosophy"],
      blocks: [
        { t: 'md', md: `### What technical analysis actually is
**Technical analysis (TA)** is reading price and volume history to estimate probabilities of future moves. Not certainties — probabilities.

### Why would squiggles on a chart predict anything? Three honest reasons:
**1. Charts are footprints of real behavior.** Institutions can't hide their size (Level 2). Accumulation, distribution, panic, euphoria — all leave marks in price and volume. TA is tracking, like reading animal prints.

**2. Human psychology repeats.** The trader who bought at $100 and watched it drop to $80 desperately wants to "get out even" — so a wall of sellers appears if price returns to $100. Fear, greed, regret and anchoring create repeating patterns because people don't change.

**3. Self-fulfilling prophecy.** Millions watch the same levels and moving averages. If everyone buys the bounce at the 200-day moving average, the bounce happens *because* they believe it. This is real, and it's also why famous signals sometimes get "front-run" and stop working.

### When TA fails (equally important)
- **News nukes everything.** No pattern survives surprise earnings, or a pandemic headline.
- **Illiquid stocks** — footprint-reading requires footprints; thin stocks are noise.
- **Over-fitting** — with enough lines, any chart "predicted" anything in hindsight. The test is: would this line have been drawn the same way BEFORE the move?
- **TA is not a crystal ball.** A good technical setup might win 55% of the time. The entire profession is built on small edges + risk management, not prediction.` },
        { t: 'story', md: `Two traders look at the same chart. The amateur asks: "Where will price go?" The professional asks: "Where am I wrong, how much do I make if I'm right, and what are the odds?" TA answers the professional's questions well and the amateur's question badly. Adopt the professional's questions now and the rest of this course will click.` }
      ],
      alt: [
        { label: "Like I'm 15", md: `Imagine your school cafeteria. You've noticed: when pizza is served, the line is huge by 11:58. You can't PROVE tomorrow's line, but you can bet on the pattern because the same hungry humans behave the same way every pizza day. TA is that: humans + money behave in patterns. Some days there's a fire drill (news!) and the pattern breaks completely. Pattern + probability, never certainty.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "TA philosophy",
          q: "Why do sellers often appear when a falling stock rises back to a price where many people originally bought?",
          opts: [
            { text: "The company issues more shares there", why: "Companies don't issue shares at specific chart levels tied to your entry." },
            { text: "Trapped buyers anchored to their entry want to 'get out even', creating real sell pressure", why: "" },
            { text: "It's a legal requirement", why: "No law makes anyone sell at any price." },
            { text: "Pure coincidence", why: "The 'get me out at break-even' urge is one of the most documented behaviors in finance — it repeats far too consistently to be coincidence." }
          ],
          correct: 1,
          why: "This is anchoring + regret in action, and it's the psychological engine behind resistance levels (Level 8). Chart levels work because humans remember their pain.",
        },
        {
          t: 'mc', topic: "TA philosophy",
          q: "A perfect bullish setup forms, you buy... and the stock's CEO resigns that evening, gapping it down 15%. What's the correct takeaway?",
          opts: [
            { text: "TA is worthless", why: "One loss doesn't invalidate a probabilistic method — just as one rainy day doesn't invalidate weather forecasting." },
            { text: "TA gives probabilities, not certainties; surprises happen — which is exactly why position sizing and risk management exist", why: "" },
            { text: "You should have drawn a better trendline", why: "No line predicts a surprise resignation. Believing TA can foresee news leads to overconfidence and oversizing." },
            { text: "Never trade again", why: "The lesson is to size positions so that surprise losses are survivable — not to quit." }
          ],
          correct: 1,
          why: "Even a great edge loses 40%+ of the time. The professional response to uncertainty isn't better prediction — it's sizing every trade so no single surprise can hurt you badly. This mindset IS the course.",
        },
        {
          t: 'fill', topic: "TA philosophy",
          q: "When millions of traders act on the same chart level and thereby cause the expected move, TA works as a self-____ prophecy.",
          a: ["fulfilling"],
          why: "Widely-watched levels work partly because they're widely watched — belief creates the orders that create the move."
        }
      ]
    },
    {
      id: "4-2", title: "Dow Theory & the anatomy of a trend", topics: ["Dow Theory", "Trend structure"],
      blocks: [
        { t: 'md', md: `### Dow Theory: TA's 120-year-old constitution
Charles Dow's core ideas still underpin everything:
1. **Price discounts everything** — all known info is already in the price. You trade *reactions*, not news itself.
2. **Markets move in trends** — and a trend in force is more likely to continue than reverse.
3. **Trends have three phases** — *accumulation* (smart money buys quietly), *public participation* (the obvious middle, where trend-followers profit), *distribution/euphoria* (smart money sells to the excited public).
4. **Volume confirms trend** — healthy uptrends see volume expand on rallies, shrink on pullbacks.
5. **A trend persists until it gives clear reversal signals** — don't guess tops and bottoms; let the market prove the change.

### The mechanical definition of trend (memorize this)
- **Uptrend = Higher Highs (HH) + Higher Lows (HL)**
- **Downtrend = Lower Highs (LH) + Lower Lows (LL)**
- **Range = neither** — overlapping highs/lows, no structure.` },
        { t: 'ascii', text: `UPTREND: higher highs, higher lows        THE MOMENT OF DOUBT:

              HH2                                     HH
             /  \\                                    /  \\
        HH1 /    \\  /                          HL   /    \\
       /  \\/      \\/                          \\  /      \\___ price breaks
      /   HL2     HL3  ← each dip             \\/            below last HL:
 ____/                    holds higher        LL forms  →   uptrend OVER?
 HL1                                          (structure break)`, cap: "Trend = structure. The trend is intact until a Higher Low fails." },
        { t: 'md', md: `### Why "the trend is your friend" is real (not a poster slogan)
A trend exists because some persistent imbalance — an institution accumulating for months, a story attracting new money weekly — keeps pushing one way. That imbalance doesn't vanish because the chart looks "too high." Fighting trends means fighting whoever has been winning, with more money than you.

**The break of structure (BOS)** — when an uptrend prints a lower low — is the earliest objective evidence a trend may be ending. Before that, "it's too expensive" is an opinion. After it, caution is evidence-based. Level 7 goes deep here.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Trend structure",
          q: "A stock prints these swing points in order: low $40, high $50, low $44, high $55, low $48. What's the trend?",
          opts: [
            { text: "Downtrend", why: "Downtrends need LOWER highs and LOWER lows. Here both are rising." },
            { text: "Uptrend — higher highs (50→55) and higher lows (40→44→48)", why: "" },
            { text: "Range-bound", why: "Ranges have overlapping, directionless swings. These stair-step upward clearly." },
            { text: "Cannot tell from swing points", why: "Swing points are exactly how trend is defined — HH+HL = uptrend, by definition." }
          ],
          correct: 1,
          why: "Highs: 50 → 55 (higher). Lows: 40 → 44 → 48 (higher). Textbook uptrend. This mechanical definition beats gut feelings every time.",
          retry: { q: "Swing points: high $80, low $70, high $76, low $65. Trend?", opts: ["Uptrend", "Downtrend — lower high (80→76) and lower low (70→65)", "Range", "Reversal"], correct: 1, why: "Both the highs and the lows are stepping DOWN — a downtrend by definition." }
        },
        {
          t: 'mc', topic: "Dow Theory",
          q: "In Dow Theory's three phases, when does 'smart money' typically buy?",
          opts: [
            { text: "During euphoria, when everything looks amazing", why: "Euphoria is when smart money SELLS — to the excited public. That's distribution." },
            { text: "During accumulation — quietly, when the asset is ignored or hated", why: "" },
            { text: "Exactly at the bottom tick", why: "Nobody buys the exact bottom consistently. Accumulation happens across a whole quiet region, not one magic price." },
            { text: "Smart money doesn't buy stocks", why: "Institutions are most of the market — the question is when they buy." }
          ],
          correct: 1,
          why: "Accumulation happens in boredom and pessimism; distribution happens in excitement. If a trade feels comfortable and obvious and everyone agrees — ask which phase you're really in.",
        },
        {
          t: 'mc', topic: "Trend structure",
          q: "In a long uptrend, price breaks below the most recent higher low for the first time. What is the professional read?",
          opts: [
            { text: "Meaningless noise", why: "A first break of structure is the earliest OBJECTIVE warning a trend gives. Ignoring it is how winners become round-trips." },
            { text: "Structure break — the uptrend's pattern has failed; reduce risk / tighten up / stop buying dips blindly", why: "" },
            { text: "Guaranteed crash — short everything", why: "A structure break raises caution, it doesn't guarantee reversal. Aggressive shorting on the first break is premature — trends sometimes repair." },
            { text: "A buying opportunity, since it's cheaper now", why: "'Cheaper' in a broken structure is how every catastrophic averaging-down story begins. Buy dips in intact trends, not broken ones." }
          ],
          correct: 1,
          why: "HH+HL was the definition of the uptrend; a lower low breaks the definition. It doesn't predict collapse — it removes the evidence supporting bullishness. Trade evidence, not hope.",
        }
      ]
    },
    {
      id: "4-3", title: "Your first chart reads (practice)", topics: ["Chart reading"],
      blocks: [
        { t: 'md', md: `### Time to apply everything from Levels 1–4
Below are practice charts. For each, before reading the caption, ask yourself the professional's questions:
1. What's the **trend** (HH/HL or LH/LL)?
2. What do the **candles** say (bodies vs wicks) at the key spots?
3. Does **volume** confirm or contradict?
Then take the quiz — it uses fresh charts.` },
        { t: 'chart', data: [[40,41,39.5,40.8],[40.8,42.5,40.5,42.2],[42.2,42.8,41,41.4],[41.4,44,41.2,43.7],[43.7,45.5,43.4,45.2],[45.2,45.8,43.8,44.1],[44.1,46.5,44,46.2],[46.2,48,45.9,47.7],[47.7,48.2,46.3,46.7],[46.7,49.5,46.5,49.2]],
          opts: { trend: [{ x1Index: 0, y1: 39.5, x2Index: 9, y2: 46.6, color: '#3fb950', label: 'rising support' }] },
          cap: "Read: higher highs, higher lows, dips are shallow and get bought. A healthy uptrend — pullbacks are opportunities, not warnings." },
        { t: 'chart', volume: true, data: [[80,82,79,81.5,1000],[81.5,83,81,82.5,900],[82.5,83.5,82,83,700],[83,83.4,81.5,81.8,600],[81.8,82,79,79.3,1800],[79.3,79.5,76,76.4,2600],[76.4,78,76,77.5,900],[77.5,77.8,74.5,74.9,2400],[74.9,75.5,72,72.4,2800],[72.4,74,72.2,73.6,1100]],
          opts: { volume: true },
          cap: "Read: rally stalls (shrinking volume into the highs), then heavy red candles on EXPANDING volume. Sellers are in control — lower highs, lower lows, volume confirms the downtrend." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Chart reading",
          q: "A stock makes: high $60 → low $52 → high $58 → low $53.5 → high $57 → low $54.5. Highs are falling but lows are RISING. What is this?",
          opts: [
            { text: "A clean uptrend", why: "Uptrends need higher HIGHS too — these highs are falling." },
            { text: "A clean downtrend", why: "Downtrends need lower LOWS — these lows are rising." },
            { text: "A contracting range (triangle) — the two sides are squeezing toward a decision", why: "" },
            { text: "Impossible price action", why: "This is extremely common — it's consolidation, and it's tradeable once it resolves." }
          ],
          correct: 2,
          why: "Falling highs + rising lows = a triangle/coil: sellers accept less, buyers pay more, the spring compresses. The eventual breakout (either way, confirmed by volume!) tends to be strong. Patterns like this are Level 5-7 material — you just read your first one from structure alone.",
        },
        {
          t: 'mc', topic: "Chart reading",
          q: "An uptrend's rallies happen on shrinking volume, while its pullbacks come on growing volume. Per Dow Theory, this trend is…",
          opts: [
            { text: "Healthy — volume doesn't matter in uptrends", why: "Volume confirmation is a Dow Theory pillar: healthy uptrends show the OPPOSITE pattern." },
            { text: "Showing warning signs — participation is fading on advances and growing on declines", why: "" },
            { text: "Guaranteed to reverse tomorrow", why: "Divergences are warnings that shift odds — never timers. Trends can limp higher for a while." },
            { text: "Being manipulated", why: "No manipulation needed — this is simply what fading demand looks like in the data." }
          ],
          correct: 1,
          why: "Volume should flow WITH the trend. When effort (volume) migrates to the down-moves, the crowd's conviction is quietly switching sides — reduce risk before the structure breaks, or at least stop adding.",
        },
        {
          t: 'mc', topic: "Chart reading",
          q: "Honest self-check: what is a realistic win rate for a GOOD technical setup traded well?",
          opts: [
            { text: "95%+ — good traders rarely lose", why: "Anyone advertising 95% win rates is selling something. Even elite traders lose constantly; they just lose SMALL." },
            { text: "Roughly 40-60%, with profits coming from winners being bigger than losers", why: "" },
            { text: "100% if you use enough indicators", why: "More indicators = more curve-fitting, not more certainty (Level 6 covers this trap)." },
            { text: "Under 10%", why: "That would be a losing method unless winners were enormous. Real edges live near the middle." }
          ],
          correct: 1,
          why: "Professional trading = modest win rates + asymmetric payoffs + iron risk control. A 45% win rate with 2:1 reward/risk is very profitable (Level 10 will prove it to you with math). Recalibrate your expectations now and you're ahead of 90% of beginners.",
        }
      ]
    }
  ],
  summary: `- TA works because of **institutional footprints, repeating psychology, and self-fulfilling levels** — and it fails on surprises, thin stocks, and over-fitted hindsight lines.
- **Uptrend = HH+HL. Downtrend = LH+LL.** Mechanical, not vibes. The first structure break is the first objective warning.
- Dow's phases: accumulation (boredom) → participation (the tradeable middle) → distribution (euphoria). Ask yourself which phase you're buying into.
- Expect 40-60% win rates. The edge is in payoff asymmetry and risk control, not in being right.`,
  cheatsheet: `- The professional's 3 questions: Where am I wrong? What do I make if right? What are the odds?
- Uptrend intact → buy dips. Structure broken → stop buying dips.
- Healthy trend: volume expands WITH trend, shrinks on pullbacks.
- Falling highs + rising lows = triangle = compression before a decision.`,
  mistakes: [
    "Treating TA as prediction instead of probabilities",
    "Calling tops/bottoms because price 'feels' too high/low instead of waiting for structure breaks",
    "Ignoring volume divergence in aging trends",
    "Expecting win rates above 60-70% and abandoning good systems during normal losing streaks"
  ],
  flashcards: [
    { f: "Technical analysis", b: "Using price/volume history to estimate probabilities of future moves" },
    { f: "Uptrend", b: "Higher highs + higher lows (HH + HL)" },
    { f: "Downtrend", b: "Lower highs + lower lows (LH + LL)" },
    { f: "Break of structure (BOS)", b: "Price violating the trend's swing pattern — first objective reversal warning" },
    { f: "Accumulation", b: "Smart money quietly buying during boredom/pessimism" },
    { f: "Distribution", b: "Smart money selling to the excited public during euphoria" },
    { f: "Self-fulfilling prophecy", b: "Widely-watched levels work because the watchers' orders make them work" },
    { f: "Price discounts everything", b: "Dow's principle: all known information is already reflected in price" },
    { f: "Volume confirmation", b: "Healthy trends show volume expanding in the trend direction" }
  ],
  challenge: `**Assignment:** Pull up daily charts of 5 well-known stocks. For each, label the current state: uptrend (HH+HL), downtrend (LH+LL), or range — using swing points only, no indicators. Then mark where the structure would BREAK. You've just defined, objectively, what would change your mind — the cornerstone habit of professional trading.`
});
