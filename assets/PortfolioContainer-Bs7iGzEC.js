import{r as J,j as l,g as Rn,R as qt}from"./index-BUwbaSEv.js";const Fn="_header_1hhlt_1",zn="_brand_1hhlt_19",Dn="_brandMark_1hhlt_31",Gn="_nav_1hhlt_54",Bn="_navItem_1hhlt_62",Hn="_navLink_1hhlt_66",Wn="_active_1hhlt_82",qn="_menuIcon_1hhlt_87",Yn="_show_1hhlt_124",O={header:Fn,brand:zn,brandMark:Dn,nav:Gn,navItem:Bn,navLink:Hn,active:Wn,menuIcon:qn,show:Yn};function Un({currentPage:e,handlePageChange:t}){const[n,a]=J.useState(!1),r=["About","Portfolio","Resume","Contact","Travel"],s=()=>{a(i=>!i)},o=i=>{t(i),a(!1)};return l.jsxs("header",{className:O.header,children:[l.jsxs("a",{className:O.brand,href:"#about",onClick:()=>o("About"),children:[l.jsx("span",{className:O.brandMark,children:"BM"}),l.jsxs("span",{children:[l.jsx("strong",{children:"Brendan Morrissey"}),l.jsx("small",{children:"Software Developer"})]})]}),l.jsxs("button",{type:"button",className:O.menuIcon,onClick:s,"aria-controls":"primary-navigation","aria-expanded":n,"aria-label":"Toggle navigation",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{})]}),l.jsx("ul",{className:`${O.nav} ${n?O.show:""}`,children:r.map(i=>l.jsx("li",{className:O.navItem,children:l.jsx("a",{href:`#${i.toLowerCase()}`,onClick:()=>o(i),className:e===i?`${O.navLink} ${O.active}`:O.navLink,"aria-current":e===i?"page":void 0,children:i})},i))})]})}const ut="/React_Portfolio/assets/Brendan_Morrissey_Resume-Coqr4w0C.pdf",Vn="/React_Portfolio/assets/Brendan_Morrissey_Resume-BSEepAQu.png";function Jn(){return l.jsxs("div",{className:"resume-container",children:[l.jsxs("div",{className:"resume-actions",children:[l.jsx("a",{href:ut,target:"_blank",rel:"noopener noreferrer",children:"Open resume in a new tab"}),l.jsx("a",{href:ut,download:!0,children:"Download PDF"})]}),l.jsx("div",{className:"resume-pages","aria-label":"Brendan Morrissey resume",children:l.jsx("img",{className:"resume-page",src:Vn,alt:"Brendan Morrissey resume"})})]})}const $n="/React_Portfolio/assets/me-CiLkxGPK.jpg",Xn="/React_Portfolio/assets/MountainTop-Dja4NKE9.jpg",Kn="_aboutMe_nshsq_1",Qn="_hero_nshsq_6",Zn="_profileCard_nshsq_13",ea="_aboutMeContainer_nshsq_14",ta="_eyebrow_nshsq_28",na="_myPic_nshsq_52",aa="_jumbotron_nshsq_60",ra="_skillList_nshsq_87",sa="_linkRow_nshsq_106",z={aboutMe:Kn,hero:Qn,profileCard:Zn,aboutMeContainer:ea,eyebrow:ta,myPic:na,jumbotron:aa,skillList:ra,linkRow:sa},mt=()=>{};let Ze={},Yt={},Ut=null,Vt={mark:mt,measure:mt};try{typeof window<"u"&&(Ze=window),typeof document<"u"&&(Yt=document),typeof MutationObserver<"u"&&(Ut=MutationObserver),typeof performance<"u"&&(Vt=performance)}catch{}const{userAgent:dt=""}=Ze.navigator||{},q=Ze,g=Yt,ht=Ut,pe=Vt;q.document;const B=!!g.documentElement&&!!g.head&&typeof g.addEventListener=="function"&&typeof g.createElement=="function",Jt=~dt.indexOf("MSIE")||~dt.indexOf("Trident/");var b="classic",$t="duotone",j="sharp",E="sharp-duotone",oa=[b,$t,j,E],ia={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds"}},pt={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},la=["kit"],ca=/fa(s|r|l|t|d|b|k|kd|ss|sr|sl|st|sds)?[\-\ ]/,fa=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,ua={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},ma={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds"}},da={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds"}},ha={classic:["fas","far","fal","fat"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds"]},pa={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid"}},ga={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",duotone:"fad",brands:"fab"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds"}},Xt={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fad:"duotone","fa-duotone":"duotone",fab:"brands","fa-brands":"brands"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid"}},ba=["solid","regular","light","thin","duotone","brands"],Kt=[1,2,3,4,5,6,7,8,9,10],ya=Kt.concat([11,12,13,14,15,16,17,18,19,20]),se={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},va=[...Object.keys(ha),...ba,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",se.GROUP,se.SWAP_OPACITY,se.PRIMARY,se.SECONDARY].concat(Kt.map(e=>"".concat(e,"x"))).concat(ya.map(e=>"w-".concat(e))),xa={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},_a={kit:{"fa-kit":"fak"}},wa={kit:{fak:"fa-kit"}},gt={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}};const D="___FONT_AWESOME___",Re=16,Qt="fa",Zt="svg-inline--fa",K="data-fa-i2svg",Fe="data-fa-pseudo-element",ka="data-fa-pseudo-element-pending",et="data-prefix",tt="data-icon",bt="fontawesome-i2svg",Pa="async",Aa=["HTML","HEAD","STYLE","SCRIPT"],en=(()=>{try{return!0}catch{return!1}})(),tn=[b,j,E];function me(e){return new Proxy(e,{get(t,n){return n in t?t[n]:t[b]}})}const nn={...Xt};nn[b]={...Xt[b],...pt.kit,...pt["kit-duotone"]};const $=me(nn),ze={...ga};ze[b]={...ze[b],...gt.kit,...gt["kit-duotone"]};const fe=me(ze),De={...pa};De[b]={...De[b],...wa.kit};const X=me(De),Ge={...da};Ge[b]={...Ge[b],..._a.kit};const Na=me(Ge),ja=ca,an="fa-layers-text",Ea=fa,Ca={...ia};me(Ca);const Ta=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Ne=se,ne=new Set;Object.keys(fe[b]).map(ne.add.bind(ne));Object.keys(fe[j]).map(ne.add.bind(ne));Object.keys(fe[E]).map(ne.add.bind(ne));const Sa=[...la,...va],ie=q.FontAwesomeConfig||{};function Oa(e){var t=g.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function Ia(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}g&&typeof g.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(t=>{let[n,a]=t;const r=Ia(Oa(n));r!=null&&(ie[a]=r)});const rn={styleDefault:"solid",familyDefault:"classic",cssPrefix:Qt,replacementClass:Zt,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};ie.familyPrefix&&(ie.cssPrefix=ie.familyPrefix);const ae={...rn,...ie};ae.autoReplaceSvg||(ae.observeMutations=!1);const u={};Object.keys(rn).forEach(e=>{Object.defineProperty(u,e,{enumerable:!0,set:function(t){ae[e]=t,le.forEach(n=>n(u))},get:function(){return ae[e]}})});Object.defineProperty(u,"familyPrefix",{enumerable:!0,set:function(e){ae.cssPrefix=e,le.forEach(t=>t(u))},get:function(){return ae.cssPrefix}});q.FontAwesomeConfig=u;const le=[];function Ma(e){return le.push(e),()=>{le.splice(le.indexOf(e),1)}}const H=Re,M={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function La(e){if(!e||!B)return;const t=g.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;const n=g.head.childNodes;let a=null;for(let r=n.length-1;r>-1;r--){const s=n[r],o=(s.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(a=s)}return g.head.insertBefore(t,a),e}const Ra="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ue(){let e=12,t="";for(;e-- >0;)t+=Ra[Math.random()*62|0];return t}function re(e){const t=[];for(let n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function nt(e){return e.classList?re(e.classList):(e.getAttribute("class")||"").split(" ").filter(t=>t)}function sn(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Fa(e){return Object.keys(e||{}).reduce((t,n)=>t+"".concat(n,'="').concat(sn(e[n]),'" '),"").trim()}function _e(e){return Object.keys(e||{}).reduce((t,n)=>t+"".concat(n,": ").concat(e[n].trim(),";"),"")}function at(e){return e.size!==M.size||e.x!==M.x||e.y!==M.y||e.rotate!==M.rotate||e.flipX||e.flipY}function za(e){let{transform:t,containerWidth:n,iconWidth:a}=e;const r={transform:"translate(".concat(n/2," 256)")},s="translate(".concat(t.x*32,", ").concat(t.y*32,") "),o="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),i="rotate(".concat(t.rotate," 0 0)"),c={transform:"".concat(s," ").concat(o," ").concat(i)},f={transform:"translate(".concat(a/2*-1," -256)")};return{outer:r,inner:c,path:f}}function Da(e){let{transform:t,width:n=Re,height:a=Re,startCentered:r=!1}=e,s="";return r&&Jt?s+="translate(".concat(t.x/H-n/2,"em, ").concat(t.y/H-a/2,"em) "):r?s+="translate(calc(-50% + ".concat(t.x/H,"em), calc(-50% + ").concat(t.y/H,"em)) "):s+="translate(".concat(t.x/H,"em, ").concat(t.y/H,"em) "),s+="scale(".concat(t.size/H*(t.flipX?-1:1),", ").concat(t.size/H*(t.flipY?-1:1),") "),s+="rotate(".concat(t.rotate,"deg) "),s}var Ga=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.fad.fa-inverse,
.fa-duotone.fa-inverse {
  color: var(--fa-inverse, #fff);
}`;function on(){const e=Qt,t=Zt,n=u.cssPrefix,a=u.replacementClass;let r=Ga;if(n!==e||a!==t){const s=new RegExp("\\.".concat(e,"\\-"),"g"),o=new RegExp("\\--".concat(e,"\\-"),"g"),i=new RegExp("\\.".concat(t),"g");r=r.replace(s,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(i,".".concat(a))}return r}let yt=!1;function je(){u.autoAddCss&&!yt&&(La(on()),yt=!0)}var Ba={mixout(){return{dom:{css:on,insertCss:je}}},hooks(){return{beforeDOMElementCreation(){je()},beforeI2svg(){je()}}}};const G=q||{};G[D]||(G[D]={});G[D].styles||(G[D].styles={});G[D].hooks||(G[D].hooks={});G[D].shims||(G[D].shims=[]);var L=G[D];const ln=[],cn=function(){g.removeEventListener("DOMContentLoaded",cn),ye=1,ln.map(e=>e())};let ye=!1;B&&(ye=(g.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(g.readyState),ye||g.addEventListener("DOMContentLoaded",cn));function Ha(e){B&&(ye?setTimeout(e,0):ln.push(e))}function de(e){const{tag:t,attributes:n={},children:a=[]}=e;return typeof e=="string"?sn(e):"<".concat(t," ").concat(Fa(n),">").concat(a.map(de).join(""),"</").concat(t,">")}function vt(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var Ee=function(t,n,a,r){var s=Object.keys(t),o=s.length,i=n,c,f,m;for(a===void 0?(c=1,m=t[s[0]]):(c=0,m=a);c<o;c++)f=s[c],m=i(m,t[f],f,t);return m};function Wa(e){const t=[];let n=0;const a=e.length;for(;n<a;){const r=e.charCodeAt(n++);if(r>=55296&&r<=56319&&n<a){const s=e.charCodeAt(n++);(s&64512)==56320?t.push(((r&1023)<<10)+(s&1023)+65536):(t.push(r),n--)}else t.push(r)}return t}function Be(e){const t=Wa(e);return t.length===1?t[0].toString(16):null}function qa(e,t){const n=e.length;let a=e.charCodeAt(t),r;return a>=55296&&a<=56319&&n>t+1&&(r=e.charCodeAt(t+1),r>=56320&&r<=57343)?(a-55296)*1024+r-56320+65536:a}function xt(e){return Object.keys(e).reduce((t,n)=>{const a=e[n];return!!a.icon?t[a.iconName]=a.icon:t[n]=a,t},{})}function He(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const{skipHooks:a=!1}=n,r=xt(t);typeof L.hooks.addPack=="function"&&!a?L.hooks.addPack(e,xt(t)):L.styles[e]={...L.styles[e]||{},...r},e==="fas"&&He("fa",t)}const{styles:V,shims:Ya}=L,Ua={[b]:Object.values(X[b]),[j]:Object.values(X[j]),[E]:Object.values(X[E])};let rt=null,fn={},un={},mn={},dn={},hn={};const Va={[b]:Object.keys($[b]),[j]:Object.keys($[j]),[E]:Object.keys($[E])};function Ja(e){return~Sa.indexOf(e)}function $a(e,t){const n=t.split("-"),a=n[0],r=n.slice(1).join("-");return a===e&&r!==""&&!Ja(r)?r:null}const pn=()=>{const e=a=>Ee(V,(r,s,o)=>(r[o]=Ee(s,a,{}),r),{});fn=e((a,r,s)=>(r[3]&&(a[r[3]]=s),r[2]&&r[2].filter(i=>typeof i=="number").forEach(i=>{a[i.toString(16)]=s}),a)),un=e((a,r,s)=>(a[s]=s,r[2]&&r[2].filter(i=>typeof i=="string").forEach(i=>{a[i]=s}),a)),hn=e((a,r,s)=>{const o=r[2];return a[s]=s,o.forEach(i=>{a[i]=s}),a});const t="far"in V||u.autoFetchSvg,n=Ee(Ya,(a,r)=>{const s=r[0];let o=r[1];const i=r[2];return o==="far"&&!t&&(o="fas"),typeof s=="string"&&(a.names[s]={prefix:o,iconName:i}),typeof s=="number"&&(a.unicodes[s.toString(16)]={prefix:o,iconName:i}),a},{names:{},unicodes:{}});mn=n.names,dn=n.unicodes,rt=we(u.styleDefault,{family:u.familyDefault})};Ma(e=>{rt=we(e.styleDefault,{family:u.familyDefault})});pn();function st(e,t){return(fn[e]||{})[t]}function Xa(e,t){return(un[e]||{})[t]}function W(e,t){return(hn[e]||{})[t]}function gn(e){return mn[e]||{prefix:null,iconName:null}}function Ka(e){const t=dn[e],n=st("fas",e);return t||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function Y(){return rt}const ot=()=>({prefix:null,iconName:null,rest:[]});function we(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{family:n=b}=t,a=$[n][e],r=fe[n][e]||fe[n][a],s=e in L.styles?e:null;return r||s||null}const Qa={[b]:Object.keys(X[b]),[j]:Object.keys(X[j]),[E]:Object.keys(X[E])};function ke(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{skipLookups:n=!1}=t,a={[b]:"".concat(u.cssPrefix,"-").concat(b),[j]:"".concat(u.cssPrefix,"-").concat(j),[E]:"".concat(u.cssPrefix,"-").concat(E)};let r=null,s=b;const o=oa.filter(c=>c!==$t);o.forEach(c=>{(e.includes(a[c])||e.some(f=>Qa[c].includes(f)))&&(s=c)});const i=e.reduce((c,f)=>{const m=$a(u.cssPrefix,f);if(V[f]?(f=Ua[s].includes(f)?Na[s][f]:f,r=f,c.prefix=f):Va[s].indexOf(f)>-1?(r=f,c.prefix=we(f,{family:s})):m?c.iconName=m:f!==u.replacementClass&&!o.some(d=>f===a[d])&&c.rest.push(f),!n&&c.prefix&&c.iconName){const d=r==="fa"?gn(c.iconName):{},h=W(c.prefix,c.iconName);d.prefix&&(r=null),c.iconName=d.iconName||h||c.iconName,c.prefix=d.prefix||c.prefix,c.prefix==="far"&&!V.far&&V.fas&&!u.autoFetchSvg&&(c.prefix="fas")}return c},ot());return(e.includes("fa-brands")||e.includes("fab"))&&(i.prefix="fab"),(e.includes("fa-duotone")||e.includes("fad"))&&(i.prefix="fad"),!i.prefix&&s===j&&(V.fass||u.autoFetchSvg)&&(i.prefix="fass",i.iconName=W(i.prefix,i.iconName)||i.iconName),!i.prefix&&s===E&&(V.fasds||u.autoFetchSvg)&&(i.prefix="fasds",i.iconName=W(i.prefix,i.iconName)||i.iconName),(i.prefix==="fa"||r==="fa")&&(i.prefix=Y()||"fas"),i}class Za{constructor(){this.definitions={}}add(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];const r=n.reduce(this._pullDefinitions,{});Object.keys(r).forEach(s=>{this.definitions[s]={...this.definitions[s]||{},...r[s]},He(s,r[s]);const o=X[b][s];o&&He(o,r[s]),pn()})}reset(){this.definitions={}}_pullDefinitions(t,n){const a=n.prefix&&n.iconName&&n.icon?{0:n}:n;return Object.keys(a).map(r=>{const{prefix:s,iconName:o,icon:i}=a[r],c=i[2];t[s]||(t[s]={}),c.length>0&&c.forEach(f=>{typeof f=="string"&&(t[s][f]=i)}),t[s][o]=i}),t}}let _t=[],Z={};const te={},er=Object.keys(te);function tr(e,t){let{mixoutsTo:n}=t;return _t=e,Z={},Object.keys(te).forEach(a=>{er.indexOf(a)===-1&&delete te[a]}),_t.forEach(a=>{const r=a.mixout?a.mixout():{};if(Object.keys(r).forEach(s=>{typeof r[s]=="function"&&(n[s]=r[s]),typeof r[s]=="object"&&Object.keys(r[s]).forEach(o=>{n[s]||(n[s]={}),n[s][o]=r[s][o]})}),a.hooks){const s=a.hooks();Object.keys(s).forEach(o=>{Z[o]||(Z[o]=[]),Z[o].push(s[o])})}a.provides&&a.provides(te)}),n}function We(e,t){for(var n=arguments.length,a=new Array(n>2?n-2:0),r=2;r<n;r++)a[r-2]=arguments[r];return(Z[e]||[]).forEach(o=>{t=o.apply(null,[t,...a])}),t}function Q(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),a=1;a<t;a++)n[a-1]=arguments[a];(Z[e]||[]).forEach(s=>{s.apply(null,n)})}function U(){const e=arguments[0],t=Array.prototype.slice.call(arguments,1);return te[e]?te[e].apply(null,t):void 0}function qe(e){e.prefix==="fa"&&(e.prefix="fas");let{iconName:t}=e;const n=e.prefix||Y();if(t)return t=W(n,t)||t,vt(bn.definitions,n,t)||vt(L.styles,n,t)}const bn=new Za,nr=()=>{u.autoReplaceSvg=!1,u.observeMutations=!1,Q("noAuto")},ar={i2svg:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return B?(Q("beforeI2svg",e),U("pseudoElements2svg",e),U("i2svg",e)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:t}=e;u.autoReplaceSvg===!1&&(u.autoReplaceSvg=!0),u.observeMutations=!0,Ha(()=>{sr({autoReplaceSvgRoot:t}),Q("watch",e)})}},rr={icon:e=>{if(e===null)return null;if(typeof e=="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:W(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){const t=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],n=we(e[0]);return{prefix:n,iconName:W(n,t)||t}}if(typeof e=="string"&&(e.indexOf("".concat(u.cssPrefix,"-"))>-1||e.match(ja))){const t=ke(e.split(" "),{skipLookups:!0});return{prefix:t.prefix||Y(),iconName:W(t.prefix,t.iconName)||t.iconName}}if(typeof e=="string"){const t=Y();return{prefix:t,iconName:W(t,e)||e}}}},C={noAuto:nr,config:u,dom:ar,parse:rr,library:bn,findIconDefinition:qe,toHtml:de},sr=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const{autoReplaceSvgRoot:t=g}=e;(Object.keys(L.styles).length>0||u.autoFetchSvg)&&B&&u.autoReplaceSvg&&C.dom.i2svg({node:t})};function Pe(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(n=>de(n))}}),Object.defineProperty(e,"node",{get:function(){if(!B)return;const n=g.createElement("div");return n.innerHTML=e.html,n.children}}),e}function or(e){let{children:t,main:n,mask:a,attributes:r,styles:s,transform:o}=e;if(at(o)&&n.found&&!a.found){const{width:i,height:c}=n,f={x:i/c/2,y:.5};r.style=_e({...s,"transform-origin":"".concat(f.x+o.x/16,"em ").concat(f.y+o.y/16,"em")})}return[{tag:"svg",attributes:r,children:t}]}function ir(e){let{prefix:t,iconName:n,children:a,attributes:r,symbol:s}=e;const o=s===!0?"".concat(t,"-").concat(u.cssPrefix,"-").concat(n):s;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:{...r,id:o},children:a}]}]}function it(e){const{icons:{main:t,mask:n},prefix:a,iconName:r,transform:s,symbol:o,title:i,maskId:c,titleId:f,extra:m,watchable:d=!1}=e,{width:h,height:v}=n.found?n:t,N=a==="fak",T=[u.replacementClass,r?"".concat(u.cssPrefix,"-").concat(r):""].filter(S=>m.classes.indexOf(S)===-1).filter(S=>S!==""||!!S).concat(m.classes).join(" ");let y={children:[],attributes:{...m.attributes,"data-prefix":a,"data-icon":r,class:T,role:m.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(h," ").concat(v)}};const w=N&&!~m.classes.indexOf("fa-fw")?{width:"".concat(h/v*16*.0625,"em")}:{};d&&(y.attributes[K]=""),i&&(y.children.push({tag:"title",attributes:{id:y.attributes["aria-labelledby"]||"title-".concat(f||ue())},children:[i]}),delete y.attributes.title);const x={...y,prefix:a,iconName:r,main:t,mask:n,maskId:c,transform:s,symbol:o,styles:{...w,...m.styles}},{children:A,attributes:F}=n.found&&t.found?U("generateAbstractMask",x)||{children:[],attributes:{}}:U("generateAbstractIcon",x)||{children:[],attributes:{}};return x.children=A,x.attributes=F,o?ir(x):or(x)}function wt(e){const{content:t,width:n,height:a,transform:r,title:s,extra:o,watchable:i=!1}=e,c={...o.attributes,...s?{title:s}:{},class:o.classes.join(" ")};i&&(c[K]="");const f={...o.styles};at(r)&&(f.transform=Da({transform:r,startCentered:!0,width:n,height:a}),f["-webkit-transform"]=f.transform);const m=_e(f);m.length>0&&(c.style=m);const d=[];return d.push({tag:"span",attributes:c,children:[t]}),s&&d.push({tag:"span",attributes:{class:"sr-only"},children:[s]}),d}function lr(e){const{content:t,title:n,extra:a}=e,r={...a.attributes,...n?{title:n}:{},class:a.classes.join(" ")},s=_e(a.styles);s.length>0&&(r.style=s);const o=[];return o.push({tag:"span",attributes:r,children:[t]}),n&&o.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),o}const{styles:Ce}=L;function Ye(e){const t=e[0],n=e[1],[a]=e.slice(4);let r=null;return Array.isArray(a)?r={tag:"g",attributes:{class:"".concat(u.cssPrefix,"-").concat(Ne.GROUP)},children:[{tag:"path",attributes:{class:"".concat(u.cssPrefix,"-").concat(Ne.SECONDARY),fill:"currentColor",d:a[0]}},{tag:"path",attributes:{class:"".concat(u.cssPrefix,"-").concat(Ne.PRIMARY),fill:"currentColor",d:a[1]}}]}:r={tag:"path",attributes:{fill:"currentColor",d:a}},{found:!0,width:t,height:n,icon:r}}const cr={found:!1,width:512,height:512};function fr(e,t){!en&&!u.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function Ue(e,t){let n=t;return t==="fa"&&u.styleDefault!==null&&(t=Y()),new Promise((a,r)=>{if(n==="fa"){const s=gn(e)||{};e=s.iconName||e,t=s.prefix||t}if(e&&t&&Ce[t]&&Ce[t][e]){const s=Ce[t][e];return a(Ye(s))}fr(e,t),a({...cr,icon:u.showMissingIcons&&e?U("missingIconAbstract")||{}:{}})})}const kt=()=>{},Ve=u.measurePerformance&&pe&&pe.mark&&pe.measure?pe:{mark:kt,measure:kt},oe='FA "6.6.0"',ur=e=>(Ve.mark("".concat(oe," ").concat(e," begins")),()=>yn(e)),yn=e=>{Ve.mark("".concat(oe," ").concat(e," ends")),Ve.measure("".concat(oe," ").concat(e),"".concat(oe," ").concat(e," begins"),"".concat(oe," ").concat(e," ends"))};var lt={begin:ur,end:yn};const ge=()=>{};function Pt(e){return typeof(e.getAttribute?e.getAttribute(K):null)=="string"}function mr(e){const t=e.getAttribute?e.getAttribute(et):null,n=e.getAttribute?e.getAttribute(tt):null;return t&&n}function dr(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(u.replacementClass)}function hr(){return u.autoReplaceSvg===!0?be.replace:be[u.autoReplaceSvg]||be.replace}function pr(e){return g.createElementNS("http://www.w3.org/2000/svg",e)}function gr(e){return g.createElement(e)}function vn(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{ceFn:n=e.tag==="svg"?pr:gr}=t;if(typeof e=="string")return g.createTextNode(e);const a=n(e.tag);return Object.keys(e.attributes||[]).forEach(function(s){a.setAttribute(s,e.attributes[s])}),(e.children||[]).forEach(function(s){a.appendChild(vn(s,{ceFn:n}))}),a}function br(e){let t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}const be={replace:function(e){const t=e[0];if(t.parentNode)if(e[1].forEach(n=>{t.parentNode.insertBefore(vn(n),t)}),t.getAttribute(K)===null&&u.keepOriginalSource){let n=g.createComment(br(t));t.parentNode.replaceChild(n,t)}else t.remove()},nest:function(e){const t=e[0],n=e[1];if(~nt(t).indexOf(u.replacementClass))return be.replace(e);const a=new RegExp("".concat(u.cssPrefix,"-.*"));if(delete n[0].attributes.id,n[0].attributes.class){const s=n[0].attributes.class.split(" ").reduce((o,i)=>(i===u.replacementClass||i.match(a)?o.toSvg.push(i):o.toNode.push(i),o),{toNode:[],toSvg:[]});n[0].attributes.class=s.toSvg.join(" "),s.toNode.length===0?t.removeAttribute("class"):t.setAttribute("class",s.toNode.join(" "))}const r=n.map(s=>de(s)).join(`
`);t.setAttribute(K,""),t.innerHTML=r}};function At(e){e()}function xn(e,t){const n=typeof t=="function"?t:ge;if(e.length===0)n();else{let a=At;u.mutateApproach===Pa&&(a=q.requestAnimationFrame||At),a(()=>{const r=hr(),s=lt.begin("mutate");e.map(r),s(),n()})}}let ct=!1;function _n(){ct=!0}function Je(){ct=!1}let ve=null;function Nt(e){if(!ht||!u.observeMutations)return;const{treeCallback:t=ge,nodeCallback:n=ge,pseudoElementsCallback:a=ge,observeMutationsRoot:r=g}=e;ve=new ht(s=>{if(ct)return;const o=Y();re(s).forEach(i=>{if(i.type==="childList"&&i.addedNodes.length>0&&!Pt(i.addedNodes[0])&&(u.searchPseudoElements&&a(i.target),t(i.target)),i.type==="attributes"&&i.target.parentNode&&u.searchPseudoElements&&a(i.target.parentNode),i.type==="attributes"&&Pt(i.target)&&~Ta.indexOf(i.attributeName))if(i.attributeName==="class"&&mr(i.target)){const{prefix:c,iconName:f}=ke(nt(i.target));i.target.setAttribute(et,c||o),f&&i.target.setAttribute(tt,f)}else dr(i.target)&&n(i.target)})}),B&&ve.observe(r,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function yr(){ve&&ve.disconnect()}function vr(e){const t=e.getAttribute("style");let n=[];return t&&(n=t.split(";").reduce((a,r)=>{const s=r.split(":"),o=s[0],i=s.slice(1);return o&&i.length>0&&(a[o]=i.join(":").trim()),a},{})),n}function xr(e){const t=e.getAttribute("data-prefix"),n=e.getAttribute("data-icon"),a=e.innerText!==void 0?e.innerText.trim():"";let r=ke(nt(e));return r.prefix||(r.prefix=Y()),t&&n&&(r.prefix=t,r.iconName=n),r.iconName&&r.prefix||(r.prefix&&a.length>0&&(r.iconName=Xa(r.prefix,e.innerText)||st(r.prefix,Be(e.innerText))),!r.iconName&&u.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=e.firstChild.data)),r}function _r(e){const t=re(e.attributes).reduce((r,s)=>(r.name!=="class"&&r.name!=="style"&&(r[s.name]=s.value),r),{}),n=e.getAttribute("title"),a=e.getAttribute("data-fa-title-id");return u.autoA11y&&(n?t["aria-labelledby"]="".concat(u.replacementClass,"-title-").concat(a||ue()):(t["aria-hidden"]="true",t.focusable="false")),t}function wr(){return{iconName:null,title:null,titleId:null,prefix:null,transform:M,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function jt(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0};const{iconName:n,prefix:a,rest:r}=xr(e),s=_r(e),o=We("parseNodeAttributes",{},e);let i=t.styleParser?vr(e):[];return{iconName:n,title:e.getAttribute("title"),titleId:e.getAttribute("data-fa-title-id"),prefix:a,transform:M,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:i,attributes:s},...o}}const{styles:kr}=L;function wn(e){const t=u.autoReplaceSvg==="nest"?jt(e,{styleParser:!1}):jt(e);return~t.extra.classes.indexOf(an)?U("generateLayersText",e,t):U("generateSvgReplacementMutation",e,t)}let R=new Set;tn.map(e=>{R.add("fa-".concat(e))});Object.keys($[b]).map(R.add.bind(R));Object.keys($[j]).map(R.add.bind(R));Object.keys($[E]).map(R.add.bind(R));R=[...R];function Et(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!B)return Promise.resolve();const n=g.documentElement.classList,a=m=>n.add("".concat(bt,"-").concat(m)),r=m=>n.remove("".concat(bt,"-").concat(m)),s=u.autoFetchSvg?R:tn.map(m=>"fa-".concat(m)).concat(Object.keys(kr));s.includes("fa")||s.push("fa");const o=[".".concat(an,":not([").concat(K,"])")].concat(s.map(m=>".".concat(m,":not([").concat(K,"])"))).join(", ");if(o.length===0)return Promise.resolve();let i=[];try{i=re(e.querySelectorAll(o))}catch{}if(i.length>0)a("pending"),r("complete");else return Promise.resolve();const c=lt.begin("onTree"),f=i.reduce((m,d)=>{try{const h=wn(d);h&&m.push(h)}catch(h){en||h.name==="MissingIcon"&&console.error(h)}return m},[]);return new Promise((m,d)=>{Promise.all(f).then(h=>{xn(h,()=>{a("active"),a("complete"),r("pending"),typeof t=="function"&&t(),c(),m()})}).catch(h=>{c(),d(h)})})}function Pr(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;wn(e).then(n=>{n&&xn([n],t)})}function Ar(e){return function(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const a=(t||{}).icon?t:qe(t||{});let{mask:r}=n;return r&&(r=(r||{}).icon?r:qe(r||{})),e(a,{...n,mask:r})}}const Nr=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=M,symbol:a=!1,mask:r=null,maskId:s=null,title:o=null,titleId:i=null,classes:c=[],attributes:f={},styles:m={}}=t;if(!e)return;const{prefix:d,iconName:h,icon:v}=e;return Pe({type:"icon",...e},()=>(Q("beforeDOMElementCreation",{iconDefinition:e,params:t}),u.autoA11y&&(o?f["aria-labelledby"]="".concat(u.replacementClass,"-title-").concat(i||ue()):(f["aria-hidden"]="true",f.focusable="false")),it({icons:{main:Ye(v),mask:r?Ye(r.icon):{found:!1,width:null,height:null,icon:{}}},prefix:d,iconName:h,transform:{...M,...n},symbol:a,title:o,maskId:s,titleId:i,extra:{attributes:f,styles:m,classes:c}})))};var jr={mixout(){return{icon:Ar(Nr)}},hooks(){return{mutationObserverCallbacks(e){return e.treeCallback=Et,e.nodeCallback=Pr,e}}},provides(e){e.i2svg=function(t){const{node:n=g,callback:a=()=>{}}=t;return Et(n,a)},e.generateSvgReplacementMutation=function(t,n){const{iconName:a,title:r,titleId:s,prefix:o,transform:i,symbol:c,mask:f,maskId:m,extra:d}=n;return new Promise((h,v)=>{Promise.all([Ue(a,o),f.iconName?Ue(f.iconName,f.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(N=>{let[T,y]=N;h([t,it({icons:{main:T,mask:y},prefix:o,iconName:a,transform:i,symbol:c,maskId:m,title:r,titleId:s,extra:d,watchable:!0})])}).catch(v)})},e.generateAbstractIcon=function(t){let{children:n,attributes:a,main:r,transform:s,styles:o}=t;const i=_e(o);i.length>0&&(a.style=i);let c;return at(s)&&(c=U("generateAbstractTransformGrouping",{main:r,transform:s,containerWidth:r.width,iconWidth:r.width})),n.push(c||r.icon),{children:n,attributes:a}}}},Er={mixout(){return{layer(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{classes:n=[]}=t;return Pe({type:"layer"},()=>{Q("beforeDOMElementCreation",{assembler:e,params:t});let a=[];return e(r=>{Array.isArray(r)?r.map(s=>{a=a.concat(s.abstract)}):a=a.concat(r.abstract)}),[{tag:"span",attributes:{class:["".concat(u.cssPrefix,"-layers"),...n].join(" ")},children:a}]})}}}},Cr={mixout(){return{counter(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{title:n=null,classes:a=[],attributes:r={},styles:s={}}=t;return Pe({type:"counter",content:e},()=>(Q("beforeDOMElementCreation",{content:e,params:t}),lr({content:e.toString(),title:n,extra:{attributes:r,styles:s,classes:["".concat(u.cssPrefix,"-layers-counter"),...a]}})))}}}},Tr={mixout(){return{text(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{transform:n=M,title:a=null,classes:r=[],attributes:s={},styles:o={}}=t;return Pe({type:"text",content:e},()=>(Q("beforeDOMElementCreation",{content:e,params:t}),wt({content:e,transform:{...M,...n},title:a,extra:{attributes:s,styles:o,classes:["".concat(u.cssPrefix,"-layers-text"),...r]}})))}}},provides(e){e.generateLayersText=function(t,n){const{title:a,transform:r,extra:s}=n;let o=null,i=null;if(Jt){const c=parseInt(getComputedStyle(t).fontSize,10),f=t.getBoundingClientRect();o=f.width/c,i=f.height/c}return u.autoA11y&&!a&&(s.attributes["aria-hidden"]="true"),Promise.resolve([t,wt({content:t.innerHTML,width:o,height:i,transform:r,title:a,extra:s,watchable:!0})])}}};const Sr=new RegExp('"',"ug"),Ct=[1105920,1112319],Tt={FontAwesome:{normal:"fas",400:"fas"},...ma,...ua,...xa},$e=Object.keys(Tt).reduce((e,t)=>(e[t.toLowerCase()]=Tt[t],e),{}),Or=Object.keys($e).reduce((e,t)=>{const n=$e[t];return e[t]=n[900]||[...Object.entries(n)][0][1],e},{});function Ir(e){const t=e.replace(Sr,""),n=qa(t,0),a=n>=Ct[0]&&n<=Ct[1],r=t.length===2?t[0]===t[1]:!1;return{value:Be(r?t[0]:t),isSecondary:a||r}}function Mr(e,t){const n=e.replace(/^['"]|['"]$/g,"").toLowerCase(),a=parseInt(t),r=isNaN(a)?"normal":a;return($e[n]||{})[r]||Or[n]}function St(e,t){const n="".concat(ka).concat(t.replace(":","-"));return new Promise((a,r)=>{if(e.getAttribute(n)!==null)return a();const o=re(e.children).filter(h=>h.getAttribute(Fe)===t)[0],i=q.getComputedStyle(e,t),c=i.getPropertyValue("font-family"),f=c.match(Ea),m=i.getPropertyValue("font-weight"),d=i.getPropertyValue("content");if(o&&!f)return e.removeChild(o),a();if(f&&d!=="none"&&d!==""){const h=i.getPropertyValue("content");let v=Mr(c,m);const{value:N,isSecondary:T}=Ir(h),y=f[0].startsWith("FontAwesome");let w=st(v,N),x=w;if(y){const A=Ka(N);A.iconName&&A.prefix&&(w=A.iconName,v=A.prefix)}if(w&&!T&&(!o||o.getAttribute(et)!==v||o.getAttribute(tt)!==x)){e.setAttribute(n,x),o&&e.removeChild(o);const A=wr(),{extra:F}=A;F.attributes[Fe]=t,Ue(w,v).then(S=>{const Mn=it({...A,icons:{main:S,mask:ot()},prefix:v,iconName:x,extra:F,watchable:!0}),Ae=g.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(Ae,e.firstChild):e.appendChild(Ae),Ae.outerHTML=Mn.map(Ln=>de(Ln)).join(`
`),e.removeAttribute(n),a()}).catch(r)}else a()}else a()})}function Lr(e){return Promise.all([St(e,"::before"),St(e,"::after")])}function Rr(e){return e.parentNode!==document.head&&!~Aa.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(Fe)&&(!e.parentNode||e.parentNode.tagName!=="svg")}function Ot(e){if(B)return new Promise((t,n)=>{const a=re(e.querySelectorAll("*")).filter(Rr).map(Lr),r=lt.begin("searchPseudoElements");_n(),Promise.all(a).then(()=>{r(),Je(),t()}).catch(()=>{r(),Je(),n()})})}var Fr={hooks(){return{mutationObserverCallbacks(e){return e.pseudoElementsCallback=Ot,e}}},provides(e){e.pseudoElements2svg=function(t){const{node:n=g}=t;u.searchPseudoElements&&Ot(n)}}};let It=!1;var zr={mixout(){return{dom:{unwatch(){_n(),It=!0}}}},hooks(){return{bootstrap(){Nt(We("mutationObserverCallbacks",{}))},noAuto(){yr()},watch(e){const{observeMutationsRoot:t}=e;It?Je():Nt(We("mutationObserverCallbacks",{observeMutationsRoot:t}))}}}};const Mt=e=>{let t={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce((n,a)=>{const r=a.toLowerCase().split("-"),s=r[0];let o=r.slice(1).join("-");if(s&&o==="h")return n.flipX=!0,n;if(s&&o==="v")return n.flipY=!0,n;if(o=parseFloat(o),isNaN(o))return n;switch(s){case"grow":n.size=n.size+o;break;case"shrink":n.size=n.size-o;break;case"left":n.x=n.x-o;break;case"right":n.x=n.x+o;break;case"up":n.y=n.y-o;break;case"down":n.y=n.y+o;break;case"rotate":n.rotate=n.rotate+o;break}return n},t)};var Dr={mixout(){return{parse:{transform:e=>Mt(e)}}},hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-transform");return n&&(e.transform=Mt(n)),e}}},provides(e){e.generateAbstractTransformGrouping=function(t){let{main:n,transform:a,containerWidth:r,iconWidth:s}=t;const o={transform:"translate(".concat(r/2," 256)")},i="translate(".concat(a.x*32,", ").concat(a.y*32,") "),c="scale(".concat(a.size/16*(a.flipX?-1:1),", ").concat(a.size/16*(a.flipY?-1:1),") "),f="rotate(".concat(a.rotate," 0 0)"),m={transform:"".concat(i," ").concat(c," ").concat(f)},d={transform:"translate(".concat(s/2*-1," -256)")},h={outer:o,inner:m,path:d};return{tag:"g",attributes:{...h.outer},children:[{tag:"g",attributes:{...h.inner},children:[{tag:n.icon.tag,children:n.icon.children,attributes:{...n.icon.attributes,...h.path}}]}]}}}};const Te={x:0,y:0,width:"100%",height:"100%"};function Lt(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function Gr(e){return e.tag==="g"?e.children:[e]}var Br={hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-mask"),a=n?ke(n.split(" ").map(r=>r.trim())):ot();return a.prefix||(a.prefix=Y()),e.mask=a,e.maskId=t.getAttribute("data-fa-mask-id"),e}}},provides(e){e.generateAbstractMask=function(t){let{children:n,attributes:a,main:r,mask:s,maskId:o,transform:i}=t;const{width:c,icon:f}=r,{width:m,icon:d}=s,h=za({transform:i,containerWidth:m,iconWidth:c}),v={tag:"rect",attributes:{...Te,fill:"white"}},N=f.children?{children:f.children.map(Lt)}:{},T={tag:"g",attributes:{...h.inner},children:[Lt({tag:f.tag,attributes:{...f.attributes,...h.path},...N})]},y={tag:"g",attributes:{...h.outer},children:[T]},w="mask-".concat(o||ue()),x="clip-".concat(o||ue()),A={tag:"mask",attributes:{...Te,id:w,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"},children:[v,y]},F={tag:"defs",children:[{tag:"clipPath",attributes:{id:x},children:Gr(d)},A]};return n.push(F,{tag:"rect",attributes:{fill:"currentColor","clip-path":"url(#".concat(x,")"),mask:"url(#".concat(w,")"),...Te}}),{children:n,attributes:a}}}},Hr={provides(e){let t=!1;q.matchMedia&&(t=q.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){const n=[],a={fill:"currentColor"},r={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};n.push({tag:"path",attributes:{...a,d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"}});const s={...r,attributeName:"opacity"},o={tag:"circle",attributes:{...a,cx:"256",cy:"364",r:"28"},children:[]};return t||o.children.push({tag:"animate",attributes:{...r,attributeName:"r",values:"28;14;28;28;14;28;"}},{tag:"animate",attributes:{...s,values:"1;0;1;1;0;1;"}}),n.push(o),n.push({tag:"path",attributes:{...a,opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"},children:t?[]:[{tag:"animate",attributes:{...s,values:"1;0;0;0;0;1;"}}]}),t||n.push({tag:"path",attributes:{...a,opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"},children:[{tag:"animate",attributes:{...s,values:"0;0;1;1;0;0;"}}]}),{tag:"g",attributes:{class:"missing"},children:n}}}},Wr={hooks(){return{parseNodeAttributes(e,t){const n=t.getAttribute("data-fa-symbol"),a=n===null?!1:n===""?!0:n;return e.symbol=a,e}}}},qr=[Ba,jr,Er,Cr,Tr,Fr,zr,Dr,Br,Hr,Wr];tr(qr,{mixoutsTo:C});C.noAuto;C.config;C.library;C.dom;const Xe=C.parse;C.findIconDefinition;C.toHtml;const Yr=C.icon;C.layer;C.text;C.counter;var Se={exports:{}},Oe,Rt;function Ur(){if(Rt)return Oe;Rt=1;var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Oe=e,Oe}var Ie,Ft;function Vr(){if(Ft)return Ie;Ft=1;var e=Ur();function t(){}function n(){}return n.resetWarningCache=t,Ie=function(){function a(o,i,c,f,m,d){if(d!==e){var h=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw h.name="Invariant Violation",h}}a.isRequired=a;function r(){return a}var s={array:a,bigint:a,bool:a,func:a,number:a,object:a,string:a,symbol:a,any:a,arrayOf:r,element:a,elementType:a,instanceOf:r,node:a,objectOf:r,oneOf:r,oneOfType:r,shape:r,exact:r,checkPropTypes:n,resetWarningCache:t};return s.PropTypes=s,s},Ie}var zt;function Jr(){return zt||(zt=1,Se.exports=Vr()()),Se.exports}var $r=Jr();const p=Rn($r);function Dt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,a)}return n}function I(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Dt(Object(n),!0).forEach(function(a){ee(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Dt(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xe(e){"@babel/helpers - typeof";return xe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},xe(e)}function ee(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Xr(e,t){if(e==null)return{};var n={},a=Object.keys(e),r,s;for(s=0;s<a.length;s++)r=a[s],!(t.indexOf(r)>=0)&&(n[r]=e[r]);return n}function Kr(e,t){if(e==null)return{};var n=Xr(e,t),a,r;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(r=0;r<s.length;r++)a=s[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}function Ke(e){return Qr(e)||Zr(e)||es(e)||ts()}function Qr(e){if(Array.isArray(e))return Qe(e)}function Zr(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function es(e,t){if(e){if(typeof e=="string")return Qe(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return Qe(e,t)}}function Qe(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,a=new Array(t);n<t;n++)a[n]=e[n];return a}function ts(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ns(e){var t,n=e.beat,a=e.fade,r=e.beatFade,s=e.bounce,o=e.shake,i=e.flash,c=e.spin,f=e.spinPulse,m=e.spinReverse,d=e.pulse,h=e.fixedWidth,v=e.inverse,N=e.border,T=e.listItem,y=e.flip,w=e.size,x=e.rotation,A=e.pull,F=(t={"fa-beat":n,"fa-fade":a,"fa-beat-fade":r,"fa-bounce":s,"fa-shake":o,"fa-flash":i,"fa-spin":c,"fa-spin-reverse":m,"fa-spin-pulse":f,"fa-pulse":d,"fa-fw":h,"fa-inverse":v,"fa-border":N,"fa-li":T,"fa-flip":y===!0,"fa-flip-horizontal":y==="horizontal"||y==="both","fa-flip-vertical":y==="vertical"||y==="both"},ee(t,"fa-".concat(w),typeof w<"u"&&w!==null),ee(t,"fa-rotate-".concat(x),typeof x<"u"&&x!==null&&x!==0),ee(t,"fa-pull-".concat(A),typeof A<"u"&&A!==null),ee(t,"fa-swap-opacity",e.swapOpacity),t);return Object.keys(F).map(function(S){return F[S]?S:null}).filter(function(S){return S})}function as(e){return e=e-0,e===e}function kn(e){return as(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,function(t,n){return n?n.toUpperCase():""}),e.substr(0,1).toLowerCase()+e.substr(1))}var rs=["style"];function ss(e){return e.charAt(0).toUpperCase()+e.slice(1)}function os(e){return e.split(";").map(function(t){return t.trim()}).filter(function(t){return t}).reduce(function(t,n){var a=n.indexOf(":"),r=kn(n.slice(0,a)),s=n.slice(a+1).trim();return r.startsWith("webkit")?t[ss(r)]=s:t[r]=s,t},{})}function Pn(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof t=="string")return t;var a=(t.children||[]).map(function(c){return Pn(e,c)}),r=Object.keys(t.attributes||{}).reduce(function(c,f){var m=t.attributes[f];switch(f){case"class":c.attrs.className=m,delete t.attributes.class;break;case"style":c.attrs.style=os(m);break;default:f.indexOf("aria-")===0||f.indexOf("data-")===0?c.attrs[f.toLowerCase()]=m:c.attrs[kn(f)]=m}return c},{attrs:{}}),s=n.style,o=s===void 0?{}:s,i=Kr(n,rs);return r.attrs.style=I(I({},r.attrs.style),o),e.apply(void 0,[t.tag,I(I({},r.attrs),i)].concat(Ke(a)))}var An=!1;try{An=!0}catch{}function is(){if(!An&&console&&typeof console.error=="function"){var e;(e=console).error.apply(e,arguments)}}function Gt(e){if(e&&xe(e)==="object"&&e.prefix&&e.iconName&&e.icon)return e;if(Xe.icon)return Xe.icon(e);if(e===null)return null;if(e&&xe(e)==="object"&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e=="string")return{prefix:"fas",iconName:e}}function Me(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?ee({},e,t):{}}var Bt={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1},ce=qt.forwardRef(function(e,t){var n=I(I({},Bt),e),a=n.icon,r=n.mask,s=n.symbol,o=n.className,i=n.title,c=n.titleId,f=n.maskId,m=Gt(a),d=Me("classes",[].concat(Ke(ns(n)),Ke((o||"").split(" ")))),h=Me("transform",typeof n.transform=="string"?Xe.transform(n.transform):n.transform),v=Me("mask",Gt(r)),N=Yr(m,I(I(I(I({},d),h),v),{},{symbol:s,title:i,titleId:c,maskId:f}));if(!N)return is("Could not find icon",m),null;var T=N.abstract,y={ref:t};return Object.keys(n).forEach(function(w){Bt.hasOwnProperty(w)||(y[w]=n[w])}),ls(T[0],y)});ce.displayName="FontAwesomeIcon";ce.propTypes={beat:p.bool,border:p.bool,beatFade:p.bool,bounce:p.bool,className:p.string,fade:p.bool,flash:p.bool,mask:p.oneOfType([p.object,p.array,p.string]),maskId:p.string,fixedWidth:p.bool,inverse:p.bool,flip:p.oneOf([!0,!1,"horizontal","vertical","both"]),icon:p.oneOfType([p.object,p.array,p.string]),listItem:p.bool,pull:p.oneOf(["right","left"]),pulse:p.bool,rotation:p.oneOf([0,90,180,270]),shake:p.bool,size:p.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:p.bool,spinPulse:p.bool,spinReverse:p.bool,symbol:p.oneOfType([p.bool,p.string]),title:p.string,titleId:p.string,transform:p.oneOfType([p.string,p.object]),swapOpacity:p.bool};var ls=Pn.bind(null,qt.createElement);const cs={prefix:"fab",iconName:"linkedin",icon:[448,512,[],"f08c","M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"]},fs={prefix:"fab",iconName:"github",icon:[496,512,[],"f09b","M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"]},us={prefix:"fas",iconName:"envelope",icon:[512,512,[128386,9993,61443],"f0e0","M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"]};function Ht(){const e=["React","JavaScript","Python","Java","Node.js","Express","GraphQL","CSS"];return l.jsxs("section",{className:z.aboutMe,children:[l.jsxs("div",{className:z.hero,children:[l.jsxs("div",{className:z.profileCard,children:[l.jsx("img",{className:z.myPic,src:$n,alt:"Brendan Morrissey"}),l.jsxs("div",{children:[l.jsx("p",{className:z.eyebrow,children:"Developer portfolio"}),l.jsx("h1",{children:"Hi, I am Brendan Morrissey."}),l.jsx("p",{children:"I build practical web applications with clean interfaces, useful data flows, and a steady focus on learning better tools."})]})]}),l.jsx("img",{className:z.jumbotron,src:Xn,alt:"Mountain summit view"})]}),l.jsxs("div",{className:z.aboutMeContainer,children:[l.jsxs("div",{children:[l.jsx("h2",{children:"What I am working on"}),l.jsx("p",{children:"I am continuing my software development degree work while sharpening my Python, React, and backend API skills through hands-on projects."})]}),l.jsxs("div",{children:[l.jsx("h2",{children:"Core toolkit"}),l.jsx("ul",{className:z.skillList,children:e.map(t=>l.jsx("li",{children:t},t))})]}),l.jsxs("div",{className:z.linkRow,children:[l.jsxs("a",{href:"mailto:bmorrissey@ggc.edu",children:[l.jsx(ce,{icon:us})," Email"]}),l.jsxs("a",{href:"https://github.com/Bmorrissey34",target:"_blank",rel:"noopener noreferrer",children:[l.jsx(ce,{icon:fs})," GitHub"]}),l.jsxs("a",{href:"https://www.linkedin.com/in/brendan-morrissey-663468158/",target:"_blank",rel:"noopener noreferrer",children:[l.jsx(ce,{icon:cs})," LinkedIn"]})]})]})]})}const ms="/React_Portfolio/assets/Employee%20Tracker-DQZUTBJN.PNG",ds="/React_Portfolio/assets/NOTE%20TAKER-C8StlyCQ.png",hs="/React_Portfolio/assets/Screenshot%202021-10-19%20135921-BNlVyMc5.png",ps="/React_Portfolio/assets/techNews-D5vAZNsY.PNG",gs="/React_Portfolio/assets/Ani-time_Project-C5Z_g03_.PNG",bs="/React_Portfolio/assets/E-Commerce-Backend-BhDzR_ay.png",ys="/React_Portfolio/assets/Weather-Dashboard-CJeF97bH.png";function vs(){const e=[{id:1,title:"Tech News Java API",image:ps,repoLink:"https://github.com/Bmorrissey34/tech-news-java-api",liveLink:"https://tech-java-api.herokuapp.com/"},{id:2,title:"Ani-Time Project",image:gs,repoLink:"https://github.com/baylorhinshaw/Ani-Time"},{id:3,title:"Ratings App",image:hs,repoLink:"https://github.com/Bmorrissey34/Movies-TV-Search",liveLink:"https://bmorrissey34.github.io/Movies-TV-Search/"},{id:4,title:"Employee Tracker",image:ms,repoLink:"https://github.com/Bmorrissey34/Employee-Tracker"},{id:5,title:"Note-Taker",image:ds,repoLink:"https://github.com/Bmorrissey34/Note-Taker"},{id:6,title:"E-Commerce Backend",image:bs,repoLink:"https://github.com/Bmorrissey34/E-Commerce-Backend"},{id:7,title:"Weather Dashboard",image:ys,repoLink:"https://github.com/Bmorrissey34/Weather-Dashboard",liveLink:"https://bmorrissey34.github.io/Weather-Dashboard/"}];return l.jsx("div",{className:"portfolio",children:e.map(t=>l.jsxs("div",{className:"project",children:[l.jsx("h3",{className:"project-title",children:t.title}),l.jsx("img",{src:t.image,alt:t.title,className:"project-image"}),l.jsxs("div",{className:"project-links",children:[l.jsx("a",{className:"project-button",href:t.repoLink,target:"_blank",rel:"noopener noreferrer",children:"Repository"}),t.liveLink&&l.jsx("a",{className:"project-button",href:t.liveLink,target:"_blank",rel:"noopener noreferrer",children:"Live Demo"})]})]},t.id))})}class he{constructor(t=0,n="Network Error"){this.status=t,this.text=n}}const xs=()=>{if(!(typeof localStorage>"u"))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}},k={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:xs()},ft=e=>e?typeof e=="string"?{publicKey:e}:e.toString()==="[object Object]"?e:{}:{},_s=(e,t="https://api.emailjs.com")=>{if(!e)return;const n=ft(e);k.publicKey=n.publicKey,k.blockHeadless=n.blockHeadless,k.storageProvider=n.storageProvider,k.blockList=n.blockList,k.limitRate=n.limitRate,k.origin=n.origin||t},Nn=async(e,t,n={})=>{const a=await fetch(k.origin+e,{method:"POST",headers:n,body:t}),r=await a.text(),s=new he(a.status,r);if(a.ok)return s;throw s},jn=(e,t,n)=>{if(!e||typeof e!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!t||typeof t!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!n||typeof n!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},ws=e=>{if(e&&e.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},En=e=>e.webdriver||!e.languages||e.languages.length===0,Cn=()=>new he(451,"Unavailable For Headless Browser"),ks=(e,t)=>{if(!Array.isArray(e))throw"The BlockList list has to be an array";if(typeof t!="string")throw"The BlockList watchVariable has to be a string"},Ps=e=>{var t;return!((t=e.list)!=null&&t.length)||!e.watchVariable},As=(e,t)=>e instanceof FormData?e.get(t):e[t],Tn=(e,t)=>{if(Ps(e))return!1;ks(e.list,e.watchVariable);const n=As(t,e.watchVariable);return typeof n!="string"?!1:e.list.includes(n)},Sn=()=>new he(403,"Forbidden"),Ns=(e,t)=>{if(typeof e!="number"||e<0)throw"The LimitRate throttle has to be a positive number";if(t&&typeof t!="string")throw"The LimitRate ID has to be a non-empty string"},js=async(e,t,n)=>{const a=Number(await n.get(e)||0);return t-Date.now()+a},On=async(e,t,n)=>{if(!t.throttle||!n)return!1;Ns(t.throttle,t.id);const a=t.id||e;return await js(a,t.throttle,n)>0?!0:(await n.set(a,Date.now().toString()),!1)},In=()=>new he(429,"Too Many Requests"),Es=async(e,t,n,a)=>{const r=ft(a),s=r.publicKey||k.publicKey,o=r.blockHeadless||k.blockHeadless,i=r.storageProvider||k.storageProvider,c={...k.blockList,...r.blockList},f={...k.limitRate,...r.limitRate};return o&&En(navigator)?Promise.reject(Cn()):(jn(s,e,t),ws(n),n&&Tn(c,n)?Promise.reject(Sn()):await On(location.pathname,f,i)?Promise.reject(In()):Nn("/api/v1.0/email/send",JSON.stringify({lib_version:"4.4.1",user_id:s,service_id:e,template_id:t,template_params:n}),{"Content-type":"application/json"}))},Cs=e=>{if(!e||e.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},Ts=e=>typeof e=="string"?document.querySelector(e):e,Ss=async(e,t,n,a)=>{const r=ft(a),s=r.publicKey||k.publicKey,o=r.blockHeadless||k.blockHeadless,i=k.storageProvider||r.storageProvider,c={...k.blockList,...r.blockList},f={...k.limitRate,...r.limitRate};if(o&&En(navigator))return Promise.reject(Cn());const m=Ts(n);jn(s,e,t),Cs(m);const d=new FormData(m);return Tn(c,d)?Promise.reject(Sn()):await On(location.pathname,f,i)?Promise.reject(In()):(d.append("lib_version","4.4.1"),d.append("service_id",e),d.append("template_id",t),d.append("user_id",s),Nn("/api/v1.0/email/send-form",d))},Os={init:_s,send:Es,sendForm:Ss,EmailJSResponseStatus:he},Is="_contactContainer_hsd6x_1",Ms="_contactIntro_hsd6x_8",Ls="_contactForm_hsd6x_9",Rs="_eyebrow_hsd6x_20",Fs="_contactHeader_hsd6x_29",zs="_formGroup_hsd6x_47",Ds="_formLabel_hsd6x_52",Gs="_formInput_hsd6x_57",Bs="_formTextarea_hsd6x_58",Hs="_formButton_hsd6x_80",Ws="_statusMessage_hsd6x_103",P={contactContainer:Is,contactIntro:Ms,contactForm:Ls,eyebrow:Rs,contactHeader:Fs,formGroup:zs,formLabel:Ds,formInput:Gs,formTextarea:Bs,formButton:Hs,statusMessage:Ws},qs=()=>{const[e,t]=J.useState({name:"",email:"",message:""}),[n,a]=J.useState(""),[r,s]=J.useState(!1),o=c=>{const{name:f,value:m}=c.target;t({...e,[f]:m})},i=c=>{c.preventDefault(),s(!0),a(""),Os.sendForm("service_xwl368n","template_xxupd2m",c.target,"4uRoRRRpFUZhjMTd6").then(()=>{a("Thanks, your message has been sent."),t({name:"",email:"",message:""})},f=>{console.log("Error:",f.text),a("Something went wrong. Please try again in a moment.")}).finally(()=>s(!1))};return l.jsxs("div",{className:P.contactContainer,children:[l.jsxs("div",{className:P.contactIntro,children:[l.jsx("p",{className:P.eyebrow,children:"Get in touch"}),l.jsx("h1",{className:P.contactHeader,children:"Have a project, idea, or opportunity?"}),l.jsx("p",{children:"Send a note and I will get back to you as soon as I can."})]}),l.jsxs("form",{className:P.contactForm,onSubmit:i,children:[l.jsxs("div",{className:P.formGroup,children:[l.jsx("label",{className:P.formLabel,htmlFor:"name",children:"Name"}),l.jsx("input",{id:"name",type:"text",name:"name",value:e.name,onChange:o,className:P.formInput,autoComplete:"name",required:!0})]}),l.jsxs("div",{className:P.formGroup,children:[l.jsx("label",{className:P.formLabel,htmlFor:"email",children:"Email"}),l.jsx("input",{id:"email",type:"email",name:"email",value:e.email,onChange:o,className:P.formInput,autoComplete:"email",required:!0})]}),l.jsxs("div",{className:P.formGroup,children:[l.jsx("label",{className:P.formLabel,htmlFor:"message",children:"Message"}),l.jsx("textarea",{id:"message",name:"message",value:e.message,onChange:o,className:P.formTextarea,required:!0})]}),l.jsx("button",{type:"submit",className:P.formButton,disabled:r,children:r?"Sending...":"Send message"}),n&&l.jsx("p",{className:P.statusMessage,children:n})]})]})},Ys="_travelPage_1idwm_1",Us="_header_1idwm_6",Vs="_quickLinks_1idwm_7",Js="_section_1idwm_8",$s="_eyebrow_1idwm_23",Xs="_sectionHeader_1idwm_74",Ks="_articleGrid_1idwm_90",Qs="_articleCard_1idwm_96",Zs="_quoteWrapper_1idwm_118",eo="_quote_1idwm_118",to="_navButton_1idwm_139",no="_flexContainer_1idwm_154",ao="_galleryImage_1idwm_159",_={travelPage:Ys,header:Us,quickLinks:Vs,section:Js,eyebrow:$s,sectionHeader:Xs,articleGrid:Ks,articleCard:Qs,quoteWrapper:Zs,quote:eo,navButton:to,flexContainer:no,galleryImage:ao},ro="/React_Portfolio/assets/IMG_0168-BCbyz7KN.JPEG",so="/React_Portfolio/assets/IMG_0172-C5-Z45kl.JPEG",oo="/React_Portfolio/assets/IMG_0177-BiRqV6wJ.JPEG",io="/React_Portfolio/assets/IMG_0408-CM_PVAdH.JPEG",lo="/React_Portfolio/assets/IMG_0411-2V0u-0yQ.JPEG",co="/React_Portfolio/assets/IMG_0414-DfX6J4-g.JPEG",fo="/React_Portfolio/assets/IMG_0420-BzTJ4bOb.JPEG",uo="/React_Portfolio/assets/IMG_0422-C8bjAF50.JPEG",mo="/React_Portfolio/assets/IMG_0439-_Nrdfv90.JPEG",ho="/React_Portfolio/assets/IMG_0562-USVgxHEQ.JPEG",po="/React_Portfolio/assets/IMG_1429-BNCJYaE7.JPEG",go="/React_Portfolio/assets/IMG_1433-C2RMu1wM.JPEG",bo="/React_Portfolio/assets/IMG_1438-DMWigjDl.JPEG",yo="/React_Portfolio/assets/IMG_2975-D3EdtubV.JPEG",vo="/React_Portfolio/assets/IMG_2978-BqWtJCm7.JPEG",xo="/React_Portfolio/assets/IMG_2992-C7d0Vqp2.JPEG",_o="/React_Portfolio/assets/IMG_2994-zhCGbQUO.JPEG",wo="/React_Portfolio/assets/IMG_2999-BYmxBooX.JPEG",ko="/React_Portfolio/assets/IMG_3416-B34mxqkV.JPEG",Po="/React_Portfolio/assets/IMG_3422-B6DRTphH.JPEG",Ao="/React_Portfolio/assets/IMG_3426-t7fd_Xz-.JPEG",No="/React_Portfolio/assets/IMG_3434-Fc_xjltt.JPEG",jo="/React_Portfolio/assets/IMG_3444-YjmBxZd7.JPEG",Eo="/React_Portfolio/assets/IMG_3451-3LKCTibb.JPEG",Co="/React_Portfolio/assets/IMG_3453--BB3OX9j.JPEG",To="/React_Portfolio/assets/IMG_3494-DtO4euY7.JPEG",So=[{title:"Best Destinations to Travel in 2024",url:"https://www.lonelyplanet.com/best-in-travel-2024"},{title:"The 50 Best Places to Travel in 2024",url:"https://www.travelandleisure.com/best-places-to-go-2024-8385979"},{title:"How to Pack Light for Traveling",url:"https://www.rei.com/learn/expert-advice/traveling-light.html"},{title:"Packing Smart and Traveling Light",url:"https://www.ricksteves.com/travel-tips/packing-light/packing-smart"},{title:"The Art of Packing Light: 25 Best Tips to Travel Light",url:"https://myadventuresacrosstheworld.com/tips-for-packing-light-travel-light/"}],Le=['"The world is a book, and those who do not travel read only one page." -- Saint Augustine','"Travel is the only thing you buy that makes you richer." -- Unknown','"Not all those who wander are lost." -- J.R.R. Tolkien','"To travel is to live." -- Hans Christian Andersen','"Adventure is worthwhile." -- Aesop','"Once a year, go someplace you have never been before." -- Dalai Lama','"Life is short and the world is wide." -- Simon Raven','"A journey of a thousand miles begins with a single step." -- Lao Tzu','"Take only memories, leave only footprints." -- Chief Seattle','"Better to see something once than hear about it a thousand times." -- Asian Proverb'],Oo=[ro,so,oo,io,lo,co,fo,uo,mo,ho,po,go,bo,yo,vo,xo,_o,wo,ko,Po,Ao,No,jo,Eo,Co,To],Io=()=>{const[e,t]=J.useState(0),n=()=>{t(r=>(r+1)%Le.length)},a=()=>{t(r=>r===0?Le.length-1:r-1)};return l.jsxs("section",{className:_.travelPage,children:[l.jsxs("header",{className:_.header,children:[l.jsx("p",{className:_.eyebrow,children:"Travel journal"}),l.jsx("h1",{children:"Explore the World"}),l.jsx("p",{children:"Favorite travel inspiration, lightweight planning resources, and snapshots from the trail."})]}),l.jsxs("nav",{className:_.quickLinks,"aria-label":"Travel page sections",children:[l.jsx("a",{href:"#articles",children:"Articles"}),l.jsx("a",{href:"#quotes",children:"Quotes"}),l.jsx("a",{href:"#gallery",children:"Gallery"})]}),l.jsxs("section",{id:"articles",className:_.section,children:[l.jsxs("div",{className:_.sectionHeader,children:[l.jsx("h2",{children:"Travel Articles"}),l.jsx("p",{children:"Helpful reads for picking destinations, packing lighter, and planning smarter."})]}),l.jsx("div",{className:_.articleGrid,children:So.map(r=>l.jsx("a",{className:_.articleCard,href:r.url,target:"_blank",rel:"noopener noreferrer",children:r.title},r.url))})]}),l.jsxs("section",{id:"quotes",className:_.section,children:[l.jsxs("div",{className:_.sectionHeader,children:[l.jsx("h2",{children:"Travel Quotes"}),l.jsx("p",{children:"A little rotation of road-tested inspiration."})]}),l.jsxs("div",{className:_.quoteWrapper,children:[l.jsx("button",{type:"button",className:_.navButton,onClick:a,"aria-label":"Previous quote",children:"Prev"}),l.jsx("blockquote",{className:_.quote,children:Le[e]}),l.jsx("button",{type:"button",className:_.navButton,onClick:n,"aria-label":"Next quote",children:"Next"})]})]}),l.jsxs("section",{id:"gallery",className:_.section,children:[l.jsxs("div",{className:_.sectionHeader,children:[l.jsx("h2",{children:"Travel Gallery"}),l.jsx("p",{children:"A responsive photo wall from recent adventures."})]}),l.jsx("div",{className:_.flexContainer,children:Oo.map((r,s)=>l.jsx("img",{src:r,alt:`Travel memory ${s+1}`,className:_.galleryImage,loading:"lazy"},r))})]})]})},Mo=["About","Portfolio","Resume","Contact","Travel"],Wt=()=>{const e=window.location.hash.replace("#","").toLowerCase();return Mo.find(t=>t.toLowerCase()===e)||"About"};function Ro(){const[e,t]=J.useState(Wt);J.useEffect(()=>{const r=()=>{t(Wt())};return window.addEventListener("hashchange",r),()=>{window.removeEventListener("hashchange",r)}},[]);const n=r=>{t(r)},a=()=>{const r="fade-in";switch(e){case"About":return l.jsx("div",{className:r,children:l.jsx(Ht,{})});case"Portfolio":return l.jsx("div",{className:r,children:l.jsx(vs,{})});case"Resume":return l.jsx("div",{className:r,children:l.jsx(Jn,{})});case"Contact":return l.jsx("div",{className:r,children:l.jsx(qs,{})});case"Travel":return l.jsx("div",{className:r,children:l.jsx(Io,{})});default:return l.jsx("div",{className:r,children:l.jsx(Ht,{})})}};return l.jsxs("div",{className:"site-shell",children:[l.jsx(Un,{currentPage:e,handlePageChange:n}),l.jsx("main",{className:"page-shell",children:a()})]})}export{Ro as default};
