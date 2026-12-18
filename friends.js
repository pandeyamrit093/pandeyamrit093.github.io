// Friends: find by name, request, accept, private messages.
(()=>{
const card=$('nb').closest('.row').parentElement,mk=(tag,text,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
const home=card.cloneNode(false);home.removeAttribute('id');
home.append(mk('h2','Friends'),mk('p','Find friends by name and send private messages.'),mk('button','Friends & messages',()=>open()));
home.lastChild.className='sec';card.before(home);
const panel=mk('div');panel.style.cssText='position:fixed;inset:0;z-index:100000;background:#18191a;color:#eee;display:none;flex-direction:column;padding:12px;gap:8px';
const top=mk('div'),title=mk('b'),body=mk('div'),bar=mk('div');
top.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center';
body.style.cssText='flex:1;overflow-y:auto';bar.style.cssText='display:flex;gap:8px';
panel.append(top,body,bar);document.body.append(panel);
const TS=firebase.database.ServerValue.TIMESTAMP;
let me=null,mine={},theirs={},reqs={},blocked={},refs=[],chat=null,chatRef=null,results=[];
const fail=e=>toast('Friends: '+(e.code||e.message));
const myName=()=>P.name.slice(0,40);
const on=(path,fn)=>{const r=db.ref(path);r.on('value',s=>fn(s.val()),fail);refs.push(r)};
const row=(name,...buttons)=>{const p=mk('p');p.append(mk('b',name+' '));buttons.forEach(([t,f])=>p.append(mk('button',t,f),' '));body.append(p)};
const follow={};
function track(u){
  if(follow[u])return;follow[u]=1;
  const r=db.ref('friends/'+u+'/'+me);refs.push(r);
  r.on('value',s=>{theirs[u]=s.val();if(!chat)draw()},()=>{});
}
function open(){
  const user=auth.currentUser;
  if(!user||user.isAnonymous)return toast('Sign in with email or Google first.');
  if(!P.name||!((Date.now()-new Date(P.dob))/31557600000>=18))return toast('Friend search is for people aged 18 or over. Check your profile.');
  close();me=uid;panel.style.display='flex';
  on('friends/'+me,v=>{mine=v||{};Object.keys(mine).forEach(track);if(!chat)draw()});
  on('freq/'+me,v=>{reqs=v||{};if(!chat)draw()});
  on('block/'+me,v=>blocked=v||{});
  draw();
}
function close(){
  leaveChat();refs.forEach(r=>r.off());refs=[];panel.style.display='none';
  mine={};theirs={};reqs={};results=[];for(const k in follow)delete follow[k];
}
function leaveChat(){if(chatRef)chatRef.off();chatRef=null;chat=null}
async function search(text){
  const q=text.trim().toLowerCase();if(q.length<2)return toast('Type at least 2 letters.');
  try{
    const s=await db.ref('find').orderByChild('key').startAt(q).endAt(q+'\uf8ff').limitToFirst(20).get();
    results=Object.entries(s.val()||{}).filter(([u])=>u!==me&&!blocked[u]);
    if(!results.length)toast('No one found. They must turn on "Let others find me".');
    draw();
  }catch(e){fail(e)}
}
const add=(u,name)=>db.ref().update({['friends/'+me+'/'+u]:name,['freq/'+u+'/'+me]:{name:myName(),t:TS}}).then(()=>{toast('Request sent.');results=[];draw()}).catch(fail);
const accept=(u,name)=>db.ref().update({['friends/'+me+'/'+u]:name,['freq/'+me+'/'+u]:null}).catch(fail);
const remove=u=>Promise.all(['friends/'+me+'/'+u,'freq/'+me+'/'+u,'freq/'+u+'/'+me].map(p=>db.ref(p).remove().catch(()=>{})));
function draw(){
  leaveChat();
  top.textContent='';top.append(mk('button','Close',close),' ',mk('b','Friends'));
  const typed=bar.querySelector('input')?.value||'';
  const keep=document.activeElement===bar.querySelector('input');
  bar.textContent='';const input=mk('input');input.placeholder='Search by name';input.value=typed;input.style.flex='1';
  input.onkeydown=e=>{if(e.key==='Enter')search(input.value)};
  bar.append(input,mk('button','Search',()=>search(input.value)));if(keep)input.focus();
  body.textContent='';
  const visible=mk('p');
  visible.append(mk('button','Let others find me',()=>{if(confirm('Signed-in users will be able to search your name.'))db.ref('find/'+me).set({name:myName(),key:myName().toLowerCase()}).then(()=>toast('You can now be found.')).catch(fail)}),' ',mk('button','Hide me',()=>db.ref('find/'+me).remove().then(()=>toast('You are hidden.')).catch(fail)));
  body.append(visible);
  for(const [u,p] of results)if(!mine[u])row(p.name,['Add friend',()=>add(u,p.name)]);
  for(const u in reqs)if(!mine[u]&&!blocked[u])row(reqs[u].name+' wants to be friends',['Accept',()=>accept(u,reqs[u].name)],['Decline',()=>remove(u)]);
  for(const u in mine){
    if(theirs[u])row(mine[u],['Message',()=>talk(u,mine[u])],['Remove',()=>{if(confirm('Remove this friend?'))remove(u)}]);
    else row(mine[u]+' (waiting)',['Cancel',()=>remove(u)]);
  }
}
function shrink(f){return new Promise((ok,no)=>{
  const url=URL.createObjectURL(f),im=new Image();
  im.onerror=()=>{URL.revokeObjectURL(url);no(new Error('Not an image'))};
  im.onload=()=>{
    URL.revokeObjectURL(url);
    for(const [max,q] of [[900,.7],[720,.6],[560,.5],[420,.45]]){
      const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');
      c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      const d=c.toDataURL('image/jpeg',q);if(d.length<=130000)return ok(d);
    }
    no(new Error('Photo too big'));
  };
  im.src=url;
})}
function talk(u,name){
  leaveChat();chat=u;
  const path='dm/'+(me<u?me+'/'+u:u+'/'+me);
  top.textContent='';
  const callBtn=mk('button','\u{1F4F9} Video call',()=>{
    callBtn.textContent='\u{1F4F9} Calling…';
    const reset=()=>{callBtn.textContent='\u{1F4F9} Video call'};
    if(window.startFriendVideoCall){
      try{Promise.resolve(window.startFriendVideoCall(u,name)).catch(e=>toast('Video call could not start: '+((e&&e.message)||e))).finally(()=>setTimeout(reset,3000))}
      catch(e){reset();toast('Video call could not start: '+((e&&e.message)||e))}
    }else{reset();toast('Video call is still loading. Wait a few seconds, refresh this page, then tap again.')}
  });
  callBtn.style.cssText='background:#1b7a3d;color:#fff;font-weight:700;min-height:52px;padding:12px 16px;border-radius:12px';
  if(window.watchFriendCall)window.watchFriendCall(u);
  const who=mk('b',name+' ');who.style.cssText='flex:1;min-width:90px;overflow-wrap:anywhere';
  top.append(mk('button','Back',draw),who,callBtn,
    mk('button','Block',()=>{if(confirm('Block this person?'))db.ref('block/'+me+'/'+u).set(true).then(()=>remove(u)).then(draw).catch(fail)}),' ',
    mk('button','Report',()=>{const why=prompt('What happened?');if(why)db.ref('report/'+me+'/'+u).set({why:why.slice(0,300),t:TS}).then(()=>toast('Report saved.')).catch(fail)}));
  body.textContent='';bar.textContent='';
  const input=mk('input');input.placeholder='Message';input.maxLength=500;input.style.flex='1';
  const send=()=>{const text=input.value.trim();if(!text)return;input.value='';input.focus();db.ref(path).push({from:me,text,t:TS}).catch(fail)};
  input.onkeydown=e=>{if(e.key==='Enter')send()};
  const file=mk('input');file.type='file';file.accept='image/*';file.multiple=true;file.style.display='none';
  file.onchange=async()=>{
    const all=[...file.files],fs=all.slice(0,10);file.value='';if(all.length>10)toast('Max 10 photos at once.');
    for(const f of fs){
      try{const photo=await shrink(f);await db.ref(path).push({from:me,text:'\u{1F4F7} Photo',photo,t:TS})}
      catch(e){toast('Photo not sent: '+(e.code||e.message))}
    }
  };
  bar.append(mk('button','\u{1F4F7}',()=>file.click()),file,input,mk('button','Send',send));
  chatRef=db.ref(path).limitToLast(50);
  chatRef.on('child_added',s=>{
    const m=s.val(),line=mk('div'),bubble=mk('span',m.photo?'':m.text);
    line.style.cssText='margin:6px 0;text-align:'+(m.from===me?'right':'left');
    bubble.style.cssText='display:inline-block;max-width:80%;padding:8px 12px;border-radius:14px;text-align:left;overflow-wrap:anywhere;color:#fff;background:'+(m.from===me?'#0b57d0':'#3a3b3c');
    if(m.photo&&/^data:image\/jpeg;base64,/.test(m.photo)){
      const im=document.createElement('img');im.src=m.photo;im.style.cssText='display:block;max-width:100%;max-height:260px;border-radius:10px;cursor:zoom-in';
      im.onclick=()=>{const o=mk('div');o.style.cssText='position:fixed;inset:0;z-index:100002;background:#000e;display:flex;align-items:center;justify-content:center';const b=document.createElement('img');b.src=m.photo;b.style.cssText='max-width:100%;max-height:100%';o.append(b);o.onclick=()=>o.remove();document.body.append(o)};
      bubble.append(im);
    }
    line.append(bubble);body.append(line);body.scrollTop=body.scrollHeight;
  },fail);
}
window.openChat=(u,name)=>{open();if(panel.style.display==='flex')talk(u,name)};
auth.onAuthStateChanged(u=>{if(me&&(!u||u.uid!==me))close()});
})();