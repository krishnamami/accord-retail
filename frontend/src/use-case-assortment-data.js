// The Assortment Exit Review cases shown for one monthly review (WB06, simulated preview).
// Generated from contextstudio/docs/mappings/wb06/site-cases-2024-06-25.json by scripts/wb06/site_cases.py,
// which recomputes them from the verified serving data. Do not edit by hand.
export const AE = {
 "night": "2024-06-25",
 "review": "Tue 25 Jun 22:00",
 "release": 34,
 "total": 1516,
 "stores": 10,
 "counts": {
  "peers": 429,
  "keep": 853,
  "noplan": 122,
  "watch": 84,
  "fix": 23,
  "exit": 5
 },
 "shown": 8,
 "cases": [
  {
   "key": "145/847",
   "q": "exit",
   "step": 6,
   "store": 145,
   "product": 847,
   "category": 50,
   "peers": 4,
   "name": "Store 145 \u00b7 product 847",
   "weeks": [
    {
     "week": "1 May",
     "sold": 5.0,
     "out_hours": 27,
     "in_stock": 0.76,
     "per_hour": 0.059
    },
    {
     "week": "8 May",
     "sold": 6.6,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.071
    },
    {
     "week": "15 May",
     "sold": 5.8,
     "out_hours": 1,
     "in_stock": 0.99,
     "per_hour": 0.052
    },
    {
     "week": "22 May",
     "sold": 5.7,
     "out_hours": 9,
     "in_stock": 0.92,
     "per_hour": 0.056
    },
    {
     "week": "29 May",
     "sold": 4.2,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.045
    },
    {
     "week": "5 Jun",
     "sold": 4.2,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.037
    },
    {
     "week": "12 Jun",
     "sold": 3.8,
     "out_hours": 3,
     "in_stock": 0.97,
     "per_hour": 0.035
    },
    {
     "week": "19 Jun",
     "sold": 4.7,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.049
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Fired",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "25th",
    "per_hour": "25th",
    "h1": "25th",
    "h2": "25th"
   },
   "head": "Store 145 \u00b7 product 847 \u00b7 category 50, 4 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "The slowest of the 4 products in its category per hour on the shelf, in both months \u2014 and Replenishment wants to reorder it",
   "fact": "25th pct \u00b7 plan for 4 teams",
   "why": "In stock 90% of trading hours, it still ranks in the bottom quarter of the 4 products in its category per hour on the shelf, in weeks 1\u20134 (25th percentile) and weeks 5\u20138 (25th). Lack of stock doesn\u2019t explain it, and neither does one bad month. Last night Stock & Replenishment proposed reordering it; the plan stops that reorder if the exit is approved.",
   "rec": "Recommend exit to the Category Manager, with the exit plan above for the four teams it touches.",
   "btn": [
    "Approve exit and send the plan",
    "Keep for another month",
    "Ask the Buyer first"
   ],
   "metrics": [
    {
     "v": "25th",
     "l": "Percentile per day"
    },
    {
     "v": "25th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "90%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "4",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 40.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "94 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    },
    {
     "f": "Store stock position (WB01)",
     "v": "6 units \u00b7 Propose replenishment",
     "s": "Stock & Replenishment",
     "t": "24 Jun 22:04"
    },
    {
     "f": "Open supplier lines (WB02)",
     "v": "3 lines \u00b7 12 units for this store",
     "s": "PO & Shipment Exceptions",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Batches on hand (WB03)",
     "v": "12.8 units \u00b7 best before Mon 1 Jul",
     "s": "Markdown & Clearance Review",
     "t": "Tue 25 Jun 22:00"
    },
    {
     "f": "Store forecast, next 4 days (WB05)",
     "v": "16 units",
     "s": "Forecast Change Response",
     "t": "Tue 25 Jun 22:00"
    }
   ],
   "plan": [
    {
     "team": "Replenishment Lead",
     "wb": "WB01",
     "action": "Stop reordering this product for the store",
     "detail": "Stock position 6, reorder point 9. Replenishment last night: Propose replenishment.",
     "gap": null
    },
    {
     "team": "Buyer",
     "wb": "WB02",
     "action": "Cancel or re-peg this store's units on open order lines",
     "detail": "12 units for this store on 3 open lines: W2-SUP-10-0623/5, W2-SUP-10-0624/5, W2-SUP-10-0625/5.",
     "gap": null
    },
    {
     "team": "Pricing",
     "wb": "WB03",
     "action": "Clear the stock left in the store",
     "detail": "12.8 units in 1 batch on hand, best before Mon 1 Jul.",
     "gap": null
    },
    {
     "team": "Demand Planner",
     "wb": "WB05",
     "action": "Take the store out of delivery splits for this product",
     "detail": "Forecast 16 units over the next 4 days; the store stops receiving a share.",
     "gap": null
    }
   ],
   "conflict": true
  },
  {
   "key": "118/250",
   "q": "exit",
   "step": 6,
   "store": 118,
   "product": 250,
   "category": 27,
   "peers": 9,
   "name": "Store 118 \u00b7 product 250",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.8,
     "out_hours": 2,
     "in_stock": 0.98,
     "per_hour": 0.025
    },
    {
     "week": "8 May",
     "sold": 4.5,
     "out_hours": 5,
     "in_stock": 0.96,
     "per_hour": 0.042
    },
    {
     "week": "15 May",
     "sold": 3.1,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.041
    },
    {
     "week": "22 May",
     "sold": 2.9,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.032
    },
    {
     "week": "29 May",
     "sold": 3.2,
     "out_hours": 44,
     "in_stock": 0.61,
     "per_hour": 0.047
    },
    {
     "week": "5 Jun",
     "sold": 3.1,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.035
    },
    {
     "week": "12 Jun",
     "sold": 2.2,
     "out_hours": 47,
     "in_stock": 0.58,
     "per_hour": 0.034
    },
    {
     "week": "19 Jun",
     "sold": 3.0,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.036
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Fired",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "11th",
    "per_hour": "11th",
    "h1": "11th",
    "h2": "22nd"
   },
   "head": "Store 118 \u00b7 product 250 \u00b7 category 27, 9 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "The slowest of the 9 products in its category per hour on the shelf, in both months",
   "fact": "11th pct \u00b7 plan for 4 teams",
   "why": "In stock 77% of trading hours, it still ranks in the bottom quarter of the 9 products in its category per hour on the shelf, in weeks 1\u20134 (11th percentile) and weeks 5\u20138 (22nd). Lack of stock doesn\u2019t explain it, and neither does one bad month.",
   "rec": "Recommend exit to the Category Manager, with the exit plan above for the four teams it touches.",
   "btn": [
    "Approve exit and send the plan",
    "Keep for another month",
    "Ask the Buyer first"
   ],
   "metrics": [
    {
     "v": "11th",
     "l": "Percentile per day"
    },
    {
     "v": "11th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "77%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "9",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 24.8 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "210 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    },
    {
     "f": "Store stock position (WB01)",
     "v": "26 units \u00b7 Monitor inbound",
     "s": "Stock & Replenishment",
     "t": "24 Jun 22:04"
    },
    {
     "f": "Open supplier lines (WB02)",
     "v": "3 lines \u00b7 15 units for this store",
     "s": "PO & Shipment Exceptions",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Batches on hand (WB03)",
     "v": "17.7 units \u00b7 best before Sun 30 Jun",
     "s": "Markdown & Clearance Review",
     "t": "Tue 25 Jun 22:00"
    },
    {
     "f": "Store forecast, next 4 days (WB05)",
     "v": "28 units",
     "s": "Forecast Change Response",
     "t": "Tue 25 Jun 22:00"
    }
   ],
   "plan": [
    {
     "team": "Replenishment Lead",
     "wb": "WB01",
     "action": "Stop reordering this product for the store",
     "detail": "Stock position 26, reorder point 17. Replenishment last night: Monitor inbound.",
     "gap": null
    },
    {
     "team": "Buyer",
     "wb": "WB02",
     "action": "Cancel or re-peg this store's units on open order lines",
     "detail": "15 units for this store on 3 open lines: W2-SUP-60-0623/1, W2-SUP-60-0624/1, W2-SUP-60-0625/1.",
     "gap": null
    },
    {
     "team": "Pricing",
     "wb": "WB03",
     "action": "Clear the stock left in the store",
     "detail": "17.7 units in 1 batch on hand, best before Sun 30 Jun.",
     "gap": null
    },
    {
     "team": "Demand Planner",
     "wb": "WB05",
     "action": "Take the store out of delivery splits for this product",
     "detail": "Forecast 28 units over the next 4 days; the store stops receiving a share.",
     "gap": null
    }
   ],
   "conflict": false
  },
  {
   "key": "182/424",
   "q": "exit",
   "step": 6,
   "store": 182,
   "product": 424,
   "category": 27,
   "peers": 8,
   "name": "Store 182 \u00b7 product 424",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.0,
     "out_hours": 14,
     "in_stock": 0.88,
     "per_hour": 0.02
    },
    {
     "week": "8 May",
     "sold": 7.0,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.062
    },
    {
     "week": "15 May",
     "sold": 2.7,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.03
    },
    {
     "week": "22 May",
     "sold": 2.3,
     "out_hours": 45,
     "in_stock": 0.6,
     "per_hour": 0.034
    },
    {
     "week": "29 May",
     "sold": 3.1,
     "out_hours": 9,
     "in_stock": 0.92,
     "per_hour": 0.03
    },
    {
     "week": "5 Jun",
     "sold": 1.7,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.017
    },
    {
     "week": "12 Jun",
     "sold": 2.2,
     "out_hours": 44,
     "in_stock": 0.61,
     "per_hour": 0.032
    },
    {
     "week": "19 Jun",
     "sold": 3.0,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.031
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Fired",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "12th",
    "per_hour": "12th",
    "h1": "25th",
    "h2": "12th"
   },
   "head": "Store 182 \u00b7 product 424 \u00b7 category 27, 8 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "The slowest of the 8 products in its category per hour on the shelf, in both months",
   "fact": "12th pct \u00b7 plan for 4 teams",
   "why": "In stock 82% of trading hours, it still ranks in the bottom quarter of the 8 products in its category per hour on the shelf, in weeks 1\u20134 (25th percentile) and weeks 5\u20138 (12th). Lack of stock doesn\u2019t explain it, and neither does one bad month.",
   "rec": "Recommend exit to the Category Manager, with the exit plan above for the four teams it touches.",
   "btn": [
    "Approve exit and send the plan",
    "Keep for another month",
    "Ask the Buyer first"
   ],
   "metrics": [
    {
     "v": "12th",
     "l": "Percentile per day"
    },
    {
     "v": "12th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "82%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "8",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 24.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "161 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    },
    {
     "f": "Store stock position (WB01)",
     "v": "15 units \u00b7 No action",
     "s": "Stock & Replenishment",
     "t": "24 Jun 22:04"
    },
    {
     "f": "Open supplier lines (WB02)",
     "v": "3 lines \u00b7 10 units for this store",
     "s": "PO & Shipment Exceptions",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Batches on hand (WB03)",
     "v": "10.4 units \u00b7 best before Thu 27 Jun",
     "s": "Markdown & Clearance Review",
     "t": "Tue 25 Jun 22:00"
    },
    {
     "f": "Store forecast, next 4 days (WB05)",
     "v": "16 units",
     "s": "Forecast Change Response",
     "t": "Tue 25 Jun 22:00"
    }
   ],
   "plan": [
    {
     "team": "Replenishment Lead",
     "wb": "WB01",
     "action": "Stop reordering this product for the store",
     "detail": "Stock position 15, reorder point 12. Replenishment last night: No action.",
     "gap": null
    },
    {
     "team": "Buyer",
     "wb": "WB02",
     "action": "Cancel or re-peg this store's units on open order lines",
     "detail": "10 units for this store on 3 open lines: W2-SUP-60-0623/6, W2-SUP-60-0624/6, W2-SUP-60-0625/6.",
     "gap": null
    },
    {
     "team": "Pricing",
     "wb": "WB03",
     "action": "Clear the stock left in the store",
     "detail": "10.4 units in 2 batches on hand, best before Thu 27 Jun.",
     "gap": null
    },
    {
     "team": "Demand Planner",
     "wb": "WB05",
     "action": "Take the store out of delivery splits for this product",
     "detail": "Forecast 16 units over the next 4 days; the store stops receiving a share.",
     "gap": null
    }
   ],
   "conflict": false
  },
  {
   "key": "556/200",
   "q": "exit",
   "step": 6,
   "store": 556,
   "product": 200,
   "category": 29,
   "peers": 11,
   "name": "Store 556 \u00b7 product 200",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.5,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.046
    },
    {
     "week": "8 May",
     "sold": 4.4,
     "out_hours": 28,
     "in_stock": 0.75,
     "per_hour": 0.052
    },
    {
     "week": "15 May",
     "sold": 3.0,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.034
    },
    {
     "week": "22 May",
     "sold": 2.4,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.024
    },
    {
     "week": "29 May",
     "sold": 2.3,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.024
    },
    {
     "week": "5 Jun",
     "sold": 2.6,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.028
    },
    {
     "week": "12 Jun",
     "sold": 2.6,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.028
    },
    {
     "week": "19 Jun",
     "sold": 2.8,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.025
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Fired",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "9th",
    "per_hour": "9th",
    "h1": "9th",
    "h2": "9th"
   },
   "head": "Store 556 \u00b7 product 200 \u00b7 category 29, 11 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "The slowest of the 11 products in its category per hour on the shelf, in both months",
   "fact": "9th pct \u00b7 plan for 4 teams",
   "why": "In stock 82% of trading hours, it still ranks in the bottom quarter of the 11 products in its category per hour on the shelf, in weeks 1\u20134 (9th percentile) and weeks 5\u20138 (9th). Lack of stock doesn\u2019t explain it, and neither does one bad month.",
   "rec": "Recommend exit to the Category Manager, with the exit plan above for the four teams it touches.",
   "btn": [
    "Approve exit and send the plan",
    "Keep for another month",
    "Ask the Buyer first"
   ],
   "metrics": [
    {
     "v": "9th",
     "l": "Percentile per day"
    },
    {
     "v": "9th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "82%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "11",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 23.6 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "160 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    },
    {
     "f": "Store stock position (WB01)",
     "v": "26 units \u00b7 No action",
     "s": "Stock & Replenishment",
     "t": "24 Jun 22:04"
    },
    {
     "f": "Open supplier lines (WB02)",
     "v": "3 lines \u00b7 23 units for this store",
     "s": "PO & Shipment Exceptions",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Batches on hand (WB03)",
     "v": "13.9 units \u00b7 best before Sat 29 Jun",
     "s": "Markdown & Clearance Review",
     "t": "Tue 25 Jun 22:00"
    },
    {
     "f": "Store forecast, next 4 days (WB05)",
     "v": "37 units",
     "s": "Forecast Change Response",
     "t": "Tue 25 Jun 22:00"
    }
   ],
   "plan": [
    {
     "team": "Replenishment Lead",
     "wb": "WB01",
     "action": "Stop reordering this product for the store",
     "detail": "Stock position 26, reorder point 24. Replenishment last night: No action.",
     "gap": null
    },
    {
     "team": "Buyer",
     "wb": "WB02",
     "action": "Cancel or re-peg this store's units on open order lines",
     "detail": "23 units for this store on 3 open lines: W2-SUP-40-0623/4, W2-SUP-40-0624/4, W2-SUP-40-0625/4.",
     "gap": null
    },
    {
     "team": "Pricing",
     "wb": "WB03",
     "action": "Clear the stock left in the store",
     "detail": "13.9 units in 1 batch on hand, best before Sat 29 Jun.",
     "gap": null
    },
    {
     "team": "Demand Planner",
     "wb": "WB05",
     "action": "Take the store out of delivery splits for this product",
     "detail": "Forecast 37 units over the next 4 days; the store stops receiving a share.",
     "gap": null
    }
   ],
   "conflict": false
  },
  {
   "key": "556/291",
   "q": "exit",
   "step": 6,
   "store": 556,
   "product": 291,
   "category": 27,
   "peers": 5,
   "name": "Store 556 \u00b7 product 291",
   "weeks": [
    {
     "week": "1 May",
     "sold": 4.0,
     "out_hours": 10,
     "in_stock": 0.91,
     "per_hour": 0.039
    },
    {
     "week": "8 May",
     "sold": 4.8,
     "out_hours": 10,
     "in_stock": 0.91,
     "per_hour": 0.047
    },
    {
     "week": "15 May",
     "sold": 6.2,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.071
    },
    {
     "week": "22 May",
     "sold": 5.6,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.056
    },
    {
     "week": "29 May",
     "sold": 3.9,
     "out_hours": 11,
     "in_stock": 0.9,
     "per_hour": 0.038
    },
    {
     "week": "5 Jun",
     "sold": 2.4,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.023
    },
    {
     "week": "12 Jun",
     "sold": 4.0,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.044
    },
    {
     "week": "19 Jun",
     "sold": 3.5,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.037
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Fired",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "20th",
    "per_hour": "20th",
    "h1": "20th",
    "h2": "20th"
   },
   "head": "Store 556 \u00b7 product 291 \u00b7 category 27, 5 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "The slowest of the 5 products in its category per hour on the shelf, in both months",
   "fact": "20th pct \u00b7 plan for 4 teams",
   "why": "In stock 87% of trading hours, it still ranks in the bottom quarter of the 5 products in its category per hour on the shelf, in weeks 1\u20134 (20th percentile) and weeks 5\u20138 (20th). Lack of stock doesn\u2019t explain it, and neither does one bad month.",
   "rec": "Recommend exit to the Category Manager, with the exit plan above for the four teams it touches.",
   "btn": [
    "Approve exit and send the plan",
    "Keep for another month",
    "Ask the Buyer first"
   ],
   "metrics": [
    {
     "v": "20th",
     "l": "Percentile per day"
    },
    {
     "v": "20th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "87%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "5",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 34.4 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "117 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    },
    {
     "f": "Store stock position (WB01)",
     "v": "11 units \u00b7 Monitor inbound",
     "s": "Stock & Replenishment",
     "t": "24 Jun 22:04"
    },
    {
     "f": "Open supplier lines (WB02)",
     "v": "3 lines \u00b7 9 units for this store",
     "s": "PO & Shipment Exceptions",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Batches on hand (WB03)",
     "v": "10.7 units \u00b7 best before Sun 30 Jun",
     "s": "Markdown & Clearance Review",
     "t": "Tue 25 Jun 22:00"
    },
    {
     "f": "Store forecast, next 4 days (WB05)",
     "v": "16 units",
     "s": "Forecast Change Response",
     "t": "Tue 25 Jun 22:00"
    }
   ],
   "plan": [
    {
     "team": "Replenishment Lead",
     "wb": "WB01",
     "action": "Stop reordering this product for the store",
     "detail": "Stock position 11, reorder point 8. Replenishment last night: Monitor inbound.",
     "gap": null
    },
    {
     "team": "Buyer",
     "wb": "WB02",
     "action": "Cancel or re-peg this store's units on open order lines",
     "detail": "9 units for this store on 3 open lines: W2-SUP-60-0623/2, W2-SUP-60-0624/2, W2-SUP-60-0625/2.",
     "gap": null
    },
    {
     "team": "Pricing",
     "wb": "WB03",
     "action": "Clear the stock left in the store",
     "detail": "10.7 units in 1 batch on hand, best before Sun 30 Jun.",
     "gap": null
    },
    {
     "team": "Demand Planner",
     "wb": "WB05",
     "action": "Take the store out of delivery splits for this product",
     "detail": "Forecast 16 units over the next 4 days; the store stops receiving a share.",
     "gap": null
    }
   ],
   "conflict": false
  },
  {
   "key": "151/757",
   "q": "fix",
   "step": 4,
   "store": 151,
   "product": 757,
   "category": 50,
   "peers": 10,
   "name": "Store 151 \u00b7 product 757",
   "weeks": [
    {
     "week": "1 May",
     "sold": 4.9,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.049
    },
    {
     "week": "8 May",
     "sold": 1.8,
     "out_hours": 89,
     "in_stock": 0.21,
     "per_hour": 0.078
    },
    {
     "week": "15 May",
     "sold": 0.0,
     "out_hours": 112,
     "in_stock": 0.0,
     "per_hour": 0.0
    },
    {
     "week": "22 May",
     "sold": 0.3,
     "out_hours": 109,
     "in_stock": 0.03,
     "per_hour": 0.1
    },
    {
     "week": "29 May",
     "sold": 3.3,
     "out_hours": 77,
     "in_stock": 0.31,
     "per_hour": 0.094
    },
    {
     "week": "5 Jun",
     "sold": 2.7,
     "out_hours": 78,
     "in_stock": 0.3,
     "per_hour": 0.079
    },
    {
     "week": "12 Jun",
     "sold": 2.5,
     "out_hours": 96,
     "in_stock": 0.14,
     "per_hour": 0.156
    },
    {
     "week": "19 Jun",
     "sold": 3.7,
     "out_hours": 80,
     "in_stock": 0.29,
     "per_hour": 0.116
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "10th",
    "per_hour": "60th",
    "h1": "40th",
    "h2": "60th"
   },
   "head": "Store 151 \u00b7 product 757 \u00b7 category 50, 10 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 73% of trading hours.",
   "fact": "in stock 27% \u00b7 60th pct per hour",
   "why": "Per day it ranks 10th percentile of 10 products, which would put it on an exit list. But it was missing 653 of 896 trading hours; per hour on the shelf it ranks 60th. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "10th",
     "l": "Percentile per day"
    },
    {
     "v": "60th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "27%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "10",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 19.2 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "653 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "145/90",
   "q": "fix",
   "step": 4,
   "store": 145,
   "product": 90,
   "category": 53,
   "peers": 7,
   "name": "Store 145 \u00b7 product 90",
   "weeks": [
    {
     "week": "1 May",
     "sold": 11.0,
     "out_hours": 43,
     "in_stock": 0.62,
     "per_hour": 0.159
    },
    {
     "week": "8 May",
     "sold": 9.6,
     "out_hours": 2,
     "in_stock": 0.98,
     "per_hour": 0.087
    },
    {
     "week": "15 May",
     "sold": 4.2,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.047
    },
    {
     "week": "22 May",
     "sold": 5.1,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.053
    },
    {
     "week": "29 May",
     "sold": 2.7,
     "out_hours": 67,
     "in_stock": 0.4,
     "per_hour": 0.06
    },
    {
     "week": "5 Jun",
     "sold": 1.4,
     "out_hours": 104,
     "in_stock": 0.07,
     "per_hour": 0.175
    },
    {
     "week": "12 Jun",
     "sold": 0.3,
     "out_hours": 105,
     "in_stock": 0.06,
     "per_hour": 0.043
    },
    {
     "week": "19 Jun",
     "sold": 4.8,
     "out_hours": 77,
     "in_stock": 0.31,
     "per_hour": 0.137
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "14th",
    "per_hour": "43rd",
    "h1": "29th",
    "h2": "57th"
   },
   "head": "Store 145 \u00b7 product 90 \u00b7 category 53, 7 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 49% of trading hours.",
   "fact": "in stock 51% \u00b7 43rd pct per hour",
   "why": "Per day it ranks 14th percentile of 7 products, which would put it on an exit list. But it was missing 436 of 896 trading hours; per hour on the shelf it ranks 43rd. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "14th",
     "l": "Percentile per day"
    },
    {
     "v": "43rd",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "51%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "7",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 39.1 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "436 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "343/380",
   "q": "fix",
   "step": 4,
   "store": 343,
   "product": 380,
   "category": 28,
   "peers": 23,
   "name": "Store 343 \u00b7 product 380",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.3,
     "out_hours": 41,
     "in_stock": 0.63,
     "per_hour": 0.046
    },
    {
     "week": "8 May",
     "sold": 4.7,
     "out_hours": 28,
     "in_stock": 0.75,
     "per_hour": 0.056
    },
    {
     "week": "15 May",
     "sold": 3.4,
     "out_hours": 17,
     "in_stock": 0.85,
     "per_hour": 0.036
    },
    {
     "week": "22 May",
     "sold": 3.3,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.044
    },
    {
     "week": "29 May",
     "sold": 3.5,
     "out_hours": 44,
     "in_stock": 0.61,
     "per_hour": 0.051
    },
    {
     "week": "5 Jun",
     "sold": 1.5,
     "out_hours": 92,
     "in_stock": 0.18,
     "per_hour": 0.075
    },
    {
     "week": "12 Jun",
     "sold": 4.2,
     "out_hours": 46,
     "in_stock": 0.59,
     "per_hour": 0.064
    },
    {
     "week": "19 Jun",
     "sold": 6.1,
     "out_hours": 38,
     "in_stock": 0.66,
     "per_hour": 0.082
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "22nd",
    "per_hour": "39th",
    "h1": "30th",
    "h2": "48th"
   },
   "head": "Store 343 \u00b7 product 380 \u00b7 category 28, 23 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 38% of trading hours.",
   "fact": "in stock 62% \u00b7 39th pct per hour",
   "why": "Per day it ranks 22nd percentile of 23 products, which would put it on an exit list. But it was missing 343 of 896 trading hours; per hour on the shelf it ranks 39th. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "22nd",
     "l": "Percentile per day"
    },
    {
     "v": "39th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "62%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "23",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 30.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "343 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "556/717",
   "q": "fix",
   "step": 4,
   "store": 556,
   "product": 717,
   "category": 25,
   "peers": 10,
   "name": "Store 556 \u00b7 product 717",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.2,
     "out_hours": 54,
     "in_stock": 0.52,
     "per_hour": 0.038
    },
    {
     "week": "8 May",
     "sold": 2.1,
     "out_hours": 85,
     "in_stock": 0.24,
     "per_hour": 0.078
    },
    {
     "week": "15 May",
     "sold": 3.0,
     "out_hours": 62,
     "in_stock": 0.45,
     "per_hour": 0.06
    },
    {
     "week": "22 May",
     "sold": 3.6,
     "out_hours": 50,
     "in_stock": 0.55,
     "per_hour": 0.058
    },
    {
     "week": "29 May",
     "sold": 5.3,
     "out_hours": 32,
     "in_stock": 0.71,
     "per_hour": 0.066
    },
    {
     "week": "5 Jun",
     "sold": 4.2,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.049
    },
    {
     "week": "12 Jun",
     "sold": 3.8,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.038
    },
    {
     "week": "19 Jun",
     "sold": 5.6,
     "out_hours": 21,
     "in_stock": 0.81,
     "per_hour": 0.062
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "20th",
    "per_hour": "40th",
    "h1": "50th",
    "h2": "30th"
   },
   "head": "Store 556 \u00b7 product 717 \u00b7 category 25, 10 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 38% of trading hours.",
   "fact": "in stock 62% \u00b7 40th pct per hour",
   "why": "Per day it ranks 20th percentile of 10 products, which would put it on an exit list. But it was missing 342 of 896 trading hours; per hour on the shelf it ranks 40th. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "20th",
     "l": "Percentile per day"
    },
    {
     "v": "40th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "62%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "10",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 29.8 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "342 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "18/632",
   "q": "fix",
   "step": 4,
   "store": 18,
   "product": 632,
   "category": 27,
   "peers": 9,
   "name": "Store 18 \u00b7 product 632",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.9,
     "out_hours": 51,
     "in_stock": 0.54,
     "per_hour": 0.048
    },
    {
     "week": "8 May",
     "sold": 4.4,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.049
    },
    {
     "week": "15 May",
     "sold": 3.7,
     "out_hours": 38,
     "in_stock": 0.66,
     "per_hour": 0.05
    },
    {
     "week": "22 May",
     "sold": 3.3,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.037
    },
    {
     "week": "29 May",
     "sold": 2.9,
     "out_hours": 42,
     "in_stock": 0.62,
     "per_hour": 0.042
    },
    {
     "week": "5 Jun",
     "sold": 3.8,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.048
    },
    {
     "week": "12 Jun",
     "sold": 4.0,
     "out_hours": 60,
     "in_stock": 0.46,
     "per_hour": 0.077
    },
    {
     "week": "19 Jun",
     "sold": 4.3,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.052
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "22nd",
    "per_hour": "33rd",
    "h1": "44th",
    "h2": "44th"
   },
   "head": "Store 18 \u00b7 product 632 \u00b7 category 27, 9 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 33% of trading hours.",
   "fact": "in stock 67% \u00b7 33rd pct per hour",
   "why": "Per day it ranks 22nd percentile of 9 products, which would put it on an exit list. But it was missing 299 of 896 trading hours; per hour on the shelf it ranks 33rd. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "22nd",
     "l": "Percentile per day"
    },
    {
     "v": "33rd",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "67%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "9",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 29.3 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "299 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/295",
   "q": "fix",
   "step": 4,
   "store": 182,
   "product": 295,
   "category": 25,
   "peers": 19,
   "name": "Store 182 \u00b7 product 295",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.2,
     "out_hours": 30,
     "in_stock": 0.73,
     "per_hour": 0.039
    },
    {
     "week": "8 May",
     "sold": 2.9,
     "out_hours": 38,
     "in_stock": 0.66,
     "per_hour": 0.039
    },
    {
     "week": "15 May",
     "sold": 3.5,
     "out_hours": 51,
     "in_stock": 0.54,
     "per_hour": 0.057
    },
    {
     "week": "22 May",
     "sold": 3.1,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.032
    },
    {
     "week": "29 May",
     "sold": 3.8,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.048
    },
    {
     "week": "5 Jun",
     "sold": 4.1,
     "out_hours": 48,
     "in_stock": 0.57,
     "per_hour": 0.064
    },
    {
     "week": "12 Jun",
     "sold": 3.4,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.043
    },
    {
     "week": "19 Jun",
     "sold": 4.3,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.054
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "21st",
    "per_hour": "32nd",
    "h1": "16th",
    "h2": "42nd"
   },
   "head": "Store 182 \u00b7 product 295 \u00b7 category 25, 19 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 31% of trading hours.",
   "fact": "in stock 69% \u00b7 32nd pct per hour",
   "why": "Per day it ranks 21st percentile of 19 products, which would put it on an exit list. But it was missing 282 of 896 trading hours; per hour on the shelf it ranks 32nd. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "21st",
     "l": "Percentile per day"
    },
    {
     "v": "32nd",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "69%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "19",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 28.3 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "282 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "263/642",
   "q": "fix",
   "step": 4,
   "store": 263,
   "product": 642,
   "category": 50,
   "peers": 8,
   "name": "Store 263 \u00b7 product 642",
   "weeks": [
    {
     "week": "1 May",
     "sold": 4.1,
     "out_hours": 7,
     "in_stock": 0.94,
     "per_hour": 0.039
    },
    {
     "week": "8 May",
     "sold": 4.1,
     "out_hours": 21,
     "in_stock": 0.81,
     "per_hour": 0.045
    },
    {
     "week": "15 May",
     "sold": 5.2,
     "out_hours": 40,
     "in_stock": 0.64,
     "per_hour": 0.072
    },
    {
     "week": "22 May",
     "sold": 2.8,
     "out_hours": 39,
     "in_stock": 0.65,
     "per_hour": 0.038
    },
    {
     "week": "29 May",
     "sold": 3.9,
     "out_hours": 46,
     "in_stock": 0.59,
     "per_hour": 0.059
    },
    {
     "week": "5 Jun",
     "sold": 4.5,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.055
    },
    {
     "week": "12 Jun",
     "sold": 4.0,
     "out_hours": 34,
     "in_stock": 0.7,
     "per_hour": 0.051
    },
    {
     "week": "19 Jun",
     "sold": 4.9,
     "out_hours": 32,
     "in_stock": 0.71,
     "per_hour": 0.061
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "25th",
    "per_hour": "38th",
    "h1": "38th",
    "h2": "25th"
   },
   "head": "Store 263 \u00b7 product 642 \u00b7 category 50, 8 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 28% of trading hours.",
   "fact": "in stock 72% \u00b7 38th pct per hour",
   "why": "Per day it ranks 25th percentile of 8 products, which would put it on an exit list. But it was missing 248 of 896 trading hours; per hour on the shelf it ranks 38th. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "25th",
     "l": "Percentile per day"
    },
    {
     "v": "38th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "72%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "8",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 33.5 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "248 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/151",
   "q": "fix",
   "step": 4,
   "store": 182,
   "product": 151,
   "category": 79,
   "peers": 6,
   "name": "Store 182 \u00b7 product 151",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.5,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.03
    },
    {
     "week": "8 May",
     "sold": 2.4,
     "out_hours": 58,
     "in_stock": 0.48,
     "per_hour": 0.044
    },
    {
     "week": "15 May",
     "sold": 3.2,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.033
    },
    {
     "week": "22 May",
     "sold": 3.1,
     "out_hours": 41,
     "in_stock": 0.63,
     "per_hour": 0.044
    },
    {
     "week": "29 May",
     "sold": 3.5,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.041
    },
    {
     "week": "5 Jun",
     "sold": 3.3,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.034
    },
    {
     "week": "12 Jun",
     "sold": 2.8,
     "out_hours": 34,
     "in_stock": 0.7,
     "per_hour": 0.036
    },
    {
     "week": "19 Jun",
     "sold": 2.8,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.032
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Fired",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Held",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "17th",
    "per_hour": "33rd",
    "h1": "33rd",
    "h2": "17th"
   },
   "head": "Store 182 \u00b7 product 151 \u00b7 category 79, 6 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Looks like a slow seller. It was off the shelf 27% of trading hours.",
   "fact": "in stock 73% \u00b7 33rd pct per hour",
   "why": "Per day it ranks 17th percentile of 6 products, which would put it on an exit list. But it was missing 244 of 896 trading hours; per hour on the shelf it ranks 33rd. Customers wanted it and couldn\u2019t find it.",
   "rec": "Fix availability first: the Replenishment Lead reviews its reorder settings. Re-review next month.",
   "btn": [
    "Send to Replenishment",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "17th",
     "l": "Percentile per day"
    },
    {
     "v": "33rd",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "73%",
     "l": "Trading hours in stock",
     "w": true
    },
    {
     "v": "6",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 23.6 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "244 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/335",
   "q": "watch",
   "step": 5,
   "store": 182,
   "product": 335,
   "category": 64,
   "peers": 4,
   "name": "Store 182 \u00b7 product 335",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.1,
     "out_hours": 56,
     "in_stock": 0.5,
     "per_hour": 0.037
    },
    {
     "week": "8 May",
     "sold": 3.7,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.039
    },
    {
     "week": "15 May",
     "sold": 2.8,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.032
    },
    {
     "week": "22 May",
     "sold": 2.8,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.03
    },
    {
     "week": "29 May",
     "sold": 3.4,
     "out_hours": 23,
     "in_stock": 0.79,
     "per_hour": 0.038
    },
    {
     "week": "5 Jun",
     "sold": 5.3,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.07
    },
    {
     "week": "12 Jun",
     "sold": 5.6,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.064
    },
    {
     "week": "19 Jun",
     "sold": 5.8,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.058
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "25th",
    "per_hour": "25th",
    "h1": "25th",
    "h2": "75th"
   },
   "head": "Store 182 \u00b7 product 335 \u00b7 category 64, 4 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (25th then 75th percentile)",
   "fact": "weeks 1\u20134 25th \u00b7 5\u20138 75th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (25th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "25th",
     "l": "Percentile per day"
    },
    {
     "v": "25th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "77%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "4",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 31.5 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "210 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/425",
   "q": "watch",
   "step": 5,
   "store": 182,
   "product": 425,
   "category": 27,
   "peers": 8,
   "name": "Store 182 \u00b7 product 425",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.1,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.028
    },
    {
     "week": "8 May",
     "sold": 4.8,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.049
    },
    {
     "week": "15 May",
     "sold": 2.2,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.029
    },
    {
     "week": "22 May",
     "sold": 1.7,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.023
    },
    {
     "week": "29 May",
     "sold": 3.2,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.043
    },
    {
     "week": "5 Jun",
     "sold": 7.8,
     "out_hours": 67,
     "in_stock": 0.4,
     "per_hour": 0.173
    },
    {
     "week": "12 Jun",
     "sold": 3.1,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.031
    },
    {
     "week": "19 Jun",
     "sold": 4.1,
     "out_hours": 30,
     "in_stock": 0.73,
     "per_hour": 0.05
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "25th",
    "per_hour": "25th",
    "h1": "12th",
    "h2": "62nd"
   },
   "head": "Store 182 \u00b7 product 425 \u00b7 category 27, 8 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (12th then 62nd percentile)",
   "fact": "weeks 1\u20134 12th \u00b7 5\u20138 62nd",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (25th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "25th",
     "l": "Percentile per day"
    },
    {
     "v": "25th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "70%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "8",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 29.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "272 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "343/774",
   "q": "watch",
   "step": 5,
   "store": 343,
   "product": 774,
   "category": 53,
   "peers": 6,
   "name": "Store 343 \u00b7 product 774",
   "weeks": [
    {
     "week": "1 May",
     "sold": 6.0,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.054
    },
    {
     "week": "8 May",
     "sold": 6.1,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.054
    },
    {
     "week": "15 May",
     "sold": 5.0,
     "out_hours": 4,
     "in_stock": 0.96,
     "per_hour": 0.046
    },
    {
     "week": "22 May",
     "sold": 5.3,
     "out_hours": 6,
     "in_stock": 0.95,
     "per_hour": 0.05
    },
    {
     "week": "29 May",
     "sold": 8.8,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.085
    },
    {
     "week": "5 Jun",
     "sold": 6.2,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.055
    },
    {
     "week": "12 Jun",
     "sold": 8.0,
     "out_hours": 14,
     "in_stock": 0.88,
     "per_hour": 0.082
    },
    {
     "week": "19 Jun",
     "sold": 9.9,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.106
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "17th",
    "per_hour": "17th",
    "h1": "17th",
    "h2": "67th"
   },
   "head": "Store 343 \u00b7 product 774 \u00b7 category 53, 6 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (17th then 67th percentile)",
   "fact": "weeks 1\u20134 17th \u00b7 5\u20138 67th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (17th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "17th",
     "l": "Percentile per day"
    },
    {
     "v": "17th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "94%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "6",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 55.3 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "51 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "555/858",
   "q": "watch",
   "step": 5,
   "store": 555,
   "product": 858,
   "category": 43,
   "peers": 4,
   "name": "Store 555 \u00b7 product 858",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.7,
     "out_hours": 11,
     "in_stock": 0.9,
     "per_hour": 0.037
    },
    {
     "week": "8 May",
     "sold": 2.5,
     "out_hours": 11,
     "in_stock": 0.9,
     "per_hour": 0.025
    },
    {
     "week": "15 May",
     "sold": 1.2,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.013
    },
    {
     "week": "22 May",
     "sold": 1.6,
     "out_hours": 55,
     "in_stock": 0.51,
     "per_hour": 0.028
    },
    {
     "week": "29 May",
     "sold": 1.4,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.016
    },
    {
     "week": "5 Jun",
     "sold": 12.1,
     "out_hours": 14,
     "in_stock": 0.88,
     "per_hour": 0.124
    },
    {
     "week": "12 Jun",
     "sold": 1.8,
     "out_hours": 32,
     "in_stock": 0.71,
     "per_hour": 0.022
    },
    {
     "week": "19 Jun",
     "sold": 2.5,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.027
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "25th",
    "per_hour": "25th",
    "h1": "25th",
    "h2": "75th"
   },
   "head": "Store 555 \u00b7 product 858 \u00b7 category 43, 4 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (25th then 75th percentile)",
   "fact": "weeks 1\u20134 25th \u00b7 5\u20138 75th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (25th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "25th",
     "l": "Percentile per day"
    },
    {
     "v": "25th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "79%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "4",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 26.8 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "185 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "263/247",
   "q": "watch",
   "step": 5,
   "store": 263,
   "product": 247,
   "category": 25,
   "peers": 17,
   "name": "Store 263 \u00b7 product 247",
   "weeks": [
    {
     "week": "1 May",
     "sold": 1.9,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.025
    },
    {
     "week": "8 May",
     "sold": 2.0,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.024
    },
    {
     "week": "15 May",
     "sold": 2.3,
     "out_hours": 34,
     "in_stock": 0.7,
     "per_hour": 0.029
    },
    {
     "week": "22 May",
     "sold": 3.1,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.032
    },
    {
     "week": "29 May",
     "sold": 3.7,
     "out_hours": 38,
     "in_stock": 0.66,
     "per_hour": 0.05
    },
    {
     "week": "5 Jun",
     "sold": 4.1,
     "out_hours": 71,
     "in_stock": 0.37,
     "per_hour": 0.1
    },
    {
     "week": "12 Jun",
     "sold": 4.6,
     "out_hours": 35,
     "in_stock": 0.69,
     "per_hour": 0.06
    },
    {
     "week": "19 Jun",
     "sold": 5.3,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.059
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "18th",
    "per_hour": "18th",
    "h1": "6th",
    "h2": "53rd"
   },
   "head": "Store 263 \u00b7 product 247 \u00b7 category 25, 17 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (6th then 53rd percentile)",
   "fact": "weeks 1\u20134 6th \u00b7 5\u20138 53rd",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (18th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "18th",
     "l": "Percentile per day"
    },
    {
     "v": "18th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "69%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "17",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 26.9 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "280 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "555/738",
   "q": "watch",
   "step": 5,
   "store": 555,
   "product": 738,
   "category": 28,
   "peers": 27,
   "name": "Store 555 \u00b7 product 738",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.6,
     "out_hours": 1,
     "in_stock": 0.99,
     "per_hour": 0.023
    },
    {
     "week": "8 May",
     "sold": 1.4,
     "out_hours": 5,
     "in_stock": 0.96,
     "per_hour": 0.013
    },
    {
     "week": "15 May",
     "sold": 0.9,
     "out_hours": 34,
     "in_stock": 0.7,
     "per_hour": 0.012
    },
    {
     "week": "22 May",
     "sold": 1.3,
     "out_hours": 35,
     "in_stock": 0.69,
     "per_hour": 0.017
    },
    {
     "week": "29 May",
     "sold": 2.8,
     "out_hours": 43,
     "in_stock": 0.62,
     "per_hour": 0.041
    },
    {
     "week": "5 Jun",
     "sold": 3.5,
     "out_hours": 44,
     "in_stock": 0.61,
     "per_hour": 0.051
    },
    {
     "week": "12 Jun",
     "sold": 6.8,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.073
    },
    {
     "week": "19 Jun",
     "sold": 6.9,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.073
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "15th",
    "per_hour": "19th",
    "h1": "4th",
    "h2": "44th"
   },
   "head": "Store 555 \u00b7 product 738 \u00b7 category 28, 27 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (4th then 44th percentile)",
   "fact": "weeks 1\u20134 4th \u00b7 5\u20138 44th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (19th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "15th",
     "l": "Percentile per day"
    },
    {
     "v": "19th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "78%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "27",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 26.2 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "199 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "18/823",
   "q": "watch",
   "step": 5,
   "store": 18,
   "product": 823,
   "category": 80,
   "peers": 10,
   "name": "Store 18 \u00b7 product 823",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.3,
     "out_hours": 30,
     "in_stock": 0.73,
     "per_hour": 0.04
    },
    {
     "week": "8 May",
     "sold": 4.2,
     "out_hours": 31,
     "in_stock": 0.72,
     "per_hour": 0.052
    },
    {
     "week": "15 May",
     "sold": 3.3,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.033
    },
    {
     "week": "22 May",
     "sold": 2.6,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.026
    },
    {
     "week": "29 May",
     "sold": 2.8,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.029
    },
    {
     "week": "5 Jun",
     "sold": 3.2,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.031
    },
    {
     "week": "12 Jun",
     "sold": 2.1,
     "out_hours": 10,
     "in_stock": 0.91,
     "per_hour": 0.021
    },
    {
     "week": "19 Jun",
     "sold": 3.2,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.032
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "20th",
    "per_hour": "20th",
    "h1": "50th",
    "h2": "10th"
   },
   "head": "Store 18 \u00b7 product 823 \u00b7 category 80, 10 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (50th then 10th percentile)",
   "fact": "weeks 1\u20134 50th \u00b7 5\u20138 10th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (20th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "20th",
     "l": "Percentile per day"
    },
    {
     "v": "20th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "85%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "10",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 24.7 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "132 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "145/61",
   "q": "watch",
   "step": 5,
   "store": 145,
   "product": 61,
   "category": 61,
   "peers": 5,
   "name": "Store 145 \u00b7 product 61",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.6,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.036
    },
    {
     "week": "8 May",
     "sold": 2.6,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.027
    },
    {
     "week": "15 May",
     "sold": 3.5,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.039
    },
    {
     "week": "22 May",
     "sold": 3.0,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.03
    },
    {
     "week": "29 May",
     "sold": 2.7,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.031
    },
    {
     "week": "5 Jun",
     "sold": 3.3,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.038
    },
    {
     "week": "12 Jun",
     "sold": 3.8,
     "out_hours": 10,
     "in_stock": 0.91,
     "per_hour": 0.037
    },
    {
     "week": "19 Jun",
     "sold": 4.4,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.051
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Fired",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Held",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Held",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "20th",
    "per_hour": "20th",
    "h1": "20th",
    "h2": "60th"
   },
   "head": "Store 145 \u00b7 product 61 \u00b7 category 61, 5 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow over 8 weeks, but not in both months (20th then 60th percentile)",
   "fact": "weeks 1\u20134 20th \u00b7 5\u20138 60th",
   "why": "Over 8 weeks it is in the bottom quarter per hour on the shelf (20th percentile), but in one 4-week half it ranks above it. One weak month is not enough to drop a product; it is reviewed again next month.",
   "rec": "Keep for now; it comes back in next month\u2019s review automatically.",
   "btn": [
    "Keep and re-review",
    "Recommend exit anyway"
   ],
   "metrics": [
    {
     "v": "20th",
     "l": "Percentile per day"
    },
    {
     "v": "20th",
     "l": "Percentile per hour in stock",
     "w": false
    },
    {
     "v": "83%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "5",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 26.9 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "150 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "263/608",
   "q": "noplan",
   "step": 7,
   "store": 263,
   "product": 608,
   "category": 28,
   "peers": 31,
   "name": "Store 263 \u00b7 product 608",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.0,
     "out_hours": 4,
     "in_stock": 0.96,
     "per_hour": 0.028
    },
    {
     "week": "8 May",
     "sold": 2.8,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.027
    },
    {
     "week": "15 May",
     "sold": 2.3,
     "out_hours": 19,
     "in_stock": 0.83,
     "per_hour": 0.025
    },
    {
     "week": "22 May",
     "sold": 1.7,
     "out_hours": 23,
     "in_stock": 0.79,
     "per_hour": 0.019
    },
    {
     "week": "29 May",
     "sold": 0.9,
     "out_hours": 30,
     "in_stock": 0.73,
     "per_hour": 0.011
    },
    {
     "week": "5 Jun",
     "sold": 1.9,
     "out_hours": 58,
     "in_stock": 0.48,
     "per_hour": 0.035
    },
    {
     "week": "12 Jun",
     "sold": 2.5,
     "out_hours": 27,
     "in_stock": 0.76,
     "per_hour": 0.029
    },
    {
     "week": "19 Jun",
     "sold": 2.8,
     "out_hours": 37,
     "in_stock": 0.67,
     "per_hour": 0.037
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "3rd",
    "per_hour": "3rd",
    "h1": "3rd",
    "h2": "3rd"
   },
   "head": "Store 263 \u00b7 product 608 \u00b7 category 28, 31 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 77% of the time \u2014 no exit plan yet",
   "fact": "3rd pct \u00b7 no plan",
   "why": "In the bottom quarter of 31 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "3rd",
     "l": "Percentile per day"
    },
    {
     "v": "3rd",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "77%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "31",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 17.9 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "206 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/28",
   "q": "noplan",
   "step": 7,
   "store": 182,
   "product": 28,
   "category": 28,
   "peers": 23,
   "name": "Store 182 \u00b7 product 28",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.9,
     "out_hours": 21,
     "in_stock": 0.81,
     "per_hour": 0.032
    },
    {
     "week": "8 May",
     "sold": 2.8,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.037
    },
    {
     "week": "15 May",
     "sold": 2.5,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.029
    },
    {
     "week": "22 May",
     "sold": 3.1,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.028
    },
    {
     "week": "29 May",
     "sold": 3.6,
     "out_hours": 17,
     "in_stock": 0.85,
     "per_hour": 0.038
    },
    {
     "week": "5 Jun",
     "sold": 4.1,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.043
    },
    {
     "week": "12 Jun",
     "sold": 3.9,
     "out_hours": 27,
     "in_stock": 0.76,
     "per_hour": 0.046
    },
    {
     "week": "19 Jun",
     "sold": 2.9,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.026
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "4th",
    "per_hour": "4th",
    "h1": "4th",
    "h2": "13th"
   },
   "head": "Store 182 \u00b7 product 28 \u00b7 category 28, 23 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 84% of the time \u2014 no exit plan yet",
   "fact": "4th pct \u00b7 no plan",
   "why": "In the bottom quarter of 23 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "4th",
     "l": "Percentile per day"
    },
    {
     "v": "4th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "84%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "23",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 25.8 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "142 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "235/79",
   "q": "noplan",
   "step": 7,
   "store": 235,
   "product": 79,
   "category": 28,
   "peers": 21,
   "name": "Store 235 \u00b7 product 79",
   "weeks": [
    {
     "week": "1 May",
     "sold": 5.7,
     "out_hours": 23,
     "in_stock": 0.79,
     "per_hour": 0.064
    },
    {
     "week": "8 May",
     "sold": 4.5,
     "out_hours": 34,
     "in_stock": 0.7,
     "per_hour": 0.058
    },
    {
     "week": "15 May",
     "sold": 4.8,
     "out_hours": 6,
     "in_stock": 0.95,
     "per_hour": 0.045
    },
    {
     "week": "22 May",
     "sold": 3.4,
     "out_hours": 7,
     "in_stock": 0.94,
     "per_hour": 0.032
    },
    {
     "week": "29 May",
     "sold": 3.5,
     "out_hours": 6,
     "in_stock": 0.95,
     "per_hour": 0.033
    },
    {
     "week": "5 Jun",
     "sold": 3.2,
     "out_hours": 48,
     "in_stock": 0.57,
     "per_hour": 0.05
    },
    {
     "week": "12 Jun",
     "sold": 2.9,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.037
    },
    {
     "week": "19 Jun",
     "sold": 3.0,
     "out_hours": 16,
     "in_stock": 0.86,
     "per_hour": 0.031
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "5th",
    "per_hour": "5th",
    "h1": "19th",
    "h2": "5th"
   },
   "head": "Store 235 \u00b7 product 79 \u00b7 category 28, 21 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 81% of the time \u2014 no exit plan yet",
   "fact": "5th pct \u00b7 no plan",
   "why": "In the bottom quarter of 21 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "5th",
     "l": "Percentile per day"
    },
    {
     "v": "5th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "81%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "21",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 31.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "173 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "182/470",
   "q": "noplan",
   "step": 7,
   "store": 182,
   "product": 470,
   "category": 25,
   "peers": 19,
   "name": "Store 182 \u00b7 product 470",
   "weeks": [
    {
     "week": "1 May",
     "sold": 3.7,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.043
    },
    {
     "week": "8 May",
     "sold": 2.8,
     "out_hours": 46,
     "in_stock": 0.59,
     "per_hour": 0.042
    },
    {
     "week": "15 May",
     "sold": 3.1,
     "out_hours": 17,
     "in_stock": 0.85,
     "per_hour": 0.033
    },
    {
     "week": "22 May",
     "sold": 2.9,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.032
    },
    {
     "week": "29 May",
     "sold": 3.0,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.031
    },
    {
     "week": "5 Jun",
     "sold": 2.6,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.029
    },
    {
     "week": "12 Jun",
     "sold": 2.8,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.033
    },
    {
     "week": "19 Jun",
     "sold": 3.0,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.029
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "5th",
    "per_hour": "5th",
    "h1": "11th",
    "h2": "5th"
   },
   "head": "Store 182 \u00b7 product 470 \u00b7 category 25, 19 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 80% of the time \u2014 no exit plan yet",
   "fact": "5th pct \u00b7 no plan",
   "why": "In the bottom quarter of 19 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "5th",
     "l": "Percentile per day"
    },
    {
     "v": "5th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "80%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "19",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 23.9 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "180 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "118/366",
   "q": "noplan",
   "step": 7,
   "store": 118,
   "product": 366,
   "category": 25,
   "peers": 17,
   "name": "Store 118 \u00b7 product 366",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.7,
     "out_hours": 30,
     "in_stock": 0.73,
     "per_hour": 0.033
    },
    {
     "week": "8 May",
     "sold": 2.6,
     "out_hours": 5,
     "in_stock": 0.96,
     "per_hour": 0.025
    },
    {
     "week": "15 May",
     "sold": 2.5,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.026
    },
    {
     "week": "22 May",
     "sold": 2.4,
     "out_hours": 23,
     "in_stock": 0.79,
     "per_hour": 0.027
    },
    {
     "week": "29 May",
     "sold": 2.9,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.038
    },
    {
     "week": "5 Jun",
     "sold": 2.7,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.027
    },
    {
     "week": "12 Jun",
     "sold": 2.6,
     "out_hours": 29,
     "in_stock": 0.74,
     "per_hour": 0.031
    },
    {
     "week": "19 Jun",
     "sold": 3.6,
     "out_hours": 10,
     "in_stock": 0.91,
     "per_hour": 0.035
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "6th",
    "per_hour": "6th",
    "h1": "6th",
    "h2": "6th"
   },
   "head": "Store 118 \u00b7 product 366 \u00b7 category 25, 17 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 82% of the time \u2014 no exit plan yet",
   "fact": "6th pct \u00b7 no plan",
   "why": "In the bottom quarter of 17 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "6th",
     "l": "Percentile per day"
    },
    {
     "v": "6th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "82%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "17",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 22.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "163 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "235/625",
   "q": "noplan",
   "step": 7,
   "store": 235,
   "product": 625,
   "category": 25,
   "peers": 17,
   "name": "Store 235 \u00b7 product 625",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.5,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.022
    },
    {
     "week": "8 May",
     "sold": 2.3,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.026
    },
    {
     "week": "15 May",
     "sold": 2.8,
     "out_hours": 33,
     "in_stock": 0.71,
     "per_hour": 0.035
    },
    {
     "week": "22 May",
     "sold": 3.0,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.033
    },
    {
     "week": "29 May",
     "sold": 4.8,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.049
    },
    {
     "week": "5 Jun",
     "sold": 2.5,
     "out_hours": 25,
     "in_stock": 0.78,
     "per_hour": 0.028
    },
    {
     "week": "12 Jun",
     "sold": 2.5,
     "out_hours": 20,
     "in_stock": 0.82,
     "per_hour": 0.027
    },
    {
     "week": "19 Jun",
     "sold": 3.7,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.049
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "12th",
    "per_hour": "6th",
    "h1": "6th",
    "h2": "18th"
   },
   "head": "Store 235 \u00b7 product 625 \u00b7 category 25, 17 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 81% of the time \u2014 no exit plan yet",
   "fact": "6th pct \u00b7 no plan",
   "why": "In the bottom quarter of 17 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "12th",
     "l": "Percentile per day"
    },
    {
     "v": "6th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "81%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "17",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 24.0 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "174 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "263/249",
   "q": "noplan",
   "step": 7,
   "store": 263,
   "product": 249,
   "category": 25,
   "peers": 17,
   "name": "Store 263 \u00b7 product 249",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.8,
     "out_hours": 15,
     "in_stock": 0.87,
     "per_hour": 0.029
    },
    {
     "week": "8 May",
     "sold": 2.3,
     "out_hours": 13,
     "in_stock": 0.88,
     "per_hour": 0.023
    },
    {
     "week": "15 May",
     "sold": 2.7,
     "out_hours": 22,
     "in_stock": 0.8,
     "per_hour": 0.03
    },
    {
     "week": "22 May",
     "sold": 4.0,
     "out_hours": 18,
     "in_stock": 0.84,
     "per_hour": 0.043
    },
    {
     "week": "29 May",
     "sold": 3.6,
     "out_hours": 9,
     "in_stock": 0.92,
     "per_hour": 0.035
    },
    {
     "week": "5 Jun",
     "sold": 2.6,
     "out_hours": 12,
     "in_stock": 0.89,
     "per_hour": 0.026
    },
    {
     "week": "12 Jun",
     "sold": 1.9,
     "out_hours": 35,
     "in_stock": 0.69,
     "per_hour": 0.025
    },
    {
     "week": "19 Jun",
     "sold": 1.8,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.02
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "12th",
    "per_hour": "6th",
    "h1": "18th",
    "h2": "6th"
   },
   "head": "Store 263 \u00b7 product 249 \u00b7 category 25, 17 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 83% of the time \u2014 no exit plan yet",
   "fact": "6th pct \u00b7 no plan",
   "why": "In the bottom quarter of 17 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "12th",
     "l": "Percentile per day"
    },
    {
     "v": "6th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "83%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "17",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 21.6 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "148 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  },
  {
   "key": "118/785",
   "q": "noplan",
   "step": 7,
   "store": 118,
   "product": 785,
   "category": 29,
   "peers": 16,
   "name": "Store 118 \u00b7 product 785",
   "weeks": [
    {
     "week": "1 May",
     "sold": 2.8,
     "out_hours": 26,
     "in_stock": 0.77,
     "per_hour": 0.033
    },
    {
     "week": "8 May",
     "sold": 5.6,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.05
    },
    {
     "week": "15 May",
     "sold": 2.9,
     "out_hours": 0,
     "in_stock": 1.0,
     "per_hour": 0.026
    },
    {
     "week": "22 May",
     "sold": 3.4,
     "out_hours": 36,
     "in_stock": 0.68,
     "per_hour": 0.045
    },
    {
     "week": "29 May",
     "sold": 2.5,
     "out_hours": 6,
     "in_stock": 0.95,
     "per_hour": 0.024
    },
    {
     "week": "5 Jun",
     "sold": 2.2,
     "out_hours": 6,
     "in_stock": 0.95,
     "per_hour": 0.021
    },
    {
     "week": "12 Jun",
     "sold": 2.6,
     "out_hours": 24,
     "in_stock": 0.79,
     "per_hour": 0.03
    },
    {
     "week": "19 Jun",
     "sold": 3.3,
     "out_hours": 8,
     "in_stock": 0.93,
     "per_hour": 0.032
    }
   ],
   "rules": [
    [
     "Pass",
     "Less than 8 weeks of sales history in this store"
    ],
    [
     "Pass",
     "Fewer than 4 products in its category in this store"
    ],
    [
     "Pass",
     "Not in the bottom quarter of its category by sales per day"
    ],
    [
     "Pass",
     "Bottom quarter per day, but not per hour it was on the shelf"
    ],
    [
     "Pass",
     "Not in the bottom quarter per hour on the shelf in both 4-week halves"
    ],
    [
     "Pass",
     "Slow in both halves, and the other teams track this product"
    ],
    [
     "Fired",
     "Slow in both halves; the other teams don\u2019t track it yet"
    ]
   ],
   "ranks": {
    "per_day": "6th",
    "per_hour": "6th",
    "h1": "6th",
    "h2": "6th"
   },
   "head": "Store 118 \u00b7 product 785 \u00b7 category 29, 16 products in this store \u00b7 review Tue 25 Jun 22:00",
   "title": "Slow in both months, in stock 88% of the time \u2014 no exit plan yet",
   "fact": "6th pct \u00b7 no plan",
   "why": "In the bottom quarter of 16 products per hour on the shelf in both 4-week halves. This product isn\u2019t tracked by the other workbenches in this pilot, so Accord can\u2019t say which orders, stock and deliveries an exit would touch.",
   "rec": "Recommend exit to the Category Manager; the exit plan is built once the product\u2019s orders and stock are connected.",
   "btn": [
    "Approve exit",
    "Keep for another month"
   ],
   "metrics": [
    {
     "v": "6th",
     "l": "Percentile per day"
    },
    {
     "v": "6th",
     "l": "Percentile per hour in stock",
     "w": true
    },
    {
     "v": "88%",
     "l": "Trading hours in stock",
     "w": false
    },
    {
     "v": "16",
     "l": "Products in its category here"
    }
   ],
   "ev": [
    {
     "f": "Daily sales, 8 weeks",
     "v": "56 days \u00b7 25.3 units",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Hours out of stock, 06:00\u201322:00",
     "v": "106 of 896",
     "s": "Range sales \u00b7 Snowflake (certified)",
     "t": "by Tue 25 Jun 22:00"
    },
    {
     "f": "Range policy",
     "v": "bottom quarter \u00b7 8 weeks \u00b7 4+ products",
     "s": "Assortment policy (signed)",
     "t": "1 May 00:00"
    }
   ],
   "plan": [],
   "conflict": false
  }
 ],
 "run": {
  "by_step": {
   "2024-05-28": {
    "2": 429,
    "3": 854,
    "4": 32,
    "5": 60,
    "6": 14,
    "7": 127
   },
   "2024-06-25": {
    "2": 429,
    "3": 853,
    "4": 23,
    "5": 84,
    "6": 5,
    "7": 122
   }
  },
  "no_person": 1366,
  "no_person_pct": 90
 },
 "backtest": {
  "cutoff": "Tue 28 May",
  "ranked": 1087,
  "too_few_peers": 429,
  "groups": 126,
  "habit": {
   "n": 233,
   "top_half_next_5_weeks": 41,
   "top_half_share": 0.176,
   "stayed_bottom_quarter_share": 0.506
  },
  "accord": {
   "n": 141,
   "top_half_next_5_weeks": 12,
   "top_half_share": 0.085,
   "stayed_bottom_quarter_share": 0.61
  },
  "held_back": {
   "n": 92,
   "top_half_next_5_weeks": 29,
   "top_half_share": 0.315
  },
  "fix": {
   "n": 32,
   "top_half_next_5_weeks": 12,
   "top_half_share": 0.375
  },
  "watch": {
   "n": 60,
   "top_half_next_5_weeks": 17,
   "top_half_share": 0.283
  }
 },
 "units_only": true
};
