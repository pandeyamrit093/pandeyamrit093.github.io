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
