"use strict";
// One-use worker; a fresh interpreter on every Run. CSP is inherited by the Blob worker.
function pythonWorker(){
 const CDN="https://cdn.jsdelivr.net/pyodide/v0.29.4/full/";
 const send=self.postMessage.bind(self);
 let text="",truncated=false,ready=false;
 function append(line){if(text.length>=12000){truncated=true;return}const part=String(line)+"\n",remaining=12000-text.length;text+=part.slice(0,remaining);if(part.length>remaining)truncated=true}
 function lockNetwork(){for(const name of ["fetch","XMLHttpRequest","WebSocket","EventSource","WebTransport","importScripts","Worker","SharedWorker","BroadcastChannel","indexedDB","caches"]){try{Object.defineProperty(self,name,{value:undefined,writable:false,configurable:false})}catch{}}}
 self.onmessage=async event=>{
  if(ready)return;ready=true;
  const code=event.data?.code;
  if(typeof code!=="string"||code.length>16000){send({kind:"error",text:"Example is too long."});return}
  let py;
  try{
   importScripts(CDN+"pyodide.js");
   py=await loadPyodide({indexURL:CDN,stdout:append,stderr:append,stdin:()=>null});
  }catch(e){send({kind:"load-error",text:"Python could not load. Check your connection or download the example for local Python 3."});return}
  lockNetwork();text="";truncated=false;
  send({kind:"running"});
  let failed=false;
  try{
   py.runPython("import builtins\n_original_import = builtins.__import__\ndef _practice_import(name, *args, **kwargs):\n    if name.split('.')[0] in ('js', 'pyodide', 'micropip', 'pyodide_js'):\n        raise ImportError('Browser and package access are disabled in this practice runner.')\n    return _original_import(name, *args, **kwargs)\nbuiltins.__import__ = _practice_import");
   const result=py.runPython(code,{filename:"practice.py"});if(result&&typeof result.destroy==="function")result.destroy();
  }catch(e){failed=true;append(String(e))}
  send({kind:failed?"error":"done",text:text+(truncated?"\n[Output limit reached.]":"")});
 };
}
class PythonRunner{
 constructor(update){this.update=update;this.worker=null;this.timer=null;this.url=null;this.generation=0}
 cancel(){this.generation++;clearTimeout(this.timer);this.timer=null;if(this.worker)this.worker.terminate();this.worker=null;if(this.url)URL.revokeObjectURL(this.url);this.url=null}
 stop(){this.cancel();this.update("stopped","Run stopped. Edit your code and try again.")}
 run(code){
  this.cancel();const gen=this.generation;
  if(!code.trim()){this.update("error","Write a line of Python first.");return}
  try{this.url=URL.createObjectURL(new Blob(["("+pythonWorker.toString()+")();"],{type:"text/javascript"}));this.worker=new Worker(this.url)}
  catch{this.cancel();this.update("load-error","This browser cannot start Python. Download the example and run it locally.");return}
  const finish=(kind,text)=>{if(gen!==this.generation)return;this.cancel();this.update(kind,text)};
  this.update("loading","Downloading Python. The first run can take a little while.");
  this.timer=setTimeout(()=>finish("load-error","Python did not load within 45 seconds. Try again or download the .py file."),45000);
  this.worker.onerror=()=>finish("load-error","Python engine could not start. Try again or download the .py file.");
  this.worker.onmessage=e=>{
   if(gen!==this.generation||!e.data||typeof e.data.kind!=="string")return;
   const {kind,text}=e.data;
   if(kind==="running"){clearTimeout(this.timer);this.update("running","Running Python…");this.timer=setTimeout(()=>finish("timeout","Time limit reached after 5 seconds. Check for an infinite loop, then run again."),5000);return}
   if(["done","error","load-error"].includes(kind))finish(kind,typeof text==="string"?text.slice(0,12500):"");
  };
  this.worker.postMessage({code});
 }
}
