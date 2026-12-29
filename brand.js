let ORG='OVERSEAS WORKERS WELFARE ADMINISTRATION',SET={};
const IC={save:'M5 3h12l4 4v14H3V3zM7 3v6h9M7 21v-7h10v7',add:'M12 5v14M5 12h14',edit:'M4 20h4L20 8l-4-4L4 16z',del:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6L6 18',down:'M12 3v12M7 11l5 5 5-5M4 21h16',print:'M7 8V3h10v5M5 17H3V8h18v9h-2M7 14h10v7H7z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM9 12a3 3 0 106 0 3 3 0 10-6 0',back:'M20 12H4M10 6l-6 6 6 6',next:'M4 12h16M14 6l6 6-6 6',up:'M12 20V4M6 10l6-6 6 6',copy:'M9 9h11v11H9zM5 15H4V4h11v1',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',cal:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',users:'M9 11a4 4 0 100-8 4 4 0 000 8M2 21c0-8 14-8 14 0M17 11a3 3 0 000-6M18 15c3 0 4 3 4 6',gear:'M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4',out:'M10 4H4v16h6M14 8l4 4-4 4M8 12h10',cam:'M3 7h4l2-3h6l2 3h4v13H3zM9 13a3 3 0 106 0 3 3 0 10-6 0',refresh:'M20 11a8 8 0 10-2 6M20 4v7h-7'};
const RULES=[[/save|confirm/,'save'],[/add|new|create/,'add'],[/edit|questions/,'edit'],[/delete|remove|clear/,'del'],[/check|accept & |yes|admit/,'check'],[/not accept|close/,'x'],[/download|export|backup/,'down'],[/print/,'print'],[/view|find|open|preview/,'eye'],[/previous|back/,'back'],[/next|continue/,'next'],[/^up/,'up'],[/^down/,'down'],[/copy/,'copy'],[/dashboard/,'chart'],[/registrants|audit|details/,'list'],[/event/,'cal'],[/staff|register|already/,'users'],[/sign out/,'out'],[/sign in|login/,'next'],[/camera|pass/,'cam'],[/refresh/,'refresh']];
function icons(){document.querySelectorAll('button').forEach(b=>{if(b.querySelector('svg'))return;const t=b.textContent.trim().toLowerCase(),r=/sign out/.test(t)?[0,'out']:/not accept/.test(t)?[0,'x']:RULES.find(x=>x[0].test(t));b.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24"><path d="${IC[r?r[1]:'gear']}"/></svg>`);});}
document.querySelector('header').insertAdjacentHTML('afterbegin','<img class="logo" src="logo.png" alt="" onerror="this.hidden=true"><div class="org"></div>');
document.body.insertAdjacentHTML('beforeend','<footer>This system is developed by OWWA RWO III</footer>');
function brand(s){
  SET=s;const st=document.documentElement.style;
  if(s.theme)st.setProperty('--theme',s.theme);if(s.accent)st.setProperty('--accent',s.accent);
  ORG=s.org||ORG;document.querySelector('.org').textContent=ORG;
  if(s.footer)document.querySelector('footer').textContent=s.footer;
  if(s.logo){const i=document.querySelector('.logo');i.src=s.logo;i.hidden=false;}
  const c=$('#ctext');if(c&&s.consent&&!c.dataset.own)c.textContent=s.consent;
  let a=$('#banner');if(!a){a=document.createElement('div');a.id='banner';document.querySelector('header').append(a);}a.textContent=s.announcement||'';
}
brand({});icons();new MutationObserver(icons).observe(document.body,{childList:true,subtree:true});
api('settings').then(brand).catch(()=>{});
