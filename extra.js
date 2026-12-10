// Profile view and back-button handling.
(()=>{
const box=document.createElement('div');
box.style.cssText='position:fixed;inset:0;z-index:100001;background:#18191a;color:#eee;display:none;overflow-y:auto;padding:16px;text-align:center';
document.body.append(box);
const mk=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
const safe=s=>typeof s==='string'&&s.startsWith('data:image/');
const publish=()=>{if(!uid||!P.name)return;const c={name:P.name.slice(0,40),bio:(P.bio||'').slice(0,80),nat:(P.nat||'').slice(0,40)};if(safe(P.photo)&&P.photo.length<=20000)c.photo=P.photo;db.ref('cards/'+uid).set(c).catch(()=>{})};
window.getCard=async u=>{if(u===uid)return P;try{return(await db.ref('cards/'+u).get()).val()}catch(e){return null}};
window.viewProfile=async(u,name)=>{
  const c=await getCard(u);box.textContent='';
  const b=mk('button','Back');b.onclick=()=>box.style.display='none';box.append(b);
  if(c&&safe(c.photo)){const i=mk('img');i.src=c.photo;i.alt='Profile photo';i.style.cssText='display:block;width:140px;height:140px;border-radius:50%;object-fit:cover;margin:16px auto';box.append(i)}
  box.append(mk('h2',(c&&c.name)||name||'Profile'));
  if(c){if(c.bio)box.append(mk('p',c.bio));if(c.nat)box.append(mk('p','Nationality: '+c.nat))}
  else box.append(mk('p','Details show after you are both friends and they have opened the new version.'));
  if(u===uid){const e=mk('button','Edit profile');e.onclick=()=>{box.style.display='none';$('ep').click()};box.append(e)}
  box.style.display='block';
};
const a=$('hav');if(a){a.style.cursor='pointer';a.addEventListener('click',e=>{e.stopPropagation();viewProfile(uid)},true)}
const home=$('s-home');
new MutationObserver(()=>{if(!home.classList.contains('hide'))publish()}).observe(home,{attributes:true,attributeFilter:['class']});
auth.onAuthStateChanged(()=>setTimeout(publish,2500));
const guard=()=>{if(!(history.state&&history.state.ff))history.pushState({ff:1},'')};
document.addEventListener('click',guard,true);
addEventListener('popstate',()=>{
  const panel=[...document.body.children].find(e=>e.style.zIndex==='100000');
  if(box.style.display!=='none')box.style.display='none';
  else if(panel&&panel.style.display!=='none')panel.querySelector('button').click();
  else if(!$('ov').classList.contains('hide'))closePost();
  else if(!$('s-start').classList.contains('hide')&&P.ok)show('s-home');
  guard();
});
})();

// Home tabs, messages list, about page, update notice.
(()=>{
const VERSION='3';
const mk=(t,x,fn)=>{const e=document.createElement(t);if(x)e.textContent=x;if(fn)e.onclick=fn;return e};
const box=mk('div');box.style.cssText='position:fixed;inset:0;z-index:100000;background:#18191a;color:#eee;display:none;overflow-y:auto;padding:16px';
const sheet=title=>{box.textContent='';box.append(mk('button','🏠 Home',()=>box.style.display='none'),mk('h2',title));box.style.display='block'};
const about=()=>{sheet('About Sathi Khojak');['साथी खोजक helps friends find each other, especially on trips.','Share your group location, chat, send voice and photos, call for help with SOS, and post to your friends feed.','Your exact group location is shown to your group members. Do not rely on this app as your only help in an emergency: call 111 (NZ) or your local emergency number.','Version '+VERSION].forEach(t=>box.append(mk('p',t)));const a=mk('a','Privacy policy');a.href='privacy.html#friend-finder';a.style.color='#8ab4f8';box.append(a)};
document.querySelectorAll('header > svg, header h1').forEach(e=>{e.style.cursor='pointer';e.addEventListener('click',about)});
async function messages(){
  sheet('Messages');const note=mk('p','Loading…');box.append(note);
  try{
    const friends=(await db.ref('friends/'+uid).get()).val()||{};
    const rows=await Promise.all(Object.entries(friends).map(async([u,name])=>{
      try{
        if(!(await db.ref('friends/'+u+'/'+uid).get()).exists())return null;
        let last=null;(await db.ref('dm/'+(uid<u?uid+'/'+u:u+'/'+uid)).limitToLast(1).get()).forEach(s=>{last=s.val()});
        return{u,name,last,card:await getCard(u)};
      }catch(e){return null}
    }));
    const list=rows.filter(Boolean).sort((a,b)=>(b.last?.t||0)-(a.last?.t||0));
    note.textContent=list.length?'':'No friends to message yet. Add friends first.';
    for(const r of list){
      const row=mk('div','',()=>{box.style.display='none';openChat(r.u,r.name)});row.style.cssText='display:flex;gap:12px;align-items:center;padding:10px 0;cursor:pointer';
      const pic=r.card?.photo?.startsWith('data:image/')?mk('img'):mk('div',(r.name||'?')[0].toUpperCase());if(pic.tagName==='IMG'){pic.src=r.card.photo;pic.alt=''}
      pic.style.cssText='width:48px;height:48px;flex:none;border-radius:50%;object-fit:cover;background:#3a3b3c;text-align:center;line-height:48px';
      const words=mk('div');words.append(mk('b',r.name),mk('div',r.last?(r.last.from===uid?'You: ':'')+r.last.text.slice(0,40):'Say hello'));
      row.append(pic,words);box.append(row);
    }
  }catch(e){note.textContent='Could not load messages: '+(e.code||e.message)}
}
const nav=mk('nav');nav.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;display:none;background:#242526;padding:6px 4px calc(6px + env(safe-area-inset-bottom))';
const tab=(label,fn)=>{const b=mk('button',label,()=>{box.style.display='none';fn()});b.style.cssText='flex:1;background:none;color:#eee;border:0;font-size:13px;padding:8px 0';nav.append(b)};
tab('🏠 Home',()=>scrollTo({top:0,behavior:'smooth'}));
tab('💬 Messages',messages);
tab('👥 Friends',()=>$('hbS').click());
tab('🗺 Group',()=>code?enter(code):$('qa1').click());
tab('👤 Me',()=>viewProfile(uid));
document.body.append(box,nav);
const home=$('s-home'),sync=()=>{const on=!home.classList.contains('hide')&&$('grp').classList.contains('hide')&&!document.querySelector('main').classList.contains('hide');nav.style.display=on?'flex':'none';document.body.style.paddingBottom=on?'70px':''};
[home,$('grp'),document.querySelector('main')].forEach(e=>new MutationObserver(sync).observe(e,{attributes:true,attributeFilter:['class']}));sync();
const top=document.querySelector('#grp .top');if(top){const h=mk('button','🏠',()=>show('s-home'));h.setAttribute('aria-label','Back to main home');top.prepend(h)}
const open=enter;enter=c=>{if(refs.length&&$('gc').textContent!==c)return location.reload();open(c)};
addEventListener('popstate',()=>{box.style.display='none'});
const bar=mk('button','New update available. Tap to update.',async()=>{bar.textContent='Updating…';await Promise.all(['sathi.html','feed.js','friends.js','nearby.js','extra.js'].map(f=>fetch(f,{cache:'reload'}).catch(()=>{})));location.reload()});
bar.style.cssText='position:fixed;left:12px;right:12px;bottom:80px;z-index:100002;display:none';document.body.append(bar);
const check=async()=>{try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'});if(r.ok&&(await r.text()).trim()!==VERSION)bar.style.display='block'}catch(e){}};
check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();

// Phone back button and notifications page.
(()=>{
const mk=(t,x,fn)=>{const e=document.createElement(t);if(x)e.textContent=x;if(fn)e.onclick=fn;return e};
const page=mk('div');page.style.cssText='position:fixed;inset:0;z-index:100000;background:#18191a;color:#eee;display:none;overflow-y:auto;padding:16px';
document.body.append(page);
async function collect(){
  const list=[],get=async p=>{try{return await db.ref(p).get()}catch(e){return null}};
  Object.values((await get('freq/'+uid))?.val()||{}).forEach(r=>list.push({t:r.t,text:r.name+' sent you a friend request.',go:()=>$('hbS').click()}));
  const ids=[];(await get('posts/'+uid))?.forEach(s=>{ids.push(s.key)});
  await Promise.all(ids.slice(-20).map(async id=>{(await get('comments/'+uid+'/'+id))?.forEach(s=>{const c=s.val();if(c.uid!==uid)list.push({t:c.t,text:c.name+' commented on your post: '+c.text})})}));
  const friends=(await get('friends/'+uid))?.val()||{};
  await Promise.all(Object.entries(friends).map(async([u,name])=>{(await get('dm/'+(uid<u?uid+'/'+u:u+'/'+uid)+''))?.forEach(s=>{const m=s.val();if(m.from===u)list.push({t:m.t,text:name+' sent you a message.',key:u,go:()=>openChat(u,name)})})}));
  const seen={};return list.sort((a,b)=>b.t-a.t).filter(n=>!n.key||(!seen[n.key]&&(seen[n.key]=1))).slice(0,30);
}
const seenAt=()=>+localStorage.getItem('sathi-n-'+uid)||0;
async function open(){
  page.textContent='';const note=mk('p','Loading…');
  page.append(mk('button','🏠 Home',()=>page.style.display='none'),mk('h2','Notifications'),note);page.style.display='block';
  const list=await collect(),old=seenAt();
  note.textContent=list.length?'':'No notifications yet.';
  list.forEach(n=>{const row=mk('div',n.text,()=>{if(n.go){page.style.display='none';n.go()}});row.style.cssText='padding:12px;margin:8px 0;border-radius:10px;overflow-wrap:anywhere;background:'+(n.t>old?'#263951':'#242526');row.append(mk('div',new Date(n.t).toLocaleString()));page.append(row)});
  localStorage.setItem('sathi-n-'+uid,Date.now());$('hbd').classList.add('hide');
}
$('hbN').onclick=open;
const dot=async()=>{if(!uid||document.hidden||$('s-home').classList.contains('hide'))return;const l=await collect();$('hbd').classList.toggle('hide',!(l[0]&&l[0].t>seenAt()))};
setTimeout(dot,4000);setInterval(dot,60000);
addEventListener('popstate',()=>{page.style.display='none'});
// Android app: back goes to the previous screen; press twice on home to leave.
const app=window.Capacitor?.Plugins?.App;let last=0;
if(app)app.addListener('backButton',()=>{
  const over=[...document.body.children].filter(e=>['100000','100001'].includes(e.style.zIndex)&&e.style.display!=='none').sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];
  if(over){if(over.style.display==='flex')over.querySelector('button').click();else over.style.display='none'}
  else if(!$('ov').classList.contains('hide'))closePost();
  else if(!$('grp').classList.contains('hide'))show('s-home');
  else if(!$('s-start').classList.contains('hide')&&P.ok)show('s-home');
  else if(Date.now()-last<2000)app.exitApp();
  else{last=Date.now();toast('Press back again to leave the app.')}
});
})();
