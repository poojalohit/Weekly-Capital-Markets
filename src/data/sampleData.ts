import { WeeklyDashboard } from '../types/marketData';

export const sampleDashboardData: WeeklyDashboard = {
  date: '2026-11-25',
  marketData: [
  {
    variable: "S&P 500 Index",
    latestLevel: 7194.77001953125,
    weeklyChange: -0.5858630210628669,
    ytdChange: 4.328877402910043
  },
  {
    variable: "Nasdaq Composite Index",
    latestLevel: 23601.1171875,
    weeklyChange: -2.027614237397797,
    ytdChange: 0.7773025617049534
  },
  {
    variable: "VIX Index",
    latestLevel: 27.600000381469727,
    weeklyChange: 3.681440688731962,
    ytdChange: 92.60293460163366
  },
  {
    variable: "U.S. 10-Year Treasury Yield",
    latestLevel: 4.92,
    weeklyChange: 0.1,
    ytdChange: 17.703349282296656
  },
  {
    variable: "3-Month SOFR Rate",
    latestLevel: 3.94,
    weeklyChange: 0.5102040816326535,
    ytdChange: 1.808785529715758
  },
  {
    variable: "Gold (USD/oz)",
    latestLevel: 3571.39990234375,
    weeklyChange: -2.1909405197894056,
    ytdChange: -18.57829921869208
  },
  {
    variable: "Crude Oil (WTI)",
    latestLevel: 83.80000305175781,
    weeklyChange: 4.5278844526887125,
    ytdChange: 44.607423552184166
  },
  {
    variable: "USD/JPY",
    latestLevel: 159.1580047607422,
    weeklyChange: 0.14283242742543903,
    ytdChange: 1.7549759128221907
  },
  {
    variable: "EUR/USD",
    latestLevel: 1.098659634590149,
    weeklyChange: 0.13733778739480323,
    ytdChange: -6.475500193163562
  },
  {
    variable: "BBB U.S. Corporate OAS",
    latestLevel: 122,
    weeklyChange: -2,
    ytdChange: 20.79207920792079
  },
  {
    variable: "U.S. High Yield OAS",
    latestLevel: 372,
    weeklyChange: -1.0638297872340319,
    ytdChange: 32.384341637010685
  },
  {
    variable: "Bitcoin (USD)",
    latestLevel: 59948.8984375,
    weeklyChange: -2.0618618543495693,
    ytdChange: -31.49388499196063
  }
],
  interpretation: `**This Week's Theme: "Stocks Slip, Investors Stay Cautious"**

The stock market pulled back this week—the S&P 500 (a basket of 500 large U.S. companies) fell -0.59%, and tech stocks (Nasdaq) lost -2.03%. 

**What's driving the moves?**

• The VIX (often called the "fear index"—measures how volatile investors expect the market to be) is at 27.60
• Oil prices rose +4.53% on supply concerns
• Bitcoin fell -2.06%

**The bottom line:** Markets reflect the current mood—cautious and defensive.`,
  usNarrative: `**1. What Happened This Week: "Tech Slumps, Crypto Crashes, Defensive Posture Continues"**

In simple terms: U.S. stocks pulled back this week. Here's what moved and why:

• **S&P 500 fell -0.59% to 7,195** → The broad market reflects current economic conditions and Fed policy expectations
• **Nasdaq dropped -2.03%** → Tech stocks led the decline
• **Bitcoin fell -2.06%** — down -31.49% year-to-date → When risky assets like Bitcoin fall, it signals investors are reducing risk
• **Gold fell -2.19%** —  → Investors are watching gold
• **Oil rose +4.53%** → Geopolitical concerns continue to support energy prices
• **The "fear index" (VIX) at 27.60** → Still in nervous territory (above 15 = cautious) 

**2. What Caused These Moves**

• **Federal Reserve Held Steady on Rates**
  - What happened: Fed officials said they're not ready to cut rates yet—they want more evidence that inflation is under control
  - Why it matters: Affects mortgage rates, credit card interest. No rate cuts soon means borrowing costs stay higher
  - Market reaction: Stocks took it in stride; this was expected

• **Geopolitical Tensions**
  - What happened: Conflicts in the Red Sea region are disrupting shipping and creating oil supply concerns
  - Why it matters: Could raise gas prices and contribute to inflation
  - Market reaction: Oil and gold both rose; investors monitoring escalation

**3. How Are Investors Feeling?**

The mood is **"Cautious and defensive"**—the VIX in the nervous zone suggests worry.

**4. What Would a Pro Do With New Money?**

• **Consider:** A balanced approach—some stocks, some bonds
• **Be careful with:** Very long-term bonds if inflation surprises
• **Keep in mind:** Stay diversified.

**5. What to Watch Next Week**

• **PCE Inflation Report** — The Fed's favorite inflation measure. Higher than expected = rates stay higher longer
• **Consumer Confidence** — Affects spending
• **Wild card:** Middle East escalation could spike oil

**6. What These Numbers Mean (Plain English Guide)**

• **S&P 500 Index** — Tracks 500 of America's biggest companies. When it goes up, the broad stock market is generally doing well.
• **Nasdaq Composite Index** — Tracks mainly technology companies. "How tech stocks are doing."
• **VIX Index** — The "fear gauge." Higher = more worry; lower = more calm.
• **U.S. 10-Year Treasury Yield** — Influences mortgage rates and long-term borrowing.
• **3-Month SOFR Rate** — Key short-term rate tied to Fed policy.
• **Gold (USD/oz)** — People buy gold when they want a "safe" place for money in uncertain times.
• **Crude Oil (WTI)** — U.S. benchmark oil price. When it rises, gas and energy costs tend to follow.
• **USD/JPY** — Dollar vs yen. **EUR/USD** — Dollar vs euro.
• **BBB U.S. Corporate OAS** — Extra interest solid companies pay. Falling = lenders more comfortable.
• **U.S. High Yield OAS** — Extra interest riskier companies pay. **Bitcoin (USD)** — Volatile digital asset, often "risk-on."`,
  globalEvents: `**How World Events Affected U.S. Markets This Week**

**Middle East Tensions: Why You Might Pay More at the Pump**

What happened: Conflicts in the Red Sea region (near important shipping routes) continued this week, with attacks on commercial ships disrupting global trade.

Why Americans should care: Oil prices rose +4.53% this week. When oil costs more, gas prices eventually follow. It also adds to inflation worries—the Federal Reserve is watching prices closely to decide when to cut interest rates.

Market reaction: Oil prices rose +4.53% this week, investors watching safe havens, and the stock market's "fear gauge" stayed elevated.

**Europe's Central Bank Keeping Rates High**

What happened: The European Central Bank (like America's Federal Reserve, but for Europe) decided to keep interest rates high to fight inflation.

Why Americans should care: When major economies worldwide keep rates high, it suggests inflation is a global problem. This makes it harder for the Fed to cut rates, which means mortgages, car loans, and credit card rates stay expensive longer.

**China's Economy Still Sluggish**

What happened: China's manufacturing sector is still struggling (their PMI, a measure of factory activity, stayed below 50, which indicates shrinking activity).

Why Americans should care: China is the world's second-largest economy. When they're not buying as much, it can slow global growth and hurt U.S. companies that sell products there.

**The Bottom Line:** Global events this week are adding to uncertainty and keeping investors cautious, even as U.S. markets pulled back.`,
  sources: [
    {
        category: "Equity & Volatility Data - Yahoo Finance",
        sources: [
            "S&P 500 Index (^GSPC) - https://finance.yahoo.com/quote/^GSPC",
            "Nasdaq Composite Index (^IXIC) - https://finance.yahoo.com/quote/^IXIC",
            "USD/JPY (USDJPY=X) - https://finance.yahoo.com/quote/USDJPY=X",
            "VIX Index (^VIX) - https://finance.yahoo.com/quote/^VIX",
            "EUR/USD (EURUSD=X) - https://finance.yahoo.com/quote/EURUSD=X",
            "Crude Oil (WTI) (CL=F) - https://finance.yahoo.com/quote/CL=F",
            "Gold (USD/oz) (GC=F) - https://finance.yahoo.com/quote/GC=F",
            "Bitcoin (USD) (BTC-USD) - https://finance.yahoo.com/quote/BTC-USD"
        ]
    },
    {
        category: "Interest Rates & Credit Spreads - FRED (Federal Reserve Economic Data)",
        sources: [
            "3-Month SOFR Rate (SOFR) - https://fred.stlouisfed.org/series/SOFR",
            "BBB U.S. Corporate OAS (BAMLC0A4CBBB) - https://fred.stlouisfed.org/series/BAMLC0A4CBBB",
            "U.S. High Yield OAS (BAMLH0A0HYM2) - https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
            "U.S. 10-Year Treasury Yield (DGS10) - https://fred.stlouisfed.org/series/DGS10"
        ]
    },
    {
        category: "Economic Data & News",
        sources: [
            "Bureau of Labor Statistics (BLS) - Employment, CPI, PPI - https://www.bls.gov/",
            "Bureau of Economic Analysis (BEA) - GDP, PCE - https://www.bea.gov/",
            "Federal Reserve - Monetary Policy - https://www.federalreserve.gov/",
            "Trading Economics - Economic Calendar - https://tradingeconomics.com/calendar",
            "NewsAPI - Financial News Aggregation - https://newsapi.org/"
        ]
    },
    {
        category: "Verification Sources",
        sources: [
            "WSJ Markets - https://www.wsj.com/market-data",
            "MarketWatch - https://www.marketwatch.com/",
            "Bloomberg - https://www.bloomberg.com/markets",
            "CNBC - https://www.cnbc.com/markets/"
        ]
    }
]
};