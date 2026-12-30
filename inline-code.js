"use strict";
// Explicit, card/field-specific references only. Preserve original prose exactly.
const INLINE_CODE_REFERENCES = {
 "general-01": {
  "predict": [
   [
    "2",
    "number"
   ],
   [
    "5",
    "number"
   ],
   [
    "7",
    "number"
   ],
   [
    "3",
    "number"
   ],
   [
    "5",
    "number"
   ]
  ],
  "check": [
   [
    "2",
    "number"
   ],
   [
    ">=",
    "operator"
   ],
   [
    "[5]",
    "literal"
   ]
  ],
  "change": [
   [
    "minimum",
    "identifier"
   ],
   [
    "3",
    "number"
   ]
  ]
 },
 "general-02": {
  "check": [
   [
    "26",
    "number"
   ],
   [
    "(sheets, labels_per_sheet, spares)",
    "expression"
   ],
   [
    "(0, 6, 2)",
    "literal"
   ],
   [
    "(1, 6, 0)",
    "literal"
   ],
   [
    "(3, 4, 1)",
    "literal"
   ],
   [
    "2",
    "number"
   ],
   [
    "6",
    "number"
   ],
   [
    "13",
    "number"
   ]
  ],
  "change": [
   [
    "sheets",
    "identifier"
   ],
   [
    "5",
    "number"
   ],
   [
    "32",
    "number"
   ],
   [
    "spares",
    "identifier"
   ]
  ]
 },
 "general-03": {
  "predict": [
   [
    "\"  bench-4 \"",
    "string"
   ]
  ],
  "check": [
   [
    "BENCH-4",
    "string"
   ],
   [
    "\"Tool Room\"",
    "string"
   ],
   [
    "TOOL ROOM",
    "string"
   ],
   [
    "\" MIXED \"",
    "string"
   ],
   [
    "MIXED",
    "string"
   ],
   [
    "\"   \"",
    "string"
   ]
  ],
  "change": [
   [
    "\"  desk-7 \"",
    "string"
   ],
   [
    "DESK-7",
    "string"
   ],
   [
    "upper()",
    "builtin"
   ],
   [
    "strip()",
    "builtin"
   ]
  ],
  "transfer": [
   [
    "lower()",
    "builtin"
   ],
   [
    "replace()",
    "builtin"
   ]
  ]
 },
 "general-04": {
  "intro": [
   [
    "0 = no group",
    "expression"
   ],
   [
    "1–8 = small",
    "expression"
   ],
   [
    "9–16 = medium",
    "expression"
   ],
   [
    "17+ = large",
    "expression"
   ]
  ],
  "check": [
   [
    "Small",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "No group",
    "string"
   ],
   [
    "9",
    "number"
   ],
   [
    "Medium",
    "string"
   ],
   [
    "16",
    "number"
   ],
   [
    "17",
    "number"
   ],
   [
    "Large",
    "string"
   ]
  ],
  "change": [
   [
    "12",
    "number"
   ],
   [
    "Medium",
    "string"
   ],
   [
    "<= 16",
    "expression"
   ]
  ],
  "transfer": [
   [
    "10",
    "number"
   ],
   [
    "25",
    "number"
   ],
   [
    "11",
    "number"
   ],
   [
    "26",
    "number"
   ]
  ]
 },
 "general-05": {
  "goal": [],
  "predict": [
   [
    "[\"Resize\", \"Caption\", \"Export\"]",
    "literal"
   ]
  ],
  "check": [
   [
    "Resize",
    "string"
   ],
   [
    "[]",
    "literal"
   ],
   [
    "Nothing queued",
    "string"
   ],
   [
    "[\"Caption\"]",
    "literal"
   ],
   [
    "Caption",
    "string"
   ],
   [
    "[\"Export\", \"Resize\"]",
    "literal"
   ],
   [
    "Export",
    "string"
   ]
  ],
  "change": [
   [
    "Export",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "1",
    "number"
   ]
  ],
  "transfer": [
   [
    "-1",
    "number"
   ]
  ]
 },
 "general-06": {
  "predict": [
   [
    "mic",
    "string"
   ]
  ],
  "check": [
   [
    "A2",
    "string"
   ],
   [
    "\"cable\"",
    "string"
   ],
   [
    "B1",
    "string"
   ],
   [
    "\"stand\"",
    "string"
   ],
   [
    "C3",
    "string"
   ],
   [
    "\"lamp\"",
    "string"
   ],
   [
    "Unknown tag",
    "string"
   ],
   [
    "\"MIC\"",
    "string"
   ]
  ],
  "change": [
   [
    "\"stand\"",
    "string"
   ],
   [
    "C3",
    "string"
   ],
   [
    "zones[tag]",
    "expression"
   ],
   [
    "get()",
    "builtin"
   ]
  ]
 },
 "music-01": {
  "predict": [
   [
    "10",
    "number"
   ],
   [
    "15",
    "number"
   ],
   [
    "20",
    "number"
   ],
   [
    "5",
    "number"
   ]
  ],
  "check": [
   [
    "2",
    "number"
   ],
   [
    "[15]",
    "literal"
   ],
   [
    "15",
    "number"
   ],
   [
    "1",
    "number"
   ],
   [
    "[]",
    "literal"
   ],
   [
    "0",
    "number"
   ],
   [
    "[5, 10]",
    "literal"
   ],
   [
    "[15, 20]",
    "literal"
   ]
  ],
  "change": [
   [
    "10",
    "number"
   ],
   [
    "3",
    "number"
   ],
   [
    ">",
    "operator"
   ],
   [
    ">=",
    "operator"
   ]
  ]
 },
 "music-02": {
  "check": [
   [
    "53",
    "number"
   ],
   [
    "(blocks, minutes_per_block, warmup)",
    "expression"
   ],
   [
    "(0, 12, 5)",
    "literal"
   ],
   [
    "5",
    "number"
   ],
   [
    "(1, 12, 0)",
    "literal"
   ],
   [
    "12",
    "number"
   ],
   [
    "(3, 10, 2)",
    "literal"
   ],
   [
    "32",
    "number"
   ]
  ],
  "change": [
   [
    "blocks",
    "identifier"
   ],
   [
    "5",
    "number"
   ],
   [
    "65",
    "number"
   ]
  ]
 },
 "music-03": {
  "predict": [
   [
    "\"  rehearsal-2 \"",
    "string"
   ]
  ],
  "check": [
   [
    "REHEARSAL-2",
    "string"
   ],
   [
    "\"Warm Up\"",
    "string"
   ],
   [
    "WARM UP",
    "string"
   ],
   [
    "\" MiXeD \"",
    "string"
   ],
   [
    "MIXED",
    "string"
   ],
   [
    "\"   \"",
    "string"
   ]
  ],
  "change": [
   [
    "\"  practice-7 \"",
    "string"
   ],
   [
    "PRACTICE-7",
    "string"
   ],
   [
    "upper()",
    "builtin"
   ],
   [
    "strip()",
    "builtin"
   ]
  ],
  "transfer": [
   [
    "lower()",
    "builtin"
   ],
   [
    "replace()",
    "builtin"
   ]
  ]
 },
 "music-04": {
  "intro": [
   [
    "0 = no tempo",
    "expression"
   ],
   [
    "1–79 = slow",
    "expression"
   ],
   [
    "80–119 = steady",
    "expression"
   ],
   [
    "120+ = fast",
    "expression"
   ]
  ],
  "predict": [
   [
    "79",
    "number"
   ]
  ],
  "check": [
   [
    "Slow",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "No tempo",
    "string"
   ],
   [
    "80",
    "number"
   ],
   [
    "Steady",
    "string"
   ],
   [
    "119",
    "number"
   ],
   [
    "120",
    "number"
   ],
   [
    "Fast",
    "string"
   ]
  ],
  "change": [
   [
    "100",
    "number"
   ],
   [
    "Steady",
    "string"
   ],
   [
    "<= 119",
    "expression"
   ],
   [
    "<= 79",
    "expression"
   ],
   [
    "79",
    "number"
   ]
  ],
  "transfer": [
   [
    "10",
    "number"
   ],
   [
    "20",
    "number"
   ],
   [
    "11",
    "number"
   ],
   [
    "21",
    "number"
   ]
  ]
 },
 "music-05": {
  "goal": [],
  "predict": [
   [
    "[\"Warm-up\", \"Rhythm drill\", \"Review\"]",
    "literal"
   ]
  ],
  "check": [
   [
    "Warm-up",
    "string"
   ],
   [
    "[]",
    "literal"
   ],
   [
    "Nothing queued",
    "string"
   ],
   [
    "[\"Review\"]",
    "literal"
   ],
   [
    "Review",
    "string"
   ],
   [
    "[\"Rhythm drill\", \"Warm-up\"]",
    "literal"
   ],
   [
    "Rhythm drill",
    "string"
   ]
  ],
  "change": [
   [
    "Review",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "1",
    "number"
   ]
  ],
  "transfer": [
   [
    "-1",
    "number"
   ]
  ]
 },
 "music-06": {
  "predict": [
   [
    "guitar",
    "string"
   ]
  ],
  "check": [
   [
    "A2",
    "string"
   ],
   [
    "\"keys\"",
    "string"
   ],
   [
    "B1",
    "string"
   ],
   [
    "\"drums\"",
    "string"
   ],
   [
    "C3",
    "string"
   ],
   [
    "\"stand\"",
    "string"
   ],
   [
    "Unknown gear",
    "string"
   ],
   [
    "\"GUITAR\"",
    "string"
   ]
  ],
  "change": [
   [
    "\"drums\"",
    "string"
   ],
   [
    "C3",
    "string"
   ],
   [
    "zones[gear]",
    "expression"
   ],
   [
    "get()",
    "builtin"
   ]
  ]
 },
 "game-development-01": {
  "predict": [
   [
    "4",
    "number"
   ],
   [
    "10",
    "number"
   ],
   [
    "12",
    "number"
   ],
   [
    "7",
    "number"
   ],
   [
    "10",
    "number"
   ]
  ],
  "check": [
   [
    "2",
    "number"
   ],
   [
    "[10]",
    "literal"
   ],
   [
    "10",
    "number"
   ],
   [
    "1",
    "number"
   ],
   [
    "[]",
    "literal"
   ],
   [
    "0",
    "number"
   ],
   [
    "[2, 4]",
    "literal"
   ]
  ],
  "change": [
   [
    "target",
    "identifier"
   ],
   [
    "7",
    "number"
   ],
   [
    "3",
    "number"
   ],
   [
    "10",
    "number"
   ],
   [
    ">",
    "operator"
   ],
   [
    ">=",
    "operator"
   ]
  ],
  "reflect": [
   [
    "if",
    "keyword",
    1
   ]
  ]
 },
 "game-development-02": {
  "predict": [
   [
    "4",
    "number"
   ],
   [
    "6",
    "number"
   ],
   [
    "2",
    "number"
   ]
  ],
  "check": [
   [
    "26",
    "number"
   ],
   [
    "(gems, points_per_gem, bonus)",
    "expression"
   ],
   [
    "(0, 6, 2)",
    "literal"
   ],
   [
    "2",
    "number"
   ],
   [
    "(1, 6, 0)",
    "literal"
   ],
   [
    "6",
    "number"
   ],
   [
    "(3, 4, 1)",
    "literal"
   ],
   [
    "13",
    "number"
   ]
  ],
  "change": [
   [
    "gems",
    "identifier"
   ],
   [
    "5",
    "number"
   ],
   [
    "32",
    "number"
   ],
   [
    "bonus",
    "identifier"
   ]
  ]
 },
 "game-development-03": {
  "predict": [
   [
    "\"  nova-7 \"",
    "string"
   ],
   [
    "\"Blue Fox\"",
    "string"
   ]
  ],
  "check": [
   [
    "NOVA-7",
    "string"
   ],
   [
    "\"Blue Fox\"",
    "string"
   ],
   [
    "BLUE FOX",
    "string"
   ],
   [
    "\" MIXED \"",
    "string"
   ],
   [
    "MIXED",
    "string"
   ],
   [
    "\"   \"",
    "string"
   ]
  ],
  "change": [
   [
    "\"  pixel-3 \"",
    "string"
   ],
   [
    "PIXEL-3",
    "string"
   ],
   [
    "upper()",
    "builtin"
   ]
  ],
  "transfer": [
   [
    "lower()",
    "builtin"
   ],
   [
    "replace()",
    "builtin"
   ]
  ]
 },
 "game-development-04": {
  "intro": [
   [
    "0 = defeated",
    "expression"
   ],
   [
    "1–25 = low",
    "expression"
   ],
   [
    "26–60 = caution",
    "expression"
   ],
   [
    "61–100 = steady",
    "expression"
   ],
   [
    "0",
    "number"
   ],
   [
    "100",
    "number"
   ]
  ],
  "predict": [
   [
    "25",
    "number"
   ],
   [
    "26",
    "number"
   ]
  ],
  "check": [
   [
    "Low",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "Defeated",
    "string"
   ],
   [
    "26",
    "number"
   ],
   [
    "Caution",
    "string"
   ],
   [
    "60",
    "number"
   ],
   [
    "61",
    "number"
   ],
   [
    "Steady",
    "string"
   ],
   [
    "100",
    "number"
   ]
  ],
  "change": [
   [
    "40",
    "number"
   ],
   [
    "Caution",
    "string"
   ]
  ],
  "transfer": [
   [
    "0–100",
    "literal"
   ]
  ],
  "reflect": [
   [
    "health",
    "identifier"
   ],
   [
    "25",
    "number"
   ],
   [
    "health <= 60",
    "expression"
   ]
  ]
 },
 "game-development-05": {
  "goal": [],
  "predict": [
   [
    "[\"Key\", \"Potion\", \"Map\"]",
    "literal"
   ]
  ],
  "check": [
   [
    "Key",
    "string"
   ],
   [
    "[]",
    "literal"
   ],
   [
    "Empty inventory",
    "string"
   ],
   [
    "[\"Potion\"]",
    "literal"
   ],
   [
    "Potion",
    "string"
   ],
   [
    "[\"Map\", \"Key\"]",
    "literal"
   ],
   [
    "Map",
    "string"
   ]
  ],
  "change": [
   [
    "Map",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "1",
    "number"
   ]
  ],
  "transfer": [
   [
    "-1",
    "number"
   ]
  ],
  "reflect": []
 },
 "game-development-06": {
  "predict": [
   [
    "cave",
    "string"
   ]
  ],
  "check": [
   [
    "10",
    "number"
   ],
   [
    "\"forest\"",
    "string"
   ],
   [
    "20",
    "number"
   ],
   [
    "\"tower\"",
    "string"
   ],
   [
    "35",
    "number"
   ],
   [
    "\"river\"",
    "string"
   ],
   [
    "0",
    "number"
   ],
   [
    "\"CAVE\"",
    "string"
   ]
  ],
  "change": [
   [
    "\"tower\"",
    "string"
   ],
   [
    "35",
    "number"
   ],
   [
    "rewards[level]",
    "expression"
   ],
   [
    "get()",
    "builtin"
   ]
  ],
  "reflect": [
   [
    "get()",
    "builtin"
   ]
  ]
 }
};
function cardProseParts(card,key,source){
 const text=String(source??card?.[key]??""),rules=INLINE_CODE_REFERENCES[card?.id]?.[key]??[];
 const spans=[];
 for(const [needle,kind,occurrence] of rules){
  let at=0,seen=0,i;
  while((i=text.indexOf(needle,at))!==-1){
   at=i+needle.length;
   // Word/number references must not be partial identifiers, labels or numbers.
   const first=needle[0],last=needle.at(-1),before=text[i-1]||"",after=text[at]||"";
   if(/[A-Za-z0-9_]/.test(first)&&/[A-Za-z0-9_]/.test(before))continue;
   if(/[A-Za-z0-9_]/.test(last)&&/[A-Za-z0-9_]/.test(after))continue;
   if(++seen===occurrence||occurrence===undefined)spans.push({start:i,end:at,kind});
  }
 }
 spans.sort((a,b)=>a.start-b.start||(b.end-b.start)-(a.end-a.start));
 const parts=[];let cursor=0;
 for(const s of spans){if(s.start<cursor)continue;if(s.start>cursor)parts.push({text:text.slice(cursor,s.start)});parts.push({text:text.slice(s.start,s.end),kind:s.kind});cursor=s.end}
 if(cursor<text.length)parts.push({text:text.slice(cursor)});
 return parts;
}
function inlineCodeNode(text,kind="identifier"){const code=document.createElement("code");code.className="inline-code inline-"+kind;code.textContent=text;return code}
function renderCardProse(target,card,key,source){
 const frag=document.createDocumentFragment();
 for(const part of cardProseParts(card,key,source))frag.append(part.kind?inlineCodeNode(part.text,part.kind):document.createTextNode(part.text));
 target.replaceChildren(frag);
}
