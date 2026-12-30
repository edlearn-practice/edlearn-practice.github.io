"use strict";
const select=document.getElementById("print-theme"),host=document.getElementById("print-cards"),requested=new URLSearchParams(location.search).get("theme");
if([...select.options].some(o=>o.value===requested))select.value=requested;
function node(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
function codeNode(source){const pre=node("pre","");pre.className="syntax";renderPythonHighlight(pre,source);return pre}
function proseNode(card,key){const p=node("p","");renderCardProse(p,card,key);return p}
function fileDirections(card){const p=node("p","");p.append(document.createTextNode("Save as "),inlineCodeNode(card.filename),document.createTextNode(". Run "),inlineCodeNode("python "+card.filename,"expression"),document.createTextNode("."));return p}
function render(){host.replaceChildren();for(const c of PRACTICE_CARDS.filter(c=>select.value==="all"||c.theme===select.value)){const a=node("article","");a.className="print-card";a.append(node("p","EDLEARN · "+c.theme.toUpperCase()+" / "+String(c.number).padStart(2,"0")+" · "+c.concept),node("h2",c.title),proseNode(c,"intro"),node("h3","Your goal"),proseNode(c,"goal"),node("h3","1. Predict"),proseNode(c,"predict"),node("h3","2. Run and check"),codeNode(c.code),fileDirections(c),proseNode(c,"check"),node("h3","3. Change and test"),proseNode(c,"change"),node("h3","Try it on your own"),proseNode(c,"transfer"));if(c.reflect)a.append(proseNode(c,"reflect"));host.append(a)}}
select.addEventListener("change",render);document.getElementById("print").addEventListener("click",()=>window.print());render();
