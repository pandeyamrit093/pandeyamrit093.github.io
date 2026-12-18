// Nearby people: opt-in, request, accept, then share exact location.
(()=>{
const btn=$('nb'),box=document.createElement('div');box.style.cssText='display:block;width:100%';btn.style.cssText='display:block;width:100%;min-height:52px';btn.after(box);
let on=false,watch=null,pos=null,beat=null,people={},reqs={},mine={},theirs={},spots={},blocked={},refs=[],me=null;
const TS=firebase.database.ServerValue.TIMESTAMP,STEP=.005;
const coarse=v=>Math.round(v/STEP)*STEP;
const age=d=>(Date.now()-new Date(d))/31557600000;
const km=(a,b)=>{const r=Math.PI/180,x=(b.lng-a.lng)*r*Math.cos((a.lat+b.lat)*r/2),y=(b.lat-a.lat)*r;return Math.hypot(x,y)*6371};
const fail=e=>toast('Nearby: '+(e.code||e.message));
const listen=(path,fn)=>{const r=db.ref(path);r.on('value',s=>{fn(s.val());draw()},fail);refs.push(r)};
function publish(){
  if(!on||!pos)return;
  db.ref('nearby/'+me).set({name:P.name.slice(0,40),photo:P.photo||'',lat:coarse(pos.lat),lng:coarse(pos.lng),t:TS}).catch(fail);
  for(const u in mine)if(theirs[u])db.ref('share/'+me+'/'+u).set({lat:pos.lat,lng:pos.lng,t:TS}).catch(()=>{});
}
const follow={};
function track(u){
  if(follow[u])return;follow[u]=1;
  const a=db.ref('ok/'+u+'/'+me);refs.push(a);
  a.on('value',s=>{
    theirs[u]=!!s.val();
    const r=db.ref('share/'+u+'/'+me);r.off();delete spots[u];
    if(theirs[u]&&mine[u]){refs.push(r);r.on('value',v=>{spots[u]=v.val();draw()},()=>{});publish()}
    draw();
  },()=>{});
}
function start(){
  if(!auth.currentUser||auth.currentUser.isAnonymous)return toast('Sign in with email or Google to use Nearby.');
  if(!P.name||!(age(P.dob)>=18))return toast('Nearby is for people aged 18 or over. Check your profile.');
  if(!confirm('Others using Nearby will see your name and rough area. Turn on?'))return;
  on=true;me=uid;btn.textContent='Turn Nearby off';
  db.ref('nearby/'+me).onDisconnect().remove();db.ref('share/'+me).onDisconnect().remove();
  watch=navigator.geolocation.watchPosition(p=>{const first=!pos;pos={lat:p.coords.latitude,lng:p.coords.longitude};if(first){publish();draw()}},()=>{toast('Allow location to use Nearby.');stop()},{enableHighAccuracy:true});
  beat=setInterval(publish,20000);
  listen('nearby',v=>people=v||{});
  listen('ok/'+me,v=>{mine=v||{};Object.keys(mine).forEach(u=>{track(u)})});
  listen('req/'+me,v=>{reqs=v||{};Object.keys(reqs).forEach(track)});
  listen('block/'+me,v=>blocked=v||{});
}
function stop(){
  on=false;navigator.geolocation.clearWatch(watch);clearInterval(beat);
  refs.forEach(r=>r.off());refs=[];
  if(me){db.ref('nearby/'+me).remove().catch(()=>{});db.ref('share/'+me).remove().catch(()=>{})}
  pos=null;people={};reqs={};mine={};theirs={};spots={};blocked={};for(const k in follow)delete follow[k];
  box.textContent='';btn.textContent='Turn Nearby on';
}
const ask=u=>db.ref().update({['ok/'+me+'/'+u]:true,['req/'+u+'/'+me]:{name:P.name.slice(0,40),t:TS}}).then(()=>{track(u);toast('Request sent.')}).catch(fail);
const accept=u=>db.ref('ok/'+me+'/'+u).set(true).then(()=>{delete follow[u];track(u)}).catch(fail);
const end=u=>{delete spots[u];return Promise.all(['ok/'+me+'/'+u,'share/'+me+'/'+u,'req/'+me+'/'+u,'req/'+u+'/'+me].map(p=>db.ref(p).remove().catch(()=>{})))};
const block=u=>{if(confirm('Block this person?'))db.ref('block/'+me+'/'+u).set(true).then(()=>end(u)).catch(fail)};
const report=u=>{const why=prompt('What happened?');if(why)db.ref('report/'+me+'/'+u).set({why:why.slice(0,300),t:TS}).then(()=>toast('Report saved.')).catch(fail)};
const safePhoto=v=>(typeof v==='string'&&v.length<=60000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+={0,2}$/.test(v))?v:'';
const profPhoto={};
function fetchPhoto(u){if(u in profPhoto)return;profPhoto[u]='';try{db.ref('users/'+u+'/photo').get().then(s=>{const v=safePhoto(s.val());if(v){profPhoto[u]=v;draw()}}).catch(()=>{})}catch(e){}}
function draw(){
  if(!on)return;box.textContent='';
  const ids=new Set([...Object.keys(people),...Object.keys(reqs),...Object.keys(mine)]);
  ids.delete(me);
  for(const u of ids){
    if(blocked[u])continue;
    const p=people[u],linked=mine[u]&&theirs[u],asked=reqs[u]&&!mine[u];
    const d=p&&pos?km(pos,p):null,near=d!==null&&d<=1.2&&Date.now()-p.t<120000;
    if(!linked&&!asked&&!near)continue;
    const name=((p&&p.name)||(reqs[u]&&reqs[u].name)||'Friend');
    const row=document.createElement('div');row.className='person';row.style.cssText='display:flex;flex-wrap:wrap;gap:10px;align-items:center;width:100%';
    const av=document.createElement('div');av.className='av';av.style.cssText='width:56px;height:56px;font-size:22px;flex:none';
    const ph=safePhoto(p&&p.photo)||profPhoto[u]||'';if(!ph)fetchPhoto(u);
    if(ph){const im=document.createElement('img');im.src=ph;im.alt='';av.append(im)}else av.textContent=(name.trim()[0]||'?').toUpperCase();
    const m=document.createElement('div');m.className='m';m.style.cssText='flex:1;min-width:140px';
    const label=document.createElement('b');label.textContent=name;
    const sub=document.createElement('span');sub.style.display='block';
    sub.textContent=linked?'Connected':asked?'Wants to connect':mine[u]?'Waiting for accept':(d!==null?'within about '+Math.max(0.1,Math.round(d*10)/10)+' km':'Nearby');
    m.append(label,sub);
    const acts=document.createElement('div');acts.className='acts';acts.style.cssText='flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px';
    const add=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.style.cssText='flex:1 1 140px;min-height:52px';b.onclick=fn;acts.append(b)};
    if(linked){
      const sp=spots[u];
      if(sp){const a=document.createElement('a');a.href='https://www.google.com/maps?q='+Number(sp.lat)+','+Number(sp.lng);a.target='_blank';a.rel='noopener';a.textContent='See on map';a.style.cssText='flex:1 1 140px;min-height:52px;display:flex;align-items:center;justify-content:center';acts.append(a)}
      add('Stop',()=>end(u));
    }else if(asked){add('Accept',()=>accept(u));add('Decline',()=>end(u))}
    else if(mine[u]){add('Cancel request',()=>end(u))}
    else{add('Send request',()=>ask(u))}
    add('Add friend',()=>{db.ref().update({['friends/'+me+'/'+u]:name.slice(0,40),['freq/'+me+'/'+u]:null,['freq/'+u+'/'+me]:{name:P.name.slice(0,40),t:TS}}).then(()=>toast('Done. Your friend must open Friends & messages and tap Accept.')).catch(fail)});
    add('Block',()=>block(u));add('Report',()=>report(u));
    row.append(av,m,acts);box.append(row);
  }
  if(!box.children.length)box.textContent='No one nearby yet.';
}
btn.textContent='Turn Nearby on';
btn.onclick=()=>on?stop():start();
auth.onAuthStateChanged(u=>{if(on&&(!u||u.uid!==me))stop()});
})();
