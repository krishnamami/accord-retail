// The Markdown & Clearance Review cases shown for the night of 28 June (release 25 run, simulated preview).
// Generated from contextstudio/docs/mappings/wb03/site-cases-2024-06-28.json by scripts/wb03/site_cases.py,
// which recomputes them from the verified serving data. Do not edit by hand.
export const MD_CASES = [
 {
  "key": "2024-06-28/235/635",
  "name": "Store 235 · SKU 635",
  "head": "Store 235 · SKU 635 · $4.71 a unit, cost $2.12 · margin floor 30%",
  "fact": "354 units · 5 days left · 10% off",
  "title": "10% off beats keeping the price in all three demand scenarios",
  "metrics": [
   {
    "v": "354",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "3 Jul",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Wins in all 3 scenarios",
    "w": false
   },
   {
    "v": "28 units",
    "l": "Less written off (central)",
    "w": false
   }
  ],
  "path": [
   "354 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "10% off in all 3 scenarios",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-235-635-010",
    "v": "354 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$4.71 / $2.12",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "63 vs reorder point 50 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$4.71",
    "st": "allowed",
    "m": "55.0%",
    "r": "$855.24",
    "lo": 228,
    "ce": 172,
    "hi": 104,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$4.24",
    "st": "allowed",
    "m": "50.0%",
    "r": "$888.01",
    "lo": 208,
    "ce": 144,
    "hi": 65,
    "win": [
     "H"
    ]
   },
   {
    "d": "20% off",
    "p": "$3.77",
    "st": "allowed",
    "m": "43.7%",
    "r": "$816.28",
    "lo": 203,
    "ce": 137,
    "hi": 55,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.30",
    "st": "allowed",
    "m": "35.7%",
    "r": "$931.31",
    "lo": 158,
    "ce": 72,
    "hi": 0,
    "win": [
     "L",
     "C"
    ]
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 354 units, earliest best before 3 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 63 above reorder point 50"
   ],
   [
    "Pass",
    "Keep price doesn’t win in every scenario"
   ],
   [
    "Pass",
    "10% off is approved and stays above the 30% floor (50.0%)"
   ],
   [
    "Fired",
    "Winners differ (low demand: 30% off, central demand: 30% off, high demand: 10% off); 10% off beats keeping the price in all three"
   ]
  ],
  "why": "354 units, the earliest best before 3 Jul. At full price about 172 would be written off at central demand; at 10% off, 144. 10% off beats keeping the price in every demand scenario and keeps a 50.0% margin, above the 30% floor. Stock & Replenishment’s 27 Jun close shows 63 against a reorder point of 50, so the store doesn’t need these units held back.",
  "rec": "Approve 10% off on store 235, SKU 635.",
  "btn": [
   "Approve markdown",
   "Keep price",
   "Change depth"
  ],
  "q": "recommend",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/18/136",
  "name": "Store 18 · SKU 136",
  "head": "Store 18 · SKU 136 · $8.60 a unit, cost $4.13 · margin floor 25%",
  "fact": "94 units · 5 days left · 10% off",
  "title": "10% off wins at low, central and high demand",
  "metrics": [
   {
    "v": "94",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Wins in all 3 scenarios",
    "w": false
   },
   {
    "v": "3 units",
    "l": "Less written off (central)",
    "w": false
   }
  ],
  "path": [
   "94 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "10% off in all 3 scenarios",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-18-136-009",
    "v": "93 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-18-136-010",
    "v": "1 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$8.60 / $4.13",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "26 vs reorder point 23 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$8.60",
    "st": "allowed",
    "m": "52.0%",
    "r": "$193.90",
    "lo": 78,
    "ce": 72,
    "hi": 63,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$7.74",
    "st": "allowed",
    "m": "46.6%",
    "r": "$199.46",
    "lo": 76,
    "ce": 68,
    "hi": 59,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "20% off",
    "p": "$6.88",
    "st": "allowed",
    "m": "40.0%",
    "r": "$179.61",
    "lo": 76,
    "ce": 68,
    "hi": 58,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$6.02",
    "st": "allowed",
    "m": "31.4%",
    "r": "$175.66",
    "lo": 73,
    "ce": 65,
    "hi": 54,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$5.16",
    "st": "below margin floor",
    "m": "20.0%",
    "r": "$152.27",
    "lo": 73,
    "ce": 64,
    "hi": 54,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 94 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 26 above reorder point 23"
   ],
   [
    "Pass",
    "Keep price doesn’t win in every scenario"
   ],
   [
    "Pass",
    "10% off is approved and stays above the 25% floor (46.6%)"
   ],
   [
    "Fired",
    "Same answer in all three scenarios (low demand: 10% off, central demand: 10% off, high demand: 10% off)"
   ]
  ],
  "why": "94 units, the earliest best before 30 Jun. At full price about 72 would be written off at central demand; at 10% off, 68. 10% off beats keeping the price in every demand scenario and keeps a 46.6% margin, above the 25% floor. Stock & Replenishment’s 27 Jun close shows 26 against a reorder point of 23, so the store doesn’t need these units held back.",
  "rec": "Approve 10% off on store 18, SKU 136.",
  "btn": [
   "Approve markdown",
   "Keep price",
   "Change depth"
  ],
  "q": "recommend",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/182/536",
  "name": "Store 182 · SKU 536",
  "head": "Store 182 · SKU 536 · $2.53 a unit, cost $1.17 · margin floor 30%",
  "fact": "214 units · 4 days left · 20% off",
  "title": "20% off beats keeping the price in all three demand scenarios",
  "metrics": [
   {
    "v": "214",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "20% off",
    "l": "Wins in all 3 scenarios",
    "w": false
   },
   {
    "v": "92 units",
    "l": "Less written off (central)",
    "w": false
   }
  ],
  "path": [
   "214 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "20% off in all 3 scenarios",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-182-536-013",
    "v": "41 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-182-536-014",
    "v": "173 units, best before 2 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.53 / $1.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "22 vs reorder point 19 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.53",
    "st": "allowed",
    "m": "53.8%",
    "r": "$300.72",
    "lo": 131,
    "ce": 95,
    "hi": 50,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$2.28",
    "st": "allowed",
    "m": "48.6%",
    "r": "$412.86",
    "lo": 88,
    "ce": 33,
    "hi": 0,
    "win": [
     "H"
    ]
   },
   {
    "d": "20% off",
    "p": "$2.02",
    "st": "allowed",
    "m": "42.2%",
    "r": "$427.70",
    "lo": 67,
    "ce": 3,
    "hi": 0,
    "win": [
     "C"
    ]
   },
   {
    "d": "30% off",
    "p": "$1.77",
    "st": "allowed",
    "m": "33.9%",
    "r": "$378.99",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "40% off",
    "p": "$1.52",
    "st": "below margin floor",
    "m": "22.9%",
    "r": "$324.85",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 214 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 22 above reorder point 19"
   ],
   [
    "Pass",
    "Keep price doesn’t win in every scenario"
   ],
   [
    "Pass",
    "20% off is approved and stays above the 30% floor (42.2%)"
   ],
   [
    "Fired",
    "Winners differ (low demand: 30% off, central demand: 20% off, high demand: 10% off); 20% off beats keeping the price in all three"
   ]
  ],
  "why": "214 units, the earliest best before 30 Jun. At full price about 95 would be written off at central demand; at 20% off, 3. 20% off beats keeping the price in every demand scenario and keeps a 42.2% margin, above the 30% floor. Stock & Replenishment’s 27 Jun close shows 22 against a reorder point of 19, so the store doesn’t need these units held back.",
  "rec": "Approve 20% off on store 182, SKU 536.",
  "btn": [
   "Approve markdown",
   "Keep price",
   "Change depth"
  ],
  "q": "recommend",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/263/806",
  "name": "Store 263 · SKU 806",
  "head": "Store 263 · SKU 806 · $5.86 a unit, cost $3.41 · margin floor 25%",
  "fact": "72 units · 5 days left · 10% off",
  "title": "10% off wins at low, central and high demand",
  "metrics": [
   {
    "v": "72",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Wins in all 3 scenarios",
    "w": false
   },
   {
    "v": "6 units",
    "l": "Less written off (central)",
    "w": false
   }
  ],
  "path": [
   "72 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "10% off in all 3 scenarios",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-263-806-009",
    "v": "71 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-263-806-010",
    "v": "1 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$5.86 / $3.41",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "37 vs reorder point 32 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$5.86",
    "st": "allowed",
    "m": "41.8%",
    "r": "$252.14",
    "lo": 42,
    "ce": 29,
    "hi": 13,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$5.27",
    "st": "allowed",
    "m": "35.3%",
    "r": "$261.25",
    "lo": 37,
    "ce": 22,
    "hi": 4,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "20% off",
    "p": "$4.69",
    "st": "allowed",
    "m": "27.3%",
    "r": "$234.90",
    "lo": 37,
    "ce": 22,
    "hi": 3,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 72 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 37 above reorder point 32"
   ],
   [
    "Pass",
    "Keep price doesn’t win in every scenario"
   ],
   [
    "Pass",
    "10% off is approved and stays above the 25% floor (35.3%)"
   ],
   [
    "Fired",
    "Same answer in all three scenarios (low demand: 10% off, central demand: 10% off, high demand: 10% off)"
   ]
  ],
  "why": "72 units, the earliest best before 30 Jun. At full price about 29 would be written off at central demand; at 10% off, 22. 10% off beats keeping the price in every demand scenario and keeps a 35.3% margin, above the 25% floor. Stock & Replenishment’s 27 Jun close shows 37 against a reorder point of 32, so the store doesn’t need these units held back.",
  "rec": "Approve 10% off on store 263, SKU 806.",
  "btn": [
   "Approve markdown",
   "Keep price",
   "Change depth"
  ],
  "q": "recommend",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/263/738",
  "name": "Store 263 · SKU 738",
  "head": "Store 263 · SKU 738 · $7.90 a unit, cost $4.40 · margin floor 25%",
  "fact": "5 vs reorder point 16 · 286 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "286",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "Review",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "5 vs 16",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "286 units counted",
   "Evidence trusted",
   "Store 5 vs 16",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-263-738-009",
    "v": "40 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-263-738-010",
    "v": "246 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.90 / $4.40",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "5 vs reorder point 16 · Propose replenishment",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.90",
    "st": "allowed",
    "m": "44.3%",
    "r": "$2,259.40",
    "lo": 60,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$7.11",
    "st": "allowed",
    "m": "38.1%",
    "r": "$2,033.46",
    "lo": 17,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$6.32",
    "st": "allowed",
    "m": "30.4%",
    "r": "$1,807.52",
    "lo": 10,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$5.53",
    "st": "below margin floor",
    "m": "20.4%",
    "r": "$1,581.58",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 286 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 5 at or below reorder point 16"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: a pricing review, because the winner flips with demand)"
   ]
  ],
  "why": "On price alone the answer would be a pricing review, because the winner flips with demand (low demand: 10% off, central demand: keep price, high demand: keep price). But Stock & Replenishment’s 27 Jun close shows 5 against a reorder point of 16, and it has proposed a replenishment order. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/555/536",
  "name": "Store 555 · SKU 536",
  "head": "Store 555 · SKU 536 · $2.53 a unit, cost $1.17 · margin floor 30%",
  "fact": "14 vs reorder point 14 · 771 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "771",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "14 vs 14",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "771 units counted",
   "Evidence trusted",
   "Store 14 vs 14",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-555-536-009",
    "v": "770 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-555-536-010",
    "v": "1 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.53 / $1.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "14 vs reorder point 14 · Flag reorder threshold",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.53",
    "st": "allowed",
    "m": "53.8%",
    "r": "$247.68",
    "lo": 703,
    "ce": 673,
    "hi": 636,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$2.28",
    "st": "allowed",
    "m": "48.6%",
    "r": "$325.40",
    "lo": 671,
    "ce": 628,
    "hi": 574,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$2.02",
    "st": "allowed",
    "m": "42.2%",
    "r": "$308.93",
    "lo": 665,
    "ce": 618,
    "hi": 561,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$1.77",
    "st": "allowed",
    "m": "33.9%",
    "r": "$399.80",
    "lo": 614,
    "ce": 545,
    "hi": 460,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "40% off",
    "p": "$1.52",
    "st": "below margin floor",
    "m": "22.9%",
    "r": "$380.83",
    "lo": 596,
    "ce": 520,
    "hi": 426,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 771 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 14 at or below reorder point 14"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: 30% off)"
   ]
  ],
  "why": "On price alone the answer would be 30% off (low demand: 30% off, central demand: 30% off, high demand: 30% off). But Stock & Replenishment’s 27 Jun close shows 14 against a reorder point of 14, and it has flagged the reorder threshold. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/118/738",
  "name": "Store 118 · SKU 738",
  "head": "Store 118 · SKU 738 · $7.90 a unit, cost $4.40 · margin floor 25%",
  "fact": "12 vs reorder point 17 · 240 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "240",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "Review",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "12 vs 17",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "240 units counted",
   "Evidence trusted",
   "Store 12 vs 17",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-118-738-009",
    "v": "88 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-118-738-010",
    "v": "152 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.90 / $4.40",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "12 vs reorder point 17 · Propose replenishment",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.90",
    "st": "allowed",
    "m": "44.3%",
    "r": "$1,889.92",
    "lo": 74,
    "ce": 1,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$7.11",
    "st": "allowed",
    "m": "38.1%",
    "r": "$1,706.40",
    "lo": 40,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$6.32",
    "st": "allowed",
    "m": "30.4%",
    "r": "$1,516.80",
    "lo": 32,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$5.53",
    "st": "below margin floor",
    "m": "20.4%",
    "r": "$1,327.20",
    "lo": 4,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 240 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 12 at or below reorder point 17"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: a pricing review, because the winner flips with demand)"
   ]
  ],
  "why": "On price alone the answer would be a pricing review, because the winner flips with demand (low demand: 10% off, central demand: keep price, high demand: keep price). But Stock & Replenishment’s 27 Jun close shows 12 against a reorder point of 17, and it has proposed a replenishment order. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/151/738",
  "name": "Store 151 · SKU 738",
  "head": "Store 151 · SKU 738 · $7.90 a unit, cost $4.40 · margin floor 25%",
  "fact": "6 vs reorder point 12 · 233 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "233",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "Review",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "6 vs 12",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "233 units counted",
   "Evidence trusted",
   "Store 6 vs 12",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-151-738-009",
    "v": "27 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-151-738-010",
    "v": "206 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.90 / $4.40",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 8 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "6 vs reorder point 12 · Propose replenishment",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.90",
    "st": "allowed",
    "m": "44.3%",
    "r": "$1,840.70",
    "lo": 38,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$7.11",
    "st": "allowed",
    "m": "38.1%",
    "r": "$1,656.63",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$6.32",
    "st": "allowed",
    "m": "30.4%",
    "r": "$1,472.56",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$5.53",
    "st": "below margin floor",
    "m": "20.4%",
    "r": "$1,288.49",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 233 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 6 at or below reorder point 12"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: a pricing review, because the winner flips with demand)"
   ]
  ],
  "why": "On price alone the answer would be a pricing review, because the winner flips with demand (low demand: 10% off, central demand: keep price, high demand: keep price). But Stock & Replenishment’s 27 Jun close shows 6 against a reorder point of 12, and it has proposed a replenishment order. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/556/500",
  "name": "Store 556 · SKU 500",
  "head": "Store 556 · SKU 500 · $6.22 a unit, cost $3.10 · margin floor 25%",
  "fact": "90 vs reorder point 95 · 264 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "264",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "90 vs 95",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "264 units counted",
   "Evidence trusted",
   "Store 90 vs 95",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-556-500-010",
    "v": "264 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$6.22 / $3.10",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "90 vs reorder point 95 · Propose replenishment",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$6.22",
    "st": "allowed",
    "m": "50.2%",
    "r": "$610.64",
    "lo": 196,
    "ce": 166,
    "hi": 129,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$5.60",
    "st": "allowed",
    "m": "44.6%",
    "r": "$661.23",
    "lo": 182,
    "ce": 146,
    "hi": 101,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "20% off",
    "p": "$4.98",
    "st": "allowed",
    "m": "37.7%",
    "r": "$610.47",
    "lo": 179,
    "ce": 141,
    "hi": 95,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$4.35",
    "st": "allowed",
    "m": "28.8%",
    "r": "$599.52",
    "lo": 168,
    "ce": 126,
    "hi": 74,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$3.73",
    "st": "below margin floor",
    "m": "16.9%",
    "r": "$518.39",
    "lo": 167,
    "ce": 125,
    "hi": 72,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 264 units, earliest best before 3 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 90 at or below reorder point 95"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: 10% off)"
   ]
  ],
  "why": "On price alone the answer would be 10% off (low demand: 10% off, central demand: 10% off, high demand: 10% off). But Stock & Replenishment’s 27 Jun close shows 90 against a reorder point of 95, and it has proposed a replenishment order. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/343/536",
  "name": "Store 343 · SKU 536",
  "head": "Store 343 · SKU 536 · $2.53 a unit, cost $1.17 · margin floor 30%",
  "fact": "17 vs reorder point 17 · 587 units",
  "title": "Pricing alone would mark this down, but the store needs the stock",
  "metrics": [
   {
    "v": "587",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Pricing alone",
    "w": false
   },
   {
    "v": "17 vs 17",
    "l": "Position vs reorder point",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "Decision",
    "w": false
   }
  ],
  "path": [
   "587 units counted",
   "Evidence trusted",
   "Store 17 vs 17",
   "Markdown blocked",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-343-536-013",
    "v": "147 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-343-536-014",
    "v": "440 units, best before 2 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.53 / $1.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "17 vs reorder point 17 · Flag reorder threshold",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.53",
    "st": "allowed",
    "m": "53.8%",
    "r": "$582.54",
    "lo": 427,
    "ce": 357,
    "hi": 270,
    "win": []
   },
   {
    "d": "10% off",
    "p": "$2.28",
    "st": "allowed",
    "m": "48.6%",
    "r": "$632.87",
    "lo": 394,
    "ce": 309,
    "hi": 204,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$2.02",
    "st": "allowed",
    "m": "42.2%",
    "r": "$595.47",
    "lo": 382,
    "ce": 293,
    "hi": 182,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$1.77",
    "st": "allowed",
    "m": "33.9%",
    "r": "$747.85",
    "lo": 293,
    "ce": 165,
    "hi": 5,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "40% off",
    "p": "$1.52",
    "st": "below margin floor",
    "m": "22.9%",
    "r": "$697.91",
    "lo": 267,
    "ce": 127,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 587 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Fired",
    "Position 17 at or below reorder point 17"
   ],
   [
    "Held",
    "Price not changed while the store is low (on price alone: 30% off)"
   ]
  ],
  "why": "On price alone the answer would be 30% off (low demand: 30% off, central demand: 30% off, high demand: 30% off). But Stock & Replenishment’s 27 Jun close shows 17 against a reorder point of 17, and it has flagged the reorder threshold. Marking down would sell units the store is short of, so Accord keeps the price and shows Pricing why.",
  "rec": "Keep the price. Tomorrow night’s check uses the new store position.",
  "btn": [
   "Accept keep price",
   "Override with markdown",
   "Ask Replenishment"
  ],
  "q": "guard",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/145/635",
  "name": "Store 145 · SKU 635",
  "head": "Store 145 · SKU 635 · $4.71 a unit, cost $2.12 · margin floor 30%",
  "fact": "L: 30% off · C: 30% off · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "220",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "30% off",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "220 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-145-635-010",
    "v": "220 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$4.71 / $2.12",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "52 vs reorder point 47 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$4.71",
    "st": "allowed",
    "m": "55.0%",
    "r": "$665.40",
    "lo": 122,
    "ce": 79,
    "hi": 25,
    "win": [
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$4.24",
    "st": "allowed",
    "m": "50.0%",
    "r": "$702.58",
    "lo": 105,
    "ce": 54,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$3.77",
    "st": "allowed",
    "m": "43.7%",
    "r": "$637.75",
    "lo": 102,
    "ce": 51,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.30",
    "st": "allowed",
    "m": "35.7%",
    "r": "$725.34",
    "lo": 65,
    "ce": 0,
    "hi": 0,
    "win": [
     "L",
     "C"
    ]
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 220 units, earliest best before 3 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 52 above reorder point 47"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 30% off, central demand: 30% off, high demand: keep price)"
   ]
  ],
  "why": "220 units, earliest best before 3 Jul. Keeping the price wins if demand is high; 30% off wins if it is low or central. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 52 against a reorder point of 47, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 30% off for store 145, SKU 635.",
  "btn": [
   "Keep price",
   "Mark down 30%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/263/536",
  "name": "Store 263 · SKU 536",
  "head": "Store 263 · SKU 536 · $2.53 a unit, cost $1.17 · margin floor 30%",
  "fact": "L: 10% off · C: keep price · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "311",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "311 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-263-536-009",
    "v": "91 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-263-536-010",
    "v": "220 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.53 / $1.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "30 vs reorder point 22 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.53",
    "st": "allowed",
    "m": "53.8%",
    "r": "$786.83",
    "lo": 53,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$2.28",
    "st": "allowed",
    "m": "48.6%",
    "r": "$708.15",
    "lo": 13,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$2.02",
    "st": "allowed",
    "m": "42.2%",
    "r": "$629.46",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$1.77",
    "st": "allowed",
    "m": "33.9%",
    "r": "$550.78",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$1.52",
    "st": "below margin floor",
    "m": "22.9%",
    "r": "$472.10",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 311 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 30 above reorder point 22"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 10% off, central demand: keep price, high demand: keep price)"
   ]
  ],
  "why": "311 units, earliest best before 30 Jun. Keeping the price wins if demand is central or high; 10% off wins if it is low. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 30 against a reorder point of 22, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 10% off for store 263, SKU 536.",
  "btn": [
   "Keep price",
   "Mark down 10%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/18/424",
  "name": "Store 18 · SKU 424",
  "head": "Store 18 · SKU 424 · $3.53 a unit, cost $1.97 · margin floor 30%",
  "fact": "L: 20% off · C: keep price · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "217",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "20% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "217 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-18-424-009",
    "v": "68 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-18-424-010",
    "v": "149 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$3.53 / $1.97",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "26 vs reorder point 19 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$3.53",
    "st": "allowed",
    "m": "44.2%",
    "r": "$766.01",
    "lo": 56,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$3.18",
    "st": "allowed",
    "m": "38.0%",
    "r": "$689.41",
    "lo": 31,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$2.82",
    "st": "allowed",
    "m": "30.2%",
    "r": "$612.81",
    "lo": 6,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "30% off",
    "p": "$2.47",
    "st": "below margin floor",
    "m": "20.3%",
    "r": "$536.21",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 217 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 26 above reorder point 19"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 20% off, central demand: keep price, high demand: keep price)"
   ]
  ],
  "why": "217 units, earliest best before 30 Jun. Keeping the price wins if demand is central or high; 20% off wins if it is low. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 26 against a reorder point of 19, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 20% off for store 18, SKU 424.",
  "btn": [
   "Keep price",
   "Mark down 20%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/182/717",
  "name": "Store 182 · SKU 717",
  "head": "Store 182 · SKU 717 · $4.04 a unit, cost $2.25 · margin floor 30%",
  "fact": "L: 10% off · C: keep price · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "181",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "181 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-182-717-009",
    "v": "15 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-182-717-010",
    "v": "166 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$4.04 / $2.25",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "20 vs reorder point 17 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$4.04",
    "st": "allowed",
    "m": "44.3%",
    "r": "$731.24",
    "lo": 46,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$3.64",
    "st": "allowed",
    "m": "38.1%",
    "r": "$658.12",
    "lo": 14,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$3.23",
    "st": "allowed",
    "m": "30.4%",
    "r": "$584.99",
    "lo": 6,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 181 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 20 above reorder point 17"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 10% off, central demand: keep price, high demand: keep price)"
   ]
  ],
  "why": "181 units, earliest best before 30 Jun. Keeping the price wins if demand is central or high; 10% off wins if it is low. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 20 against a reorder point of 17, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 10% off for store 182, SKU 717.",
  "btn": [
   "Keep price",
   "Mark down 10%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/151/500",
  "name": "Store 151 · SKU 500",
  "head": "Store 151 · SKU 500 · $6.22 a unit, cost $3.10 · margin floor 25%",
  "fact": "L: 10% off · C: keep price · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "112",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "112 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-151-500-009",
    "v": "1 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-151-500-010",
    "v": "111 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$6.22 / $3.10",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "134 vs reorder point 86 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$6.22",
    "st": "allowed",
    "m": "50.2%",
    "r": "$685.54",
    "lo": 35,
    "ce": 2,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$5.60",
    "st": "allowed",
    "m": "44.6%",
    "r": "$626.98",
    "lo": 21,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$4.98",
    "st": "allowed",
    "m": "37.7%",
    "r": "$557.31",
    "lo": 18,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$4.35",
    "st": "allowed",
    "m": "28.8%",
    "r": "$487.65",
    "lo": 5,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$3.73",
    "st": "below margin floor",
    "m": "16.9%",
    "r": "$417.98",
    "lo": 4,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 112 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 134 above reorder point 86"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 10% off, central demand: keep price, high demand: keep price)"
   ]
  ],
  "why": "112 units, earliest best before 30 Jun. Keeping the price wins if demand is central or high; 10% off wins if it is low. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 134 against a reorder point of 86, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 10% off for store 151, SKU 500.",
  "btn": [
   "Keep price",
   "Mark down 10%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/118/536",
  "name": "Store 118 · SKU 536",
  "head": "Store 118 · SKU 536 · $2.53 a unit, cost $1.17 · margin floor 30%",
  "fact": "L: 10% off · C: keep price · H: keep price",
  "title": "Demand decides it: keep the price in one scenario, mark down in another",
  "metrics": [
   {
    "v": "228",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "10% off",
    "l": "Low demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "Central demand",
    "w": true
   },
   {
    "v": "keep price",
    "l": "High demand",
    "w": true
   }
  ],
  "path": [
   "228 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "Winner flips with demand",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-118-536-010",
    "v": "228 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.53 / $1.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "22 vs reorder point 18 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.53",
    "st": "allowed",
    "m": "53.8%",
    "r": "$555.08",
    "lo": 76,
    "ce": 9,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$2.28",
    "st": "allowed",
    "m": "48.6%",
    "r": "$519.16",
    "lo": 28,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$2.02",
    "st": "allowed",
    "m": "42.2%",
    "r": "$461.47",
    "lo": 17,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$1.77",
    "st": "allowed",
    "m": "33.9%",
    "r": "$403.79",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$1.52",
    "st": "below margin floor",
    "m": "22.9%",
    "r": "$346.10",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 228 units, earliest best before 3 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 22 above reorder point 18"
   ],
   [
    "Fired",
    "Winner changes with demand (low demand: 10% off, central demand: keep price, high demand: keep price)"
   ]
  ],
  "why": "228 units, earliest best before 3 Jul. Keeping the price wins if demand is central or high; 10% off wins if it is low. The forecast can’t settle it, so a person decides. Stock & Replenishment’s 27 Jun close shows 22 against a reorder point of 18, so the units aren’t needed for replenishment.",
  "rec": "Choose keep price or 10% off for store 118, SKU 536.",
  "btn": [
   "Keep price",
   "Mark down 10%",
   "Reassign"
  ],
  "q": "flip",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/151/99",
  "name": "Store 151 · SKU 99",
  "head": "Store 151 · SKU 99 · $7.54 a unit, cost $4.88 · margin floor 25%",
  "fact": "30% off: $663.75 vs $634.71",
  "title": "30% off earns most, but breaks the 25% margin floor",
  "metrics": [
   {
    "v": "152",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Best at central demand",
    "w": true
   },
   {
    "v": "7.5%",
    "l": "Margin at that depth",
    "w": true
   },
   {
    "v": "25%",
    "l": "Category floor",
    "w": false
   }
  ],
  "path": [
   "152 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "30% off below the floor",
   "Category lead"
  ],
  "ev": [
   {
    "f": "Batch B-151-99-014",
    "v": "152 units, best before 1 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.54 / $4.88",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "88 vs reorder point 64 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.54",
    "st": "allowed",
    "m": "35.3%",
    "r": "$634.71",
    "lo": 94,
    "ce": 68,
    "hi": 36,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$6.79",
    "st": "allowed",
    "m": "28.1%",
    "r": "$633.78",
    "lo": 87,
    "ce": 59,
    "hi": 23,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$6.03",
    "st": "below margin floor",
    "m": "19.1%",
    "r": "$570.89",
    "lo": 86,
    "ce": 57,
    "hi": 22,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$5.28",
    "st": "below margin floor",
    "m": "7.5%",
    "r": "$663.75",
    "lo": 65,
    "ce": 26,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$4.52",
    "st": "below margin floor",
    "m": "-7.9%",
    "r": "$587.20",
    "lo": 62,
    "ce": 22,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 152 units, earliest best before 1 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 88 above reorder point 64"
   ],
   [
    "Pass",
    "Winner holds across demand scenarios (low demand: keep price, central demand: keep price, high demand: keep price)"
   ],
   [
    "Fired",
    "30% off beats the best allowed option (keep price) by more than 2% of revenue at central demand"
   ]
  ],
  "why": "At central demand 30% off brings $663.75 and leaves 26 units written off; the best option within policy, keep price, brings $634.71 with 68 written off. But 30% off takes margin to 7.5%, below the 25% floor, so only the Category lead can allow it.",
  "rec": "Allow or refuse a 30% exception to the margin floor. Without it, keep price.",
  "btn": [
   "Allow exception",
   "Refuse: keep price",
   "Ask Pricing"
  ],
  "q": "margin",
  "owner": "Category lead"
 },
 {
  "key": "2024-06-28/555/99",
  "name": "Store 555 · SKU 99",
  "head": "Store 555 · SKU 99 · $7.54 a unit, cost $4.88 · margin floor 25%",
  "fact": "30% off: $223.30 vs $208.40",
  "title": "30% off earns most, but breaks the 25% margin floor",
  "metrics": [
   {
    "v": "144",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Best at central demand",
    "w": true
   },
   {
    "v": "7.5%",
    "l": "Margin at that depth",
    "w": true
   },
   {
    "v": "25%",
    "l": "Category floor",
    "w": false
   }
  ],
  "path": [
   "144 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "30% off below the floor",
   "Category lead"
  ],
  "ev": [
   {
    "f": "Batch B-555-99-013",
    "v": "143 units, best before 29 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-555-99-014",
    "v": "1 units, best before 1 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.54 / $4.88",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "86 vs reorder point 72 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.54",
    "st": "allowed",
    "m": "35.3%",
    "r": "$208.40",
    "lo": 124,
    "ce": 116,
    "hi": 106,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$6.79",
    "st": "allowed",
    "m": "28.1%",
    "r": "$208.31",
    "lo": 122,
    "ce": 113,
    "hi": 102,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$6.03",
    "st": "below margin floor",
    "m": "19.1%",
    "r": "$189.39",
    "lo": 122,
    "ce": 113,
    "hi": 101,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$5.28",
    "st": "below margin floor",
    "m": "7.5%",
    "r": "$223.30",
    "lo": 114,
    "ce": 102,
    "hi": 86,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$4.52",
    "st": "below margin floor",
    "m": "-7.9%",
    "r": "$201.61",
    "lo": 113,
    "ce": 99,
    "hi": 83,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 144 units, earliest best before 29 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 86 above reorder point 72"
   ],
   [
    "Pass",
    "Winner holds across demand scenarios (low demand: keep price, central demand: keep price, high demand: keep price)"
   ],
   [
    "Fired",
    "30% off beats the best allowed option (keep price) by more than 2% of revenue at central demand"
   ]
  ],
  "why": "At central demand 30% off brings $223.30 and leaves 102 units written off; the best option within policy, keep price, brings $208.40 with 116 written off. But 30% off takes margin to 7.5%, below the 25% floor, so only the Category lead can allow it.",
  "rec": "Allow or refuse a 30% exception to the margin floor. Without it, keep price.",
  "btn": [
   "Allow exception",
   "Refuse: keep price",
   "Ask Pricing"
  ],
  "q": "margin",
  "owner": "Category lead"
 },
 {
  "key": "2024-06-28/556/422",
  "name": "Store 556 · SKU 422",
  "head": "Store 556 · SKU 422 · $5.64 a unit, cost $3.62 · margin floor 30%",
  "fact": "30% off: $352.78 vs $280.15",
  "title": "30% off earns most, but breaks the 30% margin floor",
  "metrics": [
   {
    "v": "99",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Best at central demand",
    "w": true
   },
   {
    "v": "8.3%",
    "l": "Margin at that depth",
    "w": true
   },
   {
    "v": "30%",
    "l": "Category floor",
    "w": false
   }
  ],
  "path": [
   "99 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "30% off below the floor",
   "Category lead"
  ],
  "ev": [
   {
    "f": "Batch B-556-422-013",
    "v": "98 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-556-422-014",
    "v": "1 units, best before 2 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$5.64 / $3.62",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "70 vs reorder point 64 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$5.64",
    "st": "allowed",
    "m": "35.8%",
    "r": "$280.15",
    "lo": 64,
    "ce": 49,
    "hi": 31,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$5.08",
    "st": "below margin floor",
    "m": "28.7%",
    "r": "$286.31",
    "lo": 60,
    "ce": 43,
    "hi": 22,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$4.51",
    "st": "below margin floor",
    "m": "19.8%",
    "r": "$278.12",
    "lo": 56,
    "ce": 37,
    "hi": 14,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.95",
    "st": "below margin floor",
    "m": "8.3%",
    "r": "$352.78",
    "lo": 37,
    "ce": 10,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$3.38",
    "st": "below margin floor",
    "m": "-7.0%",
    "r": "$335.02",
    "lo": 28,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 99 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 70 above reorder point 64"
   ],
   [
    "Pass",
    "Winner holds across demand scenarios (low demand: keep price, central demand: keep price, high demand: keep price)"
   ],
   [
    "Fired",
    "30% off beats the best allowed option (keep price) by more than 2% of revenue at central demand"
   ]
  ],
  "why": "At central demand 30% off brings $352.78 and leaves 10 units written off; the best option within policy, keep price, brings $280.15 with 49 written off. But 30% off takes margin to 8.3%, below the 30% floor, so only the Category lead can allow it.",
  "rec": "Allow or refuse a 30% exception to the margin floor. Without it, keep price.",
  "btn": [
   "Allow exception",
   "Refuse: keep price",
   "Ask Pricing"
  ],
  "q": "margin",
  "owner": "Category lead"
 },
 {
  "key": "2024-06-28/182/4",
  "name": "Store 182 · SKU 4",
  "head": "Store 182 · SKU 4 · $3.23 a unit, cost $2.09 · margin floor 30%",
  "fact": "20% off: $175.02 vs $169.59",
  "title": "20% off earns most, but breaks the 30% margin floor",
  "metrics": [
   {
    "v": "97",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "20% off",
    "l": "Best at central demand",
    "w": true
   },
   {
    "v": "19.1%",
    "l": "Margin at that depth",
    "w": true
   },
   {
    "v": "30%",
    "l": "Category floor",
    "w": false
   }
  ],
  "path": [
   "97 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "20% off below the floor",
   "Category lead"
  ],
  "ev": [
   {
    "f": "Batch B-182-4-009",
    "v": "83 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-182-4-010",
    "v": "14 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$3.23 / $2.09",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 5 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "197 vs reorder point 171 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$3.23",
    "st": "allowed",
    "m": "35.3%",
    "r": "$169.59",
    "lo": 56,
    "ce": 44,
    "hi": 30,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$2.91",
    "st": "below margin floor",
    "m": "28.1%",
    "r": "$164.57",
    "lo": 53,
    "ce": 40,
    "hi": 24,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$2.58",
    "st": "below margin floor",
    "m": "19.1%",
    "r": "$175.02",
    "lo": 46,
    "ce": 29,
    "hi": 9,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 97 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 197 above reorder point 171"
   ],
   [
    "Pass",
    "Winner holds across demand scenarios (low demand: keep price, central demand: keep price, high demand: keep price)"
   ],
   [
    "Fired",
    "20% off beats the best allowed option (keep price) by more than 2% of revenue at central demand"
   ]
  ],
  "why": "At central demand 20% off brings $175.02 and leaves 29 units written off; the best option within policy, keep price, brings $169.59 with 44 written off. But 20% off takes margin to 19.1%, below the 30% floor, so only the Category lead can allow it.",
  "rec": "Allow or refuse a 20% exception to the margin floor. Without it, keep price.",
  "btn": [
   "Allow exception",
   "Refuse: keep price",
   "Ask Pricing"
  ],
  "q": "margin",
  "owner": "Category lead"
 },
 {
  "key": "2024-06-28/263/140",
  "name": "Store 263 · SKU 140",
  "head": "Store 263 · SKU 140 · $1.95 a unit, cost $1.19 · margin floor 25%",
  "fact": "30% off: $48.54 vs $47.18",
  "title": "30% off earns most, but breaks the 25% margin floor",
  "metrics": [
   {
    "v": "73",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30% off",
    "l": "Best at central demand",
    "w": true
   },
   {
    "v": "12.8%",
    "l": "Margin at that depth",
    "w": true
   },
   {
    "v": "25%",
    "l": "Category floor",
    "w": false
   }
  ],
  "path": [
   "73 units counted",
   "Evidence trusted",
   "Store above reorder point",
   "30% off below the floor",
   "Category lead"
  ],
  "ev": [
   {
    "f": "Batch B-263-140-009",
    "v": "72 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-263-140-010",
    "v": "1 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$1.95 / $1.19",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "29 vs reorder point 24 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$1.95",
    "st": "allowed",
    "m": "39.0%",
    "r": "$47.18",
    "lo": 56,
    "ce": 49,
    "hi": 40,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$1.75",
    "st": "allowed",
    "m": "32.2%",
    "r": "$45.80",
    "lo": 55,
    "ce": 47,
    "hi": 37,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$1.56",
    "st": "below margin floor",
    "m": "23.7%",
    "r": "$42.71",
    "lo": 54,
    "ce": 46,
    "hi": 36,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$1.36",
    "st": "below margin floor",
    "m": "12.8%",
    "r": "$48.54",
    "lo": 48,
    "ce": 37,
    "hi": 24,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$1.17",
    "st": "below margin floor",
    "m": "-1.7%",
    "r": "$42.03",
    "lo": 48,
    "ce": 37,
    "hi": 24,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 73 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 29 above reorder point 24"
   ],
   [
    "Pass",
    "Winner holds across demand scenarios (low demand: keep price, central demand: keep price, high demand: keep price)"
   ],
   [
    "Fired",
    "30% off beats the best allowed option (keep price) by more than 2% of revenue at central demand"
   ]
  ],
  "why": "At central demand 30% off brings $48.54 and leaves 37 units written off; the best option within policy, keep price, brings $47.18 with 49 written off. But 30% off takes margin to 12.8%, below the 25% floor, so only the Category lead can allow it.",
  "rec": "Allow or refuse a 30% exception to the margin floor. Without it, keep price.",
  "btn": [
   "Allow exception",
   "Refuse: keep price",
   "Ask Pricing"
  ],
  "q": "margin",
  "owner": "Category lead"
 },
 {
  "key": "2024-06-28/343/74",
  "name": "Store 343 · SKU 74",
  "head": "Store 343 · SKU 74 · $7.88 a unit, cost $3.86 · margin floor 25%",
  "fact": "11 h out of stock · 342 counted",
  "title": "11 hours out of stock today, yet 342 units on the count",
  "metrics": [
   {
    "v": "342",
    "l": "Units counted",
    "w": true
   },
   {
    "v": "11 h",
    "l": "Out of stock today",
    "w": true
   },
   {
    "v": "Review",
    "l": "As counted",
    "w": false
   },
   {
    "v": "2 of 3",
    "l": "Recounts change it",
    "w": true
   }
  ],
  "path": [
   "342 units counted",
   "11 h out of stock",
   "Recount changes answer",
   "Price not scored",
   "Store Ops"
  ],
  "ev": [
   {
    "f": "Batch B-343-74-010",
    "v": "342 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$7.88 / $3.86",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 11 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "40 vs reorder point 29 · Monitor inbound",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$7.88",
    "st": "allowed",
    "m": "51.0%",
    "r": "$2,017.96",
    "lo": 164,
    "ce": 86,
    "hi": 0,
    "win": [
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$7.09",
    "st": "allowed",
    "m": "45.6%",
    "r": "$2,099.34",
    "lo": 136,
    "ce": 46,
    "hi": 0,
    "win": [
     "L",
     "C"
    ]
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 342 units, earliest best before 3 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 40 above reorder point 29"
   ],
   [
    "Fired",
    "11 out-of-stock hours with stock recorded (flag at 8)"
   ],
   [
    "Fired",
    "A plausible recount changes the decision: at 50% of the count, keep the price; at 125% of the count, 10% off"
   ]
  ],
  "why": "The sales feed shows the shelf empty for 11 trading hours today, but the count says 342 units. As counted, the answer is a pricing review, because the winner flips with demand. A recount would change that: at 50% of the count, keep the price; at 125% of the count, 10% off. Pricing waits until Store Ops confirms the batches.",
  "rec": "Recount the batches for SKU 74 at store 343 before any price is set.",
  "btn": [
   "Send recount",
   "Accept count",
   "Reassign"
  ],
  "q": "verify",
  "owner": "Store Ops"
 },
 {
  "key": "2024-06-28/555/500",
  "name": "Store 555 · SKU 500",
  "head": "Store 555 · SKU 500 · $6.22 a unit, cost $3.10 · margin floor 25%",
  "fact": "13 h out of stock · 129 counted",
  "title": "13 hours out of stock today, yet 129 units on the count",
  "metrics": [
   {
    "v": "129",
    "l": "Units counted",
    "w": true
   },
   {
    "v": "13 h",
    "l": "Out of stock today",
    "w": true
   },
   {
    "v": "Review",
    "l": "As counted",
    "w": false
   },
   {
    "v": "2 of 3",
    "l": "Recounts change it",
    "w": true
   }
  ],
  "path": [
   "129 units counted",
   "13 h out of stock",
   "Recount changes answer",
   "Price not scored",
   "Store Ops"
  ],
  "ev": [
   {
    "f": "Batch B-555-500-009",
    "v": "2 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-555-500-010",
    "v": "127 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$6.22 / $3.10",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 13 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "200 vs reorder point 143 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$6.22",
    "st": "allowed",
    "m": "50.2%",
    "r": "$564.36",
    "lo": 66,
    "ce": 38,
    "hi": 4,
    "win": [
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$5.60",
    "st": "allowed",
    "m": "44.6%",
    "r": "$652.65",
    "lo": 48,
    "ce": 12,
    "hi": 0,
    "win": [
     "L",
     "C"
    ]
   },
   {
    "d": "20% off",
    "p": "$4.98",
    "st": "allowed",
    "m": "37.7%",
    "r": "$615.43",
    "lo": 43,
    "ce": 5,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$4.35",
    "st": "allowed",
    "m": "28.8%",
    "r": "$561.67",
    "lo": 27,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$3.73",
    "st": "below margin floor",
    "m": "16.9%",
    "r": "$481.43",
    "lo": 25,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 129 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 200 above reorder point 143"
   ],
   [
    "Fired",
    "13 out-of-stock hours with stock recorded (flag at 8)"
   ],
   [
    "Fired",
    "A plausible recount changes the decision: at 50% of the count, keep the price; at 125% of the count, 10% off"
   ]
  ],
  "why": "The sales feed shows the shelf empty for 13 trading hours today, but the count says 129 units. As counted, the answer is a pricing review, because the winner flips with demand. A recount would change that: at 50% of the count, keep the price; at 125% of the count, 10% off. Pricing waits until Store Ops confirms the batches.",
  "rec": "Recount the batches for SKU 500 at store 555 before any price is set.",
  "btn": [
   "Send recount",
   "Accept count",
   "Reassign"
  ],
  "q": "verify",
  "owner": "Store Ops"
 },
 {
  "key": "2024-06-28/235/500",
  "name": "Store 235 · SKU 500",
  "head": "Store 235 · SKU 500 · $6.22 a unit, cost $3.10 · margin floor 25%",
  "fact": "12 h out of stock · 56 counted",
  "title": "12 hours out of stock today, yet 56 units on the count",
  "metrics": [
   {
    "v": "56",
    "l": "Units counted",
    "w": true
   },
   {
    "v": "12 h",
    "l": "Out of stock today",
    "w": true
   },
   {
    "v": "Keep price",
    "l": "As counted",
    "w": false
   },
   {
    "v": "1 of 3",
    "l": "Recounts change it",
    "w": true
   }
  ],
  "path": [
   "56 units counted",
   "12 h out of stock",
   "Recount changes answer",
   "Price not scored",
   "Store Ops"
  ],
  "ev": [
   {
    "f": "Batch B-235-500-009",
    "v": "3 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-235-500-010",
    "v": "53 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$6.22 / $3.10",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 12 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "85 vs reorder point 82 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$6.22",
    "st": "allowed",
    "m": "50.2%",
    "r": "$348.32",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$5.60",
    "st": "allowed",
    "m": "44.6%",
    "r": "$313.49",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$4.98",
    "st": "allowed",
    "m": "37.7%",
    "r": "$278.66",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$4.35",
    "st": "allowed",
    "m": "28.8%",
    "r": "$243.82",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "40% off",
    "p": "$3.73",
    "st": "below margin floor",
    "m": "16.9%",
    "r": "$208.99",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 56 units, earliest best before 30 Jun"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 85 above reorder point 82"
   ],
   [
    "Fired",
    "12 out-of-stock hours with stock recorded (flag at 8)"
   ],
   [
    "Fired",
    "A plausible recount changes the decision: at 125% of the count, a pricing review, because the winner flips with demand"
   ]
  ],
  "why": "The sales feed shows the shelf empty for 12 trading hours today, but the count says 56 units. As counted, the answer is keep the price. A recount would change that: at 125% of the count, a pricing review, because the winner flips with demand. Pricing waits until Store Ops confirms the batches.",
  "rec": "Recount the batches for SKU 500 at store 235 before any price is set.",
  "btn": [
   "Send recount",
   "Accept count",
   "Reassign"
  ],
  "q": "verify",
  "owner": "Store Ops"
 },
 {
  "key": "2024-06-28/145/841",
  "name": "Store 145 · SKU 841",
  "head": "Store 145 · SKU 841 · $2.45 a unit, cost $1.15 · margin floor 30%",
  "fact": "11 h out of stock · 39 counted",
  "title": "11 hours out of stock today, yet 39 units on the count",
  "metrics": [
   {
    "v": "39",
    "l": "Units counted",
    "w": true
   },
   {
    "v": "11 h",
    "l": "Out of stock today",
    "w": true
   },
   {
    "v": "Review",
    "l": "As counted",
    "w": false
   },
   {
    "v": "2 of 3",
    "l": "Recounts change it",
    "w": true
   }
  ],
  "path": [
   "39 units counted",
   "11 h out of stock",
   "Recount changes answer",
   "Price not scored",
   "Store Ops"
  ],
  "ev": [
   {
    "f": "Batch B-145-841-010",
    "v": "39 units, best before 1 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$2.45 / $1.15",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 11 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "35 vs reorder point 29 · No action",
    "s": "Stock & Replenishment",
    "t": "27 Jun 22:04"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$2.45",
    "st": "allowed",
    "m": "53.1%",
    "r": "$95.55",
    "lo": 7,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$2.21",
    "st": "allowed",
    "m": "47.8%",
    "r": "$86.00",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$1.96",
    "st": "allowed",
    "m": "41.3%",
    "r": "$76.44",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 39 units, earliest best before 1 Jul"
   ],
   [
    "Pass",
    "Store position published for the 27 Jun close"
   ],
   [
    "Pass",
    "Position 35 above reorder point 29"
   ],
   [
    "Fired",
    "11 out-of-stock hours with stock recorded (flag at 8)"
   ],
   [
    "Fired",
    "A plausible recount changes the decision: at 50% of the count, keep the price; at 75% of the count, keep the price"
   ]
  ],
  "why": "The sales feed shows the shelf empty for 11 trading hours today, but the count says 39 units. As counted, the answer is a pricing review, because the winner flips with demand. A recount would change that: at 50% of the count, keep the price; at 75% of the count, keep the price. Pricing waits until Store Ops confirms the batches.",
  "rec": "Recount the batches for SKU 841 at store 145 before any price is set.",
  "btn": [
   "Send recount",
   "Accept count",
   "Reassign"
  ],
  "q": "verify",
  "owner": "Store Ops"
 },
 {
  "key": "2024-06-28/118/70",
  "name": "Store 118 · SKU 70",
  "head": "Store 118 · SKU 70 · $9.35 a unit, cost $5.17 · margin floor 25%",
  "fact": "219 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "219",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "219 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-118-70-009",
    "v": "17 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-118-70-010",
    "v": "202 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$9.35 / $5.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 1 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$9.35",
    "st": "allowed",
    "m": "44.7%",
    "r": "$1,284.39",
    "lo": 124,
    "ce": 82,
    "hi": 30,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$8.41",
    "st": "allowed",
    "m": "38.6%",
    "r": "$1,197.02",
    "lo": 120,
    "ce": 77,
    "hi": 23,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$7.48",
    "st": "allowed",
    "m": "30.9%",
    "r": "$1,171.56",
    "lo": 110,
    "ce": 62,
    "hi": 3,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$6.54",
    "st": "below margin floor",
    "m": "21.0%",
    "r": "$1,032.24",
    "lo": 109,
    "ce": 61,
    "hi": 2,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 219 units, earliest best before 30 Jun"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 118, SKU 70 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/145/122",
  "name": "Store 145 · SKU 122",
  "head": "Store 145 · SKU 122 · $5.24 a unit, cost $3.13 · margin floor 20%",
  "fact": "294 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "294",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "3 Jul",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "294 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-145-122-014",
    "v": "294 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$5.24 / $3.13",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$5.24",
    "st": "allowed",
    "m": "40.3%",
    "r": "$1,540.56",
    "lo": 69,
    "ce": 0,
    "hi": 0,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$4.72",
    "st": "allowed",
    "m": "33.6%",
    "r": "$1,386.50",
    "lo": 62,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$4.19",
    "st": "allowed",
    "m": "25.3%",
    "r": "$1,232.45",
    "lo": 33,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.67",
    "st": "below margin floor",
    "m": "14.7%",
    "r": "$1,078.39",
    "lo": 26,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 294 units, earliest best before 3 Jul"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 145, SKU 122 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/235/424",
  "name": "Store 235 · SKU 424",
  "head": "Store 235 · SKU 424 · $3.53 a unit, cost $1.97 · margin floor 30%",
  "fact": "160 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "160",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "3 Jul",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "160 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-235-424-010",
    "v": "160 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$3.53 / $1.97",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 0 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$3.53",
    "st": "allowed",
    "m": "44.2%",
    "r": "$564.80",
    "lo": 30,
    "ce": 0,
    "hi": 0,
    "win": [
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$3.18",
    "st": "allowed",
    "m": "38.0%",
    "r": "$508.32",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L"
    ]
   },
   {
    "d": "20% off",
    "p": "$2.82",
    "st": "allowed",
    "m": "30.2%",
    "r": "$451.84",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$2.47",
    "st": "below margin floor",
    "m": "20.3%",
    "r": "$395.36",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 160 units, earliest best before 3 Jul"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 235, SKU 424 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/18/70",
  "name": "Store 18 · SKU 70",
  "head": "Store 18 · SKU 70 · $9.35 a unit, cost $5.17 · margin floor 25%",
  "fact": "44 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "44",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "44 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-18-70-013",
    "v": "5 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-18-70-014",
    "v": "39 units, best before 2 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$9.35 / $5.17",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 6 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$9.35",
    "st": "allowed",
    "m": "44.7%",
    "r": "$411.40",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$8.41",
    "st": "allowed",
    "m": "38.6%",
    "r": "$370.26",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$7.48",
    "st": "allowed",
    "m": "30.9%",
    "r": "$329.12",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$6.54",
    "st": "below margin floor",
    "m": "21.0%",
    "r": "$287.98",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 44 units, earliest best before 30 Jun"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 18, SKU 70 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/343/118",
  "name": "Store 343 · SKU 118",
  "head": "Store 343 · SKU 118 · $5.14 a unit, cost $2.62 · margin floor 25%",
  "fact": "66 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "66",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "30 Jun",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "66 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-343-118-009",
    "v": "7 units, best before 30 Jun",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Batch B-343-118-010",
    "v": "59 units, best before 3 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$5.14 / $2.62",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 13 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$5.14",
    "st": "allowed",
    "m": "49.0%",
    "r": "$270.19",
    "lo": 30,
    "ce": 13,
    "hi": 0,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$4.63",
    "st": "allowed",
    "m": "43.4%",
    "r": "$256.15",
    "lo": 28,
    "ce": 11,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$4.11",
    "st": "allowed",
    "m": "36.3%",
    "r": "$240.30",
    "lo": 25,
    "ce": 8,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.60",
    "st": "allowed",
    "m": "27.2%",
    "r": "$237.47",
    "lo": 19,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 66 units, earliest best before 30 Jun"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 343, SKU 118 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 },
 {
  "key": "2024-06-28/263/635",
  "name": "Store 263 · SKU 635",
  "head": "Store 263 · SKU 635 · $4.71 a unit, cost $2.12 · margin floor 30%",
  "fact": "60 units · position missing",
  "title": "No store position from Stock & Replenishment for the 27 Jun close",
  "metrics": [
   {
    "v": "60",
    "l": "Units on hand",
    "w": false
   },
   {
    "v": "2 Jul",
    "l": "Earliest best before",
    "w": false
   },
   {
    "v": "Missing",
    "l": "Store position",
    "w": true
   },
   {
    "v": "Hold",
    "l": "Decision",
    "w": true
   }
  ],
  "path": [
   "60 units counted",
   "Evidence trusted",
   "No store position",
   "Held",
   "Pricing"
  ],
  "ev": [
   {
    "f": "Batch B-263-635-014",
    "v": "60 units, best before 2 Jul",
    "s": "Store batch count",
    "t": "28 Jun 21:50"
   },
   {
    "f": "Price and cost",
    "v": "$4.71 / $2.12",
    "s": "Pricing system",
    "t": "31 May 12:00"
   },
   {
    "f": "Hourly sales",
    "v": "to 21:00 · 5 h out of stock today",
    "s": "POS · FreshRetailNet",
    "t": "28 Jun 21:02"
   },
   {
    "f": "Store position",
    "v": "None published for the 27 Jun close",
    "s": "Stock & Replenishment",
    "t": "—"
   }
  ],
  "opts": [
   {
    "d": "keep price",
    "p": "$4.71",
    "st": "allowed",
    "m": "55.0%",
    "r": "$282.60",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": [
     "L",
     "C",
     "H"
    ]
   },
   {
    "d": "10% off",
    "p": "$4.24",
    "st": "allowed",
    "m": "50.0%",
    "r": "$254.34",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "20% off",
    "p": "$3.77",
    "st": "allowed",
    "m": "43.7%",
    "r": "$226.08",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   },
   {
    "d": "30% off",
    "p": "$3.30",
    "st": "allowed",
    "m": "35.7%",
    "r": "$197.82",
    "lo": 0,
    "ce": 0,
    "hi": 0,
    "win": []
   }
  ],
  "rules": [
   [
    "Pass",
    "Batch count complete: 60 units, earliest best before 2 Jul"
   ],
   [
    "Held",
    "No store position for the 27 Jun close, so a markdown could sell stock replenishment needs"
   ]
  ],
  "why": "Accord needs the store’s published position to know whether a markdown would sell stock the store needs. None was published for store 263, SKU 635 from the 27 Jun close, so the case is held rather than treated as safe.",
  "rec": "Hold for review. Price it by hand, or wait for tomorrow’s position.",
  "btn": [
   "Review by hand",
   "Wait a night",
   "Ask Replenishment"
  ],
  "q": "hold",
  "owner": "Pricing"
 }
];
export const MD_COUNTS = {"hold": 18, "recommend": 5, "flip": 24, "guard": 32, "verify": 5, "margin": 8};
export const MD_TOTAL = 92;
