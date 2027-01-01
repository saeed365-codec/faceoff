// keeps Faceoff on the phone: the newest game when there is internet, the kept one when there is none or it is slow
var C='faceoff-app-1',GAME=new URL('../Faceoff.html',self.location).href,OWN=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(OWN.concat(GAME).map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('faceoff-app-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=e.request.url.split(/[?#]/)[0],home=new URL('./',self.location).href;
 if(e.request.method!=='GET'||(u!==GAME&&u.indexOf(home)!==0))return;if(u===home+'index.html')u=home;
 var net=fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;var k=r.clone();return caches.open(C).then(function(c){return c.put(u,k)}).then(function(){return r})});
 var kept=caches.open(C).then(function(c){return c.match(u)});e.waitUntil(net.catch(function(){}));
 e.respondWith(kept.then(function(k){if(!k)return net;return Promise.race([net.catch(function(){return k}),new Promise(function(r){setTimeout(function(){r(k)},u===GAME?6000:2500)})])}))});
