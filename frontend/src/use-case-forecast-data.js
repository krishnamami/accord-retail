// The Forecast Change Response cases shown for one review night (WB05, simulated preview).
// Generated from contextstudio/docs/mappings/wb05/site-cases-2024-06-23.json by scripts/wb05/site_cases.py,
// which recomputes them from the verified serving data. Do not edit by hand.
export const FC = {
 "night": "2024-06-23",
 "cover": 0.219,
 "delivery": "Mon 24 Jun",
 "release": 32,
 "counts": {
  "escalate": 8,
  "resplit": 12,
  "covered": 13,
  "immaterial": 5,
  "buyer": 2
 },
 "total": 40,
 "cases": [
  {
   "key": "W2-SUP-10-0621/3",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-10-0621/3 \u00b7 SKU 486",
   "fact": "14 units move \u00b7 1 short store",
   "head": "PO W2-SUP-10-0621/3 \u00b7 SKU 486 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 151 would run out tomorrow; 14 units from store 182 fixes it",
   "metrics": [
    {
     "v": "295",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "13.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "13.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "14 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "151",
     "position": 21,
     "sold": "28.4",
     "before": "0",
     "forecast": "31",
     "need": "37.8",
     "peg": 24,
     "proposed": 38,
     "change": 14,
     "after": "0.2",
     "short": false
    },
    {
     "store": "182",
     "position": 87,
     "sold": "32.4",
     "before": "54.6",
     "forecast": "32",
     "need": "39",
     "peg": 35,
     "proposed": 21,
     "change": -14,
     "after": "36.6",
     "short": false
    },
    {
     "store": "118",
     "position": 48,
     "sold": "36.1",
     "before": "11.9",
     "forecast": "32",
     "need": "39",
     "peg": 31,
     "proposed": 31,
     "change": 0,
     "after": "3.8",
     "short": false
    },
    {
     "store": "145",
     "position": 87,
     "sold": "5.1",
     "before": "81.9",
     "forecast": "17",
     "need": "20.7",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "84.1",
     "short": false
    },
    {
     "store": "18",
     "position": 92,
     "sold": "20.7",
     "before": "71.3",
     "forecast": "24",
     "need": "29.3",
     "peg": 32,
     "proposed": 32,
     "change": 0,
     "after": "74",
     "short": false
    },
    {
     "store": "263",
     "position": 78,
     "sold": "31.6",
     "before": "46.4",
     "forecast": "30",
     "need": "36.6",
     "peg": 29,
     "proposed": 29,
     "change": 0,
     "after": "38.9",
     "short": false
    },
    {
     "store": "343",
     "position": 56,
     "sold": "6.4",
     "before": "49.6",
     "forecast": "20",
     "need": "24.4",
     "peg": 35,
     "proposed": 35,
     "change": 0,
     "after": "60.2",
     "short": false
    },
    {
     "store": "555",
     "position": 93,
     "sold": "6.3",
     "before": "86.7",
     "forecast": "23",
     "need": "28",
     "peg": 28,
     "proposed": 28,
     "change": 0,
     "after": "86.7",
     "short": false
    },
    {
     "store": "556",
     "position": 41,
     "sold": "12",
     "before": "29",
     "forecast": "28",
     "need": "34.1",
     "peg": 31,
     "proposed": 31,
     "change": 0,
     "after": "25.9",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 235,
     "peg": 27,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-10-0621/3",
     "v": "295 units \u00b7 SKU 486 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "295 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "Tonight's forecast says store 151 sells 31 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 37.8. Its stock after today plus its planned 24 units leaves it 13.8 short. Store 182 needs about 39 and still ends the day with 36.6 after giving 14 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 151 +14, store 182 -14. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "13.8",
   "short_new": "0",
   "moved": 14,
   "changed": 2
  },
  {
   "key": "W2-SUP-50-0621/2",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-50-0621/2 \u00b7 SKU 596",
   "fact": "8 units move \u00b7 1 short store",
   "head": "PO W2-SUP-50-0621/2 \u00b7 SKU 596 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 556 would run out tomorrow; 8 units from store 182 fixes it",
   "metrics": [
    {
     "v": "253",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "18.9",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "7.5",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "8 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "182",
     "position": 83,
     "sold": "30",
     "before": "53",
     "forecast": "29",
     "need": "35.4",
     "peg": 30,
     "proposed": 22,
     "change": -8,
     "after": "39.6",
     "short": false
    },
    {
     "store": "556",
     "position": 0,
     "sold": "26.4",
     "before": "0",
     "forecast": "25",
     "need": "30.5",
     "peg": 23,
     "proposed": 31,
     "change": 8,
     "after": "0.5",
     "short": false
    },
    {
     "store": "118",
     "position": 77,
     "sold": "16.8",
     "before": "60.2",
     "forecast": "21",
     "need": "25.6",
     "peg": 22,
     "proposed": 22,
     "change": 0,
     "after": "56.6",
     "short": false
    },
    {
     "store": "145",
     "position": 51,
     "sold": "30",
     "before": "21",
     "forecast": "47",
     "need": "57.3",
     "peg": 40,
     "proposed": 40,
     "change": 0,
     "after": "3.7",
     "short": false
    },
    {
     "store": "151",
     "position": 53,
     "sold": "32.4",
     "before": "20.6",
     "forecast": "25",
     "need": "30.5",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "14.1",
     "short": false
    },
    {
     "store": "18",
     "position": 80,
     "sold": "28.8",
     "before": "51.2",
     "forecast": "23",
     "need": "28",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "46.2",
     "short": false
    },
    {
     "store": "235",
     "position": 104,
     "sold": "36",
     "before": "68",
     "forecast": "36",
     "need": "43.9",
     "peg": 25,
     "proposed": 25,
     "change": 0,
     "after": "49.1",
     "short": false
    },
    {
     "store": "263",
     "position": 66,
     "sold": "27.6",
     "before": "38.4",
     "forecast": "24",
     "need": "29.3",
     "peg": 28,
     "proposed": 28,
     "change": 0,
     "after": "37.1",
     "short": false
    },
    {
     "store": "343",
     "position": 49,
     "sold": "15.6",
     "before": "33.4",
     "forecast": "19",
     "need": "23.2",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "27.2",
     "short": false
    },
    {
     "store": "555",
     "position": 82,
     "sold": "22.8",
     "before": "59.2",
     "forecast": "24",
     "need": "29.3",
     "peg": 21,
     "proposed": 21,
     "change": 0,
     "after": "50.9",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-50-0621/2",
     "v": "253 units \u00b7 SKU 596 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "253 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's forecast says store 556 sells 25 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 30.5. Its stock after today plus its planned 23 units leaves it 7.5 short. Store 182 needs about 35.4 and still ends the day with 39.6 after giving 8 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 182 -8, store 556 +8. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "7.5",
   "short_new": "0",
   "moved": 8,
   "changed": 2
  },
  {
   "key": "W2-SUP-60-0621/4",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-60-0621/4 \u00b7 SKU 345",
   "fact": "7 units move \u00b7 1 short store",
   "head": "PO W2-SUP-60-0621/4 \u00b7 SKU 345 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 118 would run out tomorrow; 7 units from store 145 fixes it",
   "metrics": [
    {
     "v": "112",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "7.1",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "6.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "7 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "118",
     "position": 11,
     "sold": "14.1",
     "before": "0",
     "forecast": "13",
     "need": "15.8",
     "peg": 9,
     "proposed": 16,
     "change": 7,
     "after": "0.2",
     "short": false
    },
    {
     "store": "145",
     "position": 73,
     "sold": "21.4",
     "before": "51.6",
     "forecast": "15",
     "need": "18.3",
     "peg": 15,
     "proposed": 8,
     "change": -7,
     "after": "41.3",
     "short": false
    },
    {
     "store": "151",
     "position": 44,
     "sold": "9",
     "before": "35",
     "forecast": "14",
     "need": "17.1",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "29.9",
     "short": false
    },
    {
     "store": "18",
     "position": 72,
     "sold": "5.1",
     "before": "66.9",
     "forecast": "13",
     "need": "15.8",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "63",
     "short": false
    },
    {
     "store": "182",
     "position": 66,
     "sold": "15",
     "before": "51",
     "forecast": "14",
     "need": "17.1",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "43.9",
     "short": false
    },
    {
     "store": "235",
     "position": 46,
     "sold": "12",
     "before": "34",
     "forecast": "13",
     "need": "15.8",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "28.2",
     "short": false
    },
    {
     "store": "263",
     "position": 45,
     "sold": "16.5",
     "before": "28.5",
     "forecast": "15",
     "need": "18.3",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "22.2",
     "short": false
    },
    {
     "store": "343",
     "position": 63,
     "sold": "13.7",
     "before": "49.3",
     "forecast": "11",
     "need": "13.4",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "46.9",
     "short": false
    },
    {
     "store": "556",
     "position": 59,
     "sold": "15.2",
     "before": "43.8",
     "forecast": "14",
     "need": "17.1",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "37.7",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 555,
     "peg": 10,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/4",
     "v": "112 units \u00b7 SKU 345 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "112 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "Tonight's forecast says store 118 sells 13 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 15.8. Its stock after today plus its planned 9 units leaves it 6.8 short. Store 145 needs about 18.3 and still ends the day with 41.3 after giving 7 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 118 +7, store 145 -7. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "6.8",
   "short_new": "0",
   "moved": 7,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/4",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/4 \u00b7 SKU 74",
   "fact": "3 units move \u00b7 1 short store",
   "head": "PO W2-SUP-20-0621/4 \u00b7 SKU 74 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 263 would run out tomorrow; 3 units from store 343 fixes it",
   "metrics": [
    {
     "v": "105",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "6.4",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "2.6",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "3 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "263",
     "position": 0,
     "sold": "8.4",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 12,
     "proposed": 15,
     "change": 3,
     "after": "0.4",
     "short": false
    },
    {
     "store": "343",
     "position": 33,
     "sold": "12",
     "before": "21",
     "forecast": "13",
     "need": "15.8",
     "peg": 12,
     "proposed": 9,
     "change": -3,
     "after": "14.2",
     "short": false
    },
    {
     "store": "118",
     "position": 50,
     "sold": "8.4",
     "before": "41.6",
     "forecast": "11",
     "need": "13.4",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "35.2",
     "short": false
    },
    {
     "store": "145",
     "position": 28,
     "sold": "15.6",
     "before": "12.4",
     "forecast": "13",
     "need": "15.8",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "6.6",
     "short": false
    },
    {
     "store": "151",
     "position": 15,
     "sold": "4.4",
     "before": "10.6",
     "forecast": "11",
     "need": "13.4",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "6.2",
     "short": false
    },
    {
     "store": "18",
     "position": 22,
     "sold": "10.8",
     "before": "11.2",
     "forecast": "13",
     "need": "15.8",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "5.4",
     "short": false
    },
    {
     "store": "182",
     "position": 29,
     "sold": "13.2",
     "before": "15.8",
     "forecast": "11",
     "need": "13.4",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "11.4",
     "short": false
    },
    {
     "store": "235",
     "position": 28,
     "sold": "22.8",
     "before": "5.2",
     "forecast": "15",
     "need": "18.3",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "2.9",
     "short": false
    },
    {
     "store": "555",
     "position": 48,
     "sold": "15.6",
     "before": "32.4",
     "forecast": "12",
     "need": "14.6",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "28.8",
     "short": false
    },
    {
     "store": "556",
     "position": 37,
     "sold": "12",
     "before": "25",
     "forecast": "12",
     "need": "14.6",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "19.4",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/4",
     "v": "105 units \u00b7 SKU 74 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "105 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's forecast says store 263 sells 12 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 14.6. Its stock after today plus its planned 12 units leaves it 2.6 short. Store 343 needs about 15.8 and still ends the day with 14.2 after giving 3 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 263 +3, store 343 -3. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "2.6",
   "short_new": "0",
   "moved": 3,
   "changed": 2
  },
  {
   "key": "W2-SUP-30-0621/1",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-30-0621/1 \u00b7 SKU 536",
   "fact": "3 units move \u00b7 1 short store",
   "head": "PO W2-SUP-30-0621/1 \u00b7 SKU 536 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 263 would run out tomorrow; 3 units from store 343 fixes it",
   "metrics": [
    {
     "v": "174",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "13",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "2.1",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "3 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "263",
     "position": 36,
     "sold": "47.4",
     "before": "0",
     "forecast": "14",
     "need": "17.1",
     "peg": 15,
     "proposed": 18,
     "change": 3,
     "after": "0.9",
     "short": false
    },
    {
     "store": "343",
     "position": 0,
     "sold": "56.6",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 24,
     "proposed": 21,
     "change": -3,
     "after": "10",
     "short": false
    },
    {
     "store": "118",
     "position": 0,
     "sold": "40.3",
     "before": "0",
     "forecast": "10",
     "need": "12.2",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "3.8",
     "short": false
    },
    {
     "store": "145",
     "position": 0,
     "sold": "40.9",
     "before": "0",
     "forecast": "13",
     "need": "15.8",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "4.2",
     "short": false
    },
    {
     "store": "151",
     "position": 11,
     "sold": "34.3",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "1.6",
     "short": false
    },
    {
     "store": "18",
     "position": 27,
     "sold": "46.3",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "182",
     "position": 16,
     "sold": "22.3",
     "before": "0",
     "forecast": "7",
     "need": "8.5",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "5.5",
     "short": false
    },
    {
     "store": "235",
     "position": 21,
     "sold": "56.3",
     "before": "0",
     "forecast": "19",
     "need": "23.2",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "0.8",
     "short": false
    },
    {
     "store": "555",
     "position": 22,
     "sold": "44",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "6",
     "short": false
    },
    {
     "store": "556",
     "position": 0,
     "sold": "32.6",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "7",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-30-0621/1",
     "v": "174 units \u00b7 SKU 536 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "174 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's forecast says store 263 sells 14 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 17.1. Its stock after today plus its planned 15 units leaves it 2.1 short. Store 343 needs about 11 and still ends the day with 10 after giving 3 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 263 +3, store 343 -3. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "2.1",
   "short_new": "0",
   "moved": 3,
   "changed": 2
  },
  {
   "key": "W2-SUP-60-0621/9",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-60-0621/9 \u00b7 SKU 638",
   "fact": "2 units move \u00b7 1 short store",
   "head": "PO W2-SUP-60-0621/9 \u00b7 SKU 638 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Store 145 would run out tomorrow; 2 units from store 118 fixes it",
   "metrics": [
    {
     "v": "120",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "1.6",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "2 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "118",
     "position": 51,
     "sold": "17.3",
     "before": "33.7",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 13,
     "change": -2,
     "after": "33.3",
     "short": false
    },
    {
     "store": "145",
     "position": 11,
     "sold": "13.6",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 13,
     "proposed": 15,
     "change": 2,
     "after": "0.4",
     "short": false
    },
    {
     "store": "151",
     "position": 40,
     "sold": "11.1",
     "before": "28.9",
     "forecast": "9",
     "need": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "29.9",
     "short": false
    },
    {
     "store": "18",
     "position": 44,
     "sold": "10",
     "before": "34",
     "forecast": "9",
     "need": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "34",
     "short": false
    },
    {
     "store": "182",
     "position": 46,
     "sold": "14.1",
     "before": "31.9",
     "forecast": "11",
     "need": "13.4",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "32.4",
     "short": false
    },
    {
     "store": "235",
     "position": 33,
     "sold": "18.1",
     "before": "14.9",
     "forecast": "12",
     "need": "14.6",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "16.2",
     "short": false
    },
    {
     "store": "263",
     "position": 62,
     "sold": "18",
     "before": "44",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "45.6",
     "short": false
    },
    {
     "store": "343",
     "position": 23,
     "sold": "10",
     "before": "13",
     "forecast": "9",
     "need": "11",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "11",
     "short": false
    },
    {
     "store": "555",
     "position": 48,
     "sold": "5",
     "before": "43",
     "forecast": "8",
     "need": "9.8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "42.2",
     "short": false
    },
    {
     "store": "556",
     "position": 36,
     "sold": "7.3",
     "before": "28.7",
     "forecast": "8",
     "need": "9.8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "25",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/9",
     "v": "120 units \u00b7 SKU 638 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "120 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's forecast says store 145 sells 12 units on Mon 24 Jun; forecasts have run 22% low lately, so Accord plans for 14.6. Its stock after today plus its planned 13 units leaves it 1.6 short. Store 118 needs about 13.4 and still ends the day with 33.3 after giving 2 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 118 -2, store 145 +2. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "1.6",
   "short_new": "0",
   "moved": 2,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/14",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/14 \u00b7 SKU 843",
   "fact": "2 units move \u00b7 2 short stores",
   "head": "PO W2-SUP-20-0621/14 \u00b7 SKU 843 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Move 2 units from 1 store to 2; no store is left short",
   "metrics": [
    {
     "v": "97",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "1.9",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "2 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "263",
     "position": 69,
     "sold": "13.4",
     "before": "55.6",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 13,
     "change": -2,
     "after": "55.2",
     "short": false
    },
    {
     "store": "151",
     "position": 10,
     "sold": "10.1",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 10,
     "proposed": 11,
     "change": 1,
     "after": "0",
     "short": false
    },
    {
     "store": "343",
     "position": 3,
     "sold": "5.1",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 10,
     "proposed": 11,
     "change": 1,
     "after": "0",
     "short": false
    },
    {
     "store": "118",
     "position": 24,
     "sold": "15",
     "before": "9",
     "forecast": "11",
     "need": "13.4",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "6.6",
     "short": false
    },
    {
     "store": "145",
     "position": 20,
     "sold": "14",
     "before": "6",
     "forecast": "8",
     "need": "9.8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "2.2",
     "short": false
    },
    {
     "store": "18",
     "position": 11,
     "sold": "9",
     "before": "2",
     "forecast": "9",
     "need": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "2",
     "short": false
    },
    {
     "store": "182",
     "position": 15,
     "sold": "4.3",
     "before": "10.7",
     "forecast": "8",
     "need": "9.8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "10",
     "short": false
    },
    {
     "store": "235",
     "position": 23,
     "sold": "11",
     "before": "12",
     "forecast": "9",
     "need": "11",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "10",
     "short": false
    },
    {
     "store": "555",
     "position": 26,
     "sold": "6.1",
     "before": "19.9",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "18.1",
     "short": false
    },
    {
     "store": "556",
     "position": 15,
     "sold": "6.1",
     "before": "8.9",
     "forecast": "7",
     "need": "8.5",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "8.3",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/14",
     "v": "97 units \u00b7 SKU 843 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "97 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "With the planned split, 2 stores would run short on Mon 24 Jun (1.9 units in all). Moving 2 units from stores that will still end the day above their 20% buffer clears every shortfall. The supplier quantity does not change.",
   "rec": "Released at 23:00 within your policy: store 263 -2, store 151 +1, store 343 +1. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "1.9",
   "short_new": "0",
   "moved": 2,
   "changed": 3
  },
  {
   "key": "W2-SUP-60-0621/3",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-60-0621/3 \u00b7 SKU 296",
   "fact": "6 units move \u00b7 2 short stores",
   "head": "PO W2-SUP-60-0621/3 \u00b7 SKU 296 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner (08:00 review)",
   "owner": "Demand Planner (08:00 review)",
   "title": "Move 6 units from 2 stores to 2; no store is left short",
   "metrics": [
    {
     "v": "85",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4.6",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "4.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "6 units",
     "l": "Moved between stores"
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "Re-split clears it",
    "Released within policy"
   ],
   "stores": [
    {
     "store": "18",
     "position": 23,
     "sold": "5.1",
     "before": "17.9",
     "forecast": "9",
     "need": "11",
     "peg": 12,
     "proposed": 7,
     "change": -5,
     "after": "14",
     "short": false
    },
    {
     "store": "182",
     "position": 7,
     "sold": "16.2",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 10,
     "proposed": 15,
     "change": 5,
     "after": "0.4",
     "short": false
    },
    {
     "store": "118",
     "position": 23,
     "sold": "7.8",
     "before": "15.2",
     "forecast": "9",
     "need": "11",
     "peg": 9,
     "proposed": 8,
     "change": -1,
     "after": "12.2",
     "short": false
    },
    {
     "store": "151",
     "position": 7,
     "sold": "5.9",
     "before": "1.1",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 7,
     "change": 1,
     "after": "0.8",
     "short": false
    },
    {
     "store": "145",
     "position": 24,
     "sold": "19.2",
     "before": "4.8",
     "forecast": "13",
     "need": "15.8",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "2",
     "short": false
    },
    {
     "store": "235",
     "position": 13,
     "sold": "9.9",
     "before": "3.1",
     "forecast": "8",
     "need": "9.8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "2.4",
     "short": false
    },
    {
     "store": "263",
     "position": 15,
     "sold": "5.1",
     "before": "9.9",
     "forecast": "6",
     "need": "7.3",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "10.5",
     "short": false
    },
    {
     "store": "343",
     "position": 18,
     "sold": "8.7",
     "before": "9.3",
     "forecast": "7",
     "need": "8.5",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "7.8",
     "short": false
    },
    {
     "store": "555",
     "position": 8,
     "sold": "3.8",
     "before": "4.2",
     "forecast": "5",
     "need": "6.1",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "4.1",
     "short": false
    },
    {
     "store": "556",
     "position": 11,
     "sold": "2.5",
     "before": "8.5",
     "forecast": "4",
     "need": "4.9",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "8.6",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/3",
     "v": "85 units \u00b7 SKU 296 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "85 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Fired",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "With the planned split, 2 stores would run short on Mon 24 Jun (4.8 units in all). Moving 6 units from stores that will still end the day above their 20% buffer clears every shortfall. The supplier quantity does not change.",
   "rec": "Released at 23:00 within your policy: store 18 -5, store 182 +5, store 118 -1, store 151 +1. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "4.8",
   "short_new": "0",
   "moved": 6,
   "changed": 4
  },
  {
   "key": "W2-SUP-40-0621/6",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-40-0621/6 \u00b7 SKU 834",
   "fact": "39.1 units still short",
   "head": "PO W2-SUP-40-0621/6 \u00b7 SKU 834 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "39.1 units short at 4 stores; no store has spare to give",
   "metrics": [
    {
     "v": "358",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "21.3",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "77.1",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "39.1",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "343",
     "position": 60,
     "sold": "19",
     "before": "41",
     "forecast": "30",
     "need": "36.6",
     "peg": 33,
     "proposed": 3,
     "change": -30,
     "after": "7.4",
     "short": false
    },
    {
     "store": "145",
     "position": 37,
     "sold": "52.6",
     "before": "0",
     "forecast": "56",
     "need": "68.3",
     "peg": 47,
     "proposed": 69,
     "change": 22,
     "after": "0.7",
     "short": false
    },
    {
     "store": "555",
     "position": 42,
     "sold": "36",
     "before": "6",
     "forecast": "40",
     "need": "48.8",
     "peg": 29,
     "proposed": 43,
     "change": 14,
     "after": "0.2",
     "short": false
    },
    {
     "store": "556",
     "position": 41,
     "sold": "16.1",
     "before": "24.9",
     "forecast": "27",
     "need": "32.9",
     "peg": 24,
     "proposed": 15,
     "change": -9,
     "after": "7",
     "short": false
    },
    {
     "store": "151",
     "position": 14,
     "sold": "19.7",
     "before": "0",
     "forecast": "28",
     "need": "34.1",
     "peg": 22,
     "proposed": 25,
     "change": 3,
     "after": "-9.1",
     "short": true
    },
    {
     "store": "118",
     "position": 0,
     "sold": "48.3",
     "before": "0",
     "forecast": "46",
     "need": "56.1",
     "peg": 46,
     "proposed": 46,
     "change": 0,
     "after": "-10.1",
     "short": true
    },
    {
     "store": "18",
     "position": 0,
     "sold": "36.2",
     "before": "0",
     "forecast": "40",
     "need": "48.8",
     "peg": 37,
     "proposed": 37,
     "change": 0,
     "after": "-11.8",
     "short": true
    },
    {
     "store": "235",
     "position": 40,
     "sold": "33.9",
     "before": "6.1",
     "forecast": "42",
     "need": "51.2",
     "peg": 37,
     "proposed": 37,
     "change": 0,
     "after": "-8.1",
     "short": true
    },
    {
     "store": "182",
     "position": 15,
     "sold": "33.8",
     "before": "0",
     "forecast": "43",
     "need": "52.4",
     "peg": 59,
     "proposed": 59,
     "change": 0,
     "after": "6.6",
     "short": false
    },
    {
     "store": "263",
     "position": 45,
     "sold": "28.1",
     "before": "16.9",
     "forecast": "28",
     "need": "34.1",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "6.8",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/6",
     "v": "358 units \u00b7 SKU 834 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "358 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 77.1 units more than their stock plus the planned delivery. Moving 39 units cuts the shortfall from 77.1 to 39.1, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 39.1 more units for stores 151, 118, 18, 235 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "77.1",
   "short_new": "39.1",
   "moved": 39,
   "changed": 8
  },
  {
   "key": "W2-SUP-40-0621/2",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-40-0621/2 \u00b7 SKU 99",
   "fact": "2.5 units still short",
   "head": "PO W2-SUP-40-0621/2 \u00b7 SKU 99 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "2.5 units short at 1 store; no store has spare to give",
   "metrics": [
    {
     "v": "216",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "10.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "35.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "2.5",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "182",
     "position": 68,
     "sold": "21.1",
     "before": "46.9",
     "forecast": "19",
     "need": "23.2",
     "peg": 17,
     "proposed": 0,
     "change": -17,
     "after": "23.7",
     "short": false
    },
    {
     "store": "343",
     "position": 70,
     "sold": "48.3",
     "before": "21.7",
     "forecast": "24",
     "need": "29.3",
     "peg": 27,
     "proposed": 14,
     "change": -13,
     "after": "6.5",
     "short": false
    },
    {
     "store": "145",
     "position": 15,
     "sold": "46.6",
     "before": "0",
     "forecast": "22",
     "need": "26.8",
     "peg": 16,
     "proposed": 27,
     "change": 11,
     "after": "0.2",
     "short": false
    },
    {
     "store": "235",
     "position": 0,
     "sold": "48",
     "before": "0",
     "forecast": "23",
     "need": "28",
     "peg": 20,
     "proposed": 29,
     "change": 9,
     "after": "1",
     "short": false
    },
    {
     "store": "151",
     "position": 28,
     "sold": "70",
     "before": "0",
     "forecast": "23",
     "need": "28",
     "peg": 22,
     "proposed": 29,
     "change": 7,
     "after": "1",
     "short": false
    },
    {
     "store": "118",
     "position": 72,
     "sold": "52",
     "before": "20",
     "forecast": "25",
     "need": "30.5",
     "peg": 23,
     "proposed": 17,
     "change": -6,
     "after": "6.5",
     "short": false
    },
    {
     "store": "556",
     "position": 52,
     "sold": "65.1",
     "before": "0",
     "forecast": "22",
     "need": "26.8",
     "peg": 21,
     "proposed": 27,
     "change": 6,
     "after": "0.2",
     "short": false
    },
    {
     "store": "555",
     "position": 28,
     "sold": "53.4",
     "before": "0",
     "forecast": "21",
     "need": "25.6",
     "peg": 23,
     "proposed": 26,
     "change": 3,
     "after": "0.4",
     "short": false
    },
    {
     "store": "263",
     "position": 74,
     "sold": "68",
     "before": "6",
     "forecast": "25",
     "need": "30.5",
     "peg": 22,
     "proposed": 22,
     "change": 0,
     "after": "-2.5",
     "short": true
    },
    {
     "store": "18",
     "position": 75,
     "sold": "64.9",
     "before": "10.1",
     "forecast": "25",
     "need": "30.5",
     "peg": 25,
     "proposed": 25,
     "change": 0,
     "after": "4.7",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/2",
     "v": "216 units \u00b7 SKU 99 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "216 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 35.8 units more than their stock plus the planned delivery. Moving 36 units cuts the shortfall from 35.8 to 2.5, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 2.5 more units for stores 263 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "35.8",
   "short_new": "2.5",
   "moved": 36,
   "changed": 9
  },
  {
   "key": "W2-SUP-20-0621/1",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-20-0621/1 \u00b7 SKU 21",
   "fact": "13.2 units still short",
   "head": "PO W2-SUP-20-0621/1 \u00b7 SKU 21 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "13.2 units short at 5 stores; no store has spare to give",
   "metrics": [
    {
     "v": "178",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "8.6",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "22.5",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "13.2",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "151",
     "position": 44,
     "sold": "19.5",
     "before": "24.5",
     "forecast": "21",
     "need": "25.6",
     "peg": 17,
     "proposed": 7,
     "change": -10,
     "after": "5.9",
     "short": false
    },
    {
     "store": "555",
     "position": 18,
     "sold": "31.5",
     "before": "0",
     "forecast": "20",
     "need": "24.4",
     "peg": 18,
     "proposed": 25,
     "change": 7,
     "after": "0.6",
     "short": false
    },
    {
     "store": "343",
     "position": 4,
     "sold": "18.2",
     "before": "0",
     "forecast": "18",
     "need": "21.9",
     "peg": 16,
     "proposed": 19,
     "change": 3,
     "after": "-2.9",
     "short": true
    },
    {
     "store": "18",
     "position": 0,
     "sold": "30.2",
     "before": "0",
     "forecast": "20",
     "need": "24.4",
     "peg": 22,
     "proposed": 22,
     "change": 0,
     "after": "-2.4",
     "short": true
    },
    {
     "store": "182",
     "position": 25,
     "sold": "21.4",
     "before": "3.6",
     "forecast": "21",
     "need": "25.6",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "-2",
     "short": true
    },
    {
     "store": "235",
     "position": 23,
     "sold": "16.7",
     "before": "6.3",
     "forecast": "18",
     "need": "21.9",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "-0.7",
     "short": true
    },
    {
     "store": "556",
     "position": 15,
     "sold": "30",
     "before": "0",
     "forecast": "19",
     "need": "23.2",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "-5.2",
     "short": true
    },
    {
     "store": "118",
     "position": 27,
     "sold": "19.7",
     "before": "7.3",
     "forecast": "19",
     "need": "23.2",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "1.1",
     "short": false
    },
    {
     "store": "145",
     "position": 34,
     "sold": "19.5",
     "before": "14.5",
     "forecast": "21",
     "need": "25.6",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "5.9",
     "short": false
    },
    {
     "store": "263",
     "position": 45,
     "sold": "33.6",
     "before": "11.4",
     "forecast": "21",
     "need": "25.6",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "3.8",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/1",
     "v": "178 units \u00b7 SKU 21 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "178 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 22.5 units more than their stock plus the planned delivery. Moving 10 units cuts the shortfall from 22.5 to 13.2, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 13.2 more units for stores 343, 18, 182, 235, 556 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "22.5",
   "short_new": "13.2",
   "moved": 10,
   "changed": 7
  },
  {
   "key": "W2-SUP-20-0621/11",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-20-0621/11 \u00b7 SKU 554",
   "fact": "2.8 units still short",
   "head": "PO W2-SUP-20-0621/11 \u00b7 SKU 554 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "2.8 units short at 2 stores; no store has spare to give",
   "metrics": [
    {
     "v": "119",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3.6",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "10.6",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "2.8",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "343",
     "position": 26,
     "sold": "14.5",
     "before": "11.5",
     "forecast": "11",
     "need": "13.4",
     "peg": 13,
     "proposed": 5,
     "change": -8,
     "after": "3.1",
     "short": false
    },
    {
     "store": "182",
     "position": 15,
     "sold": "16.4",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 10,
     "proposed": 14,
     "change": 4,
     "after": "0.6",
     "short": false
    },
    {
     "store": "555",
     "position": 17,
     "sold": "20.4",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 11,
     "proposed": 14,
     "change": 3,
     "after": "0.6",
     "short": false
    },
    {
     "store": "118",
     "position": 8,
     "sold": "16.3",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 9,
     "proposed": 11,
     "change": 2,
     "after": "0",
     "short": false
    },
    {
     "store": "235",
     "position": 21,
     "sold": "13.8",
     "before": "7.2",
     "forecast": "10",
     "need": "12.2",
     "peg": 9,
     "proposed": 8,
     "change": -1,
     "after": "3",
     "short": false
    },
    {
     "store": "145",
     "position": 13,
     "sold": "11.4",
     "before": "1.6",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "-1.4",
     "short": true
    },
    {
     "store": "556",
     "position": 17,
     "sold": "18.8",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "-1.4",
     "short": true
    },
    {
     "store": "151",
     "position": 12,
     "sold": "17.4",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "1.6",
     "short": false
    },
    {
     "store": "18",
     "position": 20,
     "sold": "18.1",
     "before": "1.9",
     "forecast": "11",
     "need": "13.4",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "3.5",
     "short": false
    },
    {
     "store": "263",
     "position": 25,
     "sold": "25.2",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "3.6",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/11",
     "v": "119 units \u00b7 SKU 554 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "119 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 10.6 units more than their stock plus the planned delivery. Moving 9 units cuts the shortfall from 10.6 to 2.8, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 2.8 more units for stores 145, 556 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "10.6",
   "short_new": "2.8",
   "moved": 9,
   "changed": 7
  },
  {
   "key": "W2-SUP-60-0621/10",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-60-0621/10 \u00b7 SKU 717",
   "fact": "1.4 units still short",
   "head": "PO W2-SUP-60-0621/10 \u00b7 SKU 717 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "1.4 units short at 2 stores; no store has spare to give",
   "metrics": [
    {
     "v": "127",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3.6",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "7.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "1.4",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "118",
     "position": 22,
     "sold": "10.5",
     "before": "11.5",
     "forecast": "11",
     "need": "13.4",
     "peg": 10,
     "proposed": 5,
     "change": -5,
     "after": "3.1",
     "short": false
    },
    {
     "store": "555",
     "position": 20,
     "sold": "12",
     "before": "8",
     "forecast": "12",
     "need": "14.6",
     "peg": 13,
     "proposed": 10,
     "change": -3,
     "after": "3.4",
     "short": false
    },
    {
     "store": "556",
     "position": 4,
     "sold": "13.7",
     "before": "0",
     "forecast": "10",
     "need": "12.2",
     "peg": 10,
     "proposed": 13,
     "change": 3,
     "after": "0.8",
     "short": false
    },
    {
     "store": "145",
     "position": 14,
     "sold": "18.2",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 13,
     "proposed": 15,
     "change": 2,
     "after": "0.4",
     "short": false
    },
    {
     "store": "182",
     "position": 19,
     "sold": "22.9",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 13,
     "proposed": 15,
     "change": 2,
     "after": "0.4",
     "short": false
    },
    {
     "store": "235",
     "position": 14,
     "sold": "16.7",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 13,
     "proposed": 14,
     "change": 1,
     "after": "-0.6",
     "short": true
    },
    {
     "store": "343",
     "position": 14,
     "sold": "15.2",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "-0.6",
     "short": true
    },
    {
     "store": "151",
     "position": 0,
     "sold": "16.7",
     "before": "0",
     "forecast": "12",
     "need": "14.6",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "0.4",
     "short": false
    },
    {
     "store": "18",
     "position": 17,
     "sold": "13.5",
     "before": "3.5",
     "forecast": "12",
     "need": "14.6",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "-0.1",
     "short": false
    },
    {
     "store": "263",
     "position": 25,
     "sold": "20.6",
     "before": "4.4",
     "forecast": "13",
     "need": "15.8",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "3.6",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/10",
     "v": "127 units \u00b7 SKU 717 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "127 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 7.8 units more than their stock plus the planned delivery. Moving 8 units cuts the shortfall from 7.8 to 1.4, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 1.4 more units for stores 235, 343 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "7.8",
   "short_new": "1.4",
   "moved": 8,
   "changed": 7
  },
  {
   "key": "W2-SUP-20-0621/12",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-20-0621/12 \u00b7 SKU 738",
   "fact": "5.6 units still short",
   "head": "PO W2-SUP-20-0621/12 \u00b7 SKU 738 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "5.6 units short at 6 stores; no store has spare to give",
   "metrics": [
    {
     "v": "89",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "7.2",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "11.6",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "5.6",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "145",
     "position": 15,
     "sold": "22.1",
     "before": "0",
     "forecast": "10",
     "need": "12.2",
     "peg": 5,
     "proposed": 11,
     "change": 6,
     "after": "-1.2",
     "short": true
    },
    {
     "store": "555",
     "position": 14,
     "sold": "9.1",
     "before": "4.9",
     "forecast": "8",
     "need": "9.8",
     "peg": 10,
     "proposed": 7,
     "change": -3,
     "after": "2.1",
     "short": false
    },
    {
     "store": "118",
     "position": 23,
     "sold": "15.1",
     "before": "7.9",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 6,
     "change": -2,
     "after": "2.9",
     "short": false
    },
    {
     "store": "151",
     "position": 20,
     "sold": "15",
     "before": "5",
     "forecast": "9",
     "need": "11",
     "peg": 10,
     "proposed": 9,
     "change": -1,
     "after": "3",
     "short": false
    },
    {
     "store": "18",
     "position": 8,
     "sold": "14",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "182",
     "position": 0,
     "sold": "17.3",
     "before": "0",
     "forecast": "10",
     "need": "12.2",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "-1.2",
     "short": true
    },
    {
     "store": "235",
     "position": 12,
     "sold": "11",
     "before": "1",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "-0.8",
     "short": true
    },
    {
     "store": "343",
     "position": 7,
     "sold": "12",
     "before": "0",
     "forecast": "8",
     "need": "9.8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "-0.8",
     "short": true
    },
    {
     "store": "556",
     "position": 13,
     "sold": "10",
     "before": "3",
     "forecast": "8",
     "need": "9.8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "-0.8",
     "short": true
    },
    {
     "store": "263",
     "position": 20,
     "sold": "16",
     "before": "4",
     "forecast": "11",
     "need": "13.4",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "2.6",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/12",
     "v": "89 units \u00b7 SKU 738 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "89 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 11.6 units more than their stock plus the planned delivery. Moving 6 units cuts the shortfall from 11.6 to 5.6, but can't clear it. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 5.6 more units for stores 145, 18, 182, 235, 343, 556 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "11.6",
   "short_new": "5.6",
   "moved": 6,
   "changed": 9
  },
  {
   "key": "W2-SUP-10-0621/1",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-10-0621/1 \u00b7 SKU 6",
   "fact": "43.8 units still short",
   "head": "PO W2-SUP-10-0621/1 \u00b7 SKU 6 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "43.8 units short at 8 stores; no store has spare to give",
   "metrics": [
    {
     "v": "163",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "8.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "43.8",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "43.8",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "118",
     "position": 22,
     "sold": "32.1",
     "before": "0",
     "forecast": "23",
     "need": "28",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "-8",
     "short": true
    },
    {
     "store": "145",
     "position": 0,
     "sold": "19.2",
     "before": "0",
     "forecast": "17",
     "need": "20.7",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "-4.7",
     "short": true
    },
    {
     "store": "151",
     "position": 6,
     "sold": "8.2",
     "before": "0",
     "forecast": "17",
     "need": "20.7",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "-6.7",
     "short": true
    },
    {
     "store": "18",
     "position": 6,
     "sold": "20.2",
     "before": "0",
     "forecast": "18",
     "need": "21.9",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "-3.9",
     "short": true
    },
    {
     "store": "182",
     "position": 16,
     "sold": "21.5",
     "before": "0",
     "forecast": "17",
     "need": "20.7",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "-5.7",
     "short": true
    },
    {
     "store": "235",
     "position": 0,
     "sold": "25.3",
     "before": "0",
     "forecast": "19",
     "need": "23.2",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "-8.2",
     "short": true
    },
    {
     "store": "263",
     "position": 15,
     "sold": "9.5",
     "before": "5.5",
     "forecast": "22",
     "need": "26.8",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "-3.3",
     "short": true
    },
    {
     "store": "343",
     "position": 0,
     "sold": "21.8",
     "before": "0",
     "forecast": "19",
     "need": "23.2",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "-3.2",
     "short": true
    },
    {
     "store": "555",
     "position": 25,
     "sold": "17",
     "before": "8",
     "forecast": "16",
     "need": "19.5",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "1.5",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 556,
     "peg": 14,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-10-0621/1",
     "v": "163 units \u00b7 SKU 6 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "163 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 43.8 units more than their stock plus the planned delivery. No store has stock above its own needs and buffer to give. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 43.8 more units for stores 118, 145, 151, 18, 182, 235, 263, 343 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "43.8",
   "short_new": "43.8",
   "moved": 0,
   "changed": 8
  },
  {
   "key": "W2-SUP-10-0621/2",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-10-0621/2 \u00b7 SKU 122",
   "fact": "261.7 units still short",
   "head": "PO W2-SUP-10-0621/2 \u00b7 SKU 122 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "261.7 units short at 10 stores; no store has spare to give",
   "metrics": [
    {
     "v": "538",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "34.7",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "261.7",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "261.7",
     "l": "Still short after any move",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Store short with plan",
    "No spare to move",
    "Replenishment Lead"
   ],
   "stores": [
    {
     "store": "118",
     "position": 59,
     "sold": "90.2",
     "before": "0",
     "forecast": "65",
     "need": "79.2",
     "peg": 51,
     "proposed": 51,
     "change": 0,
     "after": "-28.2",
     "short": true
    },
    {
     "store": "145",
     "position": 0,
     "sold": "82.3",
     "before": "0",
     "forecast": "67",
     "need": "81.7",
     "peg": 47,
     "proposed": 47,
     "change": 0,
     "after": "-34.7",
     "short": true
    },
    {
     "store": "151",
     "position": 70,
     "sold": "70.9",
     "before": "0",
     "forecast": "63",
     "need": "76.8",
     "peg": 49,
     "proposed": 49,
     "change": 0,
     "after": "-27.8",
     "short": true
    },
    {
     "store": "18",
     "position": 45,
     "sold": "102",
     "before": "0",
     "forecast": "66",
     "need": "80.5",
     "peg": 51,
     "proposed": 51,
     "change": 0,
     "after": "-29.5",
     "short": true
    },
    {
     "store": "182",
     "position": 85,
     "sold": "130.7",
     "before": "0",
     "forecast": "67",
     "need": "81.7",
     "peg": 58,
     "proposed": 58,
     "change": 0,
     "after": "-23.7",
     "short": true
    },
    {
     "store": "235",
     "position": 0,
     "sold": "105.9",
     "before": "0",
     "forecast": "64",
     "need": "78",
     "peg": 56,
     "proposed": 56,
     "change": 0,
     "after": "-22",
     "short": true
    },
    {
     "store": "263",
     "position": 0,
     "sold": "100.7",
     "before": "0",
     "forecast": "70",
     "need": "85.3",
     "peg": 63,
     "proposed": 63,
     "change": 0,
     "after": "-22.3",
     "short": true
    },
    {
     "store": "343",
     "position": 32,
     "sold": "90.4",
     "before": "0",
     "forecast": "65",
     "need": "79.2",
     "peg": 59,
     "proposed": 59,
     "change": 0,
     "after": "-20.2",
     "short": true
    },
    {
     "store": "555",
     "position": 42,
     "sold": "95.1",
     "before": "0",
     "forecast": "65",
     "need": "79.2",
     "peg": 49,
     "proposed": 49,
     "change": 0,
     "after": "-30.2",
     "short": true
    },
    {
     "store": "556",
     "position": 58,
     "sold": "67.1",
     "before": "0",
     "forecast": "64",
     "need": "78",
     "peg": 55,
     "proposed": 55,
     "change": 0,
     "after": "-23",
     "short": true
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-10-0621/2",
     "v": "538 units \u00b7 SKU 122 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "538 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Pass",
     "The planned split already covers every store"
    ],
    [
     "Pass",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Fired",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tomorrow's expected demand (forecast plus 22%, because forecasts have run 22% low lately) at this line's stores is 261.7 units more than their stock plus the planned delivery. No store has stock above its own needs and buffer to give. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 261.7 more units for stores 118, 145, 151, 18, 182, 235, 263, 343, 555, 556 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "261.7",
   "short_new": "261.7",
   "moved": 0,
   "changed": 10
  },
  {
   "key": "W2-SUP-20-0621/5",
   "q": "buyer",
   "step": 1,
   "name": "W2-SUP-20-0621/5 \u00b7 SKU 117",
   "fact": "59 of 296 pegged \u00b7 open",
   "head": "PO W2-SUP-20-0621/5 \u00b7 SKU 117 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Buyer",
   "owner": "Buyer",
   "title": "Store pegs cover 59 of 296 ordered units",
   "metrics": [
    {
     "v": "296",
     "l": "Ordered units"
    },
    {
     "v": "59",
     "l": "Pegged to stores",
     "w": true
    },
    {
     "v": "Open",
     "l": "Line status",
     "w": false
    },
    {
     "v": "Mon 24 Jun",
     "l": "Delivery"
    }
   ],
   "path": [
    "Order line read",
    "Pegs or status don't match",
    "Buyer"
   ],
   "stores": [
    {
     "store": "151",
     "position": 116,
     "sold": "24.8",
     "before": "91.2",
     "forecast": "33",
     "need": "40.2",
     "peg": 29,
     "proposed": 29,
     "change": 0,
     "after": "80",
     "short": false
    },
    {
     "store": "343",
     "position": 145,
     "sold": "40.5",
     "before": "104.5",
     "forecast": "35",
     "need": "42.7",
     "peg": 30,
     "proposed": 30,
     "change": 0,
     "after": "91.8",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/5",
     "v": "296 units \u00b7 SKU 117 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "59 units across 2 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 2 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "2 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Fired",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Held",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Held",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Held",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "The supplier will ship 296 units but only 59 are pegged to stores. Accord only moves units between pegged stores, so the Buyer fixes the pegs before any re-split.",
   "rec": "Verify the order line with the supplier before tomorrow's split is released.",
   "btn": [
    "Line verified",
    "Cancel the store split",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-40-0621/1",
   "q": "buyer",
   "step": 1,
   "name": "W2-SUP-40-0621/1 \u00b7 SKU 16",
   "fact": "0 of 80 pegged \u00b7 open",
   "head": "PO W2-SUP-40-0621/1 \u00b7 SKU 16 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Buyer",
   "owner": "Buyer",
   "title": "Store pegs cover 0 of 80 ordered units",
   "metrics": [
    {
     "v": "80",
     "l": "Ordered units"
    },
    {
     "v": "0",
     "l": "Pegged to stores",
     "w": true
    },
    {
     "v": "Open",
     "l": "Line status",
     "w": false
    },
    {
     "v": "Mon 24 Jun",
     "l": "Delivery"
    }
   ],
   "path": [
    "Order line read",
    "Pegs or status don't match",
    "Buyer"
   ],
   "stores": [],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/1",
     "v": "80 units \u00b7 SKU 16 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "0 units across 0 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 0 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Fired",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Held",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Held",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Held",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "The supplier will ship 80 units but only 0 are pegged to stores. Accord only moves units between pegged stores, so the Buyer fixes the pegs before any re-split.",
   "rec": "Verify the order line with the supplier before tomorrow's split is released.",
   "btn": [
    "Line verified",
    "Cancel the store split",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-10-0621/4",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-10-0621/4 \u00b7 SKU 841",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-10-0621/4 \u00b7 SKU 841 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "48",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3.5",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 29,
     "sold": "1.7",
     "before": "27.3",
     "forecast": "5",
     "need": "6.1",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "24.2",
     "short": false
    },
    {
     "store": "145",
     "position": 29,
     "sold": "3",
     "before": "26",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "23.9",
     "short": false
    },
    {
     "store": "151",
     "position": 29,
     "sold": "4.5",
     "before": "24.5",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "22.2",
     "short": false
    },
    {
     "store": "18",
     "position": 44,
     "sold": "1.7",
     "before": "42.3",
     "forecast": "7",
     "need": "8.5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "38.8",
     "short": false
    },
    {
     "store": "182",
     "position": 49,
     "sold": "10.5",
     "before": "38.5",
     "forecast": "7",
     "need": "8.5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "35",
     "short": false
    },
    {
     "store": "235",
     "position": 39,
     "sold": "4.7",
     "before": "34.3",
     "forecast": "7",
     "need": "8.5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "30.8",
     "short": false
    },
    {
     "store": "263",
     "position": 25,
     "sold": "6",
     "before": "19",
     "forecast": "7",
     "need": "8.5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "16.5",
     "short": false
    },
    {
     "store": "343",
     "position": 27,
     "sold": "9",
     "before": "18",
     "forecast": "7",
     "need": "8.5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "14.5",
     "short": false
    },
    {
     "store": "555",
     "position": 40,
     "sold": "6.2",
     "before": "33.8",
     "forecast": "7",
     "need": "8.5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "31.3",
     "short": false
    },
    {
     "store": "556",
     "position": 34,
     "sold": "6.2",
     "before": "27.8",
     "forecast": "6",
     "need": "7.3",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "24.5",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-10-0621/4",
     "v": "48 units \u00b7 SKU 841 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "48 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-20-0621/10",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/10 \u00b7 SKU 500",
   "fact": "9 stores covered",
   "head": "PO W2-SUP-20-0621/10 \u00b7 SKU 500 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "158",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4.7",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 148,
     "sold": "13.1",
     "before": "134.9",
     "forecast": "11",
     "need": "13.4",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "137.5",
     "short": false
    },
    {
     "store": "145",
     "position": 107,
     "sold": "7.9",
     "before": "99.1",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "97.3",
     "short": false
    },
    {
     "store": "18",
     "position": 158,
     "sold": "19.5",
     "before": "138.5",
     "forecast": "13",
     "need": "15.8",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "139.7",
     "short": false
    },
    {
     "store": "182",
     "position": 112,
     "sold": "6.4",
     "before": "105.6",
     "forecast": "11",
     "need": "13.4",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "109.2",
     "short": false
    },
    {
     "store": "235",
     "position": 71,
     "sold": "12",
     "before": "59",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "56",
     "short": false
    },
    {
     "store": "263",
     "position": 131,
     "sold": "31.9",
     "before": "99.1",
     "forecast": "15",
     "need": "18.3",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "103.8",
     "short": false
    },
    {
     "store": "343",
     "position": 175,
     "sold": "21",
     "before": "154",
     "forecast": "13",
     "need": "15.8",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "157.2",
     "short": false
    },
    {
     "store": "555",
     "position": 158,
     "sold": "33",
     "before": "125",
     "forecast": "12",
     "need": "14.6",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "125.4",
     "short": false
    },
    {
     "store": "556",
     "position": 132,
     "sold": "28.9",
     "before": "103.1",
     "forecast": "13",
     "need": "15.8",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "104.2",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 151,
     "peg": 18,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/10",
     "v": "158 units \u00b7 SKU 500 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "158 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-20-0621/13",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/13 \u00b7 SKU 806",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-20-0621/13 \u00b7 SKU 806 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "88",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "6.4",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 22,
     "sold": "14.4",
     "before": "7.6",
     "forecast": "13",
     "need": "15.8",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "2.8",
     "short": false
    },
    {
     "store": "145",
     "position": 39,
     "sold": "13.4",
     "before": "25.6",
     "forecast": "11",
     "need": "13.4",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "19.2",
     "short": false
    },
    {
     "store": "151",
     "position": 16,
     "sold": "11",
     "before": "5",
     "forecast": "10",
     "need": "12.2",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "0.8",
     "short": false
    },
    {
     "store": "18",
     "position": 26,
     "sold": "11.1",
     "before": "14.9",
     "forecast": "9",
     "need": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "10.9",
     "short": false
    },
    {
     "store": "182",
     "position": 24,
     "sold": "15.6",
     "before": "8.4",
     "forecast": "12",
     "need": "14.6",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "5.8",
     "short": false
    },
    {
     "store": "235",
     "position": 29,
     "sold": "9.6",
     "before": "19.4",
     "forecast": "11",
     "need": "13.4",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "16",
     "short": false
    },
    {
     "store": "263",
     "position": 41,
     "sold": "15.8",
     "before": "25.2",
     "forecast": "14",
     "need": "17.1",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "20.2",
     "short": false
    },
    {
     "store": "343",
     "position": 26,
     "sold": "7.2",
     "before": "18.8",
     "forecast": "9",
     "need": "11",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "13.8",
     "short": false
    },
    {
     "store": "555",
     "position": 27,
     "sold": "9.9",
     "before": "17.1",
     "forecast": "9",
     "need": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "13.1",
     "short": false
    },
    {
     "store": "556",
     "position": 21,
     "sold": "8.4",
     "before": "12.6",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "10.8",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/13",
     "v": "88 units \u00b7 SKU 806 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "88 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-20-0621/2",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/2 \u00b7 SKU 26",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-20-0621/2 \u00b7 SKU 26 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "78",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4.2",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 14,
     "sold": "6.6",
     "before": "7.4",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "5.6",
     "short": false
    },
    {
     "store": "145",
     "position": 22,
     "sold": "15.3",
     "before": "6.7",
     "forecast": "10",
     "need": "12.2",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "2.5",
     "short": false
    },
    {
     "store": "151",
     "position": 15,
     "sold": "5.6",
     "before": "9.4",
     "forecast": "8",
     "need": "9.8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "6.6",
     "short": false
    },
    {
     "store": "18",
     "position": 28,
     "sold": "11",
     "before": "17",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "14.1",
     "short": false
    },
    {
     "store": "182",
     "position": 13,
     "sold": "9.9",
     "before": "3.1",
     "forecast": "9",
     "need": "11",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "2.1",
     "short": false
    },
    {
     "store": "235",
     "position": 25,
     "sold": "9",
     "before": "16",
     "forecast": "8",
     "need": "9.8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "13.2",
     "short": false
    },
    {
     "store": "263",
     "position": 21,
     "sold": "5",
     "before": "16",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "14.2",
     "short": false
    },
    {
     "store": "343",
     "position": 15,
     "sold": "10.4",
     "before": "4.6",
     "forecast": "9",
     "need": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "0.6",
     "short": false
    },
    {
     "store": "555",
     "position": 23,
     "sold": "11.2",
     "before": "11.8",
     "forecast": "8",
     "need": "9.8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "9",
     "short": false
    },
    {
     "store": "556",
     "position": 25,
     "sold": "9.1",
     "before": "15.9",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "12.9",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/2",
     "v": "78 units \u00b7 SKU 26 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "78 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-20-0621/6",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/6 \u00b7 SKU 118",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-20-0621/6 \u00b7 SKU 118 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "163",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "8.7",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 69,
     "sold": "27.4",
     "before": "41.6",
     "forecast": "22",
     "need": "26.8",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "34.8",
     "short": false
    },
    {
     "store": "145",
     "position": 96,
     "sold": "17.1",
     "before": "78.9",
     "forecast": "17",
     "need": "20.7",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "70.1",
     "short": false
    },
    {
     "store": "151",
     "position": 68,
     "sold": "21.4",
     "before": "46.6",
     "forecast": "18",
     "need": "21.9",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "43.6",
     "short": false
    },
    {
     "store": "18",
     "position": 45,
     "sold": "24.4",
     "before": "20.6",
     "forecast": "21",
     "need": "25.6",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "14",
     "short": false
    },
    {
     "store": "182",
     "position": 82,
     "sold": "26.4",
     "before": "55.6",
     "forecast": "21",
     "need": "25.6",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "49",
     "short": false
    },
    {
     "store": "235",
     "position": 101,
     "sold": "14.3",
     "before": "86.7",
     "forecast": "17",
     "need": "20.7",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "79",
     "short": false
    },
    {
     "store": "263",
     "position": 127,
     "sold": "26.3",
     "before": "100.7",
     "forecast": "20",
     "need": "24.4",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "95.3",
     "short": false
    },
    {
     "store": "343",
     "position": 95,
     "sold": "9.3",
     "before": "85.7",
     "forecast": "14",
     "need": "17.1",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "81.6",
     "short": false
    },
    {
     "store": "555",
     "position": 133,
     "sold": "11.3",
     "before": "121.7",
     "forecast": "16",
     "need": "19.5",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "117.2",
     "short": false
    },
    {
     "store": "556",
     "position": 90,
     "sold": "15.6",
     "before": "74.4",
     "forecast": "16",
     "need": "19.5",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "68.9",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/6",
     "v": "163 units \u00b7 SKU 118 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "163 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-40-0621/3",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-40-0621/3 \u00b7 SKU 108",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-40-0621/3 \u00b7 SKU 108 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "60",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "9.8",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 25,
     "sold": "14.4",
     "before": "10.6",
     "forecast": "13",
     "need": "15.8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "0.8",
     "short": false
    },
    {
     "store": "145",
     "position": 25,
     "sold": "9.9",
     "before": "15.1",
     "forecast": "9",
     "need": "11",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "8.1",
     "short": false
    },
    {
     "store": "151",
     "position": 46,
     "sold": "14.6",
     "before": "31.4",
     "forecast": "12",
     "need": "14.6",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "26.8",
     "short": false
    },
    {
     "store": "18",
     "position": 37,
     "sold": "4.8",
     "before": "32.2",
     "forecast": "10",
     "need": "12.2",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "24",
     "short": false
    },
    {
     "store": "182",
     "position": 33,
     "sold": "20.7",
     "before": "12.3",
     "forecast": "12",
     "need": "14.6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "3.6",
     "short": false
    },
    {
     "store": "235",
     "position": 28,
     "sold": "7.2",
     "before": "20.8",
     "forecast": "9",
     "need": "11",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "13.8",
     "short": false
    },
    {
     "store": "263",
     "position": 56,
     "sold": "12.1",
     "before": "43.9",
     "forecast": "12",
     "need": "14.6",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "41.3",
     "short": false
    },
    {
     "store": "343",
     "position": 55,
     "sold": "1.2",
     "before": "53.8",
     "forecast": "7",
     "need": "8.5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "49.3",
     "short": false
    },
    {
     "store": "555",
     "position": 49,
     "sold": "8.4",
     "before": "40.6",
     "forecast": "8",
     "need": "9.8",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "35.8",
     "short": false
    },
    {
     "store": "556",
     "position": 48,
     "sold": "12",
     "before": "36",
     "forecast": "9",
     "need": "11",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "30",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/3",
     "v": "60 units \u00b7 SKU 108 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "60 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-40-0621/4",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-40-0621/4 \u00b7 SKU 200",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-40-0621/4 \u00b7 SKU 200 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "115",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "6.4",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 67,
     "sold": "12.3",
     "before": "54.7",
     "forecast": "15",
     "need": "18.3",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "50.4",
     "short": false
    },
    {
     "store": "145",
     "position": 41,
     "sold": "20",
     "before": "21",
     "forecast": "11",
     "need": "13.4",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "14.6",
     "short": false
    },
    {
     "store": "151",
     "position": 58,
     "sold": "16",
     "before": "42",
     "forecast": "13",
     "need": "15.8",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "39.2",
     "short": false
    },
    {
     "store": "18",
     "position": 60,
     "sold": "10",
     "before": "50",
     "forecast": "12",
     "need": "14.6",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "44.4",
     "short": false
    },
    {
     "store": "182",
     "position": 33,
     "sold": "16.6",
     "before": "16.4",
     "forecast": "15",
     "need": "18.3",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "13.1",
     "short": false
    },
    {
     "store": "235",
     "position": 52,
     "sold": "14.3",
     "before": "37.7",
     "forecast": "14",
     "need": "17.1",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "32.6",
     "short": false
    },
    {
     "store": "263",
     "position": 47,
     "sold": "24",
     "before": "23",
     "forecast": "18",
     "need": "21.9",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "18.1",
     "short": false
    },
    {
     "store": "343",
     "position": 26,
     "sold": "4",
     "before": "22",
     "forecast": "12",
     "need": "14.6",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "18.4",
     "short": false
    },
    {
     "store": "555",
     "position": 66,
     "sold": "8.6",
     "before": "57.4",
     "forecast": "12",
     "need": "14.6",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "51.8",
     "short": false
    },
    {
     "store": "556",
     "position": 24,
     "sold": "6",
     "before": "18",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "15",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/4",
     "v": "115 units \u00b7 SKU 200 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "115 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-50-0621/1",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-50-0621/1 \u00b7 SKU 4",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-50-0621/1 \u00b7 SKU 4 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "204",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "15",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Material change",
    "Every store covered",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 150,
     "sold": "18.4",
     "before": "131.6",
     "forecast": "10",
     "need": "12.2",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "136.4",
     "short": false
    },
    {
     "store": "145",
     "position": 143,
     "sold": "56.7",
     "before": "86.3",
     "forecast": "19",
     "need": "23.2",
     "peg": 30,
     "proposed": 30,
     "change": 0,
     "after": "93.1",
     "short": false
    },
    {
     "store": "151",
     "position": 98,
     "sold": "33",
     "before": "65",
     "forecast": "15",
     "need": "18.3",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "65.7",
     "short": false
    },
    {
     "store": "18",
     "position": 88,
     "sold": "13",
     "before": "75",
     "forecast": "9",
     "need": "11",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "77",
     "short": false
    },
    {
     "store": "182",
     "position": 155,
     "sold": "46",
     "before": "109",
     "forecast": "18",
     "need": "21.9",
     "peg": 25,
     "proposed": 25,
     "change": 0,
     "after": "112.1",
     "short": false
    },
    {
     "store": "235",
     "position": 195,
     "sold": "60",
     "before": "135",
     "forecast": "23",
     "need": "28",
     "peg": 43,
     "proposed": 43,
     "change": 0,
     "after": "150",
     "short": false
    },
    {
     "store": "263",
     "position": 74,
     "sold": "27",
     "before": "47",
     "forecast": "14",
     "need": "17.1",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "47.9",
     "short": false
    },
    {
     "store": "343",
     "position": 60,
     "sold": "26",
     "before": "34",
     "forecast": "14",
     "need": "17.1",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "27.9",
     "short": false
    },
    {
     "store": "555",
     "position": 103,
     "sold": "14.1",
     "before": "88.9",
     "forecast": "10",
     "need": "12.2",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "92.7",
     "short": false
    },
    {
     "store": "556",
     "position": 65,
     "sold": "9",
     "before": "56",
     "forecast": "9",
     "need": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "57",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-50-0621/1",
     "v": "204 units \u00b7 SKU 4 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "204 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Pass",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Fired",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "At least one store's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-10-0621/5",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-10-0621/5 \u00b7 SKU 847",
   "fact": "max change 2.5 units",
   "head": "PO W2-SUP-10-0621/5 \u00b7 SKU 847 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "51",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2.5",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "3",
     "l": "Short with current split",
     "w": true
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Change below threshold",
    "Keep split"
   ],
   "stores": [
    {
     "store": "145",
     "position": 6,
     "sold": "6",
     "before": "0",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "-2.1",
     "short": true
    },
    {
     "store": "556",
     "position": 6,
     "sold": "4.8",
     "before": "1.2",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "-0.9",
     "short": true
    },
    {
     "store": "118",
     "position": 11,
     "sold": "4.3",
     "before": "6.7",
     "forecast": "5",
     "need": "6.1",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "5.6",
     "short": false
    },
    {
     "store": "18",
     "position": 3,
     "sold": "2.4",
     "before": "0.6",
     "forecast": "6",
     "need": "7.3",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "0.3",
     "short": false
    },
    {
     "store": "182",
     "position": 8,
     "sold": "3.5",
     "before": "4.5",
     "forecast": "5",
     "need": "6.1",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "3.4",
     "short": false
    },
    {
     "store": "235",
     "position": 13,
     "sold": "3.6",
     "before": "9.4",
     "forecast": "4",
     "need": "4.9",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "8.5",
     "short": false
    },
    {
     "store": "263",
     "position": 13,
     "sold": "9.2",
     "before": "3.8",
     "forecast": "7",
     "need": "8.5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "1.3",
     "short": false
    },
    {
     "store": "343",
     "position": 14,
     "sold": "9",
     "before": "5",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "3.7",
     "short": false
    },
    {
     "store": "555",
     "position": 8,
     "sold": "2.4",
     "before": "5.6",
     "forecast": "5",
     "need": "6.1",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "4.5",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 151,
     "peg": 5,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-10-0621/5",
     "v": "51 units \u00b7 SKU 847 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "51 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Fired",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "Tonight's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun differs from the plan by at most 2.5 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "3",
   "short_new": "3",
   "moved": 0,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/8",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-20-0621/8 \u00b7 SKU 140",
   "fact": "max change 3 units",
   "head": "PO W2-SUP-20-0621/8 \u00b7 SKU 140 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "97",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "4.4",
     "l": "Short with current split",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Change below threshold",
    "Keep split"
   ],
   "stores": [
    {
     "store": "145",
     "position": 15,
     "sold": "14.6",
     "before": "0.4",
     "forecast": "8",
     "need": "9.8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "-1.4",
     "short": true
    },
    {
     "store": "182",
     "position": 8,
     "sold": "8.2",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "-3",
     "short": true
    },
    {
     "store": "118",
     "position": 26,
     "sold": "9.7",
     "before": "16.3",
     "forecast": "7",
     "need": "8.5",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "15.8",
     "short": false
    },
    {
     "store": "151",
     "position": 20,
     "sold": "6.5",
     "before": "13.5",
     "forecast": "8",
     "need": "9.8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "12.7",
     "short": false
    },
    {
     "store": "18",
     "position": 25,
     "sold": "13",
     "before": "12",
     "forecast": "9",
     "need": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "12",
     "short": false
    },
    {
     "store": "235",
     "position": 7,
     "sold": "4.8",
     "before": "2.2",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "0.9",
     "short": false
    },
    {
     "store": "263",
     "position": 11,
     "sold": "7.4",
     "before": "3.6",
     "forecast": "9",
     "need": "11",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "5.6",
     "short": false
    },
    {
     "store": "343",
     "position": 23,
     "sold": "8.8",
     "before": "14.2",
     "forecast": "9",
     "need": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "15.2",
     "short": false
    },
    {
     "store": "555",
     "position": 30,
     "sold": "5.9",
     "before": "24.1",
     "forecast": "7",
     "need": "8.5",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "26.5",
     "short": false
    },
    {
     "store": "556",
     "position": 0,
     "sold": "6.5",
     "before": "0",
     "forecast": "8",
     "need": "9.8",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "1.2",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/8",
     "v": "97 units \u00b7 SKU 140 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "97 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Fired",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun differs from the plan by at most 3 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "4.4",
   "short_new": "4.4",
   "moved": 0,
   "changed": 2
  },
  {
   "key": "W2-SUP-40-0621/5",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-40-0621/5 \u00b7 SKU 411",
   "fact": "max change 1.4 units",
   "head": "PO W2-SUP-40-0621/5 \u00b7 SKU 411 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "123",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "1.4",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "1.8",
     "l": "Short with current split",
     "w": true
    }
   ],
   "path": [
    "9 stores reviewed",
    "Forecast and stock checked",
    "Change below threshold",
    "Keep split"
   ],
   "stores": [
    {
     "store": "18",
     "position": 15,
     "sold": "16.3",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "-1.4",
     "short": true
    },
    {
     "store": "118",
     "position": 11,
     "sold": "10.6",
     "before": "0.4",
     "forecast": "9",
     "need": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "1.5",
     "short": false
    },
    {
     "store": "145",
     "position": 14,
     "sold": "23.1",
     "before": "0",
     "forecast": "13",
     "need": "15.8",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "1.2",
     "short": false
    },
    {
     "store": "151",
     "position": 13,
     "sold": "4.3",
     "before": "8.7",
     "forecast": "7",
     "need": "8.5",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "8.2",
     "short": false
    },
    {
     "store": "182",
     "position": 2,
     "sold": "15",
     "before": "0",
     "forecast": "10",
     "need": "12.2",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "0.8",
     "short": false
    },
    {
     "store": "235",
     "position": 5,
     "sold": "9.4",
     "before": "0",
     "forecast": "11",
     "need": "13.4",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "-0.4",
     "short": false
    },
    {
     "store": "343",
     "position": 21,
     "sold": "9.1",
     "before": "11.9",
     "forecast": "10",
     "need": "12.2",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "12.7",
     "short": false
    },
    {
     "store": "555",
     "position": 1,
     "sold": "13.1",
     "before": "0",
     "forecast": "9",
     "need": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "556",
     "position": 20,
     "sold": "15.6",
     "before": "4.4",
     "forecast": "10",
     "need": "12.2",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "5.2",
     "short": false
    }
   ],
   "flagged": [
    {
     "store": 263,
     "peg": 11,
     "reason": "WB01 published no stock value for the prior close"
    }
   ],
   "ev": [
    {
     "f": "PO line W2-SUP-40-0621/5",
     "v": "123 units \u00b7 SKU 411 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "123 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 9 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "9 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Fired",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ],
    [
     "Held",
     "1 store without a published stock value keep their allocation"
    ]
   ],
   "why": "Tonight's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun differs from the plan by at most 1.4 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "1.8",
   "short_new": "1.8",
   "moved": 0,
   "changed": 1
  },
  {
   "key": "W2-SUP-60-0621/6",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-60-0621/6 \u00b7 SKU 424",
   "fact": "max change 2.3 units",
   "head": "PO W2-SUP-60-0621/6 \u00b7 SKU 424 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "45",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2.3",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "0",
     "l": "Short with current split",
     "w": false
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Change below threshold",
    "Keep split"
   ],
   "stores": [
    {
     "store": "118",
     "position": 17,
     "sold": "2.4",
     "before": "14.6",
     "forecast": "4",
     "need": "4.9",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "13.7",
     "short": false
    },
    {
     "store": "145",
     "position": 16,
     "sold": "3.2",
     "before": "12.8",
     "forecast": "4",
     "need": "4.9",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "11.9",
     "short": false
    },
    {
     "store": "151",
     "position": 23,
     "sold": "4.8",
     "before": "18.2",
     "forecast": "5",
     "need": "6.1",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "17.1",
     "short": false
    },
    {
     "store": "18",
     "position": 23,
     "sold": "8.9",
     "before": "14.1",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "11.8",
     "short": false
    },
    {
     "store": "182",
     "position": 17,
     "sold": "1.6",
     "before": "15.4",
     "forecast": "4",
     "need": "4.9",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "13.5",
     "short": false
    },
    {
     "store": "235",
     "position": 27,
     "sold": "4.8",
     "before": "22.2",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "20.1",
     "short": false
    },
    {
     "store": "263",
     "position": 26,
     "sold": "6.4",
     "before": "19.6",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "18.3",
     "short": false
    },
    {
     "store": "343",
     "position": 15,
     "sold": "6.5",
     "before": "8.5",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "7.2",
     "short": false
    },
    {
     "store": "555",
     "position": 37,
     "sold": "4",
     "before": "33",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "30.9",
     "short": false
    },
    {
     "store": "556",
     "position": 19,
     "sold": "5.4",
     "before": "13.6",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "11.5",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/6",
     "v": "45 units \u00b7 SKU 424 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "45 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Fired",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun differs from the plan by at most 2.3 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "0",
   "short_new": "0",
   "moved": 0,
   "changed": 0
  },
  {
   "key": "W2-SUP-60-0621/7",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-60-0621/7 \u00b7 SKU 634",
   "fact": "max change 2.5 units",
   "head": "PO W2-SUP-60-0621/7 \u00b7 SKU 634 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "55",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2.5",
     "l": "Biggest change vs plan, units"
    },
    {
     "v": "8",
     "l": "Short with current split",
     "w": true
    }
   ],
   "path": [
    "10 stores reviewed",
    "Forecast and stock checked",
    "Change below threshold",
    "Keep split"
   ],
   "stores": [
    {
     "store": "145",
     "position": 8,
     "sold": "10.3",
     "before": "0",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "-2.3",
     "short": true
    },
    {
     "store": "151",
     "position": 4,
     "sold": "4.7",
     "before": "0",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "-1.3",
     "short": true
    },
    {
     "store": "555",
     "position": 0,
     "sold": "9.7",
     "before": "0",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "-2.3",
     "short": true
    },
    {
     "store": "556",
     "position": 4,
     "sold": "6.4",
     "before": "0",
     "forecast": "5",
     "need": "6.1",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "-2.1",
     "short": true
    },
    {
     "store": "118",
     "position": 17,
     "sold": "10.3",
     "before": "6.7",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "4.4",
     "short": false
    },
    {
     "store": "18",
     "position": 20,
     "sold": "7.2",
     "before": "12.8",
     "forecast": "6",
     "need": "7.3",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "11.5",
     "short": false
    },
    {
     "store": "182",
     "position": 19,
     "sold": "11.4",
     "before": "7.6",
     "forecast": "7",
     "need": "8.5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "5.1",
     "short": false
    },
    {
     "store": "235",
     "position": 16,
     "sold": "10.8",
     "before": "5.2",
     "forecast": "7",
     "need": "8.5",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "3.7",
     "short": false
    },
    {
     "store": "263",
     "position": 24,
     "sold": "6.6",
     "before": "17.4",
     "forecast": "7",
     "need": "8.5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "14.9",
     "short": false
    },
    {
     "store": "343",
     "position": 19,
     "sold": "6.6",
     "before": "12.4",
     "forecast": "6",
     "need": "7.3",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "10.1",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/7",
     "v": "55 units \u00b7 SKU 634 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "55 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Forecast bias cover",
     "v": "+22%: forecasts ran 22% under actual demand on days finished before tonight",
     "s": "Accord (ladder r2)",
     "t": "22:00"
    },
    {
     "f": "Forecast version 2024-06-23",
     "v": "delivery-day forecast for 10 stores",
     "s": "Demand forecast",
     "t": "23 Jun 22:00"
    },
    {
     "f": "Store positions",
     "v": "10 stores, close 2024-06-22",
     "s": "Stock & Replenishment (WB01)",
     "t": "22 Jun 22:04"
    },
    {
     "f": "Hourly sales",
     "v": "to 21:00, last hour estimated",
     "s": "POS \u00b7 FreshRetailNet",
     "t": "23 Jun 21:02"
    },
    {
     "f": "Allocation policy",
     "v": "3 units & 20% \u00b7 20% donor buffer",
     "s": "Planning policy",
     "t": "31 May 12:00"
    }
   ],
   "rules": [
    [
     "Pass",
     "Line cancelled, or its store pegs don't add up to the ordered units"
    ],
    [
     "Pass",
     "Tonight's forecast or the stores' stock evidence is missing"
    ],
    [
     "Pass",
     "The DC has already allocated the shipment (ASN)"
    ],
    [
     "Fired",
     "No store's forecast moved by 3 units and 20%"
    ],
    [
     "Held",
     "The planned split already covers every store"
    ],
    [
     "Held",
     "A re-split inside this line clears every shortfall"
    ],
    [
     "Held",
     "A shortfall remains after every allowed move"
    ]
   ],
   "why": "Tonight's expected demand (forecast plus 22%, because forecasts have run 22% low lately) for Mon 24 Jun differs from the plan by at most 2.5 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "8",
   "short_new": "8",
   "moved": 0,
   "changed": 4
  }
 ],
 "run": {
  "nights": 12,
  "lines": 480,
  "by_step": {
   "1": 8,
   "4": 85,
   "5": 183,
   "6": 165,
   "7": 39
  }
 },
 "replay": {
  "source": "certified r11 captures, release 32, ladder_r2.json (same inputs as the pipeline)",
  "lines": 480,
  "by_step": {
   "1": 8,
   "4": 85,
   "5": 183,
   "6": 165,
   "7": 39
  },
  "lines_replayed": 438,
  "short_units_planned": 8925.8,
  "short_units_decided": 7047.4,
  "short_units_avoided": 1878.4,
  "short_change_all": "-21.0%",
  "lost_sales_planned_usd": 57825,
  "lost_sales_avoided_usd": 8180,
  "split_lines": 179,
  "split_short_planned": 6075.6,
  "split_short_decided": 4197.2,
  "split_change": "-30.9%",
  "split_verdict": {
   "fewer": 124,
   "same": 52,
   "more": 3
  },
  "donor_moves": 316,
  "donor_below_buffer": 0,
  "forecast": {
   "store_days": 4224,
   "wape": "31%",
   "bias": "-14%",
   "within_30pct": "53%"
  },
  "demand_usd": 660856,
  "ladder": {
   "file": "ladder_r2.json",
   "revision": "r2",
   "release": 32
  },
  "cover": {
   "2024-06-21": 0.2133,
   "2024-06-22": 0.2143,
   "2024-06-23": 0.219,
   "2024-06-24": 0.2353,
   "2024-06-25": 0.2164,
   "2024-06-26": 0.2243,
   "2024-06-27": 0.2068,
   "2024-06-28": 0.2025,
   "2024-06-29": 0.1846,
   "2024-06-30": 0.1704,
   "2024-07-01": 0.1844,
   "2024-07-02": 0.1719
  },
  "released": {
   "lines": 151,
   "units": 1285.9,
   "usd": 5114
  },
  "suggested_step7": {
   "lines": 28,
   "units": 592.5,
   "usd": 3066
  },
  "baselines": {
   "proportional": {
    "short": 8754.4,
    "usd": 56464.2,
    "changed_lines": 427,
    "units_moved": 3919.0,
    "donor_moves": 2025,
    "donor_below_buffer": 297
   },
   "gap_fill": {
    "short": 6246.4,
    "usd": 42926.1,
    "changed_lines": 431,
    "units_moved": 10892.6,
    "donor_moves": 2260,
    "donor_below_buffer": 74
   },
   "accord": {
    "units_moved": 3661
   }
  },
  "per_night": {
   "2024-06-21": {
    "demand_usd": 64304,
    "lost_planned_usd": 8704,
    "lost_decided_usd": 7284,
    "released_usd": 861,
    "suggested_usd": 558
   },
   "2024-06-22": {
    "demand_usd": 73133,
    "lost_planned_usd": 11626,
    "lost_decided_usd": 10107,
    "suggested_usd": 799,
    "released_usd": 720
   },
   "2024-06-23": {
    "demand_usd": 56418,
    "lost_planned_usd": 8197,
    "lost_decided_usd": 6890,
    "released_usd": 903,
    "suggested_usd": 404
   },
   "2024-06-24": {
    "demand_usd": 67502,
    "lost_planned_usd": 9248,
    "lost_decided_usd": 8269,
    "suggested_usd": 593,
    "released_usd": 385
   },
   "2024-06-25": {
    "demand_usd": 50753,
    "lost_planned_usd": 2118,
    "lost_decided_usd": 1883,
    "suggested_usd": 14,
    "released_usd": 222
   },
   "2024-06-26": {
    "demand_usd": 56420,
    "lost_planned_usd": 3582,
    "lost_decided_usd": 3165,
    "released_usd": 385,
    "suggested_usd": 32
   },
   "2024-06-27": {
    "demand_usd": 55329,
    "lost_planned_usd": 1458,
    "lost_decided_usd": 1291,
    "released_usd": 156,
    "suggested_usd": 10
   },
   "2024-06-28": {
    "demand_usd": 51858,
    "lost_planned_usd": 1709,
    "lost_decided_usd": 1467,
    "released_usd": 242
   },
   "2024-06-29": {
    "demand_usd": 70751,
    "lost_planned_usd": 4664,
    "lost_decided_usd": 4129,
    "suggested_usd": 0,
    "released_usd": 535
   },
   "2024-06-30": {
    "demand_usd": 55336,
    "lost_planned_usd": 2509,
    "lost_decided_usd": 1971,
    "released_usd": 469,
    "suggested_usd": 69
   },
   "2024-07-01": {
    "demand_usd": 59052,
    "lost_planned_usd": 4009,
    "lost_decided_usd": 3187,
    "suggested_usd": 587,
    "released_usd": 235
   }
  },
  "price_basis": "simulated full prices (Markdown preview), converted to WB01 units"
 }
};
