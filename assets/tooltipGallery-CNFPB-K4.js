import{cb as Kp,bq as Hs,bB as Zd,cc as $c,cd as au,ce as Yc,cf as Qd,cg as Jp,V as Zp,U as Qp,O as jc,ch as em,b4 as Hi,ci as ou,b7 as cu,b8 as lu,cj as ef,ck as tm,cl as nm,cm as tf,D as nf,cn as im,q as Ln,bb as sf,co as sm,cp as Gu,bc as rm,bf as am,cq as om,cr as cm,cs as lm,B as uu,b6 as $r,ct as um,cu as Wu,cv as hm,b as dm,aa as fm,cw as pm,cx as mm,i as gm,cy as xm,bp as hu,bS as io,cz as _m,cA as vm,cB as ym,cC as Mm,aW as Sm,cD as bm,cE as Em,cF as Tm,bh as wm,a as Pi,b$ as Xu,cG as Am,cH as Uo,S as Rm,c as Cm,bL as Lm,bT as Pm,bo as Im,av as qu,bw as $u,c5 as Nm}from"./sceneMenu-BTBWCX1I.js";import{i as Vi,c as Dm}from"./index-uj4CY58-.js";const rf=["up","down","left","right","run","sniff","action","bark","reset"],Hr=rf.filter(i=>i!=="bark"||Kp),du={up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],run:["ShiftLeft","ShiftRight"],sniff:["Space",""],action:["Enter",""],bark:["KeyF",""],reset:["KeyR",""]},af="maya-keybindings-v2",Fo={up:"Вверх",down:"Вниз",left:"Влево",right:"Вправо",run:"Бег",sniff:"Нюх",action:"Действие",bark:"Гав",reset:"Заново"};function of(i=Hr){return Object.fromEntries(rf.map(e=>[e,i.includes(e)?[...du[e]]:["",""]]))}function cf(i){return/^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Control(Left|Right)|Alt(Left|Right)|Enter|NumpadEnter|Space|Tab|Backspace|Escape|F([1-9]|1[0-2]))$/.test(i)}function lE(i=Hr){const e=of(i);try{let t=JSON.parse(localStorage.getItem(af)??"null");if(!t){const s=JSON.parse(localStorage.getItem("maya-keybindings-v1")??"null");s&&typeof s=="object"&&!Object.values(s).some(r=>Array.isArray(r)&&r.includes("Space"))&&(t={...s,sniff:["Space",""]},Array.isArray(t.action)&&t.action.join()==="Enter,KeyL"&&(t.action=["Enter",""]))}if(!t||typeof t!="object")return e;if(i.includes("bark")&&!t.bark?.[0]){const s=new Set(Object.values(t).flat());t.bark=[Array.from("FGHIJKLMNOPQTUVXYZ",r=>`Key${r}`).find(r=>!s.has(r))??"",""]}const n=i.flatMap(s=>Array.isArray(t[s])&&t[s].length===2?t[s]:[null]);if(n.length!==i.length*2||!n.every(s=>typeof s=="string"&&(s===""||cf(s)))||i.some(s=>!t[s][0])||new Set(n.filter(Boolean)).size!==n.filter(Boolean).length)return e;for(const s of i)e[s]=[t[s][0],t[s][1]]}catch{}return e}function Yu(i){try{localStorage.setItem(af,JSON.stringify(i))}catch{}}function so(i){return i?{ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",ShiftLeft:"Shift лев.",ShiftRight:"Shift прав.",ControlLeft:"Ctrl лев.",ControlRight:"Ctrl прав.",AltLeft:"Alt лев.",AltRight:"Alt прав.",Enter:"Enter",NumpadEnter:"Enter num",Space:"Пробел"}[i]??i.replace(/^Key/,"").replace(/^Digit/,""):"—"}function kt(i,e){const t=i[e];return t.includes("ShiftLeft")&&t.includes("ShiftRight")?"Shift":t.filter(Boolean).map(so).join(" / ")}function uE(){const i=document.querySelector(".actions"),e=a=>document.querySelector(a),t=e("#sniff"),n=e("#run"),s=e("#bark");document.querySelector("#stick").innerHTML=Vi("paw");const r={sniff:Hs("sniff",t),run:Hs("run",n),bark:Hs("bark",s)};for(const[a,o]of[[t,"нюх"],[n,"бег"],[s,"лай"]]){const l=document.createElement("span");l.className="action-name",l.setAttribute("aria-hidden","true"),l.textContent=o,a.append(l)}return{element:i,sniff:t,run:n,bark:s,badges:r,update(a,o,l,c){i.inert=!l,i.dataset.device=l?"touch":a,i.classList.toggle("is-off",!l&&(c||a==="touch"));const u=(h,f)=>l||a==="touch"?"":a==="gamepad"?f:Zd(kt(o,h));r.sniff.setKey(u("sniff","R2")),r.run.setKey(u("run","L")),r.bark.setKey(u("bark","○"))}}}function Um(i,e,t){const n=document.querySelector("#game-mode-enter"),s=document.querySelector("#game-mode-exit"),r=document.querySelector("#install-app"),a=document.querySelector("#install-message"),o=document.querySelector("#game-mode-message");let l=null,c=!1,u=!1;const h="maya-fullscreen";let f;const d=()=>matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0,m=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function x(w){o.textContent=w,o.hidden=!1,f&&clearTimeout(f),f=setTimeout(()=>{o.hidden=!0},4500)}const g=matchMedia("(pointer:coarse)").matches,p=()=>!d()&&!!document.documentElement.requestFullscreen;function y(w){c=w;try{w?sessionStorage.setItem(h,"1"):sessionStorage.removeItem(h)}catch{}}function M(w){const S=new URL(location.href);w?S.searchParams.set("mode","play"):S.searchParams.delete("mode"),history.replaceState(history.state,"",S)}async function _(){try{return await document.documentElement.requestFullscreen(),!0}catch{return!1}}function b(w){!c||document.fullscreenElement||!i.classList.contains("game-mode")||w instanceof KeyboardEvent&&w.key==="Escape"||w.target instanceof Element&&w.target.closest("#game-mode-exit, .pause-exit")||_()}function T(){y(!1),M(!1),E(!1)}function E(w){w&&e(),t(),i.classList.toggle("game-mode",w),s.hidden=!w,n.setAttribute("aria-pressed",String(w)),w||(o.hidden=!0,s.blur(),n.focus({preventScroll:!0}))}if(n.addEventListener("click",async()=>{if(E(!0),M(!0),n.blur(),!d()){if(!document.documentElement.requestFullscreen){x("Для полного экрана откройте игру с главного экрана устройства.");return}y(!0),await _()||x("Игровой режим открыт в окне браузера.")}}),s.addEventListener("click",async()=>{if(y(!1),document.fullscreenElement)try{await document.exitFullscreen()}catch{}T()}),document.addEventListener("fullscreenchange",()=>{!g&&c&&!u&&!document.fullscreenElement&&T()}),document.addEventListener("keydown",w=>{w.key!=="Escape"||!i.classList.contains("game-mode")||document.querySelector("#pause-dialog[open]")||document.fullscreenElement||T()}),window.addEventListener("beforeinstallprompt",w=>{w.preventDefault(),l=w,r.hidden=!1}),window.addEventListener("appinstalled",()=>{l=null,r.hidden=!0,a.hidden=!0}),r.addEventListener("click",async()=>{if(l){const w=l;l=null;try{await w.prompt(),await w.userChoice}catch{}r.hidden=!0}else m&&(a.textContent="В Safari нажмите «Поделиться» → «На экран Домой». Для установки нужен HTTPS.",a.hidden=!1)}),m&&!d()&&(r.hidden=!1),window.addEventListener("pagehide",()=>{u=!0}),window.addEventListener("pageshow",()=>{u=!1}),document.addEventListener("pointerup",b,!0),document.addEventListener("keydown",b,!0),d()||new URLSearchParams(location.search).get("mode")==="play"){let w=!1;try{w=sessionStorage.getItem(h)==="1"}catch{}c=p()&&(g||w),E(!0)}}function hE(i,e,t=()=>{}){const n=document.querySelector("#app"),s=document.querySelector("#page-game"),r=document.querySelector("#page-ui-library"),a=document.querySelector("#ui-library-page"),o=document.querySelector("#sandbox-toggle"),l=document.querySelector("#debug-panel");let c=!1;o.addEventListener("click",()=>{o.setAttribute("aria-expanded",String(n.classList.toggle("sandbox-open"))),e()});function u(h){if(c!==h){c=h,n.dataset.activePage=h?"library":"game";for(const f of[l,i])f.hidden=h;a.hidden=!h,s.setAttribute("aria-pressed",String(!h)),r.setAttribute("aria-pressed",String(h)),h&&(n.classList.remove("sandbox-open"),o.setAttribute("aria-expanded","false"),e(),t(),l.dispatchEvent(new Event("cancel-binding")))}}return s.addEventListener("click",()=>u(!1)),r.addEventListener("click",()=>u(!0)),Um(n,()=>u(!1),e),{get showingLibrary(){return c}}}function dE(i,e,t){const n=document.querySelector("#binding-fields"),s=document.querySelector("#binding-status"),r=document.querySelector("#debug-panel");let a=null;const o=new Map;function l(){r.dataset.binding=a?"true":"false";for(const c of Hr)for(const u of[0,1]){const h=o.get(`${c}-${u}`);h.textContent=a?.action===c&&a.slot===u?"Нажми клавишу…":so(i[c][u]),h.setAttribute("aria-label",`${Fo[c]}, ${u===0?"основная":"вторая"} клавиша: ${so(i[c][u])}`)}e()}for(const c of Hr){const u=document.createElement("div");u.className="binding-row";const h=document.createElement("span");h.textContent=Fo[c],u.append(h);for(const f of[0,1]){const d=document.createElement("button");d.type="button",d.className="binding-key",d.addEventListener("click",()=>{t(),a={action:c,slot:f},s.textContent="Нажми новую клавишу. Escape — отмена; Backspace удаляет вторую клавишу.",l()}),u.append(d),o.set(`${c}-${f}`,d)}n.append(u)}return r.addEventListener("keydown",c=>{if(!a||(c.preventDefault(),c.stopImmediatePropagation(),c.repeat))return;if(c.code==="Escape"){a=null,s.textContent="Изменение отменено.",l();return}const u=c.code==="Backspace"&&a.slot===1?"":c.code;if(c.code==="Backspace"&&a.slot===0){s.textContent="Основную клавишу нельзя удалить.";return}if(u&&(!cf(u)||["Escape","Tab","Backspace"].includes(u)||c.metaKey)){s.textContent="Выбери другую клавишу.";return}const h=Hr.find(f=>i[f].includes(u)&&u&&!(f===a.action&&i[f][a.slot]===u));if(h){s.textContent=`Клавиша уже назначена: ${Fo[h]}.`;return}i[a.action][a.slot]=u,a=null,s.textContent="Управление сохранено.",Yu(i),l()},!0),r.addEventListener("focusout",c=>{a&&c.relatedTarget instanceof Node&&!r.contains(c.relatedTarget)&&(a=null,l())}),r.addEventListener("cancel-binding",()=>{a&&(a=null,s.textContent="Изменение отменено.",l())}),document.querySelector("#binding-reset").addEventListener("click",()=>{Object.assign(i,of()),a=null,t(),Yu(i),s.textContent="Стандартные клавиши восстановлены.",l()}),l(),()=>kt(i,"action")}function Kc(i){return i==="keyboard"||i==="gamepad"||i==="touch"?i:"auto"}function ju(i){return i==="off"?i:Kc(i)}function fE(i,e,t,n){const s=r=>r==="touch"&&!t?"keyboard":r==="gamepad"&&!n?null:r;return s(i)??s(e)??(t?"touch":n?"gamepad":"keyboard")}function pE(i,e){return i==="auto"?e:i}function ha(i){return i==="touch"||i==="pen"?"touch":"keyboard"}const Jc="maya-debug-settings-v8",Fm="maya-debug-settings-v7",Om="maya-debug-settings-v6",km="maya-debug-settings-v5",Bm="maya-debug-settings-v4",zm="maya-debug-settings-v3",Hm="maya-debug-settings-v2",Vm="maya-debug-settings-v1";function mE(){const i={...au};try{const e=localStorage.getItem(Jc),t=localStorage.getItem(Fm),n=localStorage.getItem(Om),s=localStorage.getItem(km),r=localStorage.getItem(Bm),a=localStorage.getItem(zm),o=JSON.parse(e??t??n??s??r??a??localStorage.getItem(Hm)??localStorage.getItem(Vm)??"{}");if(o&&typeof o=="object"&&!Array.isArray(o)){for(const l of $c){const c=o[l.key];typeof c!="number"||!Number.isFinite(c)||c<l.min||c>l.max||e===null&&(l.key==="runSpeed"||l.key==="gamepadRunSpeed")&&c===5.8||e===null&&t===null&&l.key==="walkSpeed"&&c===2.6||e===null&&t===null&&n===null&&s===null&&r!==null&&l.key==="scentRange"&&c===3.2||e===null&&t===null&&n===null&&s===null&&r===null&&a===null&&l.key==="scentRange"&&c===4.5||(i[l.key]=c)}e===null&&localStorage.setItem(Jc,JSON.stringify(i))}}catch{}return i}const lf="maya-owner-traits";function gE(){try{const i=JSON.parse(localStorage.getItem(lf)??"{}");return Object.fromEntries(Yc.flatMap(({id:e})=>{const t=i?.[e];return typeof t=="boolean"?[[e,t]]:[]}))}catch{return{}}}function xE(i,e,t,n=!1,s){const r=document.querySelector("#debug-panel"),a=document.querySelector("#sandbox-tabs"),o=document.querySelector("#debug-fields"),l=document.querySelector("#debug-reset"),c=new Map,u=new Map,h=new Map,f=()=>{try{localStorage.setItem(Jc,JSON.stringify(i))}catch{}};function d(){for(const _ of $c){const b=c.get(_.key),T=i[_.key];b.slider.value=String(T),b.output.textContent=`${Number(T.toFixed(2))} ${_.unit}`.trim()}for(const[_,b]of h)b.checked=Qd({level:i.chaseLevel,traits:s},_)}for(const _ of $c){let b=u.get(_.group);b||(b=document.createElement("section"),b.className="sandbox-group",b.id=`sandbox-group-${u.size}`,b.setAttribute("role","tabpanel"),u.set(_.group,b),o.append(b));const T=document.createElement("label");T.className="debug-field";const E=document.createElement("span");E.textContent=_.label;const w=document.createElement("output"),S=document.createElement("input");S.type="range",S.min=String(_.min),S.max=String(_.max),S.step=String(_.step),S.setAttribute("aria-label",_.label),S.addEventListener("input",()=>{i[_.key]=Number(S.value),d(),f()}),T.append(E,w,S),b.append(T),c.set(_.key,{slider:S,output:w})}const m=u.get("Хозяин"),x=()=>{try{localStorage.setItem(lf,JSON.stringify(s))}catch{}};let g="";for(const _ of s?Yc:[]){if(_.group!==g){g=_.group;const E=document.createElement("h3");E.textContent=g,m.append(E)}const b=document.createElement("label");b.className="debug-switch";const T=document.createElement("input");T.type="checkbox",T.addEventListener("change",()=>{s[_.id]=T.checked,x()}),b.append(T,_.label),m.append(b),h.set(_.id,T)}const p=document.createElement("button");p.type="button",p.textContent="Как в уровне",p.addEventListener("click",()=>{for(const{id:_}of Yc)delete s[_];x(),d()}),s&&m.append(p),u.set("Клавиши",document.querySelector("#sandbox-bindings")),u.set("Техника",document.querySelector("#sandbox-performance")),u.set("Находки",document.querySelector("#sandbox-finds"));const y=[...u.entries()];function M(_,b=!1){r.dispatchEvent(new Event("cancel-binding")),e(),y.forEach(([T,E])=>{const w=T===_;E.hidden=!w;const S=document.getElementById(`sandbox-tab-${E.id}`);S.setAttribute("aria-selected",String(w)),S.tabIndex=w?0:-1,w&&b&&S.focus()}),l.hidden=!["Движение","Поиск","Камера"].includes(_)}y.forEach(([_,b],T)=>{const E=document.createElement("button");E.type="button",E.id=`sandbox-tab-${b.id}`,E.textContent=_,E.setAttribute("role","tab"),E.setAttribute("aria-controls",b.id),b.setAttribute("aria-labelledby",E.id),E.addEventListener("click",()=>M(_)),E.addEventListener("keydown",w=>{w.key!=="ArrowLeft"&&w.key!=="ArrowRight"||(w.preventDefault(),M(y[(T+(w.key==="ArrowRight"?1:-1)+y.length)%y.length][0],!0))}),a.append(E)}),l.addEventListener("click",()=>{Object.assign(i,au),d(),f()}),d(),M("Движение")}const Oo="maya-control-hints",Ku="maya-action-device",Ju=i=>{try{return localStorage.getItem(i)}catch{return null}},ko=(i,e)=>{try{localStorage.setItem(i,e)}catch{}};function _E(i){const e=document.querySelector("#control-hints"),t=document.querySelector("#action-device");let n=ju(Ju(Oo));return e.value=n,t.value=Kc(Ju(Ku)),e.addEventListener("change",()=>{n=ju(e.value),ko(Oo,n),i()}),t.addEventListener("change",()=>ko(Ku,t.value)),{get hints(){return n},get action(){return Kc(t.value)},showHints(s){n==="off"&&(n="auto"),e.value=n,s&&ko(Oo,n)}}}const Gm=2.08,gn=1.72/Gm,Wm=[[-.06,-.06,7.4,.06],[7.4,-.06,12.46,.06],[-.06,0,.06,1.6],[-.06,2.8,.06,9],[12.34,0,12.46,5.4],[12.34,5.4,12.46,9],[0,8.94,12.4,9.06],[7.34,0,7.46,3.7],[7.34,4.9,7.46,5.4],[4.4,5.34,5,5.46],[6.9,5.34,12.4,5.46],[4.34,5.4,4.46,9],[7.84,5.4,7.96,6.3],[7.84,7.6,7.96,9],[-1.7,.34,0,.46],[-1.7,3.94,0,4.06],[-1.76,.4,-1.64,4],[-1.425,.725,-.975,1.175],[-.52,.58,-.18,.92],[-1.48,1.57,-1.22,1.83],[.08,.06,3.38,.74],[3.57,.12,4.33,.8],[4.55,.15,4.95,.55],[1.45,2.375,2.75,3.125],[.88,2.58,1.22,2.92],[2.98,2.58,3.32,2.92],[1.93,1.88,2.27,2.22],[1.93,3.28,2.27,3.62],[6.74,.24,7.16,.66],[.24,4.37,.6,4.73],[3.73,8.38,4.07,8.72],[6.98,.95,7.32,2.85],[.19,5.325,1.17,8.075],[1.79,6.175,2.41,7.225],[3.875,5.65,4.325,7.75],[.3,8.5,.5,8.7],[1.975,7.845,3.025,8.875],[3.1,8.3,3.6,8.8],[9.15,.125,11.25,2.475],[8.61,.14,9.03,.56],[11.37,.14,11.79,.56],[11.71,3.25,12.33,5.15],[8.65,4.84,10.15,5.32],[7.49,.925,8.11,2.175],[8.23,1.38,8.57,1.72],[11.75,2.55,12.25,3.05],[4.49,5.85,4.83,7.35],[7.59,7.45,7.89,8.75],[5.07,8.59,5.33,8.85],[10.4,8.09,12.2,8.91],[11.69,5.56,12.31,6.14],[9.625,5.455,10.375,5.905],[11.775,6.825,12.325,7.375],[8.12,8.27,8.68,8.83],[8.12,5.87,8.38,6.13]],Xm=[[0,.8,.12,1.6],[0,5.9,.12,6.2],[12.4,2.7,.12,5.4],[12.4,7.2,.12,3.6],[6.2,9,12.4,.12],[7.4,1.85,.12,3.7],[7.4,5.15,.12,.5],[4.7,5.4,.6,.12],[9.65,5.4,5.5,.12],[4.4,7.2,.12,3.6],[7.9,5.85,.12,.9],[7.9,8.3,.12,1.4]],Ot=(i,e)=>({x:i,z:e}),fu={counter:Ot(1.75,1.13),mid:Ot(4.6,2),east:Ot(4,2.75),lower:Ot(4,4.7),south:Ot(1.6,4.7),sofaFront:Ot(1.35,5.5),balIn:Ot(.6,2.2),balcony:Ot(-1,2.2),doorL:Ot(6.8,4.3),doorB:Ot(8.1,4.3),deskSide:Ot(8.9,2.9),desk:Ot(8.75,2.1),bedSide:Ot(8.75,3),hall:Ot(5.9,6),gate:Ot(5.9,4.8),bathDoor:Ot(7.3,6.95),bathIn:Ot(9,6.9),sink:Ot(10,6.24)},qm={counter:["mid","balIn"],mid:["counter","east","lower","doorL"],east:["mid","lower"],lower:["mid","east","south","doorL","gate"],south:["lower","sofaFront"],sofaFront:["south"],balIn:["counter","balcony"],balcony:["balIn"],doorL:["mid","lower","doorB"],doorB:["doorL","deskSide","bedSide"],deskSide:["doorB","desk","bedSide"],desk:["deskSide"],bedSide:["doorB","deskSide"],hall:["gate","bathDoor"],gate:["lower","hall"],bathDoor:["hall","bathIn"],bathIn:["bathDoor","sink"],sink:["bathIn"]};function uf(i,e){const t=new Map([[i,null]]),n=[i];for(const r of n)for(const a of qm[r])t.has(a)||(t.set(a,r),n.push(a));const s=[];for(let r=e;r&&r!==i;r=t.get(r)??null)s.unshift(r);return s}const Nt=(i,e,t,n,s=!1)=>({id:i,label:e,reach:Ot(...t),to:{x:n[0],y:n[1],z:n[2]},open:s}),hf=[Nt("sofa-under","под диван",[1.29,6.1],[.85,.09,6.1]),Nt("sofa-cushion","за диванную подушку",[1.3,5.65],[.55,.57,6],!0),Nt("sofa-throw","под плед",[1.29,7.59],[.8,.6,7.55]),Nt("nest","в лежанку",[5.7,2.27],[5.7,.2,1.35],!0),Nt("blanket","под одеяло",[9.11,1.98],[9.6,.6,1.9]),Nt("bed-under","под кровать",[9.11,.95],[9.7,.08,.95]),Nt("pillow","под подушку",[10.18,2.64],[9.7,.66,.55]),Nt("bedroom-laundry","в бельё в спальне",[11.61,2.8],[12,.52,2.8]),Nt("dresser","под комод",[9.4,4.7],[9.4,.08,5]),Nt("boot","в ботинок",[5.04,7.78],[4.72,.3,7.7],!0),Nt("bench","под скамейку",[4.99,6.4],[4.66,.08,6.4]),Nt("fridge","за холодильник",[4.44,1.29],[4.42,.08,.2]),Nt("flowerpot","в горшок с цветком",[6.75,.85],[6.95,.5,.45]),Nt("books","за книги",[6.8,2.6],[7.1,.62,2.6]),Nt("table","под стол",[2.1,3.84],[2.1,.08,3]),Nt("armchair","под кресло",[2.78,7.51],[2.78,.08,8.3]),Nt("toys","в корзину с игрушками",[3.35,8.11],[3.35,.32,8.55]),Nt("bath-mat","под коврик в ванной",[11.1,7.21],[11.1,.02,7.65]),Nt("washer","в стиралку",[11.43,5.93],[11.72,.42,5.85]),Nt("laundry","в корзину для белья",[8.44,8.06],[8.4,.56,8.55]),Nt("balcony-flowers","в цветы на балконе",[-.55,1.15],[-.35,.34,.75])],$a=["morning","day","evening","night"],$m=8,Ym=2.1*gn,jm=1.05*gn,Zu=.68*gn,df=.2*gn,Km=.38*gn,Bo={chance:.4,reach:1.5,grace:15},ro=[["sausage","сосиска","сосиску"],["cheese","сыр","сыр"],["biscuit","печенье","печенье"],["bone","косточка","косточку"],["carrot","морковка","морковку"],["pretzel","крендель","крендель"],["apple-chip","яблочный ломтик","яблочный ломтик"]],ff=i=>{const[,e,t]=ro.find(n=>n[0]===i);return{id:i,kind:"treat",name:e,whom:t}},pf=[{id:"ball",kind:"ball",name:"мячик",whom:"мячик",x:3.3,y:.42,z:8.5,turn:0},{id:"slipper-left",kind:"slipper",name:"тапок",whom:"тапок",x:8.72,y:.038,z:2.6,turn:0},{id:"slipper-right",kind:"slipper",name:"тапок",whom:"тапок",x:8.9,y:.038,z:2.66,turn:.25},{id:"sock",kind:"sock",name:"носок",whom:"носок",x:11.6,y:.05,z:3.25,turn:0}],Zc={treat:.042,ball:.075,slipper:.038,sock:.03},ao={morning:[["counter","cook"],["east","eat"],["sink","wash"],["balcony","look"]],day:[["desk","type"],["counter","cook"],["balcony","look"]],evening:[["sofaFront","sofa"],["counter","cook"],["east","eat"]],night:[["bedSide","sleep"]]},Jm={cook:9,wash:7,look:11},Zm={eat:{x:3.15,z:2.75,heading:-Math.PI/2},type:{x:8.4,z:1.55,heading:-Math.PI/2},sofa:{x:.76,z:6.5,heading:Math.PI/2},sleep:{x:10.68,z:1.97,heading:0}},mf=i=>i==="eat"||i==="type"||i==="sofa",gf={morning:["Доброе утро, Маюша.","Сейчас, только кофе."],day:["Мне бы поработать...","Что, соскучилась?"],evening:["Майя, иди ко мне.","Посмотрим кино?"],night:["Майя... ночь же.","Ммм... спи."]},Qm=["Так, а это у нас что?","Ага, вот и заначка.","Майя, это ты припрятала?"],Vn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Qc=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),sr=(i,e,t=0)=>Wm.some(([n,s,r,a])=>i>n-t&&i<r+t&&e>s-t&&e<a+t),aa=(i,e)=>e[Math.min(e.length-1,Math.floor(i.random()*e.length))];function vE(i="morning",e=null,t=Math.random){const[n,s]=ao[i][0],r=i==="night"?"bedSide":"mid",a={time:i,clock:0,random:t,maya:{x:6.1,z:7.9,heading:Math.PI,y:0,speed:0,distance:0,rest:null,carry:null,dip:0,dig:0,bark:0,shake:0},owner:{...fu[r],heading:0,node:r,path:uf(r,n),goal:n,after:s,pose:"walk",moving:!1,timer:0,plan:0,busy:0,act:null,took:null,way:0,waited:0},treats:$m,nextTreat:0,loose:pf.map(o=>({...o})),stashes:[],flight:null,speech:{text:"",left:0},tip:{text:"",left:0},leaving:null,revision:0};return e&&e0(a,e),a}function e0(i,e){i.nextTreat=Math.max(0,Math.floor(e.nextTreat)||0);for(const{id:t,place:n,x:s,z:r}of e.stashes){const a=n===null?null:hf.find(u=>u.id===n);if(a===void 0||!a&&(!Number.isFinite(s)||!Number.isFinite(r)||sr(s,r)))continue;const o={x:s,z:r},l=i.loose.find(u=>u.id===t);if(l)i.loose.splice(i.loose.indexOf(l),1);else{if(!ro.some(u=>u[0]===t)||i.treats===0)continue;i.treats--}const c=l?mo(l):ff(t);i.stashes.push(xf(i,c,a,o,0))}}function t0(i){return{version:1,nextTreat:i.nextTreat,stashes:i.stashes.map(({id:e,place:t,x:n,z:s})=>({id:e,place:t,x:n,z:s}))}}function n0(i){const e=i;return!e||typeof e!="object"||e.version!==1||!Array.isArray(e.stashes)?null:{version:1,nextTreat:Number(e.nextTreat)||0,stashes:e.stashes.filter(t=>t&&typeof t.id=="string"&&(t.place===null||typeof t.place=="string"))}}const mo=({id:i,kind:e,name:t,whom:n})=>({id:i,kind:e,name:t,whom:n});function xf(i,e,t,n,s){const r=t?t.to:{...n,y:Zc[e.kind]};return{...mo(e),...r,turn:s,at:t?t.reach:{...n},place:t?.id??null,open:!t||t.open,since:i.clock,seenOn:-1}}function vi(i,e,t=3){i.speech={text:e,left:t}}function An(i,e,t=3.2){i.tip={text:e,left:t}}const ti=i=>i.owner.pose==="sleep",ns=(i,e)=>{ti(i)||vi(i,e)},pu=i=>ti(i)?{x:10.68,z:1.3}:{x:i.owner.x,z:i.owner.z};function zo(i,e,t){const{maya:n,owner:s}=i;return sr(e,t,df)||!ti(i)&&Math.hypot(e-s.x,t-s.z)<Km&&Math.hypot(e-s.x,t-s.z)<Vn(n,s)}function i0(i,e,t){const{owner:n}=i,s=(r,a)=>Math.hypot(e-n.x-Math.sin(n.heading)*r,t-n.z-Math.cos(n.heading)*r)<a;return sr(e,t)||!ti(i)&&(s(0,.22*gn)||mf(n.pose)&&(s(.2*gn,.2*gn)||s(.4*gn,.16*gn)))}function _f(i,e){for(let t=1;t<14;t++){const n=i.x+(e.x-i.x)*t/14,s=i.z+(e.z-i.z)*t/14;if(Xm.some(([r,a,o,l])=>Math.abs(n-r)<o/2&&Math.abs(s-a)<l/2))return!0}return!1}function el(i,e,t){let n=null;for(const s of i){const r=e(s);r<t&&(t=r,n=s)}return n}const s0=i=>el(hf,e=>Vn(i.maya,e.reach),.75);function mr(i,e,t,n,s,r){const{maya:a}=i;a.rest={back:{x:a.x,z:a.z},x:e-Math.sin(s)*.08*gn,y:t,z:n-Math.cos(s)*.08*gn,heading:s,age:0,leaving:!1},An(i,r)}function Qu(i){i.maya.bark=.8,i.leaving=1.6,vi(i,ti(i)?"Рано же ещё... Ладно, идём.":"Гулять? Уже иду.")}function r0(i,e){i.stashes.splice(i.stashes.indexOf(e),1),i.owner.took===e&&(i.owner.took=null),Object.assign(i.maya,{carry:mo(e),dip:.8,dig:.5}),i.revision++,An(i,`Достала ${e.whom}.`)}function a0(i,e){i.loose.splice(i.loose.indexOf(e),1),Object.assign(i.maya,{carry:mo(e),dip:.6}),An(i,`В зубах ${e.name}.`),e.kind==="slipper"&&Vn(pu(i),i.maya)<3.5&&ns(i,"Тапок верни!")}function vf(i){const{owner:e,maya:t}=i;e.pose==="walk"&&(e.path=[],e.pose="stand",e.timer=3),!mf(e.pose)&&!ti(i)&&(e.heading=Math.atan2(t.x-e.x,t.z-e.z))}function o0(i){vf(i),Object.assign(i.owner,{busy:2.4,act:"pet"}),vi(i,aa(i,gf[i.time]))}function c0(i){const{maya:e,owner:t}=i,n=e.carry;e.carry=null,vf(i),Object.assign(t,{busy:1.2,act:"throw"}),vi(i,aa(i,["Ну, лови!","Апорт!","Неси обратно."]));const s={x:t.x,y:1.3,z:t.z};let r={x:e.x,y:Zc.ball,z:e.z};for(let a=0;a<60;a++){const o=t.heading+(i.random()-.5)*(a<30?1.8:6.3),l=1.6+i.random()*2,c=s.x+Math.sin(o)*l,u=s.z+Math.cos(o)*l;if(c>.3&&c<12.1&&u>.3&&u<8.7&&!sr(c,u,.2)&&!_f(s,{x:c,z:u})){r={x:c,y:Zc.ball,z:u};break}}i.flight={thing:n,from:s,to:r,age:-.44}}function yE(i){const{maya:e,owner:t}=i;if(i.leaving!==null||e.dip>0&&!e.rest)return null;if(e.rest)return e.rest.leaving?null:{name:"Встать",kind:"jump",run:()=>{e.rest.leaving=!0}};const n=(o,l,c=.75)=>Math.hypot(e.x-o,e.z-l)<c,s=Vn(pu(i),e)<(ti(i)?1.7:.95);if(e.carry?.kind==="ball"&&s&&!ti(i)&&t.busy===0)return{name:"Отдать мячик",kind:"cuddle",run:()=>c0(i)};if(e.carry)return eh(i);const r=el(i.stashes,o=>Math.min(Vn(e,o.at),Vn(e,o)),.65);if(r)return{name:`Достать ${r.whom}`,kind:"take",run:()=>r0(i,r)};const a=el(i.loose,o=>Vn(e,o),.75);return a?{name:`Взять ${a.whom}`,kind:"take",run:()=>a0(i,a)}:s&&t.busy===0?ti(i)?{name:"Разбудить носом",kind:"cuddle",run:()=>vi(i,aa(i,gf.night))}:{name:"Ткнуться носом",kind:"cuddle",run:()=>o0(i)}:n(.55,3.65,.7)?{name:"Попить и похрустеть",kind:"eat",run:()=>{e.dip=2.2,An(i,"Хруст-хруст.")}}:n(5.7,1.6,.85)?{name:"Свернуться в лежанке",kind:"jump",run:()=>mr(i,5.7,.175,1.12,.4,"Тепло и мягко.")}:n(1.45,6.4,.55)||n(1.45,7.2,.55)||n(1.45,5.5,.45)?{name:"Запрыгнуть на диван",kind:"jump",run:()=>{const o=t.pose==="sofa";o?mr(i,1.04,.53,7.4,1.5,"На диване лучше всего."):mr(i,1,.47,6.45,.1,"На диване лучше всего."),o&&vi(i,"Ну ложись рядом.")}}:n(2.5,7.75,.6)?{name:"Залезть в кресло",kind:"jump",run:()=>mr(i,2.5,.465,8,Math.PI,"Моё кресло.")}:n(9.05,3,.75)||n(10.2,2.75,.75)?{name:"Запрыгнуть на кровать",kind:"jump",run:()=>{mr(i,9.8,.59,1.9,.5,"Хозяйская кровать!"),vi(i,ti(i)?"Мм... двигайся.":"Это моя кровать, вообще-то.")}}:n(3.9,1.15,.7)?{name:"Посмотреть на холодильник",kind:"sniff",run:()=>{ns(i,"Не смотри так. Ты уже ела."),An(i,"Самая интересная дверь в доме.")}}:n(4.75,.85,.55)?{name:"Заглянуть в мусорку",kind:"dig",run:()=>{e.dip=1.4,e.dig=1,ns(i,"Фу! Майя, нельзя.")}}:n(7.25,8.45,.7)?{name:"Дёрнуть поводок",kind:"run",run:()=>Qu(i)}:n(6.1,8.5,.7)?{name:"Проситься гулять",kind:"run",run:()=>Qu(i)}:n(5,8.45,.65)?{name:"Гавкнуть на зеркало",kind:"cuddle",run:()=>{e.heading=-Math.PI/2,e.bark=1.1,An(i,"Та собака опять тут."),ns(i,"Это ты, глупенькая.")}}:n(-1,2.2,.9)?{name:"Смотреть во двор",kind:"sniff",run:()=>{e.heading=-Math.PI/2,An(i,i.time==="night"?"Во дворе тихо. Только фонарь.":"Пахнет двором и голубями.")}}:n(11.3,7.8,.75)?{name:"Заглянуть в ванну",kind:"sniff",run:()=>{e.shake=1.2,ns(i,"Купаться захотелось?")}}:n(8.45,7.9,.7)||n(11.5,2.8,.7)?{name:"Порыться в белье",kind:"dig",run:()=>{e.dip=1.6,e.dig=1.2,ns(i,"Это же чистое!")}}:eh(i)}function eh(i){const{maya:e}=i;if(e.rest||i.leaving!==null)return null;if(!e.carry)return i.treats===0?null:{name:"Взять вкусняшку",kind:"take",run:()=>{const n=ff(ro[i.nextTreat++%ro.length][0]);i.treats--,e.carry=n,An(i,`В зубах ${n.name}. Неси куда хочешь.`)}};const t=s0(i);return{name:t?`Спрятать ${t.label}`:"Спрятать тут",kind:"dig",run:()=>l0(i,t)}}function l0(i,e){const{maya:t}=i,n=t.carry;let s={x:t.x,z:t.z};if(e)t.heading=Math.atan2(e.to.x-t.x,e.to.z-t.z);else for(const a of[.38,.25,.12,0])if(s={x:t.x+Math.sin(t.heading)*a,z:t.z+Math.cos(t.heading)*a},!sr(s.x,s.z,.08))break;Object.assign(t,{carry:null,dip:1.5,dig:e?.9:1.4});const r=xf(i,n,e,s,t.heading);i.stashes.push(r),i.revision++,An(i,`${e?`Спрятано: ${e.label}.`:"Спрятано прямо здесь."}${r.open?" Но это на виду.":""}`),Vn(pu(i),t)<2.6&&ns(i,aa(i,["Я всё вижу.","Это ты на чёрный день?","Майя, это что сейчас было?"]))}function tl(i,e,t){const{owner:n}=i;n.way++,n.pose!=="stand"&&n.pose!=="walk"&&Object.assign(n,fu[n.node]),Object.assign(n,{path:uf(n.node,e),goal:e,after:t,pose:"walk"})}function th(i){const e=Zm[i.after];i.pose=i.after,i.timer=Jm[i.after]??22,e?Object.assign(i,e):i.heading=i.pose==="look"?-Math.PI/2:Math.PI}function u0(i){const{owner:e}=i;for(const t of i.stashes)if(!(!t.open||t.seenOn===e.way||i.clock-t.since<Bo.grace)&&!(Vn(e,t)>Bo.reach||_f(e,t))&&(t.seenOn=e.way,!(i.random()>=Bo.chance))){Object.assign(e,{busy:2,act:"pickup",took:t,heading:Math.atan2(t.x-e.x,t.z-e.z)}),vi(i,aa(i,Qm));return}}function h0(i){const e=i.owner.took;i.owner.took=null,i.stashes.splice(i.stashes.indexOf(e),1),i.revision++;const t=pf.find(n=>n.id===e.id);t?(i.loose.push({...t}),An(i,`Хозяин нашёл ${e.whom} и вернул на место.`,4)):(i.treats++,An(i,`Хозяин нашёл ${e.whom}. Вкусняшка снова в запасе.`,4))}function d0(i,e){const{owner:t,maya:n}=i,s=t.busy;if(t.busy=Math.max(0,t.busy-e),t.moving=!1,t.took&&s>=.7&&t.busy<.7&&h0(i),!(t.busy>0)){if(t.act=null,t.pose==="walk"){if(u0(i),t.busy>0)return;if(!t.path.length){th(t);return}const r=fu[t.path[0]],a=Vn(t,r),o=jm*e;a>.001&&(t.heading+=Qc(t.heading,Math.atan2(r.x-t.x,r.z-t.z))*Math.min(1,e*8));const l=a>.001?((n.x-t.x)*(r.x-t.x)+(n.z-t.z)*(r.z-t.z))/a:0;if(!n.rest&&l>0&&Vn(t,n)<.75){const c=t.waited;if(t.waited+=e,c<1.2&&t.waited>=1.2&&vi(i,"Майя, дай пройти."),t.waited>2.2){const u=Math.sign((n.x-t.x)*(r.z-t.z)-(n.z-t.z)*(r.x-t.x))||1,h=.9*e;for(const f of[u,-u]){const d=n.x+(r.z-t.z)/a*h*f,m=n.z-(r.x-t.x)/a*h*f;if(!sr(d,m,df)){n.x=d,n.z=m;break}}}if(t.waited<5)return}else t.waited=0;t.moving=!0,a<=o?(Object.assign(t,r),t.node=t.path.shift(),t.path.length||th(t)):(t.x+=(r.x-t.x)/a*o,t.z+=(r.z-t.z)/a*o);return}t.pose==="sleep"||i.flight&&t.pose==="stand"||(t.timer-=e,!(t.timer>0)&&(t.pose==="stand"?tl(i,t.goal,t.after):(t.plan=(t.plan+1)%ao[i.time].length,tl(i,...ao[i.time][t.plan]))))}}function f0(i,e,t){const{maya:n}=i,s=Math.hypot(e.x,e.z),r=s>.08&&i.leaving===null,{x:a,z:o}=n;if(n.rest){const{rest:d}=n;r&&(d.leaving=!0),d.age=Math.max(0,Math.min(1,d.age+t*(d.leaving?-3.2:2.5))),n.x=d.back.x+(d.x-d.back.x)*d.age,n.z=d.back.z+(d.z-d.back.z)*d.age,n.y=d.y*d.age+Math.sin(d.age*Math.PI)*.35,n.speed=0,d.leaving||(n.heading+=Qc(n.heading,d.heading)*Math.min(1,t*6)),d.leaving&&d.age===0&&(n.rest=null,n.y=0);return}if(r){const d=Ym*Math.min(1,s/.8),m=e.x/s*d*t,x=e.z/s*d*t;zo(i,n.x+m,n.z)||(n.x+=m),zo(i,n.x,n.z+x)||(n.z+=x),n.heading+=Qc(n.heading,Math.atan2(e.x,e.z))*Math.min(1,t*12),n.dip=n.dig=0}const l=Math.sin(n.heading),c=Math.cos(n.heading);let u=0;for(let d=.26*gn;d<=Zu;d+=.01)if(i0(i,n.x+l*d,n.z+c*d)){u=Zu-d;break}const h=Math.min(u,t*(r||n.dip>0?4:1.6));if(h>.001)for(const d of[0,1,-1]){const m=n.x-Math.sin(n.heading+d)*h,x=n.z-Math.cos(n.heading+d)*h;if(!zo(i,m,x)){n.x=m,n.z=x;break}}const f=Math.hypot(n.x-a,n.z-o);n.distance+=f,n.speed+=(f/t-n.speed)*Math.min(1,t*18)}function ME(i,e,t){const{maya:n}=i;i.clock+=t;for(const r of["dip","dig","bark","shake"])n[r]=Math.max(0,n[r]-t);for(const r of[i.speech,i.tip])r.left=Math.max(0,r.left-t);f0(i,e,t),d0(i,t);const{flight:s}=i;return s&&(s.age+=t/.8)>=1&&(i.loose.push({...s.thing,...s.to,turn:0}),i.flight=null,An(i,"Мячик упал. Неси обратно!")),i.leaving===null?!1:(i.leaving=Math.max(0,i.leaving-t),i.leaving===0)}function SE(i,e){const{owner:t}=i,[n,s]=ao[e][0];e!==i.time&&(i.time=e,Object.assign(t,{plan:0,busy:0,act:null,took:null}),i.speech.left=0,tl(i,n,s))}const yf="maya-flat-v1",Mf="maya-flat-time-v1";function bE(){try{return n0(JSON.parse(localStorage.getItem(yf)??"null"))}catch{return null}}function EE(i){try{localStorage.setItem(yf,JSON.stringify(t0(i)))}catch{}}function p0(){try{return $a.find(i=>i===localStorage.getItem(Mf))??"morning"}catch{return"morning"}}function TE(){const i=$a[($a.indexOf(p0())+1)%$a.length];try{localStorage.setItem(Mf,i)}catch{}}const mu="182",m0=0,nh=1,g0=2,Ya=1,x0=2,Ur=3,Si=0,hn=1,ei=2,yi=0,Vs=1,ih=2,sh=3,rh=4,_0=5,is=100,v0=101,y0=102,M0=103,S0=104,b0=200,E0=201,T0=202,w0=203,nl=204,il=205,A0=206,R0=207,C0=208,L0=209,P0=210,I0=211,N0=212,D0=213,U0=214,sl=0,rl=1,al=2,Xs=3,ol=4,cl=5,ll=6,ul=7,gu=0,F0=1,O0=2,si=0,Sf=1,bf=2,Ef=3,Tf=4,wf=5,Af=6,Rf=7,ah="attached",k0="detached",Cf=300,cs=301,qs=302,hl=303,dl=304,go=306,$s=1e3,ni=1001,oo=1002,zt=1003,Lf=1004,Fr=1005,Ht=1006,ja=1007,gi=1008,xn=1009,Pf=1010,If=1011,Yr=1012,xu=1013,Wn=1014,Rn=1015,bi=1016,_u=1017,vu=1018,jr=1020,Nf=35902,Df=35899,Uf=1021,Ff=1022,Cn=1023,Ei=1026,rs=1027,yu=1028,Mu=1029,Ys=1030,Su=1031,bu=1033,Ka=33776,Ja=33777,Za=33778,Qa=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,_l=37492,vl=37496,yl=37488,Ml=37489,Sl=37490,bl=37491,El=37808,Tl=37809,wl=37810,Al=37811,Rl=37812,Cl=37813,Ll=37814,Pl=37815,Il=37816,Nl=37817,Dl=37818,Ul=37819,Fl=37820,Ol=37821,kl=36492,Bl=36494,zl=36495,Hl=36283,Vl=36284,Gl=36285,Wl=36286,Kr=2300,Jr=2301,Ho=2302,oh=2400,ch=2401,lh=2402,B0=2500,z0=0,Of=1,Xl=2,H0=3200,xo=0,V0=1,Bi="",$t="srgb",an="srgb-linear",co="linear",xt="srgb",gs=7680,uh=519,G0=512,W0=513,X0=514,Eu=515,q0=516,$0=517,Tu=518,Y0=519,ql=35044,wE=35048,hh="300 es",ii=2e3,lo=2001;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){const i=Zr("canvas");return i.style.display="block",i}const dh={};function uo(...i){const e="THREE."+i.shift();console.log(e,...i)}function He(...i){const e="THREE."+i.shift();console.warn(e,...i)}function qe(...i){const e="THREE."+i.shift();console.error(e,...i)}function Qr(...i){const e=i.join(" ");e in dh||(dh[e]=!0,He(...i))}function J0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fh=1234567;const Vr=Math.PI/180,js=180/Math.PI;function Pn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function wu(i,e){return(i%e+e)%e}function Z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Q0(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(wu(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*Vr}function lg(i){return i*js}function ug(i){return(i&i-1)===0&&i!==0}function hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const lt={DEG2RAD:Vr,RAD2DEG:js,generateUUID:Pn,clamp:st,euclideanModulo:wu,mapLinear:Z0,inverseLerp:Q0,lerp:Gr,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:cg,radToDeg:lg,isPowerOfTwo:ug,ceilPowerOfTwo:hg,floorPowerOfTwo:dg,setQuaternionFromProperEuler:fg,normalize:_t,denormalize:Hn};class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==m){let g=l*f+c*d+u*m+h*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const y=Math.acos(g),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+x*o}else{l=l*p+f*o,c=c*p+d*o,u=u*p+m*o,h=h*p+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-o*d,e[t+2]=c*m+u*d+o*f-l*h,e[t+3]=u*m-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vo.copy(this).projectOnVector(e),this.sub(Vo)}reflect(e){return this.sub(Vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new O,ph=new Bt;class nt{constructor(e,t,n,s,r,a,o,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],M=s[4],_=s[7],b=s[2],T=s[5],E=s[8];return r[0]=a*x+o*y+l*b,r[3]=a*g+o*M+l*T,r[6]=a*p+o*_+l*E,r[1]=c*x+u*y+h*b,r[4]=c*g+u*M+h*T,r[7]=c*p+u*_+h*E,r[2]=f*x+d*y+m*b,r[5]=f*g+d*M+m*T,r[8]=f*p+d*_+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Go.makeScale(e,t)),this}rotate(e){return this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new nt,mh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){const i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:co,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const at=pg();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class mg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Zr("canvas")),xs.width=e.width,xs.height=e.height;const s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gg=0;class Au{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wo(s[a].image)):r.push(Wo(s[a]))}else r=Wo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let xg=0;const Xo=new O;class Vt extends rr{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=ni,s=ni,r=Ht,a=gi,o=Cn,l=xn,c=Vt.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Pn(),this.name="",this.source=new Au(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Cf;Vt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(d+1)/2,b=(p+1)/2,T=(u+f)/4,E=(h+x)/4,w=(m+g)/4;return M>_&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=E/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _g extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Vt(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Au(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends _g{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bf extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vg extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),fa.subVectors(this.max,gr),_s.subVectors(e.a,gr),vs.subVectors(e.b,gr),ys.subVectors(e.c,gr),Ii.subVectors(vs,_s),Ni.subVectors(ys,vs),Xi.subVectors(_s,ys);let t=[0,-Ii.z,Ii.y,0,-Ni.z,Ni.y,0,-Xi.z,Xi.y,Ii.z,0,-Ii.x,Ni.z,0,-Ni.x,Xi.z,0,-Xi.x,-Ii.y,Ii.x,0,-Ni.y,Ni.x,0,-Xi.y,Xi.x,0];return!qo(t,_s,vs,ys,fa)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,_s,vs,ys,fa))?!1:(pa.crossVectors(Ii,Ni),t=[pa.x,pa.y,pa.z],qo(t,_s,vs,ys,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new O,new O,new O,new O,new O,new O,new O,new O],On=new O,da=new Ti,_s=new O,vs=new O,ys=new O,Ii=new O,Ni=new O,Xi=new O,gr=new O,fa=new O,pa=new O,qi=new O;function qo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);const o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const yg=new Ti,xr=new O,$o=new O;class ai{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):yg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);const t=xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add($o)),this.expandByPoint(xr.copy(e.center).sub($o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const hi=new O,Yo=new O,ma=new O,Di=new O,jo=new O,ga=new O,Ko=new O;class _o{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Yo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=Di.dot(this.direction),l=-Di.dot(ma),c=Di.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){const x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yo).addScaledVector(ma,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){jo.subVectors(t,e),ga.subVectors(n,e),Ko.crossVectors(jo,ga);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const l=o*this.direction.dot(ga.crossVectors(Di,ga));if(l<0)return null;const c=o*this.direction.dot(jo.cross(Di));if(c<0||l+c>a)return null;const u=-o*Di.dot(Ko);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,m,x,g){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,m,x,g)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,m=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,m=o*u,x=o*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,Sg)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ui.crossVectors(n,pn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ui.crossVectors(n,pn)),Ui.normalize(),xa.crossVectors(pn,Ui),s[0]=Ui.x,s[4]=xa.x,s[8]=pn.x,s[1]=Ui.y,s[5]=xa.y,s[9]=pn.y,s[2]=Ui.z,s[6]=xa.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],M=n[7],_=n[11],b=n[15],T=s[0],E=s[4],w=s[8],S=s[12],v=s[1],R=s[5],C=s[9],I=s[13],k=s[2],z=s[6],D=s[10],B=s[14],$=s[3],ue=s[7],re=s[11],he=s[15];return r[0]=a*T+o*v+l*k+c*$,r[4]=a*E+o*R+l*z+c*ue,r[8]=a*w+o*C+l*D+c*re,r[12]=a*S+o*I+l*B+c*he,r[1]=u*T+h*v+f*k+d*$,r[5]=u*E+h*R+f*z+d*ue,r[9]=u*w+h*C+f*D+d*re,r[13]=u*S+h*I+f*B+d*he,r[2]=m*T+x*v+g*k+p*$,r[6]=m*E+x*R+g*z+p*ue,r[10]=m*w+x*C+g*D+p*re,r[14]=m*S+x*I+g*B+p*he,r[3]=y*T+M*v+_*k+b*$,r[7]=y*E+M*R+_*z+b*ue,r[11]=y*w+M*C+_*D+b*re,r[15]=y*S+M*I+_*B+b*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],y=l*d-c*f,M=o*d-c*h,_=o*f-l*h,b=a*d-c*u,T=a*f-l*u,E=a*h-o*u;return t*(x*y-g*M+p*_)-n*(m*y-g*b+p*T)+s*(m*M-x*b+p*E)-r*(m*_-x*T+g*E)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*c-x*f*c+x*l*d-o*g*d-h*l*p+o*f*p,M=m*f*c-u*g*c-m*l*d+a*g*d+u*l*p-a*f*p,_=u*x*c-m*h*c+m*o*d-a*x*d-u*o*p+a*h*p,b=m*h*l-u*x*l-m*o*f+a*x*f+u*o*g-a*h*g,T=t*y+n*M+s*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=y*E,e[1]=(x*f*r-h*g*r-x*s*d+n*g*d+h*s*p-n*f*p)*E,e[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*E,e[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*d-n*l*d)*E,e[4]=M*E,e[5]=(u*g*r-m*f*r+m*s*d-t*g*d-u*s*p+t*f*p)*E,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*E,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*E,e[8]=_*E,e[9]=(m*h*r-u*x*r-m*n*d+t*x*d+u*n*p-t*h*p)*E,e[10]=(a*x*r-m*o*r+m*n*c-t*x*c-a*n*p+t*o*p)*E,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*d-t*o*d)*E,e[12]=b*E,e[13]=(u*x*s-m*h*s+m*n*f-t*x*f-u*n*g+t*h*g)*E,e[14]=(m*o*s-a*x*s-m*n*l+t*x*l+a*n*g-t*o*g)*E,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*f+t*o*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,x=a*u,g=a*h,p=o*h,y=l*c,M=l*u,_=l*h,b=n.x,T=n.y,E=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+M)*E,s[9]=(g-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return n.set(1,1,1),t.identity(),this;let r=Ms.set(s[0],s[1],s[2]).length();const a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),kn.copy(this);const c=1/r,u=1/a,h=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ii,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ii)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===lo)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ms=new O,kn=new Ze,Mg=new O(0,0,0),Sg=new O(1,1,1),Ui=new O,xa=new O,pn=new O,xh=new Ze,_h=new Bt;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bg=0;const vh=new O,Ss=new Bt,di=new Ze,_a=new O,_r=new O,Eg=new O,Tg=new Bt,yh=new O(1,0,0),Mh=new O(0,1,0),Sh=new O(0,0,1),bh={type:"added"},wg={type:"removed"},bs={type:"childadded",child:null},Jo={type:"childremoved",child:null};class St extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new O,t=new In,n=new Bt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new nt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(_r,_a,this.up):di.lookAt(_a,_r,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(di),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),bs.child=e,this.dispatchEvent(bs),bs.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}St.DEFAULT_UP=new O(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new O,fi=new O,Zo=new O,pi=new O,Es=new O,Ts=new O,Eh=new O,Qo=new O,ec=new O,tc=new O,nc=new Mt,ic=new Mt,sc=new Mt;class wn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bn.subVectors(s,t),fi.subVectors(n,t),Zo.subVectors(e,t);const a=Bn.dot(Bn),o=Bn.dot(fi),l=Bn.dot(Zo),c=fi.dot(fi),u=fi.dot(Zo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),fi.subVectors(e,t),Bn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Bn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Es.subVectors(s,n),Ts.subVectors(r,n),Qo.subVectors(e,n);const l=Es.dot(Qo),c=Ts.dot(Qo);if(l<=0&&c<=0)return t.copy(n);ec.subVectors(e,s);const u=Es.dot(ec),h=Ts.dot(ec);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Es,a);tc.subVectors(e,r);const d=Es.dot(tc),m=Ts.dot(tc);if(m>=0&&d<=m)return t.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ts,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Eh.subVectors(r,s),o=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Eh,o);const p=1/(g+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},va={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=wu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rc(a,r,e+1/3),this.g=rc(a,r,e),this.b=rc(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return at.workingToColorSpace(Jt.copy(this),e),Math.round(st(Jt.r*255,0,255))*65536+Math.round(st(Jt.g*255,0,255))*256+Math.round(st(Jt.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=$t){at.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,s=Jt.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(va);const n=Gr(Fi.h,va.h,t),s=Gr(Fi.s,va.s,t),r=Gr(Fi.l,va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new je;je.NAMES=Hf;let Ag=0;class rn extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Vs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class as extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new O,ya=new pe;let Rg=0;class Qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ql&&(e.usage=this.usage),e}}class Vf extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gf extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qe extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Cg=0;const Sn=new Ze,ac=new St,ws=new O,mn=new Ti,vr=new Ti,qt=new O;class yt extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Gf:Vf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(mn.min,vr.min),mn.expandByPoint(qt),qt.addVectors(mn.max,vr.max),mn.expandByPoint(qt)):(mn.expandByPoint(vr.min),mn.expandByPoint(vr.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qt.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),qt.add(ws)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new O,l[w]=new O;const c=new O,u=new O,h=new O,f=new pe,d=new pe,m=new pe,x=new O,g=new O;function p(w,S,v){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),o[w].add(x),o[S].add(x),o[v].add(x),l[w].add(g),l[S].add(g),l[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,S=y.length;w<S;++w){const v=y[w],R=v.start,C=v.count;for(let I=R,k=R+C;I<k;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new O,_=new O,b=new O,T=new O;function E(w){b.fromBufferAttribute(s,w),T.copy(b);const S=o[w];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);const R=_.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,R)}for(let w=0,S=y.length;w<S;++w){const v=y[w],R=v.start,C=v.count;for(let I=R,k=R+C;I<k;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Qt(f,u,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Th=new Ze,$i=new _o,Ma=new ai,wh=new O,Sa=new O,ba=new O,Ea=new O,oc=new O,Ta=new O,Ah=new O,wa=new O;class Gt extends St{constructor(e=new yt,t=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(oc.fromBufferAttribute(h,e),a?Ta.addScaledVector(oc,u):Ta.addScaledVector(oc.sub(t),u))}t.add(Ta)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Ma.containsPoint($i.origin)===!1&&($i.intersectSphere(Ma,wh)===null||$i.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){const T=o.getX(_),E=o.getX(_+1),w=o.getX(_+2);s=Aa(this,p,e,n,c,u,h,T,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const y=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=Aa(this,a,e,n,c,u,h,y,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){const T=_,E=_+1,w=_+2;s=Aa(this,p,e,n,c,u,h,T,E,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const y=g,M=g+1,_=g+2;s=Aa(this,a,e,n,c,u,h,y,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Lg(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;wa.copy(o),wa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:i}}function Aa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,ba),i.getVertexPosition(c,Ea);const u=Lg(i,e,t,n,Sa,ba,Ea,Ah);if(u){const h=new O;wn.getBarycoord(Ah,Sa,ba,Ea,h),s&&(u.uv=wn.getInterpolatedAttribute(s,o,l,c,h,new pe)),r&&(u.uv1=wn.getInterpolatedAttribute(r,o,l,c,h,new pe)),a&&(u.normal=wn.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new O,materialIndex:0};wn.getNormal(Sa,ba,Ea,f.normal),u.face=f,u.barycoord=h}return u}class ar extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function m(x,g,p,y,M,_,b,T,E,w,S){const v=_/E,R=b/w,C=_/2,I=b/2,k=T/2,z=E+1,D=w+1;let B=0,$=0;const ue=new O;for(let re=0;re<D;re++){const he=re*R-I;for(let Ue=0;Ue<z;Ue++){const ye=Ue*v-C;ue[x]=ye*y,ue[g]=he*M,ue[p]=k,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[g]=0,ue[p]=T>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Ue/E),h.push(1-re/w),B+=1}}for(let re=0;re<w;re++)for(let he=0;he<E;he++){const Ue=f+he+z*re,ye=f+he+z*(re+1),G=f+(he+1)+z*(re+1),q=f+(he+1)+z*re;l.push(Ue,ye,q),l.push(ye,G,q),$+=6}o.addGroup(d,$,S),d+=$,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=Ks(i[t]);for(const s in n)e[s]=n[s]}return e}function Pg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Ig={clone:Ks,merge:nn};var Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xf extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new O,Rh=new pe,Ch=new pe;class ln extends Xf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ch),t.subVectors(Ch,Rh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const As=-90,Rs=1;class Ug extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new ln(As,Rs,e,t);r.layers=this.layers,this.add(r);const a=new ln(As,Rs,e,t);a.layers=this.layers,this.add(a);const o=new ln(As,Rs,e,t);o.layers=this.layers,this.add(o);const l=new ln(As,Rs,e,t);l.layers=this.layers,this.add(l);const c=new ln(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class qf extends Vt{constructor(e=[],t=cs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $f extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ar(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:yi});r.uniforms.tEquirect.value=t;const a=new Gt(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=Ht),new Ug(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class un extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fg={type:"move"};class cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class AE extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new O;class ea{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ea(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jf extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cs;const yr=new O,Ls=new O,Ps=new O,Is=new pe,Mr=new pe,Kf=new Ze,Ra=new O,Sr=new O,Ca=new O,Lh=new pe,lc=new pe,Ph=new pe;class Og extends St{constructor(e=new jf){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yf(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new ea(n,3,0,!1)),Cs.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ps.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;La(Ra.set(-.5,-.5,0),Ps,a,Ls,s,r),La(Sr.set(.5,-.5,0),Ps,a,Ls,s,r),La(Ca.set(.5,.5,0),Ps,a,Ls,s,r),Lh.set(0,0),lc.set(1,0),Ph.set(1,1);let o=e.ray.intersectTriangle(Ra,Sr,Ca,!1,yr);if(o===null&&(La(Sr.set(-.5,.5,0),Ps,a,Ls,s,r),lc.set(0,1),o=e.ray.intersectTriangle(Ra,Ca,Sr,!1,yr),o===null))return;const l=e.ray.origin.distanceTo(yr);l<e.near||l>e.far||t.push({distance:l,point:yr.clone(),uv:wn.getInterpolation(yr,Ra,Sr,Ca,Lh,lc,Ph,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function La(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Is.x-s*Is.y,Mr.y=s*Is.x+r*Is.y):Mr.copy(Is),i.copy(e),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(Kf)}const Ih=new O,Nh=new Mt,Dh=new Mt,kg=new O,Uh=new Ze,Pa=new O,uc=new ai,Fh=new Ze,hc=new _o;class Ru extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(s),e.ray.intersectsSphere(uc)!==!1&&(Fh.copy(s).invert(),hc.copy(e.ray).applyMatrix4(Fh),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k0?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Nh.fromBufferAttribute(s.attributes.skinIndex,e),Dh.fromBufferAttribute(s.attributes.skinWeight,e),Ih.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Dh.getComponent(r);if(a!==0){const o=Nh.getComponent(r);Uh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(kg.copy(Ih).applyMatrix4(Uh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class vo extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Cu extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,u=zt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oh=new Ze,Bg=new Ze;class yo{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Bg;Oh.multiplyMatrices(o,t[r]),Oh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new yo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Cu(t,e,e,Cn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(He("Skeleton: No bone found with UUID:",r),a=new vo),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class $l extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ns=new Ze,kh=new Ze,Ia=[],Bh=new Ti,zg=new Ze,br=new Gt,Er=new ai;class Hg extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Bh.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Bh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Er.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),kh.multiplyMatrices(n,Ns),br.matrixWorld=kh,br.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){const l=Ia[a];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cu(new Float32Array(s*this.count),s,this.count,yu,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dc=new O,Vg=new O,Gg=new nt;class ts{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=dc.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new ai,Wg=new pe(.5,.5),Na=new O;class Lu{constructor(e=new ts,t=new ts,n=new ts,s=new ts,r=new ts,a=new ts){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-a,d-u,p-m,b-y).normalize(),s[1].setComponents(c+a,d+u,p+m,b+y).normalize(),s[2].setComponents(c+o,d+h,p+x,b+M).normalize(),s[3].setComponents(c-o,d-h,p-x,b-M).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,b-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,b-_).normalize(),t===ii)s[5].setComponents(c+l,d+f,p+g,b+_).normalize();else if(t===lo)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);const t=Wg.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jf extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ho=new O,fo=new O,zh=new Ze,Tr=new _o,Da=new ai,fc=new O,Hh=new O;class Pu extends St{constructor(e=new yt,t=new Jf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ho.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ho.distanceTo(fo);e.setAttribute("lineDistance",new Qe(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;zh.copy(s).invert(),Tr.copy(e.ray).applyMatrix4(zh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){const p=u.getX(x),y=u.getX(x+1),M=Ua(this,e,Tr,l,p,y,x);M&&t.push(M)}if(this.isLineLoop){const x=u.getX(m-1),g=u.getX(d),p=Ua(this,e,Tr,l,x,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){const p=Ua(this,e,Tr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Ua(this,e,Tr,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ua(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),t.distanceSqToSegment(ho,fo,fc,Hh)>n)return;fc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fc);if(!(c<e.near||c>e.far))return{distance:c,point:Hh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Vh=new O,Gh=new O;class Xg extends Pu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vh.fromBufferAttribute(t,s),Gh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vh.distanceTo(Gh);e.setAttribute("lineDistance",new Qe(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qg extends Pu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zf extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wh=new Ze,Yl=new _o,Fa=new ai,Oa=new O;class $g extends St{constructor(e=new yt,t=new Zf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;Wh.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);Oa.fromBufferAttribute(h,g),Xh(Oa,g,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Oa.fromBufferAttribute(h,m),Xh(Oa,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xh(i,e,t,n,s,r,a){const o=Yl.distanceSqToPoint(i);if(o<t){const l=new O;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yg extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Js extends Vt{constructor(e,t,n=Wn,s,r,a,o=zt,l=zt,c,u=Ei,h=1){if(u!==Ei&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Au(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class jg extends Js{constructor(e,t=Wn,n=cs,s,r,a=zt,o=zt,l,c=Ei){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qf extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ep extends yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,x=s+1,g=new O,p=new O;for(let y=0;y<=m;y++){let M=0,_=0,b=0,T=0;if(y<=n){const S=y/n,v=S*Math.PI/2;_=-u-e*Math.cos(v),b=e*Math.sin(v),T=-e*Math.cos(v),M=S*h}else if(y<=n+r){const S=(y-n)/r;_=-u+S*t,b=e,T=0,M=h+S*f}else{const S=(y-n-r)/n,v=S*Math.PI/2;_=u+e*Math.sin(v),b=e*Math.cos(v),T=e*Math.sin(v),M=h+f+S*h}const E=Math.max(0,Math.min(1,M/d));let w=0;y===0?w=.5/s:y===m&&(w=-.5/s);for(let S=0;S<=s;S++){const v=S/s,R=v*Math.PI*2,C=Math.sin(R),I=Math.cos(R);p.x=-b*I,p.y=_,p.z=b*C,o.push(p.x,p.y,p.z),g.set(-b*I,T,b*C),g.normalize(),l.push(g.x,g.y,g.z),c.push(v+w,E)}if(y>0){const S=(y-1)*x;for(let v=0;v<s;v++){const R=S+v,C=S+v+1,I=y*x+v,k=y*x+v+1;a.push(R,C,I),a.push(C,k,I)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ep(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tp extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,u=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mo extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function y(){const _=new O,b=new O;let T=0;const E=(t-e)/n;for(let w=0;w<=r;w++){const S=[],v=w/r,R=v*(t-e)+e;for(let C=0;C<=s;C++){const I=C/s,k=I*l+o,z=Math.sin(k),D=Math.cos(k);b.x=R*z,b.y=-v*n+g,b.z=R*D,h.push(b.x,b.y,b.z),_.set(z,E,D).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-v),S.push(m++)}x.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){const v=x[S][w],R=x[S+1][w],C=x[S+1][w+1],I=x[S][w+1];(e>0||S!==0)&&(u.push(v,R,I),T+=3),(t>0||S!==r-1)&&(u.push(R,C,I),T+=3)}c.addGroup(p,T,0),p+=T}function M(_){const b=m,T=new pe,E=new O;let w=0;const S=_===!0?e:t,v=_===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;const R=m;for(let C=0;C<=s;C++){const k=C/s*l+o,z=Math.cos(k),D=Math.sin(k);E.x=S*D,E.y=g*v,E.z=S*z,h.push(E.x,E.y,E.z),f.push(0,v,0),T.x=z*.5+.5,T.y=D*.5*v+.5,d.push(T.x,T.y),m++}for(let C=0;C<s;C++){const I=b+C,k=R+C;_===!0?u.push(k,k+1,I):u.push(k+1,k,I),w+=3}c.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class np extends Mo{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new np(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class So extends yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new O,_=new O,b=new O;for(let T=0;T<t.length;T+=3)d(t[T+0],M),d(t[T+1],_),d(t[T+2],b),l(M,_,b,y)}function l(y,M,_,b){const T=b+1,E=[];for(let w=0;w<=T;w++){E[w]=[];const S=y.clone().lerp(_,w/T),v=M.clone().lerp(_,w/T),R=T-w;for(let C=0;C<=R;C++)C===0&&w===T?E[w][C]=S:E[w][C]=S.clone().lerp(v,C/R)}for(let w=0;w<T;w++)for(let S=0;S<2*(T-w)-1;S++){const v=Math.floor(S/2);S%2===0?(f(E[w][v+1]),f(E[w+1][v]),f(E[w][v])):(f(E[w][v+1]),f(E[w+1][v+1]),f(E[w+1][v]))}}function c(y){const M=new O;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){const y=new O;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const _=g(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;a.push(_,1-b)}m(),h()}function h(){for(let y=0;y<a.length;y+=6){const M=a[y+0],_=a[y+2],b=a[y+4],T=Math.max(M,_,b),E=Math.min(M,_,b);T>.9&&E<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){const _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){const y=new O,M=new O,_=new O,b=new O,T=new pe,E=new pe,w=new pe;for(let S=0,v=0;S<r.length;S+=9,v+=6){y.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[v+0],a[v+1]),E.set(a[v+2],a[v+3]),w.set(a[v+4],a[v+5]),b.copy(y).add(M).add(_).divideScalar(3);const R=g(b);x(T,v+0,y,R),x(E,v+2,M,R),x(w,v+4,_,R)}}function x(y,M,_,b){b<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.vertices,e.indices,e.radius,e.detail)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new pe:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new O,s=[],r=[],a=[],o=new O,l=new Ze;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Iu extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kg extends Iu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ka=new O,pc=new Nu,mc=new Nu,gc=new Nu;class Jg extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),c=ka);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ka),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),pc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),mc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),gc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),mc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),gc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Zg(i,e){const t=1-i;return t*t*e}function Qg(i,e){return 2*(1-i)*i*e}function ex(i,e){return i*i*e}function Wr(i,e,t,n){return Zg(i,e)+Qg(i,t)+ex(i,n)}function tx(i,e){const t=1-i;return t*t*t*e}function nx(i,e){const t=1-i;return 3*t*t*i*e}function ix(i,e){return 3*(1-i)*i*i*e}function sx(i,e){return i*i*i*e}function Xr(i,e,t,n,s){return tx(i,e)+nx(i,t)+ix(i,n)+sx(i,s)}class ip extends oi{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rx extends oi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sp extends oi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ax extends oi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends oi{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends oi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class op extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(qh(o,l.x,c.x,u.x,h.x),qh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var po=Object.freeze({__proto__:null,ArcCurve:Kg,CatmullRomCurve3:Jg,CubicBezierCurve:ip,CubicBezierCurve3:rx,EllipseCurve:Iu,LineCurve:sp,LineCurve3:ax,QuadraticBezierCurve:rp,QuadraticBezierCurve3:ap,SplineCurve:op});class ox extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new po[s.type]().fromJSON(s))}return this}}class $h extends ox{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new sp(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new rp(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new ip(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new op(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Iu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cp extends $h{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new $h().fromJSON(s))}return this}}function cx(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=lp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){const d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ta(r,a,t,o,l,c,0),a}function lp(i,e,t,n,s){let r;if(s===Ex(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Yh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Yh(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(ia(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zs(t,t.next)||At(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_x(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?ux(i,n,s,r):lx(i)){e.push(l.i,i.i,c.i),ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hx(ls(i),e),ta(i,e,t,n,s,r,2)):a===2&&dx(i,e,t,n,s,r):ta(ls(i),e,t,n,s,r,1);break}}}function lx(i){const e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Or(s,o,r,l,a,c,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ux(i,e,t,n){const s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),x=Math.max(o,l,c),g=Math.max(u,h,f),p=jl(d,m,e,t,n),y=jl(x,g,e,t,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Or(o,u,l,h,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Or(o,u,l,h,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Or(o,u,l,h,c,f,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Or(o,u,l,h,c,f,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hx(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Zs(n,s)&&hp(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function dx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mx(a,o)){let l=dp(a,o);a=ls(a,a.next),l=ls(l,l.next),ta(a,e,t,n,s,r,0),ta(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fx(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yx(c))}s.sort(px);for(let r=0;r<s.length;r++)t=mx(s[r],t);return t}function px(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function mx(i,e){const t=gx(i,e);if(!t)return e;const n=dp(t,i);return ls(n,n.next),ls(t,t.next)}function gx(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Zs(i,t))return t;do{if(Zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&up(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&xx(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function xx(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function _x(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function up(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Or(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&up(i,e,t,n,s,r,a,o)}function Mx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sx(i,e)&&(na(i,e)&&na(e,i)&&bx(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Zs(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zs(i,e){return i.x===e.x&&i.y===e.y}function hp(i,e,t,n){const s=za(At(i,e,t)),r=za(At(i,e,n)),a=za(At(t,n,i)),o=za(At(t,n,e));return!!(s!==r&&a!==o||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||a===0&&Ba(t,i,n)||o===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Sx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function bx(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dp(i,e){const t=Kl(i.i,i.x,i.y),n=Kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yh(i,e,t,n){const s=Kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ex(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Tx{static triangulate(e,t,n=2){return cx(e,t,n)}}class xi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return xi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];jh(e),Kh(n,e);let a=e.length;t.forEach(jh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Kh(n,t[l]);const o=Tx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function jh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class fp extends yt{constructor(e=new cp([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:wx;let M,_=!1,b,T,E,w;if(p){M=p.getSpacedPoints(u),_=!0,f=!1;const ne=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,ne),T=new O,E=new O,w=new O}f||(g=0,d=0,m=0,x=0);const S=o.extractPoints(c);let v=S.shape;const R=S.holes;if(!xi.isClockWise(v)){v=v.reverse();for(let ne=0,le=R.length;ne<le;ne++){const ae=R[ne];xi.isClockWise(ae)&&(R[ne]=ae.reverse())}}function I(ne){const ae=10000000000000001e-36;let Me=ne[0];for(let F=1;F<=ne.length;F++){const Te=F%ne.length,we=ne[Te],ze=we.x-Me.x,xe=we.y-Me.y,N=ze*ze+xe*xe,A=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(Me.x),Math.abs(Me.y)),H=ae*A*A;if(N<=H){ne.splice(Te,1),F--;continue}Me=we}}I(v),R.forEach(I);const k=R.length,z=v;for(let ne=0;ne<k;ne++){const le=R[ne];v=v.concat(le)}function D(ne,le,ae){return le||qe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(le,ae)}const B=v.length;function $(ne,le,ae){let Me,F,Te;const we=ne.x-le.x,ze=ne.y-le.y,xe=ae.x-ne.x,N=ae.y-ne.y,A=we*we+ze*ze,H=we*N-ze*xe;if(Math.abs(H)>Number.EPSILON){const Z=Math.sqrt(A),oe=Math.sqrt(xe*xe+N*N),Q=le.x-ze/Z,Ie=le.y+we/Z,ve=ae.x-N/oe,Ne=ae.y+xe/oe,Oe=((ve-Q)*N-(Ne-Ie)*xe)/(we*N-ze*xe);Me=Q+we*Oe-ne.x,F=Ie+ze*Oe-ne.y;const me=Me*Me+F*F;if(me<=2)return new pe(Me,F);Te=Math.sqrt(me/2)}else{let Z=!1;we>Number.EPSILON?xe>Number.EPSILON&&(Z=!0):we<-Number.EPSILON?xe<-Number.EPSILON&&(Z=!0):Math.sign(ze)===Math.sign(N)&&(Z=!0),Z?(Me=-ze,F=we,Te=Math.sqrt(A)):(Me=we,F=ze,Te=Math.sqrt(A/2))}return new pe(Me/Te,F/Te)}const ue=[];for(let ne=0,le=z.length,ae=le-1,Me=ne+1;ne<le;ne++,ae++,Me++)ae===le&&(ae=0),Me===le&&(Me=0),ue[ne]=$(z[ne],z[ae],z[Me]);const re=[];let he,Ue=ue.concat();for(let ne=0,le=k;ne<le;ne++){const ae=R[ne];he=[];for(let Me=0,F=ae.length,Te=F-1,we=Me+1;Me<F;Me++,Te++,we++)Te===F&&(Te=0),we===F&&(we=0),he[Me]=$(ae[Me],ae[Te],ae[we]);re.push(he),Ue=Ue.concat(he)}let ye;if(g===0)ye=xi.triangulateShape(z,R);else{const ne=[],le=[];for(let ae=0;ae<g;ae++){const Me=ae/g,F=d*Math.cos(Me*Math.PI/2),Te=m*Math.sin(Me*Math.PI/2)+x;for(let we=0,ze=z.length;we<ze;we++){const xe=D(z[we],ue[we],Te);ge(xe.x,xe.y,-F),Me===0&&ne.push(xe)}for(let we=0,ze=k;we<ze;we++){const xe=R[we];he=re[we];const N=[];for(let A=0,H=xe.length;A<H;A++){const Z=D(xe[A],he[A],Te);ge(Z.x,Z.y,-F),Me===0&&N.push(Z)}Me===0&&le.push(N)}}ye=xi.triangulateShape(ne,le)}const G=ye.length,q=m+x;for(let ne=0;ne<B;ne++){const le=f?D(v[ne],Ue[ne],q):v[ne];_?(E.copy(b.normals[0]).multiplyScalar(le.x),T.copy(b.binormals[0]).multiplyScalar(le.y),w.copy(M[0]).add(E).add(T),ge(w.x,w.y,w.z)):ge(le.x,le.y,0)}for(let ne=1;ne<=u;ne++)for(let le=0;le<B;le++){const ae=f?D(v[le],Ue[le],q):v[le];_?(E.copy(b.normals[ne]).multiplyScalar(ae.x),T.copy(b.binormals[ne]).multiplyScalar(ae.y),w.copy(M[ne]).add(E).add(T),ge(w.x,w.y,w.z)):ge(ae.x,ae.y,h/u*ne)}for(let ne=g-1;ne>=0;ne--){const le=ne/g,ae=d*Math.cos(le*Math.PI/2),Me=m*Math.sin(le*Math.PI/2)+x;for(let F=0,Te=z.length;F<Te;F++){const we=D(z[F],ue[F],Me);ge(we.x,we.y,h+ae)}for(let F=0,Te=R.length;F<Te;F++){const we=R[F];he=re[F];for(let ze=0,xe=we.length;ze<xe;ze++){const N=D(we[ze],he[ze],Me);_?ge(N.x,N.y+M[u-1].y,M[u-1].x+ae):ge(N.x,N.y,h+ae)}}}U(),X();function U(){const ne=s.length/3;if(f){let le=0,ae=B*le;for(let Me=0;Me<G;Me++){const F=ye[Me];_e(F[2]+ae,F[1]+ae,F[0]+ae)}le=u+g*2,ae=B*le;for(let Me=0;Me<G;Me++){const F=ye[Me];_e(F[0]+ae,F[1]+ae,F[2]+ae)}}else{for(let le=0;le<G;le++){const ae=ye[le];_e(ae[2],ae[1],ae[0])}for(let le=0;le<G;le++){const ae=ye[le];_e(ae[0]+B*u,ae[1]+B*u,ae[2]+B*u)}}n.addGroup(ne,s.length/3-ne,0)}function X(){const ne=s.length/3;let le=0;te(z,le),le+=z.length;for(let ae=0,Me=R.length;ae<Me;ae++){const F=R[ae];te(F,le),le+=F.length}n.addGroup(ne,s.length/3-ne,1)}function te(ne,le){let ae=ne.length;for(;--ae>=0;){const Me=ae;let F=ae-1;F<0&&(F=ne.length-1);for(let Te=0,we=u+g*2;Te<we;Te++){const ze=B*Te,xe=B*(Te+1),N=le+Me+ze,A=le+F+ze,H=le+F+xe,Z=le+Me+xe;Fe(N,A,H,Z)}}}function ge(ne,le,ae){l.push(ne),l.push(le),l.push(ae)}function _e(ne,le,ae){$e(ne),$e(le),$e(ae);const Me=s.length/3,F=y.generateTopUV(n,s,Me-3,Me-2,Me-1);Re(F[0]),Re(F[1]),Re(F[2])}function Fe(ne,le,ae,Me){$e(ne),$e(le),$e(Me),$e(le),$e(ae),$e(Me);const F=s.length/3,Te=y.generateSideWallUV(n,s,F-6,F-3,F-2,F-1);Re(Te[0]),Re(Te[1]),Re(Te[3]),Re(Te[1]),Re(Te[2]),Re(Te[3])}function $e(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Re(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ax(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new po[s.type]().fromJSON(s)),new fp(n,e.options)}}const wx={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new pe(r,a),new pe(o,l),new pe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-h),new pe(f,1-m),new pe(x,1-p)]:[new pe(o,1-l),new pe(u,1-h),new pe(d,1-m),new pe(g,1-p)]}};function Ax(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pp extends So{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pp(e.radius,e.detail)}}class mp extends yt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new O,f=new pe,d=new O,m=new O,x=new O;let g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){const M=n+y*u*s,_=Math.sin(M),b=Math.cos(M);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*b,a.push(h.x,h.y,h.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);const E=l[3*T+0]*_,w=l[3*T+1],S=l[3*T+0]*b;c.push(E,w,S)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const _=M+y*e.length,b=_,T=_+e.length,E=_+e.length+1,w=_+1;r.push(b,T,w),r.push(E,w,T)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mp(e.points,e.segments,e.phiStart,e.phiLength)}}class gp extends So{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gp(e.radius,e.detail)}}class bo extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){const y=p*f-a;for(let M=0;M<c;M++){const _=M*h-r;m.push(_,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,_=y+c*(p+1),b=y+1+c*(p+1),T=y+1+c*p;d.push(M,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.width,e.height,e.widthSegments,e.heightSegments)}}class xp extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const f=(t-e)/s,d=new O,m=new pe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const y=p+g,M=y,_=y+n+1,b=y+n+2,T=y+1;o.push(M,_,T),o.push(_,b,T)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _p extends yt{constructor(e=new cp([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function c(u){const h=s.length/3,f=u.extractPoints(t);let d=f.shape;const m=f.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];xi.isClockWise(y)===!0&&(m[g]=y.reverse())}const x=xi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){const y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){const y=x[g],M=y[0]+h,_=y[1]+h,b=y[2]+h;n.push(M,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Rx(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new _p(n,e.curveSegments)}}function Rx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Qs extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new O,f=new O,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const T=b/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+M*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-M),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const M=u[p][y+1],_=u[p][y],b=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&d.push(M,_,T),(p!==n-1||l<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Du extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new O,h=new O,f=new O;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const x=m/s*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Du(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vp extends yt{constructor(e=new ap(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,l=new O,c=new pe;let u=new O;const h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),y(),p()}function g(M){u=e.getPointAt(M/t,u);const _=a.normals[M],b=a.binormals[M];for(let T=0;T<=s;T++){const E=T/s*Math.PI*2,w=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+w*b.x,l.y=S*_.y+w*b.y,l.z=S*_.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){const b=(s+1)*(M-1)+(_-1),T=(s+1)*M+(_-1),E=(s+1)*M+_,w=(s+1)*(M-1)+_;m.push(b,T,w),m.push(T,E,w)}}function y(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vp(new po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Cx extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class er extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ci extends er{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class RE extends rn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class CE extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lx extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Px extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ix(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function yp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class oa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Nx extends oa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-n;break;case lh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*n-t;break;case lh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let b=0;b!==o;++b)r[b]=p*a[u+b]+y*a[c+b]+M*a[l+b]+_*a[h+b];return r}}class Dx extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}}class Ux extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Xn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ux(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&j0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Jr;class or extends Xn{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Kr;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class Mp extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}Mp.prototype.ValueTypeName="color";class tr extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}tr.prototype.ValueTypeName="number";class Fx extends oa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class nr extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fx(this.times,this.values,this.getValueSize(),e)}}nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;class cr extends Xn{constructor(e,t,n){super(e,t,n)}}cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Kr;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends Xn{constructor(e,t,n,s){super(e,t,n,s)}}ir.prototype.ValueTypeName="vector";class Ox{constructor(e="",t=-1,n=[],s=B0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bx(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=Ix(l);l=Jh(l,1,u),c=Jh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new tr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(He("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return qe("AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,x){if(d.length!==0){const g=[],p=[];yp(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){const M=f[m];g.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new tr(".morphTargetInfluence["+x+"]",g,p))}l=d.length*a}else{const d=".bones["+t[h].name+"]";n(ir,d+".position",f,"pos",s),n(nr,d+".quaternion",f,"rot",s),n(ir,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function kx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return ir;case"color":return Mp;case"quaternion":return nr;case"bool":case"boolean":return or;case"string":return cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=kx(i.type);if(i.times===void 0){const t=[],n=[];yp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zx{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Hx=new zx;class lr{constructor(e){this.manager=e!==void 0?e:Hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}lr.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class Vx extends Error{constructor(e,t){super(e),this.response=t}}class Sp extends lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=_i.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=mi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,E=u.length;T<E;T++){const w=u[T];w.onProgress&&w.onProgress(b)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Vx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{_i.add(`file:${e}`,c);const u=mi[e];delete mi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ds=new WeakMap;class Gx extends lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=_i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ds.get(a);h===void 0&&(h=[],Ds.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Zr("img");function l(){u(),t&&t(this);const h=Ds.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Ds.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),_i.remove(`image:${e}`);const f=Ds.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}Ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Wx extends lr{constructor(e){super(e)}load(e,t,n,s){const r=new Vt,a=new Gx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Eo extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class LE extends Eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xc=new Ze,Zh=new O,Qh=new O;class Uu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lu,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Xx extends Uu{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class qx extends Eo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class $x extends Uu{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Yx extends Eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $x}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class To extends Xf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jx extends Uu{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kx extends Eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new jx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class PE extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const _c=new WeakMap;class Jx extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&He("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&He("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=_i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(_c.has(a)===!0)s&&s(_c.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),_c.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Zx extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class IE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Fu="\\[\\]\\.:\\/",Qx=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",e_="[^"+Fu.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Ou),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),r_=new RegExp("^"+t_+n_+i_+s_+"$"),a_=["material","materials","bones","map"];class o_{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){const t=r_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);a_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=o_;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function ed(i,e,t,n){const s=c_(n);switch(t){case Uf:return i*e;case yu:return i*e/s.components*s.byteLength;case Mu:return i*e/s.components*s.byteLength;case Ys:return i*e*2/s.components*s.byteLength;case Su:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case bu:return i*e*4/s.components*s.byteLength;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case xl:case _l:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kl:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c_(i){switch(i){case xn:case Pf:return{byteLength:1,components:1};case Yr:case If:case bi:return{byteLength:2,components:1};case _u:case vu:return{byteLength:2,components:4};case Wn:case xu:case Rn:return{byteLength:4,components:1};case Nf:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function bp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l_(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,__=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,v_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,b_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,E_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,N_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,U_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_y=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,by=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ry=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ly=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Py=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ny=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:u_,alphahash_pars_fragment:h_,alphamap_fragment:d_,alphamap_pars_fragment:f_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:__,batching_vertex:v_,begin_vertex:y_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:b_,bumpmap_pars_fragment:E_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:L_,color_pars_vertex:P_,color_vertex:I_,common:N_,cube_uv_reflection_fragment:D_,defaultnormal_vertex:U_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:k_,emissivemap_pars_fragment:B_,colorspace_fragment:z_,colorspace_pars_fragment:H_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:W_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:nv,envmap_vertex:q_,fog_vertex:$_,fog_pars_vertex:Y_,fog_fragment:j_,fog_pars_fragment:K_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:Z_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:av,lights_physical_fragment:ov,lights_physical_pars_fragment:cv,lights_fragment_begin:lv,lights_fragment_maps:uv,lights_fragment_end:hv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:_v,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:Sv,morphcolor_vertex:bv,morphnormal_vertex:Ev,morphtarget_pars_vertex:Tv,morphtarget_vertex:wv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Lv,normal_vertex:Pv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Nv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:kv,premultiplied_alpha_fragment:Bv,project_vertex:zv,dithering_fragment:Hv,dithering_pars_fragment:Vv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:$v,shadowmask_pars_fragment:Yv,skinbase_vertex:jv,skinning_pars_vertex:Kv,skinning_vertex:Jv,skinnormal_vertex:Zv,specularmap_fragment:Qv,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:cy,background_vert:ly,background_frag:uy,backgroundCube_vert:hy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:xy,distance_frag:_y,equirect_vert:vy,equirect_frag:yy,linedashed_vert:My,linedashed_frag:Sy,meshbasic_vert:by,meshbasic_frag:Ey,meshlambert_vert:Ty,meshlambert_frag:wy,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Ly,meshphong_vert:Py,meshphong_frag:Iy,meshphysical_vert:Ny,meshphysical_frag:Dy,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:ky,shadow_vert:By,shadow_frag:zy,sprite_vert:Hy,sprite_frag:Vy},Ae={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:nn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:nn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:nn([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:nn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:nn([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:nn([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:nn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:nn([Ae.lights,Ae.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Va={r:0,b:0,g:0},ji=new In,Gy=new Ze;function Wy(i,e,t,n,s,r,a){const o=new je(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1;const b=m(M);b===null?p(o,l):b&&b.isColor&&(p(b,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const b=m(_);b&&(b.isCubeTexture||b.mapping===go)?(u===void 0&&(u=new Gt(new ar(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ks(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(ji)),u.material.toneMapped=at.getTransfer(b.colorSpace)!==xt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Gt(new bo(2,2),new ri({name:"BackgroundMaterial",uniforms:Ks(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Va,Wf(i)),n.buffers.color.setClear(Va.r,Va.g,Va.b,_,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g,dispose:y}}function Xy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(v,R,C,I,k){let z=!1;const D=h(I,C,R);r!==D&&(r=D,c(r.object)),z=d(v,I,C,k),z&&m(v,I,C,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(v,R,C,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,C){const I=C.wireframe===!0;let k=n[v.id];k===void 0&&(k={},n[v.id]=k);let z=k[R.id];z===void 0&&(z={},k[R.id]=z);let D=z[I];return D===void 0&&(D=f(l()),z[I]=D),D}function f(v){const R=[],C=[],I=[];for(let k=0;k<t;k++)R[k]=0,C[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:I,object:v,attributes:{},index:null}}function d(v,R,C,I){const k=r.attributes,z=R.attributes;let D=0;const B=C.getAttributes();for(const $ in B)if(B[$].location>=0){const re=k[$];let he=z[$];if(he===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),re===void 0||re.attribute!==he||he&&re.data!==he.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function m(v,R,C,I){const k={},z=R.attributes;let D=0;const B=C.getAttributes();for(const $ in B)if(B[$].location>=0){let re=z[$];re===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));const he={};he.attribute=re,re&&re.data&&(he.data=re.data),k[$]=he,D++}r.attributes=k,r.attributesNum=D,r.index=I}function x(){const v=r.newAttributes;for(let R=0,C=v.length;R<C;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){const C=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;C[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),k[v]!==R&&(i.vertexAttribDivisor(v,R),k[v]=R)}function y(){const v=r.newAttributes,R=r.enabledAttributes;for(let C=0,I=R.length;C<I;C++)R[C]!==v[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(v,R,C,I,k,z,D){D===!0?i.vertexAttribIPointer(v,R,C,k,z):i.vertexAttribPointer(v,R,C,I,k,z)}function _(v,R,C,I){x();const k=I.attributes,z=C.getAttributes(),D=R.defaultAttributeValues;for(const B in z){const $=z[B];if($.location>=0){let ue=k[B];if(ue===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),ue!==void 0){const re=ue.normalized,he=ue.itemSize,Ue=e.get(ue);if(Ue===void 0)continue;const ye=Ue.buffer,G=Ue.type,q=Ue.bytesPerElement,U=G===i.INT||G===i.UNSIGNED_INT||ue.gpuType===xu;if(ue.isInterleavedBufferAttribute){const X=ue.data,te=X.stride,ge=ue.offset;if(X.isInstancedInterleavedBuffer){for(let _e=0;_e<$.locationSize;_e++)p($.location+_e,X.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _e=0;_e<$.locationSize;_e++)g($.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let _e=0;_e<$.locationSize;_e++)M($.location+_e,he/$.locationSize,G,re,te*q,(ge+he/$.locationSize*_e)*q,U)}else{if(ue.isInstancedBufferAttribute){for(let X=0;X<$.locationSize;X++)p($.location+X,ue.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let X=0;X<$.locationSize;X++)g($.location+X);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let X=0;X<$.locationSize;X++)M($.location+X,he/$.locationSize,G,re,he*q,he/$.locationSize*X*q,U)}}else if(D!==void 0){const re=D[B];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv($.location,re);break;case 3:i.vertexAttrib3fv($.location,re);break;case 4:i.vertexAttrib4fv($.location,re);break;default:i.vertexAttrib1fv($.location,re)}}}}y()}function b(){w();for(const v in n){const R=n[v];for(const C in R){const I=R[C];for(const k in I)u(I[k].object),delete I[k];delete R[C]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const R=n[v.id];for(const C in R){const I=R[C];for(const k in I)u(I[k].object),delete I[k];delete R[C]}delete n[v.id]}function E(v){for(const R in n){const C=n[R];if(C[v.id]===void 0)continue;const I=C[v.id];for(const k in I)u(I[k].object),delete I[k];delete C[v.id]}}function w(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function qy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Cn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const w=E===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Rn&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:T}}function Yy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ts,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const y=r?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=u(m,f,M,d);for(let b=0;b!==M;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function jy(i){let e=new WeakMap;function t(a,o){return o===hl?a.mapping=cs:o===dl&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===hl||o===dl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new $f(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zi=4,td=[.125,.215,.35,.446,.526,.582],ss=20,Ky=256,wr=new To,nd=new je;let vc=null,yc=0,Mc=0,Sc=!1;const Jy=new O;class id{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Jy}=r;vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,yc,Mc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,Us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:bi,format:Cn,colorSpace:an,depthBuffer:!1},s=sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Zy(r)),this._blurMaterial=eM(r,e,t),this._ggxMaterial=Qy(r,e,t)}return s}_compileMaterial(e){const t=new Gt(new yt,e);this._renderer.compile(t,wr)}_sceneToCubeUV(e,t,n,s,r){const l=new ln(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(nd),h.toneMapping=si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gt(new ar,new as({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(nd),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));const b=this._cubeSize;Us(s,_*b,M>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(x,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===cs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Us(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,wr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-zi?n-m+zi:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,Us(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,wr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Us(e,g,p,3*x,2*x),s.setRenderTarget(e),s.render(o,wr)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):ss;g>ss&&He(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);const p=[];let y=0;for(let E=0;E<ss;++E){const w=E/x,S=Math.exp(-w*w/2);p.push(S),E===0?y+=S:E<g&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const _=this._sizeLods[s],b=3*_*(s>M-zi?s-M+zi:0),T=4*(this._cubeSize-_);Us(t,b,T,3*_,2*_),l.setRenderTarget(t),l.render(h,wr)}}function Zy(i){const e=[],t=[],n=[];let s=i;const r=i-zi+1+td.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-zi?l=td[a-i+zi-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),M=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){const E=T%3*2/3-1,w=T>2?0:-1,S=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];y.set(S,x*m*T),M.set(f,g*m*T);const v=[T,T,T,T,T,T];_.set(v,p*m*T)}const b=new yt;b.setAttribute("position",new Qt(y,x)),b.setAttribute("uv",new Qt(M,g)),b.setAttribute("faceIndex",new Qt(_,p)),n.push(new Gt(b,null)),s>zi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function sd(i,e,t){const n=new Gn(i,e,t);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qy(i,e,t){return new ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ky,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function eM(i,e,t){const n=new Float32Array(ss),s=new O(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function rd(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ad(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===hl||l===dl,u=l===cs||l===qs;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new id(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new id(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function nM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Qr("WebGLRenderer: "+n+" extension not supported."),s}}}function iM(i,e,t,n){const s={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let M=0,_=y.length;M<_;M+=3){const b=y[M+0],T=y[M+1],E=y[M+2];f.push(b,T,T,E,E,b)}}else if(m!==void 0){const y=m.array;x=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const b=M+0,T=M+1,E=M+2;f.push(b,T,T,E,E,b)}}else return;const g=new(kf(f)?Gf:Vf)(f,1);g.version=x;const p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function sM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function aM(i,e,t){const n=new WeakMap,s=new Mt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*b*4*h),E=new Bf(T,_,b,h);E.type=Rn,E.needsUpdate=!0;const w=M*4;for(let v=0;v<h;v++){const R=g[v],C=p[v],I=y[v],k=_*b*4*v;for(let z=0;z<R.count;z++){const D=z*w;d===!0&&(s.fromBufferAttribute(R,z),T[k+D+0]=s.x,T[k+D+1]=s.y,T[k+D+2]=s.z,T[k+D+3]=0),m===!0&&(s.fromBufferAttribute(C,z),T[k+D+4]=s.x,T[k+D+5]=s.y,T[k+D+6]=s.z,T[k+D+7]=0),x===!0&&(s.fromBufferAttribute(I,z),T[k+D+8]=s.x,T[k+D+9]=s.y,T[k+D+10]=s.z,T[k+D+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new pe(_,b)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oM(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const cM={[Sf]:"LINEAR_TONE_MAPPING",[bf]:"REINHARD_TONE_MAPPING",[Ef]:"CINEON_TONE_MAPPING",[Tf]:"ACES_FILMIC_TONE_MAPPING",[Af]:"AGX_TONE_MAPPING",[Rf]:"NEUTRAL_TONE_MAPPING",[wf]:"CUSTOM_TONE_MAPPING"};function lM(i,e,t,n,s){const r=new Gn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Gn(e,t,{type:bi,depthBuffer:!1,stencilBuffer:!1}),o=new yt;o.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const l=new Cx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Gt(o,l),u=new To(-1,1,1,-1,0,1);let h=null,f=null,d=!1,m,x=null,g=[],p=!1;this.setSize=function(y,M){r.setSize(y,M),a.setSize(y,M);for(let _=0;_<g.length;_++){const b=g[_];b.setSize&&b.setSize(y,M)}},this.setEffects=function(y){g=y,p=g.length>0&&g[0].isRenderPass===!0;const M=r.width,_=r.height;for(let b=0;b<g.length;b++){const T=g[b];T.setSize&&T.setSize(M,_)}},this.begin=function(y,M){if(d||y.toneMapping===si&&g.length===0)return!1;if(x=M,M!==null){const _=M.width,b=M.height;(r.width!==_||r.height!==b)&&this.setSize(_,b)}return p===!1&&y.setRenderTarget(r),m=y.toneMapping,y.toneMapping=si,!0},this.hasRenderPass=function(){return p},this.end=function(y,M){y.toneMapping=m,d=!0;let _=r,b=a;for(let T=0;T<g.length;T++){const E=g[T];if(E.enabled!==!1&&(E.render(y,b,_,M),E.needsSwap!==!1)){const w=_;_=b,b=w}}if(h!==y.outputColorSpace||f!==y.toneMapping){h=y.outputColorSpace,f=y.toneMapping,l.defines={},at.getTransfer(h)===xt&&(l.defines.SRGB_TRANSFER="");const T=cM[f];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(x),y.render(c,u),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Ep=new Vt,Jl=new Js(1,1),Tp=new Bf,wp=new vg,Ap=new qf,od=[],cd=[],ld=new Float32Array(16),ud=new Float32Array(9),hd=new Float32Array(4);function ur(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ao(i,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function dM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function fM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function pM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Xt(t,n)}}function mM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),Xt(t,n)}}function gM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Xt(t,n)}}function xM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _M(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function vM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function yM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function MM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function SM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function bM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function EM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function TM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jl.compareFunction=t.isReversedDepthBuffer()?Tu:Eu,r=Jl):r=Ep,t.setTexture2D(e||r,s)}function wM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function AM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ap,s)}function RM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function CM(i){switch(i){case 5126:return uM;case 35664:return hM;case 35665:return dM;case 35666:return fM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return vM;case 35669:case 35673:return yM;case 5125:return MM;case 36294:return SM;case 36295:return bM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return RM}}function LM(i,e){i.uniform1fv(this.addr,e)}function PM(i,e){const t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function IM(i,e){const t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function NM(i,e){const t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function DM(i,e){const t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function UM(i,e){const t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function FM(i,e){const t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OM(i,e){i.uniform1iv(this.addr,e)}function kM(i,e){i.uniform2iv(this.addr,e)}function BM(i,e){i.uniform3iv(this.addr,e)}function zM(i,e){i.uniform4iv(this.addr,e)}function HM(i,e){i.uniform1uiv(this.addr,e)}function VM(i,e){i.uniform2uiv(this.addr,e)}function GM(i,e){i.uniform3uiv(this.addr,e)}function WM(i,e){i.uniform4uiv(this.addr,e)}function XM(i,e,t){const n=this.cache,s=e.length,r=Ao(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jl:a=Ep;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qM(i,e,t){const n=this.cache,s=e.length,r=Ao(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wp,r[a])}function $M(i,e,t){const n=this.cache,s=e.length,r=Ao(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ap,r[a])}function YM(i,e,t){const n=this.cache,s=e.length,r=Ao(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tp,r[a])}function jM(i){switch(i){case 5126:return LM;case 35664:return PM;case 35665:return IM;case 35666:return NM;case 35674:return DM;case 35675:return UM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return kM;case 35668:case 35672:return BM;case 35669:case 35673:return zM;case 5125:return HM;case 36294:return VM;case 36295:return GM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return qM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return YM}}class KM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=CM(t.type)}}class JM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jM(t.type)}}class ZM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const bc=/(\w+)(\])?(\[|\.)?/g;function dd(i,e){i.seq.push(e),i.map[e.id]=e}function QM(i,e,t){const n=i.name,s=n.length;for(bc.lastIndex=0;;){const r=bc.exec(n),a=bc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dd(t,c===void 0?new KM(o,i,e):new JM(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new ZM(o),dd(t,h)),t=h}}}class eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);QM(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function fd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const eS=37297;let tS=0;function nS(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pd=new nt;function iS(i){at._getMatrix(pd,at.workingColorSpace,i);const e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function md(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nS(i.getShaderSource(e),o)}else return r}function sS(i,e){const t=iS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const rS={[Sf]:"Linear",[bf]:"Reinhard",[Ef]:"Cineon",[Tf]:"ACESFilmic",[Af]:"AgX",[Rf]:"Neutral",[wf]:"Custom"};function aS(i,e){const t=rS[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ga=new O;function oS(){at.getLuminanceCoefficients(Ga);const i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function lS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function gd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(hS,fS)}const dS=new Map;function fS(i,e){let t=it[e];if(t===void 0){const n=dS.get(e);if(n!==void 0)t=it[n],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}const pS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(pS,mS)}function mS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gS={[Ya]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function xS(i){return gS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _S={[cs]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[go]:"ENVMAP_TYPE_CUBE_UV"};function vS(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":_S[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const yS={[qs]:"ENVMAP_MODE_REFRACTION"};function MS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const SS={[gu]:"ENVMAP_BLENDING_MULTIPLY",[F0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function bS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":SS[i.combine]||"ENVMAP_BLENDING_NONE"}function ES(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function TS(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=xS(t),c=vS(t),u=MS(t),h=bS(t),f=ES(t),d=cS(t),m=lS(r),x=s.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(kr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(g=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?it.tonemapping_pars_fragment:"",t.toneMapping!==si?aS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,sS("linearToOutputTexel",t.outputColorSpace),oS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Zl(a),a=gd(a,t),a=xd(a,t),o=Zl(o),o=gd(o,t),o=xd(o,t),a=_d(a),o=_d(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+a,_=y+p+o,b=fd(s,s.VERTEX_SHADER,M),T=fd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",z=C.trim(),D=I.trim(),B=k.trim();let $=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{const re=md(s,b,"vertex"),he=md(s,T,"fragment");qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+re+`
`+he)}else z!==""?He("WebGLProgram: Program Info Log:",z):(D===""||B==="")&&(ue=!1);ue&&(R.diagnostics={runnable:$,programLog:z,vertexShader:{log:D,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(T),w=new eo(s,x),S=uS(s,x)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,eS)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}let wS=0;class AS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new RS(e),t.set(e,n)),n}}class RS{constructor(e){this.id=wS++,this.code=e,this.usedTimes=0}}function CS(i,e,t,n,s,r,a){const o=new zf,l=new AS,c=new Set,u=[],h=new Map,f=s.logarithmicDepthBuffer;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,v,R,C,I){const k=C.fog,z=I.geometry,D=S.isMeshStandardMaterial?C.environment:null,B=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),$=B&&B.mapping===go?B.image.height:null,ue=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&He("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=re!==void 0?re.length:0;let Ue=0;z.morphAttributes.position!==void 0&&(Ue=1),z.morphAttributes.normal!==void 0&&(Ue=2),z.morphAttributes.color!==void 0&&(Ue=3);let ye,G,q,U;if(ue){const Ye=Qn[ue];ye=Ye.vertexShader,G=Ye.fragmentShader}else ye=S.vertexShader,G=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),U=l.getFragmentShaderID(S);const X=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ge=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Fe=!!S.map,$e=!!S.matcap,Re=!!B,ne=!!S.aoMap,le=!!S.lightMap,ae=!!S.bumpMap,Me=!!S.normalMap,F=!!S.displacementMap,Te=!!S.emissiveMap,we=!!S.metalnessMap,ze=!!S.roughnessMap,xe=S.anisotropy>0,N=S.clearcoat>0,A=S.dispersion>0,H=S.iridescence>0,Z=S.sheen>0,oe=S.transmission>0,Q=xe&&!!S.anisotropyMap,Ie=N&&!!S.clearcoatMap,ve=N&&!!S.clearcoatNormalMap,Ne=N&&!!S.clearcoatRoughnessMap,Oe=H&&!!S.iridescenceMap,me=H&&!!S.iridescenceThicknessMap,Se=Z&&!!S.sheenColorMap,De=Z&&!!S.sheenRoughnessMap,ke=!!S.specularMap,Ee=!!S.specularColorMap,tt=!!S.specularIntensityMap,P=oe&&!!S.transmissionMap,se=oe&&!!S.thicknessMap,ee=!!S.gradientMap,de=!!S.alphaMap,fe=S.alphaTest>0,K=!!S.alphaHash,ce=!!S.extensions;let Pe=si;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pe=i.toneMapping);const We={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:ye,fragmentShader:G,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:U,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:ge,instancingColor:ge&&I.instanceColor!==null,instancingMorph:ge&&I.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:an,alphaToCoverage:!!S.alphaToCoverage,map:Fe,matcap:$e,envMap:Re,envMapMode:Re&&B.mapping,envMapCubeUVHeight:$,aoMap:ne,lightMap:le,bumpMap:ae,normalMap:Me,displacementMap:F,emissiveMap:Te,normalMapObjectSpace:Me&&S.normalMapType===V0,normalMapTangentSpace:Me&&S.normalMapType===xo,metalnessMap:we,roughnessMap:ze,anisotropy:xe,anisotropyMap:Q,clearcoat:N,clearcoatMap:Ie,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ne,dispersion:A,iridescence:H,iridescenceMap:Oe,iridescenceThicknessMap:me,sheen:Z,sheenColorMap:Se,sheenRoughnessMap:De,specularMap:ke,specularColorMap:Ee,specularIntensityMap:tt,transmission:oe,transmissionMap:P,thicknessMap:se,gradientMap:ee,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:K,combine:S.combine,mapUv:Fe&&x(S.map.channel),aoMapUv:ne&&x(S.aoMap.channel),lightMapUv:le&&x(S.lightMap.channel),bumpMapUv:ae&&x(S.bumpMap.channel),normalMapUv:Me&&x(S.normalMap.channel),displacementMapUv:F&&x(S.displacementMap.channel),emissiveMapUv:Te&&x(S.emissiveMap.channel),metalnessMapUv:we&&x(S.metalnessMap.channel),roughnessMapUv:ze&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:Ie&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(S.sheenRoughnessMap.channel),specularMapUv:ke&&x(S.specularMap.channel),specularColorMapUv:Ee&&x(S.specularColorMap.channel),specularIntensityMapUv:tt&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:de&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||xe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Fe||de),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Fe&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:Te&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ei,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ce&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&S.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function y(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const v=m[S.type];let R;if(v){const C=Qn[v];R=Ig.clone(C.uniforms)}else R=S.uniforms;return R}function b(S,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new TS(i,v,S,r),u.push(R),h.set(v,R)),R}function T(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),h.delete(S.cacheKey),S.destroy()}}function E(S){l.remove(S)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:w}}function LS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function PS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function o(h,f,d,m,x,g){const p=a(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,m,x,g){const p=a(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||PS),n.length>1&&n.sort(f||yd),s.length>1&&s.sort(f||yd)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function IS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function NS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new je};break;case"SpotLight":t={position:new O,direction:new O,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function DS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let US=0;function FS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OS(i){const e=new NS,t=DS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const s=new O,r=new Ze,a=new Ze;function o(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,M=0,_=0,b=0,T=0,E=0;c.sort(FS);for(let S=0,v=c.length;S<v;S++){const R=c[S],C=R.color,I=R.intensity,k=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ys?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=C.r*I,h+=C.g*I,f+=C.b*I;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],I);E++}else if(R.isDirectionalLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,$=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=D,d++}else if(R.isSpotLight){const D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(C).multiplyScalar(I),D.distance=k,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;const B=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,B.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=B.matrix,R.castShadow){const $=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=z,_++}x++}else if(R.isRectAreaLight){const D=e.get(R);D.color.copy(C).multiplyScalar(I),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=D,g++}else if(R.isPointLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const B=R.shadow,$=t.get(R);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=D,m++}else if(R.isHemisphereLight){const D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(I),D.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==y||w.numPointShadows!==M||w.numSpotShadows!==_||w.numSpotMaps!==b||w.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=y,w.numPointShadows=M,w.numSpotShadows=_,w.numSpotMaps=b,w.numLightProbes=E,n.version=US++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0;const g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Sd(i){const e=new OS(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kS(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sd(i),e.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],VS=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],bd=new Ze,Ar=new O,Ec=new O;function GS(i,e,t){let n=new Lu;const s=new pe,r=new pe,a=new Mt,o=new Lx,l=new Px,c={},u=t.maxTextureSize,h={[Si]:hn,[hn]:Si,[ei]:ei},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:BS,fragmentShader:zS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new yt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Gt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let p=this.type;this.render=function(T,E,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;T.type===x0&&(He("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=Ya);const S=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(yi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=p!==this.type;I&&E.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=T.length;k<z;k++){const D=T[k],B=D.shadow;if(B===void 0){He("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const $=B.getFrameExtents();if(s.multiply($),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,B.mapSize.y=r.y)),B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ur){if(D.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Gn(s.x,s.y,{format:Ys,type:bi,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new Js(s.x,s.y,Rn),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=Ei,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zt,B.map.depthTexture.magFilter=zt}else{D.isPointLight?(B.map=new $f(s.x),B.map.depthTexture=new jg(s.x,Wn)):(B.map=new Gn(s.x,s.y),B.map.depthTexture=new Js(s.x,s.y,Wn)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=Ei;const re=i.state.buffers.depth.getReversed();this.type===Ya?(B.map.depthTexture.compareFunction=re?Tu:Eu,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=zt,B.map.depthTexture.magFilter=zt)}B.camera.updateProjectionMatrix()}const ue=B.map.isWebGLCubeRenderTarget?6:1;for(let re=0;re<ue;re++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,re),i.clear();else{re===0&&(i.setRenderTarget(B.map),i.clear());const he=B.getViewport(re);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),C.viewport(a)}if(D.isPointLight){const he=B.camera,Ue=B.matrix,ye=D.distance||he.far;ye!==he.far&&(he.far=ye,he.updateProjectionMatrix()),Ar.setFromMatrixPosition(D.matrixWorld),he.position.copy(Ar),Ec.copy(he.position),Ec.add(HS[re]),he.up.copy(VS[re]),he.lookAt(Ec),he.updateMatrixWorld(),Ue.makeTranslation(-Ar.x,-Ar.y,-Ar.z),bd.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),B._frustum.setFromProjectionMatrix(bd,he.coordinateSystem,he.reversedDepth)}else B.updateMatrices(D);n=B.getFrustum(),_(E,w,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===Ur&&y(B,w),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,v,R)};function y(T,E){const w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gn(s.x,s.y,{format:Ys,type:bi})),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,w,d,x,null)}function M(T,E,w,S){let v=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)v=R;else if(v=w.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=v.uuid,I=E.uuid;let k=c[C];k===void 0&&(k={},c[C]=k);let z=k[I];z===void 0&&(z=v.clone(),k[I]=z,E.addEventListener("dispose",b)),v=z}if(v.visible=E.visible,v.wireframe=E.wireframe,S===Ur?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const C=i.properties.get(v);C.light=w}return v}function _(T,E,w,S,v){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Ur)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const I=e.update(T),k=T.material;if(Array.isArray(k)){const z=I.groups;for(let D=0,B=z.length;D<B;D++){const $=z[D],ue=k[$.materialIndex];if(ue&&ue.visible){const re=M(T,ue,S,v);T.onBeforeShadow(i,T,E,w,I,re,$),i.renderBufferDirect(w,null,I,re,T,$),T.onAfterShadow(i,T,E,w,I,re,$)}}}else if(k.visible){const z=M(T,k,S,v);T.onBeforeShadow(i,T,E,w,I,z,null),i.renderBufferDirect(w,null,I,z,T,null),T.onAfterShadow(i,T,E,w,I,z,null)}}const C=T.children;for(let I=0,k=C.length;I<k;I++)_(C[I],E,w,S,v)}function b(T){T.target.removeEventListener("dispose",b);for(const w in c){const S=c[w],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const WS={[sl]:rl,[al]:ll,[ol]:ul,[Xs]:cl,[rl]:sl,[ll]:al,[ul]:ol,[cl]:Xs};function XS(i,e){function t(){let P=!1;const se=new Mt;let ee=null;const de=new Mt(0,0,0,0);return{setMask:function(fe){ee!==fe&&!P&&(i.colorMask(fe,fe,fe,fe),ee=fe)},setLocked:function(fe){P=fe},setClear:function(fe,K,ce,Pe,We){We===!0&&(fe*=Pe,K*=Pe,ce*=Pe),se.set(fe,K,ce,Pe),de.equals(se)===!1&&(i.clearColor(fe,K,ce,Pe),de.copy(se))},reset:function(){P=!1,ee=null,de.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,ee=null,de=null,fe=null;return{setReversed:function(K){if(se!==K){const ce=e.get("EXT_clip_control");K?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),se=K;const Pe=fe;fe=null,this.setClear(Pe)}},getReversed:function(){return se},setTest:function(K){K?X(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(K){ee!==K&&!P&&(i.depthMask(K),ee=K)},setFunc:function(K){if(se&&(K=WS[K]),de!==K){switch(K){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case cl:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=K}},setLocked:function(K){P=K},setClear:function(K){fe!==K&&(se&&(K=1-K),i.clearDepth(K),fe=K)},reset:function(){P=!1,ee=null,de=null,fe=null,se=!1}}}function s(){let P=!1,se=null,ee=null,de=null,fe=null,K=null,ce=null,Pe=null,We=null;return{setTest:function(Ye){P||(Ye?X(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Ye){se!==Ye&&!P&&(i.stencilMask(Ye),se=Ye)},setFunc:function(Ye,ot,Tt){(ee!==Ye||de!==ot||fe!==Tt)&&(i.stencilFunc(Ye,ot,Tt),ee=Ye,de=ot,fe=Tt)},setOp:function(Ye,ot,Tt){(K!==Ye||ce!==ot||Pe!==Tt)&&(i.stencilOp(Ye,ot,Tt),K=Ye,ce=ot,Pe=Tt)},setLocked:function(Ye){P=Ye},setClear:function(Ye){We!==Ye&&(i.clearStencil(Ye),We=Ye)},reset:function(){P=!1,se=null,ee=null,de=null,fe=null,K=null,ce=null,Pe=null,We=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,M=null,_=null,b=null,T=null,E=new je(0,0,0),w=0,S=!1,v=null,R=null,C=null,I=null,k=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),D=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),D=B>=2);let ue=null,re={};const he=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),ye=new Mt().fromArray(he),G=new Mt().fromArray(Ue);function q(P,se,ee,de){const fe=new Uint8Array(4),K=i.createTexture();i.bindTexture(P,K),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<ee;ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(se+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return K}const U={};U[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Xs),ae(!1),Me(nh),X(i.CULL_FACE),ne(yi);function X(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function te(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function ge(P,se){return h[P]!==se?(i.bindFramebuffer(P,se),h[P]=se,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function _e(P,se){let ee=d,de=!1;if(P){ee=f.get(se),ee===void 0&&(ee=[],f.set(se,ee));const fe=P.textures;if(ee.length!==fe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let K=0,ce=fe.length;K<ce;K++)ee[K]=i.COLOR_ATTACHMENT0+K;ee.length=fe.length,de=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,de=!0);de&&i.drawBuffers(ee)}function Fe(P){return m!==P?(i.useProgram(P),m=P,!0):!1}const $e={[is]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[y0]:i.FUNC_REVERSE_SUBTRACT};$e[M0]=i.MIN,$e[S0]=i.MAX;const Re={[b0]:i.ZERO,[E0]:i.ONE,[T0]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[P0]:i.SRC_ALPHA_SATURATE,[C0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[w0]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[L0]:i.ONE_MINUS_DST_COLOR,[R0]:i.ONE_MINUS_DST_ALPHA,[I0]:i.CONSTANT_COLOR,[N0]:i.ONE_MINUS_CONSTANT_COLOR,[D0]:i.CONSTANT_ALPHA,[U0]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(P,se,ee,de,fe,K,ce,Pe,We,Ye){if(P===yi){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),P!==_0){if(P!==g||Ye!==S){if((p!==is||_!==is)&&(i.blendEquation(i.FUNC_ADD),p=is,_=is),Ye)switch(P){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",P);break}else switch(P){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",P);break}y=null,M=null,b=null,T=null,E.set(0,0,0),w=0,g=P,S=Ye}return}fe=fe||se,K=K||ee,ce=ce||de,(se!==p||fe!==_)&&(i.blendEquationSeparate($e[se],$e[fe]),p=se,_=fe),(ee!==y||de!==M||K!==b||ce!==T)&&(i.blendFuncSeparate(Re[ee],Re[de],Re[K],Re[ce]),y=ee,M=de,b=K,T=ce),(Pe.equals(E)===!1||We!==w)&&(i.blendColor(Pe.r,Pe.g,Pe.b,We),E.copy(Pe),w=We),g=P,S=!1}function le(P,se){P.side===ei?te(i.CULL_FACE):X(i.CULL_FACE);let ee=P.side===hn;se&&(ee=!ee),ae(ee),P.blending===Vs&&P.transparent===!1?ne(yi):ne(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Te(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(P){v!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),v=P)}function Me(P){P!==m0?(X(i.CULL_FACE),P!==R&&(P===nh?i.cullFace(i.BACK):P===g0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),R=P}function F(P){P!==C&&(D&&i.lineWidth(P),C=P)}function Te(P,se,ee){P?(X(i.POLYGON_OFFSET_FILL),(I!==se||k!==ee)&&(i.polygonOffset(se,ee),I=se,k=ee)):te(i.POLYGON_OFFSET_FILL)}function we(P){P?X(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function ze(P){P===void 0&&(P=i.TEXTURE0+z-1),ue!==P&&(i.activeTexture(P),ue=P)}function xe(P,se,ee){ee===void 0&&(ue===null?ee=i.TEXTURE0+z-1:ee=ue);let de=re[ee];de===void 0&&(de={type:void 0,texture:void 0},re[ee]=de),(de.type!==P||de.texture!==se)&&(ue!==ee&&(i.activeTexture(ee),ue=ee),i.bindTexture(P,se||U[P]),de.type=P,de.texture=se)}function N(){const P=re[ue];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Z(){try{i.texSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function oe(){try{i.texSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function ve(){try{i.texStorage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Ne(){try{i.texStorage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Oe(){try{i.texImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function me(){try{i.texImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Se(P){ye.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ye.copy(P))}function De(P){G.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),G.copy(P))}function ke(P,se){let ee=c.get(se);ee===void 0&&(ee=new WeakMap,c.set(se,ee));let de=ee.get(P);de===void 0&&(de=i.getUniformBlockIndex(se,P.name),ee.set(P,de))}function Ee(P,se){const de=c.get(se).get(P);l.get(se)!==de&&(i.uniformBlockBinding(se,de,P.__bindingPointIndex),l.set(se,de))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,re={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,M=null,_=null,b=null,T=null,E=new je(0,0,0),w=0,S=!1,v=null,R=null,C=null,I=null,k=null,ye.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:te,bindFramebuffer:ge,drawBuffers:_e,useProgram:Fe,setBlending:ne,setMaterial:le,setFlipSided:ae,setCullFace:Me,setLineWidth:F,setPolygonOffset:Te,setScissorTest:we,activeTexture:ze,bindTexture:xe,unbindTexture:N,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Oe,texImage3D:me,updateUBOMapping:ke,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ie,scissor:Se,viewport:De,reset:tt}}function qS(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return d?new OffscreenCanvas(N,A):Zr("canvas")}function x(N,A,H){let Z=1;const oe=xe(N);if((oe.width>H||oe.height>H)&&(Z=H/Math.max(oe.width,oe.height)),Z<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Q=Math.floor(Z*oe.width),Ie=Math.floor(Z*oe.height);h===void 0&&(h=m(Q,Ie));const ve=A?m(Q,Ie):h;return ve.width=Q,ve.height=Ie,ve.getContext("2d").drawImage(N,0,0,Q,Ie),He("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Ie+")."),ve}else return"data"in N&&He("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,A,H,Z,oe=!1){if(N!==null){if(i[N]!==void 0)return i[N];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=A;if(A===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),A===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){const Ie=oe?co:at.getTransfer(Z);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Ie===xt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(N,A){let H;return N?A===null||A===Wn||A===jr?H=i.DEPTH24_STENCIL8:A===Rn?H=i.DEPTH32F_STENCIL8:A===Yr&&(H=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Wn||A===jr?H=i.DEPTH_COMPONENT24:A===Rn?H=i.DEPTH_COMPONENT32F:A===Yr&&(H=i.DEPTH_COMPONENT16),H}function b(N,A){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==zt&&N.minFilter!==Ht?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function T(N){const A=N.target;A.removeEventListener("dispose",T),w(A),A.isVideoTexture&&u.delete(A)}function E(N){const A=N.target;A.removeEventListener("dispose",E),v(A)}function w(N){const A=n.get(N);if(A.__webglInit===void 0)return;const H=N.source,Z=f.get(H);if(Z){const oe=Z[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(N),Object.keys(Z).length===0&&f.delete(H)}n.remove(N)}function S(N){const A=n.get(N);i.deleteTexture(A.__webglTexture);const H=N.source,Z=f.get(H);delete Z[A.__cacheKey],a.memory.textures--}function v(N){const A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let oe=0;oe<A.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const H=N.textures;for(let Z=0,oe=H.length;Z<oe;Z++){const Q=n.get(H[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(N)}let R=0;function C(){R=0}function I(){const N=R;return N>=s.maxTextures&&He("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function k(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function z(N,A){const H=n.get(N);if(N.isVideoTexture&&we(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){const Z=N.image;if(Z===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{U(H,N,A);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function D(N,A){const H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){U(H,N,A);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function B(N,A){const H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){U(H,N,A);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function $(N,A){const H=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&H.__version!==N.version){X(H,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}const ue={[$s]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},re={[zt]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},he={[G0]:i.NEVER,[Y0]:i.ALWAYS,[W0]:i.LESS,[Eu]:i.LEQUAL,[X0]:i.EQUAL,[Tu]:i.GEQUAL,[q0]:i.GREATER,[$0]:i.NOTEQUAL};function Ue(N,A){if(A.type===Rn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ht||A.magFilter===ja||A.magFilter===Fr||A.magFilter===gi||A.minFilter===Ht||A.minFilter===ja||A.minFilter===Fr||A.minFilter===gi)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,ue[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ue[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ue[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,re[A.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,he[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zt||A.minFilter!==Fr&&A.minFilter!==gi||A.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ye(N,A){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",T));const Z=A.source;let oe=f.get(Z);oe===void 0&&(oe={},f.set(Z,oe));const Q=k(A);if(Q!==N.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),oe[Q].usedTimes++;const Ie=oe[N.__cacheKey];Ie!==void 0&&(oe[N.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(A)),N.__cacheKey=Q,N.__webglTexture=oe[Q].texture}return H}function G(N,A,H){return Math.floor(Math.floor(N/H)/A)}function q(N,A,H,Z){const Q=N.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,Z,A.data);else{Q.sort((me,Se)=>me.start-Se.start);let Ie=0;for(let me=1;me<Q.length;me++){const Se=Q[Ie],De=Q[me],ke=Se.start+Se.count,Ee=G(De.start,A.width,4),tt=G(Se.start,A.width,4);De.start<=ke+1&&Ee===tt&&G(De.start+De.count-1,A.width,4)===Ee?Se.count=Math.max(Se.count,De.start+De.count-Se.start):(++Ie,Q[Ie]=De)}Q.length=Ie+1;const ve=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let me=0,Se=Q.length;me<Se;me++){const De=Q[me],ke=Math.floor(De.start/4),Ee=Math.ceil(De.count/4),tt=ke%A.width,P=Math.floor(ke/A.width),se=Ee,ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,tt,P,se,ee,H,Z,A.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function U(N,A,H){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);const oe=ye(N,A),Q=A.source;t.bindTexture(Z,N.__webglTexture,i.TEXTURE0+H);const Ie=n.get(Q);if(Q.version!==Ie.__version||oe===!0){t.activeTexture(i.TEXTURE0+H);const ve=at.getPrimaries(at.workingColorSpace),Ne=A.colorSpace===Bi?null:at.getPrimaries(A.colorSpace),Oe=A.colorSpace===Bi||ve===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let me=x(A.image,!1,s.maxTextureSize);me=ze(A,me);const Se=r.convert(A.format,A.colorSpace),De=r.convert(A.type);let ke=M(A.internalFormat,Se,De,A.colorSpace,A.isVideoTexture);Ue(Z,A);let Ee;const tt=A.mipmaps,P=A.isVideoTexture!==!0,se=Ie.__version===void 0||oe===!0,ee=Q.dataReady,de=b(A,me);if(A.isDepthTexture)ke=_(A.format===rs,A.type),se&&(P?t.texStorage2D(i.TEXTURE_2D,1,ke,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ke,me.width,me.height,0,Se,De,null));else if(A.isDataTexture)if(tt.length>0){P&&se&&t.texStorage2D(i.TEXTURE_2D,de,ke,tt[0].width,tt[0].height);for(let fe=0,K=tt.length;fe<K;fe++)Ee=tt[fe],P?ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Se,De,Ee.data):t.texImage2D(i.TEXTURE_2D,fe,ke,Ee.width,Ee.height,0,Se,De,Ee.data);A.generateMipmaps=!1}else P?(se&&t.texStorage2D(i.TEXTURE_2D,de,ke,me.width,me.height),ee&&q(A,me,Se,De)):t.texImage2D(i.TEXTURE_2D,0,ke,me.width,me.height,0,Se,De,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){P&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,tt[0].width,tt[0].height,me.depth);for(let fe=0,K=tt.length;fe<K;fe++)if(Ee=tt[fe],A.format!==Cn)if(Se!==null)if(P){if(ee)if(A.layerUpdates.size>0){const ce=ed(Ee.width,Ee.height,A.format,A.type);for(const Pe of A.layerUpdates){const We=Ee.data.subarray(Pe*ce/Ee.data.BYTES_PER_ELEMENT,(Pe+1)*ce/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Pe,Ee.width,Ee.height,1,Se,We)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,me.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ke,Ee.width,Ee.height,me.depth,0,Ee.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,me.depth,Se,De,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ke,Ee.width,Ee.height,me.depth,0,Se,De,Ee.data)}else{P&&se&&t.texStorage2D(i.TEXTURE_2D,de,ke,tt[0].width,tt[0].height);for(let fe=0,K=tt.length;fe<K;fe++)Ee=tt[fe],A.format!==Cn?Se!==null?P?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ke,Ee.width,Ee.height,0,Ee.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Se,De,Ee.data):t.texImage2D(i.TEXTURE_2D,fe,ke,Ee.width,Ee.height,0,Se,De,Ee.data)}else if(A.isDataArrayTexture)if(P){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,me.width,me.height,me.depth),ee)if(A.layerUpdates.size>0){const fe=ed(me.width,me.height,A.format,A.type);for(const K of A.layerUpdates){const ce=me.data.subarray(K*fe/me.data.BYTES_PER_ELEMENT,(K+1)*fe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,me.width,me.height,1,Se,De,ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Se,De,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,me.width,me.height,me.depth,0,Se,De,me.data);else if(A.isData3DTexture)P?(se&&t.texStorage3D(i.TEXTURE_3D,de,ke,me.width,me.height,me.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Se,De,me.data)):t.texImage3D(i.TEXTURE_3D,0,ke,me.width,me.height,me.depth,0,Se,De,me.data);else if(A.isFramebufferTexture){if(se)if(P)t.texStorage2D(i.TEXTURE_2D,de,ke,me.width,me.height);else{let fe=me.width,K=me.height;for(let ce=0;ce<de;ce++)t.texImage2D(i.TEXTURE_2D,ce,ke,fe,K,0,Se,De,null),fe>>=1,K>>=1}}else if(tt.length>0){if(P&&se){const fe=xe(tt[0]);t.texStorage2D(i.TEXTURE_2D,de,ke,fe.width,fe.height)}for(let fe=0,K=tt.length;fe<K;fe++)Ee=tt[fe],P?ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se,De,Ee):t.texImage2D(i.TEXTURE_2D,fe,ke,Se,De,Ee);A.generateMipmaps=!1}else if(P){if(se){const fe=xe(me);t.texStorage2D(i.TEXTURE_2D,de,ke,fe.width,fe.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,De,me)}else t.texImage2D(i.TEXTURE_2D,0,ke,Se,De,me);g(A)&&p(Z),Ie.__version=Q.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function X(N,A,H){if(A.image.length!==6)return;const Z=ye(N,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+H);const Q=n.get(oe);if(oe.version!==Q.__version||Z===!0){t.activeTexture(i.TEXTURE0+H);const Ie=at.getPrimaries(at.workingColorSpace),ve=A.colorSpace===Bi?null:at.getPrimaries(A.colorSpace),Ne=A.colorSpace===Bi||Ie===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Oe=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let K=0;K<6;K++)!Oe&&!me?Se[K]=x(A.image[K],!0,s.maxCubemapSize):Se[K]=me?A.image[K].image:A.image[K],Se[K]=ze(A,Se[K]);const De=Se[0],ke=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),tt=M(A.internalFormat,ke,Ee,A.colorSpace),P=A.isVideoTexture!==!0,se=Q.__version===void 0||Z===!0,ee=oe.dataReady;let de=b(A,De);Ue(i.TEXTURE_CUBE_MAP,A);let fe;if(Oe){P&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,tt,De.width,De.height);for(let K=0;K<6;K++){fe=Se[K].mipmaps;for(let ce=0;ce<fe.length;ce++){const Pe=fe[ce];A.format!==Cn?ke!==null?P?ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,Pe.width,Pe.height,ke,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,tt,Pe.width,Pe.height,0,Pe.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,Pe.width,Pe.height,ke,Ee,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,tt,Pe.width,Pe.height,0,ke,Ee,Pe.data)}}}else{if(fe=A.mipmaps,P&&se){fe.length>0&&de++;const K=xe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,tt,K.width,K.height)}for(let K=0;K<6;K++)if(me){P?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se[K].width,Se[K].height,ke,Ee,Se[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,tt,Se[K].width,Se[K].height,0,ke,Ee,Se[K].data);for(let ce=0;ce<fe.length;ce++){const We=fe[ce].image[K].image;P?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,We.width,We.height,ke,Ee,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,tt,We.width,We.height,0,ke,Ee,We.data)}}else{P?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ke,Ee,Se[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,tt,ke,Ee,Se[K]);for(let ce=0;ce<fe.length;ce++){const Pe=fe[ce];P?ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,ke,Ee,Pe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,tt,ke,Ee,Pe.image[K])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function te(N,A,H,Z,oe,Q){const Ie=r.convert(H.format,H.colorSpace),ve=r.convert(H.type),Ne=M(H.internalFormat,Ie,ve,H.colorSpace),Oe=n.get(A),me=n.get(H);if(me.__renderTarget=A,!Oe.__hasExternalTextures){const Se=Math.max(1,A.width>>Q),De=Math.max(1,A.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ne,Se,De,A.depth,0,Ie,ve,null):t.texImage2D(oe,Q,Ne,Se,De,0,Ie,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,oe,me.__webglTexture,0,F(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,oe,me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(N,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){const Z=A.depthTexture,oe=Z&&Z.isDepthTexture?Z.type:null,Q=_(A.stencilBuffer,oe),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(A),Q,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,N)}else{const Z=A.textures;for(let oe=0;oe<Z.length;oe++){const Q=Z[oe],Ie=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Ne=M(Q.internalFormat,Ie,ve,Q.colorSpace);Te(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(A),Ne,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(A),Ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(N,A,H){const Z=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(A.depthTexture);if(oe.__renderTarget=A,(!oe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),oe.__webglTexture===void 0){oe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,A.depthTexture);const Oe=r.convert(A.depthTexture.format),me=r.convert(A.depthTexture.type);let Se;A.depthTexture.format===Ei?Se=i.DEPTH_COMPONENT24:A.depthTexture.format===rs&&(Se=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,A.width,A.height,0,Oe,me,null)}}else z(A.depthTexture,0);const Q=oe.__webglTexture,Ie=F(A),ve=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Ne=A.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ei)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ve,Q,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ve,Q,0);else if(A.depthTexture.format===rs)Te(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ve,Q,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ve,Q,0);else throw new Error("Unknown depthTexture format")}function Fe(N){const A=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const Z=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){const oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",oe)};Z.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=Z}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let Z=0;Z<6;Z++)_e(A.__webglFramebuffer[Z],N,Z);else{const Z=N.texture.mipmaps;Z&&Z.length>0?_e(A.__webglFramebuffer[0],N,0):_e(A.__webglFramebuffer,N,0)}else if(H){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),ge(A.__webglDepthbuffer[Z],N,!1);else{const oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{const Z=N.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ge(A.__webglDepthbuffer,N,!1);else{const oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(N,A,H){const Z=n.get(N);A!==void 0&&te(Z.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Fe(N)}function Re(N){const A=N.texture,H=n.get(N),Z=n.get(A);N.addEventListener("dispose",E);const oe=N.textures,Q=N.isWebGLCubeRenderTarget===!0,Ie=oe.length>1;if(Ie||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,a.memory.textures++),Q){H.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[ve]=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)H.__webglFramebuffer[ve][Ne]=i.createFramebuffer()}else H.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let ve=0;ve<A.mipmaps.length;ve++)H.__webglFramebuffer[ve]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ve=0,Ne=oe.length;ve<Ne;ve++){const Oe=n.get(oe[ve]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Te(N)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){const Ne=oe[ve];H.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ve]);const Oe=r.convert(Ne.format,Ne.colorSpace),me=r.convert(Ne.type),Se=M(Ne.internalFormat,Oe,me,Ne.colorSpace,N.isXRRenderTarget===!0),De=F(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Se,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,H.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,A);for(let ve=0;ve<6;ve++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ne=0;Ne<A.mipmaps.length;Ne++)te(H.__webglFramebuffer[ve][Ne],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ne);else te(H.__webglFramebuffer[ve],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ve=0,Ne=oe.length;ve<Ne;ve++){const Oe=oe[ve],me=n.get(Oe);let Se=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,me.__webglTexture),Ue(Se,Oe),te(H.__webglFramebuffer,N,Oe,i.COLOR_ATTACHMENT0+ve,Se,0),g(Oe)&&p(Se)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Z.__webglTexture),Ue(ve,A),A.mipmaps&&A.mipmaps.length>0)for(let Ne=0;Ne<A.mipmaps.length;Ne++)te(H.__webglFramebuffer[Ne],N,A,i.COLOR_ATTACHMENT0,ve,Ne);else te(H.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,ve,0);g(A)&&p(ve),t.unbindTexture()}N.depthBuffer&&Fe(N)}function ne(N){const A=N.textures;for(let H=0,Z=A.length;H<Z;H++){const oe=A[H];if(g(oe)){const Q=y(N),Ie=n.get(oe).__webglTexture;t.bindTexture(Q,Ie),p(Q),t.unbindTexture()}}}const le=[],ae=[];function Me(N){if(N.samples>0){if(Te(N)===!1){const A=N.textures,H=N.width,Z=N.height;let oe=i.COLOR_BUFFER_BIT;const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(N),ve=A.length>1;if(ve)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const Ne=N.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Oe]);const me=n.get(A[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,H,Z,0,0,H,Z,oe,i.NEAREST),l===!0&&(le.length=0,ae.length=0,le.push(i.COLOR_ATTACHMENT0+Oe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(le.push(Q),ae.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Oe]);const me=n.get(A[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function F(N){return Math.min(s.maxSamples,N.samples)}function Te(N){const A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(N){const A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function ze(N,A){const H=N.colorSpace,Z=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==an&&H!==Bi&&(at.getTransfer(H)===xt?(Z!==Cn||oe!==xn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",H)),A}function xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=$e,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Te,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $S(i,e){function t(n,s=Bi){let r;const a=at.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===_u)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===xu)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===Su)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===Ka||n===Ja||n===Za||n===Qa)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===_l)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sl)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Ll||n===Pl||n===Il||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Bl||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class KS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ri({vertexShader:YS,fragmentShader:jS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JS extends rr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new KS,p={},y=t.getContextAttributes();let M=null,_=null;const b=[],T=[],E=new pe;let w=null;const S=new ln;S.viewport=new Mt;const v=new ln;v.viewport=new Mt;const R=[S,v],C=new Zx;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=b[U];return X===void 0&&(X=new cc,b[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=b[U];return X===void 0&&(X=new cc,b[U]=X),X.getGripSpace()},this.getHand=function(U){let X=b[U];return X===void 0&&(X=new cc,b[U]=X),X.getHandSpace()};function z(U){const X=T.indexOf(U.inputSource);if(X===-1)return;const te=b[X];te!==void 0&&(te.update(U.inputSource,U.frame,c||a),te.dispatchEvent({type:U.type,data:U.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let U=0;U<b.length;U++){const X=T[U];X!==null&&(T[U]=null,b[U].disconnect(X))}I=null,k=null,g.reset();for(const U in p)delete p[U];e.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ge=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?rs:Ei,ge=y.stencil?jr:Wn);const Fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Gn(f.textureWidth,f.textureHeight,{format:Cn,type:xn,depthTexture:new Js(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(U){for(let X=0;X<U.removed.length;X++){const te=U.removed[X],ge=T.indexOf(te);ge>=0&&(T[ge]=null,b[ge].disconnect(te))}for(let X=0;X<U.added.length;X++){const te=U.added[X];let ge=T.indexOf(te);if(ge===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=T.length){T.push(te),ge=Fe;break}else if(T[Fe]===null){T[Fe]=te,ge=Fe;break}if(ge===-1)break}const _e=b[ge];_e&&_e.connect(te)}}const $=new O,ue=new O;function re(U,X,te){$.setFromMatrixPosition(X.matrixWorld),ue.setFromMatrixPosition(te.matrixWorld);const ge=$.distanceTo(ue),_e=X.projectionMatrix.elements,Fe=te.projectionMatrix.elements,$e=_e[14]/(_e[10]-1),Re=_e[14]/(_e[10]+1),ne=(_e[9]+1)/_e[5],le=(_e[9]-1)/_e[5],ae=(_e[8]-1)/_e[0],Me=(Fe[8]+1)/Fe[0],F=$e*ae,Te=$e*Me,we=ge/(-ae+Me),ze=we*-ae;if(X.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(ze),U.translateZ(we),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),_e[10]===-1)U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const xe=$e+we,N=Re+we,A=F-ze,H=Te+(ge-ze),Z=ne*Re/N*xe,oe=le*Re/N*xe;U.projectionMatrix.makePerspective(A,H,Z,oe,xe,N),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function he(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let X=U.near,te=U.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(te=g.depthFar)),C.near=v.near=S.near=X,C.far=v.far=S.far=te,(I!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,k=C.far),C.layers.mask=U.layers.mask|6,S.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;const ge=U.parent,_e=C.cameras;he(C,ge);for(let Fe=0;Fe<_e.length;Fe++)he(_e[Fe],ge);_e.length===2?re(C,S,v):C.projectionMatrix.copy(S.projectionMatrix),Ue(U,C,ge)};function Ue(U,X,te){te===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(te.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=js*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(U){return p[U]};let ye=null;function G(U,X){if(u=X.getViewerPose(c||a),m=X,u!==null){const te=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ge=!1;te.length!==C.cameras.length&&(C.cameras.length=0,ge=!0);for(let Re=0;Re<te.length;Re++){const ne=te[Re];let le=null;if(d!==null)le=d.getViewport(ne);else{const Me=h.getViewSubImage(f,ne);le=Me.viewport,Re===0&&(e.setRenderTargetTextures(_,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(_))}let ae=R[Re];ae===void 0&&(ae=new ln,ae.layers.enable(Re),ae.viewport=new Mt,R[Re]=ae),ae.matrix.fromArray(ne.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ne.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(le.x,le.y,le.width,le.height),Re===0&&(C.matrix.copy(ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ge===!0&&C.cameras.push(ae)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Re=h.getDepthInformation(te[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Re=0;Re<te.length;Re++){const ne=te[Re].camera;if(ne){let le=p[ne];le||(le=new Qf,p[ne]=le);const ae=h.getCameraImage(ne);le.sourceTexture=ae}}}}for(let te=0;te<b.length;te++){const ge=T[te],_e=b[te];ge!==null&&_e!==void 0&&_e.update(ge,X,c||a)}ye&&ye(U,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}const q=new bp;q.setAnimationLoop(G),this.setAnimationLoop=function(U){ye=U},this.dispose=function(){}}}const Ki=new In,ZS=new Ze;function QS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,Ki.copy(_),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),g.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(Ki)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function c(y,M){let _=s[y.id];_===void 0&&(m(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",g));const b=M.program;n.updateUBOMapping(y,b);const T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){const M=h();y.__bindingPointIndex=M;const _=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,E=_.length;T<E;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,v=w.length;S<v;S++){const R=w[S];if(d(R,T,S,b)===!0){const C=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let z=0;z<I.length;z++){const D=I[z],B=x(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,C+k,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,b){const T=y.value,E=M+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{const w=b[E];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[E]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function m(y){const M=y.uniforms;let _=0;const b=16;for(let E=0,w=M.length;E<w;E++){const S=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,R=S.length;v<R;v++){const C=S[v],I=Array.isArray(C.value)?C.value:[C.value];for(let k=0,z=I.length;k<z;k++){const D=I[k],B=x(D),$=_%b,ue=$%B.boundary,re=$+ue;_+=ue,re!==0&&b-re<B.storage&&(_+=b-re),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=B.storage}}}const T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):He("WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}const tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kn=null;function nb(){return Kn===null&&(Kn=new Cu(tb,16,16,Ys,bi),Kn.name="DFG_LUT",Kn.minFilter=Ht,Kn.magFilter=Ht,Kn.wrapS=ni,Kn.wrapT=ni,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}class NE{constructor(e={}){const{canvas:t=K0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=d,g=new Set([bu,Su,Mu]),p=new Set([xn,Wn,Yr,jr,_u,vu]),y=new Uint32Array(4),M=new Int32Array(4);let _=null,b=null;const T=[],E=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let v=!1;this._outputColorSpace=$t;let R=0,C=0,I=null,k=-1,z=null;const D=new Mt,B=new Mt;let $=null;const ue=new je(0);let re=0,he=t.width,Ue=t.height,ye=1,G=null,q=null;const U=new Mt(0,0,he,Ue),X=new Mt(0,0,he,Ue);let te=!1;const ge=new Lu;let _e=!1,Fe=!1;const $e=new Ze,Re=new O,ne=new Mt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Me(){return I===null?ye:1}let F=n;function Te(L,V){return t.getContext(L,V)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),F===null){const V="webgl2";if(F=Te(V,L),F===null)throw Te(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw qe("WebGLRenderer: "+L.message),L}let we,ze,xe,N,A,H,Z,oe,Q,Ie,ve,Ne,Oe,me,Se,De,ke,Ee,tt,P,se,ee,de,fe;function K(){we=new nM(F),we.init(),ee=new $S(F,we),ze=new $y(F,we,e,ee),xe=new XS(F,we),ze.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),N=new rM(F),A=new LS,H=new qS(F,we,xe,A,ze,ee,N),Z=new jy(S),oe=new tM(S),Q=new l_(F),de=new Xy(F,Q),Ie=new iM(F,Q,N,de),ve=new oM(F,Ie,Q,N),tt=new aM(F,ze,H),De=new Yy(A),Ne=new CS(S,Z,oe,we,ze,de,De),Oe=new QS(S,A),me=new IS,Se=new kS(we),Ee=new Wy(S,Z,oe,xe,ve,m,l),ke=new GS(S,ve,ze),fe=new eb(F,N,ze,xe),P=new qy(F,we,N),se=new sM(F,we,N),N.programs=Ne.programs,S.capabilities=ze,S.extensions=we,S.properties=A,S.renderLists=me,S.shadowMap=ke,S.state=xe,S.info=N}K(),x!==xn&&(w=new lM(x,t.width,t.height,s,r));const ce=new JS(S,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const L=we.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=we.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(L){L!==void 0&&(ye=L,this.setSize(he,Ue,!1))},this.getSize=function(L){return L.set(he,Ue)},this.setSize=function(L,V,Y=!0){if(ce.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}he=L,Ue=V,t.width=Math.floor(L*ye),t.height=Math.floor(V*ye),Y===!0&&(t.style.width=L+"px",t.style.height=V+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(he*ye,Ue*ye).floor()},this.setDrawingBufferSize=function(L,V,Y){he=L,Ue=V,ye=Y,t.width=Math.floor(L*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,L,V)},this.setEffects=function(L){if(x===xn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let V=0;V<L.length;V++)if(L[V].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(U)},this.setViewport=function(L,V,Y,j){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,V,Y,j),xe.viewport(D.copy(U).multiplyScalar(ye).round())},this.getScissor=function(L){return L.copy(X)},this.setScissor=function(L,V,Y,j){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,V,Y,j),xe.scissor(B.copy(X).multiplyScalar(ye).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(L){xe.setScissorTest(te=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,Y=!0){let j=0;if(L){let W=!1;if(I!==null){const be=I.texture.format;W=g.has(be)}if(W){const be=I.texture.type,Ce=p.has(be),ie=Ee.getClearColor(),Le=Ee.getClearAlpha(),Be=ie.r,Xe=ie.g,Ve=ie.b;Ce?(y[0]=Be,y[1]=Xe,y[2]=Ve,y[3]=Le,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=Be,M[1]=Xe,M[2]=Ve,M[3]=Le,F.clearBufferiv(F.COLOR,0,M))}else j|=F.COLOR_BUFFER_BIT}V&&(j|=F.DEPTH_BUFFER_BIT),Y&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ee.dispose(),me.dispose(),Se.dispose(),A.dispose(),Z.dispose(),oe.dispose(),ve.dispose(),de.dispose(),fe.dispose(),Ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",bt),ce.removeEventListener("sessionend",Gi),$n.stop()};function Pe(L){L.preventDefault(),uo("WebGLRenderer: Context Lost."),v=!0}function We(){uo("WebGLRenderer: Context Restored."),v=!1;const L=N.autoReset,V=ke.enabled,Y=ke.autoUpdate,j=ke.needsUpdate,W=ke.type;K(),N.autoReset=L,ke.enabled=V,ke.autoUpdate=Y,ke.needsUpdate=j,ke.type=W}function Ye(L){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ot(L){const V=L.target;V.removeEventListener("dispose",ot),Tt(V)}function Tt(L){dn(L),A.remove(L)}function dn(L){const V=A.get(L).programs;V!==void 0&&(V.forEach(function(Y){Ne.releaseProgram(Y)}),L.isShaderMaterial&&Ne.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,Y,j,W,be){V===null&&(V=le);const Ce=W.isMesh&&W.matrixWorld.determinant()<0,ie=fr(L,V,Y,j,W);xe.setMaterial(j,Ce);let Le=Y.index,Be=1;if(j.wireframe===!0){if(Le=Ie.getWireframeAttribute(Y),Le===void 0)return;Be=2}const Xe=Y.drawRange,Ve=Y.attributes.position;let et=Xe.start*Be,dt=(Xe.start+Xe.count)*Be;be!==null&&(et=Math.max(et,be.start*Be),dt=Math.min(dt,(be.start+be.count)*Be)),Le!==null?(et=Math.max(et,0),dt=Math.min(dt,Le.count)):Ve!=null&&(et=Math.max(et,0),dt=Math.min(dt,Ve.count));const gt=dt-et;if(gt<0||gt===1/0)return;de.setup(W,j,ie,Y,Le);let Et,mt=P;if(Le!==null&&(Et=Q.get(Le),mt=se,mt.setIndex(Et)),W.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*Me()),mt.setMode(F.LINES)):mt.setMode(F.TRIANGLES);else if(W.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),xe.setLineWidth(Ge*Me()),W.isLineSegments?mt.setMode(F.LINES):W.isLineLoop?mt.setMode(F.LINE_LOOP):mt.setMode(F.LINE_STRIP)}else W.isPoints?mt.setMode(F.POINTS):W.isSprite&&mt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ge=W._multiDrawStarts,ft=W._multiDrawCounts,ct=W._multiDrawCount,en=Le?Q.get(Le).bytesPerElement:1,Yn=A.get(j).currentProgram.getUniforms();for(let Lt=0;Lt<ct;Lt++)Yn.setValue(F,"_gl_DrawID",Lt),mt.render(Ge[Lt]/en,ft[Lt])}else if(W.isInstancedMesh)mt.renderInstances(et,gt,W.count);else if(Y.isInstancedBufferGeometry){const Ge=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ft=Math.min(Y.instanceCount,Ge);mt.renderInstances(et,gt,ft)}else mt.render(et,gt)};function qn(L,V,Y){L.transparent===!0&&L.side===ei&&L.forceSinglePass===!1?(L.side=hn,L.needsUpdate=!0,Ft(L,V,Y),L.side=Si,L.needsUpdate=!0,Ft(L,V,Y),L.side=ei):Ft(L,V,Y)}this.compile=function(L,V,Y=null){Y===null&&(Y=L),b=Se.get(Y),b.init(V),E.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),L!==Y&&L.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights();const j=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const be=W.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){const ie=be[Ce];qn(ie,Y,W),j.add(ie)}else qn(be,Y,W),j.add(be)}),b=E.pop(),j},this.compileAsync=function(L,V,Y=null){const j=this.compile(L,V,Y);return new Promise(W=>{function be(){if(j.forEach(function(Ce){A.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){W(L);return}setTimeout(be,10)}we.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let wi=null;function pt(L){wi&&wi(L)}function bt(){$n.stop()}function Gi(){$n.start()}const $n=new bp;$n.setAnimationLoop(pt),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(L){wi=L,ce.setAnimationLoop(L),L===null?$n.stop():$n.start()},ce.addEventListener("sessionstart",bt),ce.addEventListener("sessionend",Gi),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;const Y=ce.enabled===!0&&ce.isPresenting===!0,j=w!==null&&(I===null||Y)&&w.begin(S,I);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(V),V=ce.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,V,I),b=Se.get(L,E.length),b.init(V),E.push(b),$e.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ge.setFromProjectionMatrix($e,ii,V.reversedDepth),Fe=this.localClippingEnabled,_e=De.init(this.clippingPlanes,Fe),_=me.get(L,T.length),_.init(),T.push(_),ce.enabled===!0&&ce.isPresenting===!0){const Ce=S.xr.getDepthSensingMesh();Ce!==null&&hr(Ce,V,-1/0,S.sortObjects)}hr(L,V,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(G,q),ae=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ae&&Ee.addToRenderList(_,L),this.info.render.frame++,_e===!0&&De.beginShadows();const W=b.state.shadowsArray;if(ke.render(W,L,V),_e===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),(j&&w.hasRenderPass())===!1){const Ce=_.opaque,ie=_.transmissive;if(b.setupLights(),V.isArrayCamera){const Le=V.cameras;if(ie.length>0)for(let Be=0,Xe=Le.length;Be<Xe;Be++){const Ve=Le[Be];hs(Ce,ie,L,Ve)}ae&&Ee.render(L);for(let Be=0,Xe=Le.length;Be<Xe;Be++){const Ve=Le[Be];Nn(_,L,Ve,Ve.viewport)}}else ie.length>0&&hs(Ce,ie,L,V),ae&&Ee.render(L),Nn(_,L,V)}I!==null&&C===0&&(H.updateMultisampleRenderTarget(I),H.updateRenderTargetMipmap(I)),j&&w.end(S),L.isScene===!0&&L.onAfterRender(S,L,V),de.resetDefaultState(),k=-1,z=null,E.pop(),E.length>0?(b=E[E.length-1],_e===!0&&De.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function hr(L,V,Y,j){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ge.intersectsSprite(L)){j&&ne.setFromMatrixPosition(L.matrixWorld).applyMatrix4($e);const Ce=ve.update(L),ie=L.material;ie.visible&&_.push(L,Ce,ie,Y,ne.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ge.intersectsObject(L))){const Ce=ve.update(L),ie=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ne.copy(L.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ne.copy(Ce.boundingSphere.center)),ne.applyMatrix4(L.matrixWorld).applyMatrix4($e)),Array.isArray(ie)){const Le=Ce.groups;for(let Be=0,Xe=Le.length;Be<Xe;Be++){const Ve=Le[Be],et=ie[Ve.materialIndex];et&&et.visible&&_.push(L,Ce,et,Y,ne.z,Ve)}}else ie.visible&&_.push(L,Ce,ie,Y,ne.z,null)}}const be=L.children;for(let Ce=0,ie=be.length;Ce<ie;Ce++)hr(be[Ce],V,Y,j)}function Nn(L,V,Y,j){const{opaque:W,transmissive:be,transparent:Ce}=L;b.setupLightsView(Y),_e===!0&&De.setGlobalState(S.clippingPlanes,Y),j&&xe.viewport(D.copy(j)),W.length>0&&Ai(W,V,Y),be.length>0&&Ai(be,V,Y),Ce.length>0&&Ai(Ce,V,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function hs(L,V,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){const et=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Gn(1,1,{generateMipmaps:!0,type:et?bi:xn,minFilter:gi,samples:ze.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace})}const be=b.state.transmissionRenderTarget[j.id],Ce=j.viewport||D;be.setSize(Ce.z*S.transmissionResolutionScale,Ce.w*S.transmissionResolutionScale);const ie=S.getRenderTarget(),Le=S.getActiveCubeFace(),Be=S.getActiveMipmapLevel();S.setRenderTarget(be),S.getClearColor(ue),re=S.getClearAlpha(),re<1&&S.setClearColor(16777215,.5),S.clear(),ae&&Ee.render(Y);const Xe=S.toneMapping;S.toneMapping=si;const Ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),_e===!0&&De.setGlobalState(S.clippingPlanes,j),Ai(L,Y,j),H.updateMultisampleRenderTarget(be),H.updateRenderTargetMipmap(be),we.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let dt=0,gt=V.length;dt<gt;dt++){const Et=V[dt],{object:mt,geometry:Ge,material:ft,group:ct}=Et;if(ft.side===ei&&mt.layers.test(j.layers)){const en=ft.side;ft.side=hn,ft.needsUpdate=!0,dr(mt,Y,j,Ge,ft,ct),ft.side=en,ft.needsUpdate=!0,et=!0}}et===!0&&(H.updateMultisampleRenderTarget(be),H.updateRenderTargetMipmap(be))}S.setRenderTarget(ie,Le,Be),S.setClearColor(ue,re),Ve!==void 0&&(j.viewport=Ve),S.toneMapping=Xe}function Ai(L,V,Y){const j=V.isScene===!0?V.overrideMaterial:null;for(let W=0,be=L.length;W<be;W++){const Ce=L[W],{object:ie,geometry:Le,group:Be}=Ce;let Xe=Ce.material;Xe.allowOverride===!0&&j!==null&&(Xe=j),ie.layers.test(Y.layers)&&dr(ie,V,Y,Le,Xe,Be)}}function dr(L,V,Y,j,W,be){L.onBeforeRender(S,V,Y,j,W,be),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(S,V,Y,j,L,be),W.transparent===!0&&W.side===ei&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,S.renderBufferDirect(Y,V,j,W,L,be),W.side=Si,W.needsUpdate=!0,S.renderBufferDirect(Y,V,j,W,L,be),W.side=ei):S.renderBufferDirect(Y,V,j,W,L,be),L.onAfterRender(S,V,Y,j,W,be)}function Ft(L,V,Y){V.isScene!==!0&&(V=le);const j=A.get(L),W=b.state.lights,be=b.state.shadowsArray,Ce=W.state.version,ie=Ne.getParameters(L,W.state,be,V,Y),Le=Ne.getProgramCacheKey(ie);let Be=j.programs;j.environment=L.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(L.isMeshStandardMaterial?oe:Z).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Be===void 0&&(L.addEventListener("dispose",ot),Be=new Map,j.programs=Be);let Xe=Be.get(Le);if(Xe!==void 0){if(j.currentProgram===Xe&&j.lightsStateVersion===Ce)return fs(L,ie),Xe}else ie.uniforms=Ne.getUniforms(L),L.onBeforeCompile(ie,S),Xe=Ne.acquireProgram(ie,Le),Be.set(Le,Xe),j.uniforms=ie.uniforms;const Ve=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ve.clippingPlanes=De.uniform),fs(L,ie),j.needsLights=ca(L),j.lightsStateVersion=Ce,j.needsLights&&(Ve.ambientLightColor.value=W.state.ambient,Ve.lightProbe.value=W.state.probe,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.directionalShadowMap.value=W.state.directionalShadowMap,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotShadowMap.value=W.state.spotShadowMap,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMap.value=W.state.pointShadowMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Xe,j.uniformsList=null,Xe}function ds(L){if(L.uniformsList===null){const V=L.currentProgram.getUniforms();L.uniformsList=eo.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function fs(L,V){const Y=A.get(L);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function fr(L,V,Y,j,W){V.isScene!==!0&&(V=le),H.resetTextureUnits();const be=V.fog,Ce=j.isMeshStandardMaterial?V.environment:null,ie=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:an,Le=(j.isMeshStandardMaterial?oe:Z).get(j.envMap||Ce),Be=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xe=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,dt=!!Y.morphAttributes.color;let gt=si;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(gt=S.toneMapping);const Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=Et!==void 0?Et.length:0,Ge=A.get(j),ft=b.state.lights;if(_e===!0&&(Fe===!0||L!==z)){const wt=L===z&&j.id===k;De.setState(j,L,wt)}let ct=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==ft.state.version||Ge.outputColorSpace!==ie||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Le||j.fog===!0&&Ge.fog!==be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==De.numPlanes||Ge.numIntersection!==De.numIntersection)||Ge.vertexAlphas!==Be||Ge.vertexTangents!==Xe||Ge.morphTargets!==Ve||Ge.morphNormals!==et||Ge.morphColors!==dt||Ge.toneMapping!==gt||Ge.morphTargetsCount!==mt)&&(ct=!0):(ct=!0,Ge.__version=j.version);let en=Ge.currentProgram;ct===!0&&(en=Ft(j,V,W));let Yn=!1,Lt=!1,Ci=!1;const ht=en.getUniforms(),Pt=Ge.uniforms;if(xe.useProgram(en.program)&&(Yn=!0,Lt=!0,Ci=!0),j.id!==k&&(k=j.id,Lt=!0),Yn||z!==L){xe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ht.setValue(F,"projectionMatrix",L.projectionMatrix),ht.setValue(F,"viewMatrix",L.matrixWorldInverse);const Yt=ht.map.cameraPosition;Yt!==void 0&&Yt.setValue(F,Re.setFromMatrixPosition(L.matrixWorld)),ze.logarithmicDepthBuffer&&ht.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ht.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,Lt=!0,Ci=!0)}if(Ge.needsLights&&(ft.state.directionalShadowMap.length>0&&ht.setValue(F,"directionalShadowMap",ft.state.directionalShadowMap,H),ft.state.spotShadowMap.length>0&&ht.setValue(F,"spotShadowMap",ft.state.spotShadowMap,H),ft.state.pointShadowMap.length>0&&ht.setValue(F,"pointShadowMap",ft.state.pointShadowMap,H)),W.isSkinnedMesh){ht.setOptional(F,W,"bindMatrix"),ht.setOptional(F,W,"bindMatrixInverse");const wt=W.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ht.setValue(F,"boneTexture",wt.boneTexture,H))}W.isBatchedMesh&&(ht.setOptional(F,W,"batchingTexture"),ht.setValue(F,"batchingTexture",W._matricesTexture,H),ht.setOptional(F,W,"batchingIdTexture"),ht.setValue(F,"batchingIdTexture",W._indirectTexture,H),ht.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(F,"batchingColorTexture",W._colorsTexture,H));const on=Y.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&tt.update(W,Y,en),(Lt||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,ht.setValue(F,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pt.envMap.value=Le,Pt.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Pt.envMapIntensity.value=V.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=nb()),Lt&&(ht.setValue(F,"toneMappingExposure",S.toneMappingExposure),Ge.needsLights&&Ri(Pt,Ci),be&&j.fog===!0&&Oe.refreshFogUniforms(Pt,be),Oe.refreshMaterialUniforms(Pt,j,ye,Ue,b.state.transmissionRenderTarget[L.id]),eo.upload(F,ds(Ge),Pt,H)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(eo.upload(F,ds(Ge),Pt,H),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ht.setValue(F,"center",W.center),ht.setValue(F,"modelViewMatrix",W.modelViewMatrix),ht.setValue(F,"normalMatrix",W.normalMatrix),ht.setValue(F,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const wt=j.uniformsGroups;for(let Yt=0,fn=wt.length;Yt<fn;Yt++){const Rt=wt[Yt];fe.update(Rt,en),fe.bind(Rt,en)}}return en}function Ri(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function ca(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,V,Y){const j=A.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),A.get(L.texture).__webglTexture=V,A.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){const Y=A.get(L);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};const la=F.createFramebuffer();this.setRenderTarget=function(L,V=0,Y=0){I=L,R=V,C=Y;let j=null,W=!1,be=!1;if(L){const ie=A.get(L);if(ie.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,ie.__webglFramebuffer),D.copy(L.viewport),B.copy(L.scissor),$=L.scissorTest,xe.viewport(D),xe.scissor(B),xe.setScissorTest($),k=-1;return}else if(ie.__webglFramebuffer===void 0)H.setupRenderTarget(L);else if(ie.__hasExternalTextures)H.rebindTextures(L,A.get(L.texture).__webglTexture,A.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Xe=L.depthTexture;if(ie.__boundDepthTexture!==Xe){if(Xe!==null&&A.has(Xe)&&(L.width!==Xe.image.width||L.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(L)}}const Le=L.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);const Be=A.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?j=Be[V][Y]:j=Be[V],W=!0):L.samples>0&&H.useMultisampledRTT(L)===!1?j=A.get(L).__webglMultisampledFramebuffer:Array.isArray(Be)?j=Be[Y]:j=Be,D.copy(L.viewport),B.copy(L.scissor),$=L.scissorTest}else D.copy(U).multiplyScalar(ye).floor(),B.copy(X).multiplyScalar(ye).floor(),$=te;if(Y!==0&&(j=la),xe.bindFramebuffer(F.FRAMEBUFFER,j)&&xe.drawBuffers(L,j),xe.viewport(D),xe.scissor(B),xe.setScissorTest($),W){const ie=A.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,ie.__webglTexture,Y)}else if(be){const ie=V;for(let Le=0;Le<L.textures.length;Le++){const Be=A.get(L.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,Be.__webglTexture,Y,ie)}}else if(L!==null&&Y!==0){const ie=A.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ie.__webglTexture,Y)}k=-1},this.readRenderTargetPixels=function(L,V,Y,j,W,be,Ce,ie=0){if(!(L&&L.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=A.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){xe.bindFramebuffer(F.FRAMEBUFFER,Le);try{const Be=L.textures[ie],Xe=Be.format,Ve=Be.type;if(!ze.textureFormatReadable(Xe)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ve)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-j&&Y>=0&&Y<=L.height-W&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ie),F.readPixels(V,Y,j,W,ee.convert(Xe),ee.convert(Ve),be))}finally{const Be=I!==null?A.get(I).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(L,V,Y,j,W,be,Ce,ie=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=A.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(V>=0&&V<=L.width-j&&Y>=0&&Y<=L.height-W){xe.bindFramebuffer(F.FRAMEBUFFER,Le);const Be=L.textures[ie],Xe=Be.format,Ve=Be.type;if(!ze.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ie),F.readPixels(V,Y,j,W,ee.convert(Xe),ee.convert(Ve),0);const dt=I!==null?A.get(I).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,dt);const gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await J0(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.deleteBuffer(et),F.deleteSync(gt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,Y=0){const j=Math.pow(2,-Y),W=Math.floor(L.image.width*j),be=Math.floor(L.image.height*j),Ce=V!==null?V.x:0,ie=V!==null?V.y:0;H.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Ce,ie,W,be),xe.unbindTexture()};const Ro=F.createFramebuffer(),Ct=F.createFramebuffer();this.copyTextureToTexture=function(L,V,Y=null,j=null,W=0,be=null){be===null&&(W!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=W,W=0):be=0);let Ce,ie,Le,Be,Xe,Ve,et,dt,gt;const Et=L.isCompressedTexture?L.mipmaps[be]:L.image;if(Y!==null)Ce=Y.max.x-Y.min.x,ie=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Xe=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const on=Math.pow(2,-W);Ce=Math.floor(Et.width*on),ie=Math.floor(Et.height*on),L.isDataArrayTexture?Le=Et.depth:L.isData3DTexture?Le=Math.floor(Et.depth*on):Le=1,Be=0,Xe=0,Ve=0}j!==null?(et=j.x,dt=j.y,gt=j.z):(et=0,dt=0,gt=0);const mt=ee.convert(V.format),Ge=ee.convert(V.type);let ft;V.isData3DTexture?(H.setTexture3D(V,0),ft=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(H.setTexture2DArray(V,0),ft=F.TEXTURE_2D_ARRAY):(H.setTexture2D(V,0),ft=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const ct=F.getParameter(F.UNPACK_ROW_LENGTH),en=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Yn=F.getParameter(F.UNPACK_SKIP_PIXELS),Lt=F.getParameter(F.UNPACK_SKIP_ROWS),Ci=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve);const ht=L.isDataArrayTexture||L.isData3DTexture,Pt=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){const on=A.get(L),wt=A.get(V),Yt=A.get(on.__renderTarget),fn=A.get(wt.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Yt.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Rt=0;Rt<Le;Rt++)ht&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,A.get(L).__webglTexture,W,Ve+Rt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,A.get(V).__webglTexture,be,gt+Rt)),F.blitFramebuffer(Be,Xe,Ce,ie,et,dt,Ce,ie,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||L.isRenderTargetTexture||A.has(L)){const on=A.get(L),wt=A.get(V);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Ro),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ct);for(let Yt=0;Yt<Le;Yt++)ht?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,W,Ve+Yt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,W),Pt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,be,gt+Yt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,be),W!==0?F.blitFramebuffer(Be,Xe,Ce,ie,et,dt,Ce,ie,F.COLOR_BUFFER_BIT,F.NEAREST):Pt?F.copyTexSubImage3D(ft,be,et,dt,gt+Yt,Be,Xe,Ce,ie):F.copyTexSubImage2D(ft,be,et,dt,Be,Xe,Ce,ie);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pt?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(ft,be,et,dt,gt,Ce,ie,Le,mt,Ge,Et.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(ft,be,et,dt,gt,Ce,ie,Le,mt,Et.data):F.texSubImage3D(ft,be,et,dt,gt,Ce,ie,Le,mt,Ge,Et):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,et,dt,Ce,ie,mt,Ge,Et.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,et,dt,Et.width,Et.height,mt,Et.data):F.texSubImage2D(F.TEXTURE_2D,be,et,dt,Ce,ie,mt,Ge,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ct),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,en),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ci),be===0&&V.generateMipmaps&&F.generateMipmap(ft),xe.unbindTexture()},this.initRenderTarget=function(L){A.get(L).__webglFramebuffer===void 0&&H.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?H.setTextureCube(L,0):L.isData3DTexture?H.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?H.setTexture2DArray(L,0):H.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function DE(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new yt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Ed(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<a[u].length;++x)d.push(a[u][x][f]);const m=Ed(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Qt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const x=u.getComponent(f,m);o.setComponent(f+h,m,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function UE(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,M=o.length;y<M;y++){const _=o[y],b=i.attributes[_];l[_]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);const T=i.morphAttributes[_];T&&(c[_]||(c[_]=[]),T.forEach((E,w)=>{const S=new E.array.constructor(E.count*E.itemSize);c[_][w]=new E.constructor(S,E.itemSize,E.normalized)}))}const d=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=d*x;for(let y=0;y<r;y++){const M=n?n.getX(y):y;let _="";for(let b=0,T=o.length;b<T;b++){const E=o[b],w=i.getAttribute(E),S=w.itemSize;for(let v=0;v<S;v++)_+=`${~~(w[h[v]](M)*x+g)},`}if(_ in t)u.push(t[_]);else{for(let b=0,T=o.length;b<T;b++){const E=o[b],w=i.getAttribute(E),S=i.morphAttributes[E],v=w.itemSize,R=l[E],C=c[E];for(let I=0;I<v;I++){const k=h[I],z=f[I];if(R[z](a,w[k](M)),S)for(let D=0,B=S.length;D<B;D++)C[D][z](a,S[D][k](M))}}t[_]=a,u.push(a),a++}}const p=i.clone();for(const y in i.attributes){const M=l[y];if(p.setAttribute(y,new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),y in c)for(let _=0;_<c[y].length;_++){const b=c[y][_];p.morphAttributes[y][_]=new b.constructor(b.array.slice(0,a*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(u),p}function Td(i,e){if(e===z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xl||e===Of){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Xl)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class FE extends lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ob(t)}),this.register(function(t){return new cb(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new vb(t)}),this.register(function(t){return new ub(t)}),this.register(function(t){return new hb(t)}),this.register(function(t){return new db(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new ab(t)}),this.register(function(t){return new pb(t)}),this.register(function(t){return new lb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new mb(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new Mb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=qr.extractUrlBase(e);a=qr.resolveURL(c,this.path)}else a=qr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Sp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rp){try{a[rt.KHR_BINARY_GLTF]=new Sb(e)}catch(h){s&&s(h);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ub(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:a[h]=new rb;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[h]=new bb(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[h]=new Eb;break;case rt.KHR_MESH_QUANTIZATION:a[h]=new Tb;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function ib(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class sb{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new je(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],an);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Kx(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yx(u),c.distance=h;break;case"spot":c=new qx(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class rb{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return as}extendParams(e,t,n){const s=[];e.color=new je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}}class ab{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class ob{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(r)}}class cb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class lb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class ub{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,$t)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class hb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class db{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(o[0],o[1],o[2],an),Promise.all(r)}}class fb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class pb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,$t)),Promise.all(r)}}class mb{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class gb{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ci}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class xb{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class _b{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class vb{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class yb{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class Mb{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==En.TRIANGLES&&c.mode!==En.TRIANGLE_STRIP&&c.mode!==En.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const m of h){const x=new Ze,g=new O,p=new Bt,y=new O(1,1,1),M=new Hg(m.geometry,m.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(g,p,y));for(const _ in l)if(_==="_COLOR_0"){const b=l[_];M.instanceColor=new $l(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);St.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Rp="glTF",Rr=12,wd={JSON:1313821514,BIN:5130562};class Sb{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Rr,r=new DataView(e,Rr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===wd.JSON){const c=new Uint8Array(e,Rr+a,o);this.content=n.decode(c)}else if(l===wd.BIN){const c=Rr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class bb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Ql[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Ql[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Ws[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(d)},o,c,an,f)})})}}class Eb{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Tb{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}}class Cp extends oa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,y=1-g,M=p-f+h;for(let _=0;_!==o;_++){const b=a[x+_+o],T=a[x+_+l]*u,E=a[m+_+o],w=a[m+_]*u;r[_]=y*b+M*T+g*E+p*w}return r}}const wb=new Bt;class Ab extends Cp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return wb.fromArray(r).normalize().toArray(r),r}}const En={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ad={9728:zt,9729:Ht,9984:Lf,9985:ja,9986:Fr,9987:gi},Rd={33071:ni,33648:oo,10497:$s},Tc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rb={CUBICSPLINE:void 0,LINEAR:Jr,STEP:Kr},wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new er({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),i.DefaultMaterial}function Ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ib(i){let e;const t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ac(t.attributes):e=i.indices+":"+Ac(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ac(i.targets[n]);return e}function Ac(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function eu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Db=new Ze;class Ub{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ib,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Wx(this.options.manager):this.textureLoader=new Jx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ji(r,o,s),Zn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(qr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Tc[s.type],o=Ws[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Qt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Tc[s.type],c=Ws[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let x,g;if(d&&d!==h){const p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let M=t.cache.get(y);M||(x=new c(o,p*d,s.count*d/u),M=new Yf(x,d/u),t.cache.add(y,M)),g=new ea(M,l,f%d/u,m)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new Qt(x,l,m);if(s.sparse!==void 0){const p=Tc.SCALAR,y=Ws[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new y(a[1],M,s.sparse.count*p),T=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,w=b.length;E<w;E++){const S=b[E];if(g.setX(S,T[E*l]),l>=2&&g.setY(S,T[E*l+1]),l>=3&&g.setZ(S,T[E*l+2]),l>=4&&g.setW(S,T[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ad[f.magFilter]||Ht,u.minFilter=Ad[f.minFilter]||gi,u.wrapS=Rd[f.wrapS]||$s,u.wrapT=Rd[f.wrapT]||$s,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Ht,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){const g=new Vt(x);g.needsUpdate=!0,f(g)}),t.load(qr.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Zn(h,a),h.userData.mimeType=a.mimeType||Nb(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Zf,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Jf,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return er}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){const h=s[rt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new je(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],an),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,$t)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ei);const u=r.alphaMode||wc.OPAQUE;if(u===wc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===wc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==as&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==as&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==as){const h=r.emissiveFactor;o.emissive=new je().setRGB(h[0],h[1],h[2],an)}return r.emissiveTexture!==void 0&&a!==as&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Zn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ji(s,h,r),h})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Cd(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Ib(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Cd(new yt,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Cb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const x=u[d],g=a[d];let p;const y=c[d];if(g.mode===En.TRIANGLES||g.mode===En.TRIANGLE_STRIP||g.mode===En.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ru(x,y):new Gt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===En.TRIANGLE_STRIP?p.geometry=Td(p.geometry,Of):g.mode===En.TRIANGLE_FAN&&(p.geometry=Td(p.geometry,Xl));else if(g.mode===En.LINES)p=new Xg(x,y);else if(g.mode===En.LINE_STRIP)p=new Pu(x,y);else if(g.mode===En.LINE_LOOP)p=new qg(x,y);else if(g.mode===En.POINTS)p=new $g(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Pb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),g.extensions&&Ji(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ji(s,h[0],r),h[0];const f=new un;r.extensions&&Ji(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(lt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new To(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yo(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let M=0,_=f.length;M<_;M++){const b=f[M],T=d[M],E=m[M],w=x[M],S=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const v=n._createAnimationTracks(b,T,E,w,S);if(v)for(let R=0;R<v.length;R++)p.push(v[R])}const y=new Ox(r,void 0,p);return Zn(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Db)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new vo:c.length>1?u=new un:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Zn(u,r),r.extensions&&Ji(n,u,r),r.matrix!==void 0){const h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new un;n.name&&(r.name=s.createUniqueName(n.name)),Zn(r,n),n.extensions&&Ji(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof rn||f instanceof Vt)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];ki[r.path]===ki.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ki[r.path]){case ki.weights:c=tr;break;case ki.rotation:c=nr;break;case ki.translation:case ki.scale:c=ir;break;default:n.itemSize===1?c=tr:c=ir;break}const u=s.interpolation!==void 0?Rb[s.interpolation]:Jr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+ki[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=eu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof nr?Ab:Cp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Fb(i,e,t){const n=e.attributes,s=new Ti;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){const u=eu(Ws[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new O,l=new O;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=eu(Ws[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ai;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Cd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Ql[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return at.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Zn(i,e),Fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Lb(i,e.targets,t):i})}function OE(i,e){const t=i.shadowMap.render.bind(i.shadowMap),n=[],s=[];let r=null,a=0,o=0;const l=h=>{o=Math.imul(o^Math.round(h*1e3),16777619)};function c(h,f){if(!h.visible)return;const d=h.userData.fixedShadow??f,m=h;m.isMesh&&m.castShadow&&(d?n:s).push(m);for(const x of h.children)c(x,d)}const u=(h,f)=>{for(const d of h)d.castShadow=f};i.domElement.addEventListener("webglcontextrestored",()=>{a=0}),i.shadowMap.render=(h,f,d)=>{if(!h.includes(e)||!i.shadowMap.enabled)return t(h,f,d);n.length=s.length=0,c(f,!1);const m=e.shadow;o=1;for(const g of n){l(g.id);const p=g.matrixWorld.elements;for(const M of[0,1,2,4,5,6,8,9,10,12,13,14])l(p[M]);const y=g;y.isInstancedMesh&&(l(y.count),l(y.instanceMatrix.version))}for(const g of[...e.position.toArray(),...e.target.position.toArray(),m.camera.right,m.mapSize.x])l(g);if(!m.map||!r||r.width!==m.map.width||o!==a){u(s,!1),t(h,f,d),u(s,!0);const{width:g,height:p}=m.map;(!r||r.width!==g)&&(r?.dispose(),r=new Gn(g,p),r.depthTexture=new Js(g,p,Wn),i.initRenderTarget(r)),i.copyTextureToTexture(m.map.depthTexture,r.depthTexture),a=o}const x=i.clear;i.clear=(...g)=>{const p=i.getRenderTarget();if(p!==m.map)return x(...g);i.copyTextureToTexture(r.depthTexture,p.depthTexture),i.setRenderTarget(p)},u(n,!1);try{t(h,f,d)}finally{u(n,!0),i.clear=x}}}function Ke(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function Ob(i){const e=Math.max(0,Math.min(1,i)),t=Ke(0,.15,e)*(1-Ke(.83,1,e)),n=Ke(.06,.34,e)*(1-Ke(.72,.94,e)),s=Ke(0,.17,e)*(1-Ke(.22,.34,e)),r=Ke(.04,.2,e)*(1-Ke(.83,.95,e)),a=Ke(.19,.34,e)*(1-Ke(.73,.86,e)),o=Ke(.31,.4,e)*(1-Ke(.66,.75,e)),l=(e-.33)/.38*Math.PI*4.6,c=Math.sin(l)*o,u=Math.sin(l-Math.PI/2)*o,h=Ke(.02,.2,e)*(1-Ke(.7,.89,e)),f=Ke(.16,.36,e)*(1-Ke(.7,.87,e)),d=Ke(.7,.8,e)*(1-Ke(.88,.99,e));return{blend:n,crouch:t,dive:s,flop:a,angle:r*.55+a*(Math.PI*.88-.55)+c*.34,wiggle:c,snake:u,shoulder:h,fold:f,brace:d}}function kb(i,e){const t=Ke(0,.13,i),n=Ke(.13,.29,i),s=Ke(.29,.45,i),r=t*(1-s);return{lead:e%2!==0?0:2,forward:(.3*t-.51*n)*(1-s),lift:.17*Math.sin(Math.PI*t)+.055*Math.sin(Math.PI*s),weight:r}}function Bb(i,e){const t=e?Ke(0,.125,i)*(1-Ke(.17,.35,i)):0,n=e?Ke(.042,.105,i)*(1-Ke(.115,.165,i)):Ke(0,.055,i)*(1-Ke(.065,.135,i)),s=e?0:Ke(.055,.13,i)*(1-Ke(.15,.31,i));return{dip:t,jaw:n*.46,nod:t*.39+s*.11}}function zb(i,e,t,n=0){const s=Ke(.7,1,e)*t,r=Ke(.16,.43,e)*(1-Ke(.65,.95,e))*t,a=Ke(.58,.82,e)*t,o=(.34*t+1.12*r)*(1-Ke(.8,1,e)),l=Ke(.1,.9,n)*t;return{focus:s,curiosity:r,alert:a,attention:l,sweep:Math.sin(i*3.7+.16*Math.sin(i*1.65))*o*(1-l*.45)}}function Hb(i){const e=t=>{const n=i-t;if(n<=0||n>=.42)return 0;const s=Ke(0,.055,n)*(1-Ke(.19,.42,n));return Math.sin(n*Math.PI*(11-n*3))*s};return{head:e(0),shoulders:e(.04),tail:e(.085)}}function Vb(i,e=-1){const t=e<0?1:1-Ke(0,.25,e);return{sniff:Ke(0,.16,i)*(1-Ke(.28,.48,i))*t,squat:Ke(.32,.62,i)*t,relief:Ke(.62,.8,i)*t}}function Gb(i,e,t){const n=Math.sin(i*12.9898+e*78.233+t*37.719)*43758.5453,s=n-Math.floor(n);return s<.5?0:s<.75?-1:1}const Ld=.34,Wb=3;function Xb(i){const e=Math.floor(i/Ld);if(i<0||e>=Wb)return{stroke:-1,forward:0,lift:0,weight:0};const t=i/Ld-e,n=Ke(0,.3,t),s=Ke(.3,.62,t),r=Ke(.62,1,t);return{stroke:e,forward:(.1*n-.42*s)*(1-r),lift:.09*Math.sin(Math.PI*n)+.12*Math.sin(Math.PI*r),weight:n*(1-r)}}function Rc(i,e,t){const n=Math.atan2(Math.sin(e-i),Math.cos(e-i));return i+n*t}function Cc(i,e,t,n){const s=e%2===1,r=e>=2,a=s?.22+.28*t:0,o=(r?.5:0)+a,l=(r?.16:0)+(s?.57:0);return(i+o+(l-o)*n)%1}const Lp="vec3(.085,.045,.018)";function Pp(i,e,t,n,s={}){const r=i.onBeforeCompile.bind(i),a=i.customProgramCacheKey.bind(i)();i.customProgramCacheKey=()=>`${a}|${e}`,i.onBeforeCompile=(o,l)=>{r(o,l),o.uniforms.stainAmount=t,Object.assign(o.uniforms,s),o.vertexShader=`varying vec3 stainRest;
${o.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
stainRest = position;`),o.fragmentShader=`uniform float stainAmount;
${Object.keys(s).map(c=>`uniform float ${c};
`).join("")}varying vec3 stainRest;
${qb}
${o.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},i.needsUpdate=!0}const qb=`
  float stainHash(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
  float stainNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(mix(stainHash(i),stainHash(i+vec3(1,0,0)),f.x), mix(stainHash(i+vec3(0,1,0)),stainHash(i+vec3(1,1,0)),f.x), f.y),
      mix(mix(stainHash(i+vec3(0,0,1)),stainHash(i+vec3(1,0,1)),f.x), mix(stainHash(i+vec3(0,1,1)),stainHash(i+vec3(1,1,1)),f.x), f.y), f.z);
  }
  // A paw print on a flat front: one pad under four toes. 1 inside, 0 outside.
  float stainPaw(vec2 p, vec2 at, float turn) {
    vec2 q = mat2(cos(turn),-sin(turn),sin(turn),cos(turn)) * (p-at);
    float d = length(q*vec2(1.0,1.25)) - .046;
    d = min(d, length(q-vec2(-.052,.042)) - .020);
    d = min(d, length(q-vec2(-.019,.070)) - .021);
    d = min(d, length(q-vec2(.019,.070)) - .021);
    d = min(d, length(q-vec2(.052,.042)) - .020);
    return 1.0 - smoothstep(-.004,.004,d);
  }
`;function $b(i,e,t){Pp(i,"mud",e,`{
    float patches = stainNoise(stainRest*9.0)*.5 + stainNoise(stainRest*26.0)*.32 + stainNoise(stainRest*70.0)*.18;
    float low = 1.0 - smoothstep(.15,.6,stainRest.y);
    float face = smoothstep(.5,.75,stainRest.z) * smoothstep(1.15,1.3,stainRest.y);
    float mud = smoothstep(.45-low*.14, .68-low*.1, patches) * (1.0-face*.75);
    diffuseColor.rgb = mix(diffuseColor.rgb, ${Lp}, mud*stainAmount*.8*(1.0-smoothstep(stainTop-.15,stainTop,stainRest.y)));
  }`,{stainTop:t})}function Yb(i,e){Pp(i,"paws",e,`{
    vec2 p = stainRest.xy;
    float prints = max(max(stainPaw(p,vec2(-.135,1.34),.35), stainPaw(p,vec2(.14,1.40),-.3)), stainPaw(p,vec2(.10,1.17),.15));
    prints *= .8 + .2*stainNoise(stainRest*60.0);
    diffuseColor.rgb = mix(diffuseColor.rgb, ${Lp}, prints*stainAmount*.92);
  }`)}const Pd=/-([\w-]{8})\.js$/.exec(document.querySelector("script[type=module][src]")?.src??"")?.[1],Ip=i=>`/maya-simulator-play/assets/${i}.glb${Pd?`?v=${Pd}`:""}`,us=1.72,Np=1.056,Br=.092,sa=.49,zs=.32,zr=.285,Id=(i,e)=>[[`Eye${i}`,"Head",e*.0668,.1262,.0974],[`Lid${i}`,"Head",e*.0668,.1262,.0974],[`Brow${i}`,"Head",e*.064,.162,.137],[`Clavicle${i}`,"Chest",e*.052,.204,-.01],[`Shoulder${i}`,`Clavicle${i}`,e*.16,.005,0],[`Elbow${i}`,`Shoulder${i}`,0,-zs,0],[`Wrist${i}`,`Elbow${i}`,0,-zr,0],[`Fingers${i}`,`Wrist${i}`,0,-.085,0],[`Tips${i}`,`Fingers${i}`,0,-.036,0],[`Hip${i}`,null,e*Br,Np,0],[`Knee${i}`,`Hip${i}`,0,-sa,0],[`Ankle${i}`,`Knee${i}`,0,-sa,0],[`Toe${i}`,`Ankle${i}`,0,-.055,.1]],jb=[["Pelvis",null,0,Np,0],["Spine","Pelvis",0,.13,0],["Chest","Spine",0,.19,0],["Neck","Chest",0,.34,-.012],["Head","Neck",0,.084,.012],["Mouth","Head",0,-.005,.088],...Id("L",-1),...Id("R",1)];function kE(i){const e=new un;e.scale.setScalar(us);const t=new Map;for(const[c,u,h,f,d]of jb){const m=new vo;m.name=c,m.position.set(h,f,d),(u?t.get(u):e).add(m),t.set(c,m)}const n=c=>t.get(c);let s=!1;const r={value:0},a=[];i.load(Ip("owner"),({scene:c})=>{const u=[];c.traverse(h=>{h instanceof Ru&&u.push(h)});for(const h of u){const f=h.skeleton.bones.map(({name:d})=>{const m=t.get(d);if(!m)throw new Error(`The owner model has an unknown bone ${d}`);return m});h.position.set(0,0,0),h.quaternion.identity(),h.scale.setScalar(1),e.add(h),h.bind(new yo(f,h.skeleton.boneInverses),new Ze),h.castShadow=!0,h.material instanceof rn&&/^Owner (cloth|wool)$/.test(h.material.name)&&Yb(h.material,r),h.morphTargetDictionary&&a.push(h),h.frustumCulled=!1}s=!0},void 0,c=>{console.error("Could not load the owner model",c)});const o=[["L",-1],["R",1]].map(([c,u])=>({sign:u,clavicle:n(`Clavicle${c}`),shoulder:n(`Shoulder${c}`),elbow:n(`Elbow${c}`),wrist:n(`Wrist${c}`),fingers:n(`Fingers${c}`),tips:n(`Tips${c}`)})),l=[["L",-1],["R",1]].map(([c,u])=>({sign:u,hip:n(`Hip${c}`),knee:n(`Knee${c}`),ankle:n(`Ankle${c}`),toe:n(`Toe${c}`)}));return{get loaded(){return s},pawPrints(c){r.value=c},face(c,u){for(const h of a){const f=h.morphTargetDictionary[c];f!==void 0&&(h.morphTargetInfluences[f]=u)}},root:e,arms:o,legs:l,pelvis:n("Pelvis"),spine:n("Spine"),chest:n("Chest"),neck:n("Neck"),head:n("Head"),mouth:n("Mouth"),eyes:[n("EyeL"),n("EyeR")],lids:[n("LidL"),n("LidR")],brows:[n("BrowL"),n("BrowR")]}}const Lc=new O,Zi=new O,Fs=new O,Nd=new O,Pc=new O,Ic=new O,Dd=new O,Kb=new Ze;function BE(i,e,t){Lc.copy(e).sub(i.shoulder.position);const n=lt.clamp(Lc.length(),.1,zs+zr-.002);Zi.copy(Lc).normalize(),Fs.copy(t).addScaledVector(Zi,-t.dot(Zi)),Fs.lengthSq()<1e-5&&Fs.set(0,0,-1).addScaledVector(Zi,Zi.z),Fs.normalize();const s=(zs**2-zr**2+n**2)/(2*n);Nd.copy(Zi).multiplyScalar(s).addScaledVector(Fs,Math.sqrt(Math.max(0,zs**2-s**2))),Ic.copy(Nd).normalize().negate(),Pc.crossVectors(Zi,Fs).normalize(),Dd.crossVectors(Pc,Ic),i.shoulder.quaternion.setFromRotationMatrix(Kb.makeBasis(Pc,Ic,Dd));const r=(zs**2+zr**2-n**2)/(2*zs*zr);i.elbow.rotation.set(-(Math.PI-Math.acos(lt.clamp(r,-1,1))),0,0)}const Cr=lt.clamp,Lr=lt.lerp,Pr=lt.smoothstep,Ud=new O(0,-1,0),Wa=.076*us,Nc=.1*us,Dc=.095*us,Jb=.084*us,Zb=.14*us,Qb=.28*us,e1=2*sa-.004;function zE(i,e){const t=()=>new O,n=e.map(g=>({leg:g,ground:t(),from:t(),landing:t(),home:t(),yaw:0,fromYaw:0,pitch:0,fromPitch:0,lift:0,swing:-1,duration:.3})),s=t(),r=t(),a=t(),o=t(),l=t(),c=new Bt,u=new In(0,0,0,"YXZ");let h=0;function f(g,p){return Math.max(.85,Lr(1.15+.42*g,1.55+.42*g,p))}const d=g=>g.swing>=0?1-Pr(g.swing,0,.35):1;function m(g,p){const y=g.pitch,M=Math.max(0,-y),_=Math.max(0,y),b=_?Nc-Nc*Math.cos(_)+Wa*Math.sin(_):-Dc+Dc*Math.cos(M)-Wa*Math.sin(M),T=_?Wa*Math.cos(_)+Nc*Math.sin(_):Wa*Math.cos(M)+Dc*Math.sin(M),E=Math.max(g.lift,Jb*Math.sin(Math.min(_*(1-d(g)),Math.PI/2)));return p.set(g.ground.x+Math.sin(g.yaw)*b,g.ground.y+E+T,g.ground.z+Math.cos(g.yaw)*b)}function x(g,p,y){if(p.swing>=0)return;const M=g.ground.x-p.ground.x,_=g.ground.z-p.ground.z,b=M*Math.sin(y)+_*Math.cos(y),T=(M*Math.cos(y)-_*Math.sin(y))*g.leg.sign,E=Zb*Math.sqrt(Math.max(0,1-(b/(Qb*1.2))**2)),w=Math.max(0,E-T)*g.leg.sign;g.ground.x+=Math.cos(y)*w,g.ground.z-=Math.sin(y)*w}return{get phase(){return h},feet:n,step({dt:g,velocity:p,speed:y,run:M,spread:_,stagger:b,reset:T,under:E}){const w=i.rotation.y,S=y>.3,v=f(y,M),R=Lr(.62,.54,M);T&&(h=0),S&&(h=(h+y*g/v)%1),l.copy(p);const C=l.lengthSq()>1e-4?Math.atan2(l.x,l.z):w;let I,k=0;for(const[z,D]of n.entries()){const{sign:B}=D.leg,$=B*(Br*(S?.74:1.05)+_*.5);i.localToWorld(D.home.set($,0,S?0:-B*b*.5)).setY(0);const ue=w+B*(S?.07:.17+_*.8);if(T||E){D.ground.copy(D.home),D.yaw=ue,D.pitch=D.lift=0,D.swing=-1;continue}if(D.swing>=0){const Fe=(1-D.swing)*D.duration;S&&(D.duration=Lr(D.duration,Cr((1-R)*v/y,.22,.46),1-Math.exp(-10*g)));const $e=S?Math.min(.8,Fe*y+.5*R*v):0;D.landing.copy(D.home),S&&(D.landing.x+=l.x/y*$e,D.landing.z+=l.z/y*$e),D.swing=Math.min(1,D.swing+g/D.duration);const Re=D.swing,ne=Pr(Re,.02,.97);D.ground.lerpVectors(D.from,D.landing,ne).setY(0),x(D,n[1-z],w),D.lift=Math.sin(Math.PI*Re)**1.2*(S?.11+.13*M:.075),D.yaw=Rc(D.fromYaw,ue,Pr(Re,.1,.9)),D.pitch=S?Lr(D.fromPitch+.55*Math.sin(Math.PI*Math.min(1,Re*1.6))*(1-Re),-.3,Pr(Re,.45,1)):D.fromPitch*(1-Re)+.28*Math.sin(Math.PI*Re)*(1-Re),Re>=1&&(D.swing=-1,D.lift=0);continue}const re=D.home.x-D.ground.x,he=D.home.z-D.ground.z,Ue=re*Math.sin(D.yaw)+he*Math.cos(D.yaw),ye=S?Pr(Ue,.1,.85)*.85:0;D.pitch+=(ye-D.pitch)*(1-Math.exp(-(D.pitch<0?24:16)*g));const G=n[1-z],q=Math.hypot(re,he);if(G.swing>=0&&(!S||G.swing<.82))continue;const U=Math.abs(Rc(D.yaw,ue,1)-D.yaw),X=(h+z*.5)%1,te=S?(re*l.x+he*l.z)/y:0,_e=(S?X>=R&&te>.06||te>.5*R*v+.16||q>.95:q>.13||U>.42)?1+q+U*.4+te*.5:0;_e>k&&(k=_e,I=D)}if(I&&(I.swing=0,I.from.copy(I.ground),I.fromYaw=I.yaw,I.fromPitch=I.pitch,I.duration=S?Cr((1-R)*v/y,.22,.46):.3,S)){const z=(h+n.indexOf(I)*.5)%1,D=z-R;h=(h-Cr(D>.5?D-1:D<-.5?D+1:D,-.12,.12)*.5+1)%1}return C},ceiling(g){let p=1/0;for(const y of n){if(y.swing>=0)continue;i.worldToLocal(m(y,s)),r.set(y.leg.sign*Br,0,0).applyQuaternion(g.quaternion);const M=s.x-g.position.x-r.x,_=s.z-g.position.z-r.z;p=Math.min(p,s.y-r.y+Math.sqrt(Math.max(.05,e1**2-M*M-_*_)))}return p},pose(g,p,y=0){const M=i.rotation.y;for(const _ of n){const{hip:b,knee:T,ankle:E,toe:w,sign:S}=_.leg;b.position.set(S*Br,0,0).applyQuaternion(g.quaternion).add(g.position),i.worldToLocal(m(_,s)),y>0&&s.lerp(r.set(S*(Br+.05),g.position.y-.07+S*.05,g.position.z-.93),y),s.sub(b.position);const v=Cr(s.length(),.12,2*sa-.001);r.copy(s).normalize();const R=Cr(Rc(0,_.yaw-M,1),-.9,.9)*.7+S*p*.9;a.set(Math.sin(R),-2*y,Math.cos(R)*(1-y)),a.addScaledVector(r,-a.dot(r)).normalize();const C=v*.5;o.copy(r).multiplyScalar(C).addScaledVector(a,Math.sqrt(Math.max(0,sa**2-C**2))),b.quaternion.setFromUnitVectors(Ud,a.copy(o).normalize()),r.multiplyScalar(v).sub(o).applyQuaternion(c.copy(b.quaternion).invert()).normalize(),T.quaternion.setFromUnitVectors(Ud,r),u.set(Lr(_.pitch,2.3,y),_.yaw-M,0),E.quaternion.copy(b.quaternion).multiply(T.quaternion).invert().multiply(c.setFromEuler(u)),w.rotation.x=-Math.max(0,_.pitch)*d(_)}}}}const Ir=new O;function bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();const c=.5*a/(a+o),u=1-Ir.angleTo(i)/l;return Math.sign(Ir[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Dp extends ar{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new O,c=new O,u=new O(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new O,g=.5/a;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=bn(x,c,"z","y",r,n),d[y+1]=1-bn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-bn(x,c,"z","y",r,n),d[y+1]=1-bn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-bn(x,c,"x","z",r,e),d[y+1]=bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-bn(x,c,"x","z",r,e),d[y+1]=1-bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-bn(x,c,"x","y",r,e),d[y+1]=1-bn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=bn(x,c,"x","y",r,e),d[y+1]=1-bn(x,c,"y","x",r,t);break}}static fromJSON(e){return new Dp(e.width,e.height,e.depth,e.segments,e.radius)}}const zn=(i,e,t)=>i+(e-i)*t,tu=(i,e,t)=>Math.max(e,Math.min(t,i)),Os=(i,e,t)=>{const n=tu((t-i)/(e-i),0,1);return n*n*(3-2*n)},Qi=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),Fd=9,Od=.55,t1=.36,n1=.14,kd=.9;function i1(i,e){const t=i.map(M=>({x:M.x,y:0,z:M.z,yaw:0,home:{...M},homeYaw:0,swing:-1,settling:!1})),n=i.map(()=>({from:{x:0,z:0},fromYaw:0,to:{x:0,z:0},toYaw:0,progress:0,duration:0,height:0,used:!0})),s={chest:0,hips:0,phase:.21,pivot:0};let r=0,a=0,o=0,l=0,c=0,u=0,h=0,f=Fd,d=!0,m=1;function x(M,_,b){M.chest+=Qi(M.chest,_)*(1-Math.exp(-17*b)),M.hips+=Qi(M.hips,M.chest)*(1-Math.exp(-f*b));const T=Qi(M.hips,M.chest);Math.abs(T)>Od&&(M.hips+=T-Math.sign(T)*Od)}function g(M){const _={chest:s.chest,hips:s.hips},b=Math.ceil(M/.02),T=M/Math.max(1,b);for(let E=1;E<=b;E++)x(_,u+tu(h*T*E,-.8,.8),T);return _}function p(M,_){const{chest:b,hips:T}=_>0?g(_):s,E=i[M],w=M%2===0,S=a+l*_,v=o+c*_;if(w){const k=Math.sin(b),z=Math.cos(b);return{x:S+E.x*z+E.z*k,z:v+E.z*z-E.x*k,yaw:b}}const R=Math.sin(T),C=Math.cos(T),I=E.z-e;return{x:S+e*Math.sin(b)+E.x*C+I*R,z:v+e*Math.cos(b)+I*C-E.x*R,yaw:T}}function y(M){const{dt:_,heading:b,run:T}=M;if(M.reset){({x:a,z:o}=M),l=c=h=s.pivot=0,u=b,d=!0,s.chest=s.hips=b,s.phase=.21,t.forEach((G,q)=>{const U=p(q,0);Object.assign(G,{x:U.x,y:0,z:U.z,yaw:U.yaw,homeYaw:U.yaw,swing:-1,settling:!1}),G.home.x=U.x,G.home.z=U.z,n[q].duration=0,n[q].used=!0});return}if(_<=0)return;const E=1-Math.exp(-38*_);l+=((M.x-a)/_-l)*E,c+=((M.z-o)/_-c)*E,{x:a,z:o}=M,h=Qi(u,b)/_,u=b,f=Fd*M.hindTurnSpeed,x(s,b,_);let w=0;const S=i.map((G,q)=>{const U=t[q],X=p(q,0),te=p(q,.02),ge=(te.x-X.x)/.02,_e=(te.z-X.z)/.02,Fe=ge*ge+_e*_e;return w+=Fe,U.home.x=X.x,U.home.z=X.z,U.homeYaw=X.yaw,((X.x-U.x)*ge+(X.z-U.z)*_e)/Math.max(.01,Math.sqrt(Fe))}),v=Math.sqrt(w/i.length),R=Math.hypot(l,c),C=Os(.55,.9,Math.sqrt(Math.max(0,1-(R/Math.max(v,.001))**2)))*Os(.3,1,v);s.pivot=C;const I=Math.max(Os(1.7,3.4,R),C);m=d?1:m+(I-m)*(1-Math.exp(-(I>m?14:4)*_));const k=T*(1-C),z=zn((zn(.68,1.03,m)+.55*k)*M.strideScale,.62,C),D=zn(zn(.66,.55,m)-.1*k,.52,C),B=v>.42,$=Math.max(z/Math.max(v,.42),zn(.1,.088,C)/(1-D)),ue=B?$*D:0;if(B&&d){const G=h<0?0:2;s.phase=(D-Cc(0,G,m,k)+1)%1,n.forEach((q,U)=>{q.used=U!==G&&U!==3-G})}else B&&(s.phase=(s.phase+_/$)%1);d=!B;const re=G=>n[G].duration>0,he=()=>n.reduce((G,q)=>G+ +(q.duration>0),0);function Ue(G,q,U,X){const te=t[G],ge=n[G];Object.assign(ge,{from:{x:te.x,z:te.z},fromYaw:te.yaw,progress:0,duration:q,height:U,used:!0}),te.settling=X}const ye=Math.min($*(1-D),.26);if(B){const G=q=>!n[q].used&&!re(q)&&Cc(s.phase,q,m,k)>=D;C>.3&&[0,1,2,3].some(q=>G(q)&&!re((q+2)%4)&&S[(q+2)%4]>S[q]+.12)&&(s.phase=(s.phase+.5)%1,n.forEach(q=>{q.used=!1})),t.forEach((q,U)=>{const X=U%2===0,te=(U+2)%4;if(Cc(s.phase,U,m,k)<D&&(n[U].used=!1),re(U))return;const ge=Math.hypot(q.x-q.home.x,q.z-q.home.z)>t1+.1*k;if(!(k>.5||he()<2&&!re(te))||!(ge||G(U))||S[te]>S[U]+.2&&!re(te))return;const Fe=zn(zn(X?.115:.094,X?.19:.155,k),X?.1:.1*M.hindStepHeight,C);Ue(U,ye,Fe,!1)})}else{const G=t.map((q,U)=>{const X=p(U,.12);return Math.hypot(q.x-X.x,q.z-X.z)+.12*Math.abs(Qi(q.yaw,X.yaw))});[0,1,2,3].sort((q,U)=>G[U]-G[q]).forEach(q=>{G[q]<.055||he()>1||re(q)||re((q+2)%4)||Ue(q,zn(.16,.11,Os(.1,.3,G[q])),zn(.045,.085,Os(.08,.3,G[q])),!0)})}t.forEach((G,q)=>{const U=n[q];if(U.duration<=0){G.swing=-1,G.y=0;return}const X=U.progress===0;B&&(U.duration=Math.min(U.duration,ye));const te=U.progress=Math.min(1,U.progress+_/U.duration);if(te<.86||X){const Fe=p(q,(1-te)*U.duration+.5*ue),$e=(q+2)%4,Re=q<2?-1:1;if(!re($e)){const le={x:Math.cos(Fe.yaw),z:-Math.sin(Fe.yaw)},ae=Re*((Fe.x-t[$e].x)*le.x+(Fe.z-t[$e].z)*le.z),Me=Re*tu(n1-ae,0,.16);Fe.x+=le.x*Me,Fe.z+=le.z*Me}const ne=X?1:1-Math.exp(-24*_);U.to.x+=(Fe.x-U.to.x)*ne,U.to.z+=(Fe.z-U.to.z)*ne,U.toYaw=X?Fe.yaw:U.toYaw+Qi(U.toYaw,Fe.yaw)*ne}!G.settling&&te>=kd&&(X||G.swing<kd)&&r++;const ge=Os(0,1,te),_e=Math.sin(te*Math.PI);G.x=zn(U.from.x,U.to.x,ge),G.z=zn(U.from.z,U.to.z,ge),G.yaw=U.fromYaw+Qi(U.fromYaw,U.toYaw)*ge,G.y=_e*_e*U.height*(q%2?1.32-.64*te:.86+.28*te),G.swing=te,te===1&&(G.y=0,G.swing=-1,U.duration=0)})}return{feet:t,body:s,update:y,footfalls:()=>r}}function s1(i){return i<=.05?{label:"Едва уловимо",level:0}:i<.2?{label:"Очень слабо",level:1}:i<.35?{label:"Слабый запах",level:2}:i<.5?{label:"Запах заметен",level:3}:i<.75?{label:"Запах сильнее",level:4}:i<.9?{label:"Сильный запах",level:5}:{label:"Совсем близко!",level:6}}const Up=(i,e,t)=>{const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},es=(i,e,t)=>i+(e-i)*t,Uc={far:3.7,almost:1.85,source:1.05,found:.34},Fp=i=>Up(.84,1,i);function HE(i,e,t,n){const s=Up(0,1,n),r=Math.max(0,Math.min(1,(t-.2)/.8))**1.3,a=Fp(t),o=es(es(Math.min(Uc.far,i.radius),Uc.almost,r),Uc.source,a),l=Math.hypot(e.x-i.x,e.z-i.z),c=Math.max(0,i.radius-o),u=l>c?s*c/l:s;return{x:es(i.x,e.x,u),z:es(i.z,e.z,u),radius:es(i.radius,o,s),heat:s*es(es(.18,.72,r),1,a),near:s*r}}const to={sit:{seconds:9,rest:3},bow:{seconds:2.3,rest:4},yawn:{seconds:1.7,rest:4},shake:{seconds:1,rest:5},point:{seconds:2.6,rest:3},look:{seconds:3.2,rest:2}},r1=Object.keys(to),Fc=3.6,a1=5;function o1(i=7){let e=i>>>0;const t=()=>{e=e+1831565813>>>0;let d=e;return d=Math.imul(d^d>>>15,d|1),d^=d+Math.imul(d^d>>>7,d|61),((d^d>>>14)>>>0)/4294967296},n={sit:0,bow:0,yawn:0,point:0,look:0,shakes:0,petted:0,guilt:0,listen:0,tilt:0,effort:0,pant:0};let s=null,r=0,a=Fc,o=[],l=!1,c=!1,u=1,h=1/0;const f=(d,m,x,g,p)=>d+(m-d)*(1-Math.exp(-(m>d?x:g)*p));return{mood:n,get habit(){return s},reset(){s=null,r=0,a=Fc,o=[],l=!1,h=1/0;for(const d of Object.keys(n))n[d]=0},update(d){const{dt:m}=d;if(!(d.free&&d.moving<.05&&!d.petted&&!d.scolded&&!d.staged))s=null,r=0,a=Fc;else if(s)r+=m,r>=to[s].seconds&&(a=to[s].rest*(.7+t()*.8),s=null);else if(a-=m,a<=0){const b=r1.filter(T=>!o.includes(T));s=b[Math.floor(t()*b.length)],o=[...o,s].slice(-3),r=0,s==="shake"&&n.shakes++}const g=9+14*d.moving;n.sit=f(n.sit,s==="sit"?1:0,5,g,m);const p=b=>s===b?Math.sin(Math.PI*Math.min(1,r/to[b].seconds))**.6:0;n.bow=f(n.bow,p("bow"),9,g,m),n.yawn=f(n.yawn,d.mouthBusy?0:p("yawn"),9,g,m),n.point=f(n.point,p("point"),10,g,m),n.look=f(n.look,s==="look"||s==="sit"?1:0,6,g,m),n.petted=f(n.petted,d.petted?1:0,6,5,m),n.guilt=f(n.guilt,d.scolded&&!d.petted?1-.55*d.moving:0,8,2.2,m),d.spoken&&!l&&(h=0,u=t()<.5?-1:1),l=d.spoken,h+=m,n.listen=f(n.listen,d.spoken&&!d.sniffing?1:0,8,3,m);const y=h>.12&&h<1.5&&!d.sniffing&&!d.petted;n.tilt=f(n.tilt*u,y?1-d.running:0,9,6,m)*u;const M=d.running*d.moving>.5;n.effort=Math.max(0,Math.min(1,n.effort+m*(M?1/a1:c?-.1:-.3))),c=c?n.effort>.45:n.effort>=1;const _=d.mouthBusy||d.sniffing||d.staged||n.yawn>.1?0:1;return n.pant=f(n.pant,c?_:0,5,_?3:16,m),n}}}const Oc=["sit","cover","empty","flower","scratch","sleep"];function Bd(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d");e.font="700 54px sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=9,e.lineJoin="round",e.strokeStyle="#33402a",e.fillStyle="#fff8e8",e.strokeText("z",32,30),e.fillText("z",32,30);const t=new Yg(i);return t.colorSpace=$t,new Og(new jf({map:t,transparent:!0,depthTest:!1}))}function c1(){const i=new un,e=o=>new er({color:o,roughness:.8,flatShading:!0}),t=new Gt(new Mo(.018,.024,.34,6),e("#4f7d32"));t.position.y=.17;const n=new un;n.position.y=.36,n.rotation.x=-.5;const s=new Qs(1,8,6),r=e("#ef5d86");for(let o=0;o<6;o++){const l=new Gt(s,r),c=o/6*Math.PI*2;l.scale.set(.085,.022,.048),l.position.set(Math.cos(c)*.09,0,Math.sin(c)*.09),l.rotation.y=-c,n.add(l)}const a=new Gt(new Qs(.052,10,8),e("#ffd34d"));return a.scale.y=.7,n.add(a),i.add(t,n),i.traverse(o=>{o.castShadow=!0}),i.visible=!1,i}function l1(i){const e=c1();i.add(e);const t=[Bd(),Bd()];t.forEach(m=>{m.visible=!1,i.add(m)});const n=Object.fromEntries(Oc.map(m=>[m,0])),s=new Bt,r=new O,a=new O,o=new pe;let l=0,c=0,u=1,h=1,f=0,d=null;return{weight:0,sit:0,relieved:!1,update(m,x,g){const p=m.mischief?.innocence??null;if(m.mischief!==d){d=m.mischief,f=p?.reliefs??0;for(const T of Oc)n[T]=0}const y=p?.act?p.act:null;this.relieved=!!p&&p.reliefs!==f,p&&(f=p.reliefs);const M=m.speed>.01?12:6;let _=0;for(const T of Oc)n[T]+=((T===y?1:0)-n[T])*(1-Math.exp(-M*x)),_+=n[T];if(this.weight=Math.min(1,_),this.sit=Math.min(1,n.sit+n.cover+n.empty+n.scratch),y){l=p.age;const T=m.owner.position;l<.05&&(u=Math.sin(Math.atan2(T.x-i.position.x,T.z-i.position.z)-i.rotation.y)<0?-1:1)}c=g,n.scratch<.05&&(h=Math.sin(i.rotation.y)<0?-1:1);const b=y==="cover"?Jp(m):null;if(b){const T=b.x-m.position.x,E=b.z-m.position.z,w=Math.sin(i.rotation.y),S=Math.cos(i.rotation.y);o.set(T*S-E*w,T*w+E*S)}},pose({pivot:m,scale:x,neck:g,head:p,tail:y,ears:M,lids:_,closed:b,across:T}){const{sit:E,cover:w,empty:S,scratch:v,sleep:R,flower:C}=n,I=this.weight;e.visible=C>.02,e.scale.setScalar(C*1.7),e.position.set(0,0,1.22);const k=Math.sin(i.rotation.y),z=Math.cos(i.rotation.y);if(t.forEach((q,U)=>{const X=(c*.5+U/2)%1;q.visible=R>.6;const te=.15+.8*X;q.position.set(te*z+.5*k,1.05+.9*X,te*k+.5*z),q.scale.setScalar(.22+.2*X),q.material.opacity=R*Math.min(1,4*X,3*(1-X))}),I<.001)return;const D=(l+.45)%1.25,B=lt.smoothstep(D,0,.07)*(1-lt.smoothstep(D,.22,.3))*lt.smoothstep(l,.5,.7);g.rotation.x-=.22*E,p.rotation.x-=.24*E,p.rotation.y+=E*.28*Math.sin(c*1.2),p.rotation.z+=E*.16*Math.sin(c*.9+1),y[0].rotation.y+=E*.34*Math.sin(c*3.2),y[2].rotation.y+=E*.22*Math.sin(c*3.2-.8);const $=(w*.8+S)*(1-B*1.9);g.rotation.z-=u*.52*$,p.rotation.z-=u*.72*$,g.rotation.x-=.12*w+.16*S,p.rotation.x-=.3*w+.36*S,p.rotation.y+=u*.18*w*(1-B);const ue=Math.sin(c*13)*Math.max(0,Math.sin(c*2.3));g.rotation.x+=C*(.62+.025*ue),p.rotation.x+=C*(.1+.06*ue),p.rotation.y+=C*Math.sin(c*2.1)*.28,p.rotation.z+=C*B*u*.7,m.rotation.x+=C*.07,m.rotation.z+=h*v*.22,g.rotation.z+=h*v*.5,g.rotation.y+=h*v*.34,g.rotation.x+=v*.16,p.rotation.y+=h*v*(.75+.13*Math.sin(c*24)),p.rotation.z+=h*v*.55,m.position.y-=R*(.58+.022*Math.sin(c*2.2)),m.rotation.z+=R*u*.2,g.rotation.x+=R*.85,p.rotation.x-=R*.4,p.rotation.y+=R*u*.22,M.forEach((q,U)=>{q.rotation.y+=(U?1:-1)*(.35*R+.2*v)});const re=Math.min(1,.6/Math.max(.001,Math.hypot(o.x/x,o.y/x+.45)));m.position.x+=w*o.x/x*re,m.position.z+=w*(o.y/x+.45)*re;const he=1-.9*Math.min(1,w+S+R);y.forEach(q=>{q.rotation.y*=he});const Ue=lt.smoothstep(Math.sin(c*3.4),-.2,.5),ye=Math.min(1,w+S+R)*Ue*Math.sin(c*21);y[2].rotation.y+=ye*.3,y[3].rotation.y+=ye*.62,y[0].rotation.x-=C*.42,y[0].rotation.y+=C*Math.sin(c*7)*.34;const G=lt.smoothstep(Math.sin(c*2.6),.35,.75);_.forEach(({bone:q,open:U},X)=>{const te=R*(X===(u>0?1:0)?1-G:1),ge=Math.max(b,.5*C*(1-B),.85*v,te);q.quaternion.copy(U).multiply(s.setFromAxisAngle(T,-1.46*ge))})},leg(m,x,g,p){if(this.weight<.001)return;const{cover:y,scratch:M,sleep:_}=n,b=x%2===0,T=Math.sin(g),E=Math.cos(g),w=(v,R)=>{m.foot.x+=T*v+E*R,m.foot.z+=E*v-T*R};w(_*(b?.3:.17),_*m.side*(b?.01:.07)),m.lean=lt.lerp(m.lean,b?1.3:-1.25,_),m.foot.y+=_*.014,b||(m.splay=Math.max(m.splay,1.6*_));const S=Math.min(1,.6/Math.max(.001,Math.hypot(o.x/p,o.y/p+.45)));if(r.set(o.x,0,o.y+.45*p).multiplyScalar(y*S),w(r.z,r.x),M>.001&&!b&&m.side===h){const v=Math.sin(c*24);i.localToWorld(a.set(h*.6,1.22+.1*v,.02+.22*v)),m.foot.lerp(a,M),m.lean=lt.lerp(m.lean,.5,M),m.curl=M*(1.1+.5*Math.sin(c*24)),m.splay=Math.max(m.splay,2.5*M)}}}}const Zt=()=>({value:0,velocity:0});function ks(i,e,t,n,s,r){const a=Math.max(1,Math.ceil(r/.009)),o=Math.min(r,.1)/a,l=Math.PI*2*n;for(let c=0;c<a;c++)i.velocity=(i.velocity+o*(l*l*(e-i.value)+t))/(1+2*s*l*o),i.value+=i.velocity*o;return i.value}function kc(){const i=new O,e=new O,t=new O,n=new O,s=new O,r=new Bt;let a=!1;return{felt:s,reset(){a=!1,s.set(0,0,0),e.set(0,0,0)},update(o,l,c,u,h){return o.localToWorld(t.set(l,c,u)),h<=0?s:(n.copy(t).sub(i).divideScalar(h),!a||n.lengthSq()>900?(a=!0,i.copy(t),e.set(0,0,0),s.set(0,0,0),s):(i.copy(t),t.copy(n).sub(e).divideScalar(h).clampLength(0,60),e.copy(n),t.applyQuaternion(o.getWorldQuaternion(r).invert()),s.lerp(t,1-Math.exp(-28*h)),s))}}}const Tn={release:"Гуляй!",calling:"Майя, что у тебя?",dig:"Майя, что там?",roll:"Майя, фу! Вставай.",late:"Всё, съела.",bump:"Майя, аккуратнее!"},Bs={calling:[Tn.calling,"Майя, фу! Брось!","Майя, выплюнь!","Что ты там подобрала?","Майя, дай сюда!","Стой! Покажи, что во рту.","Нельзя! Майя, брось!","Что ты там жуёшь?"],dig:[Tn.dig,"Что нашла?","Майя, хватит копать.","Маюша, ты вся в земле.","Ну всё, лапы мыть."],roll:[Tn.roll,"Майя, ну зачем?","Так, дома мыться.","В чём ты там валяешься?","Майя, нельзя!"],late:[Tn.late,"Майя! Ну что ты съела?","Не успел.","Ну вот, проглотила.","Опять что-то съела."],"pet-left":["Ну беги.","Всё? Ну гуляй.","Ладно, иди.","Беги, беги."],pet:["Хорошая девочка.","Маюша моя.","Иди ко мне, Маюша.","Умница, Майя.","Кто у меня хорошая девочка?","Соскучилась?","Ну что ты, Маюша?"],tangle:["Майя, стой, запутались.","Подожди, поводок.","Майя, обойди.","Стой, дай распутаю.","Майя, ко мне. Сюда."],pull:["Майя, не тяни!","Майя, рядом!","Тихо, тихо. Не тяни."],escaped:["Майя, стой!","Майя! Ко мне!","Куда? Майя!"],soon:["Майя, скоро домой!","Ещё немного, и домой."],come:["Майя, ко мне!","Майя, не убегай далеко!"],caught:["Майя, фу!","Майя, нельзя!","Это что такое?","Майя! Я всё вижу.","Эй! А ну перестань.","Майя, ты что делаешь?","Так. Прекрати."],cleanup:["Сейчас, пакетик достану.","Подожди, Майя, уберу."],splat:["Ну Майя!","Ой, всё в грязи!","Майя! Моя куртка!"],stop:["Майя, стой!","Стой! А ну иди сюда!","Майя! Стоять!"],got:["Поймал!","Всё, поймал.","Попалась, Майя."],missed:["Ой! Мимо.","Да стой ты!","Майя, ну!"],spent:["Фух. Всё, не могу."],gaveup:["Ладно, бегай.","Ну и беги."],hm:["Хм?","Это что?"],nothing:["Показалось.","Никого."],here:["Опять там?","Знаю я это место."],forgive:["Ну ладно, прощаю.","Ладно, мир."],hole:["Это что, яма?","Ты накопала?"],mud:["Ты вся в грязи!","Где ты валялась?"],fetch:["Палка? Давай!","Апорт, Майя!"],glove:["Моя перчатка!","Отдай перчатку!"],neighbor:["О, привет!","Здравствуйте, сосед!"],bye:["Ну, пока!","Ладно, увидимся."],cheer:["Гуляй, Майя, я тут.","Голуби? Ну погоняй."],wow:["Ого, ты чего!","Вот это да, Майя!"],tome:["Майя, иди ко мне!","Маюша, сюда, ко мне!"],justgoose:["Да это просто гусь.","Майя, это же гусь."],told:["Я же говорил.","Вот видишь? Просто гусь."],enough:["Всё, иди гуляй.","Ну всё, беги."],lace:["Опять шнурок. Подожди.","Погоди, шнурок развязался."],sprint:["Ну всё, бегу!","А вот так?"],again:["И ещё раз!","Не уйдёшь!"],dive:["А-а-а, держись!","Ну всё, прыгаю!"],lasso:["Лови петлю!","Сейчас заарканю!"],sweep:["Всех зацеплю!","Ну-ка, по кругу!"],ring:["Широко беру!","Издалека достану!"],fan:["Лови сразу три!","Три петли!"],graze:["Ой-ой, падаю!","Чуть-чуть же!"],sham:["Всё, сдаюсь. Ухожу.","Ладно, гуляй. Я пошёл."],gotcha:["Попалась!","Ага, поверила!"],slip:["Майя, не дёргай!","Ой, поводок!","Тихо, тихо!"],reel:["Я всё вижу, Майя."],knotted:["Майя, ты меня запутала!","Стой, я запутался!"],unclip:["Умница. Гуляй.","Хорошо идёшь. Беги."],bump:[Tn.bump,"Ой! Осторожно.","Майя, куда ты?","Тише, тише!","Эй, с ног собьёшь."]},zd=["Майя, пойдём.","Майя, идём со мной.","Маюша, пошли.","Майя, ко мне."];function u1(i,e=0){if(!i)return"";if(i.reaction?.kind==="release")return Tn.release;const t=Math.abs(Math.floor(e))+(i.speechIndex??0);if((i.phase==="returning"||i.phase==="approach-park"&&i.leashWait<Zp)&&i.leashWait>=Qp)return zd[t%zd.length];if(i.shout)return Bs[i.shout.kind][t%Bs[i.shout.kind].length];const n=i.reaction,s=!n&&i.phase!=="calling"?i.echo?.kind:void 0;if(s&&s!=="release")return Bs[s][t%Bs[s].length];if(i.phase!=="calling"&&(!n||n.kind==="roll"&&jc(n)<2.12))return"";const r=i.phase==="calling"?"calling":n?.kind;return!r||r==="release"?"":Bs[r][t%Bs[r].length]}function h1(i){if(i<=0)return"Все находки исследованы";const e=i%10===1&&i%100!==11?"находка":i%10>=2&&i%10<=4&&(i%100<12||i%100>14)?"находки":"находок";return`Осталось: ${i} ${e}`}function d1(i,e,t,n,s=!1){const r=i.search,a=r.activeIndex,o=em(i),l=a===null?null:r.sectors[a],c=e===null?null:r.sectors[e],u=a===null?null:r.zones[a],h=r.sectors.filter(M=>M.eaten).length,f=r.sectors.filter(M=>M.revealed).length,d=l?.revealed?"revealed":r.inside?"inside":r.nearby?"near":"hidden",m=`${f} / ${Hi.length} найдено · ${h1(Hi.length-h).toLowerCase()}`;let x="Исследуй поляну",g="Пройдись по лугу. Майя возьмёт след.";i.activity?.kind==="roll"?(x="Ароматное место",g=i.activity.rolled===void 0?"Майя валяется в траве.":i.activity.still?"Лежит пузом кверху. Держи, чтобы продолжить.":"Держи, чтобы валяться."):i.carried&&i.loot?(x="Добыча в пасти",g="Неси к воротам."):i.carried?(x=i.carried.litter?`${ou[i.carried.litter]} у Майи`:"Вкусняшка у Майи",g=`Быстро нажимай ${t}, чтобы разгрызть.`):h===Hi.length&&!i.mischief?(x="Все находки исследованы",g="Можно погулять ещё или начать заново."):c?(x=c.kind==="treat"?"Вкусняшка найдена":"Место найдено",g=""):d==="revealed"&&r.inside?(x=l?.eaten?"Продолжай исследовать":l?.kind==="treat"?"Вкусняшка найдена":"Место найдено",g=l?.eaten?"Поищи другие места на поляне.":"Подойди к находке."):d==="inside"?(x=`Сектор: ${u.name}`,g=i.sniffing?r.signal<=.05?"Поищи в другой части сектора.":"Веди носом туда, где круг сжимается.":""):d==="near"&&(x="Рядом есть запах",g="Пройди чуть дальше по следу.");const p=cu(i);!i.activity&&!i.carried&&!c&&p!==null&&i.dogMail.stages[p]!=="marked"&&(x="Собачья почта",g=lu(i.dogMail.rounds[p],p).expired?"Запах почти рассеялся.":i.dogMail.stages[p]==="unread"?`${s?"Зажми":"Удерживай"} ${n}, чтобы прочитать метку.`:ef(i,p)?i.dogMail.tasks[p].task.ask:"Майя может оставить свой ответ.");const y=i.sniffing&&r.inside&&!l?.revealed?s1(r.signal).label:d==="inside"?"Включи нюх":d==="near"?"Сектор рядом":"";return o==="meeting"?(x="Пора домой",g=i.owner?.meetingReady?"Подойди к хозяину у выходной тропы.":"Хозяин идёт к выходной тропе."):o==="returning"?(x="Возвращаемся домой",g="Иди с хозяином обратно по тропе."):o==="arrived"?(x="Прогулка окончена",g=""):i.owner?.phase==="fetching"?(x="Хозяин идёт за Майей",g="Пора домой."):i.owner?.phase==="approach-park"?(x="Идём на поляну",g="Иди за хозяином до поляны."):i.owner?.phase==="free"&&i.owner.reaction?.kind==="escaped"?(x="Майя вырвалась!",g="Можно исследовать поляну дальше."):i.owner?.phase==="free"&&i.owner.timer>0?(x="Можно гулять!",g="Хозяин отпустил Майю с поводка."):i.mischief?.chase?(x="Хозяин бежит за Майей",g=`Уворачивайся от хозяина или подлизывайся: ${t}.`):i.mischief&&i.mischief.tangled>0?(x="Хозяин запутался",g="Пока не смотрит."):i.mischief?.hold?(x="Майя на поводке",g="Разбегись и дёрни поводок, обмотай хозяина или иди рядом и не тяни."):i.owner?.phase==="calling"?(x="Майя, что у тебя?",g="Хозяин заметил вкусняшку."):i.owner?.phase==="chasing"?(x="Хозяин идёт к Майе",g="Успей съесть вкусняшку или убегай."):i.owner?.phase==="leashed"&&(x="Майя на поводке",g="Натяни поводок и рывками меняй направление бега."),{stage:d,returnStage:o,count:m,title:x,hint:g,signal:y}}const Nr=Math.PI*2,Jn=lt.lerp,sn=lt.clamp,f1=-.2,Bc={center:[0,.855,.067],wide:.29,high:.332};function p1(){const i=new Qs(1,16,30),e=i.attributes.position,t=.222,n=.024,s=1.45,r=.325;for(let a=0;a<e.count;a++){const o=(e.getY(a)+1)/2,l=Math.max(1e-6,Math.hypot(e.getX(a),e.getZ(a))),c=Math.sqrt(sn(Math.min(o/.1,(1-o)/.13),0,1)),u=e.getX(a)/l*c,h=e.getZ(a)/l*c,f=o*r,d=sn((f-t)/n,0,s),m=Math.max(0,f-t-n*s),x=h*.011-(1-u*u)*.005,g=Math.min(f,t)+n*Math.sin(d)+m*Math.cos(s)+x*Math.sin(d),p=.028-n*(1-Math.cos(d))-m*Math.sin(s)+x*Math.cos(d);e.setXYZ(a,u*(.043+.009*o),-.128-g,p)}return i.computeVertexNormals(),i}function VE(i){const e=new un,t=l1(e),n=new Map,s=new un,r=new Gt(new Du(.034,.008,8,20),new er({color:"#c3c8cb",metalness:.6,roughness:.34}));r.castShadow=!0,s.add(r);const a=new un,o=new un;e.add(a),a.add(o);const l=.86,c=1.1;let u;const h=o1();let f=0,d=!1,m=0;const x=[Zt(),Zt()],g=[Zt(),Zt()],p=[Zt(),Zt()],y=[Zt(),Zt()],M=[Zt(),Zt(),Zt(),Zt()],_=[Zt(),Zt(),Zt(),Zt()],b=[kc(),kc()],T=kc();let E=0,w=0;const S=new Gt(new Qs(1,12,8),new er({color:"#e9878a",roughness:.74}));S.visible=!1;const v=new Gt(p1(),S.material);v.visible=!1;let R,C=0,I=0,k=0,z=0,D=0,B=0,$=0,ue=0,re=0,he,Ue,ye=-1/0,G=-1/0,q=!1;const U=new O;let X=null,te=0,ge=0,_e=0,Fe=0,$e=0,Re=0,ne=!1,le=1/0;const ae=[],Me=new O,F=new O,Te=new O,we=new O,ze=new O,xe=new O,N=new O,A=new Bt,H=new Bt,Z=new O(0,1,0),oe=new O(1,0,0),Q=new Bt,Ie=P=>({a:{x:0,y:0,z:0},b:{x:0,y:0,z:0},radius:P}),ve={bodies:[Ie(.265),Ie(.175),Ie(.155),Ie(.05),Ie(.045)],head:new O,back:new O},Ne=new Map,Oe=new O,me=new O(0,1,0),Se={value:0},De={value:3};i.load(Ip("maya"),({scene:P})=>{const se=K=>{const ce=P.getObjectByName(K);if(!(ce instanceof vo))throw new Error(`У модели Майи отсутствует кость ${K}`);return ce},ee=se("Head");se("Neck"),ee.add(S),se("Jaw").add(v),P.traverse(K=>{if(!(K instanceof Ru))return;K.castShadow=!0,K.material instanceof rn&&K.material.name==="Maya coat"&&$b(K.material,Se,De),K.frustumCulled=!1;const{position:ce,skinIndex:Pe,skinWeight:We}=K.geometry.attributes,Ye=[];for(let ot=0;ot<ce.count;ot+=12){let Tt=0;for(let dn=0;dn<4;dn++)/^(Ear|Tail)/.test(K.skeleton.bones[Pe.getComponent(ot,dn)].name)&&(Tt+=We.getComponent(ot,dn));Tt<.3&&Ye.push(ot)}n.set(K,Ye)}),P.position.y=-l,o.add(P),e.scale.setScalar(c),o.position.y=l,e.updateMatrixWorld(!0);const de=se("Body");for(const K of[de,se("Hips"),ee])Ne.set(K,K.matrixWorld.clone().invert().multiply(e.matrixWorld));s.position.copy(de.worldToLocal(e.localToWorld(new O(...Bc.center)))),s.quaternion.copy(de.getWorldQuaternion(new Bt).invert()),de.add(s);const fe=["FrontL","HindL","FrontR","HindR"].map((K,ce)=>{const Pe=se(K),We=se(K+"Shin"),Ye=ce%2===0,ot=ce<2?-1:1,Tt=se(K+"Paw"),dn=new O(ot*(Ye?.17:.196),.04,Ye?.235:-.58),qn=Tt.getWorldPosition(new O),wi=Tt.position.clone(),pt=We.position.clone(),bt=Pe.parent.worldToLocal(qn.clone()).sub(Pe.position).normalize(),Gi=pt.clone().addScaledVector(bt,-pt.dot(bt)).normalize();return{upper:Pe,shin:We,paw:Tt,ground:dn,pole:Gi,ankle:e.worldToLocal(qn).sub(dn),pawRest:Tt.getWorldQuaternion(new Bt),lean:0,curl:0,side:ot,splay:0,upperLength:pt.length(),shinLength:wi.length(),upperRest:pt.normalize(),shinRest:wi.normalize(),foot:new O,yaw:0}});R=i1(fe.map(({ground:K})=>({x:K.x*c,z:K.z*c})),f1*c),u={head:ee,neck:se("Neck"),hips:se("Hips"),jaw:se("Jaw"),tail:["Tail","TailMid","TailCurl","TailTip"].map(se),ears:[se("EarL"),se("EarR")],earTips:[se("EarTipL"),se("EarTipR")],lids:[se("LidL"),se("LidR")].map(K=>({bone:K,open:K.quaternion.clone()})),legs:fe}},void 0,P=>{console.error("Не удалось загрузить модель Майи",P)});function ke(P,se){return H.setFromAxisAngle(Z,P.yaw).multiply(A.setFromAxisAngle(oe,se))}function Ee(P){ke(P,P.lean+P.curl),Te.copy(P.ankle).multiplyScalar(c).applyQuaternion(H).add(P.foot),P.upper.parent.worldToLocal(Te).sub(P.upper.position);const se=sn(Te.length(),Math.abs(P.upperLength-P.shinLength)+.001,P.upperLength+P.shinLength-.001);ze.copy(Te).normalize();const ee=(P.upperLength**2-P.shinLength**2+se**2)/(2*se);xe.copy(P.pole),xe.x+=P.side*P.splay,xe.addScaledVector(ze,-xe.dot(ze)).normalize(),N.copy(ze).multiplyScalar(ee).addScaledVector(xe,Math.sqrt(Math.max(0,P.upperLength**2-ee**2))),P.upper.quaternion.setFromUnitVectors(P.upperRest,xe.copy(N).normalize()),A.copy(P.upper.quaternion).invert(),Te.copy(ze).multiplyScalar(se).sub(N).applyQuaternion(A).normalize(),P.shin.quaternion.setFromUnitVectors(P.shinRest,Te),P.shin.updateWorldMatrix(!0,!1),P.shin.getWorldQuaternion(A).invert(),P.paw.quaternion.copy(A).multiply(H).multiply(P.pawRest)}function tt(P,se){if(!u||!R)return;const{time:ee,dt:de,distance:fe,speed:K,moving:ce,runBlend:Pe,sniffBlend:We,turnLean:Ye,digBlend:ot,muzzleStarted:Tt,pickup:dn}=se;if(X=null,P.mischief?.dirty?De.value=P.mischief.pawsOnly?.75:3:P.activity?.kind==="roll"&&(De.value=3),Se.value+=(tm(P)-Se.value)*(P===he?1-Math.exp(-5*de):1),P!==he){he=P,Ue=void 0,Me.copy(e.position),re=ue=D=B=$=C=0,I=k=z=te=ge=0,Fe=$e=Re=0,ye=G=-1/0,q=!1,le=1/0,ne=!1,h.reset(),f=0;for(const Je of[...x,...g,...p,...y,...M,..._])Je.value=Je.velocity=0;for(const Je of[...b,T])Je.reset()}const qn=fe-(Ue??fe),wi=sn((K-re)/Math.max(de,.001)*.007,-.11,.13);re=K,ue+=(wi-ue)*(1-Math.exp(-9*de));const pt=e.rotation.y,bt=P.activity?.kind==="roll"?P.activity:null;!!bt!==ne&&(u.legs.forEach((Je,J)=>{ae[J]??={upper:new Bt,shin:new Bt,paw:new Bt},ae[J].upper.copy(Je.upper.quaternion),ae[J].shin.copy(Je.shin.quaternion),ae[J].paw.copy(Je.paw.quaternion)}),le=bt?1/0:0),bt&&!ne&&F.copy(Me).sub(e.position),ne&&!bt&&P.treatEvent?.kind==="roll-finished"&&!P.mischief?.mudBomb&&(ye=ee),qn<0&&(ye=-1/0);const Gi=(P.temptations?.wet??0)>0;d&&!Gi&&qn>=0&&!P.activity&&!P.mischief?.mudBomb&&(ye=ee),d=Gi;const $n=P.mischief?.splats??0;$n>m&&(ye=ee),m=$n;const hr=Ue===void 0||qn<0||qn>.5||ne&&!bt;Ue=fe,Me.copy(e.position),ne=!!bt,R.update({x:e.position.x,z:e.position.z,heading:pt,dt:de,run:Pe*ce,reset:hr||!!bt,strideScale:1-.12*We*lt.smoothstep(I,.6,.85),hindTurnSpeed:se.hindTurnSpeed,hindStepHeight:se.hindStepHeight});const{body:Nn}=R,hs=Math.atan2(Math.sin(pt-Nn.chest),Math.cos(pt-Nn.chest)),Ai=Math.atan2(Math.sin(Nn.chest-Nn.hips),Math.cos(Nn.chest-Nn.hips));a.rotation.y=-hs;const dr=Math.max(ce,Nn.pivot),Ft=Nn.phase*Nr,ds=ee-Tt,fs=Bb(ds,dn),fr=1-Math.exp(-22*de);Fe+=(fs.dip-Fe)*fr,$e+=(fs.nod-$e)*fr,Re+=(fs.jaw-Re)*fr;const Ri={dip:Fe,nod:$e,jaw:Re},ca=P.search.activeIndex,la=P.sniffing&&ca!==null&&P.search.inside&&!P.search.sectors[ca].revealed?P.search.signal:0,Ro=nm(P)?.strength??0;I+=(Math.max(la,Ro)-I)*(1-Math.exp(-8*de)),k+=(Fp(la)-k)*(1-Math.exp(-6*de));const Ct=zb(ee,I,We,k);C=(C+de*(8.5+9*I))%Nr;const L=Math.sin(C)*We*(.3+.7*I),V=Hb(ee-ye),Y=(P.activity?0:1)*(1-Pe*.83)*(1-We*.78);z+=(ce*Pe-z)*(1-Math.exp(-(Pe>z?13:7)*de));const j=(1-ce)*(1-We)*(P.activity||P.carried?0:1);B+=(j-B)*(1-Math.exp(-(j>B?5:12)*de)),D+=de*B;const W=se.finale,be=P.owner?.reaction,Ce=P.owner?.phase,ie=h.mood;t.update(P,de,ee),t.relieved&&(ye=ee),h.update({dt:de,moving:ce,running:Pe,staged:!!W||t.weight>.01||(se.home?.lie??0)>0,free:!P.activity&&!P.carried&&!P.sniffing&&!P.zoomiesRemaining&&!P.bump&&!P.owner?.struggle.effort&&Ce!=="calling"&&Ce!=="chasing"&&ee-Tt>1,mouthBusy:!!P.carried||!!P.activity||ee-Tt<.8,sniffing:P.sniffing,petted:be?.kind==="pet"&&jc(P.owner.reaction)>.3&&jc(P.owner.reaction)<2.3,scolded:be?.kind==="caught"||be?.kind==="scold",spoken:!!u1(P.owner)&&be?.kind!=="pet"}),se.home?.shake&&(ye=ee),ie.shakes!==f&&(f=ie.shakes,ye=ee),w=(w+de*Nr*3.1)%Nr;const Le=Math.sin(w)*ie.pant,Be=Math.sin(D*2.65)*B,Xe=Math.sin(D*.95)*B,Ve=Math.sin(D*.91)*lt.smoothstep(Math.sin(D*.51+.8),.36,.86),et=P.owner?Math.hypot(P.owner.position.x-e.position.x,P.owner.position.z-e.position.z):1/0,dt=P.owner?Math.atan2(P.owner.position.x-e.position.x,P.owner.position.z-e.position.z):pt,gt=Math.atan2(Math.sin(dt-pt),Math.cos(dt-pt)),Et=(1-lt.smoothstep(et,3.3,5.2))*(1-.7*ie.look)*(1-lt.smoothstep(Math.abs(gt),1.1,1.8)),mt=Math.max(ie.listen*(1-ce*.75),ie.petted*.6)*(1-lt.smoothstep(Math.abs(gt),2,2.7))*(1-lt.smoothstep(et,9,13)),Ge=Math.sin(D*1.25)*ie.look*.55,ft=Jn(Jn(Ve*.32+Ge,gt*.57,Et)*B,sn(gt,-1.35,1.35)*.8,mt)*(1-t.weight);$+=(ft-$)*(1-Math.exp(-6*de));const ct=(ee+1.1+.28*Math.sin(ee*.43))%4.7,en=lt.smoothstep(1-Math.abs(ct-2.2)/.1,0,1),Yn=P.treatEvent?.kind==="collect"?lt.smoothstep(ds,.13,.27)*(1-lt.smoothstep(ds,.31,.54)):0,Lt=P.bump?P.bump.strength*lt.smoothstep(P.bump.age,0,.055)*(1-lt.smoothstep(P.bump.age,.1,.42)):0,Ci=lt.smoothstep(P.zoomiesRemaining,0,.5),ht=Ci*Pe*ce*(1-We),Pt=Ci*B*(P.activity||P.carried?0:1),on=Jn(Math.cos(Ft*2)*.02-.032,Math.sin(Ft-.6)*.041-.046,Pe);o.position.set(Xe*.016,l+on*ce+Be*.012-We*.025-Ct.focus*.038-Ri.dip*.1+L*.009,Ct.focus*.085+Ct.attention*.035+ue*.2),o.rotation.set(Math.sin(Ft)*.088*Pe*ce+We*.045+Ri.dip*.065+Ct.focus*.12+Ct.attention*.035+ue,Math.sin(Ft)*.039*ce*(1-Pe*.5),Ye+Math.sin(Ft)*.025*ce+Xe*.026+V.shoulders*Y*.13),o.rotation.z+=Math.sin(Ft)*.17*ht+Math.sin(ee*8)*.045*Pt,o.rotation.x+=Math.sin(Ft-.4)*.15*ht+Math.sin(ee*9)*.045*Pt,o.position.y+=Math.max(0,Math.sin(Ft))*.08*ht+Math.max(0,Math.sin(ee*9))*.025*Pt;const wt=P.owner?.struggle.effort??0;o.position.y-=Lt*.07+wt*.065,o.position.z+=wt*.1,o.rotation.x+=wt*.13,o.position.z-=Lt*.085,o.rotation.x+=Lt*.18,u.neck.rotation.set(We*.31+Ri.nod*.11+Ct.focus*.57+Ct.attention*.05-Yn*.13+Be*.02,Ct.sweep*.33+V.head*Y*.045,$*.37+Ct.sweep*.18),u.head.rotation.set(We*(.19+Math.sin(ee*5.2)*.04)+Ct.focus*.4+Ri.nod*.28+Ct.attention*.04-Yn*.21-ue*.4-Be*.021-Lt*.26+L*.035,Ye*-.32+$*.16+Ct.sweep*.12+V.head*Y*.061,-Ye*.75+Ct.sweep*.22+$*.63+V.head*Y*.083),u.neck.rotation.x-=wt*.12,u.head.rotation.x-=wt*.1;const Yt=mt*Math.atan2(1.75,Math.max(1.2,et))*.62*(1-t.weight),fn=ie.guilt*(1-ie.petted);u.neck.rotation.x+=-Yt*.45+fn*.34+ie.yawn*.1-ie.point*.1+ie.bow*-.16-ie.petted*.08,u.head.rotation.x+=-Yt*.55-fn*.1-ie.yawn*.42+ie.bow*-.18+Le*.012,u.head.rotation.y+=ie.tilt*.36+Math.sin(ee*5.6)*ie.petted*.13,u.neck.rotation.y+=Math.sin(ee*5.6-.5)*ie.petted*.07;const Rt=Math.max(W?lt.smootherstep(W.age,.32,.91):0,ie.sit,t.sit),ua=W&&P.treatOutcome==="taken"?lt.smoothstep(W.age,.51,1.16):0;o.position.y-=.262*Rt,o.position.z-=.07*Rt,o.rotation.x-=.62*Rt,o.position.y+=-.165*ie.bow-.05*fn-.01*ie.petted+Math.abs(Le)*.004,o.position.z+=-.15*ie.bow-.04*fn+.045*ie.petted,o.rotation.x+=.4*ie.bow+.035*fn,o.position.x-=.03*ie.point;const Bu=ie.petted*(1-Rt)*sn(Math.sin(gt)*1.6||.4,-1,1);o.position.x+=Bu*.05,o.rotation.z-=Bu*.07,u.neck.rotation.x+=.46*Rt+.1*ua,u.head.rotation.x+=.16*Rt+.08*ua,ua>0&&(u.head.getWorldQuaternion(A).invert(),Oe.set(0,1,0).applyQuaternion(A),u.head.rotateOnAxis(Oe,sn(gt,-1.34,1.34)*ua));const Co=W&&!W.reducedMotion&&P.treatOutcome==="eaten"?Rt:0,ps=W?Co*lt.smoothstep(W.age,.71,.87)*(1-lt.smoothstep(W.age,1,1.18)):0;S.visible=ps>.01,S.visible&&(S.position.set(0,-.423-.078*ps,-.066+.06*ps),S.scale.set(.047,.064*ps,.023));const Gp=(.2+.035*Le)*ie.pant*(1-ps);u.jaw.rotation.x=Ri.jaw+.15*ps+Gp+.52*ie.yawn;const Li=se.home?.lie??0;if(se.home){const{dip:Je,bark:J}=se.home;o.position.y-=.56*Li,o.rotation.x-=.1*Li,u.neck.rotation.x+=.55*Je-.25*J+.1*Li,u.head.rotation.x+=.3*Je,u.jaw.rotation.x+=.45*J}v.visible=ie.pant>.06||ie.yawn>.25,v.visible&&v.scale.set(1,Jn(.72,1+.02*Le,ie.pant),Jn(.45,1+.1*Le,ie.pant));const Lo=Math.max(Co,ie.petted,ht*.9,Pt),Wp=.1+.08*ce+I*.16*(1-.55*Ct.focus)+Math.abs($)*.16+Yn*.1+.16*ie.listen,Xp=Jn(Wp,.46,Lo)*(1-.8*fn)*(1-.75*ie.point);E=(E+de*Jn(4.2+ce*2.4+I*3.4*(1-.5*Ct.focus),17.5,Lo))%Nr;const qp=.62*fn+.26*Rt+.22*wt-.22*ie.bow-.16*ie.point-.12*Lo,$p=Math.sin(Ft+.6)*.1*ce,Yp=Ct.alert*.4;u.head.rotation.z+=Math.sin(Ft-.7)*.18*ht+Math.sin(ee*6.5)*.15*Pt,u.head.rotation.x+=Math.sin(ee*9)*.06*Pt,u.neck.rotation.z+=hs*.55,u.head.rotation.z+=hs*.45,u.hips.rotation.set(-Math.sin(Ft-.5)*.1*Pe*ce,Math.sin(Ft)*.035*dr*(1-Pe),-Ai-Math.sin(Ft)*.045*dr*(1-Pe)),u.hips.rotation.z+=Math.sin(E)*.15*Math.max(ie.petted,Co*.4);const _n=P.activity?.kind==="mark"?P.activity:null,cn=Vb(_n?_n.recovery<0?_n.elapsed/_n.duration:_n.releaseProgress:1,_n?_n.recovery:1),ms=_n?Gb(P.dogMail.attempts[_n.sectorIndex],_n.sectorIndex,P.dogMail.seed):0,vn=cn.squat*(ms?.42:1),Dn=ms?cn.squat:0,zu=ms<0?1:ms>0?3:-1,Po=Dn*(Math.sin(ee*13)+.5*Math.sin(ee*23));q&&!_n&&(G=ee+.08),q=_n?.completed===!0,(P.activity||P.sniffing||P.carried||P.bump||K>.08)&&(G=-1/0);const jn=Xb(ee-G),jp=jn.stroke<0?-1:jn.stroke%2===0?1:3,Io=Math.max(en,Math.min(1,ie.yawn*1.2),ie.petted*(.66+.3*Math.sin(ee*2.1)),fn*.3,cn.relief*.55);u.lids.forEach(({bone:Je,open:J})=>{Je.quaternion.copy(J).multiply(A.setFromAxisAngle(oe,-1.46*Io))}),u.ears.forEach((Je,J)=>{const ut=J===0?-1:1,It=Math.pow(Math.max(0,Math.sin(D*1.85+J*1.7)),9)*B+Math.max(0,$*ut)*.45+.55*Math.max(ie.listen,ie.point)*(1-Pe),Dt=Math.max(fn,ie.petted*.85,ie.yawn*.6,wt*.6),jt=b[J].update(u.head,ut*.16,0,.06,de),Un=ks(x[J],ut*(.48*z+Ri.dip*.2-It*.29+Dt*.42),ut*jt.z*5.5,3.1,.3,de),Wi=ks(g[J],ut*(.69*z+It*.14+Dt*.48+Ct.focus*.22+Ct.curiosity*.19*Math.sin(C+J*1.8)),ut*jt.y*-4.5,3.4,.32,de);Je.rotation.set(Math.sin(Ft-.55+J*.35)*z*.05+We*.12-It*.12-Ct.curiosity*(.16+.12*Math.sin(C+J*1.6)),sn(Un,-1.1,1.1),sn(Wi,-1.25,1.25)+V.head*Y*.055);const Mn=u.earTips[J];Mn.rotation.y=sn(ks(p[J],-x[J].velocity*.03,ut*jt.z*12,2.5,.22,de),-.75,.75),Mn.rotation.z=sn(ks(y[J],-g[J].velocity*.03,ut*jt.y*-9+jt.x*3,2.7,.24,de),-.75,.75)});const No=T.update(u.hips,0,.75,.35,de);u.tail.forEach((Je,J)=>{const ut=[.62,.42,.34,.3][J],It=J*.55,Dt=Math.sin(E-It)*Xp*ut*1.7+(J===0?V.tail*Y*.24:0),jt=($p+Yp*(J?.2:1)+qp*(J?.16:1)+z*(J?.05:.2))*(J?.8:1);Je.rotation.y=sn(ks(M[J],Dt,No.x*-(1.4+J*1.1),3.6-J*.35,.3,de),-.9,.9),Je.rotation.x=sn(ks(_[J],jt,No.y*-(1.1+J*.8)+No.z*(.5+J*.4),3.4-J*.3,.32,de),-.8,1.1),Je.rotation.z=J===0?sn(Ai,-.4,.4)*.7:0,Li>.001&&Je.rotation.set(Jn(Je.rotation.x,J?.1:1,Li),Jn(Je.rotation.y,.45,Li),Je.rotation.z)}),P.activity?.kind==="dig"?(ge=P.activity.elapsed,_e=P.search.sectors[P.activity.sectorIndex].digs):ot>.001?ge+=de:ge=0;const yn=kb(ge,_e);if(ot>.001){o.position.y-=ot*(.055+.038*yn.weight),o.rotation.x+=ot*(.17+.1*yn.weight);const Je=yn.lead===0?1:-1;o.position.x+=ot*yn.weight*Je*.038,o.rotation.z+=ot*.1*yn.weight*Je,u.neck.rotation.x+=ot*(.21+.12*yn.weight),u.head.rotation.x+=ot*.33}if(o.position.y-=vn*.15,o.position.z+=vn*.05,o.rotation.x-=vn*.5,o.rotation.z+=ms*(Dn*.13+Po*.018),u.hips.rotation.x+=vn*.24,u.hips.rotation.z-=ms*Dn*.16,u.neck.rotation.x+=cn.sniff*.72+vn*.36,u.head.rotation.x+=cn.sniff*.2+vn*.08-cn.relief*.08,u.head.rotation.z+=cn.relief*.34,u.neck.rotation.z+=cn.relief*.1,u.ears[0].rotation.z-=cn.squat*.16,u.ears[1].rotation.z+=cn.squat*.16,u.tail[0].rotation.x-=cn.squat*.55-vn*.12,u.tail[1].rotation.x+=cn.squat*.1,u.tail[2].rotation.x+=cn.squat*.25,u.tail[3].rotation.y+=cn.relief*Math.sin(ee*34)*.09,o.rotation.x+=jn.weight*.07,u.neck.rotation.x-=jn.stroke<0?0:.14,t.pose({pivot:o,scale:c,neck:u.neck,head:u.head,tail:u.tail,ears:u.ears,lids:u.lids,closed:Io,across:oe}),bt){const Je=bt.elapsed/bt.duration,J=Ob(Je),ut=1-lt.smoothstep(bt.elapsed,0,.24),It=Math.sin(J.angle*.5);o.rotation.z+=J.angle,o.rotation.x+=J.dive*.52-J.blend*.12-J.brace*.11,o.rotation.y+=J.wiggle*.26,o.position.x=-.24*It+J.wiggle*.16,o.position.z+=J.dive*.09+J.snake*.05,o.position.y-=J.crouch*.1+J.shoulder*.035+J.blend*.065,o.position.x+=(F.x*Math.cos(e.rotation.y)-F.z*Math.sin(e.rotation.y))*ut/c,o.position.z+=(F.x*Math.sin(e.rotation.y)+F.z*Math.cos(e.rotation.y))*ut/c,u.neck.rotation.x+=J.dive*.55-J.flop*.12,u.neck.rotation.y-=J.wiggle*.5,u.head.rotation.x+=J.dive*.22-J.flop*.18,u.head.rotation.z+=J.dive*.7+J.wiggle*.4,u.hips.rotation.y+=J.snake*.34,u.hips.rotation.z+=J.snake*.26,u.tail[0].rotation.x-=J.blend*.7,u.tail[0].rotation.z+=J.snake*.6+J.dive*Math.sin(Je*75)*.5,u.tail[2].rotation.x-=J.blend*.5,u.ears[0].rotation.y-=J.blend*.35,u.ears[1].rotation.y+=J.blend*.35,u.jaw.rotation.x+=J.flop*.38,J.flop>.4&&(v.visible=!0,v.scale.set(1,.95,.8));const Dt=Math.max(Io,J.flop*.72,J.dive*.5);u.lids.forEach(({bone:jt,open:Un})=>{jt.quaternion.copy(Un).multiply(A.setFromAxisAngle(oe,-1.46*Dt))}),te=0,u.legs.forEach(({upper:jt,shin:Un,paw:Wi},Mn)=>{const Fn=Mn%2===0,li=Mn<2?-1:1,pr=Math.sin(Je*(Fn?27:19)+Mn*2.3)*J.fold,Vu=J.brace*(Fn?1:.55),Do=Fn?J.dive:0;jt.rotation.set(Do*-1.15+J.fold*(Fn?-.55:.5)+pr*(Fn?.28:.34)-Vu*.32,li*J.fold*.2,li*J.fold*(Fn?.3+Math.max(0,J.wiggle*li)*.3:.72-J.snake*li*.18)),Un.rotation.set(Do*-.35+J.fold*(Fn?-.85:.4)-pr*.3+Vu*.28,0,0),Wi.rotation.set(Do*.5+J.fold*(Fn?1.15:-.15)+pr*.25,0,0)})}else{e.updateMatrixWorld(!0);let Je=0;u.legs.forEach((J,ut)=>{const It=ut%2===0,Dt=R.feet[ut],jt=Dt.swing<0;J.foot.set(Dt.x,e.position.y+Dt.y+J.ground.y*c,Dt.z),J.yaw=Dt.yaw;let Un=jt?0:Math.sin(Dt.swing*Math.PI)*(It?.95:.55)*(Dt.settling?.5:1);Lt>0&&ut%2===0&&(J.foot.x+=Math.sin(pt)*Lt*.09,J.foot.z+=Math.cos(pt)*Lt*.09);const Wi=yn.weight>0&&ut===yn.lead;Wi&&(J.foot.y+=yn.lift*ot,J.foot.x+=Math.sin(e.rotation.y)*yn.forward*ot,J.foot.z+=Math.cos(e.rotation.y)*yn.forward*ot),Wi&&(Un=yn.lift*ot*2.2),ut===2&&ie.point>.001&&jt&&(J.foot.y+=ie.point*.27,J.foot.x+=Math.sin(pt)*ie.point*.045,J.foot.z+=Math.cos(pt)*ie.point*.045,Un=ie.point*1.25),!It&&Rt>.001&&(J.foot.x+=Math.sin(pt)*Rt*.2,J.foot.z+=Math.cos(pt)*Rt*.2,J.foot.y+=Rt*.018),!It&&vn>.001&&ut!==zu&&(J.foot.x+=(Math.sin(pt)*.17+Math.cos(pt)*J.side*.08)*vn,J.foot.z+=(Math.cos(pt)*.17-Math.sin(pt)*J.side*.08)*vn);const Mn=ut===zu&&Dn>.001;if(Mn){const li=(.24+Po*.012)*Dn;J.foot.x+=Math.cos(pt)*J.side*li-Math.sin(pt)*.05*Dn,J.foot.z+=-Math.sin(pt)*J.side*li-Math.cos(pt)*.05*Dn,J.foot.y+=(.27+Po*.022)*Dn,Un=Dn*1.1}const Fn=ut===jp;if(Fn&&(J.foot.x+=Math.sin(pt)*jn.forward,J.foot.z+=Math.cos(pt)*jn.forward,J.foot.y+=jn.lift,Un=jn.lift*4,jn.weight>.6&&jn.forward<0&&(X=U.copy(J.foot))),J.curl=Un,J.splay=It?0:Math.max(0,J.side*Ai)*1.5+(Mn?Dn*1.8:vn*.8),J.lean=!It&&Rt>.001?-1.05*Rt:sn(((Dt.home.x-J.foot.x)*Math.sin(J.yaw)+(Dt.home.z-J.foot.z)*Math.cos(J.yaw))*(It?.75:.85),-.42,.62),It||(J.lean=Jn(J.lean,Mn?.2:-.62,Mn?Dn:vn)),t.leg(J,ut,pt,c),jt&&!Wi&&!Fn&&!Mn&&!(ut===2&&ie.point>.05)){ke(J,J.lean),Te.copy(J.ankle).multiplyScalar(c).applyQuaternion(H).add(J.foot),J.upper.parent.localToWorld(we.copy(J.upper.position)).sub(Te);const li=(J.upperLength+J.shinLength-.006)*c,pr=Math.sqrt(Math.max(0,li**2-we.x**2-we.z**2));Je=Math.max(Je,we.y-pr)}}),te+=(Math.min(.13,Je)-te)*(1-Math.exp(-(Je>te?20:10)*de)),o.position.y-=te/c,u.legs.forEach(Ee),Li>.001&&u.legs.forEach((J,ut)=>{const It=ut%2===0;for(const[Dt,jt]of[[J.upper,It?-.1:-1.25],[J.shin,It?-1.42:1.75],[J.paw,It?0:-1.85]])Dt.quaternion.slerp(Q.setFromAxisAngle(oe,jt),Li)})}const Hu=bt?bt.elapsed:le;if(Hu<.2){const Je=lt.smoothstep(Hu,0,.2);u.legs.forEach((J,ut)=>{J.upper.quaternion.slerpQuaternions(ae[ut].upper,J.upper.quaternion,Je),J.shin.quaternion.slerpQuaternions(ae[ut].shin,J.shin.quaternion,Je),J.paw.quaternion.slerpQuaternions(ae[ut].paw,J.paw.quaternion,Je)})}if(bt){e.updateMatrixWorld(!0);let Je=1/0;for(const[ut,It]of n)for(const Dt of It)ut.getVertexPosition(Dt,Te).applyMatrix4(ut.matrixWorld),Je=Math.min(Je,Te.y);const J=Math.min(bt.elapsed,bt.duration-bt.elapsed);Number.isFinite(Je)&&(o.position.y+=(.006-Je)/c*lt.smoothstep(J,0,.12))}bt||(le+=de)}return{root:e,animate:tt,rumpPoint(P){const se=u&&Ne.get(u.hips);return se?u.hips.localToWorld(P.set(0,.7,-.52).applyMatrix4(se)):e.localToWorld(P.set(0,.5,-.5))},scrapePoint(P){return X?P.copy(X):null},turnHead(P,se){if(!(!u||!P&&!se))for(const ee of[u.neck,u.head])ee.updateWorldMatrix(!0,!1),ee.getWorldQuaternion(A).invert(),ee.rotateOnAxis(Oe.set(0,1,0).applyQuaternion(A),P/2),ee.rotateOnAxis(Oe.set(Math.cos(e.rotation.y),0,-Math.sin(e.rotation.y)).applyQuaternion(A),se/2)},mouthPoint(P){return u?u.head.localToWorld(P.set(0,-.466,-.06)):e.localToWorld(P.set(0,1.12,.8))},footfalls:()=>R?.footfalls()??0,bodyShape(){const P=(We,Ye)=>{We.x=Ye.x,We.y=Ye.y,We.z=Ye.z},se=(We,Ye,ot,Tt,dn)=>{if(Te.set(ot,Tt,dn),Ye){if(!Ne.has(Ye))return;Te.applyMatrix4(Ne.get(Ye)),Ye.localToWorld(Te)}else e.localToWorld(Te);P(We,Te)},[ee,de,fe,K,ce]=ve.bodies,Pe=s.parent??void 0;if(se(ee.a,u?.hips,0,.93,-.5),se(ee.b,Pe,0,.855,.3),se(de.a,Pe,0,.98,.36),se(de.b,u?.head,0,1.3,.6),se(fe.a,u?.head,0,1.4,.6),se(fe.b,u?.head,0,1.3,.92),u)u.tail[0].getWorldPosition(Te),P(K.a,Te),u.tail[2].getWorldPosition(Te),P(K.b,Te),P(ce.a,Te),u.tail[3].getWorldPosition(Te).lerp(u.tail[2].getWorldPosition(we),-.8),P(ce.b,Te);else for(const We of[K,ce])P(We.a,Te.copy(ee.a)),P(We.b,Te);return se(ve.back,Pe,-.05,1.15,-.12),se(ve.head,u?.head,.02,1.56,.64),ve},leashPoint(P){return u?(e.updateMatrixWorld(!0),s.getWorldQuaternion(A).invert(),Oe.set(0,1,0).applyQuaternion(A),Oe.z=0,Oe.lengthSq()>.001?Oe.normalize():Oe.set(0,1,0),r.position.set(Oe.x*Bc.wide,Oe.y*Bc.high,0),r.quaternion.setFromUnitVectors(me,Oe),r.getWorldPosition(P)):e.localToWorld(P.set(0,1.18,.08))}}}function zc(i){const e=Number(i);return e===30||e===60||e===120?e:60}function m1(i,e,t,n=0){const s=n?Math.max(1,Math.floor(1e3/t/n+.1))*n:1e3/t;return i+(n?n/2:.5)<e?null:n||i-e>s*2?i+s:e+s}const Hd="maya-fps-limit-v1";function GE(i){const e=p=>document.querySelector(p),t=e("#perf-fps"),n=e("#perf-frame"),s=e("#perf-calls"),r=document.querySelector("#fps-limit");let a=zc(60),o=performance.now(),l=o,c=0;try{a=zc(localStorage.getItem(Hd)??60)}catch{}r.value=String(a);const u=[];let h=0,f=0;function d(p){const y=p-h;h=p,y>3&&y<50&&(u.push(y),u.length>40&&u.shift(),u.length>=20&&(f=[...u].sort((M,_)=>M-_)[u.length>>2]))}function m(p=performance.now()){o=l=p,c=0}const x=()=>{m(),i()};r.addEventListener("change",()=>{a=zc(r.value);try{localStorage.setItem(Hd,String(a))}catch{}x()}),document.addEventListener("visibilitychange",x);const g=(p,y)=>{p.textContent!==y&&(p.textContent=y)};return{restart:m,due(p){d(p);const y=m1(p,o,a,f);return y!==null&&(o=y),y!==null},count(p,y){c++;const M=p-l;M<750||(g(t,String(Math.round(1e3*c/M))),g(n,(M/c).toFixed(1)),g(s,String(y())),l=p,c=0)}}}const no=.18;function g1(i,e){if(!Number.isFinite(i)||!Number.isFinite(e))return{x:0,z:0};const t=Math.hypot(i,e);if(t<=no)return{x:0,z:0};const n=Math.min(1,(t-no)/(1-no));return{x:i/t*n,z:e/t*n}}function x1(){let i=null,e=!1,t=!1,n=!1;return{suspend(){n=!0,e=!1,t=!1},selectedIndex(){return i},read(s,r){const a=s.filter(m=>!!m&&m.connected),o=a.find(m=>m.index===i&&m.mapping==="standard")??a.find(m=>m.mapping==="standard");if(!o)return i=null,e=!1,{x:0,z:0,sniff:!1,interact:!1,interactHeld:!1,bark:!1,connected:!1,unsupported:a.length>0};i!==o.index&&(e=!1,i=o.index);const l=!!o.buttons[0]?.pressed,c=!!o.buttons[1]?.pressed;if(!r)return n=!0,e=l,t=c,{x:0,z:0,sniff:!1,interact:!1,interactHeld:!1,bark:!1,connected:!0,unsupported:!1};if(n)return!l&&!c&&(o.buttons[7]?.value??0)<.15&&!o.buttons[7]?.pressed&&Math.hypot(o.axes[0]??0,o.axes[1]??0)<=no&&(n=!1),e=l,t=c,{x:0,z:0,sniff:!1,interact:!1,interactHeld:!1,bark:!1,connected:!0,unsupported:!1};const u=l&&!e;e=l;const h=c&&!t;t=c;const f=g1(o.axes[0]??0,o.axes[1]??0),d=o.buttons[7];return{...f,sniff:!!(d&&(d.pressed||d.value>=.18)),interact:u,interactHeld:l,bark:h,connected:!0,unsupported:!1}}}}function WE(i,e,t,n,s=()=>!1){const r=new Set,a=new Set,o=document.querySelector("#joystick"),l=document.querySelector("#stick"),c=document.querySelector("#touch-zone"),u=document.querySelector("#sniff"),h=x1();let f,d={x:0,z:0,sniff:!1,interact:!1,interactHeld:!1,bark:!1,connected:!1,unsupported:!1},m=!1,x=null,g=!1,p="keyboard";u.addEventListener("pointerdown",G=>{p=ha(G.pointerType)}),u.addEventListener("keydown",()=>{p="keyboard"});function y(){u.setAttribute("aria-pressed",String(m||x!==null||g))}u.addEventListener("pointerdown",G=>{G.button!==0||x!==null||(x=G.pointerId,u.setPointerCapture(G.pointerId),y())});for(const G of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(G,q=>{q.pointerId===x&&(x=null,y())});u.addEventListener("keydown",G=>{!n()||G.code!=="Enter"&&G.code!=="Space"||(G.preventDefault(),g=!0,y())}),u.addEventListener("keyup",G=>{!g||G.code!=="Enter"&&G.code!=="Space"||(G.preventDefault(),g=!1,y())}),u.addEventListener("blur",()=>{g=!1,y()}),u.addEventListener("click",()=>{u.blur(),m=n()?!1:!m,y()});function M(G){G.addEventListener("pointerdown",q=>{q.button!==0||x!==null||(q.preventDefault(),p=ha(q.pointerType),x=q.pointerId,y())});for(const q of["pointerup","pointercancel"])document.addEventListener(q,U=>{U.pointerId===x&&(x=null,y())});G.addEventListener("keydown",q=>{q.code!=="Enter"&&q.code!=="Space"||(q.preventDefault(),q.stopPropagation(),g=!0,y())}),document.addEventListener("keyup",q=>{!g||q.code!=="Enter"&&q.code!=="Space"||(g=!1,y())})}let _=null,b={x:0,z:0};function T(){m=!1,y()}let E=null;const w=new Set;function S(G){G.addEventListener("pointerdown",U=>{U.button!==0||E!==null||(U.preventDefault(),p=ha(U.pointerType),E=U.pointerId,G.setPointerCapture(U.pointerId),t()&&T())});const q=U=>{E===U.pointerId&&(E=null)};G.addEventListener("pointerup",q),G.addEventListener("pointercancel",q),G.addEventListener("lostpointercapture",q),G.addEventListener("keydown",U=>{U.code!=="Enter"&&U.code!=="Space"||(U.preventDefault(),U.stopPropagation(),w.has(U.code)||(w.add(U.code),t()&&T()))}),G.addEventListener("keyup",U=>{(U.code==="Enter"||U.code==="Space")&&(U.preventDefault(),w.delete(U.code))}),G.addEventListener("click",U=>{U.detail===0&&w.size===0&&t()&&T()})}function v(){h.suspend(),f=void 0,d={x:0,z:0,sniff:!1,interact:!1,interactHeld:!1,bark:!1,connected:!1,unsupported:!1},r.clear(),w.clear(),E=null,x=null,g=!1,m=!1,y(),re()}const R=G=>i[G].some(q=>q&&r.has(q));window.addEventListener("keydown",G=>{if(document.querySelector("#pause-dialog[open]")||document.querySelector("#app")?.dataset.activePage==="library"||G.target instanceof HTMLElement&&(G.target.closest('#debug-panel, #library, .controls-details, .control-help[open], input, select, textarea, [contenteditable="true"]')||G.target.closest("button, summary")&&(G.code==="Enter"||G.code==="Space")))return;const q=G.code;if(a.has(q)){G.preventDefault();return}if(Object.values(i).some(U=>U.includes(q))){if(G.preventDefault(),i.reset.includes(q)){G.repeat||(v(),e());return}if(i.action.includes(q)){G.repeat||(r.add(q),t()&&T());return}if(i.bark.includes(q)){G.repeat||(r.add(q),s());return}r.add(q)}}),window.addEventListener("keyup",G=>{r.delete(G.code),a.delete(G.code)}),window.addEventListener("blur",()=>{v(),a.clear()}),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});let C=!1,I=!1,k=!1,z={x:0,y:0},D={clientX:0,clientY:0};function B(G){D={clientX:G.clientX,clientY:G.clientY};const q=o.offsetWidth*.43;let U=G.clientX-z.x,X=G.clientY-z.y;const te=Math.hypot(U,X),ge=o.offsetWidth/2;C&&(k=I&&te>ge*(k?1.02:1.14));const _e=C&&I?ge*1.34:q;te>_e&&(U*=_e/te,X*=_e/te);const Fe=Math.min(1,Math.hypot(U,X)/q);let $e=Fe<.08?0:Math.pow((Fe-.08)/.92,.9);C&&($e=k?1:Math.min(1,Math.max(0,Fe-.04)/.5)*.55);const Re=Math.hypot(U,X);b=Re&&Fe?{x:U/Re*$e,z:X/Re*$e}:{x:0,z:0};const ne=C?k:$e>.75;l.style.transform=`translate(${U}px, ${X}px)`,o.style.setProperty("--pull",`${Math.atan2(X,U)}rad`),o.toggleAttribute("data-run",ne)}let $=0;function ue(){clearTimeout($),o.classList.remove("is-leaving"),l.style.transform="",o.hidden=!0,o.removeAttribute("data-run")}function re(G=!1){if(_=null,k=!1,b={x:0,z:0},!G||o.hidden){ue();return}o.classList.add("is-leaving"),$=window.setTimeout(ue,180)}c.addEventListener("pointerdown",G=>{if(_!==null||G.button!==0)return;G.preventDefault(),_=G.pointerId,c.setPointerCapture(_),z={x:G.clientX,y:G.clientY},ue(),o.hidden=!1;const q=o.offsetParent,U=q.getBoundingClientRect();o.style.left=`${G.clientX-U.left-q.clientLeft-o.offsetWidth/2}px`,o.style.top=`${G.clientY-U.top-q.clientTop-o.offsetHeight/2}px`,o.style.bottom="auto",B(G)}),c.addEventListener("pointermove",G=>{G.pointerId===_&&B(G)});for(const G of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(G,q=>{q.pointerId===_&&re(!0)});const he=document.querySelector("#bark");he.addEventListener("pointerdown",G=>{G.button===0&&(p=ha(G.pointerType),s())}),he.addEventListener("click",G=>{he.blur(),G.detail===0&&s()}),document.querySelector("#reset").addEventListener("click",G=>{G.currentTarget.blur(),v(),e()});function Ue(){let G=[];try{typeof navigator.getGamepads=="function"&&(G=[...navigator.getGamepads()])}catch{}const q=document.querySelector("#debug-panel");d=h.read(G,!document.hidden&&document.hasFocus()&&q.dataset.binding!=="true"),f=G.find(U=>U?.connected&&U.index===h.selectedIndex())??void 0,d.interact&&t()&&T(),d.bark&&s()}function ye(){r.forEach(G=>a.add(G)),v()}return{setFarRun(G,q=!1){const U=C!==G||I!==q;C=G,I=q,U&&_!==null&&B(D)},release:v,pauseRelease:ye,stopSniff:T,poll:Ue,bindActionButton:S,bindSniffPrompt:M,selectedGamepad:()=>f,gamepadStatus:()=>({connected:d.connected,unsupported:d.unsupported}),activeDevice(){return R("up")||R("down")||R("left")||R("right")||R("run")||R("sniff")||R("action")?"keyboard":Math.hypot(d.x,d.z)>0||d.sniff||d.interactHeld?"gamepad":Math.hypot(b.x,b.z)>0?"touch":g||w.size>0?"keyboard":m||x!==null||E!==null?p:null},read(){const G=Number(R("right"))-Number(R("left")),q=Number(R("down"))-Number(R("up")),U=Math.hypot(d.x,d.z)>0,X=G||q?{x:G,z:q}:U?d:b,te=!(G||q)&&(U||Math.hypot(b.x,b.z)>0),ge=d.sniff||R("sniff")||x!==null||g;return{...X,mailSniff:ge,analogRun:te,actionHeld:R("action")||w.size>0||E!==null||d.interactHeld,run:te?!1:R("run"),sniff:ge||m}}}}const _1=`
  <span class="object-name"></span><span class="mail-history" hidden></span><span class="mail-closed" hidden>Новых весточек нет. Запах почти выветрился.</span><span class="object-previous" hidden></span>
  <span class="object-detail"><span class="object-line-head" hidden><strong class="object-speaker"></strong><small class="object-speaker-time"></small></span><span class="object-message"></span></span><small class="object-meta" hidden></small>
  <span class="mail-reply"><span><span class="object-line-head"><strong class="reply-speaker">Майя</strong><small class="mail-reply-time"></small></span><span class="mail-reply-text"></span></span></span>
  <span class="mail-task" hidden></span>
  <span class="object-action" hidden>
    <span class="interaction-label"></span>
    <span class="bite-progress" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="interaction-keys"><small class="object-hold" hidden>Удерживай</small><span class="interaction-key"></span><span class="pad-cross" aria-hidden="true">×</span></span>
    <span class="hold-progress" role="progressbar" aria-label="Прогресс ответа" aria-valuemin="0" aria-valuemax="100" hidden><i></i></span>
  </span>`;function v1(i,e){if(i.dataset.keycaps===e)return;i.dataset.keycaps=e;const t=e.split(/\s*(\/|·)\s*/);i.replaceChildren(...t.map(n=>{const s=document.createElement(n==="/"||n==="·"?"span":"kbd");return s.className=n==="/"||n==="·"?"key-separator":"keycap",s.textContent=n,s}))}const y1={flock3:"Спугнуть стаи",snack3:"Сгрызть с земли","dirty-jump":"Поваляться и обнять",series4:"Проделки подряд",dig:"Откопать находку","busy-snack":"Стащить, пока занят",puddle:"Окунуться в лужу",squirrel:"Загнать белку"};function M1(i){const e=i.mischief;return e?e.wishes.map(({id:t,done:n})=>{const[s,r]=t==="flock3"?[e.counts.flock??0,3]:t==="snack3"?[e.counts.snack??0,3]:t==="series4"?[e.multiplier,4]:t==="dirty-jump"?[e.dirty?1:0,2]:[0,1];return{id:t,label:y1[t],have:n?r:Math.min(s,r-1),need:r,done:n}}):[]}const S1=["Кляксе","Бублику","Пятну"];function b1(i){return i.dogMail.tasks.flatMap((e,t)=>{if(!e)return[];const n=tf(i,t),s=`${nf[t].speaker}: ${e.task.short}`,r=`mail${t}`;if(e.task.kind==="hint")return[{id:r,label:s,have:n?1:0,need:1,done:n}];const a=i.dogMail.stages[t]==="marked";return[{id:r,label:n&&!a?`Ответить ${S1[t]} у метки`:s,have:a?2:n?1:0,need:2,done:a}]})}function Op(i){return[...M1(i),...b1(i)]}const ku=i=>i.startsWith("mail"),E1={flock3:"bird",snack3:"bone","dirty-jump":"paw",series4:"run",dig:"dig","busy-snack":"phone",puddle:"drop",squirrel:"squirrel"},T1=900,w1=900,nu=i=>Vi(i.done?"check":ku(i.id)?"mail":E1[i.id]);function A1(){const i=document.createElement("section");i.className="task-panel",i.setAttribute("aria-label","Задания прогулки"),i.hidden=!0,i.innerHTML="<h2>Задания <span></span></h2><ul></ul>";const e=i.querySelector("span"),t=i.querySelector("ul"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=new Map;let r,a=null;const o=(c,u)=>{c.textContent!==u&&(c.textContent=u)};function l(c,u){const h=i.closest("#viewport");if(!h||n.matches)return;const f={duration:w1,fill:"both"},d=c.animate([{opacity:0},{opacity:0}],{duration:T1,fill:"forwards"});d.finished.then(()=>{const m=h.getBoundingClientRect(),x=c.getBoundingClientRect();if(d.cancel(),!x.width||!c.isConnected)return;c.animate([{opacity:0},{opacity:0,offset:.9},{opacity:1}],f);const g=h.querySelector(".object-prompt:not([hidden]) .mail-task:not([hidden])")?.getBoundingClientRect(),p=g?.width?g.left:m.left+m.width/2-x.width/2,y=g?.width?g.top:m.top+m.height/2,M=document.createElement("span");M.className="task-flyer",M.setAttribute("aria-hidden","true"),M.innerHTML=Vi("mail"),M.append(u),M.style.left=`${p-m.left}px`,M.style.top=`${y-m.top}px`,a?.remove(),a=M,h.append(M);const _=x.right-p-M.offsetWidth,b=x.top-y;M.animate([{transform:"none",opacity:0},{transform:"scale(1.15)",opacity:1,offset:.2},{transform:`translate(${_*.4}px, ${b*.75}px) scale(1.05)`,opacity:1,offset:.55},{transform:`translate(${_}px, ${b}px)`,opacity:1,offset:.9},{transform:`translate(${_}px, ${b}px)`,opacity:0}],{...f,easing:"ease-in-out"}).onfinish=()=>M.remove()}).catch(()=>{})}return{element:i,update(c){const u=Op(c),h=r!==c.mischief;h&&(r=c.mischief,s.clear(),t.replaceChildren(),a?.remove()),i.hidden=!u.length,o(e,`${u.filter(f=>f.done).length} из ${u.length}`);for(const f of u){let d=s.get(f.id);const m=!d;if(!d){const p=document.createElement("li");p.dataset.task=f.id,p.innerHTML='<span class="task-label"></span><span class="task-count"></span><span class="task-mark"></span>',t.append(p),p.querySelector(".task-mark").innerHTML=nu(f),d={node:p,have:f.have,label:f.label,done:f.done},s.set(f.id,d)}const{node:x}=d;o(x.querySelector(".task-label"),f.label),o(x.querySelector(".task-count"),!f.done&&f.need>1?`${f.have}/${f.need}`:""),d.done!==f.done&&(x.querySelector(".task-mark").innerHTML=nu(f)),x.classList.toggle("done",f.done);const g=`${f.label}: ${f.done?"выполнено":`${f.have} из ${f.need}`}`;x.getAttribute("aria-label")!==g&&x.setAttribute("aria-label",g),m&&!h&&ku(f.id)?l(x,f.label):!m&&!n.matches&&(f.have>d.have||f.label!==d.label||f.done&&!d.done)&&x.animate([{transform:"scale(1.18)",color:"#ff9a4d"},{transform:"none"}],{duration:700,easing:"cubic-bezier(.2,.8,.2,1)"}),d.have=f.have,d.label=f.label,d.done=f.done}}}}const R1=.45,iu=new WeakMap;function XE(i){let e=iu.get(i);e||iu.set(i,e=[]);const t=e.at(-1),{x:n,z:s}=i.position;(!t||Math.hypot(t.x-n,t.z-s)>=R1)&&e.push({x:n,z:s})}function C1(i,e,t){const{ctx:n,point:s}=im(i,{fill:"rgba(255,255,255,.05)",line:"rgba(255,255,255,.3)",trail:"rgba(255,255,255,.12)"}),r=(iu.get(e)??[]).map(l=>s(l.x,l.z));if(r.length>1){n.beginPath(),n.moveTo(r[0].x,r[0].y);for(let l=1;l<r.length-1;l++)n.quadraticCurveTo(r[l].x,r[l].y,(r[l].x+r[l+1].x)/2,(r[l].y+r[l+1].y)/2);n.lineTo(r.at(-1).x,r.at(-1).y),n.lineJoin=n.lineCap="round",n.lineWidth=3.5,n.strokeStyle="#ff9a4d",n.stroke()}const a=12,o=[];t.forEach((l,c)=>{const u=s(l.x,l.z);for(const h of o)Math.hypot(h.x-u.x,h.z-u.y)<a*2&&(u.x=h.x+a*2+2);o.push({x:u.x,z:u.y}),n.beginPath(),n.arc(u.x,u.y,a,0,Math.PI*2),n.fillStyle="#ff9a4d",n.fill(),n.fillStyle="#12160e",n.font="500 15px Geologica, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(c+1),u.x,u.y+1)})}const os=[{id:"bone",name:"Косточка",category:"Вкусняшка",description:"Классика собачьей кухни. Удобно держать с любой стороны.",art:"bone"},{id:"biscuit",name:"Печенье",category:"Вкусняшка",description:"Хрустит так громко, что съесть незаметно почти невозможно.",art:"biscuit"},{id:"sausage",name:"Колбаска",category:"Вкусняшка",description:"Майя свернула с тропинки ещё до того, как её заметила.",art:"sausage"},{id:"cheese",name:"Сыр с пропусками",category:"Вкусняшка",description:"Удивительно много запаха даже с дырочками.",art:"cheese"},{id:"carrot",name:"Погрызенная морковь",category:"Вкусняшка",description:"Кто-то начал обед. Майя не любит оставлять дела незаконченными.",art:"carrot"},{id:"pretzel",name:"Крендель",category:"Вкусняшка",description:"Почти палочка, только хрустящая и с узлом посередине.",art:"pretzel"},{id:"apple-chip",name:"Яблочная сушка",category:"Вкусняшка",description:"Яблоко без лишнего сока. Хруст слышно даже в кустах.",art:"apple-chip"},{id:"stick",name:"Палочка",category:"С земли",description:"Два отличных конца. Взять оба сразу мешает анатомия.",art:"stick"},{id:"sausages",name:"Связка сосисок",category:"С земли",description:"Волочится следом. Голуби считают, что это им.",art:"sausage"},{id:"curiosity",name:"Странная находка",category:"Раскопки",description:"Что это, пока неизвестно. Но пахнет очень интересно.",art:"curiosity"},{id:"bottle-cap",name:"Крышка от газировки",category:"С земли",description:"Блестит как сокровище. Вороны наверняка оценили бы.",art:"bottle-cap"},{id:"domino",name:"Домино «дубль два»",category:"Раскопки",description:"Четыре точки, ни одной крошки. Майя разочарована.",art:"domino"},{id:"bell",name:"Бубенчик без звука",category:"Раскопки",description:"Молчаливый бубенчик. Можно унести вообще без свидетелей.",art:"bell"},{id:"shuttlecock",name:"Потрёпанный волан",category:"Раскопки",description:"Когда-то летал. Теперь ждёт, когда его подбросит Майя.",art:"shuttlecock"},{id:"scent-patch",name:"Ароматное место",category:"Запах",description:"Особенно удачный запах для собаки. Особенно неудачный для человека.",art:"scent"}],Vd="maya-discoveries-v1";function qE(i){const e=document.querySelector("#library"),t=document.querySelector("#library-items"),n=e.querySelector("#library-progress"),s=[...e.querySelectorAll(".library-filters button")],r=e.querySelector(".library-empty");let a=!1,o=new Set;try{const h=JSON.parse(localStorage.getItem(Vd)??"[]");Array.isArray(h)&&(o=new Set(h.filter(f=>typeof f=="string")))}catch{}const l=new Map;for(const h of os){const f=document.createElement("article");f.className="library-card";const d=document.createElement("span");d.className=`library-art art-${h.art}`,d.setAttribute("aria-hidden","true");const m=document.createElement("span");m.className="library-info";const x=document.createElement("strong");x.textContent=h.name;const g=document.createElement("small");g.textContent=h.description;const p=document.createElement("span");p.className="library-meta",p.textContent=h.category,m.append(p,x,g),f.append(d,m),t.append(f),l.set(h.id,f)}const c=()=>({found:os.filter(h=>o.has(h.id)).length,total:os.length});function u(){const h=c();n.textContent=`${h.found} из ${h.total}`,s.forEach(f=>f.setAttribute("aria-pressed",String(f.dataset.filter==="found"===a))),r.hidden=!a||h.found>0,t.hidden=!r.hidden;for(const f of os){const d=l.get(f.id),m=o.has(f.id);d.classList.toggle("is-discovered",m),d.hidden=a&&!m,d.querySelector(".library-meta").textContent=`${f.category} · ${m?"найдено":"может встретиться"}`}}return s.forEach(h=>h.addEventListener("click",()=>{a=h.dataset.filter==="found",t.scrollTop=0,u()})),u(),e.addEventListener("toggle",()=>{e.open&&i()}),{progress:c,add(h){if(!(o.has(h)||!l.has(h))){o.add(h),u();try{localStorage.setItem(Vd,JSON.stringify([...o]))}catch{}}}}}const L1=["След уходит под землю. Самое время копать.","Ямка глубже, на носу всё больше земли.","Ещё разок, и находка снаружи."];function Gd(i){return os.find(e=>e.id===i).name}function P1(i){if(i===null)return;const e=Math.floor(i);return`Выкопано · ${Math.floor(e/60)+":"+String(e%60).padStart(2,"0")} от начала прогулки`}function ra(i,e){const t={title:"Собачья почта",detail:"Принюхайся, чтобы прочитать.",tone:"mail",position:am(i.mapVariant)[e].position};if(i.dogMail.stages[e]==="unread")return t;const n=om(i,e);t.history=cm(i,e);const s=i.dogMail.tasks[e];s&&(t.task=tf(i,e)?s.task.kind==="errand"&&i.dogMail.stages[e]==="read"?"Сделано! Можно отвечать.":"Сделано!":s.task.ask);const r=n[n.length-1];t.detail=`${r.speaker}: ${r.text}`,t.meta=r.time;const a=lu(i.dogMail.rounds[e],e);return t.conversationClosed=a.expired,a.expired&&(t.meta=void 0),i.dogMail.stages[e]==="marked"&&(t.reply={text:t.detail,receivedTime:n[0].time}),n.length>1&&(t.previous=`${n[0].speaker}: ${n[0].text}`),t}function su(i,e){const t=i.search.sectors[e],n=t.foundAt??Hi[e].target;if(t.kind==="dig"){if(t.digs<Ln)return{title:"Место раскопок",detail:L1[t.digs],position:n,tone:"dig"};const a=Gd(uu[i.buriedVariant]);return{title:t.eaten?"Место раскопок":a,detail:t.eaten?`В коллекции · ${a}`:"Можно забрать из ямки.",meta:P1(t.unearthedAt),position:n,tone:"dig"}}if(t.kind==="roll")return{title:"Ароматное место",detail:t.eaten?"Майя здесь повалялась.":"Местный парфюм. Майя одобряет.",position:n,tone:"roll"};const s=Gd($r[i.treatVariant]),r=t.eaten?i.treatOutcome==="taken"?"Хозяин забрал находку.":"Майя съела находку.":"В траве пахнет вкусно. Можно подобрать.";return{title:s,detail:r,position:n,tone:"treat"}}function I1(i){const e=um(i);return i.mischief?.chase&&Wu(i)?{title:"Хозяин",detail:"Спасёт от поводка.",tone:"roll",position:null,action:{name:"Подлизаться",label:"Подлизаться"}}:hm(i)?{title:"Хозяин",detail:"Ты вся в грязи. Пора отряхнуться.",tone:"roll",position:null,action:{name:"Отряхнуться",label:"Отряхнуться рядом с хозяином"}}:e!==null&&dm(i,null)?{title:ou[fm(i,e)],detail:"Пока никто не видит.",tone:"treat",position:i.temptations.snacks[e].position,action:{name:"Взять"}}:pm(i)?{title:"Хозяин",detail:"Чистая куртка. Непорядок.",tone:"roll",position:null,action:{name:"Обнять",label:"Обнять грязной"}}:Wu(i)?{title:"Хозяин",detail:i.mischief?.series?"Подлижись, и хозяин успокоится.":"Я хорошая девочка.",tone:"roll",position:null,action:{name:"Подлизаться",label:"Подлизаться"}}:mm(i)?{title:"Хорошее место",detail:"Самое время.",tone:"roll",position:null,action:{name:"Сделать дела",label:"Сделать дела"}}:null}function N1(i){const e=lm(i);if(!e)return null;const t=e==="take"?"Взять":"Передать";return{title:"Палочка",detail:"",tone:"treat",position:null,action:{name:t,label:t}}}function D1(i,e){if(i.start)return N1(i);if(sm(i))return{title:"Палка",detail:"",tone:"treat",position:null,action:{name:"Ударить",label:"Удар"}};if(i.activity?.kind==="mark"){const n=i.activity,s=ra(i,n.sectorIndex);return s.action={name:"Ответить",holdProgress:n.completed?1:n.recovery<0?n.elapsed/n.duration:0},s}if(i.carried&&!i.loot){const{litter:n,sectorIndex:s,bites:r}=i.carried;return{...n?{title:ou[n],detail:"",position:null,tone:"treat"}:su(i,s),position:null,detail:i.innocent?"Не жуй, пока смотрит.":"Скорее грызи!",action:{name:"Грызи",holdProgress:r/Gu(i.carried),...n?{chews:Gu(i.carried)}:{}}}}if(e!==null){const n=su(i,e),s=i.search.sectors[e];return n.action=s.kind==="roll"?{name:"Валяться",...i.mischief?{holdProgress:(s.rolled??0)/rm}:{}}:s.kind==="dig"&&s.digs<Ln?{name:"Копай",steps:s.digs}:{name:"Взять"},n}const t=cu(i);return t===null||i.dogMail.stages[t]!=="read"||lu(i.dogMail.rounds[t],t).expired||ef(i,t)?I1(i):{...ra(i,t),action:{name:"Ответить"}}}function Wd(i,e,t){if(i.carried||!gm(i.position)||i.owner?.phase==="approach-park"||i.owner?.phase==="arrived")return null;let n=e===null?null:ra(i,e);const s=({x:a,z:o})=>Math.hypot(a-i.position.x,o-i.position.z);let r=n?.position?s(n.position):1/0;for(const[a,o]of i.search.sectors.entries()){if(!o.revealed)continue;const l=o.foundAt??Hi[a].target,c=s(l);c<=xm+(l===t?.35:0)&&c<r&&(n=su(i,a),r=c)}return n}const U1={treat:sf,dig:Ln,roll:0,mail:0},kp=i=>`<span class="action-badge is-inline" data-fx="${i}" aria-hidden="true"><span class="fx-face">${hu(i)}</span></span>`;function Bp(){const i=document.createElement("dialog");return i.className="pause-dialog",i.innerHTML=`<div class="pause-heading"><h2>Пауза</h2><button class="pause-resume" type="button">Продолжить</button></div><div class="pause-content"><section><h3>Управление</h3><div class="pause-devices" role="group" aria-label="Вид управления"><button type="button" data-device="keyboard">Клавиатура</button><button type="button" data-device="gamepad">DualSense</button><button type="button" data-device="touch">Телефон</button></div></section><section><div class="pause-gaze" hidden><h3>Хозяин</h3><ul><li><span aria-hidden="true">${Vi("phone")}</span>Пока хозяин смотрит, не шали: погонится</li><li><span aria-hidden="true">${Vi("heart")}</span>Подлижись к хозяину, и он снова уткнётся в телефон</li></ul></div><div class="pause-wishes" hidden><h3>Задания</h3><ul></ul></div><h3>Находки прогулки</h3><ul class="pause-findings"></ul><p class="pause-collection" hidden></p><div class="pause-actions"><button class="pause-reset" type="button">Заново</button><button class="pause-scenes" type="button">Все сцены</button><button class="pause-exit" type="button">Выйти из игрового режима</button></div><div class="pause-confirm" hidden><p>Начать прогулку заново? Текущий прогресс прогулки будет потерян.</p><button class="reset-cancel" type="button">Отмена</button><button class="reset-confirm" type="button">Начать заново</button></div></section></div>`,i}function $E(i,e){const t=i.querySelector(".pause-wishes"),n=Op(e);t.hidden=n.length===0,i.querySelector(".pause-gaze").hidden=!e.mischief||!!e.loot,t.querySelector("ul").replaceChildren(...n.map(s=>{const r=document.createElement("li");return r.classList.toggle("done",s.done),r.innerHTML=`<span aria-hidden="true">${nu(s)}</span>`,r.append(`${ku(s.id)?s.label:_m[s.id]}${!s.done&&s.need>1?` · ${s.have}/${s.need}`:""}`),r}))}const F1=['<span class="pad-stick" aria-label="Левый стик">L</span>','<span class="pad-stick" aria-label="Сильнее отклонить левый стик">L</span> <sup aria-hidden="true">↑</sup>','<span class="pad-trigger">R2</span>','<span class="pad-cross" aria-label="Крестик">✕</span>','<span class="pad-cross" aria-label="Круг">○</span>'];function ru(i=!1){const e=document.createElement("div");return e.className="game-controls",{element:e,update(t,n){if(e.hidden=t==="off",t==="off")return;e.setAttribute("aria-label",t==="gamepad"?"Управление DualSense":t==="touch"?"Сенсорное управление":"Управление с клавиатуры");const s=["up","left","down","right"],o=[s.every(c=>n[c].join()===du[c].join())?"WASD / ↑↓←→":s.map(c=>kt(n,c)).join(" · "),kt(n,"run"),kt(n,"sniff"),kt(n,"action"),kt(n,"bark")],l=["Ходьба","Бег","Нюх","Действие"];e.replaceChildren(...l.flatMap((c,u)=>{if(i&&c!=="Ходьба"&&c!=="Действие")return[];const h=document.createElement("div"),f=document.createElement("span");f.textContent=c;const d=document.createElement(t==="keyboard"?"kbd":"span");return d.className="control-hint",t==="gamepad"?d.innerHTML=F1[u]:t==="touch"?d.innerHTML=["Стик слева","Стик до края",kp("sniff"),i?"Кнопка справа":"Кнопка у Майи","Гав"][u]:d.textContent=o[u],h.append(f,d),[h]}))}}}const O1={energy:()=>"Бег тратит силы. Иди шагом, и они вернутся",gaze:i=>i?`Хозяин смотрит! Не шали, иначе +${i} сгорят`:"Хозяин смотрит! Не шали",bank:i=>i?`Подлижись к хозяину, чтобы забрать +${i}`:"Подлижись, и хозяин успокоится",squirrel:()=>"Белка! Подкрадись шагом, а вблизи рвани"};function k1(){const i=document.createElement("div");i.className="tutorial-hint",i.setAttribute("role","status"),i.setAttribute("aria-live","polite"),i.hidden=!0;let e="";return{element:i,update(t,n,s,r=0){if(i.hidden=t===null,!t)return;if(t==="gaze"||t==="bank"||t==="squirrel"||t==="energy"){const m=O1[t](r);if(e===m)return;e=m;const x=document.createElement("span");x.textContent=m,i.replaceChildren(x);return}const a=["up","left","down","right"],o=a.every(m=>s[m].join()===du[m].join())?"WASD / ↑↓←→":a.map(m=>kt(s,m)).join(" · "),l=t==="sprint"?"run":t,c=n==="gamepad"?t==="sniff"?"R2":"L":n==="touch"?t==="sniff"?"":"Стик":t==="move"?o:kt(s,t==="sniff"?"sniff":"run"),u=t==="sprint"&&n!=="keyboard"?n==="touch"?"Выведи стик за круг, чтобы бежать":"Отклони стик до конца, чтобы бежать":t==="move"?n==="touch"?"Коснись слева и тяни":"Двигайся":t==="sniff"?n==="touch"?"Нажми, чтобы принюхаться":"Удерживай, чтобы принюхаться":n==="gamepad"?"Отклони стик дальше для бега":n==="touch"?"Выведи стик за круг, чтобы бежать":"Удерживай, чтобы бежать",h=`${n}|${t}|${c}|${u}`;if(e===h)return;e=h;const f=document.createElement("kbd");c?f.textContent=c:f.innerHTML=kp(l==="run"?"run":"sniff");const d=document.createElement("span");d.textContent=u,i.replaceChildren(f,d)}}}function B1(){const i=document.createElement("div");i.className="gesture-hint",i.setAttribute("role","status"),i.hidden=!0;let e="";return{element:i,update(t,n,s){if(i.hidden=t===null,!t){e="";return}const r=t==="sprint",[a,o,l,c,u]=["up","left","down","right","run"].map(m=>so(s[m][0]||s[m][1]).replace(/^(Left|Right) ?Shift$|^Shift.*$/,"⇧")),h=`${t}|${n}|${a}${o}${l}${c}${u}`;if(e===h)return;e=h,i.dataset.gesture=t,i.dataset.device=n;const f=n==="keyboard"?r?`Зажми ${kt(s,"run")} и беги`:`Иди: ${a}, ${o}, ${l}, ${c}`:n==="gamepad"?r?"Отклони левый стик до конца и беги":"Иди левым стиком":r?"Потяни стик за круг и беги":"Коснись слева и потяни, чтобы идти";i.setAttribute("aria-label",f);const d=(m,x="")=>`<kbd class="${x}">${m}</kbd>`;i.innerHTML=`<b aria-hidden="true">${r?"Беги!":"Иди"}</b>`+(n==="keyboard"?`<span class="gesture-keys" aria-hidden="true">${d(a,"gesture-up is-pressed")}${d(o,"gesture-left")}${d(l,"gesture-down")}${d(c,"gesture-right")}${r?d(u,"gesture-run is-pressed"):""}</span>`:`<span class="gesture-stick" aria-hidden="true"><i class="gesture-zone"></i><i class="gesture-knob">${n==="gamepad"?"L":""}</i></span>`)}}}function Hc(i=!1,e){const t=document.createElement(i?"button":"div");t.className="interaction-prompt object-prompt",t.innerHTML=_1,i||(t.setAttribute("role","status"),t.setAttribute("aria-live","polite")),t instanceof HTMLButtonElement&&(t.type="button");const n=t.querySelector(".object-name"),s=t.querySelector(".object-previous"),r=t.querySelector(".mail-history"),a=t.querySelector(".mail-closed");let o="";const l=t.querySelector(".object-line-head"),c=l.querySelector(".object-speaker"),u=l.querySelector(".object-speaker-time"),h=t.querySelector(".object-message"),f=t.querySelector(".object-meta"),d=t.querySelector(".mail-reply"),m=t.querySelector(".mail-reply-text"),x=t.querySelector(".mail-reply-time"),g=t.querySelector(".object-action"),p=t.querySelector(".interaction-label"),y=t.querySelector(".object-hold"),M=t.querySelector(".bite-progress"),_=[...M.querySelectorAll("i")],b=t.querySelector(".hold-progress"),T=b.querySelector("i"),E=t.querySelector(".interaction-key"),w=t.querySelector(".mail-task");function S(v,R){w.hidden=!v.task,w.textContent!==(v.task??"")&&(w.textContent=v.task??""),t.dataset.tone=v.tone;function C(ye,G){ye.textContent!==G&&(ye.textContent=G)}C(n,v.title);const I=v.reply?v.previous??"":v.detail,k=v.tone==="mail"?I.indexOf(": "):-1;l.hidden=k<0,C(c,k<0?"":I.slice(0,k)),C(h,k<0?I:I.slice(k+2)),s.hidden=!v.previous||!!v.reply,C(s,v.previous??"");const z=v.reply?.receivedTime??v.meta??"";f.hidden=k>=0||!z,C(f,k<0?z:""),C(u,k>=0?z:"");const D=v.reply?.text.replace(/^Майя: /,"")??"",B=v.reply&&m.textContent!==D;d.classList.toggle("is-visible",!!v.reply),d.setAttribute("aria-hidden",String(!v.reply)),C(m,D),C(x,v.reply?v.meta??"":""),B&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&d.animate([{gridTemplateRows:"0fr",opacity:0},{gridTemplateRows:"1fr",opacity:1}],{duration:420,delay:160,easing:"ease-out",fill:"backwards"}),r.hidden=!v.history,a.hidden=!v.conversationClosed,t.classList.toggle("has-mail-history",!!v.history);const $=JSON.stringify(v.history??[]);if($!==o){o=$;const ye=r.childElementCount;r.replaceChildren(...(v.history??[]).map((G,q)=>{const U=document.createElement("span");U.className="mail-history-row",U.classList.toggle("maya-reply",G.speaker==="Майя");const X=document.createElement("strong");X.textContent=G.speaker;const te=document.createElement("small");te.className="mail-history-time",te.textContent=G.time;const ge=document.createElement("span");ge.className="mail-history-head",ge.append(X,te);const _e=document.createElement("span");return _e.textContent=G.text,U.append(ge,_e),q===v.history.length-1&&U.classList.add("latest"),v.reply&&q===v.history.length-1&&ye&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&U.animate([{opacity:0,transform:"translateY(-3px)"},{opacity:1,transform:"none"}],{duration:350}),U}))}if(v.history&&(f.hidden=!0,C(f,"")),g.hidden=!v.action,!v.action){b.hidden=!0;return}C(p,v.action.name),y.hidden=v.tone!=="mail",M.hidden=v.action.steps==null,_.forEach((ye,G)=>ye.classList.toggle("done",G<(v.action?.steps??0)));const ue=Math.max(0,Math.min(1,v.action.holdProgress??0));b.hidden=v.action.holdProgress==null,b.hidden||(T.style.width=`${(ue*100).toFixed(1)}%`,b.setAttribute("aria-valuenow",String(Math.floor(ue*100))));const re=v.action.steps==null?"":` ${v.action.steps} из ${U1[v.tone]}.`,he=v.tone==="mail"?"Удерживай":"Нажми",Ue=`${v.title}. ${v.detail} ${v.meta??""} ${v.action.name}.${re} ${he} ${R} или крестик.`;t.getAttribute("aria-label")!==Ue&&t.setAttribute("aria-label",Ue),v1(E,R)}return{element:t,update:S}}function zp(){const i=document.createElement("div");i.className="finding-progress",i.setAttribute("role","progressbar"),i.setAttribute("aria-label","Прогресс исследования поляны"),i.setAttribute("aria-valuemin","0");const e=Hi.map(()=>{const t=document.createElement("span");return t.setAttribute("aria-hidden","true"),i.append(t),t});return i.setAttribute("aria-valuemax",String(e.length)),{element:i,updateEntries(t){i.classList.add("is-checklist");const n=t.filter(r=>r.status==="done").length,s=t.map(r=>r.status==="empty"?"Не исследовано":`${r.title}: ${r.detail}`).join(". ");i.setAttribute("aria-valuenow",String(n)),i.setAttribute("aria-valuetext",s),i.title=s,e.forEach((r,a)=>{const o=t[a];o&&(r.dataset.progress=o.status==="done"?"done":o.status==="open"?"found":"empty",o.sector===null?delete r.dataset.sector:r.dataset.sector=String(o.sector),r.textContent=o.status==="done"?"✓":o.status==="open"?"•":"")})},update(t,n){const s=`Исследовано ${t} из ${e.length}. Обнаружено, но не завершено: ${Math.max(0,n-t)}.`;i.getAttribute("aria-valuetext")!==s&&(i.setAttribute("aria-valuenow",String(t)),i.setAttribute("aria-valuetext",s),i.title=s),e.forEach((r,a)=>{const o=a<t?"done":a<n?"found":"empty";r.dataset.progress!==o&&(r.dataset.progress=o)})}}}function z1(i){const e=i??document.createElement("section");e.classList.add("game-status"),e.setAttribute("aria-label","Текущее задание"),e.innerHTML='<div class="status-copy"><div class="status-main"><strong class="status-title" role="status" aria-live="polite"></strong></div></div>';const n=e.querySelector(".status-main").querySelector(".status-title"),s=zp();e.querySelector(".status-copy").append(s.element);function r(a,o,l){e.dataset.stage=a.stage,e.toggleAttribute("data-quiet",!!o.mischief&&a.returnStage===null&&!o.carried&&o.owner?.phase==="free"),l?s.updateEntries(l):s.update(o.search.sectors.filter(d=>d.eaten).length,o.search.sectors.filter(d=>d.revealed).length);const c=o.owner&&o.owner.phase!=="calling"&&(o.owner.phase==="approach-park"||o.owner.phase==="chasing"||o.owner.timer>0),u=cu(o);let f=c||a.returnStage!==null||o.search.inside||!!o.carried||o.activity?.kind==="roll"||o.search.sectors.every(d=>d.eaten)||u!==null&&o.dogMail.stages[u]!=="marked"?a.title:"Исследуй поляну";a.returnStage==="meeting"?f="К хозяину у выхода":o.owner?.phase==="fetching"?f="Хозяин идёт за тобой":a.returnStage==="returning"||o.owner?.phase==="approach-park"?f="Следуй за хозяином":o.mischief?.chase?f=o.mischief.chase.stage==="spent"?"Хозяин выдохся":o.mischief.chase.trick==="ring"?"Беги к хозяину!":"Убегай!":o.mischief?.hold?f="Вырвись с поводка":o.owner?.phase==="calling"||o.owner?.phase==="chasing"?f="Успей съесть вкусняшку":o.owner?.phase==="leashed"?f=o.owner.struggle.pullTime>.15||o.owner.struggle.window>0?"Беги зигзагом":"Гуляй на поводке":f==="Можно гулять!"||f==="Продолжай исследовать"?f="Исследуй поляну":f==="Все находки исследованы"?f="Поляна исследована":f==="Вкусняшка найдена"?f="Подбери вкусняшку":f==="Место найдено"?f="Проверь находку":f.startsWith("Сектор:")&&(f="Ищи источник запаха"),n.textContent!==f&&(n.textContent=f)}return{element:e,update:r}}const H1={flock:"Голуби",snack:"Находка с земли",roll:"Повалялась",dig:"Раскопки",treat:"Вкусняшка","jump-dirty":"Грязные объятия",poop:"Дела",dodge:"Увернулась",tangle:"Запутала хозяина",puddle:"Лужа",squirrel:"Белка"};function V1(i,e){const t=document.createElement("section");t.className="walk-summary",t.setAttribute("aria-label","Итог прогулки"),t.innerHTML=`
    <h2 tabindex="-1">Прогулка окончена</h2>
    <div class="summary-head"><strong class="summary-score"></strong><p><span class="summary-record"></span><span class="walk-summary-note"></span></p></div>
    <div class="summary-body"><canvas class="summary-track" aria-hidden="true"></canvas><dl></dl></div>
    <div class="summary-foot"><button type="button"><span class="action-badge" data-fx="run" data-playing aria-hidden="true"><span class="fx-face">${hu("run")}</span></span>Следующая прогулка</button><button type="button" class="summary-home">Домой</button><p class="summary-extra"></p></div>`;const n=t.querySelector("h2"),s=d=>t.querySelector(d),r=s(".summary-score"),a=s(".summary-record"),o=s(".walk-summary-note"),l=s(".summary-extra"),c=t.querySelector("canvas"),u=t.querySelector("dl"),[h,f]=t.querySelectorAll("button");for(const[d,m]of[[h,i],[f,e]])m?d.addEventListener("click",m):d.disabled=!0;return{element:t,focus:()=>n.focus({preventScroll:!0}),choose:()=>(document.activeElement===f||document.activeElement!==h?h:f).focus({preventScroll:!0}),confirm:()=>(document.activeElement===f?f:h).click(),update(d,m,x=null){o.textContent=d.treatOutcome==="taken"?"Вкусняшка у хозяина. Запах — у Майи.":d.treatOutcome==="eaten"?"Нос доволен, живот тоже.":"Ещё одна прогулка за плечами.";const g=(E,w)=>{const S=document.createElement("div"),v=document.createElement("dt");v.textContent=E;const R=document.createElement("dd");return R.textContent=w,S.append(v,R),S},p=d.dogMail.stages.filter(E=>E==="marked").length,y=d.dogMail.stages.filter(E=>E==="read").length,M=p>0?`Ответов: ${p}${y?` · ещё прочитано: ${y}`:""}`:y>0?`Прочитано: ${y}`:"Сегодня без писем",_=d.mischief;if(t.classList.toggle("is-trial",!!_),c.hidden=!_,r.hidden=!_||!io,a.hidden=!io,!_){l.textContent="",u.replaceChildren(...m.map(E=>g(E.title,E.detail||"—")),g("Собачья почта",M));return}_.caught?o.textContent=_.caught===1?"Попалась всего раз.":`Сколько раз попалась: ${_.caught}.`:o.textContent="Ни разу не попалась. Хорошая девочка.",r.textContent=String(_.banked),a.textContent=x?`Новый рекорд! Прежний: ${x}`:"Первый рекорд",C1(c,d,_.best.map(E=>E.at)),u.replaceChildren(..._.best.length?_.best.map(E=>g(H1[E.kind],"")):[g("Проделок не было","")]);const T=`Желания: ${_.wishes.filter(E=>E.done).length} из ${_.wishes.length}`;l.textContent=p+y>0?`${T}. Почта: ${p+y}`:T}}}function G1(){const i=document.createElement("div");i.className="world-bubble owner-speech",i.setAttribute("role","status"),i.innerHTML="<strong>Хозяин</strong><span></span>";const e=i.querySelector("span");return{element:i,update(t){e.textContent!==t&&(e.textContent=t)}}}const W1={Копать:"dig",Грызи:"gnaw",Съесть:"eat",Поваляться:"roll",Ответить:"reply",Взять:"take",Передать:"cuddle","Ответ оставлен":"reply",Обнюхать:"sniff","Обнять грязной":"jump",Подлизаться:"cuddle","Сделать дела":"poop",Валяется:"roll",Обнимает:"jump",Ластится:"cuddle","Делает дела":"poop","Отряхнуться рядом с хозяином":"splat",Удар:"hit"};function Vc(){const i=document.createElement("p");i.className="wet-status",i.hidden=!0,i.innerHTML=`${Vi("drop")}<span>Мокрая: изваляйся!</span><i aria-hidden="true"><b></b></i>`;const e=i.querySelector("b"),t=i.querySelector("span"),n=i.querySelector("i");return{element:i,update(s,r={ready:!1,wiping:0}){const a=r.wiping>0?r.wiping:r.ready?1:s,o=r.wiping>0?"Хозяин оттирается":r.ready?"Ком грязи: отряхнись у хозяина":"Мокрая: изваляйся!";i.hidden=a<=0,i.toggleAttribute("data-mud",r.ready||r.wiping>0),n.hidden=r.ready,t.textContent!==o&&(t.textContent=o),e.style.transform=`scaleX(${Math.min(1,a)})`}}}function Xa(){const i=document.createElement("button");i.type="button",i.className="world-action";const e=Hs("take");e.element.toggleAttribute("data-playing",!0);const t=document.createElement("span");t.className="world-action-caption",t.innerHTML='<span class="world-action-label"></span><small class="world-action-hint" aria-hidden="true"></small>',i.append(e.element,t);const n=t.querySelector(".world-action-label"),s=t.querySelector(".world-action-hint");let r;return{element:i,update(a,o,l,c={mode:"tap"}){const{mode:u,progress:h=0,engaged:f=!1,chews:d,pad:m=u==="sniff"?"R2":"✕"}=c,x=u==="hold"||u==="sniff"?"Удерживай":u==="repeat"?"Нажимай быстро":u==="tap"?"Нажми":"",g=u==="done"||u==="busy";n.textContent!==a&&(n.textContent=a);const p=u==="tap"?"":x;s.textContent!==p&&(s.textContent=p);const y=c.kind??(d===3?"nibble":W1[a]??"take");i.dataset.action=y==="nibble"?"gnaw":y,e.update(y,h),e.setKey(g||l==="touch"?"":l==="gamepad"?m:Zd(o)),e.element.toggleAttribute("data-held",f),i.dataset.mode=u,i.dataset.engaged=String(f),i.dataset.device=l;const _=x?`${a}. ${x} ${l==="touch"?"кнопку":l==="gamepad"?m==="✕"?"крестик DualSense":m==="□"?"квадрат DualSense":m:o}.`:a;i.getAttribute("aria-label")!==_&&i.setAttribute("aria-label",_)},strike(a=!1){i.dataset.pressed="",clearTimeout(r),r=setTimeout(()=>delete i.dataset.pressed,900),e.strike(a)}}}function YE(i,e,t){const n=ru(t.simple);n.element.id="controls-hud";const s=document.createElement("button");s.type="button",s.className="pause-button",s.setAttribute("aria-label","Пауза"),s.title="Пауза",s.innerHTML=Vi("pause");const r=Bp();r.id="pause-dialog",r.setAttribute("aria-labelledby","pause-title"),r.querySelector("h2").id="pause-title";const a=document.createElement("div");a.className="control-help-panel";const o=document.createElement("p");o.className="pause-help-details",a.append(n.element,o),r.querySelector(".pause-content section").append(a),i.append(r);const l=v=>r.querySelector(v),c=l(".pause-resume"),u=l(".pause-confirm"),h=l(".reset-cancel"),f=l(".pause-exit"),d=[...r.querySelectorAll(".pause-devices button")];l(".pause-reset").hidden=!t.onReset;let m=0,x=0,g=[],p=!1;const y=()=>[...r.querySelectorAll("button:not([disabled])")].filter(v=>v.getClientRects().length>0);function M(){return["KeyP","F10","KeyM",...Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ",R=>`Key${R}`)].find(R=>!Object.values(e).some(C=>C.includes(R)))}function _(v){n.update(v,e),d.forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.device===v))),o.textContent=t.help(v,M()?.replace("Key","")??"кнопка паузы")}d.forEach(v=>v.addEventListener("click",()=>_(v.dataset.device)));function b(){if(!r.open)return;const v=i.getBoundingClientRect();r.classList.toggle("pause-narrow",v.width<500);const R=Math.max(1,parseFloat(i.style.getPropertyValue("--hud-unit"))||1);r.style.width=`${Math.max(1,Math.min(560*R,v.width-24))}px`,r.style.maxHeight=`${Math.max(1,v.height-24)}px`,r.style.left=`${v.left+v.width/2}px`,r.style.top=`${v.top+v.height/2}px`}new ResizeObserver(b).observe(i),window.addEventListener("resize",b);function T(){if(r.open){r.close(),u.hidden=!0,x+=performance.now()-m;for(const v of g)v.playState==="paused"&&v.play();g=[],t.onClose(),i.focus({preventScroll:!0})}}function E(){r.open||!t.canOpen()||(p=!0,m=performance.now(),g=i.getAnimations({subtree:!0}).filter(v=>v.playState==="running"),g.forEach(v=>v.pause()),t.onOpen(r),_(t.device()),f.hidden=!document.querySelector("#app")?.classList.contains("game-mode"),r.showModal(),b(),c.focus({preventScroll:!0}))}function w(){t.onReset&&(E(),r.open&&(u.hidden=!1,h.focus({preventScroll:!0})))}function S(){u.hidden?T():h.click()}return l(".pause-reset").addEventListener("click",w),h.addEventListener("click",()=>{u.hidden=!0,c.focus({preventScroll:!0})}),l(".reset-confirm").addEventListener("click",()=>{t.onReset?.(),T()}),l(".pause-scenes").addEventListener("click",()=>location.assign(vm(ym))),f.addEventListener("click",()=>{document.querySelector("#game-mode-exit").click(),f.hidden=!0}),s.addEventListener("click",E),c.addEventListener("click",T),r.addEventListener("cancel",v=>{v.preventDefault(),S()}),r.addEventListener("keydown",v=>{if(v.key!=="Tab")return;const R=y();if(!R.length)return;const C=R.indexOf(document.activeElement);(C<0||v.shiftKey&&C===0||!v.shiftKey&&C===R.length-1)&&(v.preventDefault(),(v.shiftKey?R.at(-1):R[0]).focus())}),window.addEventListener("keydown",v=>{if(r.open&&e.reset.includes(v.code)&&!v.repeat&&!(v.target instanceof HTMLElement&&v.target.closest("button")&&(v.code==="Enter"||v.code==="Space"))){v.preventDefault(),v.stopImmediatePropagation(),w();return}v.code!==M()||v.repeat||v.target instanceof HTMLElement&&v.target.closest('#debug-panel[data-binding="true"], input, select, textarea, [contenteditable="true"]')||(v.preventDefault(),v.stopImmediatePropagation(),r.open?T():E())},!0),{element:r,button:s,panel:a,legend:n,open:E,close:T,requestReset:w,key:M,get isOpen(){return r.open},get pausedFor(){return x},pad(v){if(v(9)&&(r.open?T():E()),r.open&&!p){const R=y(),C=R.indexOf(document.activeElement);v(12)&&R[(C-1+R.length)%R.length]?.focus(),v(13)&&R[(C+1)%R.length]?.focus(),v(0)&&C>=0&&R[C].click(),v(1)&&S()}p=!1}}}const X1={flock:"Спугнула голубей!",snack:"Сгрызла с земли!",roll:"Повалялась!",dig:"Раскопала!",treat:"Слопала вкусняшку!","jump-dirty":"Грязные объятия!",poop:"Сделала дела!",dodge:"Увернулась!",tangle:"Запутала хозяина!",puddle:"Плюхнулась в лужу!",squirrel:"Загнала белку!"},q1={keyboard:"Shift + стрелка",touch:"Стик за круг",gamepad:"Стик до упора"},jE=(i,e)=>["→","↘","↓","↙","←","↖","↑","↗"][(Math.round(Math.atan2(e,i)/(Math.PI/4))+8)%8];function $1(){const i=document.createElement("div");i.className="mischief-wishes leash-ways",i.setAttribute("role","status"),i.hidden=!0,i.innerHTML='<b class="leash-title">На поводке</b><span class="way-pips" aria-hidden="true"></span><span class="tug" role="meter" aria-label="Перетягивание"><small>он</small><span class="way-meter"><i></i></span><small>Майя</small></span><b class="leash-now"></b><span class="leash-how"></span>';const e=i.querySelector(".way-pips"),t=i.querySelector(".tug"),n=i.querySelector(".leash-now"),s=i.querySelector(".leash-how"),r=(a,o)=>{a.textContent!==o&&(a.textContent=o)};return{element:i,update(a,o,l="keyboard",c=""){const u=a.hold,h=Sm(a,o);if(i.hidden=!u,!u||!h)return;const f=Qd(a,"struggle"),d=bm[Em(a.level)].jerks;i.dataset.step=h,t.hidden=!f,e.hidden=f,t.style.setProperty("--way",u.grip.toFixed(3)),t.setAttribute("aria-valuenow",String(Math.round(u.grip*100))),e.childElementCount!==d&&(e.innerHTML="<i></i>".repeat(d)),e.querySelectorAll("i").forEach((x,g)=>x.toggleAttribute("data-on",g<u.jerks));const m=`${q1[l]} ${c}`.trim();r(n,h==="tired"?"Подтянул! Погоди…":h==="approach"?"Подойди к нему":h==="wait"?"Смотрит! Лучше подожди":o==="watching"?"Зазевался, тяни!":f?"Отвлёкся, тяни!":"Дёргай!"),r(s,h==="run"?m:h==="approach"?"Ослабь поводок":"")}}}function Y1(i,e,t){const s=i.width/2;if(i.top>=e.bottom+10||i.top+i.height+10<=e.top)return 0;const r=e.left-10-s-i.centre,a=e.right+10+s-i.centre;return r>=0||a<=0?0:t?t<0?r:a:-r<a?r:a}function Gc(){const i=document.createElement("div");i.className="mischief-hud",i.innerHTML=`<span class="mischief-total"><strong class="mischief-score" aria-label="Очки">0</strong></span>
    <span class="mischief-series" hidden><span class="mischief-pending"></span><b></b><em class="mischief-full" hidden></em><i></i></span>
    <span class="mischief-excitement" aria-hidden="true"></span>`;const e=$1(),t=document.createElement("div");t.className="mischief-notices",t.setAttribute("role","status"),t.setAttribute("aria-live","polite");const n=()=>{const w=t.parentElement;if(!w||!t.childElementCount)return;const S=w.querySelector(":scope > .finding-notification:not([hidden]):not(.is-flying)"),v=w.querySelector("#search-status"),R=S?S.offsetTop+S.offsetHeight/2+8:v?v.offsetTop+v.offsetHeight+10:0;R&&(t.style.top=`${R}px`)};let s=0,r=0,a=0;const o=()=>{if(!t.childElementCount){s=r=a=0,t.style.removeProperty("--aside");return}const w=t.parentElement?.querySelector(":scope > .owner-speech:not([hidden])"),S=w&&w.style.visibility!=="hidden"&&w.textContent?w.getBoundingClientRect():null,v=t.parentElement?.getBoundingClientRect(),R=S&&v?Y1({centre:v.left+v.width/2,top:t.getBoundingClientRect().top,width:t.offsetWidth,height:t.offsetHeight},S,s):0;Math.sign(R)!==s&&(a=y.matches?0:r-R),s=Math.sign(R),a*=.78,r=R+a,t.style.setProperty("--aside",`${r.toFixed(1)}px`)},l=w=>{const S=new Map([...t.children].map(v=>[v,v.getBoundingClientRect().top]));w();for(const[v,R]of S){const C=R-v.getBoundingClientRect().top;v.isConnected&&C&&!y.matches&&v.animate([{translate:`0 ${C}px`},{translate:"0 0"}],{duration:220,easing:"ease-out"})}},c=w=>{const S=document.createElement("div");S.className="mischief-notice",S.innerHTML=`${Vi("paw")}<b></b>`,T(S.querySelector("b"),w),l(()=>{for(t.append(S);t.childElementCount>3;)t.firstElementChild.remove()}),n(),E(S,[{transform:"translateY(-14px) scale(.8)",opacity:0},{transform:"scale(1.07)",opacity:1,offset:.6},{transform:"none",opacity:1}],340),setTimeout(()=>{if(S.isConnected){if(y.matches){S.remove();return}S.animate([{opacity:1},{transform:"translateY(-18px) scale(.85)",opacity:0}],{duration:380,easing:"ease-in",fill:"forwards"}).onfinish=()=>l(()=>S.remove())}},2400)};let u={};const h=i.querySelector(".mischief-score"),f=i.querySelector(".mischief-pending"),d=i.querySelector(".mischief-series"),m=d.querySelector("b"),x=d.querySelector(".mischief-full"),g=i.querySelector(".mischief-excitement"),p=Hs("run",g),y=matchMedia("(prefers-reduced-motion: reduce)");let M,_=0,b=0;const T=(w,S)=>{w.textContent!==S&&(w.textContent=S)},E=(w,S,v)=>{y.matches||w.animate(S,{duration:v,easing:"cubic-bezier(.2,.8,.2,1)"})};return{element:i,notice:t,ways:e.element,update(w,S=0,v,R=!1,C="keyboard",I=""){e.update(w,v,C,I);const k=M!==w.wishes;M=w.wishes,T(h,String(w.banked)),!k&&w.banked>_&&E(h,[{transform:"scale(1.14)",color:"#ff9a4d"},{transform:"none"}],520),_=w.banked,T(f,w.pending?`+${w.pending}`:""),w.pending>b&&E(f,[{transform:"translateY(6px)",opacity:0},{transform:"none",opacity:1}],240),b=w.pending,w.caught,k&&t.replaceChildren(),n();const z=Object.keys(w.counts).filter(B=>(w.counts[B]??0)>(u[B]??0));!k&&z.length&&c(z.map(B=>X1[B]).join(" ")),u={...w.counts},h.parentElement.hidden=!io,d.hidden=!io,T(m,`×${Math.max(1,w.multiplier)}`);const D=w.series>=Mm;T(x,R?"Максимум очков":"Максимум! Подлижись"),D&&x.hidden&&(x.hidden=!1,E(x,[{transform:"scale(.7)",opacity:0},{transform:"scale(1.2)",opacity:1,offset:.5},{transform:"none"}],480)),x.hidden=!D,g.hidden=w.excitement<=0&&S<=0,g.toggleAttribute("data-playing",S>0),p.update("run",S>0?S:w.excitement),o()}}}const Dr="M50 86C16 62 10 43 17 30C26 14 43 18 50 32C57 18 74 14 83 30C90 43 84 62 50 86Z",Hp=["M50 86C16 62 10 43 17 30C26 14 43 18 50 32L43 44L55 52L45 63L52 74Z","M50 86C84 62 90 43 83 30C74 14 57 18 50 32L43 44L55 52L45 63L52 74Z"],j1=19,Xd=87,K1=.38,qd=.85,qa=.9;let J1=0;function Wc(i,e){const t=Math.max(0,Math.min(1,i/e));return t>=1?0:Xd-(Xd-j1)*t**.72}const $d=(i,e,t)=>{let n=`M-5 105V${i.toFixed(1)}`;for(let s=1;s<=105;s+=8)n+=`L${s} ${(i+Math.sin(s*.09+t)*e).toFixed(1)}`;return`${n}V105Z`};function Z1(i){const e=document.createElement("div"),t=`heart-${++J1}`;e.className="heart-gauge",e.setAttribute("aria-hidden","true"),e.innerHTML=`<svg viewBox="0 0 100 100"><defs><clipPath id="${t}"><path d="${Dr}"/></clipPath><linearGradient id="${t}-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9450"/><stop offset="1" stop-color="#f2592a"/></linearGradient></defs>
    <path class="heart-halo" d="${Dr}"/>
    <g class="heart-whole"><path class="heart-glass" d="${Dr}"/><g clip-path="url(#${t})"><path class="heart-spilt"/><path class="heart-full" fill="url(#${t}-warm)"/><path class="heart-red"/><g class="heart-bubbles"></g><path class="heart-shine" d="M-30 110L10 -10H26L-14 110Z"/><path class="heart-flash" d="${Dr}"/><path class="heart-glint" d="M27 35C30 27 36 26 40 29"/></g>
    <path class="heart-line" d="${Dr}"/><path class="heart-crack" d="M50 32L43 44L55 52L45 63L52 74" pathLength="1"/></g>
    <g class="heart-halves">${Hp.map(C=>`<path d="${C}"/>`).join("")}</g><g class="heart-drops"></g></svg>`;const n=C=>e.querySelector(`.heart-${C}`),[s,r,a,o,l,c,u,h,f]=["whole","full","red","spilt","flash","shine","crack","halo","halves"].map(n),d=(C,I,k)=>Array.from({length:C},(z,D)=>{const B=document.createElementNS("http://www.w3.org/2000/svg","circle");return B.setAttribute("class",k(D)),B.setAttribute("r","0"),I.append(B),{dot:B,age:9,x:0,y:0,vx:0,vy:0,r:0}}),m=d(14,n("drops"),C=>C%3?"is-warm":"is-pale"),x=d(9,n("bubbles"),()=>"is-pale");let g=i,p=i,y=i,M=9,_=9,b=9,T=0,E=0,w=0,S=0,v=0;function R(C){const I=Math.max(24,Wc(p,i));for(let k=0;k<C;k++){const z=-Math.PI/2-.25+(k/(C-1)-.5)*2.1;Object.assign(m[v++%m.length],{age:0,x:50+Math.cos(z)*24,y:I+2,vx:Math.cos(z)*(60+k*11%35),vy:Math.sin(z)*(95+k*17%50),r:2+k*7%5*.55})}}return{element:e,reset(C=i){g=p=y=C,M=_=b=9,T=0,w=S=C<=2?1:0;for(const I of[...m,...x])I.age=9},update(C,I,k){M+=I,_+=I,b+=I,E+=I*3.4,C<g?(M=0,C<=0&&(b=0),k||R(C>0?8:14)):C>g&&(_=0,x.forEach((U,X)=>Object.assign(U,{age:-X*.05,x:26+X*23%48,r:1.3+X%3*.7}))),g=C,p=k?C:C+(p-C)*Math.exp(-(C>p?6:14)*I),y=k?C:Math.max(p,C+(y-C)*Math.exp(-3*I));const z=k?0:1.6+7*Math.max(0,1-Math.min(M,_)),D=p>i-.03?0:Wc(p,i);for(const U of[r,a])U.setAttribute("d",$d(D,D?z:0,E));o.setAttribute("d",$d(y>i-.03?0:Wc(y,i),z,E+1.6)),l.style.opacity=String(k?0:Math.max(0,1-M*6));const B=_/.7;c.style.opacity=!k&&B<1?".55":"0",c.style.transform=`translateX(${(-20+Math.min(1,B)*140).toFixed(1)}px)`;const $=C<=2?1:0;w=k?$:$+(w-$)*Math.exp(-8*I),a.style.opacity=w.toFixed(3),S=k?$:Math.max(0,Math.min(1,S+($?I*5:-I*3.2))),u.style.strokeDashoffset=(1-S).toFixed(3),u.style.opacity=S?"1":"0",T=(T+I*(C<=1?2.4:C<=2?1.8:1.05))%1;const ue=Math.exp(-T*7)+.6*Math.exp(-Math.abs(T-.28)*18),re=Math.max(0,1-M/K1),he=Math.max(0,1-_/.45),Ue=C===1?Math.sin(E*17)*1.1:0;s.style.transform=k?"":`translate(${(-7*re*re+Ue*.35).toFixed(2)}px,0) rotate(${(Math.sin(M*45)*10*re+Ue).toFixed(2)}deg) scale(${(1+ue*($?.12:.04)+.2*re+.18*Math.sin(he*Math.PI)).toFixed(3)})`;const ye=!k&&C>0&&$?T:1;h.style.opacity=((1-ye)*.75).toFixed(3),h.style.transform=`scale(${(1.05+ye*.42).toFixed(3)})`;const G=C<=0&&b>(k?0:.05),q=k?.1:Math.min(1,Math.max(0,b-.05)*1.5);s.style.opacity=G?"0":"1",f.style.opacity=G?k?"1":String(Math.max(0,Math.min(1,(.68-b)*6))):"0",G&&[...f.children].forEach((U,X)=>{const te=X?1:-1;U.style.transform=`translate(${(te*(5+q*20)).toFixed(1)}px,${(-32*q+62*q*q).toFixed(1)}px) rotate(${(te*q*42).toFixed(1)}deg)`});for(const U of m)U.age>=qa||(U.age+=I,U.vy+=330*I,U.x+=U.vx*I,U.y+=U.vy*I,U.dot.setAttribute("cx",U.x.toFixed(1)),U.dot.setAttribute("cy",U.y.toFixed(1)),U.dot.setAttribute("r",(U.r*Math.max(0,Math.min(1,(qa-U.age)*4))).toFixed(2)));for(const U of x){if(U.age>=qa)continue;U.age+=I;const X=Math.max(0,Math.min(1,U.age/qa));U.dot.setAttribute("cx",(U.x+Math.sin(U.age*9)*2).toFixed(1)),U.dot.setAttribute("cy",(90-X*(90-Math.max(20,D))).toFixed(1)),U.dot.setAttribute("r",k?"0":(U.r*Math.sin(X*Math.PI)).toFixed(2))}}}}function KE(i){const e=document.createElement("i");e.className="heart-break",e.hidden=!0,e.innerHTML=Hp.map(s=>`<svg viewBox="0 0 100 100"><path d="${s}"/></svg>`).join(""),i.append(e);const t=[...e.children];let n=9;return{strike(){n=0},clear(){n=9,e.hidden=!0},update(s,r,a,o){if(n+=a,e.hidden=n>=qd,e.hidden)return;e.style.transform=`translate(${s.toFixed(1)}px,${r.toFixed(1)}px)`,e.style.opacity=String(Math.min(1,(qd-n)/.25));const l=o?0:Math.max(0,n-.07);t.forEach((c,u)=>{const h=u?1:-1;c.style.transform=`translate(${(h*l*190).toFixed(1)}%,${(-430*l+720*l*l).toFixed(1)}%) rotate(${(h*l*200).toFixed(0)}deg) scale(${(o?1:1+.5*Math.max(0,1-n/.12)).toFixed(2)})`})}}}function Q1(i,e,t,n,s,r=!1,a=0,o,l){const h=(t.left+t.right)/2,f=(t.top+t.bottom)/2,d=[{slot:"above",x:h-e.width/2,y:t.top-26-e.height},{slot:"right",x:t.right+26,y:f-e.height/2},{slot:"left",x:t.left-26-e.width,y:f-e.height/2},{slot:"below",x:h-e.width/2,y:t.bottom+26}];for(const E of r?n:[]){for(const w of[d[0],d[3]])d.push({...w,x:E.left-8-e.width},{...w,x:E.right+8});for(const w of[d[1],d[2]])d.push({...w,y:E.top-8-e.height},{...w,y:E.bottom+8})}const m=(E,w,S)=>Math.max(w,Math.min(Math.max(w,S),E)),x=E=>{const w=m(E.x,8,i.width-e.width-8),S=m(E.y,8,i.height-e.height-8),v={left:w,top:S,right:w+e.width,bottom:S+e.height};return g(v,t)===0&&n.every(R=>g(v,R)===0)};if(r&&!d.some(x)){const E=new Set([8,i.width-e.width-8,...d.map(S=>S.x)]),w=new Set([8,i.height-e.height-8,...d.map(S=>S.y)]);for(const S of[t,...n])E.add(S.left-8-e.width),E.add(S.right+8),w.add(S.top-8-e.height),w.add(S.bottom+8);for(const S of E)for(const v of w){const R=S+e.width/2-h,C=v+e.height/2-f,I=Math.abs(R)>Math.abs(C)?R<0?"left":"right":C<0?"above":"below";d.push({slot:I,x:S,y:v})}}function g(E,w){return Math.max(0,Math.min(E.right,w.right)-Math.max(E.left,w.left))*Math.max(0,Math.min(E.bottom,w.bottom)-Math.max(E.top,w.top))}let p={x:8,y:8,slot:d[0].slot},y=1/0,M=1/0,_,b=1/0,T=1/0;for(const[E,w]of d.entries()){const S=m(w.x,8,i.width-e.width-8),v=m(w.y,8,i.height-e.height-8),R={left:S,top:v,right:S+e.width,bottom:v+e.height},C=g(R,t)*2+n.reduce((B,$)=>B+g(R,$),0),I=s&&w.slot!==s?16:0,k=o?Math.hypot(S-o.x,v-o.y)*.24:0,D=Math.hypot(S-w.x,v-w.y)*.1+E+I+k+0*.7;w.slot===s&&(C<b||C===b&&D<T)&&(_={x:S,y:v,slot:w.slot},b=C,T=D),(C<y||C===y&&D<M)&&(y=C,M=D,p={x:S,y:v,slot:w.slot})}return _&&a>0&&b<=y+a?_:p}const eE=10,tE=90;function JE(i,e,t,n,s,r,a){const l=eE,c=(y,M,_=0)=>y.x<M.right+_&&y.x+e.width>M.left-_&&y.y<M.bottom+_&&y.y+e.height>M.top-_;if(!c(t,n,l))return{...t};const u=n.left-l-e.width,h=n.right+l,f=n.top-l-e.height,d=n.bottom+l,m=Math.max(d,s.bottom+l),x=[{side:"left",x:u,y:t.y},{side:"right",x:h,y:t.y},{side:"above",x:t.x,y:f},{side:"below",x:t.x,y:d},{side:"below",x:t.x,y:m},{side:"left",x:Math.min(u,s.left-l-e.width),y:Math.max(t.y,s.top)},{side:"right",x:Math.max(h,s.right+l),y:Math.max(t.y,s.top)}];let g={...t},p=1/0;for(const y of x){if(!(y.x>=8&&y.y>=8&&y.x+e.width<=i.width-8&&y.y+e.height<=i.height-8)||c(y,n)||c(y,s)||r.some(T=>c(y,T,4)))continue;const _=Math.hypot(Math.max(y.x-s.right,0,s.left-y.x-e.width),Math.max(y.y-s.bottom,0,s.top-y.y-e.height)),b=Math.hypot(y.x-t.x,y.y-t.y)+_*1.5+(a&&y.side!==a?tE:0);b<p&&(g=y,p=b)}return g}const nE=["attached","soft","fixed"];function ZE(i,e,t,n,s,r,a,o,l,c,u=[]){const h={x:Math.max(8,Math.min(e.width-t.width-8,r.x-t.width/2)),y:Math.max(8,Math.min(e.height-t.height-8,r.y-t.height-10))},f=i==="attached"?1/0:i==="soft"?16:8,d=l||!a||f===1/0?1:1-Math.exp(-f*Math.max(0,o));return{point:a&&c?{x:a.point.x+(h.x-a.point.x)*d,y:a.point.y+(h.y-a.point.y)*d}:a?.point??h,slot:"above",constrained:!1}}function QE(i,e,t,n,s,r){const l=(t.left+t.right-e.width)/2,c=(t.top+t.bottom-e.height)/2,u={above:{x:l,y:t.top-12-e.height},right:{x:t.right+12,y:c},left:{x:t.left-12-e.width,y:c},below:{x:l,y:t.bottom+12}},h=["above","right","left","below"];s&&h.unshift(s);const f=[t,...n];for(const d of new Set(h)){const m=u[d],x=d==="above"||d==="below",g=[m];for(const M of n)x?g.push({x:M.left-e.width-8,y:m.y},{x:M.right+8,y:m.y}):g.push({x:m.x,y:M.top-e.height-8},{x:m.x,y:M.bottom+8});let p,y=1/0;for(const M of g){const _=Math.max(8,Math.min(i.width-e.width-8,M.x)),b=Math.max(8,Math.min(i.height-e.height-8,M.y));if(Math.abs(x?_-m.x:b-m.y)>(x?e.width*.65:e.height+40)||!f.every(w=>_+e.width<=w.left||_>=w.right||b+e.height<=w.top||b>=w.bottom))continue;const E=Math.hypot(_-m.x,b-m.y)+(r?.18*Math.hypot(_-r.x,b-r.y):0);E<y&&(p={x:_,y:b},y=E)}if(p)return{...p,slot:d}}return Q1(i,e,t,n,s,!0,.01,r)}function eT(i,e,t,n,s,r,a){const o=T=>({x:Math.max(8,Math.min(i.width-e.width-8,T.x)),y:Math.max(8,Math.min(i.height-e.height-8,T.y))}),l=(T,E)=>Math.hypot(T.x-E.x,T.y-E.y),c=T=>s.every(E=>T.x+e.width<=E.left||T.x>=E.right||T.y+e.height<=E.top||T.y>=E.bottom),u=o(n),h=o(t??u);if(!t||a)return{point:u,visible:c(u)};const f=Math.min(5,270*Math.max(0,r)),d=T=>{const E=l(h,T),w=E>.5?Math.min(1,f/E,1-Math.exp(-11*r)):1;return{x:h.x+(T.x-h.x)*w,y:h.y+(T.y-h.y)*w}},m=d(u);if(!c(h)){const T=[h.x],E=[h.y];for(const R of s)T.push(R.left-e.width-.1,R.right+.1),E.push(R.top-e.height-.1,R.bottom+.1);const w=T.flatMap(R=>E.map(C=>o({x:R,y:C}))).filter(c);w.sort((R,C)=>l(R,h)-l(C,h));const S=w[0];if(S&&l(S,h)<=5)return{point:S,visible:!0};const v=d(S??u);return{point:v,visible:c(v)}}const x=(T,E)=>s.every(w=>{let S=0,v=1;for(const[R,C,I,k]of[[T.x,E.x,w.left-e.width,w.right],[T.y,E.y,w.top-e.height,w.bottom]]){const z=C-R;if(Math.abs(z)<1e-4){if(R<=I||R>=k)return!0;continue}const D=(I-R)/z,B=(k-R)/z;if(S=Math.max(S,Math.min(D,B)),v=Math.min(v,Math.max(D,B)),S>=v)return!0}return!1});if(x(h,u))return{point:m,visible:!0};const g=s.flatMap(T=>[{x:T.left-e.width-.2,y:T.top-e.height-.2},{x:T.right+.2,y:T.top-e.height-.2},{x:T.left-e.width-.2,y:T.bottom+.2},{x:T.right+.2,y:T.bottom+.2}]).map(o).filter(c),p=[h,u,...g],y=p.map(()=>1/0),M=p.map(()=>-1),_=new Set;y[0]=0;for(let T=0;T<p.length;T++){let E=-1;for(let w=0;w<p.length;w++)!_.has(w)&&(E<0||y[w]<y[E])&&(E=w);if(E<0||!Number.isFinite(y[E])||E===1)break;_.add(E);for(let w=1;w<p.length;w++){const S=y[E]+l(p[E],p[w]);!_.has(w)&&S<y[w]&&x(p[E],p[w])&&(y[w]=S,M[w]=E)}}if(M[1]>=0){let T=1;for(;M[T]>0;)T=M[T];const E=d(p[T]);if(c(E))return{point:E,visible:!0}}if(c(m))return{point:m,visible:!0};const b=[{x:m.x,y:h.y},{x:h.x,y:m.y}].filter(c);return b.sort((T,E)=>l(T,u)-l(E,u)),{point:b[0]??h,visible:!0}}function tT(i,e,t,n,s,r){const a=i.width/2,o=i.height/2,l=Math.atan2(t.y-e.y-o,t.x-e.x-a),c=n===void 0?0:Math.atan2(Math.sin(l-n),Math.cos(l-n)),u=Math.min(Math.PI/15,9.5*s),h=n===void 0||r?l:n+Math.max(-u,Math.min(u,c*(1-Math.exp(-16*s)))),f=Math.cos(h),d=Math.sin(h),m=Math.min(a/Math.max(1e-4,Math.abs(f)),o/Math.max(1e-4,Math.abs(d))),x=10,g=a+f*m,p=o+d*m,y=Math.max(x,Math.min(i.width-x,g)),M=Math.max(x,Math.min(i.height-x,p)),_=Math.hypot(g-y,p-M)||1;return{x:y+(g-y)*x/_,y:M+(p-M)*x/_,angle:h}}const iE="?mode=play&dialoguePreview=1",Vp=["bubble","plate","text"];function nT(i){return Vp.some(e=>e===i)}function iT(i,e,t=!1){const n=document.createElement("div");n.className="dialogue-preview-controls",n.setAttribute("role","group"),n.setAttribute("aria-label",t?"Сравнение оформления реплик":"Сравнение движения реплик");const s=t?Vp:nE,r=t?["Облако","Плашка","Текст"]:["Точно","Плавно","Мягче"],a=t?r:["Точное следование за хозяином","Плавное следование за хозяином","Мягкое следование за хозяином"],o=s.map((f,d)=>{const m=document.createElement("button");return m.type="button",m.textContent=r[d],t?m.dataset.style=f:m.dataset.motion=f,m.title=`${a[d]} · ${d+1}`,m.addEventListener("click",x=>{h(d),x.detail>0&&i.focus({preventScroll:!0})}),n.append(m),m}),l=document.createElement("a");l.href="?mode=play",l.textContent="В игру",l.title="Вернуться в обычную игру",n.append(l),i.append(n);let c=0,u=0;function h(f){c=(f+s.length)%s.length,i.dataset.dialoguePreview=t?s[c]:"bubble",t||(i.dataset.dialogueMotion=s[c],i.dataset.dialogueRevision=String(++u)),o.forEach((d,m)=>d.setAttribute("aria-pressed",String(m===c)))}return h(0),window.addEventListener("keydown",f=>{if(f.repeat||document.querySelector("#pause-dialog[open]")||f.target instanceof HTMLElement&&f.target.closest('input,select,textarea,#debug-panel,[contenteditable="true"]'))return;const d=["Digit1","Digit2","Digit3"].indexOf(f.code);d<0||Object.values(e).some(m=>m.includes(f.code))||(f.preventDefault(),h(d))}),{cycle:f=>h(c+f)}}function sE(i,e){return i&&e>0?{active:!0,time:`${Math.ceil(e)} с`}:{active:!1,time:""}}const rE=["take","dig","roll"],Yd=i=>i==="scent-patch"?2:$r.includes(i)?0:1;function jd(i){const e=document.createElement("span");return e.className="action-badge",e.dataset.fx=i,e.innerHTML=`<span class="fx-face">${hu(i)}</span>`,e.querySelector(".fx-earth")?.setAttribute("d",Tm(2)),e}function Kd(i,e=au){const t=document.createElement("section");t.className="walk-findings",t.setAttribute("aria-label","Находки прогулки"),t.innerHTML='<div class="findings-heading"><strong>Находки</strong></div><p class="findings-empty">Пока пусто</p><ul aria-live="polite"></ul>';const n=t.querySelector("ul"),s=document.createElement("div");s.className="finding-slots",s.setAttribute("aria-hidden","true"),s.append(...rE.map(jd)),n.before(s);const r=document.createElement("div");r.className="zoomies-status",r.hidden=!0,r.innerHTML='<span>Зумис</span><span class="zoomies-time" aria-hidden="true"></span>',r.setAttribute("aria-label","Зумис: бег быстрее");const a=r.querySelector(".zoomies-time"),o=document.createElement("span");o.className="zoomies-announcement",o.setAttribute("role","status"),o.setAttribute("aria-live","polite"),(i.querySelector("#search-status")??i).append(r,o);let l=!1;const c=document.createElement("div");c.className="finding-notification",c.setAttribute("role","status"),c.setAttribute("aria-live","polite"),c.hidden=!0,i.append(c);let u=0,h=!1,f,d;const m=[],x=new Set;let g=!1,p=!1;const y=new Set;function M(C){C.started=performance.now(),C.timer=setTimeout(()=>{y.delete(C),C.resolve()},C.remaining)}const _=C=>new Promise(I=>{const k={remaining:C,started:0,timer:null,resolve:I};y.add(k),p||M(k)});function b(){if(c.style.removeProperty("left"),c.style.removeProperty("top"),i.id!=="viewport")return;const C=i.querySelector("#search-status");C?.offsetHeight&&(c.style.top=`${C.offsetTop+C.offsetHeight+10+c.offsetHeight/2}px`)}async function T(){if(h)return;h=!0;const C=u;for(;m.length&&u===C;){const I=m.shift();if(I.row&&(!I.row.isConnected||I.row.classList.contains("is-lost"))){x.delete(I.eventId);continue}const k=I.row?.dataset.finding==="scent-patch";c.classList.toggle("is-bonus",!!k);const z=document.createElement("span");z.className="finding-notification-copy";const D=document.createElement("span");if(D.textContent=I.name,z.append(D),k){const B=document.createElement("small");B.className="finding-notification-effect",B.textContent="15 секунд: бег быстрее",z.append(B)}if(c.replaceChildren(I.icon.cloneNode(!0),z),I.row){const B=document.createElement("span");B.className="finding-notification-caption",B.textContent=k?"Бонус: зумис":"Находка!",c.prepend(B)}if(c.hidden=!1,c.classList.remove("is-arriving","is-flying"),c.getAnimations().forEach(B=>B.cancel()),b(),!I.row){S.matches||c.classList.add("is-arriving"),await _(S.matches?1e3:e.findingNoticeHold*1e3),u===C&&(c.hidden=!0);continue}if(S.matches)I.row.classList.remove("is-pending","is-queued"),x.delete(I.eventId),await _(1e3);else{if(c.classList.add("is-arriving"),await _(e.findingNoticeHold*1e3),x.delete(I.eventId),u!==C)break;if(I.row.isConnected&&!I.row.classList.contains("is-lost")){I.row.classList.remove("is-queued");const B=getComputedStyle(c),$=B.transform,ue=Number(B.opacity);c.style.top=`${c.offsetTop}px`,c.classList.remove("is-arriving");const re=c.getBoundingClientRect(),he=c.querySelector(".finding-icon").getBoundingClientRect(),Ue=Yd(I.row.dataset.finding),ye=[i.querySelector(`.game-status:not([data-quiet]) .finding-progress [data-sector="${Ue}"]`),t.classList.contains("is-strip")?I.icon:null,i.querySelector(".pause-button")].find(le=>le?.getClientRects().length)??I.icon,G=ye.getBoundingClientRect(),q=Math.max(.66,Math.min(.82,G.width/he.width)),U=re.left+re.width/2,X=re.top+re.height/2,te=G.left+G.width/2+(U-he.left-he.width/2)*q-U,ge=G.top+G.height/2+(X-he.top-he.height/2)*q-X,_e=e.findingNoticeFlight*1e3,Fe=ge>100?.39:.72;c.classList.add("is-flying");const $e="cubic-bezier(.3,0,.2,1)",Re=c.animate([{transform:$,opacity:ue,offset:0},{transform:`translate(-50%, calc(-50% + ${ge*Fe}px)) scale(.92)`,opacity:1,offset:.18},{transform:`translate(calc(-50% + ${te*.16}px), calc(-50% + ${ge*(ge>100?.58:.97)}px)) scale(.86)`,opacity:1,offset:.35},{transform:`translate(calc(-50% + ${te*.58}px), calc(-50% + ${ge*(ge>100?.84:1)}px)) scale(.77)`,opacity:1,offset:.58},{transform:`translate(calc(-50% + ${te*.9}px), calc(-50% + ${ge}px)) scale(.70)`,opacity:1,offset:.8},{transform:`translate(calc(-50% + ${te}px), calc(-50% + ${ge}px)) scale(${q})`,opacity:0,offset:1}],{duration:_e,easing:$e,fill:"forwards"});I.row.classList.remove("is-pending");const ne=I.row.animate([{opacity:0,offset:0},{opacity:0,offset:.8},{opacity:1,offset:1}],{duration:_e,easing:$e,fill:"both"});f=Re,d=I.row;try{await Re.finished}catch{}ne.cancel(),f===Re&&ye.matches(".pause-button")&&ye.animate([{scale:1},{scale:1.35,offset:.4},{scale:1}],{duration:320,easing:"ease-out"}),f===Re&&(f=void 0,d=void 0)}if(u!==C)break;I.row.isConnected&&!I.row.classList.contains("is-lost")&&(I.row.classList.remove("is-pending"),I.row.classList.add("is-new"))}u===C&&(c.hidden=!0)}u===C&&(h=!1)}(i.querySelector("#search-status")??i).append(t);const E=new Map;let w;const S=matchMedia("(prefers-reduced-motion: reduce)");function v(C,I){const k=os.find(ue=>ue.id===C);if(!k||E.has(C))return;const z=document.createElement("li"),D=document.createElement("span");D.className="finding-icon",D.setAttribute("aria-hidden","true");const B=document.createElement("span");B.className=`library-art art-${k.art}`,D.append(C==="scent-patch"?jd("roll"):B);const $=document.createElement("span");$.textContent=k.name,z.append(D,$),z.className="is-visible is-pending is-queued",z.dataset.finding=C,z.dataset.slot=String(Yd(C)),n.append(z),E.set(C,z),x.add(I),m.push({row:z,name:k.name,icon:D,eventId:I}),T()}function R(C){const I=E.get(C);I&&(E.delete(C),d===I&&f?.cancel(),I.classList.remove("is-new","is-pending","is-queued"),I.classList.add("is-visible","is-lost"),S.matches?I.remove():_(1100).then(()=>I.remove()))}return{setPaused(C){if(C!==p){p=C;for(const I of y)C&&I.timer!==null?(clearTimeout(I.timer),I.remaining=Math.max(0,I.remaining-(performance.now()-I.started)),I.timer=null):!C&&I.timer===null&&M(I)}},isWaiting(C){return x.has(C)},update(C,I){w!==C&&(w=C,r.hidden=!0,l=!1,o.textContent="",g=C.search.sectors[1].digs>=Ln,E.clear(),n.replaceChildren(),u++,m.length=0,x.clear(),f?.cancel(),f=void 0,d=void 0,h=!1,c.hidden=!0),t.classList.toggle("is-strip",!!(C.mischief&&!C.loot));for(const D of I){if(D.kind==="dig"&&!g&&C.search.sectors[1].digs>=Ln){g=!0;const B=document.createElement("span");B.className="finding-icon",B.setAttribute("aria-hidden","true");const $=document.createElement("span");$.className="library-art art-dig-site",B.append($),m.push({row:null,name:"Выкопано!",icon:B,eventId:0}),T()}D.kind==="pick"&&!D.litter&&v($r[C.treatVariant],D.id),D.kind==="collect"&&v(D.itemId??uu[C.buriedVariant],D.id),D.kind==="roll"&&v("scent-patch",D.id),D.kind==="roll-finished"&&v("scent-patch",D.id),D.kind==="taken"&&!D.litter&&R($r[C.treatVariant])}const{active:k,time:z}=sE(C.search.sectors[2].eaten,C.zoomiesRemaining);r.hidden=!k,k&&(a.textContent=z),k!==l&&(o.textContent=k?"Зумис: бег быстрее":"Зумис закончился",l=k)}}}const Jd=i=>os.find(e=>e.id===i)?.name??"";function Xc(){let i,e=[];return{update(t){i!==t&&(i=t,e=[]),t.search.sectors.forEach((s,r)=>{s.revealed&&!e.includes(r)&&e.push(r)});const n=e.map(s=>{const r=t.search.sectors[s],a=r.eaten?"done":"open";if(r.kind==="roll")return{sector:s,status:a,title:"Ароматное место",detail:r.eaten?"Майя повалялась":t.activity?.kind==="roll"?"Майя валяется":"Можно поваляться",itemId:"scent-patch"};if(r.kind==="treat"){const l=$r[t.treatVariant],c=r.eaten?t.treatOutcome==="taken"?"Хозяин забрал":t.treatOutcome==="eaten"?"Майя съела":"Завершено":t.carried?.sectorIndex===s?"Ещё в пасти":"Можно подобрать";return{sector:s,status:a,title:Jd(l),detail:c,itemId:l}}if(r.digs<Ln)return{sector:s,status:a,title:"Место раскопок",detail:`Копки: ${r.digs} из ${Ln}`};const o=uu[t.buriedVariant];return{sector:s,status:a,title:Jd(o),detail:r.eaten?"Майя забрала":"Можно забрать",itemId:o}});for(;n.length<t.search.sectors.length;)n.push({sector:null,status:"empty",title:"Не исследовано",detail:""});return n}}}const qc=[{id:"action",group:"Действия",title:"Подсказка действия",description:"Находки и ответы на собачью почту.",count:"17 состояний"},{id:"dialogue",group:"Действия",title:"Диалог на метке",description:"Метка, переписка и завершённый диалог.",count:"5 состояний"},{id:"speech",group:"Действия",title:"Реплики хозяина",description:"Речь и реакции хозяина.",count:"7 состояний"},{id:"buttons",group:"Действия",title:"Игровые кнопки",description:"Нюх, бег, оружие и здоровье арены.",count:"22 состояния"},{id:"notice",group:"Статус",title:"Прогресс и находки",description:"Визуальные этапы исследования и уведомления.",count:"9 примеров"},{id:"status",group:"Статус",title:"Текущее задание",description:"Задача и краткая подсказка.",count:"6 состояний"},{id:"summary",group:"Статус",title:"Итог прогулки",description:"Находки, собачья почта и начало следующей прогулки.",count:"2 примера"},{id:"scenes",group:"Навигация",title:"Меню сцен",description:"Быстрый запуск любой сцены.",count:"2 примера"},{id:"loading",group:"Статус",title:"Загрузка локации",description:"Экран, пока парк готовится.",count:"1 состояние"},{id:"minimap",group:"Навигация",title:"Миникарта",description:"Границы парка, открытые места, находки и путь домой.",count:"6 состояний"},{id:"controls",group:"Навигация",title:"Управление",description:"Памятка и контекстное обучение.",count:"3 устройства"}],aE=[{title:"Взять вкусняшку",nearby:0},...[0,4,7].map(i=>({title:`Грызть · ${i} из ${sf}`,nearby:null,bites:i})),{title:`Грызть палочку · 1 из ${wm}`,nearby:null,bites:1,litter:!0},...[0,1,2].map(i=>({title:`Копать · ${i} из 3`,nearby:1,digs:i})),{title:"Взять находку из ямки",nearby:1,digs:Ln},{title:"После подбора",nearby:1,digs:Ln,collected:!0},{title:"Взять домино",nearby:1,digs:Ln,seed:3},{title:"Ароматное место",nearby:2},{title:"Прочитанная метка",nearby:null,mail:"thought"},{title:"Оставить ответ",nearby:null,mail:"reply"},{title:"Ответ: удержание",nearby:null,mail:"reply",hold:.65}];function sT(i){const e=document.querySelector("#tooltip-gallery");let t=null;function n(f){const d=document.createElement("h2");return d.textContent=f,d}function s(f,d){const m=document.createElement("section");if(m.className="gallery-section",m.append(n(f)),d){const g=document.createElement("p");g.textContent=d,m.append(g)}const x=document.createElement("div");return x.className="gallery-grid",m.append(x),e.append(m),x}function r(f,d,m){const x=document.createElement("article");x.className="gallery-card";const g=document.createElement("span");g.className="gallery-label",g.textContent=d;const p=document.createElement("div");return p.className="gallery-stage",p.append(m),x.append(g,p),f.append(x),m}function a(f){const d=Pi(f.seed);d.search.sectors[1].digs=f.digs??0,f.bites!==void 0&&(d.carried=f.litter?{sectorIndex:-1,bites:f.bites,litter:"stick"}:{sectorIndex:0,bites:f.bites}),f.digs===Ln&&(d.search.sectors[1].unearthedAt=19),f.mail&&(d.position={...nf[0].position},d.dogMail.stages[0]=f.mail==="unread"||f.mail==="marked"?f.mail:"read",f.hold!==void 0&&(Nm(d),d.activity?.kind==="mark"&&(d.activity.elapsed=f.hold))),f.collected&&(d.position={...Hi[1].target},d.search.sectors[1].revealed=d.search.sectors[1].eaten=!0);const m=kt(i,"action"),x=Hc(),g=f.collected?Wd(d,null):D1(d,f.nearby)??Wd(d,f.mail?0:null);return g&&x.update(g,m),x.element}function o(f){return f.removeAttribute("id"),f.querySelectorAll("[id]").forEach(d=>d.removeAttribute("id")),f}function l(f){const d=Pi(0,[],f==="meeting"||f==="returning");f==="search"&&(d.search.activeIndex=2,d.search.inside=!0,d.sniffing=!0,d.search.signal=.55),f==="found"&&(d.search.activeIndex=1,d.search.inside=!0,d.search.sectors[1].revealed=!0,d.search.sectors[1].digs=1),(f==="done"||d.owner)&&d.search.sectors.forEach(g=>{g.revealed=!0,g.eaten=!0}),d.owner&&(d.owner.phase=f==="meeting"?"free":"returning");const m=f==="found"?1:null,x=z1();return x.update(d1(d,m,`${kt(i,"action")} или ✕`,`${kt(i,"sniff")} или R2`),d,Xc().update(d)),x.element}function c(){const f=document.createElement("p");f.className="component-intro",f.textContent="Выбери компонент, чтобы посмотреть его состояния и примеры.",e.append(f);for(const d of[...new Set(qc.map(m=>m.group))]){const m=document.createElement("section");m.className="component-group",m.append(n(d));const x=document.createElement("div");x.className="component-list";for(const g of qc.filter(p=>p.group===d)){const p=document.createElement("button");p.type="button",p.className="component-link";const y=document.createElement("span");y.className="component-link-body";const M=document.createElement("strong");M.textContent=g.title;const _=document.createElement("small");_.textContent=g.description;const b=document.createElement("span");b.className="component-link-meta",b.textContent=`${g.count}  ›`,y.append(M,_),p.append(y,b),p.addEventListener("click",()=>{t=g.id,h(),e.scrollIntoView({block:"start"}),e.querySelector(".component-detail-heading h2")?.focus()}),x.append(p)}m.append(x),e.append(m)}}function u(f){const d=qc.find(M=>M.id===f),m=document.createElement("button");m.type="button",m.className="component-back",m.textContent="← Все компоненты",m.addEventListener("click",()=>{t=null,h(),e.scrollIntoView({block:"start"}),e.querySelector(".component-link")?.focus()});const x=document.createElement("div");x.className="component-detail-heading";const g=document.createElement("span");g.className="status-eyebrow",g.textContent=d.group;const p=n(d.title);p.tabIndex=-1;const y=document.createElement("p");if(y.textContent=d.description,x.append(g,p,y),e.append(m,x),f==="action"){const M=s("Кнопка действия");for(const[E,w]of[["Клавиатура","keyboard"],["DualSense","gamepad"],["Касание","touch"]]){const S=Xa();S.update("Подобрать",kt(i,"action"),w),S.element.disabled=!0,r(M,E,S.element)}for(const[E,w,S,v]of[["Копать · 1 из 3","Копать","tap",1/3],["Копать · 2 из 3","Копать","tap",2/3],["Грызть · 5 из 8","Грызи","repeat",5/8]]){const R=Xa();R.update(w,kt(i,"action"),"keyboard",{mode:S,progress:v}),R.element.disabled=!0,r(M,E,R.element)}const _=Xa();_.update("Ответ оставлен",kt(i,"action"),"keyboard",{mode:"done",progress:1}),_.element.disabled=!0,r(M,"Ответ отправлен",_.element);const b=s("Состояния","Подсказки используют назначенные клавиши и кнопки DualSense.");aE.forEach(E=>r(b,E.title,a(E)));const T=s("Жесты клавиши");for(const[E,w,S]of[["Одно нажатие","Подобрать","tap"],["Быстрые нажатия","Грызи","repeat"],["Удержание","Ответить","hold"]]){const v=Xa();v.update(w,kt(i,"action"),"keyboard",{mode:S}),v.element.disabled=!0,r(T,E,v.element)}}else if(f==="dialogue"){const M=s("Переписка");for(const[T,E]of[["Метка рядом","unread"],["Последнее письмо","reply"],["Ответ Майи","marked"]])r(M,T,a({nearby:null,mail:E}));for(const[T,E,w]of[["Шесть сообщений",17,"marked"],["Диалог завершён",18,"read"]]){const S=Pi(0,[E,0,0]);S.dogMail.stages[0]=w;const v=Hc();v.update(ra(S,0),kt(i,"action")),r(M,T,v.element)}const _=Xu(0);_.dogMail.stages[0]="read",_.dogMail.tasks[0]={task:Am["0:0"],baseline:0};const b=Hc();b.update(ra(_,0),kt(i,"action")),r(M,"Письмо с поручением",b.element)}else if(f==="speech"){const M=document.createElement("a");M.className="dialogue-preview-link",M.href=iE,M.target="_blank",M.rel="noopener",M.textContent="Сравнить движение реплик в игровой сцене",e.append(M);const _=s("Состояния");for(const[b,T]of[["Хозяин отстегнул поводок",Tn.release],["Хозяин заметил раскопки",Tn.dig],["Хозяин заметил валяние",Tn.roll],["Оклик хозяина",Tn.calling],["Майя успела съесть",Tn.late],["Столкновение с хозяином",Tn.bump],["Майя подошла спокойно","Иди ко мне, Маюша."]]){const E=G1();E.update(T),r(_,b,E.element)}}else if(f==="notice"){const M=s("Прогресс");for(const[E,w,S]of[["Начало",0,0],["Обнаружено",0,1],["Первое завершено",1,1],["Почти готово",2,3],["Всё исследовано",3,3]]){const v=zp(),R=Pi();R.search.sectors.forEach((C,I)=>{C.revealed=I<S,C.eaten=I<w}),v.updateEntries(Xc().update(R)),r(M,E,v.element)}const _=document.createElement("div");_.className="gallery-findings-example";const b=Kd(_),T=Pi();r(M,"Новая находка и список",_),b.update(T,[{id:1,kind:"pick",position:{x:0,z:0},heading:0}]);for(const[E,w,S]of[["Зумис · ожидание",!1,0],["Зумис · действует",!0,12],["Зумис · завершён",!0,0]]){const v=document.createElement("div");v.className="gallery-findings-example";const R=Kd(v),C=Pi();C.search.sectors[2].eaten=w,C.zoomiesRemaining=S,r(M,E,v),R.update(C,[{id:2,kind:w?"roll-finished":"roll",position:{x:0,z:0},heading:0},...w&&S===0?[{id:3,kind:"collect",position:{x:0,z:0},heading:0}]:[]])}}else if(f==="status"){const M=s("Состояния");for(const[C,I]of[["Прогулка","start"],["Поиск","search"],["Раскопки","found"],["Находки исследованы","done"],["Встреча у тропы","meeting"],["Возвращение","returning"]])r(M,C,l(I));const _=s("Пробная прогулка","Задания, очки и серия под риском.");for(const[C,I]of[["Начало прогулки",!1],["Идёт серия",!0]]){const k=Uo(1);I&&(Object.assign(k,{banked:140,pending:60,multiplier:3,series:3,excitement:.55}),k.wishes[0].done=!0);const z=Gc();z.update(k);const D=document.createElement("div");D.className="game-status",D.append(z.element);const B=Xu(1);B.mischief=k;const $=A1();$.update(B),r(_,`${C}: задания`,$.element),r(_,C,D)}const b=Vc();b.update(.6),r(_,"Мокрая после лужи",b.element);const T=Vc();T.update(0,{ready:!0,wiping:0}),r(_,"Ком грязи готов",T.element);const E=Vc();E.update(0,{ready:!1,wiping:.5}),r(_,"Хозяин оттирается",E.element);const w=Uo(1);Object.assign(w,{banked:140,pending:150,multiplier:5,series:5});const S=Gc();S.update(w);const v=document.createElement("div");v.className="game-status",v.append(S.element),r(_,"Полная серия",v);const R=s("Побег с поводка","Статус слева сверху: шкала перетягивания и что делать сейчас.");for(const[C,I,k,z]of[["Он отвлёкся",.6,0,"phone"],["Смотрит",.3,0,"watching"],["Проиграла, отдышаться",.35,2,"watching"]]){const D=Uo(1);D.hold={armed:!1,jerks:0,turn:0,turnAge:1,bearing:0,calm:3,pull:0,grip:I,tired:k,luck:!1};const B=Gc();B.update(D,0,z,!1,"keyboard","←"),r(R,C,B.ways)}}else if(f==="summary"){const M=s("Исходы");for(const[_,b,T]of[["Майя съела вкусняшку","eaten",0],["Хозяин забрал вкусняшку","taken",3]]){const E=Pi(T);E.treatOutcome=b;for(const S of E.search.sectors)S.revealed=S.eaten=!0,S.kind==="dig"&&(S.digs=Ln);b==="eaten"&&(E.dogMail.stages[0]="marked");const w=V1();w.update(E,Xc().update(E)),r(M,_,w.element)}}else if(f==="loading"){const M=document.createElement("div");M.className="gallery-loading-example",M.append(Dm()),r(s("Экран"),"Идём в парк",M)}else if(f==="scenes"){const M=s("Группы");for(const _ of Rm.slice(0,2))r(M,_.title,Cm([_],_.scenes[1].id).element)}else if(f==="minimap"){const M=s("Состояния");for(const[_,b,T]of[["Границы в начале","start",Math.PI],["Обнаружен сектор","sector",Math.PI/2],["Найдена точка","found",0],["Сектор завершён","done",-Math.PI/2],["Встреча у тропы","meeting",Math.PI],["Обратный путь","returning",0]]){const E=Pi(0,[],b==="start"||b==="meeting"||b==="returning"),w=E.search.sectors[2];b!=="start"&&(E.position={x:0,z:6}),E.heading=T,b!=="start"&&(w.discovered=!0,E.search.activeIndex=2),(b==="found"||b==="done")&&(w.revealed=!0,w.foundAt={...Hi[2].target}),w.eaten=b==="done",E.owner&&b!=="start"&&(E.search.sectors.forEach(v=>{v.discovered=v.eaten=!0}),E.owner.phase=b==="meeting"?"free":"returning");const S=Lm();r(M,_,S.element),Pm(S.canvas,E,void 0,b!=="start")}}else if(f==="controls"){const M=s("Варианты памятки");for(const[v,R]of[["Клавиатура","keyboard"],["DualSense","gamepad"],["Касание","touch"]]){const C=ru();C.update(R,i),r(M,v,C.element)}const _=Bp();_.open=!0,_.classList.add("pause-narrow");const b=ru();_.querySelector(".pause-content section").append(b.element),_.querySelector(".pause-findings").innerHTML="<li>✓ Ароматное место · Майя повалялась</li><li>○ Не исследовано</li><li>○ Не исследовано</li>";const T=_.querySelector(".pause-collection");T.textContent="Коллекция за все прогулки · 1 из 14",T.hidden=!1;const E=[..._.querySelectorAll(".pause-devices button")],w=v=>{b.update(v,i),E.forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.device===v)))};for(const v of E)v.addEventListener("click",()=>w(v.dataset.device));_.querySelectorAll("button:not(.pause-devices button)").forEach(v=>{v.disabled=!0}),w("keyboard"),r(M,"Пауза и находки",_);const S=s("Контекстное обучение");for(const[v,R]of[["Клавиатура","keyboard"],["DualSense","gamepad"],["Касание","touch"]])for(const[C,I]of[["Движение","move"],["Бег","run"],["Нюх","sniff"],["Белка","squirrel"]]){const k=k1();k.update(I,R,i),r(S,`${v} · ${C}`,k.element)}for(const[v,R]of[["Клавиатура","keyboard"],["DualSense","gamepad"],["Касание","touch"]])for(const[C,I]of[["Ходьба","move"],["Бег","sprint"]]){const k=B1();k.update(I,R,i),r(S,`Обучение · ${v} · ${C}`,k.element)}}else{const M=s("Кнопки"),b=document.querySelector(".actions").cloneNode(!0);b.querySelector("#reset")?.remove(),o(b),b.classList.add("component-actions-preview"),b.querySelectorAll("button").forEach(w=>{w.disabled=!0}),r(M,"Доступные действия",b);const T=s("Чем бить на арене","Кнопка сильного оружия зовёт, слабое бледнеет.");for(const w of Im)for(const[S,v]of[["","лежит"],["pressed","в зубах"]]){const R=document.createElement("div"),C=document.createElement("button");R.className="actions",R.append(C),Hs(w,C),C.type="button",C.disabled=!0,C.setAttribute("aria-label",qu[w].name),C.setAttribute("aria-pressed",String(S==="pressed")),r(T,`${qu[w].name}: ${v}`,R)}const E=s("Здоровье на арене","Сердце слева сверху: с каждым ударом уровень падает.");for(const[w,S]of[[$u,"Полное"],[4,"После двух ударов"],[2,"Мало: трещина и частый стук"],[1,"Последний кусочек"]]){const v=Z1($u);v.reset(w),v.update(w,0,!0),r(E,S,v.element)}}}function h(){e.replaceChildren(),t?u(t):c()}return h(),{refresh:h}}export{Zf as $,is as A,yt as B,IE as C,Cu as D,St as E,Qe as F,CE as G,bi as H,Hg as I,id as J,LE as K,Sf as L,Gt as M,yi as N,To as O,Yx as P,Kx as Q,$s as R,ri as S,Gm as T,Ig as U,pe as V,Gn as W,Yg as X,Qt as Y,b0 as Z,$g as _,O as a,ME as a$,ih as a0,Og as a1,jf as a2,Vs as a3,kE as a4,zE as a5,Bt as a6,Np as a7,us as a8,lt as a9,OE as aA,FE as aB,zx as aC,VE as aD,pu as aE,mE as aF,lE as aG,vE as aH,bE as aI,p0 as aJ,G1 as aK,Xa as aL,YE as aM,EE as aN,uE as aO,WE as aP,hE as aQ,_E as aR,sT as aS,xE as aT,dE as aU,$a as aV,SE as aW,yE as aX,pE as aY,kt as aZ,fE as a_,mf as aa,$t as ab,bo as ac,vp as ad,Jg as ae,mp as af,Du as ag,Qs as ah,Mo as ai,Dp as aj,DE as ak,ei as al,UE as am,un as an,cp as ao,_p as ap,tp as aq,Wm as ar,as,gn as at,Ip as au,Ti as av,ep as aw,NE as ax,Ya as ay,ln as az,Ze as b,GE as b0,An as b1,hf as b2,Ht as b3,pp as b4,wE as b5,np as b6,xp as b7,Mt as b8,it as b9,JE as bA,Eo as bB,rn as bC,Vt as bD,nT as bE,Z1 as bF,os as bG,gE as bH,z1 as bI,Gc as bJ,Vc as bK,A1 as bL,iT as bM,V1 as bN,Kd as bO,k1 as bP,B1 as bQ,$E as bR,qE as bS,d1 as bT,XE as bU,jE as bV,TE as bW,Xc as bX,ap as ba,zr as bb,zs as bc,u1 as bd,In as be,BE as bf,gp as bg,fp as bh,KE as bi,Ru as bj,PE as bk,$l as bl,Uc as bm,HE as bn,x0 as bo,Hc as bp,Rc as bq,D1 as br,ra as bs,U1 as bt,nE as bu,Q1 as bv,ZE as bw,tT as bx,QE as by,eT as bz,RE as c,A0 as d,C0 as e,_0 as f,je as g,Js as h,rs as i,jr as j,zt as k,Cn as l,xn as m,Cx as n,at as o,xt as p,bf as q,Ef as r,Tf as s,Af as t,Rf as u,wf as v,AE as w,ar as x,er as y,hn as z};
