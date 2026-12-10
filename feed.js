// Home news feed: composer, friends' posts, public suggestions.
(()=>{
const mk=(tag,text,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
const TS=firebase.database.ServerValue.TIMESTAMP;let me=null,refs=[],job=0;
const fail=e=>toast('Feed: '+(e.code||e.message));
const off=()=>{refs.forEach(r=>r.off());refs=[]};
document.head.append(mk('style','[hidden]{display:none!important}'));
const home=$('s-home'),tiles=home.querySelector('.qa'),pill=$('hpill'),icon=home.querySelector('.gi');
const adult=()=>(Date.now()-new Date(P.dob))/31557600000>=18;
// Keep the big cards hidden until their tile is tapped.
const nearCard=$('nb').closest('.row').parentElement,warn=home.querySelector('.warn');
const friendBtn=[...home.querySelectorAll('button')].find(b=>b.textContent==='Friends & messages');
const cards=[$('cgc'),$('jgc'),nearCard,warn];
if(friendBtn)friendBtn.parentElement.hidden=true;
const only=(...list)=>{const was=!list[0].hidden;cards.forEach(c=>c.hidden=true);if(!was){list.forEach(c=>c.hidden=false);list[0].scrollIntoView({behavior:'smooth',block:'center'})}};
cards.forEach(c=>c.hidden=true);
$('qa1').onclick=()=>only($('cgc'));$('qa2').onclick=()=>only($('jgc'));
$('qa3').onclick=()=>only(nearCard,warn);
const fr=mk('button','',()=>friendBtn&&friendBtn.click());fr.type='button';fr.className='sec';fr.append(mk('i','\u{1F465}'),'Friends');
tiles.append(fr);tiles.style.gridTemplateColumns='repeat(4,1fr)';
$('hbS').onclick=()=>fr.click();
// Composer
const editor=mk('div'),text=mk('textarea'),file=mk('input'),who=mk('select'),picked=mk('p');
editor.className='card';editor.hidden=true;text.placeholder="What's on your mind?";text.maxLength=1000;text.rows=3;text.style.width='100%';
file.type='file';file.accept='image/*';file.hidden=true;
who.append(new Option('Friends only','friends'),new Option('Public (anyone signed in, 18+)','public'));
const post=mk('button','Post',async()=>{
  const f=file.files[0],words=text.value.trim(),pub=who.value==='public';
  if(!signedIn())return toast('Sign in with email or Google first.');
  if(!f&&!words)return toast('Write something or add a photo.');
  if(pub&&!adult())return toast('Public posts are for people aged 18 or over.');
  post.disabled=true;
  try{
    const data={name:P.name.slice(0,40),t:TS};if(words)data.text=words;if(f)data.photo=await shrink(f);if(pub)data.pub=true;
    const ref=db.ref('posts/'+uid).push();await ref.set(data);
    if(pub)await db.ref('public/'+ref.key).set({a:uid,t:TS});
    text.value='';file.value='';picked.textContent='';who.value='friends';editor.hidden=true;load();
  }catch(e){fail(e)}
  post.disabled=false;
});
editor.append(text,picked,who,post,file);tiles.before(editor);
pill.textContent="What's on your mind?";
pill.onclick=()=>{editor.hidden=false;text.focus()};
icon.style.cursor='pointer';icon.removeAttribute('aria-hidden');icon.onclick=()=>file.click();
file.onchange=()=>{editor.hidden=false;picked.textContent=file.files[0]?'Photo: '+file.files[0].name:''};
const feed=mk('div');home.append(feed);
const signedIn=()=>auth.currentUser&&!auth.currentUser.isAnonymous&&P.name;
const addFriend=(u,name)=>{
  if(!adult())return toast('Adding new people is for ages 18 or over.');
  db.ref().update({['friends/'+me+'/'+u]:name.slice(0,40),['freq/'+me+'/'+u]:null,['freq/'+u+'/'+me]:{name:P.name.slice(0,40),t:TS}}).then(()=>toast('Friend request sent.')).catch(fail);
};
async function shrink(file){
  const img=await createImageBitmap(file);
  for(const [side,q] of [[1000,.7],[800,.6],[600,.5]]){
    const k=Math.min(1,side/Math.max(img.width,img.height)),c=document.createElement('canvas');
    c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const url=c.toDataURL('image/jpeg',q);if(url.length<=250000)return url;
  }
  throw Error('That photo is too big.');
}
async function share(p){
  if(!signedIn())return toast('Sign in first.');
  if(!confirm('Share to your own feed? Your friends will see it.'))return;
  const data={name:P.name.slice(0,40),t:TS,text:('Shared from '+p.name+': '+(p.text||'')).slice(0,1000)};if(p.photo)data.photo=p.photo;
  try{await db.ref('posts/'+uid).push().set(data);toast('Shared to your feed.');load()}catch(e){fail(e)}
}
function show(author,id,p,stranger){
  const el=mk('div');el.style.cssText='background:#242526;border-radius:12px;padding:12px;margin:12px 0;overflow-wrap:anywhere';
  const head=mk('div','',()=>viewProfile(author,p.name)),pic=mk('img');head.style.cssText='display:flex;gap:8px;align-items:center;cursor:pointer';
  pic.alt='';pic.style.cssText='width:40px;height:40px;border-radius:50%;object-fit:cover';pic.hidden=true;head.append(pic,mk('b',p.name));
  getCard(author).then(c=>{if(c&&c.photo&&c.photo.startsWith('data:image/')){pic.src=c.photo;pic.hidden=false}});
  el.append(head,mk('div',new Date(p.t).toLocaleString()));
  if(p.text){const t=mk('p',p.text);t.style.whiteSpace='pre-wrap';el.append(t)}
  if(p.photo&&p.photo.startsWith('data:image/jpeg;base64,')){const i=mk('img');i.src=p.photo;i.alt='Photo';i.style.cssText='width:100%;border-radius:8px';el.append(i)}
  const bar=mk('p'),list=mk('div'),key=author+'/'+id;let liked=false;
  const like=mk('button','Like',()=>db.ref('likes/'+key+'/'+me).set(liked?null:true).catch(fail));
  bar.append(like,' ',mk('button','Share',()=>share(p)),' ');
  if(author===me)bar.append(mk('button','Delete',()=>{if(confirm('Delete this post?'))db.ref('public/'+id).remove().catch(()=>{}).then(()=>1),Promise.all(['likes/','comments/','posts/'].map(k=>db.ref(k+key).remove())).then(load).catch(fail)}));
  else bar.append(mk('button','Report',()=>{const why=prompt('What is wrong with this post?');if(why)db.ref('report/'+me+'/'+author).set({why:(id+': '+why).slice(0,300),t:TS}).then(()=>toast('Report saved.')).catch(fail)}));
  const input=mk('input'),line=mk('div');input.placeholder='Write a comment';input.maxLength=300;input.style.width='70%';
  const send=()=>{const text=input.value.trim();if(!text)return;input.value='';db.ref('comments/'+key).push({uid:me,name:P.name.slice(0,40),text,t:TS}).catch(fail)};
  input.onkeydown=e=>{if(e.key==='Enter')send()};line.append(input,mk('button','Send',send));
  if(stranger)bar.append(' ',mk('button','Add friend',()=>addFriend(author,p.name)));
  el.append(bar,list,line);feed.append(el);
  const likes=db.ref('likes/'+key),comments=db.ref('comments/'+key);refs.push(likes,comments);
  likes.on('value',s=>{const v=s.val()||{},n=Object.keys(v).length;liked=!!v[me];like.textContent=(liked?'Liked':'Like')+(n?' '+n:'')},()=>{});
  comments.on('value',s=>{
    list.textContent='';
    s.forEach(c=>{
      const v=c.val(),row=mk('p');row.append(mk('b',v.name+': '),v.text+' ');
      if(v.uid===me||author===me)row.append(mk('button','✕',()=>c.ref.remove().catch(fail)));
      list.append(row);
    });
  },()=>{});
}
async function get(path){try{return await db.ref(path).get()}catch(e){return null}}
async function load(){
  const mine=++job;off();feed.textContent='';
  if(!signedIn()){feed.append(mk('p','Sign in with email or Google to see posts.'));return}
  me=uid;feed.append(mk('button','Refresh posts',load));
  const friends=(await get('friends/'+me))?.val()||{},blocked=(await get('block/'+me))?.val()||{},all=[];
  await Promise.all([me,...Object.keys(friends)].map(async u=>{
    (await get('posts/'+u))?.forEach(s=>{all.push([u,s.key,s.val()])});
  }));
  const extra=[];let people=[];
  if(adult()){
    const index=[];(await db.ref('public').orderByKey().limitToLast(20).get().catch(()=>null))?.forEach(s=>{index.push([s.key,s.val().a])});
    await Promise.all(index.map(async([id,a])=>{
      if(a===me||blocked[a]||all.some(x=>x[1]===id))return;
      const p=(await get('posts/'+a+'/'+id))?.val();if(p)extra.push([a,id,p,!friends[a]]);
    }));
    const found=(await db.ref('find').limitToFirst(30).get().catch(()=>null))?.val()||{};
    people=Object.entries(found).filter(([u])=>u!==me&&!friends[u]&&!blocked[u]).slice(0,5);
  }
  if(mine!==job)return;
  if(people.length){
    const box=mk('div');box.className='card';box.append(mk('h2','People you may know'));
    for(const [u,p] of people){const row=mk('p',p.name+' ');row.append(mk('button','Add friend',()=>addFriend(u,p.name)));box.append(row)}
    feed.append(box);
  }
  const list=[...all,...extra].filter(x=>!blocked[x[0]]).sort((a,b)=>b[2].t-a[2].t).slice(0,30);
  if(!list.length)feed.append(mk('p','No posts yet.'));
  list.forEach(x=>show(...x));
}
let visible=false;
const check=()=>{const now=!home.classList.contains('hide');if(now&&!visible){visible=true;load()}else if(!now){visible=false;job++;off()}};
new MutationObserver(check).observe(home,{attributes:true,attributeFilter:['class']});
auth.onAuthStateChanged(()=>{visible=false;check()});
})();
