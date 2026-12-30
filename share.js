"use strict";
// Only the public, original practice card ID is included in a shared URL.
const PUBLIC_PRACTICE_LIBRARY="https://edlearn-practice.github.io/";
function cardFromQuery(query,cards){
 const values=new URLSearchParams(query).getAll("card");
 return values.length===1?cards.find(c=>c.id===values[0])??null:null;
}
function cardShareUrl(card,cards){
 if(!card||!cards.some(c=>c.id===card.id))return null;
 const url=new URL(PUBLIC_PRACTICE_LIBRARY);url.searchParams.set("card",card.id);return url.href;
}
// Official Google Classroom documented direct sharing URL, no SDK/OAuth.
// https://developers.google.com/workspace/classroom/guides/sharebutton
function classroomShareUrl(card,cards){
 const link=cardShareUrl(card,cards);if(!link)return null;
 const url=new URL("https://classroom.google.com/share");url.searchParams.set("url",link);return url.href;
}
function syncCardAddress(card,cards){
 if(!cardShareUrl(card,cards))return;
 const url=new URL(location.href);url.search="";url.searchParams.set("card",card.id);if(url.hash!=="#practice")url.hash="";
 try{history.replaceState(null,"",url.pathname+url.search+url.hash)}catch{}
}
