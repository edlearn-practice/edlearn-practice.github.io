"use strict";
// Small, display-only lexer. The textarea remains the sole accessible editable source.
const PY_KEYWORDS=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case".split(" "));
const PY_BUILTINS=new Set("abs all any bool dict enumerate filter float input int len list map max min open print range reversed round set sorted str sum tuple type zip isinstance ValueError IndexError KeyError TypeError Exception".split(" "));
function pythonTokens(source){
 const tokens=[],rx=/#.*|(?:[rRuUbBfF]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[\s\S]|[^"\\\r\n])*(?:"|(?=\r?\n|$))|'(?:\\[\s\S]|[^'\\\r\n])*(?:'|(?=\r?\n|$)))|\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?[\d_]+)?[jJ]?)\b|[A-Za-z_][A-Za-z_0-9]*/g;
 let at=0,match;
 while((match=rx.exec(source))!==null){
  if(match.index>at)tokens.push({text:source.slice(at,match.index),kind:""});
  const text=match[0],kind=text.startsWith("#")?"comment":/^[rRuUbBfF]{0,2}['"]/.test(text)?"string":/^\d/.test(text)?"number":PY_KEYWORDS.has(text)?"keyword":PY_BUILTINS.has(text)?"builtin":"identifier";
  tokens.push({text,kind});at=rx.lastIndex;
 }
 if(at<source.length)tokens.push({text:source.slice(at),kind:""});
 return tokens;
}
function renderPythonHighlight(target,source,editor=false){
 const fragment=document.createDocumentFragment();
 for(const token of pythonTokens(source)){
  if(!token.kind)fragment.append(document.createTextNode(token.text));
  else{const span=document.createElement("span");span.className="py-"+token.kind;span.textContent=token.text;fragment.append(span)}
 }
 if(editor)fragment.append(document.createTextNode("\u200b"));
 target.replaceChildren(fragment);
}
