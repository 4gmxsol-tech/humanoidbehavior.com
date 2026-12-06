(()=>{"use strict";
const KEY="hb_preferences_v1",defaults={theme:"system",accent:"violet",density:"comfortable",motion:"full"};
let prefs={...defaults};try{prefs={...prefs,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{}
const accents={violet:["#6d5dfc","#8b7cff"],cyan:["#0891b2","#22d3ee"],blue:["#2563eb","#60a5fa"],emerald:["#059669","#34d399"],orange:["#ea580c","#fb923c"]};
function resolvedTheme(){return "dark"}
function apply(){const r=document.documentElement,a=accents[prefs.accent]||accents.violet;r.dataset.theme=resolvedTheme();r.dataset.themePreference=prefs.theme;r.dataset.density=prefs.density;r.dataset.motion=prefs.motion;r.style.setProperty("--hb-violet",a[0]);r.style.setProperty("--hb-violet-2",a[1]);r.style.setProperty("--hb-user-accent",a[0])}
function save(){localStorage.setItem(KEY,JSON.stringify(prefs));apply();render()}
function build(){
 if(document.querySelector(".hb-settings"))return;
 const nav=document.querySelector(".nav");let trigger=nav?.querySelector(".hb-settings-trigger");
 if(!trigger){trigger=document.createElement("button");trigger.className="hb-settings-trigger";trigger.type="button";trigger.setAttribute("aria-label","Customize appearance");trigger.innerHTML="⚙";if(nav)nav.querySelector(".nav-actions")?.appendChild(trigger);else{trigger.classList.add("hb-settings-floating");document.body.appendChild(trigger)}}
 if(nav&&!nav.querySelector(".hb-mobile-menu")){const m=document.createElement("button");m.className="hb-mobile-menu";m.type="button";m.setAttribute("aria-label","Open navigation");m.setAttribute("aria-expanded","false");m.innerHTML="<span></span><span></span><span></span>";nav.insertBefore(m,nav.querySelector(".nav-actions")||null);m.onclick=()=>{const open=nav.classList.toggle("hb-menu-open");m.setAttribute("aria-expanded",String(open))}}
 trigger.onclick=()=>document.querySelector(".hb-settings").classList.toggle("is-open");
 const p=document.createElement("aside");p.className="hb-settings";p.setAttribute("aria-label","Site customization");
 p.innerHTML='<div class="hb-settings-head"><div><b>Appearance</b><span>Customize HumanoidBehavior</span></div><button type="button" class="hb-settings-close" aria-label="Close">×</button></div><div class="hb-setting"><label>Accent color</label><div class="hb-swatches" data-setting="accent">'+Object.keys(accents).map(k=>'<button data-value="'+k+'" class="hb-swatch hb-'+k+'" aria-label="'+k+'"></button>').join("")+'</div></div><div class="hb-setting"><label>Interface density</label><div class="hb-segment" data-setting="density"><button data-value="comfortable">Comfort</button><button data-value="compact">Compact</button></div></div><div class="hb-setting"><label>Motion</label><div class="hb-segment" data-setting="motion"><button data-value="full">Live</button><button data-value="reduced">Reduced</button></div></div><div class="hb-settings-note">Preferences are saved on this device and apply across the site.</div>';
 document.body.appendChild(p);p.querySelector(".hb-settings-close").onclick=()=>p.classList.remove("is-open");p.addEventListener("click",e=>{const b=e.target.closest("[data-value]");if(!b)return;prefs[b.closest("[data-setting]").dataset.setting]=b.dataset.value;save()});document.addEventListener("click",e=>{if(!p.contains(e.target)&&!e.target.closest(".hb-settings-trigger"))p.classList.remove("is-open")})
}
function render(){document.querySelectorAll("[data-setting]").forEach(g=>g.querySelectorAll("[data-value]").forEach(b=>b.classList.toggle("selected",b.dataset.value===prefs[g.dataset.setting])))}
function loadDesignSystem(){if(document.querySelector("link[data-hb-design-system]"))return;const l=document.createElement("link");l.rel="stylesheet";l.href="design-system.css";l.dataset.hbDesignSystem="true";document.head.appendChild(l)}
function installSiteIcon(){const href="/icon.svg?v=20260926";document.querySelectorAll('link[rel="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"]').forEach(x=>x.remove());const icon=document.createElement("link");icon.rel="icon";icon.type="image/svg+xml";icon.href=href;document.head.appendChild(icon);const apple=document.createElement("link");apple.rel="apple-touch-icon";apple.href=href;document.head.appendChild(apple)}
function init(){installSiteIcon();loadDesignSystem();apply();build();render()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{if(prefs.theme==="system")apply()});
})();