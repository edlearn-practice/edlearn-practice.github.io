"use strict";
const worksheetCard=cardFromQuery(location.search,PRACTICE_CARDS)??PRACTICE_CARDS[0];
const worksheet$=id=>document.getElementById(id);
worksheet$("worksheet-tag").textContent=worksheetCard.theme+" / "+String(worksheetCard.number).padStart(2,"0");
worksheet$("worksheet-title").textContent="Independent challenge: "+worksheetCard.concept;
worksheet$("worksheet-source").textContent=worksheetCard.title;
const clarification=challengeClarification(worksheetCard);worksheet$("worksheet-clarification").textContent=clarification;worksheet$("worksheet-clarification").hidden=!clarification;
for(const [id,key] of [["worksheet-goal","concept"],["worksheet-challenge","transfer"]])renderCardProse(worksheet$(id),worksheetCard,key);
worksheet$("worksheet-back").href="./?card="+encodeURIComponent(worksheetCard.id)+(assignmentFromQuery(location.search,PRACTICE_CARDS)?"&view=assignment":"");
for(let i=0;i<14;i++){const line=document.createElement("div");line.className="write-code-line";line.setAttribute("aria-hidden","true");document.querySelector(".code-writing").append(line)}
worksheet$("worksheet-print").addEventListener("click",()=>window.print());
