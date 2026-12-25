(() => {
 const dialog=document.getElementById('tutorial-dialog'), screen=document.getElementById('tutorial-screen'), help=document.getElementById('tutorial-help');
 let player, generation=0, api;
 function loadAPI(){
  if(window.YT && YT.Player) return Promise.resolve();
  if(!api) api=new Promise((resolve,reject)=>{
   window.onYouTubeIframeAPIReady=resolve;
   const script=document.createElement('script'); script.src='https://www.youtube.com/iframe_api'; script.onerror=reject; document.head.append(script);
   setTimeout(()=>reject(new Error('Player unavailable')),15000);
  }).catch(e=>{api=null;throw e;});
  return api;
 }
 function cleanup(){generation++; if(player){try{player.destroy();}catch(e){} player=null;} screen.replaceChildren();}
 document.querySelectorAll('[data-video]').forEach(link=>link.addEventListener('click',async e=>{
  if(!dialog.showModal) return;
  e.preventDefault(); cleanup(); const token=generation;
  document.getElementById('tutorial-title').textContent=link.dataset.title;
  document.getElementById('tutorial-external').href=link.href;
  help.textContent='Loading player…'; dialog.showModal();
  try {await loadAPI(); if(token!==generation || !dialog.open)return;
   const mount=document.createElement('div'); screen.append(mount);
   player=new YT.Player(mount,{videoId:link.dataset.video,playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,origin:location.origin},events:{onReady:event=>{if(token!==generation)return;event.target.setVolume(25);help.textContent='Volume set to 25%. Press play to begin.';},onError:()=>{if(token===generation)help.textContent='Video unavailable here. Use the YouTube link below.';}}});
  } catch(e){if(token===generation)help.textContent='Could not load the player. Use the YouTube link below.';}
 }));
 document.getElementById('tutorial-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',cleanup);
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
})();
