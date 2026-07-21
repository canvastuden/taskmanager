(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[258,482,949],{2601:function(e,t,r){"use strict";var s,a;e.exports=(null==(s=r.g.process)?void 0:s.env)&&"object"==typeof(null==(a=r.g.process)?void 0:a.env)?r.g.process:r(8960)},8601:function(e,t,r){Promise.resolve().then(r.bind(r,8677))},8677:function(e,t,r){"use strict";r.r(t),r.d(t,{default:function(){return c}});var s=r(7437),a=r(2265),o=r(8222),n=r(5925),i=r(7431);function c(){let[e,t]=(0,a.useState)([]),[r,c]=(0,a.useState)(!0);(0,a.useEffect)(()=>{l()},[]);let l=async()=>{try{let e=await o.h.getNotifications();t(e)}catch(e){n.default.error("Failed to load notifications")}finally{c(!1)}},u=async r=>{try{await o.h.markAsRead(r),t(e.map(e=>e.id===r?{...e,is_read:!0}:e))}catch(e){n.default.error("Failed to mark as read")}},d=async()=>{try{await o.h.markAllAsRead(),t(e.map(e=>({...e,is_read:!0}))),n.default.success("All notifications marked as read")}catch(e){n.default.error("Failed to mark all as read")}},p=e.filter(e=>!e.is_read).length;return r?(0,s.jsx)("div",{className:"flex items-center justify-center h-64",children:(0,s.jsx)("div",{className:"animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"})}):(0,s.jsxs)("div",{className:"space-y-6",children:[(0,s.jsxs)("div",{className:"flex items-center justify-between",children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("h1",{className:"text-2xl font-bold text-gray-900",children:"Notifications"}),(0,s.jsx)("p",{className:"text-gray-600",children:p>0?"You have ".concat(p," unread notifications"):"All caught up!"})]}),p>0&&(0,s.jsxs)("button",{onClick:d,className:"btn-secondary flex items-center",children:[(0,s.jsx)(i.PjL,{className:"h-5 w-5 mr-2"}),"Mark all as read"]})]}),(0,s.jsxs)("div",{className:"space-y-3",children:[e.map(e=>(0,s.jsxs)("div",{className:"card flex items-start ".concat(e.is_read?"":"border-l-4 border-primary-500 bg-primary-50"),children:[(0,s.jsx)("div",{className:"p-2 rounded-lg ".concat("info"===e.type?"bg-blue-100 text-blue-600":"warning"===e.type?"bg-yellow-100 text-yellow-600":"success"===e.type?"bg-green-100 text-green-600":"bg-red-100 text-red-600"),children:(0,s.jsx)(i.Uet,{className:"h-5 w-5"})}),(0,s.jsxs)("div",{className:"ml-4 flex-1",children:[(0,s.jsx)("h3",{className:"text-sm font-medium text-gray-900",children:e.title}),(0,s.jsx)("p",{className:"text-sm text-gray-600 mt-1",children:e.message}),(0,s.jsx)("p",{className:"text-xs text-gray-400 mt-2",children:new Date(e.created_at).toLocaleString()})]}),!e.is_read&&(0,s.jsx)("button",{onClick:()=>u(e.id),className:"ml-4 p-1 text-gray-400 hover:text-primary-600",title:"Mark as read",children:(0,s.jsx)(i.Sul,{className:"h-5 w-5"})})]},e.id)),0===e.length&&(0,s.jsxs)("div",{className:"card text-center py-12",children:[(0,s.jsx)(i.Uet,{className:"h-12 w-12 text-gray-300 mx-auto mb-4"}),(0,s.jsx)("p",{className:"text-gray-500",children:"No notifications yet"})]})]})]})}},8222:function(e,t,r){"use strict";r.d(t,{h:function(){return o}});let s=r(2601).env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api";class a{setToken(e){this.token=e,e?localStorage.setItem("token",e):localStorage.removeItem("token")}getToken(){return this.token||localStorage.getItem("token")}async request(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=this.getToken(),a={"Content-Type":"application/json",...r&&{Authorization:"Bearer ".concat(r)},...t.headers},o=await fetch("".concat(s).concat(e),{...t,headers:a});if(!o.ok){let e=await o.json().catch(()=>({error:"Request failed"}));throw Error(e.error||e.message||"Request failed")}return o.json()}async register(e){return this.request("/auth/register",{method:"POST",body:JSON.stringify(e)})}async login(e){return this.request("/auth/login",{method:"POST",body:JSON.stringify(e)})}async getMe(){return this.request("/auth/me")}async getUsers(){return this.request("/users")}async getUser(e){return this.request("/users/".concat(e))}async updateUser(e,t){return this.request("/users/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async getProjects(){return this.request("/projects")}async getProject(e){return this.request("/projects/".concat(e))}async createProject(e){return this.request("/projects",{method:"POST",body:JSON.stringify(e)})}async updateProject(e,t){return this.request("/projects/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteProject(e){return this.request("/projects/".concat(e),{method:"DELETE"})}async addProjectMember(e,t,r){return this.request("/projects/".concat(e,"/members"),{method:"POST",body:JSON.stringify({user_id:t,role:r})})}async removeProjectMember(e,t){return this.request("/projects/".concat(e,"/members/").concat(t),{method:"DELETE"})}async getTasks(e){let t=new URLSearchParams;(null==e?void 0:e.projectId)&&t.append("projectId",e.projectId.toString()),(null==e?void 0:e.status)&&t.append("status",e.status),(null==e?void 0:e.priority)&&t.append("priority",e.priority),(null==e?void 0:e.assignee)&&t.append("assignee",e.assignee.toString()),(null==e?void 0:e.search)&&t.append("search",e.search);let r=t.toString();return this.request("/tasks".concat(r?"?".concat(r):""))}async getTask(e){return this.request("/tasks/".concat(e))}async createTask(e){return this.request("/tasks",{method:"POST",body:JSON.stringify(e)})}async updateTask(e,t){return this.request("/tasks/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteTask(e){return this.request("/tasks/".concat(e),{method:"DELETE"})}async addComment(e,t){return this.request("/tasks/".concat(e,"/comments"),{method:"POST",body:JSON.stringify({content:t})})}async getNotifications(){return this.request("/notifications")}async getUnreadCount(){return this.request("/notifications/unread-count")}async markAsRead(e){return this.request("/notifications/".concat(e,"/read"),{method:"PUT"})}async markAllAsRead(){return this.request("/notifications/mark-all-read",{method:"PUT"})}constructor(){this.token=null}}let o=new a},8960:function(e){!function(){var t={229:function(e){var t,r,s,a=e.exports={};function o(){throw Error("setTimeout has not been defined")}function n(){throw Error("clearTimeout has not been defined")}function i(e){if(t===setTimeout)return setTimeout(e,0);if((t===o||!t)&&setTimeout)return t=setTimeout,setTimeout(e,0);try{return t(e,0)}catch(r){try{return t.call(null,e,0)}catch(r){return t.call(this,e,0)}}}!function(){try{t="function"==typeof setTimeout?setTimeout:o}catch(e){t=o}try{r="function"==typeof clearTimeout?clearTimeout:n}catch(e){r=n}}();var c=[],l=!1,u=-1;function d(){l&&s&&(l=!1,s.length?c=s.concat(c):u=-1,c.length&&p())}function p(){if(!l){var e=i(d);l=!0;for(var t=c.length;t;){for(s=c,c=[];++u<t;)s&&s[u].run();u=-1,t=c.length}s=null,l=!1,function(e){if(r===clearTimeout)return clearTimeout(e);if((r===n||!r)&&clearTimeout)return r=clearTimeout,clearTimeout(e);try{r(e)}catch(t){try{return r.call(null,e)}catch(t){return r.call(this,e)}}}(e)}}function f(e,t){this.fun=e,this.array=t}function m(){}a.nextTick=function(e){var t=Array(arguments.length-1);if(arguments.length>1)for(var r=1;r<arguments.length;r++)t[r-1]=arguments[r];c.push(new f(e,t)),1!==c.length||l||i(p)},f.prototype.run=function(){this.fun.apply(null,this.array)},a.title="browser",a.browser=!0,a.env={},a.argv=[],a.version="",a.versions={},a.on=m,a.addListener=m,a.once=m,a.off=m,a.removeListener=m,a.removeAllListeners=m,a.emit=m,a.prependListener=m,a.prependOnceListener=m,a.listeners=function(e){return[]},a.binding=function(e){throw Error("process.binding is not supported")},a.cwd=function(){return"/"},a.chdir=function(e){throw Error("process.chdir is not supported")},a.umask=function(){return 0}}},r={};function s(e){var a=r[e];if(void 0!==a)return a.exports;var o=r[e]={exports:{}},n=!0;try{t[e](o,o.exports,s),n=!1}finally{n&&delete r[e]}return o.exports}s.ab="//";var a=s(229);e.exports=a}()},622:function(e,t,r){"use strict";var s=r(2265),a=Symbol.for("react.element"),o=(Symbol.for("react.fragment"),Object.prototype.hasOwnProperty),n=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,i={key:!0,ref:!0,__self:!0,__source:!0};function c(e,t,r){var s,c={},l=null,u=null;for(s in void 0!==r&&(l=""+r),void 0!==t.key&&(l=""+t.key),void 0!==t.ref&&(u=t.ref),t)o.call(t,s)&&!i.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===c[s]&&(c[s]=t[s]);return{$$typeof:a,type:e,key:l,ref:u,props:c,_owner:n.current}}t.jsx=c,t.jsxs=c},7437:function(e,t,r){"use strict";e.exports=r(622)},1172:function(e,t,r){"use strict";r.d(t,{w_:function(){return c}});var s=r(2265),a={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},o=s.createContext&&s.createContext(a),n=function(){return(n=Object.assign||function(e){for(var t,r=1,s=arguments.length;r<s;r++)for(var a in t=arguments[r])Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e}).apply(this,arguments)},i=function(e,t){var r={};for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&0>t.indexOf(s)&&(r[s]=e[s]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols)for(var a=0,s=Object.getOwnPropertySymbols(e);a<s.length;a++)0>t.indexOf(s[a])&&Object.prototype.propertyIsEnumerable.call(e,s[a])&&(r[s[a]]=e[s[a]]);return r};function c(e){return function(t){return s.createElement(l,n({attr:n({},e.attr)},t),function e(t){return t&&t.map(function(t,r){return s.createElement(t.tag,n({key:r},t.attr),e(t.child))})}(e.child))}}function l(e){var t=function(t){var r,a=e.attr,o=e.size,c=e.title,l=i(e,["attr","size","title"]),u=o||t.size||"1em";return t.className&&(r=t.className),e.className&&(r=(r?r+" ":"")+e.className),s.createElement("svg",n({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},t.attr,a,l,{className:r,style:n(n({color:e.color||t.color},t.style),e.style),height:u,width:u,xmlns:"http://www.w3.org/2000/svg"}),c&&s.createElement("title",null,c),e.children)};return void 0!==o?s.createElement(o.Consumer,null,function(e){return t(e)}):t(a)}},5925:function(e,t,r){"use strict";let s,a;r.r(t),r.d(t,{CheckmarkIcon:function(){return G},ErrorIcon:function(){return Y},LoaderIcon:function(){return V},ToastBar:function(){return ec},ToastIcon:function(){return er},Toaster:function(){return ep},default:function(){return ef},resolveValue:function(){return N},toast:function(){return z},useToaster:function(){return F},useToasterStore:function(){return D}});var o,n=r(2265);let i={data:""},c=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||i},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,u=/\/\*[^]*?\*\/|  +/g,d=/\n+/g,p=(e,t)=>{let r="",s="",a="";for(let o in e){let n=e[o];"@"==o[0]?"i"==o[1]?r=o+" "+n+";":s+="f"==o[1]?p(n,o):o+"{"+p(n,"k"==o[1]?"":t)+"}":"object"==typeof n?s+=p(n,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=n&&(o="-"==o[1]?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=p.p?p.p(o,n):o+":"+n+";")}return r+(t&&a?t+"{"+a+"}":a)+s},f={},m=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+m(e[r]);return t}return e},h=(e,t,r,s,a)=>{var o;let n=m(e),i=f[n]||(f[n]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(n));if(!f[i]){let t=n!==e?e:(e=>{let t,r,s=[{}];for(;t=l.exec(e.replace(u,""));)t[4]?s.shift():t[3]?(r=t[3].replace(d," ").trim(),s.unshift(s[0][r]=s[0][r]||{})):s[0][t[1]]=t[2].replace(d," ").trim();return s[0]})(e);f[i]=p(a?{["@keyframes "+i]:t}:t,r?"":"."+i)}let c=r&&f.g;return r&&(f.g=f[i]),o=f[i],c?t.data=t.data.replace(c,o):-1===t.data.indexOf(o)&&(t.data=s?o+t.data:t.data+o),i},y=(e,t,r)=>e.reduce((e,s,a)=>{let o=t[a];if(o&&o.call){let e=o(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":p(e,""):!1===e?"":e}return e+s+(null==o?"":o)},"");function g(e){let t=this||{},r=e.call?e(t.p):e;return h(r.unshift?r.raw?y(r,[].slice.call(arguments,1),t.p):r.reduce((e,r)=>Object.assign(e,r&&r.call?r(t.p):r),{}):r,c(t.target),t.g,t.o,t.k)}g.bind({g:1});let b,v,x,w=g.bind({k:1});function k(e,t){let r=this||{};return function(){let s=arguments;function a(o,n){let i=Object.assign({},o),c=i.className||a.className;r.p=Object.assign({theme:v&&v()},i),r.o=/go\d/.test(c),i.className=g.apply(r,s)+(c?" "+c:""),t&&(i.ref=n);let l=e;return e[0]&&(l=i.as||e,delete i.as),x&&l[0]&&x(i),b(l,i)}return t?t(a):a}}var j=e=>"function"==typeof e,N=(e,t)=>j(e)?e(t):e,E=(s=0,()=>(++s).toString()),T=()=>{if(void 0===a&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");a=!e||e.matches}return a},O="default",_=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:s}=t;return _(e,{type:e.toasts.find(e=>e.id===s.id)?1:0,toast:s});case 3:let{toastId:a}=t;return{...e,toasts:e.toasts.map(e=>e.id===a||void 0===a?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let o=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+o}))}}},P=[],S={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},C={},q=(e,t=O)=>{C[t]=_(C[t]||S,e),P.forEach(([e,r])=>{e===t&&r(C[t])})},I=e=>Object.keys(C).forEach(t=>q(e,t)),A=e=>Object.keys(C).find(t=>C[t].toasts.some(t=>t.id===e)),L=(e=O)=>t=>{q(t,e)},$={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},D=(e={},t=O)=>{let[r,s]=(0,n.useState)(C[t]||S),a=(0,n.useRef)(C[t]);(0,n.useEffect)(()=>(a.current!==C[t]&&s(C[t]),P.push([t,s]),()=>{let e=P.findIndex(([e])=>e===t);e>-1&&P.splice(e,1)}),[t]);let o=r.toasts.map(t=>{var r,s,a;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(s=e[t.type])?void 0:s.duration)||(null==e?void 0:e.duration)||$[t.type],style:{...e.style,...null==(a=e[t.type])?void 0:a.style,...t.style}}});return{...r,toasts:o}},U=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||E()}),R=e=>(t,r)=>{let s=U(t,e,r);return L(s.toasterId||A(s.id))({type:2,toast:s}),s.id},z=(e,t)=>R("blank")(e,t);z.error=R("error"),z.success=R("success"),z.loading=R("loading"),z.custom=R("custom"),z.dismiss=(e,t)=>{let r={type:3,toastId:e};t?L(t)(r):I(r)},z.dismissAll=e=>z.dismiss(void 0,e),z.remove=(e,t)=>{let r={type:4,toastId:e};t?L(t)(r):I(r)},z.removeAll=e=>z.remove(void 0,e),z.promise=(e,t,r)=>{let s=z.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let a=t.success?N(t.success,e):void 0;return a?z.success(a,{id:s,...r,...null==r?void 0:r.success}):z.dismiss(s),e}).catch(e=>{let a=t.error?N(t.error,e):void 0;a?z.error(a,{id:s,...r,...null==r?void 0:r.error}):z.dismiss(s)}),e};var M=1e3,F=(e,t="default")=>{let{toasts:r,pausedAt:s}=D(e,t),a=(0,n.useRef)(new Map).current,o=(0,n.useCallback)((e,t=M)=>{if(a.has(e))return;let r=setTimeout(()=>{a.delete(e),i({type:4,toastId:e})},t);a.set(e,r)},[]);(0,n.useEffect)(()=>{if(s)return;let e=Date.now(),a=r.map(r=>{if(r.duration===1/0)return;let s=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(s<0){r.visible&&z.dismiss(r.id);return}return setTimeout(()=>z.dismiss(r.id,t),s)});return()=>{a.forEach(e=>e&&clearTimeout(e))}},[r,s,t]);let i=(0,n.useCallback)(L(t),[t]),c=(0,n.useCallback)(()=>{i({type:5,time:Date.now()})},[i]),l=(0,n.useCallback)((e,t)=>{i({type:1,toast:{id:e,height:t}})},[i]),u=(0,n.useCallback)(()=>{s&&i({type:6,time:Date.now()})},[s,i]),d=(0,n.useCallback)((e,t)=>{let{reverseOrder:s=!1,gutter:a=8,defaultPosition:o}=t||{},n=r.filter(t=>(t.position||o)===(e.position||o)&&t.height),i=n.findIndex(t=>t.id===e.id),c=n.filter((e,t)=>t<i&&e.visible).length;return n.filter(e=>e.visible).slice(...s?[c+1]:[0,c]).reduce((e,t)=>e+(t.height||0)+a,0)},[r]);return(0,n.useEffect)(()=>{r.forEach(e=>{if(e.dismissed)o(e.id,e.removeDelay);else{let t=a.get(e.id);t&&(clearTimeout(t),a.delete(e.id))}})},[r,o]),{toasts:r,handlers:{updateHeight:l,startPause:c,endPause:u,calculateOffset:d}}},J=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,B=w`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,H=w`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,Y=k("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${J} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${B} 0.15s ease-out forwards;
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
    animation: ${H} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,W=w`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,V=k("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${W} 1s linear infinite;
`,X=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Z=w`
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
}`,G=k("div")`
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
`,K=k("div")`
  position: absolute;
`,Q=k("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,ee=w`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,et=k("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,er=({toast:e})=>{let{icon:t,type:r,iconTheme:s}=e;return void 0!==t?"string"==typeof t?n.createElement(et,null,t):t:"blank"===r?null:n.createElement(Q,null,n.createElement(V,{...s}),"loading"!==r&&n.createElement(K,null,"error"===r?n.createElement(Y,{...s}):n.createElement(G,{...s})))},es=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ea=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,eo=k("div")`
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
`,en=k("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,ei=(e,t)=>{let r=e.includes("top")?1:-1,[s,a]=T()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[es(r),ea(r)];return{animation:t?`${w(s)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${w(a)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},ec=n.memo(({toast:e,position:t,style:r,children:s})=>{let a=e.height?ei(e.position||t||"top-center",e.visible):{opacity:0},o=n.createElement(er,{toast:e}),i=n.createElement(en,{...e.ariaProps},N(e.message,e));return n.createElement(eo,{className:e.className,style:{...a,...r,...e.style}},"function"==typeof s?s({icon:o,message:i}):n.createElement(n.Fragment,null,o,i))});o=n.createElement,p.p=void 0,b=o,v=void 0,x=void 0;var el=({id:e,className:t,style:r,onHeightUpdate:s,children:a})=>{let o=n.useCallback(t=>{if(t){let r=()=>{s(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return n.createElement("div",{ref:o,className:t,style:r},a)},eu=(e,t)=>{let r=e.includes("top"),s=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:T()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...r?{top:0}:{bottom:0},...s}},ed=g`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,ep=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:s,children:a,toasterId:o,containerStyle:i,containerClassName:c})=>{let{toasts:l,handlers:u}=F(r,o);return n.createElement("div",{"data-rht-toaster":o||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...i},className:c,onMouseEnter:u.startPause,onMouseLeave:u.endPause},l.map(r=>{let o=r.position||t,i=eu(o,u.calculateOffset(r,{reverseOrder:e,gutter:s,defaultPosition:t}));return n.createElement(el,{id:r.id,key:r.id,onHeightUpdate:u.updateHeight,className:r.visible?ed:"",style:i},"custom"===r.type?N(r.message,r):a?a(r):n.createElement(ec,{toast:r,position:o}))}))},ef=z}},function(e){e.O(0,[982,971,938,744],function(){return e(e.s=8601)}),_N_E=e.O()}]);