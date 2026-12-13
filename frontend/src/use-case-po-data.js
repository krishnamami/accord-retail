// The 30 PO lines that needed a person on the night of 28 June (release 20 serving run, wb02-r20).
// Generated from contextstudio/docs/mappings/wb02/page-lines-28jun.json; checked against the run by
// scripts/wb02/export_page_cases.py. Do not edit by hand.
export const PO_CASES = [
 {
  "key": "W2-SUP-20-0619/4",
  "name": "SUP-20 · PO 0619/4",
  "head": "PO W2-SUP-20-0619 · line 4 · SUP-20 · product 74",
  "ev": [
   {
    "f": "Purchase order",
    "v": "100 units, due 22 Jun 06:00",
    "s": "Supplier ERP",
    "t": "19 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "100 units for 22 Jun 06:00",
    "s": "EDI 855",
    "t": "19 Jun 12:14"
   },
   {
    "f": "Shipping notice",
    "v": "80 units, marked complete, dispatched 21 Jun 06:00",
    "s": "EDI 856",
    "t": "21 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:37",
    "s": "Carrier feed",
    "t": "22 Jun 04:47"
   },
   {
    "f": "DC receipt",
    "v": "80 scanned, 0 damaged",
    "s": "DC scan",
    "t": "22 Jun 04:58"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "14 vs 25"
   },
   {
    "id": 145,
    "text": "22 vs 30"
   },
   {
    "id": 182,
    "text": "27 vs 30"
   },
   {
    "id": 235,
    "text": "32 vs 35"
   },
   {
    "id": 263,
    "text": "30 vs 31"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "20 of 100 not received · 6 days late · 5 stores low",
  "title": "20 of 100 units not received, 6 days late",
  "metrics": [
   {
    "v": "100",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "80",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "20",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 100 for 22 Jun 06:00",
   "Shipped 80, marked complete",
   "Received 80",
   "20 owed · 5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (22 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "Supplier shipped short (kept for the Buyer)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: supplier shipped short; no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 18, 145, 182, 235 and 263 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier confirmed 100 units, then shipped 80 and marked the shipment complete. The DC received 80. The other 20 are 6 days late, and 5 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-10-0625/3",
  "name": "SUP-10 · PO 0625/3",
  "head": "PO W2-SUP-10-0625 · line 3 · SUP-10 · product 486",
  "ev": [
   {
    "f": "Purchase order",
    "v": "277 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "277 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 15:55"
   },
   {
    "f": "Shipping notice",
    "v": "222 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:19",
    "s": "Carrier feed",
    "t": "28 Jun 05:29"
   },
   {
    "f": "DC receipt",
    "v": "222 scanned, 0 damaged",
    "s": "DC scan",
    "t": "28 Jun 05:57"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "49 vs 58"
   },
   {
    "id": 182,
    "text": "72 vs 73"
   },
   {
    "id": 343,
    "text": "35 vs 52"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point; 2 with no published position",
  "fact": "55 of 277 not received · 16 hours late · 3 stores low",
  "title": "55 of 277 units not received, 16 hours late",
  "metrics": [
   {
    "v": "277",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "222",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "55",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "3 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 277 for 28 Jun 06:00",
   "Shipped 222, marked complete",
   "Received 222",
   "55 owed · 3 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (28 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "3 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "Supplier shipped short (kept for the Buyer)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: supplier shipped short; no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 145, 182 and 343 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier confirmed 277 units, then shipped 222 and marked the shipment complete. The DC received 222. The other 55 are 16 hours late, and 3 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-20-0620/4",
  "name": "SUP-20 · PO 0620/4",
  "head": "PO W2-SUP-20-0620 · line 4 · SUP-20 · product 74",
  "ev": [
   {
    "f": "Purchase order",
    "v": "103 units, due 23 Jun 06:00",
    "s": "Supplier ERP",
    "t": "20 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "103 units for 23 Jun 06:00",
    "s": "EDI 855",
    "t": "20 Jun 14:40"
   },
   {
    "f": "Shipping notice",
    "v": "62 units, dispatched 22 Jun 06:00",
    "s": "EDI 856",
    "t": "22 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:01",
    "s": "Carrier feed",
    "t": "23 Jun 05:11"
   },
   {
    "f": "DC receipt",
    "v": "62 scanned, 0 damaged",
    "s": "DC scan",
    "t": "23 Jun 05:39"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "14 vs 25"
   },
   {
    "id": 145,
    "text": "22 vs 30"
   },
   {
    "id": 182,
    "text": "27 vs 30"
   },
   {
    "id": 235,
    "text": "32 vs 35"
   },
   {
    "id": 263,
    "text": "30 vs 31"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "41 of 103 not received · 5 days late · 5 stores low",
  "title": "41 of 103 units not received, 5 days late",
  "metrics": [
   {
    "v": "103",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "62",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "41",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 103 for 23 Jun 06:00",
   "Shipped 62, rest not notified",
   "Received 62",
   "41 owed · 5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (23 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 18, 145, 182, 235 and 263 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier shipped 62 of 103 units and has sent no shipping notice for the other 41. The DC received the 62. The line is 5 days late, and 5 of the 10 stores it was ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-20-0621/1",
  "name": "SUP-20 · PO 0621/1",
  "head": "PO W2-SUP-20-0621 · line 1 · SUP-20 · product 21",
  "ev": [
   {
    "f": "Purchase order",
    "v": "178 units, due 24 Jun 06:00",
    "s": "Supplier ERP",
    "t": "21 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "178 units for 24 Jun 06:00",
    "s": "EDI 855",
    "t": "21 Jun 15:43"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "13 vs 38"
   },
   {
    "id": 118,
    "text": "0 vs 38"
   },
   {
    "id": 182,
    "text": "10 vs 39"
   },
   {
    "id": 343,
    "text": "11 vs 25"
   },
   {
    "id": 555,
    "text": "18 vs 33"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "178 of 178 not received · 4 days late · 5 stores low",
  "title": "178 of 178 units not received, 4 days late",
  "metrics": [
   {
    "v": "178",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "0",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "178",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 178 for 24 Jun 06:00",
   "No shipping notice",
   "Nothing received",
   "178 owed · 5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (24 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 18, 118, 182, 343 and 555 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier confirmed 178 units for 24 Jun 06:00, but no shipping notice has arrived and nothing has reached the DC. The line is 4 days late, and 5 of the 10 stores it was ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-20-0622/2",
  "name": "SUP-20 · PO 0622/2",
  "head": "PO W2-SUP-20-0622 · line 2 · SUP-20 · product 26",
  "ev": [
   {
    "f": "Purchase order",
    "v": "79 units, due 25 Jun 06:00",
    "s": "Supplier ERP",
    "t": "22 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "79 units for 25 Jun 06:00",
    "s": "EDI 855",
    "t": "22 Jun 14:47"
   },
   {
    "f": "Shipping notice 1",
    "v": "47 units, dispatched 24 Jun 06:00",
    "s": "EDI 856",
    "t": "24 Jun 06:20"
   },
   {
    "f": "Shipping notice 2",
    "v": "32 units, marked complete, dispatched 24 Jun 12:00",
    "s": "EDI 856",
    "t": "24 Jun 12:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:51",
    "s": "Carrier feed",
    "t": "25 Jun 06:01"
   },
   {
    "f": "DC receipt",
    "v": "47 scanned, 0 damaged",
    "s": "DC scan",
    "t": "25 Jun 06:34"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "3 vs 22"
   },
   {
    "id": 118,
    "text": "20 vs 21"
   },
   {
    "id": 151,
    "text": "16 vs 17"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point",
  "fact": "32 of 79 not received · 3 days late · 3 stores low",
  "title": "32 of 79 units not received, 3 days late",
  "metrics": [
   {
    "v": "79",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "47",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "32",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "3 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 79 for 25 Jun 06:00",
   "Shipped in 2 parts",
   "Received 47; part 2 not received",
   "32 owed · 3 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (25 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "3 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No carrier update for 12 hours (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no carrier update for 12 hours.",
  "rec": "Decide how to cover stores 18, 118 and 151 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier shipped 79 units in 2 parts. The DC received the first 47. The carrier reported the other 32 as arrived, but the DC has no receipt and there has been no update for over 12 hours. The line is 3 days late, and 3 stores are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-20-0623/4",
  "name": "SUP-20 · PO 0623/4",
  "head": "PO W2-SUP-20-0623 · line 4 · SUP-20 · product 74",
  "ev": [
   {
    "f": "Purchase order",
    "v": "109 units, due 26 Jun 06:00",
    "s": "Supplier ERP",
    "t": "23 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "109 units for 26 Jun 06:00",
    "s": "EDI 855",
    "t": "23 Jun 11:38"
   },
   {
    "f": "Shipping notice",
    "v": "65 units, dispatched 25 Jun 06:00",
    "s": "EDI 856",
    "t": "25 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:34",
    "s": "Carrier feed",
    "t": "26 Jun 05:44"
   },
   {
    "f": "DC receipt",
    "v": "65 scanned, 0 damaged",
    "s": "DC scan",
    "t": "26 Jun 06:18"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "14 vs 25"
   },
   {
    "id": 145,
    "text": "22 vs 30"
   },
   {
    "id": 182,
    "text": "27 vs 30"
   },
   {
    "id": 235,
    "text": "32 vs 35"
   },
   {
    "id": 263,
    "text": "30 vs 31"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "44 of 109 not received · 2 days late · 5 stores low",
  "title": "44 of 109 units not received, 2 days late",
  "metrics": [
   {
    "v": "109",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "65",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "44",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 109 for 26 Jun 06:00",
   "Shipped 65, rest not notified",
   "Received 65",
   "44 owed · 5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (26 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 18, 145, 182, 235 and 263 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier shipped 65 of 109 units and has sent no shipping notice for the other 44. The DC received the 65. The line is 2 days late, and 5 of the 10 stores it was ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-20-0625/4",
  "name": "SUP-20 · PO 0625/4",
  "head": "PO W2-SUP-20-0625 · line 4 · SUP-20 · product 74",
  "ev": [
   {
    "f": "Purchase order",
    "v": "109 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "109 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 13:44"
   },
   {
    "f": "Shipping notice",
    "v": "109 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 29 Jun 09:04",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "14 vs 25"
   },
   {
    "id": 145,
    "text": "22 vs 30"
   },
   {
    "id": 182,
    "text": "27 vs 30"
   },
   {
    "id": 235,
    "text": "32 vs 35"
   },
   {
    "id": 263,
    "text": "30 vs 31"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "109 in transit · 16 hours late · 5 stores low",
  "title": "109 units still on the road, 16 hours late",
  "metrics": [
   {
    "v": "109",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "109",
    "l": "Shipped",
    "w": false
   },
   {
    "v": "29 Jun 09:04",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 109 for 28 Jun 06:00",
   "Shipped all 109",
   "Carrier: now 29 Jun 09:04",
   "Late · 5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (28 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 18, 145, 182, 235 and 263 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "All 109 units shipped, but they were due at the DC on 28 Jun 06:00 and the carrier now expects them on 29 Jun 09:04. 5 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-30-0620/1",
  "name": "SUP-30 · PO 0620/1",
  "head": "PO W2-SUP-30-0620 · line 1 · SUP-30 · product 536",
  "ev": [
   {
    "f": "Purchase order",
    "v": "148 units, due 23 Jun 06:00",
    "s": "Supplier ERP",
    "t": "20 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "148 units for 23 Jun 06:00",
    "s": "EDI 855",
    "t": "20 Jun 14:19"
   }
  ],
  "stores": [
   {
    "id": 151,
    "text": "10 vs 14"
   },
   {
    "id": 343,
    "text": "17 vs 17"
   },
   {
    "id": 555,
    "text": "14 vs 14"
   },
   {
    "id": 556,
    "text": "12 vs 14"
   }
  ],
  "storesNote": "4 of 10 stores at or below reorder point",
  "fact": "148 of 148 not received · 5 days late · 4 stores low",
  "title": "148 of 148 units not received, 5 days late",
  "metrics": [
   {
    "v": "148",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "0",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "148",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "4 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 148 for 23 Jun 06:00",
   "No shipping notice",
   "Nothing received",
   "148 owed · 4 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (23 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "4 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 151, 343, 555 and 556 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier confirmed 148 units for 23 Jun 06:00, but no shipping notice has arrived and nothing has reached the DC. The line is 5 days late, and 4 of the 10 stores it was ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-40-0625/1",
  "name": "SUP-40 · PO 0625/1",
  "head": "PO W2-SUP-40-0625 · line 1 · SUP-40 · product 16",
  "ev": [
   {
    "f": "Purchase order",
    "v": "72 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "72 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 11:39"
   },
   {
    "f": "Shipping notice",
    "v": "72 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 29 Jun 14:14",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "11 vs 22"
   },
   {
    "id": 145,
    "text": "0 vs 14"
   },
   {
    "id": 182,
    "text": "8 vs 19"
   },
   {
    "id": 235,
    "text": "20 vs 22"
   },
   {
    "id": 263,
    "text": "15 vs 27"
   },
   {
    "id": 343,
    "text": "13 vs 18"
   },
   {
    "id": 555,
    "text": "12 vs 18"
   },
   {
    "id": 556,
    "text": "15 vs 15"
   }
  ],
  "storesNote": "8 of 10 stores at or below reorder point",
  "fact": "72 in transit · 16 hours late · 8 stores low",
  "title": "72 units still on the road, 16 hours late",
  "metrics": [
   {
    "v": "72",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "72",
    "l": "Shipped",
    "w": false
   },
   {
    "v": "29 Jun 14:14",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "8 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 72 for 28 Jun 06:00",
   "Shipped all 72",
   "Carrier: now 29 Jun 14:14",
   "Late · 8 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (28 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "8 of 10 stores at or below reorder point (27 June close)"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 118, 145, 182, 235, 263, 343, 555 and 556 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "All 72 units shipped, but they were due at the DC on 28 Jun 06:00 and the carrier now expects them on 29 Jun 14:14. 8 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-40-0625/3",
  "name": "SUP-40 · PO 0625/3",
  "head": "PO W2-SUP-40-0625 · line 3 · SUP-40 · product 108",
  "ev": [
   {
    "f": "Purchase order",
    "v": "94 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "94 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 11:44"
   },
   {
    "f": "Shipping notice",
    "v": "94 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 30 Jun 03:44",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "10 vs 35"
   },
   {
    "id": 145,
    "text": "29 vs 31"
   },
   {
    "id": 263,
    "text": "35 vs 42"
   },
   {
    "id": 555,
    "text": "32 vs 41"
   }
  ],
  "storesNote": "4 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "94 in transit · 16 hours late · 4 stores low",
  "title": "94 units still on the road, 16 hours late",
  "metrics": [
   {
    "v": "94",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "94",
    "l": "Shipped",
    "w": false
   },
   {
    "v": "30 Jun 03:44",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "4 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 94 for 28 Jun 06:00",
   "Shipped all 94",
   "Carrier: now 30 Jun 03:44",
   "Late · 4 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (28 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "4 of 10 stores at or below reorder point (27 June close)"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 118, 145, 263 and 555 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "All 94 units shipped, but they were due at the DC on 28 Jun 06:00 and the carrier now expects them on 30 Jun 03:44. 4 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-60-0619/3",
  "name": "SUP-60 · PO 0619/3",
  "head": "PO W2-SUP-60-0619 · line 3 · SUP-60 · product 296",
  "ev": [
   {
    "f": "Purchase order",
    "v": "82 units, due 22 Jun 06:00",
    "s": "Supplier ERP",
    "t": "19 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "82 units for 22 Jun 06:00",
    "s": "EDI 855",
    "t": "19 Jun 13:54"
   },
   {
    "f": "Shipping notice",
    "v": "49 units, dispatched 21 Jun 06:00",
    "s": "EDI 856",
    "t": "21 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:45",
    "s": "Carrier feed",
    "t": "22 Jun 05:55"
   },
   {
    "f": "DC receipt",
    "v": "49 scanned, 0 damaged",
    "s": "DC scan",
    "t": "22 Jun 06:22"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "16 vs 18"
   },
   {
    "id": 145,
    "text": "6 vs 18"
   },
   {
    "id": 151,
    "text": "5 vs 8"
   },
   {
    "id": 235,
    "text": "16 vs 19"
   },
   {
    "id": 263,
    "text": "10 vs 13"
   },
   {
    "id": 343,
    "text": "11 vs 14"
   },
   {
    "id": 555,
    "text": "3 vs 10"
   },
   {
    "id": 556,
    "text": "9 vs 9"
   }
  ],
  "storesNote": "8 of 10 stores at or below reorder point",
  "fact": "33 of 82 not received · 6 days late · 8 stores low",
  "title": "33 of 82 units not received, 6 days late",
  "metrics": [
   {
    "v": "82",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "49",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "33",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "8 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 82 for 22 Jun 06:00",
   "Shipped 49, rest not notified",
   "Received 49",
   "33 owed · 8 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (22 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "8 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No shipping notice covers the units still owed (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no shipping notice covers the units still owed.",
  "rec": "Decide how to cover stores 118, 145, 151, 235, 263, 343, 555 and 556 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier shipped 49 of 82 units and has sent no shipping notice for the other 33. The DC received the 49. The line is 6 days late, and 8 of the 10 stores it was ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-60-0624/6",
  "name": "SUP-60 · PO 0624/6",
  "head": "PO W2-SUP-60-0624 · line 6 · SUP-60 · product 424",
  "ev": [
   {
    "f": "Purchase order",
    "v": "49 units, due 27 Jun 06:00",
    "s": "Supplier ERP",
    "t": "24 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "49 units for 27 Jun 06:00",
    "s": "EDI 855",
    "t": "24 Jun 15:28"
   },
   {
    "f": "Shipping notice 1",
    "v": "29 units, dispatched 26 Jun 06:00",
    "s": "EDI 856",
    "t": "26 Jun 06:20"
   },
   {
    "f": "Shipping notice 2",
    "v": "20 units, marked complete, dispatched 26 Jun 12:00",
    "s": "EDI 856",
    "t": "26 Jun 12:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:30",
    "s": "Carrier feed",
    "t": "27 Jun 05:40"
   },
   {
    "f": "DC receipt",
    "v": "29 scanned, 0 damaged",
    "s": "DC scan",
    "t": "27 Jun 05:49"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "15 vs 16"
   },
   {
    "id": 556,
    "text": "16 vs 17"
   }
  ],
  "storesNote": "2 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "20 of 49 not received · 1 day late · 2 stores low",
  "title": "20 of 49 units not received, 1 day late",
  "metrics": [
   {
    "v": "49",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29",
    "l": "Received at DC",
    "w": false
   },
   {
    "v": "20",
    "l": "Still owed",
    "w": true
   },
   {
    "v": "2 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 49 for 27 Jun 06:00",
   "Shipped in 2 parts",
   "Received 29; part 2 not received",
   "20 owed · 2 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (27 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "2 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Fired",
    "No carrier update for 12 hours (kept for the Buyer)"
   ]
  ],
  "also": "Buyer: no carrier update for 12 hours.",
  "rec": "Decide how to cover stores 145 and 556 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "The supplier shipped 49 units in 2 parts. The DC received the first 29. The carrier reported the other 20 as arrived, but the DC has no receipt and there has been no update for over 12 hours. The line is 1 day late, and 2 stores are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-60-0625/7",
  "name": "SUP-60 · PO 0625/7",
  "head": "PO W2-SUP-60-0625 · line 7 · SUP-60 · product 634",
  "ev": [
   {
    "f": "Purchase order",
    "v": "64 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "64 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 11:11"
   },
   {
    "f": "Shipping notice",
    "v": "64 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 29 Jun 05:05",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "7 vs 12"
   },
   {
    "id": 235,
    "text": "13 vs 14"
   },
   {
    "id": 343,
    "text": "8 vs 12"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point",
  "fact": "64 in transit · 16 hours late · 3 stores low",
  "title": "64 units still on the road, 16 hours late",
  "metrics": [
   {
    "v": "64",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "64",
    "l": "Shipped",
    "w": false
   },
   {
    "v": "29 Jun 05:05",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "3 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed 64 for 28 Jun 06:00",
   "Shipped all 64",
   "Carrier: now 29 Jun 05:05",
   "Late · 3 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Past the confirmed date (28 Jun 06:00) with units still owed"
   ],
   [
    "Fired",
    "3 of 10 stores at or below reorder point (27 June close)"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 145, 235 and 343 until the units arrive.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check shows whether the units arrived.",
  "q": "late",
  "why": "All 64 units shipped, but they were due at the DC on 28 Jun 06:00 and the carrier now expects them on 29 Jun 05:05. 3 of the 10 stores they were ordered for are at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "6"
 },
 {
  "key": "W2-SUP-10-0626/1",
  "name": "SUP-10 · PO 0626/1",
  "head": "PO W2-SUP-10-0626 · line 1 · SUP-10 · product 6",
  "ev": [
   {
    "f": "Purchase order",
    "v": "188 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "188 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 14:05"
   },
   {
    "f": "Shipping notice",
    "v": "188 units, marked complete, dispatched 28 Jun 06:00",
    "s": "EDI 856",
    "t": "28 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 30 Jun 17:43",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "12 vs 25"
   },
   {
    "id": 151,
    "text": "14 vs 15"
   },
   {
    "id": 263,
    "text": "11 vs 16"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "188 units now due 30 Jun 17:43 · 3 stores low",
  "title": "188 units will arrive after the promised 29 Jun 06:00",
  "metrics": [
   {
    "v": "188",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29 Jun 06:00",
    "l": "Confirmed for",
    "w": false
   },
   {
    "v": "30 Jun 17:43",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "3 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed for 29 Jun 06:00",
   "Shipped all 188",
   "Carrier: now 30 Jun 17:43",
   "3 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Carrier’s expected arrival is after the confirmed date"
   ],
   [
    "Fired",
    "3 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Pass",
    "Not past the confirmed date yet"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 118, 151 and 263 until 30 Jun 17:43.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check uses the carrier’s latest arrival time.",
  "q": "eta",
  "why": "All 188 units shipped on time, due 29 Jun 06:00. At 18:00 on 28 June the carrier moved arrival to 30 Jun 17:43. 3 of the 10 stores they were ordered for are already at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "12"
 },
 {
  "key": "W2-SUP-40-0626/5",
  "name": "SUP-40 · PO 0626/5",
  "head": "PO W2-SUP-40-0626 · line 5 · SUP-40 · product 411",
  "ev": [
   {
    "f": "Purchase order",
    "v": "121 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "121 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 15:17"
   },
   {
    "f": "Shipping notice 1",
    "v": "73 units, dispatched 28 Jun 06:00",
    "s": "EDI 856",
    "t": "28 Jun 06:20"
   },
   {
    "f": "Shipping notice 2",
    "v": "48 units, marked complete, dispatched 28 Jun 12:00",
    "s": "EDI 856",
    "t": "28 Jun 12:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 29 Jun 22:39",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "0 vs 11"
   },
   {
    "id": 145,
    "text": "15 vs 17"
   },
   {
    "id": 235,
    "text": "10 vs 15"
   },
   {
    "id": 263,
    "text": "7 vs 13"
   },
   {
    "id": 555,
    "text": "6 vs 14"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "48 units now due 29 Jun 22:39 · 5 stores low",
  "title": "48 units will arrive after the promised 29 Jun 06:00",
  "metrics": [
   {
    "v": "121",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29 Jun 06:00",
    "l": "Confirmed for",
    "w": false
   },
   {
    "v": "29 Jun 22:39",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "5 of 10",
    "l": "Stores at or below reorder point",
    "w": true
   }
  ],
  "path": [
   "Confirmed for 29 Jun 06:00",
   "Shipped in 2 parts",
   "Carrier: now 29 Jun 22:39",
   "5 stores low",
   "Replenishment Lead"
  ],
  "rules": [
   [
    "Fired",
    "Carrier’s expected arrival is after the confirmed date"
   ],
   [
    "Fired",
    "5 of 10 stores at or below reorder point (27 June close)"
   ],
   [
    "Pass",
    "Not past the confirmed date yet"
   ]
  ],
  "also": "",
  "rec": "Decide how to cover stores 118, 145, 235, 263 and 555 until 29 Jun 22:39.",
  "btn": [
   "Plan store cover",
   "Accept the wait",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check uses the carrier’s latest arrival time.",
  "q": "eta",
  "why": "The supplier shipped 121 units in two parts. The first 73 are due on time; at 18:00 on 28 June the carrier moved the other 48 to 29 Jun 22:39. 5 of the 10 stores they were ordered for are already at or below their reorder point.",
  "owner": "Replenishment Lead",
  "rule": "12"
 },
 {
  "key": "W2-SUP-20-0622/11",
  "name": "SUP-20 · PO 0622/11",
  "head": "PO W2-SUP-20-0622 · line 11 · SUP-20 · product 554",
  "ev": [
   {
    "f": "Purchase order",
    "v": "117 units, due 25 Jun 06:00",
    "s": "Supplier ERP",
    "t": "22 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "117 units for 25 Jun 06:00",
    "s": "EDI 855",
    "t": "22 Jun 11:17"
   },
   {
    "f": "Shipping notice",
    "v": "117 units, marked complete, dispatched 24 Jun 06:00",
    "s": "EDI 856",
    "t": "24 Jun 06:20"
   },
   {
    "f": "Shipping notice",
    "v": "94 units, marked complete, dispatched 24 Jun 06:00",
    "s": "EDI 856",
    "t": "24 Jun 07:00"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:34",
    "s": "Carrier feed",
    "t": "25 Jun 04:44"
   },
   {
    "f": "DC receipt",
    "v": "117 scanned, 0 damaged",
    "s": "DC scan",
    "t": "25 Jun 05:17"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "5 vs 20"
   },
   {
    "id": 145,
    "text": "0 vs 12"
   },
   {
    "id": 151,
    "text": "9 vs 20"
   },
   {
    "id": 182,
    "text": "9 vs 16"
   },
   {
    "id": 343,
    "text": "16 vs 21"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "Two shipping notices: 117 vs 94",
  "title": "Two versions of the same shipping notice: 117 and 94 units",
  "metrics": [
   {
    "v": "117",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "117",
    "l": "Notice, version A",
    "w": false
   },
   {
    "v": "94",
    "l": "Notice, version B",
    "w": true
   },
   {
    "v": "117",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Confirmed 117",
   "Notice says 117",
   "Same notice says 94",
   "DC received 117",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "Two versions of one shipping notice disagree (117 vs 94)"
   ],
   [
    "Held",
    "The line is not closed until the records agree"
   ]
  ],
  "rec": "Ask SUP-20 which shipping notice is right, then close the line.",
  "btn": [
   "Ask the supplier",
   "Close with DC count",
   "Escalate"
  ],
  "also": "",
  "follow": "The line closes once the records agree.",
  "q": "evidence",
  "why": "The supplier sent the same shipping notice twice with different quantities, 117 and 94. The DC received 117. The line stays open until the supplier confirms which notice is right.",
  "owner": "Buyer",
  "rule": "3"
 },
 {
  "key": "W2-SUP-20-0625/13",
  "name": "SUP-20 · PO 0625/13",
  "head": "PO W2-SUP-20-0625 · line 13 · SUP-20 · product 806",
  "ev": [
   {
    "f": "Purchase order",
    "v": "93 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "93 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 11:13"
   },
   {
    "f": "Shipping notice",
    "v": "93 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:46",
    "s": "Carrier feed",
    "t": "28 Jun 04:56"
   },
   {
    "f": "DC receipt",
    "v": "93 scanned, 0 damaged",
    "s": "DC scan",
    "t": "28 Jun 05:29"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "17 vs 28"
   },
   {
    "id": 151,
    "text": "21 vs 25"
   },
   {
    "id": 555,
    "text": "18 vs 21"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point",
  "fact": "Received 27 Jun 04:00, dispatched 27 Jun 06:00",
  "title": "The DC receipt is time-stamped before the goods were dispatched",
  "metrics": [
   {
    "v": "93",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "27 Jun 06:00",
    "l": "Supplier dispatched",
    "w": false
   },
   {
    "v": "27 Jun 04:00",
    "l": "DC receipt time",
    "w": true
   },
   {
    "v": "93",
    "l": "Units received",
    "w": false
   }
  ],
  "path": [
   "Confirmed 93",
   "Dispatched 27 Jun 06:00",
   "Received 27 Jun 04:00",
   "Times don’t add up",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "DC receipt is earlier than dispatch"
   ],
   [
    "Held",
    "The line is not closed until the records agree"
   ]
  ],
  "rec": "Check with the DC and SUP-20 which time is wrong, then close the line.",
  "btn": [
   "Ask the supplier",
   "Ask the DC",
   "Escalate"
  ],
  "also": "",
  "follow": "The line closes once the records agree.",
  "q": "evidence",
  "why": "The DC scan says the 93 units were received at 27 Jun 04:00, but the supplier’s shipping notice says they were dispatched at 27 Jun 06:00, two hours later. One of the records is wrong, so the line stays open until it is checked.",
  "owner": "Buyer",
  "rule": "3"
 },
 {
  "key": "W2-SUP-60-0619/6",
  "name": "SUP-60 · PO 0619/6",
  "head": "PO W2-SUP-60-0619 · line 6 · SUP-60 · product 424",
  "ev": [
   {
    "f": "Purchase order",
    "v": "43 units, due 22 Jun 06:00",
    "s": "Supplier ERP",
    "t": "19 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "43 units for 22 Jun 06:00",
    "s": "EDI 855",
    "t": "19 Jun 15:25"
   },
   {
    "f": "Shipping notice",
    "v": "43 units, marked complete, dispatched 21 Jun 06:00",
    "s": "EDI 856",
    "t": "21 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:59",
    "s": "Carrier feed",
    "t": "22 Jun 05:09"
   },
   {
    "f": "DC receipt",
    "v": "43 scanned, 0 damaged",
    "s": "DC scan",
    "t": "22 Jun 05:39"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "15 vs 16"
   },
   {
    "id": 556,
    "text": "16 vs 17"
   }
  ],
  "storesNote": "2 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "Received 21 Jun 04:00, dispatched 21 Jun 06:00",
  "title": "The DC receipt is time-stamped before the goods were dispatched",
  "metrics": [
   {
    "v": "43",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "21 Jun 06:00",
    "l": "Supplier dispatched",
    "w": false
   },
   {
    "v": "21 Jun 04:00",
    "l": "DC receipt time",
    "w": true
   },
   {
    "v": "43",
    "l": "Units received",
    "w": false
   }
  ],
  "path": [
   "Confirmed 43",
   "Dispatched 21 Jun 06:00",
   "Received 21 Jun 04:00",
   "Times don’t add up",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "DC receipt is earlier than dispatch"
   ],
   [
    "Held",
    "The line is not closed until the records agree"
   ]
  ],
  "rec": "Check with the DC and SUP-60 which time is wrong, then close the line.",
  "btn": [
   "Ask the supplier",
   "Ask the DC",
   "Escalate"
  ],
  "also": "",
  "follow": "The line closes once the records agree.",
  "q": "evidence",
  "why": "The DC scan says the 43 units were received at 21 Jun 04:00, but the supplier’s shipping notice says they were dispatched at 21 Jun 06:00, two hours later. One of the records is wrong, so the line stays open until it is checked.",
  "owner": "Buyer",
  "rule": "3"
 },
 {
  "key": "W2-SUP-60-0619/9",
  "name": "SUP-60 · PO 0619/9",
  "head": "PO W2-SUP-60-0619 · line 9 · SUP-60 · product 638",
  "ev": [
   {
    "f": "Purchase order",
    "v": "118 units, due 22 Jun 06:00",
    "s": "Supplier ERP",
    "t": "19 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "118 units for 22 Jun 06:00",
    "s": "EDI 855",
    "t": "19 Jun 12:20"
   },
   {
    "f": "Shipping notice",
    "v": "118 units, marked complete, dispatched 21 Jun 06:00",
    "s": "EDI 856",
    "t": "21 Jun 06:20"
   },
   {
    "f": "Shipping notice",
    "v": "94 units, marked complete, dispatched 21 Jun 06:00",
    "s": "EDI 856",
    "t": "21 Jun 07:00"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:22",
    "s": "Carrier feed",
    "t": "22 Jun 05:32"
   },
   {
    "f": "DC receipt",
    "v": "118 scanned, 0 damaged",
    "s": "DC scan",
    "t": "22 Jun 05:48"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "33 vs 41"
   },
   {
    "id": 235,
    "text": "36 vs 42"
   },
   {
    "id": 343,
    "text": "26 vs 29"
   },
   {
    "id": 555,
    "text": "35 vs 41"
   }
  ],
  "storesNote": "4 of 10 stores at or below reorder point",
  "fact": "Two shipping notices: 118 vs 94",
  "title": "Two versions of the same shipping notice: 118 and 94 units",
  "metrics": [
   {
    "v": "118",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "118",
    "l": "Notice, version A",
    "w": false
   },
   {
    "v": "94",
    "l": "Notice, version B",
    "w": true
   },
   {
    "v": "118",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Confirmed 118",
   "Notice says 118",
   "Same notice says 94",
   "DC received 118",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "Two versions of one shipping notice disagree (118 vs 94)"
   ],
   [
    "Held",
    "The line is not closed until the records agree"
   ]
  ],
  "rec": "Ask SUP-60 which shipping notice is right, then close the line.",
  "btn": [
   "Ask the supplier",
   "Close with DC count",
   "Escalate"
  ],
  "also": "",
  "follow": "The line closes once the records agree.",
  "q": "evidence",
  "why": "The supplier sent the same shipping notice twice with different quantities, 118 and 94. The DC received 118. The line stays open until the supplier confirms which notice is right.",
  "owner": "Buyer",
  "rule": "3"
 },
 {
  "key": "W2-SUP-60-0621/3",
  "name": "SUP-60 · PO 0621/3",
  "head": "PO W2-SUP-60-0621 · line 3 · SUP-60 · product 296",
  "ev": [
   {
    "f": "Purchase order",
    "v": "85 units, due 24 Jun 06:00",
    "s": "Supplier ERP",
    "t": "21 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "85 units for 24 Jun 06:00",
    "s": "EDI 855",
    "t": "21 Jun 12:41"
   },
   {
    "f": "Shipping notice",
    "v": "85 units, marked complete, dispatched 23 Jun 06:00",
    "s": "EDI 856",
    "t": "23 Jun 06:20"
   },
   {
    "f": "Shipping notice",
    "v": "68 units, marked complete, dispatched 23 Jun 06:00",
    "s": "EDI 856",
    "t": "23 Jun 07:00"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:59",
    "s": "Carrier feed",
    "t": "24 Jun 05:09"
   },
   {
    "f": "DC receipt",
    "v": "85 scanned, 0 damaged",
    "s": "DC scan",
    "t": "24 Jun 05:22"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "16 vs 18"
   },
   {
    "id": 145,
    "text": "6 vs 18"
   },
   {
    "id": 151,
    "text": "5 vs 8"
   },
   {
    "id": 235,
    "text": "16 vs 19"
   },
   {
    "id": 263,
    "text": "10 vs 13"
   },
   {
    "id": 343,
    "text": "11 vs 14"
   },
   {
    "id": 555,
    "text": "3 vs 10"
   },
   {
    "id": 556,
    "text": "9 vs 9"
   }
  ],
  "storesNote": "8 of 10 stores at or below reorder point",
  "fact": "Two shipping notices: 85 vs 68",
  "title": "Two versions of the same shipping notice: 85 and 68 units",
  "metrics": [
   {
    "v": "85",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "85",
    "l": "Notice, version A",
    "w": false
   },
   {
    "v": "68",
    "l": "Notice, version B",
    "w": true
   },
   {
    "v": "85",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Confirmed 85",
   "Notice says 85",
   "Same notice says 68",
   "DC received 85",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "Two versions of one shipping notice disagree (85 vs 68)"
   ],
   [
    "Held",
    "The line is not closed until the records agree"
   ]
  ],
  "rec": "Ask SUP-60 which shipping notice is right, then close the line.",
  "btn": [
   "Ask the supplier",
   "Close with DC count",
   "Escalate"
  ],
  "also": "",
  "follow": "The line closes once the records agree.",
  "q": "evidence",
  "why": "The supplier sent the same shipping notice twice with different quantities, 85 and 68. The DC received 85. The line stays open until the supplier confirms which notice is right.",
  "owner": "Buyer",
  "rule": "3"
 },
 {
  "key": "W2-SUP-20-0620/1",
  "name": "SUP-20 · PO 0620/1",
  "head": "PO W2-SUP-20-0620 · line 1 · SUP-20 · product 21",
  "ev": [
   {
    "f": "Purchase order",
    "v": "170 units, due 23 Jun 06:00",
    "s": "Supplier ERP",
    "t": "20 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "170 units for 23 Jun 06:00",
    "s": "EDI 855",
    "t": "20 Jun 15:46"
   },
   {
    "f": "Shipping notice",
    "v": "170 units, marked complete, dispatched 22 Jun 06:00",
    "s": "EDI 856",
    "t": "22 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:53",
    "s": "Carrier feed",
    "t": "23 Jun 06:03"
   },
   {
    "f": "DC receipt",
    "v": "160 scanned, 0 damaged",
    "s": "DC scan",
    "t": "23 Jun 06:36"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "13 vs 38"
   },
   {
    "id": 118,
    "text": "0 vs 38"
   },
   {
    "id": 182,
    "text": "10 vs 39"
   },
   {
    "id": 343,
    "text": "11 vs 25"
   },
   {
    "id": 555,
    "text": "18 vs 33"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "Notice 170, counted 160 · 10 short",
  "title": "The shipping notice said 170, the DC counted 160",
  "metrics": [
   {
    "v": "170",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "170",
    "l": "Notice says shipped",
    "w": false
   },
   {
    "v": "160",
    "l": "DC counted",
    "w": true
   },
   {
    "v": "10 (6%)",
    "l": "Gap, limit 5%",
    "w": true
   }
  ],
  "path": [
   "Confirmed 170",
   "Notice: 170 shipped",
   "DC counted 160",
   "10 unaccounted for",
   "DC Operations"
  ],
  "rules": [
   [
    "Fired",
    "DC count is 6% off the shipping notice (limit 5%)"
   ],
   [
    "Held",
    "Lateness and store risk (5 stores low) are handled after the count"
   ]
  ],
  "also": "After the count: the line is late and 5 stores are at or below reorder point.",
  "rec": "Recount, or record the 10-unit shortage so it can be claimed from SUP-20.",
  "btn": [
   "Request recount",
   "Record shortage",
   "Escalate"
  ],
  "follow": "Once the count is settled, tomorrow night’s check handles the lateness.",
  "q": "receipt",
  "why": "The supplier says 170 units were shipped; the DC scanned 160. A 10-unit gap is 6% of the shipment, above the 5% limit. The count is settled first because it decides how many units the supplier still owes.",
  "owner": "DC Operations",
  "rule": "4"
 },
 {
  "key": "W2-SUP-20-0624/3",
  "name": "SUP-20 · PO 0624/3",
  "head": "PO W2-SUP-20-0624 · line 3 · SUP-20 · product 70",
  "ev": [
   {
    "f": "Purchase order",
    "v": "1158 units, due 27 Jun 06:00",
    "s": "Supplier ERP",
    "t": "24 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "1158 units for 27 Jun 06:00",
    "s": "EDI 855",
    "t": "24 Jun 13:03"
   },
   {
    "f": "Shipping notice",
    "v": "1158 units, marked complete, dispatched 26 Jun 06:00",
    "s": "EDI 856",
    "t": "26 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 04:48",
    "s": "Carrier feed",
    "t": "27 Jun 04:58"
   },
   {
    "f": "DC receipt",
    "v": "1089 scanned, 0 damaged",
    "s": "DC scan",
    "t": "27 Jun 05:12"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "187 vs 244"
   },
   {
    "id": 182,
    "text": "123 vs 289"
   },
   {
    "id": 235,
    "text": "247 vs 259"
   },
   {
    "id": 343,
    "text": "82 vs 236"
   }
  ],
  "storesNote": "4 of 10 stores at or below reorder point; 2 with no published position",
  "fact": "Notice 1,158, counted 1,089 · 69 short",
  "title": "The shipping notice said 1,158, the DC counted 1,089",
  "metrics": [
   {
    "v": "1,158",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "1,158",
    "l": "Notice says shipped",
    "w": false
   },
   {
    "v": "1,089",
    "l": "DC counted",
    "w": true
   },
   {
    "v": "69 (6%)",
    "l": "Gap, limit 5%",
    "w": true
   }
  ],
  "path": [
   "Confirmed 1,158",
   "Notice: 1,158 shipped",
   "DC counted 1,089",
   "69 unaccounted for",
   "DC Operations"
  ],
  "rules": [
   [
    "Fired",
    "DC count is 6% off the shipping notice (limit 5%)"
   ],
   [
    "Held",
    "Lateness and store risk (4 stores low) are handled after the count"
   ]
  ],
  "also": "After the count: the line is late and 4 stores are at or below reorder point.",
  "rec": "Recount, or record the 69-unit shortage so it can be claimed from SUP-20.",
  "btn": [
   "Request recount",
   "Record shortage",
   "Escalate"
  ],
  "follow": "Once the count is settled, tomorrow night’s check handles the lateness.",
  "q": "receipt",
  "why": "The supplier says 1,158 units were shipped; the DC scanned 1,089. A 69-unit gap is 6% of the shipment, above the 5% limit. The count is settled first because it decides how many units the supplier still owes.",
  "owner": "DC Operations",
  "rule": "4"
 },
 {
  "key": "W2-SUP-60-0622/10",
  "name": "SUP-60 · PO 0622/10",
  "head": "PO W2-SUP-60-0622 · line 10 · SUP-60 · product 717",
  "ev": [
   {
    "f": "Purchase order",
    "v": "128 units, due 25 Jun 06:00",
    "s": "Supplier ERP",
    "t": "22 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "128 units for 25 Jun 06:00",
    "s": "EDI 855",
    "t": "22 Jun 11:54"
   },
   {
    "f": "Shipping notice",
    "v": "128 units, marked complete, dispatched 24 Jun 06:00",
    "s": "EDI 856",
    "t": "24 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:38",
    "s": "Carrier feed",
    "t": "25 Jun 05:48"
   },
   {
    "f": "DC receipt",
    "v": "111 scanned, 0 damaged",
    "s": "DC scan",
    "t": "25 Jun 06:27"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "3 vs 15"
   },
   {
    "id": 118,
    "text": "0 vs 19"
   },
   {
    "id": 145,
    "text": "2 vs 15"
   },
   {
    "id": 151,
    "text": "0 vs 16"
   },
   {
    "id": 235,
    "text": "0 vs 17"
   },
   {
    "id": 555,
    "text": "15 vs 15"
   },
   {
    "id": 556,
    "text": "0 vs 11"
   }
  ],
  "storesNote": "7 of 10 stores at or below reorder point",
  "fact": "Notice 128, counted 111 · 17 short",
  "title": "The shipping notice said 128, the DC counted 111",
  "metrics": [
   {
    "v": "128",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "128",
    "l": "Notice says shipped",
    "w": false
   },
   {
    "v": "111",
    "l": "DC counted",
    "w": true
   },
   {
    "v": "17 (13%)",
    "l": "Gap, limit 5%",
    "w": true
   }
  ],
  "path": [
   "Confirmed 128",
   "Notice: 128 shipped",
   "DC counted 111",
   "17 unaccounted for",
   "DC Operations"
  ],
  "rules": [
   [
    "Fired",
    "DC count is 13% off the shipping notice (limit 5%)"
   ],
   [
    "Held",
    "Lateness and store risk (7 stores low) are handled after the count"
   ]
  ],
  "also": "After the count: the line is late and 7 stores are at or below reorder point.",
  "rec": "Recount, or record the 17-unit shortage so it can be claimed from SUP-60.",
  "btn": [
   "Request recount",
   "Record shortage",
   "Escalate"
  ],
  "follow": "Once the count is settled, tomorrow night’s check handles the lateness.",
  "q": "receipt",
  "why": "The supplier says 128 units were shipped; the DC scanned 111. A 17-unit gap is 13% of the shipment, above the 5% limit. The count is settled first because it decides how many units the supplier still owes.",
  "owner": "DC Operations",
  "rule": "4"
 },
 {
  "key": "W2-SUP-60-0623/6",
  "name": "SUP-60 · PO 0623/6",
  "head": "PO W2-SUP-60-0623 · line 6 · SUP-60 · product 424",
  "ev": [
   {
    "f": "Purchase order",
    "v": "47 units, due 26 Jun 06:00",
    "s": "Supplier ERP",
    "t": "23 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "47 units for 26 Jun 06:00",
    "s": "EDI 855",
    "t": "23 Jun 12:47"
   },
   {
    "f": "Shipping notice",
    "v": "47 units, marked complete, dispatched 25 Jun 06:00",
    "s": "EDI 856",
    "t": "25 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 26 Jun 05:12",
    "s": "Carrier feed",
    "t": "26 Jun 06:00"
   },
   {
    "f": "DC receipt",
    "v": "39 scanned, 0 damaged",
    "s": "DC scan",
    "t": "26 Jun 05:44"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "15 vs 16"
   },
   {
    "id": 556,
    "text": "16 vs 17"
   }
  ],
  "storesNote": "2 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "Notice 47, counted 39 · 8 short",
  "title": "The shipping notice said 47, the DC counted 39",
  "metrics": [
   {
    "v": "47",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "47",
    "l": "Notice says shipped",
    "w": false
   },
   {
    "v": "39",
    "l": "DC counted",
    "w": true
   },
   {
    "v": "8 (17%)",
    "l": "Gap, limit 5%",
    "w": true
   }
  ],
  "path": [
   "Confirmed 47",
   "Notice: 47 shipped",
   "DC counted 39",
   "8 unaccounted for",
   "DC Operations"
  ],
  "rules": [
   [
    "Fired",
    "DC count is 17% off the shipping notice (limit 5%)"
   ],
   [
    "Held",
    "Lateness and store risk (2 stores low) are handled after the count"
   ]
  ],
  "also": "After the count: the line is late and 2 stores are at or below reorder point.",
  "rec": "Recount, or record the 8-unit shortage so it can be claimed from SUP-60.",
  "btn": [
   "Request recount",
   "Record shortage",
   "Escalate"
  ],
  "follow": "Once the count is settled, tomorrow night’s check handles the lateness.",
  "q": "receipt",
  "why": "The supplier says 47 units were shipped; the DC scanned 39. A 8-unit gap is 17% of the shipment, above the 5% limit. The count is settled first because it decides how many units the supplier still owes.",
  "owner": "DC Operations",
  "rule": "4"
 },
 {
  "key": "W2-SUP-40-0623/4",
  "name": "SUP-40 · PO 0623/4",
  "head": "PO W2-SUP-40-0623 · line 4 · SUP-40 · product 200",
  "ev": [
   {
    "f": "Item mapping",
    "v": "SUP-40-00200 → product 200, from 28 Mar",
    "s": "Item master",
    "t": "28 Mar"
   },
   {
    "f": "Item mapping",
    "v": "SUP-40-00200 → product 6, 23 Jun only",
    "s": "Item master",
    "t": "22 Jun 12:00"
   },
   {
    "f": "Purchase order",
    "v": "112 units, due 26 Jun 06:00",
    "s": "Supplier ERP",
    "t": "23 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "112 units for 26 Jun 06:00",
    "s": "EDI 855",
    "t": "23 Jun 11:09"
   },
   {
    "f": "Shipping notice",
    "v": "112 units, marked complete, dispatched 25 Jun 06:00",
    "s": "EDI 856",
    "t": "25 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:29",
    "s": "Carrier feed",
    "t": "26 Jun 05:39"
   },
   {
    "f": "DC receipt",
    "v": "112 scanned, 0 damaged",
    "s": "DC scan",
    "t": "26 Jun 06:19"
   }
  ],
  "stores": [],
  "storesNote": "",
  "fact": "SUP-40-00200 → product 200 and 6",
  "title": "Supplier item SUP-40-00200 points to two products",
  "metrics": [
   {
    "v": "112",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "200",
    "l": "Product, since March",
    "w": false
   },
   {
    "v": "6",
    "l": "Product, added for 23 Jun",
    "w": true
   },
   {
    "v": "112",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Item code = product 200",
   "Also product 6 on 23 Jun",
   "Order placed 23 Jun",
   "Two matches",
   "Master Data"
  ],
  "rules": [
   [
    "Fired",
    "Supplier item matches two products on the order date"
   ],
   [
    "Held",
    "Nothing else is checked until the product is known"
   ]
  ],
  "also": "",
  "rec": "Confirm which product this line is for and fix the item mapping.",
  "btn": [
   "Fix the mapping",
   "Use product 200",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check runs the line against the chosen product.",
  "q": "item",
  "why": "Since March the supplier’s code SUP-40-00200 has meant product 200. A second mapping to product 6 was added for 23 June only, the day this order was placed. Until one is chosen, the units can’t be counted against the right product.",
  "owner": "Master Data",
  "rule": "2"
 },
 {
  "key": "W2-SUP-40-0625/5",
  "name": "SUP-40 · PO 0625/5",
  "head": "PO W2-SUP-40-0625 · line 5 · SUP-40 · product 411",
  "ev": [
   {
    "f": "Item mapping",
    "v": "SUP-40-00411 → product 411, from 28 Mar",
    "s": "Item master",
    "t": "28 Mar"
   },
   {
    "f": "Item mapping",
    "v": "SUP-40-00411 → product 6, 25 Jun only",
    "s": "Item master",
    "t": "24 Jun 12:00"
   },
   {
    "f": "Purchase order",
    "v": "117 units, due 28 Jun 06:00",
    "s": "Supplier ERP",
    "t": "25 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "117 units for 28 Jun 06:00",
    "s": "EDI 855",
    "t": "25 Jun 13:52"
   },
   {
    "f": "Shipping notice",
    "v": "117 units, marked complete, dispatched 27 Jun 06:00",
    "s": "EDI 856",
    "t": "27 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "arrived 05:23",
    "s": "Carrier feed",
    "t": "28 Jun 05:33"
   },
   {
    "f": "DC receipt",
    "v": "117 scanned, 0 damaged",
    "s": "DC scan",
    "t": "28 Jun 05:52"
   }
  ],
  "stores": [
   {
    "id": 118,
    "text": "0 vs 11"
   },
   {
    "id": 145,
    "text": "15 vs 17"
   },
   {
    "id": 235,
    "text": "10 vs 15"
   },
   {
    "id": 263,
    "text": "7 vs 13"
   },
   {
    "id": 555,
    "text": "6 vs 14"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point; 1 with no published position",
  "fact": "SUP-40-00411 → product 411 and 6",
  "title": "Supplier item SUP-40-00411 points to two products",
  "metrics": [
   {
    "v": "117",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "411",
    "l": "Product, since March",
    "w": false
   },
   {
    "v": "6",
    "l": "Product, added for 25 Jun",
    "w": true
   },
   {
    "v": "117",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Item code = product 411",
   "Also product 6 on 25 Jun",
   "Order placed 25 Jun",
   "Two matches",
   "Master Data"
  ],
  "rules": [
   [
    "Fired",
    "Supplier item matches two products on the order date"
   ],
   [
    "Held",
    "Nothing else is checked until the product is known"
   ]
  ],
  "also": "",
  "rec": "Confirm which product this line is for and fix the item mapping.",
  "btn": [
   "Fix the mapping",
   "Use product 411",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check runs the line against the chosen product.",
  "q": "item",
  "why": "Since March the supplier’s code SUP-40-00411 has meant product 411. A second mapping to product 6 was added for 25 June only, the day this order was placed. Until one is chosen, the units can’t be counted against the right product.",
  "owner": "Master Data",
  "rule": "2"
 },
 {
  "key": "W2-SUP-60-0626/7",
  "name": "SUP-60 · PO 0626/7",
  "head": "PO W2-SUP-60-0626 · line 7 · SUP-60 · product 634",
  "ev": [
   {
    "f": "Item mapping",
    "v": "SUP-60-00634 → product 634, from 28 Mar",
    "s": "Item master",
    "t": "28 Mar"
   },
   {
    "f": "Item mapping",
    "v": "SUP-60-00634 → product 6, 26 Jun only",
    "s": "Item master",
    "t": "25 Jun 12:00"
   },
   {
    "f": "Purchase order",
    "v": "63 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "63 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 11:10"
   },
   {
    "f": "Shipping notice",
    "v": "63 units, marked complete, dispatched 28 Jun 06:00",
    "s": "EDI 856",
    "t": "28 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 29 Jun 04:57",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [
   {
    "id": 145,
    "text": "7 vs 12"
   },
   {
    "id": 235,
    "text": "13 vs 14"
   },
   {
    "id": 343,
    "text": "8 vs 12"
   }
  ],
  "storesNote": "3 of 10 stores at or below reorder point",
  "fact": "SUP-60-00634 → product 634 and 6",
  "title": "Supplier item SUP-60-00634 points to two products",
  "metrics": [
   {
    "v": "63",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "634",
    "l": "Product, since March",
    "w": false
   },
   {
    "v": "6",
    "l": "Product, added for 26 Jun",
    "w": true
   },
   {
    "v": "—",
    "l": "DC received",
    "w": false
   }
  ],
  "path": [
   "Item code = product 634",
   "Also product 6 on 26 Jun",
   "Order placed 26 Jun",
   "Two matches",
   "Master Data"
  ],
  "rules": [
   [
    "Fired",
    "Supplier item matches two products on the order date"
   ],
   [
    "Held",
    "Nothing else is checked until the product is known"
   ]
  ],
  "also": "",
  "rec": "Confirm which product this line is for and fix the item mapping.",
  "btn": [
   "Fix the mapping",
   "Use product 634",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check runs the line against the chosen product.",
  "q": "item",
  "why": "Since March the supplier’s code SUP-60-00634 has meant product 634. A second mapping to product 6 was added for 26 June only, the day this order was placed. Until one is chosen, the units can’t be counted against the right product.",
  "owner": "Master Data",
  "rule": "2"
 },
 {
  "key": "W2-SUP-10-0626/2",
  "name": "SUP-10 · PO 0626/2",
  "head": "PO W2-SUP-10-0626 · line 2 · SUP-10 · product 122",
  "ev": [
   {
    "f": "Purchase order",
    "v": "735 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "735 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 12:17"
   },
   {
    "f": "Shipping notice",
    "v": "735 units, marked complete, dispatched 28 Jun 06:00",
    "s": "EDI 856",
    "t": "28 Jun 06:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 30 Jun 12:00",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   },
   {
    "f": "Store split",
    "v": "None recorded",
    "s": "Supplier ERP",
    "t": "—"
   }
  ],
  "stores": [],
  "storesNote": "",
  "fact": "Now due 30 Jun 12:00 · stores unknown",
  "title": "735 units now due 30 Jun 12:00, and no record of which stores need them",
  "metrics": [
   {
    "v": "735",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29 Jun 06:00",
    "l": "Confirmed for",
    "w": false
   },
   {
    "v": "30 Jun 12:00",
    "l": "Carrier now expects",
    "w": true
   },
   {
    "v": "Unknown",
    "l": "Stores at risk",
    "w": true
   }
  ],
  "path": [
   "Confirmed for 29 Jun 06:00",
   "Shipped all 735",
   "Carrier: now 30 Jun 12:00",
   "No store split on file",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "Carrier’s expected arrival is after the confirmed date"
   ],
   [
    "Held",
    "Store risk can’t be checked, so it is not escalated or treated as safe"
   ]
  ],
  "rec": "Chase SUP-10 for a confirmed new date. Marked “store exposure unknown”.",
  "also": "",
  "btn": [
   "Mark as chased",
   "Reassign",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check uses the supplier’s answer.",
  "q": "chase",
  "why": "The carrier moved arrival from 29 Jun 06:00 to 30 Jun 12:00. This line has no record of which stores it was ordered for, so Accord can’t check whether a store is low. It isn’t treated as safe: the case is marked “store exposure unknown”.",
  "owner": "Buyer",
  "rule": "12"
 },
 {
  "key": "W2-SUP-20-0626/11",
  "name": "SUP-20 · PO 0626/11",
  "head": "PO W2-SUP-20-0626 · line 11 · SUP-20 · product 554",
  "ev": [
   {
    "f": "Purchase order",
    "v": "132 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "132 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 11:45"
   },
   {
    "f": "Shipping notice",
    "v": "132 units, marked complete, dispatched 28 Jun 09:59",
    "s": "EDI 856",
    "t": "28 Jun 10:19"
   },
   {
    "f": "Carrier update",
    "v": "dispatched, arriving 29 Jun 05:00",
    "s": "Carrier feed",
    "t": "28 Jun 10:09"
   }
  ],
  "stores": [
   {
    "id": 18,
    "text": "5 vs 20"
   },
   {
    "id": 145,
    "text": "0 vs 12"
   },
   {
    "id": 151,
    "text": "9 vs 20"
   },
   {
    "id": 182,
    "text": "9 vs 16"
   },
   {
    "id": 343,
    "text": "16 vs 21"
   }
  ],
  "storesNote": "5 of 10 stores at or below reorder point",
  "fact": "Dispatched 28 Jun 09:59 · no update for 12 hours",
  "title": "The shipment left the supplier, then the carrier went silent",
  "metrics": [
   {
    "v": "132",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29 Jun 06:00",
    "l": "Confirmed for",
    "w": false
   },
   {
    "v": "28 Jun 09:59",
    "l": "Dispatched",
    "w": false
   },
   {
    "v": "12 h+",
    "l": "Since last carrier update",
    "w": true
   }
  ],
  "path": [
   "Confirmed for 29 Jun 06:00",
   "Dispatched 28 Jun 09:59",
   "No carrier update",
   "Chase status",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "No carrier update for 12 hours"
   ],
   [
    "Pass",
    "Not past the confirmed date yet"
   ]
  ],
  "rec": "Ask the carrier or SUP-20 where the shipment is.",
  "also": "",
  "btn": [
   "Mark as chased",
   "Reassign",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check uses the supplier’s answer.",
  "q": "chase",
  "why": "132 units left the supplier at 09:59, due 29 Jun 06:00. The carrier’s only message is the dispatch; by 22:00 there had been nothing for over 12 hours. It isn’t late yet, so it stays with the Buyer.",
  "owner": "Buyer",
  "rule": "11"
 },
 {
  "key": "W2-SUP-40-0626/4",
  "name": "SUP-40 · PO 0626/4",
  "head": "PO W2-SUP-40-0626 · line 4 · SUP-40 · product 200",
  "ev": [
   {
    "f": "Purchase order",
    "v": "118 units, due 29 Jun 06:00",
    "s": "Supplier ERP",
    "t": "26 Jun 10:15"
   },
   {
    "f": "Order confirmation",
    "v": "118 units for 29 Jun 06:00",
    "s": "EDI 855",
    "t": "26 Jun 14:01"
   },
   {
    "f": "Shipping notice 1",
    "v": "71 units, dispatched 28 Jun 06:00",
    "s": "EDI 856",
    "t": "28 Jun 06:20"
   },
   {
    "f": "Shipping notice 2",
    "v": "47 units, marked complete, dispatched 28 Jun 12:00",
    "s": "EDI 856",
    "t": "28 Jun 12:20"
   },
   {
    "f": "Carrier update",
    "v": "in transit, arriving 30 Jun 22:42",
    "s": "Carrier feed",
    "t": "28 Jun 18:10"
   }
  ],
  "stores": [],
  "storesNote": "",
  "fact": "47 units now due 30 Jun 22:42 · no store low",
  "title": "47 units slipped to 30 Jun 22:42, and no store is low",
  "metrics": [
   {
    "v": "118",
    "l": "Ordered",
    "w": false
   },
   {
    "v": "29 Jun 06:00",
    "l": "Confirmed for",
    "w": false
   },
   {
    "v": "30 Jun 22:42",
    "l": "Carrier now expects 47",
    "w": true
   },
   {
    "v": "0 of 10",
    "l": "Stores at or below reorder point",
    "w": false
   }
  ],
  "path": [
   "Confirmed for 29 Jun 06:00",
   "71 on time",
   "47 now 30 Jun 22:42",
   "No store low",
   "Buyer"
  ],
  "rules": [
   [
    "Fired",
    "Carrier’s expected arrival is after the confirmed date"
   ],
   [
    "Pass",
    "No store at or below reorder point"
   ]
  ],
  "rec": "Get a confirmed new date from SUP-40 for the 47 units.",
  "also": "",
  "btn": [
   "Mark as chased",
   "Reassign",
   "Escalate"
  ],
  "follow": "Tomorrow night’s check uses the supplier’s answer.",
  "q": "chase",
  "why": "The order ships in two parts. The first 71 are due on time; the carrier moved the other 47 to 30 Jun 22:42. Every store with a published position is above its reorder point (store 555 has none), so this stays with the Buyer.",
  "owner": "Buyer",
  "rule": "12"
 }
];
