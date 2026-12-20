const V='mapas-v14';
const FILES=["./", "index.html", "data.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "m_1_0.png", "m_2_0.png", "m_3_0.png", "m_4_0.png", "m_5_0.png", "m_6_0.png", "m_7_0.png", "m_8_0.png", "m_9_0.png", "m_10_0.png", "m_11_0.png", "m_12_0.png", "m_13_0.png", "m_14_0.png", "m_15_0.png", "m_16_0.png", "m_17_0.png", "m_18_0.png", "m_19_0.png", "m_20_0.png", "m_21_0.png", "m_22_0.png", "m_23_0.png", "m_24_0.png", "m_25_0.png", "m_26_0.png", "m_27_0.png", "m_28_0.png", "m_29_0.png", "m_30_0.png", "m_31_0.png", "m_32_0.png", "m_33_0.png", "m_34_0.png", "m_35_0.png", "m_36_0.png", "m_37_0.png", "m_38_0.png", "m_39_0.png", "m_40_0.png", "m_41_0.png", "m_42_0.png", "m_43_0.png", "m_44_0.png", "m_45_0.png", "m_46_0.png", "m_46_1.png", "m_47_0.png", "m_48_0.png", "m_49_0.png", "m_50_0.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{
    const net=fetch(e.request).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res}).catch(()=>r);
    return r||net}))});
