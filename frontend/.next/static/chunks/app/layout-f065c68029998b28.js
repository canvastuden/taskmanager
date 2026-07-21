(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[185],{2601:function(e,t,r){"use strict";var o,n;e.exports=(null==(o=r.g.process)?void 0:o.env)&&"object"==typeof(null==(n=r.g.process)?void 0:n.env)?r.g.process:r(8960)},9229:function(e,t,r){Promise.resolve().then(r.bind(r,5925)),Promise.resolve().then(r.t.bind(r,3385,23)),Promise.resolve().then(r.bind(r,7863))},7863:function(e,t,r){"use strict";r.r(t),r.d(t,{Providers:function(){return s}});var o=r(7437),n=r(2131);function s(e){let{children:t}=e;return(0,o.jsx)(n.H,{children:t})}},2131:function(e,t,r){"use strict";r.d(t,{H:function(){return a},a:function(){return c}});var o=r(7437),n=r(2265),s=r(8222);let i=(0,n.createContext)(void 0);function a(e){let{children:t}=e,[r,a]=(0,n.useState)(null),[c,l]=(0,n.useState)(!0);(0,n.useEffect)(()=>{u()},[]);let u=async()=>{try{if(s.h.getToken()){let{user:e}=await s.h.getMe();a(e)}}catch(e){s.h.setToken(null)}finally{l(!1)}},d=async(e,t)=>{let{token:r,user:o}=await s.h.login({email:e,password:t});s.h.setToken(r),a(o)},p=async(e,t,r)=>{let{token:o,user:n}=await s.h.register({email:e,password:t,name:r});s.h.setToken(o),a(n)};return(0,o.jsx)(i.Provider,{value:{user:r,loading:c,login:d,register:p,logout:()=>{s.h.setToken(null),a(null)}},children:t})}function c(){let e=(0,n.useContext)(i);if(void 0===e)throw Error("useAuth must be used within an AuthProvider");return e}},8222:function(e,t,r){"use strict";r.d(t,{h:function(){return s}});let o=r(2601).env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api";class n{setToken(e){this.token=e,e?localStorage.setItem("token",e):localStorage.removeItem("token")}getToken(){return this.token||localStorage.getItem("token")}async request(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=this.getToken(),n={"Content-Type":"application/json",...r&&{Authorization:"Bearer ".concat(r)},...t.headers},s=await fetch("".concat(o).concat(e),{...t,headers:n});if(!s.ok){let e=await s.json().catch(()=>({error:"Request failed"}));throw Error(e.error||e.message||"Request failed")}return s.json()}async register(e){return this.request("/auth/register",{method:"POST",body:JSON.stringify(e)})}async login(e){return this.request("/auth/login",{method:"POST",body:JSON.stringify(e)})}async getMe(){return this.request("/auth/me")}async getUsers(){return this.request("/users")}async getUser(e){return this.request("/users/".concat(e))}async updateUser(e,t){return this.request("/users/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async getProjects(){return this.request("/projects")}async getProject(e){return this.request("/projects/".concat(e))}async createProject(e){return this.request("/projects",{method:"POST",body:JSON.stringify(e)})}async updateProject(e,t){return this.request("/projects/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteProject(e){return this.request("/projects/".concat(e),{method:"DELETE"})}async addProjectMember(e,t,r){return this.request("/projects/".concat(e,"/members"),{method:"POST",body:JSON.stringify({user_id:t,role:r})})}async removeProjectMember(e,t){return this.request("/projects/".concat(e,"/members/").concat(t),{method:"DELETE"})}async getTasks(e){let t=new URLSearchParams;(null==e?void 0:e.projectId)&&t.append("projectId",e.projectId.toString()),(null==e?void 0:e.status)&&t.append("status",e.status),(null==e?void 0:e.priority)&&t.append("priority",e.priority),(null==e?void 0:e.assignee)&&t.append("assignee",e.assignee.toString()),(null==e?void 0:e.search)&&t.append("search",e.search);let r=t.toString();return this.request("/tasks".concat(r?"?".concat(r):""))}async getTask(e){return this.request("/tasks/".concat(e))}async createTask(e){return this.request("/tasks",{method:"POST",body:JSON.stringify(e)})}async updateTask(e,t){return this.request("/tasks/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteTask(e){return this.request("/tasks/".concat(e),{method:"DELETE"})}async addComment(e,t){return this.request("/tasks/".concat(e,"/comments"),{method:"POST",body:JSON.stringify({content:t})})}async getNotifications(){return this.request("/notifications")}async getUnreadCount(){return this.request("/notifications/unread-count")}async markAsRead(e){return this.request("/notifications/".concat(e,"/read"),{method:"PUT"})}async markAllAsRead(){return this.request("/notifications/mark-all-read",{method:"PUT"})}constructor(){this.token=null}}let s=new n},3385:function(){},8960:function(e){!function(){var t={229:function(e){var t,r,o,n=e.exports={};function s(){throw Error("setTimeout has not been defined")}function i(){throw Error("clearTimeout has not been defined")}function a(e){if(t===setTimeout)return setTimeout(e,0);if((t===s||!t)&&setTimeout)return t=setTimeout,setTimeout(e,0);try{return t(e,0)}catch(r){try{return t.call(null,e,0)}catch(r){return t.call(this,e,0)}}}!function(){try{t="function"==typeof setTimeout?setTimeout:s}catch(e){t=s}try{r="function"==typeof clearTimeout?clearTimeout:i}catch(e){r=i}}();var c=[],l=!1,u=-1;function d(){l&&o&&(l=!1,o.length?c=o.concat(c):u=-1,c.length&&p())}function p(){if(!l){var e=a(d);l=!0;for(var t=c.length;t;){for(o=c,c=[];++u<t;)o&&o[u].run();u=-1,t=c.length}o=null,l=!1,function(e){if(r===clearTimeout)return clearTimeout(e);if((r===i||!r)&&clearTimeout)return r=clearTimeout,clearTimeout(e);try{r(e)}catch(t){try{return r.call(null,e)}catch(t){return r.call(this,e)}}}(e)}}function f(e,t){this.fun=e,this.array=t}function m(){}n.nextTick=function(e){var t=Array(arguments.length-1);if(arguments.length>1)for(var r=1;r<arguments.length;r++)t[r-1]=arguments[r];c.push(new f(e,t)),1!==c.length||l||a(p)},f.prototype.run=function(){this.fun.apply(null,this.array)},n.title="browser",n.browser=!0,n.env={},n.argv=[],n.version="",n.versions={},n.on=m,n.addListener=m,n.once=m,n.off=m,n.removeListener=m,n.removeAllListeners=m,n.emit=m,n.prependListener=m,n.prependOnceListener=m,n.listeners=function(e){return[]},n.binding=function(e){throw Error("process.binding is not supported")},n.cwd=function(){return"/"},n.chdir=function(e){throw Error("process.chdir is not supported")},n.umask=function(){return 0}}},r={};function o(e){var n=r[e];if(void 0!==n)return n.exports;var s=r[e]={exports:{}},i=!0;try{t[e](s,s.exports,o),i=!1}finally{i&&delete r[e]}return s.exports}o.ab="//";var n=o(229);e.exports=n}()},622:function(e,t,r){"use strict";var o=r(2265),n=Symbol.for("react.element"),s=(Symbol.for("react.fragment"),Object.prototype.hasOwnProperty),i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(e,t,r){var o,c={},l=null,u=null;for(o in void 0!==r&&(l=""+r),void 0!==t.key&&(l=""+t.key),void 0!==t.ref&&(u=t.ref),t)s.call(t,o)&&!a.hasOwnProperty(o)&&(c[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps)void 0===c[o]&&(c[o]=t[o]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:i.current}}t.jsx=c,t.jsxs=c},7437:function(e,t,r){"use strict";e.exports=r(622)},5925:function(e,t,r){"use strict";let o,n;r.r(t),r.d(t,{CheckmarkIcon:function(){return G},ErrorIcon:function(){return Y},LoaderIcon:function(){return W},ToastBar:function(){return ec},ToastIcon:function(){return er},Toaster:function(){return ep},default:function(){return ef},resolveValue:function(){return E},toast:function(){return z},useToaster:function(){return J},useToasterStore:function(){return D}});var s,i=r(2265);let a={data:""},c=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||a},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,u=/\/\*[^]*?\*\/|  +/g,d=/\n+/g,p=(e,t)=>{let r="",o="",n="";for(let s in e){let i=e[s];"@"==s[0]?"i"==s[1]?r=s+" "+i+";":o+="f"==s[1]?p(i,s):s+"{"+p(i,"k"==s[1]?"":t)+"}":"object"==typeof i?o+=p(i,t?t.replace(/([^,])+/g,e=>s.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):s):null!=i&&(s="-"==s[1]?s:s.replace(/[A-Z]/g,"-$&").toLowerCase(),n+=p.p?p.p(s,i):s+":"+i+";")}return r+(t&&n?t+"{"+n+"}":n)+o},f={},m=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+m(e[r]);return t}return e},h=(e,t,r,o,n)=>{var s;let i=m(e),a=f[i]||(f[i]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(i));if(!f[a]){let t=i!==e?e:(e=>{let t,r,o=[{}];for(;t=l.exec(e.replace(u,""));)t[4]?o.shift():t[3]?(r=t[3].replace(d," ").trim(),o.unshift(o[0][r]=o[0][r]||{})):o[0][t[1]]=t[2].replace(d," ").trim();return o[0]})(e);f[a]=p(n?{["@keyframes "+a]:t}:t,r?"":"."+a)}let c=r&&f.g;return r&&(f.g=f[a]),s=f[a],c?t.data=t.data.replace(c,s):-1===t.data.indexOf(s)&&(t.data=o?s+t.data:t.data+s),a},y=(e,t,r)=>e.reduce((e,o,n)=>{let s=t[n];if(s&&s.call){let e=s(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;s=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+o+(null==s?"":s)},"");function g(e){let t=this||{},r=e.call?e(t.p):e;return h(r.unshift?r.raw?y(r,[].slice.call(arguments,1),t.p):r.reduce((e,r)=>Object.assign(e,r&&r.call?r(t.p):r),{}):r,c(t.target),t.g,t.o,t.k)}g.bind({g:1});let v,b,x,k=g.bind({k:1});function w(e,t){let r=this||{};return function(){let o=arguments;function n(s,i){let a=Object.assign({},s),c=a.className||n.className;r.p=Object.assign({theme:b&&b()},a),r.o=/go\d/.test(c),a.className=g.apply(r,o)+(c?" "+c:""),t&&(a.ref=i);let l=e;return e[0]&&(l=a.as||e,delete a.as),x&&l[0]&&x(a),v(l,a)}return t?t(n):n}}var T=e=>"function"==typeof e,E=(e,t)=>T(e)?e(t):e,j=(o=0,()=>(++o).toString()),O=()=>{if(void 0===n&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");n=!e||e.matches}return n},P="default",S=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:o}=t;return S(e,{type:e.toasts.find(e=>e.id===o.id)?1:0,toast:o});case 3:let{toastId:n}=t;return{...e,toasts:e.toasts.map(e=>e.id===n||void 0===n?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let s=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+s}))}}},_=[],N={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},q={},C=(e,t=P)=>{q[t]=S(q[t]||N,e),_.forEach(([e,r])=>{e===t&&r(q[t])})},I=e=>Object.keys(q).forEach(t=>C(e,t)),A=e=>Object.keys(q).find(t=>q[t].toasts.some(t=>t.id===e)),L=(e=P)=>t=>{C(t,e)},$={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},D=(e={},t=P)=>{let[r,o]=(0,i.useState)(q[t]||N),n=(0,i.useRef)(q[t]);(0,i.useEffect)(()=>(n.current!==q[t]&&o(q[t]),_.push([t,o]),()=>{let e=_.findIndex(([e])=>e===t);e>-1&&_.splice(e,1)}),[t]);let s=r.toasts.map(t=>{var r,o,n;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(o=e[t.type])?void 0:o.duration)||(null==e?void 0:e.duration)||$[t.type],style:{...e.style,...null==(n=e[t.type])?void 0:n.style,...t.style}}});return{...r,toasts:s}},U=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||j()}),R=e=>(t,r)=>{let o=U(t,e,r);return L(o.toasterId||A(o.id))({type:2,toast:o}),o.id},z=(e,t)=>R("blank")(e,t);z.error=R("error"),z.success=R("success"),z.loading=R("loading"),z.custom=R("custom"),z.dismiss=(e,t)=>{let r={type:3,toastId:e};t?L(t)(r):I(r)},z.dismissAll=e=>z.dismiss(void 0,e),z.remove=(e,t)=>{let r={type:4,toastId:e};t?L(t)(r):I(r)},z.removeAll=e=>z.remove(void 0,e),z.promise=(e,t,r)=>{let o=z.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let n=t.success?E(t.success,e):void 0;return n?z.success(n,{id:o,...r,...null==r?void 0:r.success}):z.dismiss(o),e}).catch(e=>{let n=t.error?E(t.error,e):void 0;n?z.error(n,{id:o,...r,...null==r?void 0:r.error}):z.dismiss(o)}),e};var M=1e3,J=(e,t="default")=>{let{toasts:r,pausedAt:o}=D(e,t),n=(0,i.useRef)(new Map).current,s=(0,i.useCallback)((e,t=M)=>{if(n.has(e))return;let r=setTimeout(()=>{n.delete(e),a({type:4,toastId:e})},t);n.set(e,r)},[]);(0,i.useEffect)(()=>{if(o)return;let e=Date.now(),n=r.map(r=>{if(r.duration===1/0)return;let o=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(o<0){r.visible&&z.dismiss(r.id);return}return setTimeout(()=>z.dismiss(r.id,t),o)});return()=>{n.forEach(e=>e&&clearTimeout(e))}},[r,o,t]);let a=(0,i.useCallback)(L(t),[t]),c=(0,i.useCallback)(()=>{a({type:5,time:Date.now()})},[a]),l=(0,i.useCallback)((e,t)=>{a({type:1,toast:{id:e,height:t}})},[a]),u=(0,i.useCallback)(()=>{o&&a({type:6,time:Date.now()})},[o,a]),d=(0,i.useCallback)((e,t)=>{let{reverseOrder:o=!1,gutter:n=8,defaultPosition:s}=t||{},i=r.filter(t=>(t.position||s)===(e.position||s)&&t.height),a=i.findIndex(t=>t.id===e.id),c=i.filter((e,t)=>t<a&&e.visible).length;return i.filter(e=>e.visible).slice(...o?[c+1]:[0,c]).reduce((e,t)=>e+(t.height||0)+n,0)},[r]);return(0,i.useEffect)(()=>{r.forEach(e=>{if(e.dismissed)s(e.id,e.removeDelay);else{let t=n.get(e.id);t&&(clearTimeout(t),n.delete(e.id))}})},[r,s]),{toasts:r,handlers:{updateHeight:l,startPause:c,endPause:u,calculateOffset:d}}},H=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,F=k`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,B=k`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,Y=w("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${H} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${F} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${B} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,V=k`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,W=w("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${V} 1s linear infinite;
`,X=k`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Z=k`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,G=w("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${X} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Z} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,K=w("div")`
  position: absolute;
`,Q=w("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ee=k`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,et=w("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,er=({toast:e})=>{let{icon:t,type:r,iconTheme:o}=e;return void 0!==t?"string"==typeof t?i.createElement(et,null,t):t:"blank"===r?null:i.createElement(Q,null,i.createElement(W,{...o}),"loading"!==r&&i.createElement(K,null,"error"===r?i.createElement(Y,{...o}):i.createElement(G,{...o})))},eo=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,en=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,es=w("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,ei=w("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,ea=(e,t)=>{let r=e.includes("top")?1:-1,[o,n]=O()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[eo(r),en(r)];return{animation:t?`${k(o)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${k(n)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},ec=i.memo(({toast:e,position:t,style:r,children:o})=>{let n=e.height?ea(e.position||t||"top-center",e.visible):{opacity:0},s=i.createElement(er,{toast:e}),a=i.createElement(ei,{...e.ariaProps},E(e.message,e));return i.createElement(es,{className:e.className,style:{...n,...r,...e.style}},"function"==typeof o?o({icon:s,message:a}):i.createElement(i.Fragment,null,s,a))});s=i.createElement,p.p=void 0,v=s,b=void 0,x=void 0;var el=({id:e,className:t,style:r,onHeightUpdate:o,children:n})=>{let s=i.useCallback(t=>{if(t){let r=()=>{o(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,o]);return i.createElement("div",{ref:s,className:t,style:r},n)},eu=(e,t)=>{let r=e.includes("top"),o=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:O()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...r?{top:0}:{bottom:0},...o}},ed=g`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:o,children:n,toasterId:s,containerStyle:a,containerClassName:c})=>{let{toasts:l,handlers:u}=J(r,s);return i.createElement("div",{"data-rht-toaster":s||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...a},className:c,onMouseEnter:u.startPause,onMouseLeave:u.endPause},l.map(r=>{let s=r.position||t,a=eu(s,u.calculateOffset(r,{reverseOrder:e,gutter:o,defaultPosition:t}));return i.createElement(el,{id:r.id,key:r.id,onHeightUpdate:u.updateHeight,className:r.visible?ed:"",style:a},"custom"===r.type?E(r.message,r):n?n(r):i.createElement(ec,{toast:r,position:s}))}))},ef=z}},function(e){e.O(0,[971,938,744],function(){return e(e.s=9229)}),_N_E=e.O()}]);