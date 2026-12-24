// Névtelen látogatásszámlálás, ugyanazzal a módszerrel, mint a SmartWorth oldalon (GA4 Measurement Protocol).
// Nincs süti, nincs gtag.js, a böngészőben semmi nem marad. A véletlen azonosító oldalbetöltésenként új,
// ezért a GA4-ben egy "felhasználó" valójában egy oldalmegnyitás.
// Az ország a böngésző időzónájából becsült országkód (zones.js); ha nem egyértelmű, nem megy ki ország.
// Csak akkor küld, ha a kulcs ki van töltve, és az oldal az éles címről, https-en nyílt meg.
{
const MEASUREMENT_ID='G-WW73V8PF1F';
const API_SECRET='pf-c1iMpTe6QtP6b7jtgTw';
const HOST='redstaffcorp.github.io';

const on=!!(MEASUREMENT_ID&&API_SECRET)&&location.protocol==='https:'&&location.hostname===HOST;
const rnd=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const client=on?rnd()+'.'+rnd():'',session=String(Math.floor(Date.now()/1000));

function country(){
 try{
  const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
  return zone&&window.ZONES?.trim().split('\n').find(l=>l.split(' ').indexOf(zone)>0)?.slice(0,2);
 }catch(e){}
}
const land=on&&country(),place=land?{user_location:{country_id:land}}:{};

// Forrás: a link utm_ paraméterei, ha nincs, akkor a hivatkozó oldal gépneve (saját oldal: internal, semmi: direct).
// A címből csak az utm_ paraméterek maradnak meg, minden más paraméter lekerül.
const query=new URLSearchParams(location.search),utm={};
for(const k of['source','medium','campaign','content','term']){const v=query.get('utm_'+k);if(v)utm[k]=v.slice(0,100)}
function referrerHost(){try{return new URL(document.referrer).hostname}catch(e){return''}}
const from=referrerHost();
const source=utm.source||(from===HOST?'internal':from||'direct');
const kept=new URLSearchParams(Object.entries(utm).map(([k,v])=>['utm_'+k,v])).toString();
const page={
 page_location:location.origin+location.pathname+(kept?'?'+kept:''),
 page_title:document.title.slice(0,300),
 page_lang:document.documentElement.lang||'',
 visit_source:source,
 ...(utm.medium?{visit_medium:utm.medium}:{}),
 ...(utm.campaign?{visit_campaign:utm.campaign}:{}),
 ...(from?{page_referrer:'https://'+from+'/'}:{})
};

function send(...events){
 if(!on)return;
 try{
  const url='https://www.google-analytics.com/mp/collect?measurement_id='+MEASUREMENT_ID+'&api_secret='+API_SECRET;
  const body=JSON.stringify({client_id:client,non_personalized_ads:true,...place,
   events:events.map(([name,params])=>({name,params:{...params,session_id:session,engagement_time_msec:1}}))});
  if(!navigator.sendBeacon?.(url,body))fetch(url,{method:'POST',mode:'no-cors',keepalive:true,body}).catch(()=>{});
 }catch(e){}
}

// A campaign_details a GA4 saját forrás-riportjának szól, a visit_ mezők a biztos tartalék.
send(...(utm.source?[['campaign_details',{...utm}]]:[]),['page_view',page]);

// Kattintás egy Google Play-linkre: melyik oldalról, melyik appra.
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href*="play.google.com/store/apps/details"]');
 if(!a)return;
 let app='';try{app=new URL(a.href).searchParams.get('id')||''}catch(err){}
 send(['play_click',{...page,app}]);
},true);
}
