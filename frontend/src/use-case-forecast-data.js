// The Forecast Change Response cases shown for one review night (WB05, simulated preview).
// Generated from contextstudio/docs/mappings/wb05/site-cases-2024-06-23.json by scripts/wb05/site_cases.py,
// which recomputes them from the verified serving data. Do not edit by hand.
export const FC = {
 "night": "2024-06-23",
 "delivery": "Mon 24 Jun",
 "release": 30,
 "counts": {
  "escalate": 2,
  "resplit": 14,
  "immaterial": 6,
  "covered": 16,
  "buyer": 2
 },
 "total": 40,
 "cases": [
  {
   "key": "W2-SUP-10-0621/3",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-10-0621/3 \u00b7 SKU 486",
   "fact": "7 units move \u00b7 1 short store",
   "head": "PO W2-SUP-10-0621/3 \u00b7 SKU 486 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 151 would run out tomorrow; 7 units from store 182 fixes it",
   "metrics": [
    {
     "v": "295",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "15",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "7",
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
     "store": "151",
     "position": 21,
     "sold": "28.4",
     "before": "0",
     "forecast": "31",
     "peg": 24,
     "proposed": 31,
     "change": 7,
     "after": "0",
     "short": false
    },
    {
     "store": "182",
     "position": 87,
     "sold": "32.4",
     "before": "54.6",
     "forecast": "32",
     "peg": 35,
     "proposed": 28,
     "change": -7,
     "after": "50.6",
     "short": false
    },
    {
     "store": "118",
     "position": 48,
     "sold": "36.1",
     "before": "11.9",
     "forecast": "32",
     "peg": 31,
     "proposed": 31,
     "change": 0,
     "after": "10.9",
     "short": false
    },
    {
     "store": "145",
     "position": 87,
     "sold": "5.1",
     "before": "81.9",
     "forecast": "17",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "87.9",
     "short": false
    },
    {
     "store": "18",
     "position": 92,
     "sold": "20.7",
     "before": "71.3",
     "forecast": "24",
     "peg": 32,
     "proposed": 32,
     "change": 0,
     "after": "79.3",
     "short": false
    },
    {
     "store": "263",
     "position": 78,
     "sold": "31.6",
     "before": "46.4",
     "forecast": "30",
     "peg": 29,
     "proposed": 29,
     "change": 0,
     "after": "45.4",
     "short": false
    },
    {
     "store": "343",
     "position": 56,
     "sold": "6.4",
     "before": "49.6",
     "forecast": "20",
     "peg": 35,
     "proposed": 35,
     "change": 0,
     "after": "64.6",
     "short": false
    },
    {
     "store": "555",
     "position": 93,
     "sold": "6.3",
     "before": "86.7",
     "forecast": "23",
     "peg": 28,
     "proposed": 28,
     "change": 0,
     "after": "91.7",
     "short": false
    },
    {
     "store": "556",
     "position": 41,
     "sold": "12",
     "before": "29",
     "forecast": "28",
     "peg": 31,
     "proposed": 31,
     "change": 0,
     "after": "32",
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
   "why": "Tonight's forecast says store 151 sells 31 units on Mon 24 Jun, but its stock after today plus its planned 24 units leaves it 7 short. Store 182 needs only 32 and still ends the day with 50.6 after giving 7 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 151 +7, store 182 -7. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "7",
   "short_new": "0",
   "moved": 7,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/12",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/12 \u00b7 SKU 738",
   "fact": "5 units move \u00b7 1 short store",
   "head": "PO W2-SUP-20-0621/12 \u00b7 SKU 738 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 145 would run out tomorrow; 5 units from store 118 fixes it",
   "metrics": [
    {
     "v": "89",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "5",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "5",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "5 units",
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
     "position": 23,
     "sold": "15.1",
     "before": "7.9",
     "forecast": "9",
     "peg": 8,
     "proposed": 3,
     "change": -5,
     "after": "1.9",
     "short": false
    },
    {
     "store": "145",
     "position": 15,
     "sold": "22.1",
     "before": "0",
     "forecast": "10",
     "peg": 5,
     "proposed": 10,
     "change": 5,
     "after": "0",
     "short": false
    },
    {
     "store": "151",
     "position": 20,
     "sold": "15",
     "before": "5",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "6",
     "short": false
    },
    {
     "store": "18",
     "position": 8,
     "sold": "14",
     "before": "0",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "182",
     "position": 0,
     "sold": "17.3",
     "before": "0",
     "forecast": "10",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "235",
     "position": 12,
     "sold": "11",
     "before": "1",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "263",
     "position": 20,
     "sold": "16",
     "before": "4",
     "forecast": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "5",
     "short": false
    },
    {
     "store": "343",
     "position": 7,
     "sold": "12",
     "before": "0",
     "forecast": "8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "555",
     "position": 14,
     "sold": "9.1",
     "before": "4.9",
     "forecast": "8",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "6.9",
     "short": false
    },
    {
     "store": "556",
     "position": 13,
     "sold": "10",
     "before": "3",
     "forecast": "8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "1",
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
   "why": "Tonight's forecast says store 145 sells 10 units on Mon 24 Jun, but its stock after today plus its planned 5 units leaves it 5 short. Store 118 needs only 9 and still ends the day with 1.9 after giving 5 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 118 -5, store 145 +5. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "5",
   "short_new": "0",
   "moved": 5,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/9",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/9 \u00b7 SKU 215",
   "fact": "4 units move \u00b7 1 short store",
   "head": "PO W2-SUP-20-0621/9 \u00b7 SKU 215 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 556 would run out tomorrow; 4 units from store 145 fixes it",
   "metrics": [
    {
     "v": "699",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "16",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "4",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "4 units",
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
     "store": "145",
     "position": 156,
     "sold": "73.7",
     "before": "82.3",
     "forecast": "76",
     "peg": 74,
     "proposed": 70,
     "change": -4,
     "after": "76.3",
     "short": false
    },
    {
     "store": "556",
     "position": 2,
     "sold": "45.3",
     "before": "0",
     "forecast": "60",
     "peg": 56,
     "proposed": 60,
     "change": 4,
     "after": "0",
     "short": false
    },
    {
     "store": "118",
     "position": 132,
     "sold": "88.5",
     "before": "43.5",
     "forecast": "75",
     "peg": 76,
     "proposed": 76,
     "change": 0,
     "after": "44.5",
     "short": false
    },
    {
     "store": "151",
     "position": 19,
     "sold": "44.1",
     "before": "0",
     "forecast": "58",
     "peg": 69,
     "proposed": 69,
     "change": 0,
     "after": "11",
     "short": false
    },
    {
     "store": "18",
     "position": 91,
     "sold": "54.7",
     "before": "36.3",
     "forecast": "65",
     "peg": 75,
     "proposed": 75,
     "change": 0,
     "after": "46.3",
     "short": false
    },
    {
     "store": "182",
     "position": 107,
     "sold": "77.8",
     "before": "29.2",
     "forecast": "70",
     "peg": 70,
     "proposed": 70,
     "change": 0,
     "after": "29.2",
     "short": false
    },
    {
     "store": "235",
     "position": 85,
     "sold": "69.3",
     "before": "15.7",
     "forecast": "71",
     "peg": 67,
     "proposed": 67,
     "change": 0,
     "after": "11.7",
     "short": false
    },
    {
     "store": "263",
     "position": 61,
     "sold": "47.1",
     "before": "13.9",
     "forecast": "60",
     "peg": 76,
     "proposed": 76,
     "change": 0,
     "after": "29.9",
     "short": false
    },
    {
     "store": "343",
     "position": 105,
     "sold": "56.1",
     "before": "48.9",
     "forecast": "60",
     "peg": 74,
     "proposed": 74,
     "change": 0,
     "after": "62.9",
     "short": false
    },
    {
     "store": "555",
     "position": 131,
     "sold": "53.8",
     "before": "77.2",
     "forecast": "58",
     "peg": 62,
     "proposed": 62,
     "change": 0,
     "after": "81.2",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/9",
     "v": "699 units \u00b7 SKU 215 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "699 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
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
   "why": "Tonight's forecast says store 556 sells 60 units on Mon 24 Jun, but its stock after today plus its planned 56 units leaves it 4 short. Store 145 needs only 76 and still ends the day with 76.3 after giving 4 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 145 -4, store 556 +4. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "4",
   "short_new": "0",
   "moved": 4,
   "changed": 2
  },
  {
   "key": "W2-SUP-60-0621/4",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-60-0621/4 \u00b7 SKU 345",
   "fact": "4 units move \u00b7 1 short store",
   "head": "PO W2-SUP-60-0621/4 \u00b7 SKU 345 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 118 would run out tomorrow; 4 units from store 145 fixes it",
   "metrics": [
    {
     "v": "112",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "4",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "4 units",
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
     "peg": 9,
     "proposed": 13,
     "change": 4,
     "after": "0",
     "short": false
    },
    {
     "store": "145",
     "position": 73,
     "sold": "21.4",
     "before": "51.6",
     "forecast": "15",
     "peg": 15,
     "proposed": 11,
     "change": -4,
     "after": "47.6",
     "short": false
    },
    {
     "store": "151",
     "position": 44,
     "sold": "9",
     "before": "35",
     "forecast": "14",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "33",
     "short": false
    },
    {
     "store": "18",
     "position": 72,
     "sold": "5.1",
     "before": "66.9",
     "forecast": "13",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "65.9",
     "short": false
    },
    {
     "store": "182",
     "position": 66,
     "sold": "15",
     "before": "51",
     "forecast": "14",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "47",
     "short": false
    },
    {
     "store": "235",
     "position": 46,
     "sold": "12",
     "before": "34",
     "forecast": "13",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "31",
     "short": false
    },
    {
     "store": "263",
     "position": 45,
     "sold": "16.5",
     "before": "28.5",
     "forecast": "15",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "25.5",
     "short": false
    },
    {
     "store": "343",
     "position": 63,
     "sold": "13.7",
     "before": "49.3",
     "forecast": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "49.3",
     "short": false
    },
    {
     "store": "556",
     "position": 59,
     "sold": "15.2",
     "before": "43.8",
     "forecast": "14",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "40.8",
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
   "why": "Tonight's forecast says store 118 sells 13 units on Mon 24 Jun, but its stock after today plus its planned 9 units leaves it 4 short. Store 145 needs only 15 and still ends the day with 47.6 after giving 4 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 118 +4, store 145 -4. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "4",
   "short_new": "0",
   "moved": 4,
   "changed": 2
  },
  {
   "key": "W2-SUP-50-0621/2",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-50-0621/2 \u00b7 SKU 596",
   "fact": "2 units move \u00b7 1 short store",
   "head": "PO W2-SUP-50-0621/2 \u00b7 SKU 596 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 556 would run out tomorrow; 2 units from store 182 fixes it",
   "metrics": [
    {
     "v": "253",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "11",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "2",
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
     "store": "182",
     "position": 83,
     "sold": "30",
     "before": "53",
     "forecast": "29",
     "peg": 30,
     "proposed": 28,
     "change": -2,
     "after": "52",
     "short": false
    },
    {
     "store": "556",
     "position": 0,
     "sold": "26.4",
     "before": "0",
     "forecast": "25",
     "peg": 23,
     "proposed": 25,
     "change": 2,
     "after": "0",
     "short": false
    },
    {
     "store": "118",
     "position": 77,
     "sold": "16.8",
     "before": "60.2",
     "forecast": "21",
     "peg": 22,
     "proposed": 22,
     "change": 0,
     "after": "61.2",
     "short": false
    },
    {
     "store": "145",
     "position": 51,
     "sold": "30",
     "before": "21",
     "forecast": "47",
     "peg": 40,
     "proposed": 40,
     "change": 0,
     "after": "14",
     "short": false
    },
    {
     "store": "151",
     "position": 53,
     "sold": "32.4",
     "before": "20.6",
     "forecast": "25",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "19.6",
     "short": false
    },
    {
     "store": "18",
     "position": 80,
     "sold": "28.8",
     "before": "51.2",
     "forecast": "23",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "51.2",
     "short": false
    },
    {
     "store": "235",
     "position": 104,
     "sold": "36",
     "before": "68",
     "forecast": "36",
     "peg": 25,
     "proposed": 25,
     "change": 0,
     "after": "57",
     "short": false
    },
    {
     "store": "263",
     "position": 66,
     "sold": "27.6",
     "before": "38.4",
     "forecast": "24",
     "peg": 28,
     "proposed": 28,
     "change": 0,
     "after": "42.4",
     "short": false
    },
    {
     "store": "343",
     "position": 49,
     "sold": "15.6",
     "before": "33.4",
     "forecast": "19",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "31.4",
     "short": false
    },
    {
     "store": "555",
     "position": 82,
     "sold": "22.8",
     "before": "59.2",
     "forecast": "24",
     "peg": 21,
     "proposed": 21,
     "change": 0,
     "after": "56.2",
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
   "why": "Tonight's forecast says store 556 sells 25 units on Mon 24 Jun, but its stock after today plus its planned 23 units leaves it 2 short. Store 182 needs only 29 and still ends the day with 52 after giving 2 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 182 -2, store 556 +2. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "2",
   "short_new": "0",
   "moved": 2,
   "changed": 2
  },
  {
   "key": "W2-SUP-60-0621/3",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-60-0621/3 \u00b7 SKU 296",
   "fact": "2 units move \u00b7 1 short store",
   "head": "PO W2-SUP-60-0621/3 \u00b7 SKU 296 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 182 would run out tomorrow; 2 units from store 18 fixes it",
   "metrics": [
    {
     "v": "85",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "3",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "2",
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
     "store": "18",
     "position": 23,
     "sold": "5.1",
     "before": "17.9",
     "forecast": "9",
     "peg": 12,
     "proposed": 10,
     "change": -2,
     "after": "18.9",
     "short": false
    },
    {
     "store": "182",
     "position": 7,
     "sold": "16.2",
     "before": "0",
     "forecast": "12",
     "peg": 10,
     "proposed": 12,
     "change": 2,
     "after": "0",
     "short": false
    },
    {
     "store": "118",
     "position": 23,
     "sold": "7.8",
     "before": "15.2",
     "forecast": "9",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "15.2",
     "short": false
    },
    {
     "store": "145",
     "position": 24,
     "sold": "19.2",
     "before": "4.8",
     "forecast": "13",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "4.8",
     "short": false
    },
    {
     "store": "151",
     "position": 7,
     "sold": "5.9",
     "before": "1.1",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "1.1",
     "short": false
    },
    {
     "store": "235",
     "position": 13,
     "sold": "9.9",
     "before": "3.1",
     "forecast": "8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "4.1",
     "short": false
    },
    {
     "store": "263",
     "position": 15,
     "sold": "5.1",
     "before": "9.9",
     "forecast": "6",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "11.9",
     "short": false
    },
    {
     "store": "343",
     "position": 18,
     "sold": "8.7",
     "before": "9.3",
     "forecast": "7",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "9.3",
     "short": false
    },
    {
     "store": "555",
     "position": 8,
     "sold": "3.8",
     "before": "4.2",
     "forecast": "5",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "5.2",
     "short": false
    },
    {
     "store": "556",
     "position": 11,
     "sold": "2.5",
     "before": "8.5",
     "forecast": "4",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "9.5",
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
   "why": "Tonight's forecast says store 182 sells 12 units on Mon 24 Jun, but its stock after today plus its planned 10 units leaves it 2 short. Store 18 needs only 9 and still ends the day with 18.9 after giving 2 units, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 18 -2, store 182 +2. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "2",
   "short_new": "0",
   "moved": 2,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/11",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/11 \u00b7 SKU 554",
   "fact": "1 unit move \u00b7 1 short store",
   "head": "PO W2-SUP-20-0621/11 \u00b7 SKU 554 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 182 would run out tomorrow; 1 unit from store 343 fixes it",
   "metrics": [
    {
     "v": "119",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "6",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "1",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "1 unit",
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
     "position": 15,
     "sold": "16.4",
     "before": "0",
     "forecast": "11",
     "peg": 10,
     "proposed": 11,
     "change": 1,
     "after": "0",
     "short": false
    },
    {
     "store": "343",
     "position": 26,
     "sold": "14.5",
     "before": "11.5",
     "forecast": "11",
     "peg": 13,
     "proposed": 12,
     "change": -1,
     "after": "12.5",
     "short": false
    },
    {
     "store": "118",
     "position": 8,
     "sold": "16.3",
     "before": "0",
     "forecast": "9",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "145",
     "position": 13,
     "sold": "11.4",
     "before": "1.6",
     "forecast": "9",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "0.6",
     "short": false
    },
    {
     "store": "151",
     "position": 12,
     "sold": "17.4",
     "before": "0",
     "forecast": "11",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "4",
     "short": false
    },
    {
     "store": "18",
     "position": 20,
     "sold": "18.1",
     "before": "1.9",
     "forecast": "11",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "5.9",
     "short": false
    },
    {
     "store": "235",
     "position": 21,
     "sold": "13.8",
     "before": "7.2",
     "forecast": "10",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "6.2",
     "short": false
    },
    {
     "store": "263",
     "position": 25,
     "sold": "25.2",
     "before": "0",
     "forecast": "11",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "6",
     "short": false
    },
    {
     "store": "555",
     "position": 17,
     "sold": "20.4",
     "before": "0",
     "forecast": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "556",
     "position": 17,
     "sold": "18.8",
     "before": "0",
     "forecast": "11",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "1",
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
   "why": "Tonight's forecast says store 182 sells 11 units on Mon 24 Jun, but its stock after today plus its planned 10 units leaves it 1 short. Store 343 needs only 11 and still ends the day with 12.5 after giving 1 unit, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 182 +1, store 343 -1. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "1",
   "short_new": "0",
   "moved": 1,
   "changed": 2
  },
  {
   "key": "W2-SUP-20-0621/7",
   "q": "resplit",
   "step": 6,
   "name": "W2-SUP-20-0621/7 \u00b7 SKU 136",
   "fact": "1 unit move \u00b7 1 short store",
   "head": "PO W2-SUP-20-0621/7 \u00b7 SKU 136 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Demand Planner",
   "owner": "Demand Planner",
   "title": "Store 145 would run out tomorrow; 1 unit from store 151 fixes it",
   "metrics": [
    {
     "v": "123",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "5",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "1",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "1 unit",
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
     "store": "145",
     "position": 1,
     "sold": "18.3",
     "before": "0",
     "forecast": "10",
     "peg": 9,
     "proposed": 10,
     "change": 1,
     "after": "0",
     "short": false
    },
    {
     "store": "151",
     "position": 23,
     "sold": "9.1",
     "before": "13.9",
     "forecast": "11",
     "peg": 12,
     "proposed": 11,
     "change": -1,
     "after": "13.9",
     "short": false
    },
    {
     "store": "118",
     "position": 0,
     "sold": "22.1",
     "before": "0",
     "forecast": "13",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "2",
     "short": false
    },
    {
     "store": "18",
     "position": 17,
     "sold": "23",
     "before": "0",
     "forecast": "12",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "182",
     "position": 1,
     "sold": "18.4",
     "before": "0",
     "forecast": "11",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "3",
     "short": false
    },
    {
     "store": "235",
     "position": 9,
     "sold": "13.1",
     "before": "0",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "263",
     "position": 0,
     "sold": "21.1",
     "before": "0",
     "forecast": "13",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "5",
     "short": false
    },
    {
     "store": "343",
     "position": 17,
     "sold": "7.4",
     "before": "9.6",
     "forecast": "10",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "12.6",
     "short": false
    },
    {
     "store": "555",
     "position": 28,
     "sold": "16",
     "before": "12",
     "forecast": "10",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "12",
     "short": false
    },
    {
     "store": "556",
     "position": 10,
     "sold": "6.8",
     "before": "3.2",
     "forecast": "9",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "3.2",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-20-0621/7",
     "v": "123 units \u00b7 SKU 136 \u00b7 open",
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
   "why": "Tonight's forecast says store 145 sells 10 units on Mon 24 Jun, but its stock after today plus its planned 9 units leaves it 1 short. Store 151 needs only 11 and still ends the day with 13.9 after giving 1 unit, above its 20% buffer. Same supplier quantity, no extra order.",
   "rec": "Released at 23:00 within your policy: store 145 +1, store 151 -1. The DC picks the new split; the Demand Planner sees it in the morning review.",
   "btn": [
    "Keep it",
    "Revert to the planned split",
    "Tighten the policy"
   ],
   "short_now": "1",
   "short_new": "0",
   "moved": 1,
   "changed": 2
  },
  {
   "key": "W2-SUP-10-0621/1",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-10-0621/1 \u00b7 SKU 6",
   "fact": "12 units still short",
   "head": "PO W2-SUP-10-0621/1 \u00b7 SKU 6 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "12 units short at 5 stores; no store has spare to give",
   "metrics": [
    {
     "v": "163",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "13",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "12",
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
     "store": "235",
     "position": 0,
     "sold": "25.3",
     "before": "0",
     "forecast": "19",
     "peg": 15,
     "proposed": 16,
     "change": 1,
     "after": "-3",
     "short": true
    },
    {
     "store": "555",
     "position": 25,
     "sold": "17",
     "before": "8",
     "forecast": "16",
     "peg": 13,
     "proposed": 12,
     "change": -1,
     "after": "4",
     "short": false
    },
    {
     "store": "118",
     "position": 22,
     "sold": "32.1",
     "before": "0",
     "forecast": "23",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "-3",
     "short": true
    },
    {
     "store": "145",
     "position": 0,
     "sold": "19.2",
     "before": "0",
     "forecast": "17",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "151",
     "position": 6,
     "sold": "8.2",
     "before": "0",
     "forecast": "17",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "-3",
     "short": true
    },
    {
     "store": "182",
     "position": 16,
     "sold": "21.5",
     "before": "0",
     "forecast": "17",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "-2",
     "short": true
    },
    {
     "store": "18",
     "position": 6,
     "sold": "20.2",
     "before": "0",
     "forecast": "18",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "263",
     "position": 15,
     "sold": "9.5",
     "before": "5.5",
     "forecast": "22",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "1.5",
     "short": false
    },
    {
     "store": "343",
     "position": 0,
     "sold": "21.8",
     "before": "0",
     "forecast": "19",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "1",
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
   "why": "Tomorrow's forecast at this line's stores is 13 units more than their stock plus the planned delivery. The only allowed move shifts 1 unit, which barely changes that, because every other store needs its own units tomorrow. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 12 more units for stores 235, 118, 145, 151, 182 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "13",
   "short_new": "12",
   "moved": 1,
   "changed": 6
  },
  {
   "key": "W2-SUP-10-0621/2",
   "q": "escalate",
   "step": 7,
   "name": "W2-SUP-10-0621/2 \u00b7 SKU 122",
   "fact": "118 units still short",
   "head": "PO W2-SUP-10-0621/2 \u00b7 SKU 122 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner Replenishment Lead",
   "owner": "Replenishment Lead",
   "title": "118 units short at 10 stores; no store has spare to give",
   "metrics": [
    {
     "v": "538",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "20",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "118",
     "l": "Short with current split",
     "w": true
    },
    {
     "v": "118",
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
     "peg": 51,
     "proposed": 51,
     "change": 0,
     "after": "-14",
     "short": true
    },
    {
     "store": "145",
     "position": 0,
     "sold": "82.3",
     "before": "0",
     "forecast": "67",
     "peg": 47,
     "proposed": 47,
     "change": 0,
     "after": "-20",
     "short": true
    },
    {
     "store": "151",
     "position": 70,
     "sold": "70.9",
     "before": "0",
     "forecast": "63",
     "peg": 49,
     "proposed": 49,
     "change": 0,
     "after": "-14",
     "short": true
    },
    {
     "store": "18",
     "position": 45,
     "sold": "102",
     "before": "0",
     "forecast": "66",
     "peg": 51,
     "proposed": 51,
     "change": 0,
     "after": "-15",
     "short": true
    },
    {
     "store": "182",
     "position": 85,
     "sold": "130.7",
     "before": "0",
     "forecast": "67",
     "peg": 58,
     "proposed": 58,
     "change": 0,
     "after": "-9",
     "short": true
    },
    {
     "store": "235",
     "position": 0,
     "sold": "105.9",
     "before": "0",
     "forecast": "64",
     "peg": 56,
     "proposed": 56,
     "change": 0,
     "after": "-8",
     "short": true
    },
    {
     "store": "263",
     "position": 0,
     "sold": "100.7",
     "before": "0",
     "forecast": "70",
     "peg": 63,
     "proposed": 63,
     "change": 0,
     "after": "-7",
     "short": true
    },
    {
     "store": "343",
     "position": 32,
     "sold": "90.4",
     "before": "0",
     "forecast": "65",
     "peg": 59,
     "proposed": 59,
     "change": 0,
     "after": "-6",
     "short": true
    },
    {
     "store": "555",
     "position": 42,
     "sold": "95.1",
     "before": "0",
     "forecast": "65",
     "peg": 49,
     "proposed": 49,
     "change": 0,
     "after": "-16",
     "short": true
    },
    {
     "store": "556",
     "position": 58,
     "sold": "67.1",
     "before": "0",
     "forecast": "64",
     "peg": 55,
     "proposed": 55,
     "change": 0,
     "after": "-9",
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
   "why": "Tomorrow's forecast at this line's stores is 118 units more than their stock plus the planned delivery. No store has stock above its own needs and buffer to give. Only extra supply closes the gap, so it goes to the Replenishment Lead.",
   "rec": "Find 118 more units for stores 118, 145, 151, 18, 182, 235, 263, 343, 555, 556 (expedite, transfer or a top-up order), or accept the stock-out risk.",
   "btn": [
    "Raise extra supply",
    "Accept the risk",
    "Send back with a note"
   ],
   "short_now": "118",
   "short_new": "118",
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
     "peg": 29,
     "proposed": 29,
     "change": 0,
     "after": "87.2",
     "short": false
    },
    {
     "store": "343",
     "position": 145,
     "sold": "40.5",
     "before": "104.5",
     "forecast": "35",
     "peg": 30,
     "proposed": 30,
     "change": 0,
     "after": "99.5",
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
     "v": "8",
     "l": "Biggest forecast change, units"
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
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "139.9",
     "short": false
    },
    {
     "store": "145",
     "position": 107,
     "sold": "7.9",
     "before": "99.1",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "99.1",
     "short": false
    },
    {
     "store": "18",
     "position": 158,
     "sold": "19.5",
     "before": "138.5",
     "forecast": "13",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "142.5",
     "short": false
    },
    {
     "store": "182",
     "position": 112,
     "sold": "6.4",
     "before": "105.6",
     "forecast": "11",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "111.6",
     "short": false
    },
    {
     "store": "235",
     "position": 71,
     "sold": "12",
     "before": "59",
     "forecast": "9",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "58",
     "short": false
    },
    {
     "store": "263",
     "position": 131,
     "sold": "31.9",
     "before": "99.1",
     "forecast": "15",
     "peg": 23,
     "proposed": 23,
     "change": 0,
     "after": "107.1",
     "short": false
    },
    {
     "store": "343",
     "position": 175,
     "sold": "21",
     "before": "154",
     "forecast": "13",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "160",
     "short": false
    },
    {
     "store": "555",
     "position": 158,
     "sold": "33",
     "before": "125",
     "forecast": "12",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "128",
     "short": false
    },
    {
     "store": "556",
     "position": 132,
     "sold": "28.9",
     "before": "103.1",
     "forecast": "13",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "107.1",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
     "v": "4",
     "l": "Biggest forecast change, units"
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
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "5.6",
     "short": false
    },
    {
     "store": "145",
     "position": 39,
     "sold": "13.4",
     "before": "25.6",
     "forecast": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "21.6",
     "short": false
    },
    {
     "store": "151",
     "position": 16,
     "sold": "11",
     "before": "5",
     "forecast": "10",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "3",
     "short": false
    },
    {
     "store": "18",
     "position": 26,
     "sold": "11.1",
     "before": "14.9",
     "forecast": "9",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "12.9",
     "short": false
    },
    {
     "store": "182",
     "position": 24,
     "sold": "15.6",
     "before": "8.4",
     "forecast": "12",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "8.4",
     "short": false
    },
    {
     "store": "235",
     "position": 29,
     "sold": "9.6",
     "before": "19.4",
     "forecast": "11",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "18.4",
     "short": false
    },
    {
     "store": "263",
     "position": 41,
     "sold": "15.8",
     "before": "25.2",
     "forecast": "14",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "23.2",
     "short": false
    },
    {
     "store": "343",
     "position": 26,
     "sold": "7.2",
     "before": "18.8",
     "forecast": "9",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "15.8",
     "short": false
    },
    {
     "store": "555",
     "position": 27,
     "sold": "9.9",
     "before": "17.1",
     "forecast": "9",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "15.1",
     "short": false
    },
    {
     "store": "556",
     "position": 21,
     "sold": "8.4",
     "before": "12.6",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "12.6",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
   "key": "W2-SUP-20-0621/14",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/14 \u00b7 SKU 843",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-20-0621/14 \u00b7 SKU 843 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "97",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4",
     "l": "Biggest forecast change, units"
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
     "position": 24,
     "sold": "15",
     "before": "9",
     "forecast": "11",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "9",
     "short": false
    },
    {
     "store": "145",
     "position": 20,
     "sold": "14",
     "before": "6",
     "forecast": "8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "4",
     "short": false
    },
    {
     "store": "151",
     "position": 10,
     "sold": "10.1",
     "before": "0",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "18",
     "position": 11,
     "sold": "9",
     "before": "2",
     "forecast": "9",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "4",
     "short": false
    },
    {
     "store": "182",
     "position": 15,
     "sold": "4.3",
     "before": "10.7",
     "forecast": "8",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "11.7",
     "short": false
    },
    {
     "store": "235",
     "position": 23,
     "sold": "11",
     "before": "12",
     "forecast": "9",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "12",
     "short": false
    },
    {
     "store": "263",
     "position": 69,
     "sold": "13.4",
     "before": "55.6",
     "forecast": "11",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "59.6",
     "short": false
    },
    {
     "store": "343",
     "position": 3,
     "sold": "5.1",
     "before": "0",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "555",
     "position": 26,
     "sold": "6.1",
     "before": "19.9",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "19.9",
     "short": false
    },
    {
     "store": "556",
     "position": 15,
     "sold": "6.1",
     "before": "8.9",
     "forecast": "7",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "9.9",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
   "key": "W2-SUP-20-0621/4",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-20-0621/4 \u00b7 SKU 74",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-20-0621/4 \u00b7 SKU 74 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "105",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "4",
     "l": "Biggest forecast change, units"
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
     "position": 50,
     "sold": "8.4",
     "before": "41.6",
     "forecast": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "37.6",
     "short": false
    },
    {
     "store": "145",
     "position": 28,
     "sold": "15.6",
     "before": "12.4",
     "forecast": "13",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "9.4",
     "short": false
    },
    {
     "store": "151",
     "position": 15,
     "sold": "4.4",
     "before": "10.6",
     "forecast": "11",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "8.6",
     "short": false
    },
    {
     "store": "18",
     "position": 22,
     "sold": "10.8",
     "before": "11.2",
     "forecast": "13",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "8.2",
     "short": false
    },
    {
     "store": "182",
     "position": 29,
     "sold": "13.2",
     "before": "15.8",
     "forecast": "11",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "13.8",
     "short": false
    },
    {
     "store": "235",
     "position": 28,
     "sold": "22.8",
     "before": "5.2",
     "forecast": "15",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "6.2",
     "short": false
    },
    {
     "store": "263",
     "position": 0,
     "sold": "8.4",
     "before": "0",
     "forecast": "12",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "343",
     "position": 33,
     "sold": "12",
     "before": "21",
     "forecast": "13",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "20",
     "short": false
    },
    {
     "store": "555",
     "position": 48,
     "sold": "15.6",
     "before": "32.4",
     "forecast": "12",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "31.4",
     "short": false
    },
    {
     "store": "556",
     "position": 37,
     "sold": "12",
     "before": "25",
     "forecast": "12",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "22",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
     "v": "5",
     "l": "Biggest forecast change, units"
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
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "39.6",
     "short": false
    },
    {
     "store": "145",
     "position": 96,
     "sold": "17.1",
     "before": "78.9",
     "forecast": "17",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "73.9",
     "short": false
    },
    {
     "store": "151",
     "position": 68,
     "sold": "21.4",
     "before": "46.6",
     "forecast": "18",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "47.6",
     "short": false
    },
    {
     "store": "18",
     "position": 45,
     "sold": "24.4",
     "before": "20.6",
     "forecast": "21",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "18.6",
     "short": false
    },
    {
     "store": "182",
     "position": 82,
     "sold": "26.4",
     "before": "55.6",
     "forecast": "21",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "53.6",
     "short": false
    },
    {
     "store": "235",
     "position": 101,
     "sold": "14.3",
     "before": "86.7",
     "forecast": "17",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "82.7",
     "short": false
    },
    {
     "store": "263",
     "position": 127,
     "sold": "26.3",
     "before": "100.7",
     "forecast": "20",
     "peg": 19,
     "proposed": 19,
     "change": 0,
     "after": "99.7",
     "short": false
    },
    {
     "store": "343",
     "position": 95,
     "sold": "9.3",
     "before": "85.7",
     "forecast": "14",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "84.7",
     "short": false
    },
    {
     "store": "555",
     "position": 133,
     "sold": "11.3",
     "before": "121.7",
     "forecast": "16",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "120.7",
     "short": false
    },
    {
     "store": "556",
     "position": 90,
     "sold": "15.6",
     "before": "74.4",
     "forecast": "16",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "72.4",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
   "key": "W2-SUP-30-0621/1",
   "q": "covered",
   "step": 5,
   "name": "W2-SUP-30-0621/1 \u00b7 SKU 536",
   "fact": "10 stores covered",
   "head": "PO W2-SUP-30-0621/1 \u00b7 SKU 536 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "The forecast moved, but every store is still covered",
   "metrics": [
    {
     "v": "174",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "15",
     "l": "Biggest forecast change, units"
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
     "position": 0,
     "sold": "40.3",
     "before": "0",
     "forecast": "10",
     "peg": 16,
     "proposed": 16,
     "change": 0,
     "after": "6",
     "short": false
    },
    {
     "store": "145",
     "position": 0,
     "sold": "40.9",
     "before": "0",
     "forecast": "13",
     "peg": 20,
     "proposed": 20,
     "change": 0,
     "after": "7",
     "short": false
    },
    {
     "store": "151",
     "position": 11,
     "sold": "34.3",
     "before": "0",
     "forecast": "11",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "4",
     "short": false
    },
    {
     "store": "18",
     "position": 27,
     "sold": "46.3",
     "before": "0",
     "forecast": "9",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "2",
     "short": false
    },
    {
     "store": "182",
     "position": 16,
     "sold": "22.3",
     "before": "0",
     "forecast": "7",
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "7",
     "short": false
    },
    {
     "store": "235",
     "position": 21,
     "sold": "56.3",
     "before": "0",
     "forecast": "19",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "5",
     "short": false
    },
    {
     "store": "263",
     "position": 36,
     "sold": "47.4",
     "before": "0",
     "forecast": "14",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "1",
     "short": false
    },
    {
     "store": "343",
     "position": 0,
     "sold": "56.6",
     "before": "0",
     "forecast": "9",
     "peg": 24,
     "proposed": 24,
     "change": 0,
     "after": "15",
     "short": false
    },
    {
     "store": "555",
     "position": 22,
     "sold": "44",
     "before": "0",
     "forecast": "9",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "8",
     "short": false
    },
    {
     "store": "556",
     "position": 0,
     "sold": "32.6",
     "before": "0",
     "forecast": "9",
     "peg": 18,
     "proposed": 18,
     "change": 0,
     "after": "9",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
     "v": "7",
     "l": "Biggest forecast change, units"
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
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "3.6",
     "short": false
    },
    {
     "store": "145",
     "position": 25,
     "sold": "9.9",
     "before": "15.1",
     "forecast": "9",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "10.1",
     "short": false
    },
    {
     "store": "151",
     "position": 46,
     "sold": "14.6",
     "before": "31.4",
     "forecast": "12",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "29.4",
     "short": false
    },
    {
     "store": "18",
     "position": 37,
     "sold": "4.8",
     "before": "32.2",
     "forecast": "10",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "26.2",
     "short": false
    },
    {
     "store": "182",
     "position": 33,
     "sold": "20.7",
     "before": "12.3",
     "forecast": "12",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "6.3",
     "short": false
    },
    {
     "store": "235",
     "position": 28,
     "sold": "7.2",
     "before": "20.8",
     "forecast": "9",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "15.8",
     "short": false
    },
    {
     "store": "263",
     "position": 56,
     "sold": "12.1",
     "before": "43.9",
     "forecast": "12",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "43.9",
     "short": false
    },
    {
     "store": "343",
     "position": 55,
     "sold": "1.2",
     "before": "53.8",
     "forecast": "7",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "50.8",
     "short": false
    },
    {
     "store": "555",
     "position": 49,
     "sold": "8.4",
     "before": "40.6",
     "forecast": "8",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "37.6",
     "short": false
    },
    {
     "store": "556",
     "position": 48,
     "sold": "12",
     "before": "36",
     "forecast": "9",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "32",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
     "v": "4",
     "l": "Biggest forecast change, units"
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
     "peg": 14,
     "proposed": 14,
     "change": 0,
     "after": "53.7",
     "short": false
    },
    {
     "store": "145",
     "position": 41,
     "sold": "20",
     "before": "21",
     "forecast": "11",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "17",
     "short": false
    },
    {
     "store": "151",
     "position": 58,
     "sold": "16",
     "before": "42",
     "forecast": "13",
     "peg": 13,
     "proposed": 13,
     "change": 0,
     "after": "42",
     "short": false
    },
    {
     "store": "18",
     "position": 60,
     "sold": "10",
     "before": "50",
     "forecast": "12",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "47",
     "short": false
    },
    {
     "store": "182",
     "position": 33,
     "sold": "16.6",
     "before": "16.4",
     "forecast": "15",
     "peg": 15,
     "proposed": 15,
     "change": 0,
     "after": "16.4",
     "short": false
    },
    {
     "store": "235",
     "position": 52,
     "sold": "14.3",
     "before": "37.7",
     "forecast": "14",
     "peg": 12,
     "proposed": 12,
     "change": 0,
     "after": "35.7",
     "short": false
    },
    {
     "store": "263",
     "position": 47,
     "sold": "24",
     "before": "23",
     "forecast": "18",
     "peg": 17,
     "proposed": 17,
     "change": 0,
     "after": "22",
     "short": false
    },
    {
     "store": "343",
     "position": 26,
     "sold": "4",
     "before": "22",
     "forecast": "12",
     "peg": 11,
     "proposed": 11,
     "change": 0,
     "after": "21",
     "short": false
    },
    {
     "store": "555",
     "position": 66,
     "sold": "8.6",
     "before": "57.4",
     "forecast": "12",
     "peg": 9,
     "proposed": 9,
     "change": 0,
     "after": "54.4",
     "short": false
    },
    {
     "store": "556",
     "position": 24,
     "sold": "6",
     "before": "18",
     "forecast": "9",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "17",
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
   "why": "At least one store's forecast for Mon 24 Jun moved materially, but each store's stock after today's sales plus its pegged units still covers the delivery day, so nothing needs to move.",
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
   "key": "W2-SUP-10-0621/4",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-10-0621/4 \u00b7 SKU 841",
   "fact": "max change 2 units",
   "head": "PO W2-SUP-10-0621/4 \u00b7 SKU 841 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "48",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2",
     "l": "Biggest forecast change, units"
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
     "position": 29,
     "sold": "1.7",
     "before": "27.3",
     "forecast": "5",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "25.3",
     "short": false
    },
    {
     "store": "145",
     "position": 29,
     "sold": "3",
     "before": "26",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "25",
     "short": false
    },
    {
     "store": "151",
     "position": 29,
     "sold": "4.5",
     "before": "24.5",
     "forecast": "6",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "23.5",
     "short": false
    },
    {
     "store": "18",
     "position": 44,
     "sold": "1.7",
     "before": "42.3",
     "forecast": "7",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "40.3",
     "short": false
    },
    {
     "store": "182",
     "position": 49,
     "sold": "10.5",
     "before": "38.5",
     "forecast": "7",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "36.5",
     "short": false
    },
    {
     "store": "235",
     "position": 39,
     "sold": "4.7",
     "before": "34.3",
     "forecast": "7",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "32.3",
     "short": false
    },
    {
     "store": "263",
     "position": 25,
     "sold": "6",
     "before": "19",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "18",
     "short": false
    },
    {
     "store": "343",
     "position": 27,
     "sold": "9",
     "before": "18",
     "forecast": "7",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "16",
     "short": false
    },
    {
     "store": "555",
     "position": 40,
     "sold": "6.2",
     "before": "33.8",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "32.8",
     "short": false
    },
    {
     "store": "556",
     "position": 34,
     "sold": "6.2",
     "before": "27.8",
     "forecast": "6",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "25.8",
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 2 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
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
   "fact": "max change 1 units",
   "head": "PO W2-SUP-10-0621/5 \u00b7 SKU 847 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "51",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "1",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "1",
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
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "118",
     "position": 11,
     "sold": "4.3",
     "before": "6.7",
     "forecast": "5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "6.7",
     "short": false
    },
    {
     "store": "18",
     "position": 3,
     "sold": "2.4",
     "before": "0.6",
     "forecast": "6",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "1.6",
     "short": false
    },
    {
     "store": "182",
     "position": 8,
     "sold": "3.5",
     "before": "4.5",
     "forecast": "5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "4.5",
     "short": false
    },
    {
     "store": "235",
     "position": 13,
     "sold": "3.6",
     "before": "9.4",
     "forecast": "4",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "9.4",
     "short": false
    },
    {
     "store": "263",
     "position": 13,
     "sold": "9.2",
     "before": "3.8",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "2.8",
     "short": false
    },
    {
     "store": "343",
     "position": 14,
     "sold": "9",
     "before": "5",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "5",
     "short": false
    },
    {
     "store": "555",
     "position": 8,
     "sold": "2.4",
     "before": "5.6",
     "forecast": "5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "5.6",
     "short": false
    },
    {
     "store": "556",
     "position": 6,
     "sold": "4.8",
     "before": "1.2",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "0.2",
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 1 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "1",
   "short_new": "1",
   "moved": 0,
   "changed": 1
  },
  {
   "key": "W2-SUP-20-0621/2",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-20-0621/2 \u00b7 SKU 26",
   "fact": "max change 2 units",
   "head": "PO W2-SUP-20-0621/2 \u00b7 SKU 26 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "78",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2",
     "l": "Biggest forecast change, units"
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
     "position": 14,
     "sold": "6.6",
     "before": "7.4",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "7.4",
     "short": false
    },
    {
     "store": "145",
     "position": 22,
     "sold": "15.3",
     "before": "6.7",
     "forecast": "10",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "4.7",
     "short": false
    },
    {
     "store": "151",
     "position": 15,
     "sold": "5.6",
     "before": "9.4",
     "forecast": "8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "8.4",
     "short": false
    },
    {
     "store": "18",
     "position": 28,
     "sold": "11",
     "before": "17",
     "forecast": "9",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "16",
     "short": false
    },
    {
     "store": "182",
     "position": 13,
     "sold": "9.9",
     "before": "3.1",
     "forecast": "9",
     "peg": 10,
     "proposed": 10,
     "change": 0,
     "after": "4.1",
     "short": false
    },
    {
     "store": "235",
     "position": 25,
     "sold": "9",
     "before": "16",
     "forecast": "8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "15",
     "short": false
    },
    {
     "store": "263",
     "position": 21,
     "sold": "5",
     "before": "16",
     "forecast": "8",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "16",
     "short": false
    },
    {
     "store": "343",
     "position": 15,
     "sold": "10.4",
     "before": "4.6",
     "forecast": "9",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "2.6",
     "short": false
    },
    {
     "store": "555",
     "position": 23,
     "sold": "11.2",
     "before": "11.8",
     "forecast": "8",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "10.8",
     "short": false
    },
    {
     "store": "556",
     "position": 25,
     "sold": "9.1",
     "before": "15.9",
     "forecast": "9",
     "peg": 8,
     "proposed": 8,
     "change": 0,
     "after": "14.9",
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 2 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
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
   "key": "W2-SUP-60-0621/2",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-60-0621/2 \u00b7 SKU 291",
   "fact": "max change 2 units",
   "head": "PO W2-SUP-60-0621/2 \u00b7 SKU 291 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "40",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "2",
     "l": "Biggest forecast change, units"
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
     "sold": "6",
     "before": "11",
     "forecast": "6",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "9",
     "short": false
    },
    {
     "store": "145",
     "position": 24,
     "sold": "6.6",
     "before": "17.4",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "16.4",
     "short": false
    },
    {
     "store": "151",
     "position": 11,
     "sold": "1.8",
     "before": "9.2",
     "forecast": "4",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "8.2",
     "short": false
    },
    {
     "store": "18",
     "position": 19,
     "sold": "5",
     "before": "14",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "13",
     "short": false
    },
    {
     "store": "182",
     "position": 24,
     "sold": "9.7",
     "before": "14.3",
     "forecast": "8",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "12.3",
     "short": false
    },
    {
     "store": "235",
     "position": 24,
     "sold": "3",
     "before": "21",
     "forecast": "6",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "19",
     "short": false
    },
    {
     "store": "263",
     "position": 16,
     "sold": "3.7",
     "before": "12.3",
     "forecast": "4",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "11.3",
     "short": false
    },
    {
     "store": "343",
     "position": 20,
     "sold": "5.5",
     "before": "14.5",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "13.5",
     "short": false
    },
    {
     "store": "555",
     "position": 11,
     "sold": "3.6",
     "before": "7.4",
     "forecast": "4",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "6.4",
     "short": false
    },
    {
     "store": "556",
     "position": 10,
     "sold": "3.2",
     "before": "6.8",
     "forecast": "4",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "5.8",
     "short": false
    }
   ],
   "flagged": [],
   "ev": [
    {
     "f": "PO line W2-SUP-60-0621/2",
     "v": "40 units \u00b7 SKU 291 \u00b7 open",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
    },
    {
     "f": "Store pegs",
     "v": "40 units across 10 stores",
     "s": "Supplier ERP (WB02)",
     "t": "21 Jun 10:15"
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 2 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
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
   "key": "W2-SUP-60-0621/6",
   "q": "immaterial",
   "step": 4,
   "name": "W2-SUP-60-0621/6 \u00b7 SKU 424",
   "fact": "max change 1 units",
   "head": "PO W2-SUP-60-0621/6 \u00b7 SKU 424 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "45",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "1",
     "l": "Biggest forecast change, units"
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
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "14.6",
     "short": false
    },
    {
     "store": "145",
     "position": 16,
     "sold": "3.2",
     "before": "12.8",
     "forecast": "4",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "12.8",
     "short": false
    },
    {
     "store": "151",
     "position": 23,
     "sold": "4.8",
     "before": "18.2",
     "forecast": "5",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "18.2",
     "short": false
    },
    {
     "store": "18",
     "position": 23,
     "sold": "8.9",
     "before": "14.1",
     "forecast": "6",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "13.1",
     "short": false
    },
    {
     "store": "182",
     "position": 17,
     "sold": "1.6",
     "before": "15.4",
     "forecast": "4",
     "peg": 3,
     "proposed": 3,
     "change": 0,
     "after": "14.4",
     "short": false
    },
    {
     "store": "235",
     "position": 27,
     "sold": "4.8",
     "before": "22.2",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "21.2",
     "short": false
    },
    {
     "store": "263",
     "position": 26,
     "sold": "6.4",
     "before": "19.6",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "19.6",
     "short": false
    },
    {
     "store": "343",
     "position": 15,
     "sold": "6.5",
     "before": "8.5",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "8.5",
     "short": false
    },
    {
     "store": "555",
     "position": 37,
     "sold": "4",
     "before": "33",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "32",
     "short": false
    },
    {
     "store": "556",
     "position": 19,
     "sold": "5.4",
     "before": "13.6",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "12.6",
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 1 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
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
   "fact": "max change 1 units",
   "head": "PO W2-SUP-60-0621/7 \u00b7 SKU 634 \u00b7 delivery Mon 24 Jun 06:00 \u00b7 owner none (keep)",
   "owner": "Demand Planner",
   "title": "Forecast changes are too small to act on",
   "metrics": [
    {
     "v": "55",
     "l": "Units on the line (fixed)"
    },
    {
     "v": "1",
     "l": "Biggest forecast change, units"
    },
    {
     "v": "3",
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
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "555",
     "position": 0,
     "sold": "9.7",
     "before": "0",
     "forecast": "6",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "556",
     "position": 4,
     "sold": "6.4",
     "before": "0",
     "forecast": "5",
     "peg": 4,
     "proposed": 4,
     "change": 0,
     "after": "-1",
     "short": true
    },
    {
     "store": "118",
     "position": 17,
     "sold": "10.3",
     "before": "6.7",
     "forecast": "6",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "5.7",
     "short": false
    },
    {
     "store": "151",
     "position": 4,
     "sold": "4.7",
     "before": "0",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "0",
     "short": false
    },
    {
     "store": "18",
     "position": 20,
     "sold": "7.2",
     "before": "12.8",
     "forecast": "6",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "12.8",
     "short": false
    },
    {
     "store": "182",
     "position": 19,
     "sold": "11.4",
     "before": "7.6",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "6.6",
     "short": false
    },
    {
     "store": "235",
     "position": 16,
     "sold": "10.8",
     "before": "5.2",
     "forecast": "7",
     "peg": 7,
     "proposed": 7,
     "change": 0,
     "after": "5.2",
     "short": false
    },
    {
     "store": "263",
     "position": 24,
     "sold": "6.6",
     "before": "17.4",
     "forecast": "7",
     "peg": 6,
     "proposed": 6,
     "change": 0,
     "after": "16.4",
     "short": false
    },
    {
     "store": "343",
     "position": 19,
     "sold": "6.6",
     "before": "12.4",
     "forecast": "6",
     "peg": 5,
     "proposed": 5,
     "change": 0,
     "after": "11.4",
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
   "why": "Tonight's forecast for Mon 24 Jun moved by at most 1 units at any store, under the 3-unit and 20% threshold, so the split stays as planned.",
   "rec": "Keep the planned split.",
   "btn": [
    "Keep split",
    "Re-split anyway",
    "Send back with a note"
   ],
   "short_now": "3",
   "short_new": "3",
   "moved": 0,
   "changed": 3
  }
 ],
 "run": {
  "nights": 12,
  "lines": 480,
  "by_step": {
   "1": 8,
   "4": 108,
   "5": 250,
   "6": 104,
   "7": 10
  }
 },
 "replay": {
  "source": "certified r11 captures, release 30 (same inputs as the pipeline)",
  "lines": 480,
  "by_step": {
   "1": 8,
   "4": 108,
   "5": 250,
   "6": 104,
   "7": 10
  },
  "lines_replayed": 438,
  "short_units_planned": 8925.8,
  "short_units_decided": 7902.5,
  "short_units_avoided": 1023.3,
  "short_change_all": "-11.5%",
  "lost_sales_planned_usd": 57825,
  "lost_sales_avoided_usd": 4036,
  "split_lines": 103,
  "split_short_planned": 5173.1,
  "split_short_decided": 4149.8,
  "split_change": "-19.8%",
  "split_verdict": {
   "same": 32,
   "fewer": 70,
   "more": 1
  },
  "donor_moves": 149,
  "donor_below_buffer": 0,
  "forecast": {
   "store_days": 4224,
   "wape": "31%",
   "bias": "-14%",
   "within_30pct": "53%"
  },
  "price_basis": "simulated full prices (Markdown preview), converted to WB01 units"
 }
};
