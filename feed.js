// News feed for friends: photo and status posts, likes, comments, share.
(()=>{
const mk=(tag,text,fn)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(fn)e.onclick=fn;return e};
const card=$('nb').closest('.row').parentElement,home=card.cloneNode(false);home.removeAttribute('id');
const go=mk('button','Open news feed',()=>open());go.className='sec';
home.append(mk('h2','News feed'),mk('p','Post photos and updates for your friends.'),go);card.before(home);
const panel=mk('div');panel.style.cssText='position:fixed;inset:0;z-index:100000;background:#18191a;color:#eee;display:none;overflow-y:auto;padding:12px';
document.body.append(panel);
const TS=firebase.database.ServerValue.TIMESTAMP;let me=null,refs=[],job=0;
const fail=e=>toast('Feed: '+(e.code||e.message));
const off=()=>{refs.forEach(r=>r.off());refs=[]};
const close=()=>{job++;off();panel.style.display='none'};
async function shrink(file){
  const img=await createImageBitmap(file);
  for(const [side,q] of [[1000,.7],[800,.6],[600,.5]]){
    const k=Math.min(1,side/Math.max(img.width,img.height)),c=document.createElement('canvas');
    c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    const url=c.toDataURL('image/jpeg',q);if(url.length<=250000)return url;
  }
  throw Error('That photo is too big.');
}
function composer(){
  const text=mk('textarea'),file=mk('input'),box=mk('div');
  text.placeholder="What's on your mind?";text.maxLength=1000;text.rows=3;text.style.width='100%';
  file.type='file';file.accept='image/*';
  const post=mk('button','Post',async()=>{
    const f=file.files[0],words=text.value.trim();if(!f&&!words)return toast('Write something or add a photo.');
    post.disabled=true;
    try{
      const data={name:P.name.slice(0,40),t:TS};if(words)data.text=words;if(f)data.photo=await shrink(f);
      await db.ref('posts/'+me).push(data);load();
    }catch(e){fail(e);post.disabled=false}
  });
  box.append(text,file,post);return box;
}
async function share(p){
  if(!confirm('Share outside Sathi? Check the person who posted is happy with that.'))return;
  const data={text:p.name+': '+(p.text||'')};
  try{
    if(p.photo){const b=await (await fetch(p.photo)).blob(),f=new File([b],'sathi.jpg',{type:'image/jpeg'});if(navigator.canShare?.({files:[f]}))data.files=[f]}
    if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.text);toast('Copied.')}
  }catch(e){if(e.name!=='AbortError')toast('Could not share.')}
}
function show(author,id,p){
  const el=mk('div');el.style.cssText='background:#242526;border-radius:12px;padding:12px;margin:12px 0;overflow-wrap:anywhere';
  el.append(mk('b',p.name),mk('div',new Date(p.t).toLocaleString()));
  if(p.text){const t=mk('p',p.text);t.style.whiteSpace='pre-wrap';el.append(t)}
  if(p.photo&&p.photo.startsWith('data:image/jpeg;base64,')){const i=mk('img');i.src=p.photo;i.alt='Photo';i.style.cssText='width:100%;border-radius:8px';el.append(i)}
  const bar=mk('p'),list=mk('div'),key=author+'/'+id;let liked=false;
  const like=mk('button','Like',()=>db.ref('likes/'+key+'/'+me).set(liked?null:true).catch(fail));
  bar.append(like,' ',mk('button','Share',()=>share(p)),' ');
  if(author===me)bar.append(mk('button','Delete',()=>{if(confirm('Delete this post?'))Promise.all(['likes/','comments/','posts/'].map(k=>db.ref(k+key).remove())).then(load).catch(fail)}));
  else bar.append(mk('button','Report',()=>{const why=prompt('What is wrong with this post?');if(why)db.ref('report/'+me+'/'+author).set({why:(id+': '+why).slice(0,300),t:TS}).then(()=>toast('Report saved.')).catch(fail)}));
  const input=mk('input'),line=mk('div');input.placeholder='Write a comment';input.maxLength=300;input.style.width='70%';
  const send=()=>{const text=input.value.trim();if(!text)return;input.value='';db.ref('comments/'+key).push({uid:me,name:P.name.slice(0,40),text,t:TS}).catch(fail)};
  input.onkeydown=e=>{if(e.key==='Enter')send()};line.append(input,mk('button','Send',send));
  el.append(bar,list,line);panel.append(el);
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
async function load(){
  const mine=++job;off();panel.textContent='';
  panel.append(mk('button','Close',close),' ',mk('button','Refresh',load),composer());
  const note=mk('p','Loading…');panel.append(note);
  try{
    const friends=Object.keys((await db.ref('friends/'+me).get()).val()||{}),all=[];
    await Promise.all([me,...friends].map(async u=>{
      try{(await db.ref('posts/'+u).limitToLast(10).get()).forEach(s=>{all.push([u,s.key,s.val()])})}catch(e){}
    }));
    if(mine!==job)return;
    note.textContent=all.length?'':'No posts yet.';
    all.sort((a,b)=>b[2].t-a[2].t).slice(0,30).forEach(x=>show(...x));
  }catch(e){fail(e)}
}
function open(){
  if(!auth.currentUser||auth.currentUser.isAnonymous)return toast('Sign in with email or Google first.');
  if(!P.name)return toast('Add your name in your profile first.');
  me=uid;panel.style.display='block';load();
}
auth.onAuthStateChanged(u=>{if(me&&(!u||u.uid!==me))close()});
})();
