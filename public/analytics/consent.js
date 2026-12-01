(() => {
 'use strict';
 if (window.__portfolioAnalytics) return;
 const source = document.currentScript;
 const website = source?.dataset.website;
 const domain = source?.dataset.domain;
 if (!website || !domain || ![domain,'www.'+domain].includes(location.hostname)) return;
 window.__portfolioAnalytics = true;
 const key='audience-choice-v1', promptKey='audience-prompted-v1', day=86400000, acceptedLifetime=180*day, refusedLifetime=30*day;
 const doNotTrack=navigator.doNotTrack==='1', globalPrivacy=navigator.globalPrivacyControl===true;
 let explicitAgreement=false;
 let consent=null, loaded=false, loading=false, lastPage='', panel, previousFocus;
 const readConsent=()=>{
   explicitAgreement=false;
   try {
     const saved=JSON.parse(localStorage.getItem(key)||'null');
     if(!saved||!['yes','no'].includes(saved.value)||!Number.isFinite(saved.expires))return null;
     // Older records used 180 days for both choices; shorten existing refusals too.
     const decidedAt=Number.isFinite(saved.decidedAt)?saved.decidedAt:saved.expires-acceptedLifetime;
     const expires=Math.min(saved.expires,decidedAt+(saved.value==='yes'?acceptedLifetime:refusedLifetime));
     explicitAgreement=expires>Date.now()&&saved.value==='yes'&&saved.explicitAgreement===true;
     return expires>Date.now()?saved.value:null;
   }catch{return null}
 };
 consent=readConsent();
 // Bandeau automatique au plus une fois par 24 h : ignore, ferme par la croix
 // ou par Echap, il ne revient pas avant le lendemain. Refuser ou accepter
 // est garde 30 ou 180 jours.
 const promptedRecently=()=>{try{const at=Number(localStorage.getItem(promptKey));return Number.isFinite(at)&&Date.now()-at<day}catch{return false}};
 const markPrompted=()=>{try{localStorage.setItem(promptKey,String(Date.now()))}catch{}};
 const optedOut=()=>{try{return localStorage.getItem('umami.disabled')==='1'}catch{return false}};
 const allowed=()=>consent==='yes'&&!globalPrivacy&&(!doNotTrack||explicitAgreement)&&!optedOut();
 const path=()=>{
   const p=location.pathname.replace(/\/$/,'')||'/';
   if (/^\/(admin|dashboard|account|profile|profil|compte|settings|auth|reset|verify|api)(\/|$)/i.test(p))return null;
   if(domain==='florent-huitric.fr')return ['/', '/developpement-web-bretagne','/projets/vbcq','/projets/worduel','/projets/kostum','/projets/48h-volley','/projets/paris-entre-amis','/confidentialite'].includes(p)?p:null;
   const routes={
     'worduel.fr':['/','/register','/connexion','/game-mode-selection','/solo','/solo-no-auth','/duel','/leaderboard'],
     '48hvolley.cloud':['/','/blog','/cgv','/contact','/galerie','/inscriptions','/mentions-legales','/resultats','/tournoi','/welcome'],
     'bet.florent-huitric.fr':['/','/standings','/predictions','/leaderboard','/stats','/matches'],
     'coach.florent-huitric.fr':['/','/presentation','/login','/signup','/exercises','/training','/evaluation','/team','/players','/players/new']
   };
   if(routes[domain]?.includes(p))return p;
   if(domain==='48hvolley.cloud'){
     if(/^\/blog\/[^/]+$/.test(p))return '/blog/article';
     if(/^\/resultats\/[^/]+$/.test(p))return '/resultats';
     if(/^\/inscriptions\/confirmation\/[^/]+$/.test(p))return '/inscriptions/confirmation';
   }
   if(domain==='bet.florent-huitric.fr'){
     if(/^\/matches\/[^/]+\/details$/.test(p))return '/matches/details';
     if(/^\/matches\/[^/]+\/bet$/.test(p))return '/matches/bet';
   }
   if(domain==='coach.florent-huitric.fr'&&/^\/players\/[^/]+$/.test(p))return '/players/detail';
   return null;
 };
 const referrer=()=>{try {const r=new URL(document.referrer);return r.origin===location.origin?'':r.origin}catch{return ''}};
 window.portfolioBeforeSend=(type,payload)=>{
   if(!allowed()||!path())return false;
   // Never forward page titles, URL queries, dynamic IDs or form contents.
   return {...payload,url:path(),title:domain+' '+path(),referrer:referrer()};
 };
 const pageview=()=>{
   const p=path();if(!allowed()||!loaded||!p||p===lastPage)return;
   lastPage=p;
   window.umami.track(props=>({...props,url:p,title:domain+' '+p,referrer:referrer()}));
 };
 const track=(name,data={})=>{
   if(!allowed()||!loaded||!path())return;
   window.umami.track(name,data);
 };
 const start=()=>{
   if(!allowed()||loading)return;
   if(loaded){pageview();return}
   loading=true;
   const script=document.createElement('script');
   script.src='https://stats.florent-huitric.fr/script.js';
   script.async=true;script.dataset.websiteId=website;
   script.dataset.autoTrack='false';script.dataset.domains=domain+',www.'+domain;
   script.dataset.excludeSearch='true';script.dataset.excludeHash='true';script.dataset.doNotTrack='false';script.dataset.beforeSend='portfolioBeforeSend';
   script.onload=()=>{loaded=true;loading=false;pageview()};
   script.onerror=()=>{loading=false;script.remove()};
   document.head.appendChild(script);
 };
 const close=()=>{if(panel)panel.hidden=true;markPrompted();previousFocus?.focus?.()};
 const prompt=()=>{if(consent!==null||promptedRecently()||(panel&&!panel.hidden))return;markPrompted();show(false)};
 const choose=value=>{
   if(value==='yes'&&globalPrivacy)return;
   consent=value;explicitAgreement=value==='yes';lastPage='';
   if(value==='yes'){try{localStorage.removeItem('umami.disabled')}catch{}}
   try{localStorage.setItem(key,JSON.stringify({value,explicitAgreement,decidedAt:Date.now(),expires:Date.now()+(value==='yes'?acceptedLifetime:refusedLifetime)}))}catch{}
   close();if(value==='yes')start();
 };
 const host=document.createElement('div');
 host.id='portfolio-audience-controls';
 const shadow=host.attachShadow({mode:'open'});
 host.dataset.brand="";
 if(domain==='worduel.fr')host.dataset.brand='worduel';
 shadow.innerHTML="<style>\n :host{--ink:#f6eee1;--muted:#d1c4d5;--surface:#201827;--accent:#edd39b;--line:#8b778d;font:14px/1.55 system-ui,sans-serif;color:var(--ink);position:relative;z-index:2147483000}\n :host([data-brand=\"worduel\"]){--ink:#f3faf4;--muted:#d0e1d4;--surface:#172c22;--accent:#bce8a1;--line:#779782}\n \n *{box-sizing:border-box}[hidden]{display:none!important}\n .panel{position:fixed;inset:auto 20px 20px;margin:auto;max-width:960px;max-height:calc(100dvh - 32px);overflow:auto;padding:28px 32px;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:0 18px 65px #0005;display:grid;grid-template-columns:1fr auto;gap:16px 30px;animation:arrive .3s ease-out}\n .eyebrow{display:flex;align-items:center;gap:9px;grid-column:1/-1;font-size:10px;text-transform:uppercase;letter-spacing:.15em;color:var(--accent);font-weight:700;padding-right:24px}.star{font-size:22px;line-height:1}\n h2{font-size:22px;line-height:1.25;font-weight:600;margin:0 0 10px;letter-spacing:-.035em}p{margin:0;color:var(--muted);font-size:13px;max-width:60ch}\n .actions{display:flex;align-self:center;gap:10px;flex-wrap:wrap;max-width:290px}button{font:inherit;cursor:pointer;min-height:44px;border:1px solid var(--line);background:transparent;color:var(--ink);padding:11px 20px;border-radius:999px;transition:background .2s,transform .2s,border-color .2s}\n .actions button{flex:1;min-width:125px;font-size:13px;font-weight:600;background:color-mix(in srgb,var(--accent) 9%,var(--surface))}.actions button:hover{background:color-mix(in srgb,var(--accent) 18%,var(--surface));transform:translateY(-2px);border-color:var(--accent)}button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}\n a{color:var(--ink);text-underline-offset:3px}.details{display:inline-block;margin-top:10px;font-size:12px}.status{grid-column:1/-1;border-top:1px solid var(--line);padding-top:10px;font-size:12px}\n .close{position:absolute;right:12px;top:10px;border:0;font-size:22px;min-width:44px;padding:0}.settings{position:fixed;bottom:12px;left:12px;box-shadow:0 3px 15px #0003;background:var(--surface);font-size:11px;padding:8px 13px;min-height:44px}.panel:not([hidden])~.settings{visibility:hidden}\n @keyframes arrive{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n @media(max-width:650px){.panel{inset:auto 12px 12px;padding:22px;grid-template-columns:1fr;gap:14px;border-radius:18px}.actions{max-width:none;width:100%}.actions button{min-width:0}h2{font-size:21px}.settings{bottom:10px;left:10px}.eyebrow{font-size:9px}}\n @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n</style><section class=\"panel\" role=\"dialog\" aria-labelledby=\"audience-title\" hidden><button class=\"close\" aria-label=\"Fermer les préférences\">×</button><div class=\"eyebrow\"><span class=\"star\" aria-hidden=\"true\">✧</span> Votre visite, votre choix</div><div><h2 id=\"audience-title\">Un peu de lumière sur vos visites ?</h2><p>Avec votre accord, les statistiques nous aident à améliorer ce site. Aucun contenu de formulaire ni enregistrement de session. Le site fonctionne aussi sans ces statistiques.</p><a class=\"details\" href=\"https://florent-huitric.fr/confidentialite\" target=\"_blank\" rel=\"noopener\">Cookies & confidentialité ↗</a></div><div class=\"actions\"><button data-choice=\"no\">Refuser</button><button data-choice=\"yes\">Accepter</button></div><p class=\"status\" hidden aria-live=\"polite\"></p></section>";
 panel=shadow.querySelector('.panel');
 shadow.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.choice)));
 shadow.querySelector('.close').addEventListener('click',()=>{close()});
 panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}});
 const show=(focus=true)=>{
   previousFocus=document.activeElement;panel.hidden=false;
   const disabled=globalPrivacy;
   const status=shadow.querySelector('.status');status.hidden=false;
   status.textContent=disabled?'Le signal Global Privacy Control est actif : les statistiques restent bloquées. Vous pouvez enregistrer votre refus.':consent==='yes'?'Votre choix actuel : statistiques autorisées. Vous pouvez retirer votre accord à tout moment.':consent==='no'?'Votre choix actuel : statistiques refusées.':'Aucune statistique avant votre accord. Votre choix peut être modifié ici à tout moment.';
   shadow.querySelector('.actions').hidden=false;
   shadow.querySelector('[data-choice="yes"]').disabled=disabled;
   if(!disabled&&(doNotTrack||optedOut())&&!allowed())status.textContent='Les statistiques sont désactivées par défaut. Vous pouvez les autoriser pour ce site en cliquant sur Accepter, ou confirmer votre refus.';
   if(focus)shadow.querySelector('.close').focus();
 };
 window.addEventListener('portfolio:privacy',()=>show());
 {
   const button=document.createElement('button');button.className='settings';button.textContent='✧ Cookies & confidentialité';button.addEventListener('click',()=>show());shadow.appendChild(button);
 }
 const init=()=>{
   document.body.appendChild(host);
   if(consent===null)prompt();else start();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 const navigate=()=>{
   // Changer de page ne rouvre jamais le bandeau : seul compte le delai de 24 h.
   consent=readConsent();
   if(consent!==null&&allowed())start();
 };
 for(const method of ['pushState','replaceState']){
   const original=history[method];
   history[method]=function(...args){const result=original.apply(this,args);queueMicrotask(navigate);return result};
 }
 addEventListener('popstate',navigate);
 addEventListener('storage',event=>{if(event.key===key){consent=readConsent();lastPage='';if(consent!==null){if(panel)panel.hidden=true;if(allowed())start()}}});
 document.addEventListener('click',event=>{
   const anchor=event.target.closest?.('a[href]');if(!anchor)return;
   if(anchor.href.startsWith('mailto:')){track('contact-email');return}
   try{
     const url=new URL(anchor.href);
     if(url.origin===location.origin&&url.hash==='#contact'){track('contact-open');return}
     const projects={'www.vbcq.levillage.org':'vbcq','vbcq.levillage.org':'vbcq','worduel.fr':'worduel','kostum.fr':'kostum','48hvolley.cloud':'48h-volley','bet.florent-huitric.fr':'paris-entre-amis'};
     if(url.origin!==location.origin&&projects[url.hostname])track('project-visit',{project:projects[url.hostname]});
     else if(['github.com','www.linkedin.com'].includes(url.hostname))track('social-visit',{platform:url.hostname==='github.com'?'github':'linkedin'});
   }catch{}
 });
 addEventListener('portfolio:contact-sent',()=>track('contact-sent'));
 const seen=new Set();let scheduled=false;
 const sections=()=>{
   scheduled=false;if(!allowed()||!loaded||domain!=='florent-huitric.fr'||path()!=='/')return;
   for(const id of ['projects','skills','experience','contact']){
     const element=document.getElementById(id);if(!element)continue;
     const bounds=element.getBoundingClientRect();
     if(bounds.top<innerHeight*.75&&bounds.bottom>0&&!seen.has(id)){seen.add(id);track('section-view',{section:id})}
   }
 };
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sections)}},{passive:true});
})();
