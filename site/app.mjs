import {choose,presets} from "./model.mjs";
const $=id=>document.getElementById(id),initial=presets.orbit,img=$("image");
let applied={...initial},history=[];
function read(){
  const expected=choose(innerWidth,applied),actual=img.currentSrc.split("/").at(-1)||"—";
  $("viewport").textContent=innerWidth+" CSS px";
  $("expected").textContent=expected.file;
  $("actual").textContent=actual;
  $("natural").textContent=img.naturalWidth+" × "+img.naturalHeight+" intrinsic px";
  const ok=actual===expected.file&&img.naturalWidth===expected.dimensions[0]&&
    img.naturalHeight===expected.dimensions[1];
  $("match").textContent=ok?"Native selection matches":"Awaiting native selection";
}
function render(){
  $("small-source").media="(max-width: "+applied.small+"px)";
  $("medium-source").media="(max-width: "+applied.medium+"px)";
  // Fixed local resource paths; never construct an image URL from a UI value.
  if(applied.study==="steps"){
    $("small-source").srcset="art/steps-narrow.svg";
    $("medium-source").srcset="art/steps-middle.svg";
    img.src="art/steps-wide.svg";
  }else{
    $("small-source").srcset="art/orbit-narrow.svg";
    $("medium-source").srcset="art/orbit-middle.svg";
    img.src="art/orbit-wide.svg";
  }
  $("rule").textContent=applied.study+" / ≤"+applied.small+" / ≤"+applied.medium;
  $("undo").disabled=!history.length;read();
  requestAnimationFrame(read);img.decode().then(read,read);
}
function sync(){
  for(const k of ["study","small","medium"])$(k).value=applied[k];
  $("status").textContent="Applied source rules";render();
}
for(const k of ["study","small","medium"])$(k).addEventListener("input",()=>{
  $("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  const value=$("study").value;
  if(value!=="orbit"&&value!=="steps")return;
  const next={study:value==="steps"?"steps":"orbit",small:Number($("small").value),
    medium:Number($("medium").value)};
  if(!choose(innerWidth,next))return;
  if(JSON.stringify(next)!==JSON.stringify(applied)){history.push(applied);
    if(history.length>20)history.shift();applied=next}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{history=[];applied={...initial};sync()});
window.addEventListener("resize",()=>{read();requestAnimationFrame(read)});
img.addEventListener("load",read);
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))applied={...presets[study]};
sync();
