// Friends: find by name, request, accept, private messages.
(()=>{
const card=$('nb').closest('.row').parentElement,mk=(tag,text,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
const home=card.cloneNode(false);home.removeAttribute('id');
home.append(mk('h2','Friends'),mk('p','Find friends by name and send private messages.'),mk('button','Friends & messages',()=>open()));
home.lastChild.className='sec';card.before(home);
const panel=mk('div');panel.style.cssText='position:fixed;inset:0;z-index:100000;background:#18191a;color:#eee;display:none;flex-direction:column;padding:12px;gap:8px';
const top=mk('div'),title=mk('b'),body=mk('div'),bar=mk('div');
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
function talk(u,name){
  leaveChat();chat=u;
  const path='dm/'+(me<u?me+'/'+u:u+'/'+me);
  top.textContent='';
  top.append(mk('button','Back',draw),' ',mk('b',name+' '),
    mk('button','Block',()=>{if(confirm('Block this person?'))db.ref('block/'+me+'/'+u).set(true).then(()=>remove(u)).then(draw).catch(fail)}),' ',
    mk('button','Report',()=>{const why=prompt('What happened?');if(why)db.ref('report/'+me+'/'+u).set({why:why.slice(0,300),t:TS}).then(()=>toast('Report saved.')).catch(fail)}));
  body.textContent='';bar.textContent='';
  const input=mk('input');input.placeholder='Message';input.maxLength=500;input.style.flex='1';
  const send=()=>{const text=input.value.trim();if(!text)return;input.value='';input.focus();db.ref(path).push({from:me,text,t:TS}).catch(fail)};
  input.onkeydown=e=>{if(e.key==='Enter')send()};
  bar.append(input,mk('button','Send',send));
  chatRef=db.ref(path).limitToLast(50);
  chatRef.on('child_added',s=>{
    const m=s.val(),line=mk('div'),bubble=mk('span',m.text);
    line.style.cssText='margin:6px 0;text-align:'+(m.from===me?'right':'left');
    bubble.style.cssText='display:inline-block;max-width:80%;padding:8px 12px;border-radius:14px;text-align:left;overflow-wrap:anywhere;color:#fff;background:'+(m.from===me?'#0b57d0':'#3a3b3c');
    line.append(bubble);body.append(line);body.scrollTop=body.scrollHeight;
  },fail);
}
window.openChat=(u,name)=>{open();if(panel.style.display==='flex')talk(u,name)};
auth.onAuthStateChanged(u=>{if(me&&(!u||u.uid!==me))close()});
})();
