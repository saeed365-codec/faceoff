(function(){
// The game can carry a newer version of itself: "Update now" saves the new page in this browser, and this file then opens that one.
// If it is missing, broken, or did not start three times, the version inside this file runs as always.
var W=window,V='/*VERSION*/',K='faceoff-update',q=null;if(W.FO_RUN)return;
try{q=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
if(!q||!/^\d+\.\d+\.\d+$/.test(q.v)||!W.indexedDB)return;
var a=q.v.split('.'),b=V.split('.'),n=0;for(var i=0;i<3&&!n;i++)n=a[i]-b[i];
function put(){try{localStorage.setItem(K,JSON.stringify(q))}catch(e){}}
if(n<=0){try{localStorage.removeItem(K);indexedDB.deleteDatabase(K)}catch(e){}return}
if(q.bad>=3){W.FO_BAD=q.v;return}
q.bad=(q.bad||0)+1;put();
document.write('<style>body{background:#e33d2e}</style><plaintext style="display:none">');// nothing below this line runs
function fail(){q.bad=9;put();location.reload()}
function run(h){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){run(h)},0)});return}
 try{if(typeof h!=='string'||h.length!==q.n)throw 0;if(W.FO_PATCH)h=W.FO_PATCH(h)}catch(e){fail();return}
 W.FO_RUN=q.v;W.FO_FILE=V;document.open();document.write(h);document.close()}
try{var r=indexedDB.open(K,1);r.onupgradeneeded=function(){r.result.createObjectStore('f')};r.onerror=fail;r.onsuccess=function(){try{var g=r.result.transaction('f').objectStore('f').get('page');g.onsuccess=function(){r.result.close();run(g.result)};g.onerror=fail}catch(e){fail()}}}catch(e){fail()}
})();
