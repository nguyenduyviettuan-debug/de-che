// Luu hinh tren may nguoi choi: lan sau vao khong phai hoi lai may chu tung tep, mat mang van mo duoc.
// Hinh co so phien ban (?v=) thi lay ban da luu truoc; trang va ma luon hoi may chu truoc, chi dung ban luu khi mat mang.
const MA='dc-ma',HINH='dc-hinh';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function layHinh(q){const C=await caches.open(HINH),c=await C.match(q);if(c)return c;const r=await fetch(q);if(r.status===200){const b=r.clone();C.delete(q,{ignoreSearch:true}).then(()=>C.put(q,b)).catch(()=>{})}return r} // moi hinh chi giu mot phien ban
async function layMa(q){const C=await caches.open(MA),k=new URL(q.url).pathname;try{const r=await fetch(q);if(r.status===200)C.put(k,r.clone()).catch(()=>{});return r}catch(e){const c=await C.match(k);if(c)return c;throw e}}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range')||u.pathname.includes('/nhac/'))return;const v=u.searchParams.get('v');
 if(/\/hinh(_dt)?\//.test(u.pathname)){if(/^\d+$/.test(v||''))e.respondWith(layHinh(q))}
 else if(q.mode==='navigate'||/\.js$/.test(u.pathname))e.respondWith(layMa(q))});
// trang gui danh sach hinh da tai truoc khi tho nay kip chay: lay lai tu bo dem trinh duyet roi luu
self.addEventListener('message',e=>{const L=Array.isArray(e.data)?e.data:[];e.waitUntil((async()=>{for(const x of L){const u=new URL(x,location.href),v=u.searchParams.get('v');if(u.origin===location.origin&&/\/hinh(_dt)?\//.test(u.pathname)&&/^\d+$/.test(v||''))await layHinh(new Request(u.href)).catch(()=>{})}})())});
