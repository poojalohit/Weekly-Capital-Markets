import { WeeklyDashboard } from '../types/marketData';

export const sampleDashboardData: WeeklyDashboard = {
  date: '2026-12-09',
  marketData: [
  {
    variable: "S&P 500 Index",
    latestLevel: 7258.06982421875,
    weeklyChange: 0.4919292238477066,
    ytdChange: 5.2467660282507875
  },
  {
    variable: "Nasdaq Composite Index",
    latestLevel: 24063.3828125,
    weeklyChange: 0.9961527779644972,
    ytdChange: 2.751187203876647
  },
  {
    variable: "VIX Index",
    latestLevel: 20.729999542236328,
    weeklyChange: -10.877044977428751,
    ytdChange: 44.66154677323328
  },
  {
    variable: "U.S. 10-Year Treasury Yield",
    latestLevel: 5.01,
    weeklyChange: 0.1,
    ytdChange: 19.856459330143544
  },
  {
    variable: "3-Month SOFR Rate",
    latestLevel: 3.91,
    weeklyChange: 0,
    ytdChange: 1.0335917312661507
  },
  {
    variable: "Gold (USD/oz)",
    latestLevel: 3858.5,
    weeklyChange: 1.9472614199181928,
    ytdChange: -12.03291676787476
  },
  {
    variable: "Crude Oil (WTI)",
    latestLevel: 82.31999969482422,
    weeklyChange: 0.894721644440837,
    ytdChange: 42.053491994895744
  },
  {
    variable: "USD/JPY",
    latestLevel: 161.08200073242188,
    weeklyChange: 0.21276298841009858,
    ytdChange: 2.9850501654426504
  },
  {
    variable: "EUR/USD",
    latestLevel: 1.0893245935440063,
    weeklyChange: 0.6623084859603555,
    ytdChange: -7.270154895156379
  },
  {
    variable: "BBB U.S. Corporate OAS",
    latestLevel: 120,
    weeklyChange: 1.6949152542372898,
    ytdChange: 18.811881188118807
  },
  {
    variable: "U.S. High Yield OAS",
    latestLevel: 360,
    weeklyChange: 1.4084507042253596,
    ytdChange: 28.11387900355872
  },
  {
    variable: "Bitcoin (USD)",
    latestLevel: 50428.75,
    weeklyChange: 6.382061755646491,
    ytdChange: -42.37295701415839
  }
],
  interpretation: `**This Week's Theme: "Stocks Up, But Investors Are Playing It Safe"**

The stock market had a good week—the S&P 500 (a basket of 500 large U.S. companies) rose +0.49%, and tech stocks (Nasdaq) gained +1.00%. Investors also bought gold (+1.95%), which is usually what people buy when they're nervous.

**What's driving the moves?**

• The VIX (often called the "fear index"—measures how volatile investors expect the market to be) is at 20.73
• Oil prices rose +0.89% on supply concerns
• Bitcoin gained +6.38%

**The bottom line:** Markets reflect the current mood—optimistic but hedged.`,
  usNarrative: `**1. What Happened This Week: "A Good Week for Stocks, But Investors Bought Insurance"**

In simple terms: U.S. stocks went up this week. Here's what moved and why:

• **S&P 500 rose +0.49% to 7,258** → The broad market reflects current economic conditions and Fed policy expectations
• **Nasdaq gained +1.00%** → Tech stocks performance
• **Bitcoin gained +6.38%** — down -42.37% year-to-date → When risky assets like Bitcoin rise, risk appetite is higher
• **Gold rose +1.95%** —  → Investors are maintaining "safe haven" allocations
• **Oil rose +0.89%** → Geopolitical concerns continue to support energy prices
• **The "fear index" (VIX) at 20.73** → Still in nervous territory (above 15 = cautious) 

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

The mood is **"Cautiously optimistic"**—the VIX in the nervous zone suggests worry.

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

Why Americans should care: Oil prices rose +0.89% this week. When oil costs more, gas prices eventually follow. It also adds to inflation worries—the Federal Reserve is watching prices closely to decide when to cut interest rates.

Market reaction: Oil prices rose +0.89% this week, gold jumped (investors buying "safety"), and the stock market's "fear gauge" stayed elevated.

**Europe's Central Bank Keeping Rates High**

What happened: The European Central Bank (like America's Federal Reserve, but for Europe) decided to keep interest rates high to fight inflation.

Why Americans should care: When major economies worldwide keep rates high, it suggests inflation is a global problem. This makes it harder for the Fed to cut rates, which means mortgages, car loans, and credit card rates stay expensive longer.

**China's Economy Still Sluggish**

What happened: China's manufacturing sector is still struggling (their PMI, a measure of factory activity, stayed below 50, which indicates shrinking activity).

Why Americans should care: China is the world's second-largest economy. When they're not buying as much, it can slow global growth and hurt U.S. companies that sell products there.

**The Bottom Line:** Global events this week are adding to uncertainty and keeping investors cautious, even as U.S. markets performed reasonably well.`,
  sources: [
    {
        category: "Equity & Volatility Data - Yahoo Finance",
        sources: [
            "VIX Index (^VIX) - https://finance.yahoo.com/quote/^VIX",
            "Gold (USD/oz) (GC=F) - https://finance.yahoo.com/quote/GC=F",
            "Crude Oil (WTI) (CL=F) - https://finance.yahoo.com/quote/CL=F",
            "S&P 500 Index (^GSPC) - https://finance.yahoo.com/quote/^GSPC",
            "EUR/USD (EURUSD=X) - https://finance.yahoo.com/quote/EURUSD=X",
            "USD/JPY (USDJPY=X) - https://finance.yahoo.com/quote/USDJPY=X",
            "Bitcoin (USD) (BTC-USD) - https://finance.yahoo.com/quote/BTC-USD",
            "Nasdaq Composite Index (^IXIC) - https://finance.yahoo.com/quote/^IXIC"
        ]
    },
    {
        category: "Interest Rates & Credit Spreads - FRED (Federal Reserve Economic Data)",
        sources: [
            "U.S. 10-Year Treasury Yield (DGS10) - https://fred.stlouisfed.org/series/DGS10",
            "U.S. High Yield OAS (BAMLH0A0HYM2) - https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
            "3-Month SOFR Rate (SOFR) - https://fred.stlouisfed.org/series/SOFR",
            "BBB U.S. Corporate OAS (BAMLC0A4CBBB) - https://fred.stlouisfed.org/series/BAMLC0A4CBBB"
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