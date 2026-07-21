(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[11],{403:function(e,t,s){Promise.resolve().then(s.bind(s,4218))},4218:function(e,t,s){"use strict";s.r(t),s.d(t,{default:function(){return d}});var r=s(7437),a=s(2265),o=s(4033),n=s(1396),i=s.n(n),l=s(2131),c=s(5925);function d(){let[e,t]=(0,a.useState)(""),[s,n]=(0,a.useState)(""),[d,u]=(0,a.useState)(""),[m,p]=(0,a.useState)(""),[f,h]=(0,a.useState)(!1),{register:y}=(0,l.a)(),g=(0,o.useRouter)(),b=async t=>{if(t.preventDefault(),d!==m){c.default.error("Passwords do not match");return}h(!0);try{await y(s,d,e),c.default.success("Account created successfully!"),g.push("/dashboard")}catch(e){c.default.error(e.message||"Registration failed")}finally{h(!1)}};return(0,r.jsxs)("div",{className:"min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8",children:[(0,r.jsxs)("div",{className:"sm:mx-auto sm:w-full sm:max-w-md",children:[(0,r.jsx)("h1",{className:"text-center text-3xl font-bold text-gray-900",children:"Task Manager"}),(0,r.jsx)("h2",{className:"mt-2 text-center text-sm text-gray-600",children:"Create your account"})]}),(0,r.jsx)("div",{className:"mt-8 sm:mx-auto sm:w-full sm:max-w-md",children:(0,r.jsxs)("div",{className:"bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10",children:[(0,r.jsxs)("form",{className:"space-y-6",onSubmit:b,children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"name",className:"block text-sm font-medium text-gray-700",children:"Full name"}),(0,r.jsx)("input",{id:"name",name:"name",type:"text",autoComplete:"name",required:!0,value:e,onChange:e=>t(e.target.value),className:"input-field mt-1"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"email",className:"block text-sm font-medium text-gray-700",children:"Email address"}),(0,r.jsx)("input",{id:"email",name:"email",type:"email",autoComplete:"email",required:!0,value:s,onChange:e=>n(e.target.value),className:"input-field mt-1"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"password",className:"block text-sm font-medium text-gray-700",children:"Password"}),(0,r.jsx)("input",{id:"password",name:"password",type:"password",autoComplete:"new-password",required:!0,value:d,onChange:e=>u(e.target.value),className:"input-field mt-1"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"confirmPassword",className:"block text-sm font-medium text-gray-700",children:"Confirm password"}),(0,r.jsx)("input",{id:"confirmPassword",name:"confirmPassword",type:"password",autoComplete:"new-password",required:!0,value:m,onChange:e=>p(e.target.value),className:"input-field mt-1"})]}),(0,r.jsx)("div",{children:(0,r.jsx)("button",{type:"submit",disabled:f,className:"btn-primary w-full",children:f?"Creating account...":"Create account"})})]}),(0,r.jsxs)("div",{className:"mt-6",children:[(0,r.jsxs)("div",{className:"relative",children:[(0,r.jsx)("div",{className:"absolute inset-0 flex items-center",children:(0,r.jsx)("div",{className:"w-full border-t border-gray-300"})}),(0,r.jsx)("div",{className:"relative flex justify-center text-sm",children:(0,r.jsx)("span",{className:"px-2 bg-white text-gray-500",children:"Already have an account?"})})]}),(0,r.jsx)("div",{className:"mt-6",children:(0,r.jsx)(i(),{href:"/",className:"btn-secondary w-full block text-center",children:"Sign in"})})]})]})})]})}},2131:function(e,t,s){"use strict";s.d(t,{H:function(){return i},a:function(){return l}});var r=s(7437),a=s(2265),o=s(8222);let n=(0,a.createContext)(void 0);function i(e){let{children:t}=e,[s,i]=(0,a.useState)(null),[l,c]=(0,a.useState)(!0);(0,a.useEffect)(()=>{d()},[]);let d=async()=>{try{if(o.h.getToken()){let{user:e}=await o.h.getMe();i(e)}}catch(e){o.h.setToken(null)}finally{c(!1)}},u=async(e,t)=>{let{token:s,user:r}=await o.h.login({email:e,password:t});o.h.setToken(s),i(r)},m=async(e,t,s)=>{let{token:r,user:a}=await o.h.register({email:e,password:t,name:s});o.h.setToken(r),i(a)};return(0,r.jsx)(n.Provider,{value:{user:s,loading:l,login:u,register:m,logout:()=>{o.h.setToken(null),i(null)}},children:t})}function l(){let e=(0,a.useContext)(n);if(void 0===e)throw Error("useAuth must be used within an AuthProvider");return e}},8222:function(e,t,s){"use strict";s.d(t,{h:function(){return o}});let r=s(2601).env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api";class a{setToken(e){this.token=e,e?localStorage.setItem("token",e):localStorage.removeItem("token")}getToken(){return this.token||localStorage.getItem("token")}async request(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=this.getToken(),a={"Content-Type":"application/json",...s&&{Authorization:"Bearer ".concat(s)},...t.headers},o=await fetch("".concat(r).concat(e),{...t,headers:a});if(!o.ok){let e=await o.json().catch(()=>({error:"Request failed"}));throw Error(e.error||e.message||"Request failed")}return o.json()}async register(e){return this.request("/auth/register",{method:"POST",body:JSON.stringify(e)})}async login(e){return this.request("/auth/login",{method:"POST",body:JSON.stringify(e)})}async getMe(){return this.request("/auth/me")}async getUsers(){return this.request("/users")}async getUser(e){return this.request("/users/".concat(e))}async updateUser(e,t){return this.request("/users/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async getProjects(){return this.request("/projects")}async getProject(e){return this.request("/projects/".concat(e))}async createProject(e){return this.request("/projects",{method:"POST",body:JSON.stringify(e)})}async updateProject(e,t){return this.request("/projects/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteProject(e){return this.request("/projects/".concat(e),{method:"DELETE"})}async addProjectMember(e,t,s){return this.request("/projects/".concat(e,"/members"),{method:"POST",body:JSON.stringify({user_id:t,role:s})})}async removeProjectMember(e,t){return this.request("/projects/".concat(e,"/members/").concat(t),{method:"DELETE"})}async getTasks(e){let t=new URLSearchParams;(null==e?void 0:e.projectId)&&t.append("projectId",e.projectId.toString()),(null==e?void 0:e.status)&&t.append("status",e.status),(null==e?void 0:e.priority)&&t.append("priority",e.priority),(null==e?void 0:e.assignee)&&t.append("assignee",e.assignee.toString()),(null==e?void 0:e.search)&&t.append("search",e.search);let s=t.toString();return this.request("/tasks".concat(s?"?".concat(s):""))}async getTask(e){return this.request("/tasks/".concat(e))}async createTask(e){return this.request("/tasks",{method:"POST",body:JSON.stringify(e)})}async updateTask(e,t){return this.request("/tasks/".concat(e),{method:"PUT",body:JSON.stringify(t)})}async deleteTask(e){return this.request("/tasks/".concat(e),{method:"DELETE"})}async addComment(e,t){return this.request("/tasks/".concat(e,"/comments"),{method:"POST",body:JSON.stringify({content:t})})}async getNotifications(){return this.request("/notifications")}async getUnreadCount(){return this.request("/notifications/unread-count")}async markAsRead(e){return this.request("/notifications/".concat(e,"/read"),{method:"PUT"})}async markAllAsRead(){return this.request("/notifications/mark-all-read",{method:"PUT"})}constructor(){this.token=null}}let o=new a},4033:function(e,t,s){e.exports=s(5313)},5925:function(e,t,s){"use strict";let r,a;s.r(t),s.d(t,{CheckmarkIcon:function(){return K},ErrorIcon:function(){return V},LoaderIcon:function(){return Y},ToastBar:function(){return el},ToastIcon:function(){return es},Toaster:function(){return em},default:function(){return ep},resolveValue:function(){return N},toast:function(){return M},useToaster:function(){return F},useToasterStore:function(){return U}});var o,n=s(2265);let i={data:""},l=e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||i},c=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,d=/\/\*[^]*?\*\/|  +/g,u=/\n+/g,m=(e,t)=>{let s="",r="",a="";for(let o in e){let n=e[o];"@"==o[0]?"i"==o[1]?s=o+" "+n+";":r+="f"==o[1]?m(n,o):o+"{"+m(n,"k"==o[1]?"":t)+"}":"object"==typeof n?r+=m(n,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=n&&(o="-"==o[1]?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=m.p?m.p(o,n):o+":"+n+";")}return s+(t&&a?t+"{"+a+"}":a)+r},p={},f=e=>{if("object"==typeof e){let t="";for(let s in e)t+=s+f(e[s]);return t}return e},h=(e,t,s,r,a)=>{var o;let n=f(e),i=p[n]||(p[n]=(e=>{let t=0,s=11;for(;t<e.length;)s=101*s+e.charCodeAt(t++)>>>0;return"go"+s})(n));if(!p[i]){let t=n!==e?e:(e=>{let t,s,r=[{}];for(;t=c.exec(e.replace(d,""));)t[4]?r.shift():t[3]?(s=t[3].replace(u," ").trim(),r.unshift(r[0][s]=r[0][s]||{})):r[0][t[1]]=t[2].replace(u," ").trim();return r[0]})(e);p[i]=m(a?{["@keyframes "+i]:t}:t,s?"":"."+i)}let l=s&&p.g;return s&&(p.g=p[i]),o=p[i],l?t.data=t.data.replace(l,o):-1===t.data.indexOf(o)&&(t.data=r?o+t.data:t.data+o),i},y=(e,t,s)=>e.reduce((e,r,a)=>{let o=t[a];if(o&&o.call){let e=o(s),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":m(e,""):!1===e?"":e}return e+r+(null==o?"":o)},"");function g(e){let t=this||{},s=e.call?e(t.p):e;return h(s.unshift?s.raw?y(s,[].slice.call(arguments,1),t.p):s.reduce((e,s)=>Object.assign(e,s&&s.call?s(t.p):s),{}):s,l(t.target),t.g,t.o,t.k)}g.bind({g:1});let b,x,v,w=g.bind({k:1});function j(e,t){let s=this||{};return function(){let r=arguments;function a(o,n){let i=Object.assign({},o),l=i.className||a.className;s.p=Object.assign({theme:x&&x()},i),s.o=/go\d/.test(l),i.className=g.apply(s,r)+(l?" "+l:""),t&&(i.ref=n);let c=e;return e[0]&&(c=i.as||e,delete i.as),v&&c[0]&&v(i),b(c,i)}return t?t(a):a}}var k=e=>"function"==typeof e,N=(e,t)=>k(e)?e(t):e,E=(r=0,()=>(++r).toString()),T=()=>{if(void 0===a&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");a=!e||e.matches}return a},P="default",S=(e,t)=>{let{toastLimit:s}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,s)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:r}=t;return S(e,{type:e.toasts.find(e=>e.id===r.id)?1:0,toast:r});case 3:let{toastId:a}=t;return{...e,toasts:e.toasts.map(e=>e.id===a||void 0===a?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let o=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+o}))}}},C=[],q={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},O={},I=(e,t=P)=>{O[t]=S(O[t]||q,e),C.forEach(([e,s])=>{e===t&&s(O[t])})},A=e=>Object.keys(O).forEach(t=>I(e,t)),$=e=>Object.keys(O).find(t=>O[t].toasts.some(t=>t.id===e)),D=(e=P)=>t=>{I(t,e)},_={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},U=(e={},t=P)=>{let[s,r]=(0,n.useState)(O[t]||q),a=(0,n.useRef)(O[t]);(0,n.useEffect)(()=>(a.current!==O[t]&&r(O[t]),C.push([t,r]),()=>{let e=C.findIndex(([e])=>e===t);e>-1&&C.splice(e,1)}),[t]);let o=s.toasts.map(t=>{var s,r,a;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(s=e[t.type])?void 0:s.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(r=e[t.type])?void 0:r.duration)||(null==e?void 0:e.duration)||_[t.type],style:{...e.style,...null==(a=e[t.type])?void 0:a.style,...t.style}}});return{...s,toasts:o}},L=(e,t="blank",s)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...s,id:(null==s?void 0:s.id)||E()}),z=e=>(t,s)=>{let r=L(t,e,s);return D(r.toasterId||$(r.id))({type:2,toast:r}),r.id},M=(e,t)=>z("blank")(e,t);M.error=z("error"),M.success=z("success"),M.loading=z("loading"),M.custom=z("custom"),M.dismiss=(e,t)=>{let s={type:3,toastId:e};t?D(t)(s):A(s)},M.dismissAll=e=>M.dismiss(void 0,e),M.remove=(e,t)=>{let s={type:4,toastId:e};t?D(t)(s):A(s)},M.removeAll=e=>M.remove(void 0,e),M.promise=(e,t,s)=>{let r=M.loading(t.loading,{...s,...null==s?void 0:s.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let a=t.success?N(t.success,e):void 0;return a?M.success(a,{id:r,...s,...null==s?void 0:s.success}):M.dismiss(r),e}).catch(e=>{let a=t.error?N(t.error,e):void 0;a?M.error(a,{id:r,...s,...null==s?void 0:s.error}):M.dismiss(r)}),e};var R=1e3,F=(e,t="default")=>{let{toasts:s,pausedAt:r}=U(e,t),a=(0,n.useRef)(new Map).current,o=(0,n.useCallback)((e,t=R)=>{if(a.has(e))return;let s=setTimeout(()=>{a.delete(e),i({type:4,toastId:e})},t);a.set(e,s)},[]);(0,n.useEffect)(()=>{if(r)return;let e=Date.now(),a=s.map(s=>{if(s.duration===1/0)return;let r=(s.duration||0)+s.pauseDuration-(e-s.createdAt);if(r<0){s.visible&&M.dismiss(s.id);return}return setTimeout(()=>M.dismiss(s.id,t),r)});return()=>{a.forEach(e=>e&&clearTimeout(e))}},[s,r,t]);let i=(0,n.useCallback)(D(t),[t]),l=(0,n.useCallback)(()=>{i({type:5,time:Date.now()})},[i]),c=(0,n.useCallback)((e,t)=>{i({type:1,toast:{id:e,height:t}})},[i]),d=(0,n.useCallback)(()=>{r&&i({type:6,time:Date.now()})},[r,i]),u=(0,n.useCallback)((e,t)=>{let{reverseOrder:r=!1,gutter:a=8,defaultPosition:o}=t||{},n=s.filter(t=>(t.position||o)===(e.position||o)&&t.height),i=n.findIndex(t=>t.id===e.id),l=n.filter((e,t)=>t<i&&e.visible).length;return n.filter(e=>e.visible).slice(...r?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+a,0)},[s]);return(0,n.useEffect)(()=>{s.forEach(e=>{if(e.dismissed)o(e.id,e.removeDelay);else{let t=a.get(e.id);t&&(clearTimeout(t),a.delete(e.id))}})},[s,o]),{toasts:s,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}},J=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,H=w`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,B=w`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,V=j("div")`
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
    animation: ${H} 0.15s ease-out forwards;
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
`,X=w`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Y=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${X} 1s linear infinite;
`,Z=w`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,G=w`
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
}`,K=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Z} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${G} 0.2s ease-out forwards;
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
`,Q=j("div")`
  position: absolute;
`,W=j("div")`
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
}`,et=j("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${ee} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,es=({toast:e})=>{let{icon:t,type:s,iconTheme:r}=e;return void 0!==t?"string"==typeof t?n.createElement(et,null,t):t:"blank"===s?null:n.createElement(W,null,n.createElement(Y,{...r}),"loading"!==s&&n.createElement(Q,null,"error"===s?n.createElement(V,{...r}):n.createElement(K,{...r})))},er=e=>`
0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ea=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}
`,eo=j("div")`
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
`,en=j("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,ei=(e,t)=>{let s=e.includes("top")?1:-1,[r,a]=T()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[er(s),ea(s)];return{animation:t?`${w(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${w(a)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},el=n.memo(({toast:e,position:t,style:s,children:r})=>{let a=e.height?ei(e.position||t||"top-center",e.visible):{opacity:0},o=n.createElement(es,{toast:e}),i=n.createElement(en,{...e.ariaProps},N(e.message,e));return n.createElement(eo,{className:e.className,style:{...a,...s,...e.style}},"function"==typeof r?r({icon:o,message:i}):n.createElement(n.Fragment,null,o,i))});o=n.createElement,m.p=void 0,b=o,x=void 0,v=void 0;var ec=({id:e,className:t,style:s,onHeightUpdate:r,children:a})=>{let o=n.useCallback(t=>{if(t){let s=()=>{r(e,t.getBoundingClientRect().height)};s(),new MutationObserver(s).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return n.createElement("div",{ref:o,className:t,style:s},a)},ed=(e,t)=>{let s=e.includes("top"),r=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:T()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(s?1:-1)}px)`,...s?{top:0}:{bottom:0},...r}},eu=g`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,em=({reverseOrder:e,position:t="top-center",toastOptions:s,gutter:r,children:a,toasterId:o,containerStyle:i,containerClassName:l})=>{let{toasts:c,handlers:d}=F(s,o);return n.createElement("div",{"data-rht-toaster":o||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...i},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(s=>{let o=s.position||t,i=ed(o,d.calculateOffset(s,{reverseOrder:e,gutter:r,defaultPosition:t}));return n.createElement(ec,{id:s.id,key:s.id,onHeightUpdate:d.updateHeight,className:s.visible?eu:"",style:i},"custom"===s.type?N(s.message,s):a?a(s):n.createElement(el,{toast:s,position:o}))}))},ep=M}},function(e){e.O(0,[922,971,938,744],function(){return e(e.s=403)}),_N_E=e.O()}]);