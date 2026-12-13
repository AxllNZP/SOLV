/** Total time on screen. The CSS fade starts 300 ms before this. */
const INTRO_MS = 1350;

/**
 * Runs in <head>, before first paint. Plays the intro only on a first Home load
 * of the session, never with reduced motion, and never if storage is unavailable
 * (it could not remember that it already ran). Skip and Escape work before React
 * hydrates. data-intro stays as "done" so later animations keep their timing.
 */
export const INTRO_SCRIPT = `(function(){
try{
var p=location.pathname.replace(/\\/$/,"")||"/";
if(p==="/es"||p.indexOf("/es/")===0)document.documentElement.lang="es";
if((p!=="/"&&p!=="/es")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem("solv-intro-seen"))return;
var root=document.documentElement,timer;
try{if(p==="/es")root.setAttribute("data-intro-lang","es")}catch(e){}
root.setAttribute("data-intro","play");
new Image().src="/logo-horizontal.webp";
function done(){
if(root.getAttribute("data-intro")!=="play")return;
clearTimeout(timer);
root.setAttribute("data-intro","done");
sessionStorage.setItem("solv-intro-seen","1");
document.removeEventListener("click",click);
document.removeEventListener("keydown",key);
}
function click(e){if(e.target.closest&&e.target.closest("[data-intro-skip]"))done()}
function key(e){if(e.key==="Escape")done()}
document.addEventListener("click",click);
document.addEventListener("keydown",key);
timer=setTimeout(done,${INTRO_MS});
}catch(e){}
})();`;
