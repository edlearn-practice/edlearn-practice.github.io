"use strict";
const $=id=>document.getElementById(id);
const themes=["General","Music","Game development"],concepts=[...new Set(PRACTICE_CARDS.map(c=>c.concept))];
const assignmentView=assignmentFromQuery(location.search,PRACTICE_CARDS);
const invalidAssignment=!assignmentView&&new URLSearchParams(location.search).getAll("view").includes("assignment");
let selection=cardFromQuery(location.search,PRACTICE_CARDS)??PRACTICE_CARDS[0],theme=selection.theme,concept="all";
if(assignmentView){
 document.body.classList.add("assignment-view");
 for(const selector of [".intro",".browse","#lms-share","#next","#print-link","#header-print-link"])document.querySelector(selector).hidden=true;
 function promoteHeading(heading,tag){const next=document.createElement(tag);for(const attr of heading.attributes)next.setAttribute(attr.name,attr.value);next.append(...heading.childNodes);heading.replaceWith(next)}
 promoteHeading($("card-title"),"h1");
 for(const heading of document.querySelectorAll(".step h3,.transfer h3"))promoteHeading(heading,"h2");
 for(const heading of document.querySelectorAll(".console h4"))promoteHeading(heading,"h3");
 document.querySelector(".library").setAttribute("aria-label","Assigned Python practice");
}
$("invalid-assignment").hidden=!invalidAssignment;
// Separate, ephemeral per-card drafts and output; never stored outside this tab.
const CHALLENGE_STARTER="# Write your own Python solution here.\n";
const drafts=new Map(),challengeDrafts=new Map(),results=new Map();
const workspaces={
 example:{editor:"code",highlight:"code-highlight",run:"run",stop:"stop",status:"run-status",output:"output",busy:"example-busy",drafts},
 challenge:{editor:"challenge-code",highlight:"challenge-highlight",run:"challenge-run",stop:"challenge-stop",status:"challenge-run-status",output:"challenge-output",busy:"challenge-busy",drafts:challengeDrafts}
};
let activeRun=null;
const STATUS={loading:"Loading Python…",running:"Running…",done:"Run complete",error:"Python error","load-error":"Python unavailable",timeout:"Time limit reached",stopped:"Stopped"};
const resultKey=(card,workspace)=>card.id+"/"+workspace;
function syncButtons(){
 for(const [name,w] of Object.entries(workspaces)){
  $(w.run).disabled=!!activeRun;$(w.stop).disabled=!activeRun||activeRun.workspace!==name;
  const other=!!activeRun&&activeRun.workspace!==name;$(w.busy).hidden=!other;$(w.busy).textContent=other?(activeRun.workspace==="example"?"Example is running. Stop it above or wait.":"Challenge is running. Stop it below or wait."):"";
 }
}
function showOutput(name){
 const w=workspaces[name],r=results.get(resultKey(selection,name));$(w.status).textContent=r?.status??"Ready to run";$(w.output).textContent=r?.output??"Run your code to see the result here.";
}
const runner=new PythonRunner((kind,text)=>{
 if(!activeRun)return;
 const {card,workspace}=activeRun;
 const active=kind==="loading"||kind==="running";
 results.set(resultKey(card,workspace),{status:STATUS[kind]||"Ready",output:text||(kind==="done"?"No output. Try print() to see a value.":"")});
 if(selection.id===card.id)showOutput(workspace);
 if(!active)activeRun=null;
 syncButtons();
});
function syncCodeHighlight(name="example"){const w=workspaces[name];renderPythonHighlight($(w.highlight),$(w.editor).value,true);syncCodeScroll(name)}
function syncCodeScroll(name="example"){const w=workspaces[name],editor=$(w.editor),highlight=$(w.highlight);highlight.scrollTop=editor.scrollTop;highlight.scrollLeft=editor.scrollLeft}
function runWorkspace(name){
 if(activeRun)return;
 activeRun={card:selection,workspace:name};syncButtons();runner.run($(workspaces[name].editor).value);
}
function stopWorkspace(name){if(activeRun?.workspace===name)runner.stop()}
function clearWorkspace(name){if(activeRun?.workspace===name){runner.cancel();activeRun=null}results.delete(resultKey(selection,name));showOutput(name);syncButtons()}
function refreshWorkspaces(){
 $("code").value=drafts.get(selection.id)??selection.code;$("challenge-code").value=challengeDrafts.get(selection.id)??CHALLENGE_STARTER;
 $("challenge-filename").textContent=selection.filename.replace(/_example[.]py$/,"_challenge.py");
 for(const name of Object.keys(workspaces)){syncCodeHighlight(name);showOutput(name)}
 syncButtons();
}
function downloadWorkspace(name){
 const w=workspaces[name],a=document.createElement("a"),url=URL.createObjectURL(new Blob([$(w.editor).value],{type:"text/x-python"}));
 a.href=url;a.download=selection.filename.replace(/_example[.]py$/,name==="challenge"?"_challenge.py":"_my_code.py");a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function make(tag,txt){const el=document.createElement(tag);el.textContent=txt;return el}
function visibleCards(){return PRACTICE_CARDS.filter(c=>c.theme===theme&&(concept==="all"||c.concept===concept))}
function renderBrowse(){
 for(const b of $("themes").children)b.setAttribute("aria-pressed",String(b.dataset.theme===theme));
 $("concept").value=concept;const list=$("card-list");list.replaceChildren();
 for(const c of visibleCards()){const b=make("button",String(c.number).padStart(2,"0")+" · "+c.title);b.type="button";b.setAttribute("aria-current",String(c.id===selection.id));b.append(make("small",c.concept));b.addEventListener("click",()=>choose(c,true));list.append(b)}
 $("count").textContent=visibleCards().length+" practice "+(visibleCards().length===1?"card":"cards");$("next").disabled=visibleCards().at(-1)?.id===selection.id;
}
function refreshShare(){
 const link=cardShareUrl(selection,PRACTICE_CARDS);$("share-url").value=link;$("classroom-share").href=classroomShareUrl(selection,PRACTICE_CARDS);$("share-status").textContent="";$("share-fallback").hidden=true;syncCardAddress(selection,PRACTICE_CARDS,assignmentView);
}
$("copy-card-link").addEventListener("click",async()=>{
 const link=cardShareUrl(selection,PRACTICE_CARDS);
 try{if(!navigator.clipboard?.writeText)throw Error("Clipboard unavailable");await navigator.clipboard.writeText(link);if(link===cardShareUrl(selection,PRACTICE_CARDS))$("share-status").textContent="Card link copied."}
 catch{if(link!==cardShareUrl(selection,PRACTICE_CARDS))return;$("share-fallback").hidden=false;$("share-status").textContent="Clipboard unavailable. Select and copy the link below.";$("share-url").focus();$("share-url").select()}
});
function choose(card,focus=false){
 if(selection.id!==card.id){drafts.set(selection.id,$("code").value);challengeDrafts.set(selection.id,$("challenge-code").value);if(activeRun)runner.stop()}selection=card;
 $("card-tag").textContent=card.theme.toUpperCase()+" / "+String(card.number).padStart(2,"0")+" · "+card.concept.toUpperCase();
 for(const [id,key] of [["card-title","title"],["card-intro","intro"],["goal","goal"],["predict","predict"],["check","check"],["change","change"],["transfer","transfer"]])renderCardProse($(id),card,key);
 const clarification=challengeClarification(card);$("challenge-clarification").textContent=clarification;$("challenge-clarification").hidden=!clarification;
 $("reflect").hidden=!card.reflect;renderCardProse($("reflect"),card,"reflect");
 $("filename").textContent=card.filename;refreshWorkspaces();
 $("download").href="examples/"+card.filename;$("download").download=card.filename;
 $("print-link").href="print.html?theme="+encodeURIComponent(theme);$("worksheet-link").href="worksheet.html?card="+encodeURIComponent(card.id)+(assignmentView?"&view=assignment":"");
 if(assignmentView)document.title=card.title+" | EdLearn Python Practice";
 document.querySelector(".step details").open=false;refreshShare();if(!assignmentView)renderBrowse();
 if(focus){$("practice").focus();$("practice").scrollIntoView({block:"start"})}
}
function switchFilter(){const options=visibleCards();if(options.some(c=>c.id===selection.id)){renderBrowse();return}choose(options[0],false)}
for(const name of themes){const b=make("button",name);b.type="button";b.dataset.theme=name;b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>{theme=name;switchFilter()});$("themes").append(b)}
for(const name of concepts){const o=make("option",name);o.value=name;$("concept").append(o)}
$("concept").addEventListener("change",()=>{concept=$("concept").value;switchFilter()});
document.querySelector(".practice-jump").addEventListener("click",()=>{$("practice").focus();$("practice").scrollIntoView({block:"start"})});
for(const [name,w] of Object.entries(workspaces)){
 $(w.run).addEventListener("click",()=>runWorkspace(name));$(w.stop).addEventListener("click",()=>stopWorkspace(name));
 $(w.editor).addEventListener("input",()=>{w.drafts.set(selection.id,$(w.editor).value);syncCodeHighlight(name)});
 $(w.editor).addEventListener("scroll",()=>syncCodeScroll(name));
}
function resetWorkspace(name){
 const w=workspaces[name],original=name==="example"?selection.code:CHALLENGE_STARTER;
 if($(w.editor).value!==original&&!window.confirm(name==="example"?"Replace your edits with the original example?":"Clear your challenge code?"))return;
 w.drafts.delete(selection.id);$(w.editor).value=original;syncCodeHighlight(name);clearWorkspace(name);$(w.editor).focus();
}
$("reset").addEventListener("click",()=>resetWorkspace("example"));$("challenge-reset").addEventListener("click",()=>resetWorkspace("challenge"));
$("download-edit").addEventListener("click",()=>downloadWorkspace("example"));$("download-challenge").addEventListener("click",()=>downloadWorkspace("challenge"));
$("challenge-workspace").addEventListener("toggle",()=>{
 const open=$("challenge-workspace").open;$("challenge-workspace").querySelector("summary").textContent=open?"Close challenge workspace":"Open challenge workspace";
 if(open)syncCodeHighlight("challenge");else stopWorkspace("challenge");
});
$("next").addEventListener("click",()=>{const items=visibleCards(),next=items[items.findIndex(c=>c.id===selection.id)+1];if(next)choose(next,true)});
window.addEventListener("pagehide",()=>{if(activeRun)runner.stop();else runner.cancel()});window.addEventListener("pageshow",e=>{if(e.persisted)refreshWorkspaces()});
choose(selection);
