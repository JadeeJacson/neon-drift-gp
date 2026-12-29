(function(){const W=document.createElement("link").relList;if(W&&W.supports&&W.supports("modulepreload"))return;for(const K of document.querySelectorAll('link[rel="modulepreload"]'))Z(K);new MutationObserver(K=>{for(const J of K)if(J.type==="childList")for(const p of J.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&Z(p)}).observe(document,{childList:!0,subtree:!0});function Y(K){const J={};return K.integrity&&(J.integrity=K.integrity),K.referrerPolicy&&(J.referrerPolicy=K.referrerPolicy),K.crossOrigin==="use-credentials"?J.credentials="include":K.crossOrigin==="anonymous"?J.credentials="omit":J.credentials="same-origin",J}function Z(K){if(K.ep)return;K.ep=!0;const J=Y(K);fetch(K.href,J)}})();function pe(k){return k&&k.__esModule&&Object.prototype.hasOwnProperty.call(k,"default")?k.default:k}var zt={exports:{}},me=zt.exports,$t;function ge(){return $t||($t=1,(function(k,W){(function(Z,K){k.exports=K()})(me,()=>(()=>{var Y={50792:(p=>{var S=Object.prototype.hasOwnProperty,t="~";function d(){}Object.create&&(d.prototype=Object.create(null),new d().__proto__||(t=!1));function c(e,s,o){this.fn=e,this.context=s,this.once=o||!1}function h(e,s,o,i,a){if(typeof o!="function")throw new TypeError("The listener must be a function");var l=new c(o,i||e,a),f=t?t+s:s;return e._events[f]?e._events[f].fn?e._events[f]=[e._events[f],l]:e._events[f].push(l):(e._events[f]=l,e._eventsCount++),e}function r(e,s){--e._eventsCount===0?e._events=new d:delete e._events[s]}function n(){this._events=new d,this._eventsCount=0}n.prototype.eventNames=function(){var s=[],o,i;if(this._eventsCount===0)return s;for(i in o=this._events)S.call(o,i)&&s.push(t?i.slice(1):i);return Object.getOwnPropertySymbols?s.concat(Object.getOwnPropertySymbols(o)):s},n.prototype.listeners=function(s){var o=t?t+s:s,i=this._events[o];if(!i)return[];if(i.fn)return[i.fn];for(var a=0,l=i.length,f=new Array(l);a<l;a++)f[a]=i[a].fn;return f},n.prototype.listenerCount=function(s){var o=t?t+s:s,i=this._events[o];return i?i.fn?1:i.length:0},n.prototype.emit=function(s,o,i,a,l,f){var u=t?t+s:s;if(!this._events[u])return!1;var v=this._events[u],m=arguments.length,x,g;if(v.fn){switch(v.once&&this.removeListener(s,v.fn,void 0,!0),m){case 1:return v.fn.call(v.context),!0;case 2:return v.fn.call(v.context,o),!0;case 3:return v.fn.call(v.context,o,i),!0;case 4:return v.fn.call(v.context,o,i,a),!0;case 5:return v.fn.call(v.context,o,i,a,l),!0;case 6:return v.fn.call(v.context,o,i,a,l,f),!0}for(g=1,x=new Array(m-1);g<m;g++)x[g-1]=arguments[g];v.fn.apply(v.context,x)}else{var y=v.length,T;for(g=0;g<y;g++)switch(v[g].once&&this.removeListener(s,v[g].fn,void 0,!0),m){case 1:v[g].fn.call(v[g].context);break;case 2:v[g].fn.call(v[g].context,o);break;case 3:v[g].fn.call(v[g].context,o,i);break;case 4:v[g].fn.call(v[g].context,o,i,a);break;default:if(!x)for(T=1,x=new Array(m-1);T<m;T++)x[T-1]=arguments[T];v[g].fn.apply(v[g].context,x)}}return!0},n.prototype.on=function(s,o,i){return h(this,s,o,i,!1)},n.prototype.once=function(s,o,i){return h(this,s,o,i,!0)},n.prototype.removeListener=function(s,o,i,a){var l=t?t+s:s;if(!this._events[l])return this;if(!o)return r(this,l),this;var f=this._events[l];if(f.fn)f.fn===o&&(!a||f.once)&&(!i||f.context===i)&&r(this,l);else{for(var u=0,v=[],m=f.length;u<m;u++)(f[u].fn!==o||a&&!f[u].once||i&&f[u].context!==i)&&v.push(f[u]);v.length?this._events[l]=v.length===1?v[0]:v:r(this,l)}return this},n.prototype.removeAllListeners=function(s){var o;return s?(o=t?t+s:s,this._events[o]&&r(this,o)):(this._events=new d,this._eventsCount=0),this},n.prototype.off=n.prototype.removeListener,n.prototype.addListener=n.prototype.on,n.prefixed=t,n.EventEmitter=n,p.exports=n}),11517:((p,S,t)=>{/**
 * @author       samme
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(38829),c=function(h,r,n,e){for(var s=h[0],o=1;o<h.length;o++){var i=h[o];d(i,s,r,n,e),s=i}return h};p.exports=c}),80318:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"angle",r,n,e,s)};p.exports=c}),60757:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){for(var h=0;h<t.length;h++){var r=t[h];d.call(c,r)}return t};p.exports=S}),69927:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){c===void 0&&(c=0);for(var h=c;h<t.length;h++){var r=t[h],n=!0;for(var e in d)r[e]!==d[e]&&(n=!1);if(n)return r}return null};p.exports=S}),32265:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){c===void 0&&(c=0);for(var h=t.length-1;h>=c;h--){var r=t[h],n=!0;for(var e in d)r[e]!==d[e]&&(n=!1);if(n)return r}return null};p.exports=S}),94420:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(11879),c=t(60461),h=t(95540),r=t(29747),n=t(41481),e=new n({sys:{queueDepthSort:r,events:{once:r}}},0,0,1,1).setOrigin(0,0),s=function(o,i){i===void 0&&(i={});var a=i.hasOwnProperty("width"),l=i.hasOwnProperty("height"),f=h(i,"width",-1),u=h(i,"height",-1),v=h(i,"cellWidth",1),m=h(i,"cellHeight",v),x=h(i,"position",c.TOP_LEFT),g=h(i,"x",0),y=h(i,"y",0),T=0,C=0,E=f*v,A=u*m;e.setPosition(g,y),e.setSize(v,m);for(var P=0;P<o.length;P++)if(d(o[P],e,x),a&&f===-1)e.x+=v;else if(l&&u===-1)e.y+=m;else if(l&&!a){if(C+=m,e.y+=m,C===A&&(C=0,T+=v,e.y=y,e.x+=v,T===E))break}else if(T+=v,e.x+=v,T===E&&(T=0,C+=m,e.x=g,e.y+=m,C===A))break;return o};p.exports=s}),41721:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"alpha",r,n,e,s)};p.exports=c}),67285:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"x",r,n,e,s)};p.exports=c}),9074:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"x",r,e,o,i),d(h,"y",n,s,o,i)};p.exports=c}),75222:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"y",r,n,e,s)};p.exports=c}),22983:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c===void 0&&(c=0),h===void 0&&(h=6.28);for(var r=c,n=(h-c)/t.length,e=d.x,s=d.y,o=d.radius,i=0;i<t.length;i++)t[i].x=e+o*Math.cos(r),t[i].y=s+o*Math.sin(r),r+=n;return t};p.exports=S}),95253:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c===void 0&&(c=0),h===void 0&&(h=6.28);for(var r=c,n=(h-c)/t.length,e=d.width/2,s=d.height/2,o=0;o<t.length;o++)t[o].x=d.x+e*Math.cos(r),t[o].y=d.y+s*Math.sin(r),r+=n;return t};p.exports=S}),88505:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(15258),c=t(26708),h=function(r,n,e){var s;e?s=c(n,e,r.length):s=d(n,r.length);for(var o=0;o<r.length;o++){var i=r[o],a=s[o];i.x=a.x,i.y=a.y}return r};p.exports=h}),41346:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(14649),c=t(86003),h=t(49498),r=function(n,e,s){s===void 0&&(s=0);var o=d(e,!1,n.length);s>0?c(o,s):s<0&&h(o,Math.abs(s));for(var i=0;i<n.length;i++)n[i].x=o[i].x,n[i].y=o[i].y;return n};p.exports=r}),11575:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(84993),c=function(h,r,n){var e=d({x1:r.x1,y1:r.y1,x2:r.x2,y2:r.y2},n),s=d({x1:r.x2,y1:r.y2,x2:r.x3,y2:r.y3},n),o=d({x1:r.x3,y1:r.y3,x2:r.x1,y2:r.y1},n);e.pop(),s.pop(),o.pop(),e=e.concat(s,o);for(var i=e.length/h.length,a=0,l=0;l<h.length;l++){var f=h[l],u=e[Math.floor(a)];f.x=u.x,f.y=u.y,a+=i}return h};p.exports=c}),29953:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){for(var h=0;h<t.length;h++){var r=t[h];r.anims&&r.anims.play(d,c)}return t};p.exports=S}),66979:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h,r,n){h===void 0&&(h=0),r===void 0&&(r=0),n===void 0&&(n=1);var e,s=0,o=t.length;if(n===1)for(e=r;e<o;e++)t[e][d]+=c+s*h,s++;else for(e=r;e>=0;e--)t[e][d]+=c+s*h,s++;return t};p.exports=S}),43967:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h,r,n){h===void 0&&(h=0),r===void 0&&(r=0),n===void 0&&(n=1);var e,s=0,o=t.length;if(n===1)for(e=r;e<o;e++)t[e][d]=c+s*h,s++;else for(e=r;e>=0;e--)t[e][d]=c+s*h,s++;return t};p.exports=S}),88926:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(28176),c=function(h,r){for(var n=0;n<h.length;n++)d(r,h[n]);return h};p.exports=c}),33286:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(24820),c=function(h,r){for(var n=0;n<h.length;n++)d(r,h[n]);return h};p.exports=c}),96e3:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(65822),c=function(h,r){for(var n=0;n<h.length;n++)d(r,h[n]);return h};p.exports=c}),28789:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26597),c=function(h,r){for(var n=0;n<h.length;n++)d(r,h[n]);return h};p.exports=c}),97154:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(90260),c=function(h,r){for(var n=0;n<h.length;n++)d(r,h[n]);return h};p.exports=c}),20510:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"rotation",r,n,e,s)};p.exports=c}),91051:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(1163),c=t(20339),h=function(r,n,e){for(var s=n.x,o=n.y,i=0;i<r.length;i++){var a=r[i];d(a,s,o,e,Math.max(1,c(a.x,a.y,s,o)))}return r};p.exports=h}),76332:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(1163),c=function(h,r,n,e){var s=r.x,o=r.y;if(e===0)return h;for(var i=0;i<h.length;i++)d(h[i],s,o,n,e);return h};p.exports=c}),61619:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"scaleX",r,n,e,s)};p.exports=c}),94868:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"scaleX",r,e,o,i),d(h,"scaleY",n,s,o,i)};p.exports=c}),95532:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66979),c=function(h,r,n,e,s){return d(h,"scaleY",r,n,e,s)};p.exports=c}),8689:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"alpha",r,n,e,s)};p.exports=c}),2645:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e){return d(h,"blendMode",r,0,n,e)};p.exports=c}),32372:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"depth",r,n,e,s)};p.exports=c}),85373:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){for(var h=0;h<t.length;h++)t[h].setInteractive(d,c);return t};p.exports=S}),81583:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"originX",r,e,o,i),d(h,"originY",n,s,o,i),h.forEach(function(a){a.updateDisplayOrigin()}),h};p.exports=c}),79939:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"rotation",r,n,e,s)};p.exports=c}),2699:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"scaleX",r,e,o,i),d(h,"scaleY",n,s,o,i)};p.exports=c}),98739:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"scaleX",r,n,e,s)};p.exports=c}),98476:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"scaleY",r,n,e,s)};p.exports=c}),6207:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"scrollFactorX",r,e,o,i),d(h,"scrollFactorY",n,s,o,i)};p.exports=c}),6607:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"scrollFactorX",r,n,e,s)};p.exports=c}),72248:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"scrollFactorY",r,n,e,s)};p.exports=c}),14036:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h,r){for(var n=0;n<t.length;n++)t[n].setTint(d,c,h,r);return t};p.exports=S}),50159:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e){return d(h,"visible",r,0,n,e)};p.exports=c}),77597:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"x",r,n,e,s)};p.exports=c}),83194:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s,o,i){return n==null&&(n=r),d(h,"x",r,e,o,i),d(h,"y",n,s,o,i)};p.exports=c}),67678:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43967),c=function(h,r,n,e,s){return d(h,"y",r,n,e,s)};p.exports=c}),35850:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26099),c=function(h,r,n,e,s){e===void 0&&(e=0),s===void 0&&(s=new d);var o,i,a=h.length;if(a===1)o=h[0].x,i=h[0].y,h[0].x=r,h[0].y=n;else{var l=1,f=0;e===0&&(f=a-1,l=a-2),o=h[f].x,i=h[f].y,h[f].x=r,h[f].y=n;for(var u=0;u<a;u++)if(!(l>=a||l===-1)){var v=h[l],m=v.x,x=v.y;v.x=o,v.y=i,o=m,i=x,e===0?l--:l++}}return s.x=o,s.y=i,s};p.exports=c}),8628:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(33680),c=function(h){return d(h)};p.exports=c}),21837:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7602),c=function(h,r,n,e,s){s===void 0&&(s=!1);var o=Math.abs(e-n)/h.length,i;if(s)for(i=0;i<h.length;i++)h[i][r]+=d(i*o,n,e);else for(i=0;i<h.length;i++)h[i][r]=d(i*o,n,e);return h};p.exports=c}),21910:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(54261),c=function(h,r,n,e,s){s===void 0&&(s=!1);var o=Math.abs(e-n)/h.length,i;if(s)for(i=0;i<h.length;i++)h[i][r]+=d(i*o,n,e);else for(i=0;i<h.length;i++)h[i][r]=d(i*o,n,e);return h};p.exports=c}),62054:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h,r){if(r===void 0&&(r=!1),t.length===0)return t;if(t.length===1)return r?t[0][d]+=(h+c)/2:t[0][d]=(h+c)/2,t;var n=Math.abs(h-c)/(t.length-1),e;if(r)for(e=0;e<t.length;e++)t[e][d]+=e*n+c;else for(e=0;e<t.length;e++)t[e][d]=e*n+c;return t};p.exports=S}),79815:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){for(var d=0;d<t.length;d++)t[d].visible=!t[d].visible;return t};p.exports=S}),39665:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       samme <samme.npm@gmail.com>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(15994),c=function(h,r,n){n===void 0&&(n=0);for(var e=0;e<h.length;e++){var s=h[e];s.x=d(s.x,r.left-n,r.right+n),s.y=d(s.y,r.top-n,r.bottom+n)}return h};p.exports=c}),61061:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={AlignTo:t(11517),Angle:t(80318),Call:t(60757),GetFirst:t(69927),GetLast:t(32265),GridAlign:t(94420),IncAlpha:t(41721),IncX:t(67285),IncXY:t(9074),IncY:t(75222),PlaceOnCircle:t(22983),PlaceOnEllipse:t(95253),PlaceOnLine:t(88505),PlaceOnRectangle:t(41346),PlaceOnTriangle:t(11575),PlayAnimation:t(29953),PropertyValueInc:t(66979),PropertyValueSet:t(43967),RandomCircle:t(88926),RandomEllipse:t(33286),RandomLine:t(96e3),RandomRectangle:t(28789),RandomTriangle:t(97154),Rotate:t(20510),RotateAround:t(91051),RotateAroundDistance:t(76332),ScaleX:t(61619),ScaleXY:t(94868),ScaleY:t(95532),SetAlpha:t(8689),SetBlendMode:t(2645),SetDepth:t(32372),SetHitArea:t(85373),SetOrigin:t(81583),SetRotation:t(79939),SetScale:t(2699),SetScaleX:t(98739),SetScaleY:t(98476),SetScrollFactor:t(6207),SetScrollFactorX:t(6607),SetScrollFactorY:t(72248),SetTint:t(14036),SetVisible:t(50159),SetX:t(77597),SetXY:t(83194),SetY:t(67678),ShiftPosition:t(35850),Shuffle:t(8628),SmootherStep:t(21910),SmoothStep:t(21837),Spread:t(62054),ToggleVisible:t(79815),WrapInRectangle:t(39665)}}),42099:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(74943),r=t(81957),n=t(41138),e=t(35154),s=t(90126),o=new c({initialize:function(a,l,f){this.manager=a,this.key=l,this.type="frame",this.frames=this.getFrames(a.textureManager,e(f,"frames",[]),e(f,"defaultTextureKey",null),e(f,"sortFrames",!0)),this.frameRate=e(f,"frameRate",null),this.duration=e(f,"duration",null),this.msPerFrame,this.skipMissedFrames=e(f,"skipMissedFrames",!0),this.delay=e(f,"delay",0),this.repeat=e(f,"repeat",0),this.repeatDelay=e(f,"repeatDelay",0),this.yoyo=e(f,"yoyo",!1),this.showBeforeDelay=e(f,"showBeforeDelay",!1),this.showOnStart=e(f,"showOnStart",!1),this.hideOnComplete=e(f,"hideOnComplete",!1),this.randomFrame=e(f,"randomFrame",!1),this.paused=!1,this.calculateDuration(this,this.getTotalFrames(),this.duration,this.frameRate),this.manager.on&&(this.manager.on(h.PAUSE_ALL,this.pause,this),this.manager.on(h.RESUME_ALL,this.resume,this))},getTotalFrames:function(){return this.frames.length},calculateDuration:function(i,a,l,f){l===null&&f===null?(i.frameRate=24,i.duration=24/a*1e3):l&&f===null?(i.duration=l,i.frameRate=a/(l/1e3)):(i.frameRate=f,i.duration=a/f*1e3),i.msPerFrame=1e3/i.frameRate},addFrame:function(i){return this.addFrameAt(this.frames.length,i)},addFrameAt:function(i,a){var l=this.getFrames(this.manager.textureManager,a);if(l.length>0){if(i===0)this.frames=l.concat(this.frames);else if(i===this.frames.length)this.frames=this.frames.concat(l);else{var f=this.frames.slice(0,i),u=this.frames.slice(i);this.frames=f.concat(l,u)}this.updateFrameSequence()}return this},checkFrame:function(i){return i>=0&&i<this.frames.length},getFirstTick:function(i){i.accumulator=0,i.nextTick=i.frameRate===i.currentAnim.frameRate&&i.currentFrame.duration||i.msPerFrame},getFrameAt:function(i){return this.frames[i]},getFrames:function(i,a,l,f){f===void 0&&(f=!0);var u=[],v,m,x=1,g,y;if(typeof a=="string"){if(y=a,!i.exists(y))return console.warn('Texture "%s" not found',y),u;var T=i.get(y),C=T.getFrameNames();f&&s(C),a=[],C.forEach(function(F){a.push({key:y,frame:F})})}if(!Array.isArray(a)||a.length===0)return u;for(g=0;g<a.length;g++){var E=a[g],A=e(E,"key",l);if(A){var P=e(E,"frame",0),M=i.getFrame(A,P);if(!M){console.warn('Texture "%s" not found',A);continue}m=new n(A,P,x,M),m.duration=e(E,"duration",0),m.isFirst=!v,v&&(v.nextFrame=m,m.prevFrame=v),u.push(m),v=m,x++}}if(u.length>0){m.isLast=!0,m.nextFrame=u[0],u[0].prevFrame=m;var R=1/(u.length-1);for(g=0;g<u.length;g++)u[g].progress=g*R}return u},getNextTick:function(i){i.accumulator-=i.nextTick,i.nextTick=i.frameRate===i.currentAnim.frameRate&&i.currentFrame.duration||i.msPerFrame},getFrameByProgress:function(i){return i=d(i,0,1),r(i,this.frames,"progress")},nextFrame:function(i){var a=i.currentFrame;a.isLast?i.yoyo?this.handleYoyoFrame(i,!1):i.repeatCounter>0?i.inReverse&&i.forward?i.forward=!1:this.repeatAnimation(i):i.complete():this.updateAndGetNextTick(i,a.nextFrame)},handleYoyoFrame:function(i,a){if(a||(a=!1),i.inReverse===!a&&i.repeatCounter>0){(i.repeatDelay===0||i.pendingRepeat)&&(i.forward=a),this.repeatAnimation(i);return}if(i.inReverse!==a&&i.repeatCounter===0){i.complete();return}i.forward=a;var l=a?i.currentFrame.nextFrame:i.currentFrame.prevFrame;this.updateAndGetNextTick(i,l)},getLastFrame:function(){return this.frames[this.frames.length-1]},previousFrame:function(i){var a=i.currentFrame;a.isFirst?i.yoyo?this.handleYoyoFrame(i,!0):i.repeatCounter>0?i.inReverse&&!i.forward?this.repeatAnimation(i):(i.forward=!0,this.repeatAnimation(i)):i.complete():this.updateAndGetNextTick(i,a.prevFrame)},updateAndGetNextTick:function(i,a){i.setCurrentFrame(a),this.getNextTick(i)},removeFrame:function(i){var a=this.frames.indexOf(i);return a!==-1&&this.removeFrameAt(a),this},removeFrameAt:function(i){return this.frames.splice(i,1),this.updateFrameSequence(),this},repeatAnimation:function(i){if(i._pendingStop===2){if(i._pendingStopValue===0)return i.stop();i._pendingStopValue--}i.repeatDelay>0&&!i.pendingRepeat?(i.pendingRepeat=!0,i.accumulator-=i.nextTick,i.nextTick+=i.repeatDelay):(i.repeatCounter--,i.forward?i.setCurrentFrame(i.currentFrame.nextFrame):i.setCurrentFrame(i.currentFrame.prevFrame),i.isPlaying&&(this.getNextTick(i),i.handleRepeat()))},toJSON:function(){var i={key:this.key,type:this.type,frames:[],frameRate:this.frameRate,duration:this.duration,skipMissedFrames:this.skipMissedFrames,delay:this.delay,repeat:this.repeat,repeatDelay:this.repeatDelay,yoyo:this.yoyo,showBeforeDelay:this.showBeforeDelay,showOnStart:this.showOnStart,randomFrame:this.randomFrame,hideOnComplete:this.hideOnComplete};return this.frames.forEach(function(a){i.frames.push(a.toJSON())}),i},updateFrameSequence:function(){for(var i=this.frames.length,a=1/(i-1),l,f=0;f<i;f++)l=this.frames[f],l.index=f+1,l.isFirst=!1,l.isLast=!1,l.progress=f*a,f===0?(l.isFirst=!0,i===1?(l.isLast=!0,l.nextFrame=l,l.prevFrame=l):(l.isLast=!1,l.prevFrame=this.frames[i-1],l.nextFrame=this.frames[f+1])):f===i-1&&i>1?(l.isLast=!0,l.prevFrame=this.frames[i-2],l.nextFrame=this.frames[0]):i>1&&(l.prevFrame=this.frames[f-1],l.nextFrame=this.frames[f+1]);return this},pause:function(){return this.paused=!0,this},resume:function(){return this.paused=!1,this},destroy:function(){this.manager.off&&(this.manager.off(h.PAUSE_ALL,this.pause,this),this.manager.off(h.RESUME_ALL,this.resume,this)),this.manager.remove(this.key);for(var i=0;i<this.frames.length;i++)this.frames[i].destroy();this.frames=[],this.manager=null}});p.exports=o}),41138:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n,e,s,o){o===void 0&&(o=!1),this.textureKey=r,this.textureFrame=n,this.index=e,this.frame=s,this.isFirst=!1,this.isLast=!1,this.prevFrame=null,this.nextFrame=null,this.duration=0,this.progress=0,this.isKeyFrame=o},toJSON:function(){return{key:this.textureKey,frame:this.textureFrame,duration:this.duration,keyframe:this.isKeyFrame}},destroy:function(){this.frame=void 0}});p.exports=c}),60848:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(42099),c=t(83419),h=t(90330),r=t(50792),n=t(74943),e=t(8443),s=t(95540),o=t(35154),i=t(36383),a=t(20283),l=t(41836),f=new c({Extends:r,initialize:function(v){r.call(this),this.game=v,this.textureManager=null,this.globalTimeScale=1,this.anims=new h,this.mixes=new h,this.paused=!1,this.name="AnimationManager",v.events.once(e.BOOT,this.boot,this)},boot:function(){this.textureManager=this.game.textures,this.game.events.once(e.DESTROY,this.destroy,this)},addMix:function(u,v,m){var x=this.anims,g=this.mixes,y=typeof u=="string"?u:u.key,T=typeof v=="string"?v:v.key;if(x.has(y)&&x.has(T)){var C=g.get(y);C||(C={}),C[T]=m,g.set(y,C)}return this},removeMix:function(u,v){var m=this.mixes,x=typeof u=="string"?u:u.key,g=m.get(x);if(g)if(v){var y=typeof v=="string"?v:v.key;g.hasOwnProperty(y)&&delete g[y]}else v||m.delete(x);return this},getMix:function(u,v){var m=this.mixes,x=typeof u=="string"?u:u.key,g=typeof v=="string"?v:v.key,y=m.get(x);return y&&y.hasOwnProperty(g)?y[g]:0},add:function(u,v){return this.anims.has(u)?(console.warn("Animation key exists: "+u),this):(v.key=u,this.anims.set(u,v),this.emit(n.ADD_ANIMATION,u,v),this)},exists:function(u){return this.anims.has(u)},createFromAseprite:function(u,v,m){var x=[],g=this.game.cache.json.get(u);if(!g)return console.warn("No Aseprite data found for: "+u),x;var y=this,T=o(g,"meta",null),C=o(g,"frames",null);if(T&&C){var E=o(T,"frameTags",[]);E.forEach(function(A){var P=[],M=s(A,"name",null),R=s(A,"from",0),F=s(A,"to",0),w=s(A,"direction","forward");if(M&&(!v||v&&v.indexOf(M)>-1)){for(var I=0,U=R;U<=F;U++){var N=U.toString(),D=C[N];if(D){var B=s(D,"duration",i.MAX_SAFE_INTEGER);P.push({key:u,frame:N,duration:B}),I+=B}}w==="reverse"&&(P=P.reverse());var L={key:M,frames:P,duration:I,yoyo:w==="pingpong"},G;m?m.anims&&(G=m.anims.create(L)):G=y.create(L),G&&x.push(G)}})}return x},create:function(u){var v=u.key,m=!1;return v&&(m=this.get(v),m?console.warn("AnimationManager key already exists: "+v):(m=new d(this,v,u),this.anims.set(v,m),this.emit(n.ADD_ANIMATION,v,m))),m},fromJSON:function(u,v){v===void 0&&(v=!1),v&&this.anims.clear(),typeof u=="string"&&(u=JSON.parse(u));var m=[];if(u.hasOwnProperty("anims")&&Array.isArray(u.anims)){for(var x=0;x<u.anims.length;x++)m.push(this.create(u.anims[x]));u.hasOwnProperty("globalTimeScale")&&(this.globalTimeScale=u.globalTimeScale)}else u.hasOwnProperty("key")&&u.type==="frame"&&m.push(this.create(u));return m},generateFrameNames:function(u,v){var m=o(v,"prefix",""),x=o(v,"start",0),g=o(v,"end",0),y=o(v,"suffix",""),T=o(v,"zeroPad",0),C=o(v,"outputArray",[]),E=o(v,"frames",!1);if(!this.textureManager.exists(u))return console.warn('Texture "%s" not found',u),C;var A=this.textureManager.get(u);if(!A)return C;var P;if(v)for(E||(E=a(x,g)),P=0;P<E.length;P++){var M=m+l(E[P],T,"0",1)+y;A.has(M)?C.push({key:u,frame:M}):console.warn('Frame "%s" not found in texture "%s"',M,u)}else for(E=A.getFrameNames(),P=0;P<E.length;P++)C.push({key:u,frame:E[P]});return C},generateFrameNumbers:function(u,v){var m=o(v,"start",0),x=o(v,"end",-1),g=o(v,"first",!1),y=o(v,"outputArray",[]),T=o(v,"frames",!1);if(!this.textureManager.exists(u))return console.warn('Texture "%s" not found',u),y;var C=this.textureManager.get(u);if(!C)return y;g&&C.has(g)&&y.push({key:u,frame:g}),T||(x===-1&&(x=C.frameTotal-2),T=a(m,x));for(var E=0;E<T.length;E++){var A=T[E];C.has(A)?y.push({key:u,frame:A}):console.warn('Frame "%s" not found in texture "%s"',A,u)}return y},get:function(u){return this.anims.get(u)},getAnimsFromTexture:function(u){for(var v=this.textureManager.get(u),m=v.key,x=this.anims.getArray(),g=[],y=0;y<x.length;y++)for(var T=x[y],C=T.frames,E=0;E<C.length;E++)if(C[E].textureKey===m){g.push(T.key);break}return g},pauseAll:function(){return this.paused||(this.paused=!0,this.emit(n.PAUSE_ALL)),this},play:function(u,v){Array.isArray(v)||(v=[v]);for(var m=0;m<v.length;m++)v[m].anims.play(u);return this},staggerPlay:function(u,v,m,x){m===void 0&&(m=0),x===void 0&&(x=!0),Array.isArray(v)||(v=[v]);var g=v.length;x||g--;for(var y=0;y<v.length;y++){var T=m<0?Math.abs(m)*(g-y):m*y;v[y].anims.playAfterDelay(u,T)}return this},remove:function(u){var v=this.get(u);return v&&(this.emit(n.REMOVE_ANIMATION,u,v),this.anims.delete(u),this.removeMix(u)),v},resumeAll:function(){return this.paused&&(this.paused=!1,this.emit(n.RESUME_ALL)),this},toJSON:function(u){var v={anims:[],globalTimeScale:this.globalTimeScale};return u!==void 0&&u!==""?v.anims.push(this.anims.get(u).toJSON()):this.anims.each(function(m,x){v.anims.push(x.toJSON())}),v},destroy:function(){this.anims.clear(),this.mixes.clear(),this.textureManager=null,this.game=null}});p.exports=f}),9674:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(42099),c=t(30976),h=t(83419),r=t(90330),n=t(74943),e=t(95540),s=new h({initialize:function(i){this.parent=i,this.animationManager=i.scene.sys.anims,this.animationManager.on(n.REMOVE_ANIMATION,this.globalRemove,this),this.textureManager=this.animationManager.textureManager,this.anims=null,this.isPlaying=!1,this.hasStarted=!1,this.currentAnim=null,this.currentFrame=null,this.nextAnim=null,this.nextAnimsQueue=[],this.timeScale=1,this.frameRate=0,this.duration=0,this.msPerFrame=0,this.skipMissedFrames=!0,this.randomFrame=!1,this.delay=0,this.repeat=0,this.repeatDelay=0,this.yoyo=!1,this.showBeforeDelay=!1,this.showOnStart=!1,this.hideOnComplete=!1,this.forward=!0,this.inReverse=!1,this.accumulator=0,this.nextTick=0,this.delayCounter=0,this.repeatCounter=0,this.pendingRepeat=!1,this._paused=!1,this._wasPlaying=!1,this._pendingStop=0,this._pendingStopValue},chain:function(o){var i=this.parent;if(o===void 0)return this.nextAnimsQueue.length=0,this.nextAnim=null,i;Array.isArray(o)||(o=[o]);for(var a=0;a<o.length;a++){var l=o[a];this.nextAnim?this.nextAnimsQueue.push(l):this.nextAnim=l}return this.parent},getName:function(){return this.currentAnim?this.currentAnim.key:""},getFrameName:function(){return this.currentFrame?this.currentFrame.textureFrame:""},load:function(o){this.isPlaying&&this.stop();var i=this.animationManager,a=typeof o=="string"?o:e(o,"key",null),l=this.exists(a)?this.get(a):i.get(a);if(!l)console.warn("Missing animation: "+a);else{this.currentAnim=l;var f=l.getTotalFrames(),u=e(o,"frameRate",l.frameRate),v=e(o,"duration",l.duration);l.calculateDuration(this,f,v,u),this.delay=e(o,"delay",l.delay),this.repeat=e(o,"repeat",l.repeat),this.repeatDelay=e(o,"repeatDelay",l.repeatDelay),this.yoyo=e(o,"yoyo",l.yoyo),this.showBeforeDelay=e(o,"showBeforeDelay",l.showBeforeDelay),this.showOnStart=e(o,"showOnStart",l.showOnStart),this.hideOnComplete=e(o,"hideOnComplete",l.hideOnComplete),this.skipMissedFrames=e(o,"skipMissedFrames",l.skipMissedFrames),this.randomFrame=e(o,"randomFrame",l.randomFrame),this.timeScale=e(o,"timeScale",this.timeScale);var m=e(o,"startFrame",0);m>f&&(m=0),this.randomFrame&&(m=c(0,f-1));var x=l.frames[m];m===0&&!this.forward&&(x=l.getLastFrame()),this.currentFrame=x}return this.parent},pause:function(o){return this._paused||(this._paused=!0,this._wasPlaying=this.isPlaying,this.isPlaying=!1),o!==void 0&&this.setCurrentFrame(o),this.parent},resume:function(o){return this._paused&&(this._paused=!1,this.isPlaying=this._wasPlaying),o!==void 0&&this.setCurrentFrame(o),this.parent},playAfterDelay:function(o,i){if(!this.isPlaying)this.delayCounter=i,this.play(o,!0);else{var a=this.nextAnim,l=this.nextAnimsQueue;a&&l.unshift(a),this.nextAnim=o,this._pendingStop=1,this._pendingStopValue=i}return this.parent},playAfterRepeat:function(o,i){if(i===void 0&&(i=1),!this.isPlaying)this.play(o);else{var a=this.nextAnim,l=this.nextAnimsQueue;a&&l.unshift(a),this.repeatCounter!==-1&&i>this.repeatCounter&&(i=this.repeatCounter),this.nextAnim=o,this._pendingStop=2,this._pendingStopValue=i}return this.parent},play:function(o,i){i===void 0&&(i=!1);var a=this.currentAnim,l=this.parent,f=typeof o=="string"?o:o.key;if(i&&this.isPlaying&&a.key===f)return l;if(a&&this.isPlaying){var u=this.animationManager.getMix(a.key,o);if(u>0)return this.playAfterDelay(o,u)}return this.forward=!0,this.inReverse=!1,this._paused=!1,this._wasPlaying=!0,this.startAnimation(o)},playReverse:function(o,i){i===void 0&&(i=!1);var a=typeof o=="string"?o:o.key;return i&&this.isPlaying&&this.currentAnim.key===a?this.parent:(this.forward=!1,this.inReverse=!0,this._paused=!1,this._wasPlaying=!0,this.startAnimation(o))},startAnimation:function(o){this.load(o);var i=this.currentAnim,a=this.parent;return i&&(this.repeatCounter=this.repeat===-1?Number.MAX_VALUE:this.repeat,i.getFirstTick(this),this.isPlaying=!0,this.pendingRepeat=!1,this.hasStarted=!1,this._pendingStop=0,this._pendingStopValue=0,this._paused=!1,this.delayCounter+=this.delay,this.delayCounter===0?this.handleStart():this.showBeforeDelay&&this.setCurrentFrame(this.currentFrame)),a},handleStart:function(){this.showOnStart&&this.parent.setVisible(!0),this.setCurrentFrame(this.currentFrame),this.hasStarted=!0,this.emitEvents(n.ANIMATION_START)},handleRepeat:function(){this.pendingRepeat=!1,this.emitEvents(n.ANIMATION_REPEAT)},handleStop:function(){this._pendingStop=0,this.isPlaying=!1,this.emitEvents(n.ANIMATION_STOP)},handleComplete:function(){this._pendingStop=0,this.isPlaying=!1,this.hideOnComplete&&this.parent.setVisible(!1),this.emitEvents(n.ANIMATION_COMPLETE,n.ANIMATION_COMPLETE_KEY)},emitEvents:function(o,i){var a=this.currentAnim;if(a){var l=this.currentFrame,f=this.parent,u=l.textureFrame;f.emit(o,a,l,f,u),i&&f.emit(i+a.key,a,l,f,u)}},reverse:function(){return this.isPlaying&&(this.inReverse=!this.inReverse,this.forward=!this.forward),this.parent},getProgress:function(){var o=this.currentFrame;if(!o)return 0;var i=o.progress;return this.inReverse&&(i*=-1),i},setProgress:function(o){return this.forward||(o=1-o),this.setCurrentFrame(this.currentAnim.getFrameByProgress(o)),this.parent},setRepeat:function(o){return this.repeatCounter=o===-1?Number.MAX_VALUE:o,this.parent},globalRemove:function(o,i){i===void 0&&(i=this.currentAnim),this.isPlaying&&i.key===this.currentAnim.key&&(this.stop(),this.setCurrentFrame(this.currentAnim.frames[0]))},restart:function(o,i){o===void 0&&(o=!1),i===void 0&&(i=!1);var a=this.currentAnim,l=this.parent;return a?(i&&(this.repeatCounter=this.repeat===-1?Number.MAX_VALUE:this.repeat),a.getFirstTick(this),this.emitEvents(n.ANIMATION_RESTART),this.isPlaying=!0,this.pendingRepeat=!1,this.hasStarted=!o,this._pendingStop=0,this._pendingStopValue=0,this._paused=!1,this.setCurrentFrame(a.frames[0]),this.parent):l},complete:function(){if(this._pendingStop=0,this.isPlaying=!1,this.currentAnim&&this.handleComplete(),this.nextAnim){var o=this.nextAnim;this.nextAnim=this.nextAnimsQueue.length>0?this.nextAnimsQueue.shift():null,this.play(o)}return this.parent},stop:function(){if(this._pendingStop=0,this.isPlaying=!1,this.delayCounter=0,this.currentAnim&&this.handleStop(),this.nextAnim){var o=this.nextAnim;this.nextAnim=this.nextAnimsQueue.shift(),this.play(o)}return this.parent},stopAfterDelay:function(o){return this._pendingStop=1,this._pendingStopValue=o,this.parent},stopAfterRepeat:function(o){return o===void 0&&(o=1),this.repeatCounter!==-1&&o>this.repeatCounter&&(o=this.repeatCounter),this._pendingStop=2,this._pendingStopValue=o,this.parent},stopOnFrame:function(o){return this._pendingStop=3,this._pendingStopValue=o,this.parent},getTotalFrames:function(){return this.currentAnim?this.currentAnim.getTotalFrames():0},update:function(o,i){var a=this.currentAnim;if(!(!this.isPlaying||!a||a.paused)){if(this.accumulator+=i*this.timeScale*this.animationManager.globalTimeScale,this._pendingStop===1&&(this._pendingStopValue-=i,this._pendingStopValue<=0))return this.stop();if(!this.hasStarted)this.accumulator>=this.delayCounter&&(this.accumulator-=this.delayCounter,this.handleStart());else if(this.accumulator>=this.nextTick&&(this.forward?a.nextFrame(this):a.previousFrame(this),this.isPlaying&&this._pendingStop===0&&this.skipMissedFrames&&this.accumulator>this.nextTick)){var l=0;do this.forward?a.nextFrame(this):a.previousFrame(this),l++;while(this.isPlaying&&this.accumulator>this.nextTick&&l<60)}}},setCurrentFrame:function(o){var i=this.parent;return this.currentFrame=o,i.texture=o.frame.texture,i.frame=o.frame,i.isCropped&&i.frame.updateCropUVs(i._crop,i.flipX,i.flipY),o.setAlpha&&(i.alpha=o.alpha),i.setSizeToFrame(),i._originComponent&&(o.frame.customPivot?i.setOrigin(o.frame.pivotX,o.frame.pivotY):i.updateDisplayOrigin()),this.isPlaying&&this.hasStarted&&(this.emitEvents(n.ANIMATION_UPDATE),this._pendingStop===3&&this._pendingStopValue===o&&this.stop()),i},nextFrame:function(){return this.currentAnim&&this.currentAnim.nextFrame(this),this.parent},previousFrame:function(){return this.currentAnim&&this.currentAnim.previousFrame(this),this.parent},get:function(o){return this.anims?this.anims.get(o):null},exists:function(o){return this.anims?this.anims.has(o):!1},create:function(o){var i=o.key,a=!1;return i&&(a=this.get(i),a?console.warn("Animation key already exists: "+i):(a=new d(this,i,o),this.anims||(this.anims=new r),this.anims.set(i,a))),a},createFromAseprite:function(o,i){return this.animationManager.createFromAseprite(o,i,this.parent)},generateFrameNames:function(o,i){return this.animationManager.generateFrameNames(o,i)},generateFrameNumbers:function(o,i){return this.animationManager.generateFrameNumbers(o,i)},remove:function(o){var i=this.get(o);return i&&(this.currentAnim===i&&this.stop(),this.anims.delete(o)),i},destroy:function(){this.animationManager.off(n.REMOVE_ANIMATION,this.globalRemove,this),this.anims&&this.anims.clear(),this.animationManager=null,this.parent=null,this.nextAnim=null,this.nextAnimsQueue.length=0,this.currentAnim=null,this.currentFrame=null},isPaused:{get:function(){return this._paused}}});p.exports=s}),57090:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="add"}),25312:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationcomplete"}),89580:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationcomplete-"}),52860:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationrepeat"}),63850:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationrestart"}),99085:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationstart"}),28087:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationstop"}),1794:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="animationupdate"}),52562:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="pauseall"}),57953:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="remove"}),68339:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="resumeall"}),74943:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={ADD_ANIMATION:t(57090),ANIMATION_COMPLETE:t(25312),ANIMATION_COMPLETE_KEY:t(89580),ANIMATION_REPEAT:t(52860),ANIMATION_RESTART:t(63850),ANIMATION_START:t(99085),ANIMATION_STOP:t(28087),ANIMATION_UPDATE:t(1794),PAUSE_ALL:t(52562),REMOVE_ANIMATION:t(57953),RESUME_ALL:t(68339)}}),60421:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Animation:t(42099),AnimationFrame:t(41138),AnimationManager:t(60848),AnimationState:t(9674),Events:t(74943)}}),2161:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(90330),h=t(50792),r=t(24736),n=new d({initialize:function(){this.entries=new c,this.events=new h},add:function(e,s){return this.entries.set(e,s),this.events.emit(r.ADD,this,e,s),this},has:function(e){return this.entries.has(e)},exists:function(e){return this.entries.has(e)},get:function(e){return this.entries.get(e)},remove:function(e){var s=this.get(e);return s&&(this.entries.delete(e),this.events.emit(r.REMOVE,this,e,s.data)),this},getKeys:function(){return this.entries.keys()},destroy:function(){this.entries.clear(),this.events.removeAllListeners(),this.entries=null,this.events=null}});p.exports=n}),24047:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(2161),c=t(83419),h=t(8443),r=new c({initialize:function(e){this.game=e,this.binary=new d,this.bitmapFont=new d,this.json=new d,this.physics=new d,this.shader=new d,this.audio=new d,this.video=new d,this.text=new d,this.html=new d,this.obj=new d,this.tilemap=new d,this.xml=new d,this.custom={},this.game.events.once(h.DESTROY,this.destroy,this)},addCustom:function(n){return this.custom.hasOwnProperty(n)||(this.custom[n]=new d),this.custom[n]},destroy:function(){for(var n=["binary","bitmapFont","json","physics","shader","audio","video","text","html","obj","tilemap","xml"],e=0;e<n.length;e++)this[n[e]].destroy(),this[n[e]]=null;for(var s in this.custom)this.custom[s].destroy();this.custom=null,this.game=null}});p.exports=r}),51464:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="add"}),59261:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="remove"}),24736:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={ADD:t(51464),REMOVE:t(59261)}}),83388:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={BaseCache:t(2161),CacheManager:t(24047),Events:t(24736)}}),71911:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(39506),r=t(50792),n=t(19715),e=t(87841),s=t(61340),o=t(80333),i=t(26099),a=new d({Extends:r,Mixins:[c.AlphaSingle,c.Visible],initialize:function(f,u,v,m){f===void 0&&(f=0),u===void 0&&(u=0),v===void 0&&(v=0),m===void 0&&(m=0),r.call(this),this.scene,this.sceneManager,this.scaleManager,this.cameraManager,this.id=0,this.name="",this.roundPixels=!1,this.useBounds=!1,this.worldView=new e,this.dirty=!0,this._x=f,this._y=u,this._width=v,this._height=m,this._bounds=new e,this._scrollX=0,this._scrollY=0,this._zoomX=1,this._zoomY=1,this._rotation=0,this.matrix=new s,this.transparent=!0,this.backgroundColor=o("rgba(0,0,0,0)"),this.disableCull=!1,this.culledObjects=[],this.midPoint=new i(v/2,m/2),this.originX=.5,this.originY=.5,this._customViewport=!1,this.mask=null,this._maskCamera=null,this.renderList=[],this.isSceneCamera=!0,this.renderRoundPixels=!0},addToRenderList:function(l){this.renderList.push(l)},setOrigin:function(l,f){return l===void 0&&(l=.5),f===void 0&&(f=l),this.originX=l,this.originY=f,this},getScroll:function(l,f,u){u===void 0&&(u=new i);var v=this.width*.5,m=this.height*.5;return u.x=l-v,u.y=f-m,this.useBounds&&(u.x=this.clampX(u.x),u.y=this.clampY(u.y)),u},centerOnX:function(l){var f=this.width*.5;return this.midPoint.x=l,this.scrollX=l-f,this.useBounds&&(this.scrollX=this.clampX(this.scrollX)),this},centerOnY:function(l){var f=this.height*.5;return this.midPoint.y=l,this.scrollY=l-f,this.useBounds&&(this.scrollY=this.clampY(this.scrollY)),this},centerOn:function(l,f){return this.centerOnX(l),this.centerOnY(f),this},centerToBounds:function(){if(this.useBounds){var l=this._bounds,f=this.width*.5,u=this.height*.5;this.midPoint.set(l.centerX,l.centerY),this.scrollX=l.centerX-f,this.scrollY=l.centerY-u}return this},centerToSize:function(){return this.scrollX=this.width*.5,this.scrollY=this.height*.5,this},cull:function(l){if(this.disableCull)return l;var f=this.matrix.matrix,u=f[0],v=f[1],m=f[2],x=f[3],g=u*x-v*m;if(!g)return l;var y=f[4],T=f[5],C=this.scrollX,E=this.scrollY,A=this.width,P=this.height,M=this.y,R=M+P,F=this.x,w=F+A,I=this.culledObjects,U=l.length;g=1/g,I.length=0;for(var N=0;N<U;++N){var D=l[N];if(!D.hasOwnProperty("width")||D.parentContainer){I.push(D);continue}var B=D.width,L=D.height,G=D.x-C*D.scrollFactorX-B*D.originX,O=D.y-E*D.scrollFactorY-L*D.originY,z=G*u+O*m+y,X=G*v+O*x+T,V=(G+B)*u+(O+L)*m+y,b=(G+B)*v+(O+L)*x+T;V>F&&z<w&&b>M&&X<R&&I.push(D)}return I},getWorldPoint:function(l,f,u){u===void 0&&(u=new i);var v=this.matrix.matrix,m=v[0],x=v[1],g=v[2],y=v[3],T=v[4],C=v[5],E=m*y-x*g;if(!E)return u.x=l,u.y=f,u;E=1/E;var A=y*E,P=-x*E,M=-g*E,R=m*E,F=(g*C-y*T)*E,w=(x*T-m*C)*E,I=Math.cos(this.rotation),U=Math.sin(this.rotation),N=this.zoomX,D=this.zoomY,B=this.scrollX,L=this.scrollY,G=l+(B*I-L*U)*N,O=f+(B*U+L*I)*D;return u.x=G*A+O*M+F,u.y=G*P+O*R+w,u},ignore:function(l){var f=this.id;Array.isArray(l)||(l=[l]);for(var u=0;u<l.length;u++){var v=l[u];Array.isArray(v)?this.ignore(v):v.isParent?this.ignore(v.getChildren()):v.cameraFilter|=f}return this},clampX:function(l){var f=this._bounds,u=this.displayWidth,v=f.x+(u-this.width)/2,m=Math.max(v,v+f.width-u);return l<v?l=v:l>m&&(l=m),l},clampY:function(l){var f=this._bounds,u=this.displayHeight,v=f.y+(u-this.height)/2,m=Math.max(v,v+f.height-u);return l<v?l=v:l>m&&(l=m),l},removeBounds:function(){return this.useBounds=!1,this.dirty=!0,this._bounds.setEmpty(),this},setAngle:function(l){return l===void 0&&(l=0),this.rotation=h(l),this},setBackgroundColor:function(l){return l===void 0&&(l="rgba(0,0,0,0)"),this.backgroundColor=o(l),this.transparent=this.backgroundColor.alpha===0,this},setBounds:function(l,f,u,v,m){return m===void 0&&(m=!1),this._bounds.setTo(l,f,u,v),this.dirty=!0,this.useBounds=!0,m?this.centerToBounds():(this.scrollX=this.clampX(this.scrollX),this.scrollY=this.clampY(this.scrollY)),this},getBounds:function(l){l===void 0&&(l=new e);var f=this._bounds;return l.setTo(f.x,f.y,f.width,f.height),l},setName:function(l){return l===void 0&&(l=""),this.name=l,this},setPosition:function(l,f){return f===void 0&&(f=l),this.x=l,this.y=f,this},setRotation:function(l){return l===void 0&&(l=0),this.rotation=l,this},setRoundPixels:function(l){return this.roundPixels=l,this},setScene:function(l,f){f===void 0&&(f=!0),this.scene&&this._customViewport&&this.sceneManager.customViewports--,this.scene=l,this.isSceneCamera=f;var u=l.sys;return this.sceneManager=u.game.scene,this.scaleManager=u.scale,this.cameraManager=u.cameras,this.updateSystem(),this},setScroll:function(l,f){return f===void 0&&(f=l),this.scrollX=l,this.scrollY=f,this},setSize:function(l,f){return f===void 0&&(f=l),this.width=l,this.height=f,this},setViewport:function(l,f,u,v){return this.x=l,this.y=f,this.width=u,this.height=v,this},setZoom:function(l,f){return l===void 0&&(l=1),f===void 0&&(f=l),l===0&&(l=.001),f===0&&(f=.001),this.zoomX=l,this.zoomY=f,this},setMask:function(l,f){return f===void 0&&(f=!0),this.mask=l,this._maskCamera=f?this.cameraManager.default:this,this},clearMask:function(l){return l===void 0&&(l=!1),l&&this.mask&&this.mask.destroy(),this.mask=null,this},toJSON:function(){var l={name:this.name,x:this.x,y:this.y,width:this.width,height:this.height,zoom:this.zoom,rotation:this.rotation,roundPixels:this.roundPixels,scrollX:this.scrollX,scrollY:this.scrollY,backgroundColor:this.backgroundColor.rgba};return this.useBounds&&(l.bounds={x:this._bounds.x,y:this._bounds.y,width:this._bounds.width,height:this._bounds.height}),l},update:function(){},setIsSceneCamera:function(l){return this.isSceneCamera=l,this},updateSystem:function(){if(!(!this.scaleManager||!this.isSceneCamera)){var l=this._x!==0||this._y!==0||this.scaleManager.width!==this._width||this.scaleManager.height!==this._height,f=this.sceneManager;l&&!this._customViewport?f.customViewports++:!l&&this._customViewport&&f.customViewports--,this.dirty=!0,this._customViewport=l}},destroy:function(){this.emit(n.DESTROY,this),this.removeAllListeners(),this.matrix.destroy(),this.culledObjects=[],this._customViewport&&this.sceneManager.customViewports--,this.renderList=[],this._bounds=null,this.scene=null,this.scaleManager=null,this.sceneManager=null,this.cameraManager=null},x:{get:function(){return this._x},set:function(l){this._x=l,this.updateSystem()}},y:{get:function(){return this._y},set:function(l){this._y=l,this.updateSystem()}},width:{get:function(){return this._width},set:function(l){this._width=l,this.updateSystem()}},height:{get:function(){return this._height},set:function(l){this._height=l,this.updateSystem()}},scrollX:{get:function(){return this._scrollX},set:function(l){l!==this._scrollX&&(this._scrollX=l,this.dirty=!0)}},scrollY:{get:function(){return this._scrollY},set:function(l){l!==this._scrollY&&(this._scrollY=l,this.dirty=!0)}},zoom:{get:function(){return(this._zoomX+this._zoomY)/2},set:function(l){this._zoomX=l,this._zoomY=l,this.dirty=!0}},zoomX:{get:function(){return this._zoomX},set:function(l){this._zoomX=l,this.dirty=!0}},zoomY:{get:function(){return this._zoomY},set:function(l){this._zoomY=l,this.dirty=!0}},rotation:{get:function(){return this._rotation},set:function(l){this._rotation=l,this.dirty=!0}},centerX:{get:function(){return this.x+.5*this.width}},centerY:{get:function(){return this.y+.5*this.height}},displayWidth:{get:function(){return this.width/this.zoomX}},displayHeight:{get:function(){return this.height/this.zoomY}}});p.exports=a}),38058:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(71911),c=t(67502),h=t(45319),r=t(83419),n=t(31401),e=t(20052),s=t(19715),o=t(28915),i=t(87841),a=t(26099),l=new r({Extends:d,Mixins:[n.PostPipeline],initialize:function(u,v,m,x){d.call(this,u,v,m,x),this.initPostPipeline(),this.inputEnabled=!0,this.fadeEffect=new e.Fade(this),this.flashEffect=new e.Flash(this),this.shakeEffect=new e.Shake(this),this.panEffect=new e.Pan(this),this.rotateToEffect=new e.RotateTo(this),this.zoomEffect=new e.Zoom(this),this.lerp=new a(1,1),this.followOffset=new a,this.deadzone=null,this._follow=null},setDeadzone:function(f,u){if(f===void 0)this.deadzone=null;else{if(this.deadzone?(this.deadzone.width=f,this.deadzone.height=u):this.deadzone=new i(0,0,f,u),this._follow){var v=this.width/2,m=this.height/2,x=this._follow.x-this.followOffset.x,g=this._follow.y-this.followOffset.y;this.midPoint.set(x,g),this.scrollX=x-v,this.scrollY=g-m}c(this.deadzone,this.midPoint.x,this.midPoint.y)}return this},fadeIn:function(f,u,v,m,x,g){return this.fadeEffect.start(!1,f,u,v,m,!0,x,g)},fadeOut:function(f,u,v,m,x,g){return this.fadeEffect.start(!0,f,u,v,m,!0,x,g)},fadeFrom:function(f,u,v,m,x,g,y){return this.fadeEffect.start(!1,f,u,v,m,x,g,y)},fade:function(f,u,v,m,x,g,y){return this.fadeEffect.start(!0,f,u,v,m,x,g,y)},flash:function(f,u,v,m,x,g,y){return this.flashEffect.start(f,u,v,m,x,g,y)},shake:function(f,u,v,m,x){return this.shakeEffect.start(f,u,v,m,x)},pan:function(f,u,v,m,x,g,y){return this.panEffect.start(f,u,v,m,x,g,y)},rotateTo:function(f,u,v,m,x,g,y){return this.rotateToEffect.start(f,u,v,m,x,g,y)},zoomTo:function(f,u,v,m,x,g){return this.zoomEffect.start(f,u,v,m,x,g)},preRender:function(){this.renderList.length=0;var f=this.width,u=this.height,v=f*.5,m=u*.5,x=this.zoomX,g=this.zoomY,y=this.matrix;this.renderRoundPixels=this.roundPixels&&Number.isInteger(x)&&Number.isInteger(g);var T=f*this.originX,C=u*this.originY,E=this._follow,A=this.deadzone,P=this.scrollX,M=this.scrollY;A&&c(A,this.midPoint.x,this.midPoint.y);var R=!1;if(E&&!this.panEffect.isRunning){var F=this.lerp,w=E.x-this.followOffset.x,I=E.y-this.followOffset.y;A?(w<A.x?P=o(P,P-(A.x-w),F.x):w>A.right&&(P=o(P,P+(w-A.right),F.x)),I<A.y?M=o(M,M-(A.y-I),F.y):I>A.bottom&&(M=o(M,M+(I-A.bottom),F.y))):(P=o(P,w-T,F.x),M=o(M,I-C,F.y)),R=!0}this.roundPixels&&(P=Math.floor(P),M=Math.floor(M)),this.useBounds&&(P=this.clampX(P),M=this.clampY(M)),this.scrollX=P,this.scrollY=M;var U=P+v,N=M+m;this.midPoint.set(U,N);var D=Math.floor(f/x+.5),B=Math.floor(u/g+.5),L=Math.floor(U-D/2+.5),G=Math.floor(N-B/2+.5);this.worldView.setTo(L,G,D,B),y.applyITRS(Math.floor(this.x+T+.5),Math.floor(this.y+C+.5),this.rotation,x,g),y.translate(-T,-C),this.shakeEffect.preRender(),R&&this.emit(s.FOLLOW_UPDATE,this,E)},setLerp:function(f,u){return f===void 0&&(f=1),u===void 0&&(u=f),this.lerp.set(f,u),this},setFollowOffset:function(f,u){return f===void 0&&(f=0),u===void 0&&(u=0),this.followOffset.set(f,u),this},startFollow:function(f,u,v,m,x,g){u===void 0&&(u=!1),v===void 0&&(v=1),m===void 0&&(m=v),x===void 0&&(x=0),g===void 0&&(g=x),this._follow=f,this.roundPixels=u,v=h(v,0,1),m=h(m,0,1),this.lerp.set(v,m),this.followOffset.set(x,g);var y=this.width/2,T=this.height/2,C=f.x-x,E=f.y-g;return this.midPoint.set(C,E),this.scrollX=C-y,this.scrollY=E-T,this.useBounds&&(this.scrollX=this.clampX(this.scrollX),this.scrollY=this.clampY(this.scrollY)),this},stopFollow:function(){return this._follow=null,this},resetFX:function(){return this.rotateToEffect.reset(),this.panEffect.reset(),this.shakeEffect.reset(),this.flashEffect.reset(),this.fadeEffect.reset(),this},update:function(f,u){this.visible&&(this.rotateToEffect.update(f,u),this.panEffect.update(f,u),this.zoomEffect.update(f,u),this.shakeEffect.update(f,u),this.flashEffect.update(f,u),this.fadeEffect.update(f,u))},destroy:function(){this.resetFX(),d.prototype.destroy.call(this),this._follow=null,this.deadzone=null}});p.exports=l}),32743:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(38058),c=t(83419),h=t(95540),r=t(37277),n=t(37303),e=t(97480),s=t(44594),o=new c({initialize:function(a){this.scene=a,this.systems=a.sys,this.roundPixels=a.sys.game.config.roundPixels,this.cameras=[],this.main,this.default,a.sys.events.once(s.BOOT,this.boot,this),a.sys.events.on(s.START,this.start,this)},boot:function(){var i=this.systems;i.settings.cameras?this.fromJSON(i.settings.cameras):this.add(),this.main=this.cameras[0],this.default=new d(0,0,i.scale.width,i.scale.height).setScene(this.scene),i.game.scale.on(e.RESIZE,this.onResize,this),this.systems.events.once(s.DESTROY,this.destroy,this)},start:function(){if(!this.main){var i=this.systems;i.settings.cameras?this.fromJSON(i.settings.cameras):this.add(),this.main=this.cameras[0]}var a=this.systems.events;a.on(s.UPDATE,this.update,this),a.once(s.SHUTDOWN,this.shutdown,this)},add:function(i,a,l,f,u,v){i===void 0&&(i=0),a===void 0&&(a=0),l===void 0&&(l=this.scene.sys.scale.width),f===void 0&&(f=this.scene.sys.scale.height),u===void 0&&(u=!1),v===void 0&&(v="");var m=new d(i,a,l,f);return m.setName(v),m.setScene(this.scene),m.setRoundPixels(this.roundPixels),m.id=this.getNextID(),this.cameras.push(m),u&&(this.main=m),m},addExisting:function(i,a){a===void 0&&(a=!1);var l=this.cameras.indexOf(i);return l===-1?(i.id=this.getNextID(),i.setRoundPixels(this.roundPixels),this.cameras.push(i),a&&(this.main=i),i):null},getNextID:function(){for(var i=this.cameras,a=1,l=0;l<32;l++){for(var f=!1,u=0;u<i.length;u++){var v=i[u];if(v&&v.id===a){f=!0;continue}}if(f)a=a<<1;else return a}return 0},getTotal:function(i){i===void 0&&(i=!1);for(var a=0,l=this.cameras,f=0;f<l.length;f++){var u=l[f];(!i||i&&u.visible)&&a++}return a},fromJSON:function(i){Array.isArray(i)||(i=[i]);for(var a=this.scene.sys.scale.width,l=this.scene.sys.scale.height,f=0;f<i.length;f++){var u=i[f],v=h(u,"x",0),m=h(u,"y",0),x=h(u,"width",a),g=h(u,"height",l),y=this.add(v,m,x,g);y.name=h(u,"name",""),y.zoom=h(u,"zoom",1),y.rotation=h(u,"rotation",0),y.scrollX=h(u,"scrollX",0),y.scrollY=h(u,"scrollY",0),y.roundPixels=h(u,"roundPixels",!1),y.visible=h(u,"visible",!0);var T=h(u,"backgroundColor",!1);T&&y.setBackgroundColor(T);var C=h(u,"bounds",null);if(C){var E=h(C,"x",0),A=h(C,"y",0),P=h(C,"width",a),M=h(C,"height",l);y.setBounds(E,A,P,M)}}return this},getCamera:function(i){for(var a=this.cameras,l=0;l<a.length;l++)if(a[l].name===i)return a[l];return null},getCamerasBelowPointer:function(i){for(var a=this.cameras,l=i.x,f=i.y,u=[],v=0;v<a.length;v++){var m=a[v];m.visible&&m.inputEnabled&&n(m,l,f)&&u.unshift(m)}return u},remove:function(i,a){a===void 0&&(a=!0),Array.isArray(i)||(i=[i]);for(var l=0,f=this.cameras,u=0;u<i.length;u++){var v=f.indexOf(i[u]);v!==-1&&(a?f[v].destroy():f[v].renderList=[],f.splice(v,1),l++)}return!this.main&&f[0]&&(this.main=f[0]),l},render:function(i,a){for(var l=this.scene,f=this.cameras,u=0;u<f.length;u++){var v=f[u];if(v.visible&&v.alpha>0){v.preRender();var m=this.getVisibleChildren(a.getChildren(),v);i.render(l,m,v)}}},getVisibleChildren:function(i,a){return i.filter(function(l){return l.willRender(a)})},resetAll:function(){for(var i=0;i<this.cameras.length;i++)this.cameras[i].destroy();return this.cameras=[],this.main=this.add(),this.main},update:function(i,a){for(var l=0;l<this.cameras.length;l++)this.cameras[l].update(i,a)},onResize:function(i,a,l,f,u){for(var v=0;v<this.cameras.length;v++){var m=this.cameras[v];m._x===0&&m._y===0&&m._width===f&&m._height===u&&m.setSize(a.width,a.height)}},resize:function(i,a){for(var l=0;l<this.cameras.length;l++)this.cameras[l].setSize(i,a)},shutdown:function(){this.main=void 0;for(var i=0;i<this.cameras.length;i++)this.cameras[i].destroy();this.cameras=[];var a=this.systems.events;a.off(s.UPDATE,this.update,this),a.off(s.SHUTDOWN,this.shutdown,this)},destroy:function(){this.shutdown(),this.default.destroy(),this.systems.events.off(s.START,this.start,this),this.systems.events.off(s.DESTROY,this.destroy,this),this.systems.game.scale.off(e.RESIZE,this.onResize,this),this.scene=null,this.systems=null}});r.register("CameraManager",o,"cameras"),p.exports=o}),5020:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(19715),r=new c({initialize:function(e){this.camera=e,this.isRunning=!1,this.isComplete=!1,this.direction=!0,this.duration=0,this.red=0,this.green=0,this.blue=0,this.alpha=0,this.progress=0,this._elapsed=0,this._onUpdate,this._onUpdateScope},start:function(n,e,s,o,i,a,l,f){if(n===void 0&&(n=!0),e===void 0&&(e=1e3),s===void 0&&(s=0),o===void 0&&(o=0),i===void 0&&(i=0),a===void 0&&(a=!1),l===void 0&&(l=null),f===void 0&&(f=this.camera.scene),!a&&this.isRunning)return this.camera;this.isRunning=!0,this.isComplete=!1,this.duration=e,this.direction=n,this.progress=0,this.red=s,this.green=o,this.blue=i,this.alpha=n?Number.MIN_VALUE:1,this._elapsed=0,this._onUpdate=l,this._onUpdateScope=f;var u=n?h.FADE_OUT_START:h.FADE_IN_START;return this.camera.emit(u,this.camera,this,e,s,o,i),this.camera},update:function(n,e){this.isRunning&&(this._elapsed+=e,this.progress=d(this._elapsed/this.duration,0,1),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,this.camera,this.progress),this._elapsed<this.duration?this.alpha=this.direction?this.progress:1-this.progress:(this.alpha=this.direction?1:0,this.effectComplete()))},postRenderCanvas:function(n){if(!this.isRunning&&!this.isComplete)return!1;var e=this.camera;return n.fillStyle="rgba("+this.red+","+this.green+","+this.blue+","+this.alpha+")",n.fillRect(e.x,e.y,e.width,e.height),!0},postRenderWebGL:function(n,e){if(!this.isRunning&&!this.isComplete)return!1;var s=this.camera,o=this.red/255,i=this.green/255,a=this.blue/255;return n.drawFillRect(s.x,s.y,s.width,s.height,e(a,i,o,1),this.alpha),!0},effectComplete:function(){this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.isComplete=!0;var n=this.direction?h.FADE_OUT_COMPLETE:h.FADE_IN_COMPLETE;this.camera.emit(n,this.camera,this)},reset:function(){this.isRunning=!1,this.isComplete=!1,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null}});p.exports=r}),10662:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(19715),r=new c({initialize:function(e){this.camera=e,this.isRunning=!1,this.duration=0,this.red=0,this.green=0,this.blue=0,this.alpha=1,this.progress=0,this._elapsed=0,this._alpha,this._onUpdate,this._onUpdateScope},start:function(n,e,s,o,i,a,l){return n===void 0&&(n=250),e===void 0&&(e=255),s===void 0&&(s=255),o===void 0&&(o=255),i===void 0&&(i=!1),a===void 0&&(a=null),l===void 0&&(l=this.camera.scene),!i&&this.isRunning?this.camera:(this.isRunning=!0,this.duration=n,this.progress=0,this.red=e,this.green=s,this.blue=o,this._alpha=this.alpha,this._elapsed=0,this._onUpdate=a,this._onUpdateScope=l,this.camera.emit(h.FLASH_START,this.camera,this,n,e,s,o),this.camera)},update:function(n,e){this.isRunning&&(this._elapsed+=e,this.progress=d(this._elapsed/this.duration,0,1),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,this.camera,this.progress),this._elapsed<this.duration?this.alpha=this._alpha*(1-this.progress):this.effectComplete())},postRenderCanvas:function(n){if(!this.isRunning)return!1;var e=this.camera;return n.fillStyle="rgba("+this.red+","+this.green+","+this.blue+","+this.alpha+")",n.fillRect(e.x,e.y,e.width,e.height),!0},postRenderWebGL:function(n,e){if(!this.isRunning)return!1;var s=this.camera,o=this.red/255,i=this.green/255,a=this.blue/255;return n.drawFillRect(s.x,s.y,s.width,s.height,e(a,i,o,1),this.alpha),!0},effectComplete:function(){this.alpha=this._alpha,this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.camera.emit(h.FLASH_COMPLETE,this.camera,this)},reset:function(){this.isRunning=!1,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null}});p.exports=r}),20359:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(62640),r=t(19715),n=t(26099),e=new c({initialize:function(o){this.camera=o,this.isRunning=!1,this.duration=0,this.source=new n,this.current=new n,this.destination=new n,this.ease,this.progress=0,this._elapsed=0,this._onUpdate,this._onUpdateScope},start:function(s,o,i,a,l,f,u){i===void 0&&(i=1e3),a===void 0&&(a=h.Linear),l===void 0&&(l=!1),f===void 0&&(f=null),u===void 0&&(u=this.camera.scene);var v=this.camera;return!l&&this.isRunning||(this.isRunning=!0,this.duration=i,this.progress=0,this.source.set(v.scrollX,v.scrollY),this.destination.set(s,o),v.getScroll(s,o,this.current),typeof a=="string"&&h.hasOwnProperty(a)?this.ease=h[a]:typeof a=="function"&&(this.ease=a),this._elapsed=0,this._onUpdate=f,this._onUpdateScope=u,this.camera.emit(r.PAN_START,this.camera,this,i,s,o)),v},update:function(s,o){if(this.isRunning){this._elapsed+=o;var i=d(this._elapsed/this.duration,0,1);this.progress=i;var a=this.camera;if(this._elapsed<this.duration){var l=this.ease(i);a.getScroll(this.destination.x,this.destination.y,this.current);var f=this.source.x+(this.current.x-this.source.x)*l,u=this.source.y+(this.current.y-this.source.y)*l;a.setScroll(f,u),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,a,i,f,u)}else a.centerOn(this.destination.x,this.destination.y),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,a,i,a.scrollX,a.scrollY),this.effectComplete()}},effectComplete:function(){this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.camera.emit(r.PAN_COMPLETE,this.camera,this)},reset:function(){this.isRunning=!1,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null,this.source=null,this.destination=null}});p.exports=e}),34208:((p,S,t)=>{/**
 * @author       Jason Nicholls <nicholls.jason@gmail.com>
 * @copyright    2018 Photon Storm Ltd.
 * @license      {@link https://github.com/photonstorm/phaser/blob/master/license.txt|MIT License}
 */var d=t(45319),c=t(83419),h=t(19715),r=t(62640),n=new c({initialize:function(s){this.camera=s,this.isRunning=!1,this.duration=0,this.source=0,this.current=0,this.destination=0,this.ease,this.progress=0,this._elapsed=0,this._onUpdate,this._onUpdateScope,this.clockwise=!0,this.shortestPath=!1},start:function(e,s,o,i,a,l,f){o===void 0&&(o=1e3),i===void 0&&(i=r.Linear),a===void 0&&(a=!1),l===void 0&&(l=null),f===void 0&&(f=this.camera.scene),s===void 0&&(s=!1),this.shortestPath=s;var u=e;e<0?(u=-1*e,this.clockwise=!1):this.clockwise=!0;var v=360*Math.PI/180;u=u-Math.floor(u/v)*v;var m=this.camera;if(!a&&this.isRunning)return m;if(this.isRunning=!0,this.duration=o,this.progress=0,this.source=m.rotation,this.destination=u,typeof i=="string"&&r.hasOwnProperty(i)?this.ease=r[i]:typeof i=="function"&&(this.ease=i),this._elapsed=0,this._onUpdate=l,this._onUpdateScope=f,this.shortestPath){var x=0,g=0;this.destination>this.source?x=Math.abs(this.destination-this.source):x=Math.abs(this.destination+v)-this.source,this.source>this.destination?g=Math.abs(this.source-this.destination):g=Math.abs(this.source+v)-this.destination,x<g?this.clockwise=!0:x>g&&(this.clockwise=!1)}return this.camera.emit(h.ROTATE_START,this.camera,this,o,u),m},update:function(e,s){if(this.isRunning){this._elapsed+=s;var o=d(this._elapsed/this.duration,0,1);this.progress=o;var i=this.camera;if(this._elapsed<this.duration){var a=this.ease(o);this.current=i.rotation;var l=0,f=360*Math.PI/180,u=this.destination,v=this.current;this.clockwise===!1&&(u=this.current,v=this.destination),u>=v?l=Math.abs(u-v):l=Math.abs(u+f)-v;var m=0;this.clockwise?m=i.rotation+l*a:m=i.rotation-l*a,i.rotation=m,this._onUpdate&&this._onUpdate.call(this._onUpdateScope,i,o,m)}else i.rotation=this.destination,this._onUpdate&&this._onUpdate.call(this._onUpdateScope,i,o,this.destination),this.effectComplete()}},effectComplete:function(){this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.camera.emit(h.ROTATE_COMPLETE,this.camera,this)},reset:function(){this.isRunning=!1,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null,this.source=null,this.destination=null}});p.exports=n}),30330:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(19715),r=t(26099),n=new c({initialize:function(s){this.camera=s,this.isRunning=!1,this.duration=0,this.intensity=new r,this.progress=0,this._elapsed=0,this._offsetX=0,this._offsetY=0,this._onUpdate,this._onUpdateScope},start:function(e,s,o,i,a){return e===void 0&&(e=100),s===void 0&&(s=.05),o===void 0&&(o=!1),i===void 0&&(i=null),a===void 0&&(a=this.camera.scene),!o&&this.isRunning?this.camera:(this.isRunning=!0,this.duration=e,this.progress=0,typeof s=="number"?this.intensity.set(s):this.intensity.set(s.x,s.y),this._elapsed=0,this._offsetX=0,this._offsetY=0,this._onUpdate=i,this._onUpdateScope=a,this.camera.emit(h.SHAKE_START,this.camera,this,e,s),this.camera)},preRender:function(){this.isRunning&&this.camera.matrix.translate(this._offsetX,this._offsetY)},update:function(e,s){if(this.isRunning)if(this._elapsed+=s,this.progress=d(this._elapsed/this.duration,0,1),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,this.camera,this.progress),this._elapsed<this.duration){var o=this.intensity,i=this.camera.width,a=this.camera.height,l=this.camera.zoom;this._offsetX=(Math.random()*o.x*i*2-o.x*i)*l,this._offsetY=(Math.random()*o.y*a*2-o.y*a)*l,this.camera.roundPixels&&(this._offsetX=Math.round(this._offsetX),this._offsetY=Math.round(this._offsetY))}else this.effectComplete()},effectComplete:function(){this._offsetX=0,this._offsetY=0,this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.camera.emit(h.SHAKE_COMPLETE,this.camera,this)},reset:function(){this.isRunning=!1,this._offsetX=0,this._offsetY=0,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null,this.intensity=null}});p.exports=n}),45641:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=t(83419),h=t(62640),r=t(19715),n=new c({initialize:function(s){this.camera=s,this.isRunning=!1,this.duration=0,this.source=1,this.destination=1,this.ease,this.progress=0,this._elapsed=0,this._onUpdate,this._onUpdateScope},start:function(e,s,o,i,a,l){s===void 0&&(s=1e3),o===void 0&&(o=h.Linear),i===void 0&&(i=!1),a===void 0&&(a=null),l===void 0&&(l=this.camera.scene);var f=this.camera;return!i&&this.isRunning||(this.isRunning=!0,this.duration=s,this.progress=0,this.source=f.zoom,this.destination=e,typeof o=="string"&&h.hasOwnProperty(o)?this.ease=h[o]:typeof o=="function"&&(this.ease=o),this._elapsed=0,this._onUpdate=a,this._onUpdateScope=l,this.camera.emit(r.ZOOM_START,this.camera,this,s,e)),f},update:function(e,s){this.isRunning&&(this._elapsed+=s,this.progress=d(this._elapsed/this.duration,0,1),this._elapsed<this.duration?(this.camera.zoom=this.source+(this.destination-this.source)*this.ease(this.progress),this._onUpdate&&this._onUpdate.call(this._onUpdateScope,this.camera,this.progress,this.camera.zoom)):(this.camera.zoom=this.destination,this._onUpdate&&this._onUpdate.call(this._onUpdateScope,this.camera,this.progress,this.destination),this.effectComplete()))},effectComplete:function(){this._onUpdate=null,this._onUpdateScope=null,this.isRunning=!1,this.camera.emit(r.ZOOM_COMPLETE,this.camera,this)},reset:function(){this.isRunning=!1,this._onUpdate=null,this._onUpdateScope=null},destroy:function(){this.reset(),this.camera=null}});p.exports=n}),20052:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Fade:t(5020),Flash:t(10662),Pan:t(20359),Shake:t(30330),RotateTo:t(34208),Zoom:t(45641)}}),16438:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="cameradestroy"}),32726:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerafadeincomplete"}),87807:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerafadeinstart"}),45917:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerafadeoutcomplete"}),95666:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerafadeoutstart"}),47056:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="cameraflashcomplete"}),91261:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="cameraflashstart"}),45047:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="followupdate"}),81927:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerapancomplete"}),74264:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerapanstart"}),54419:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="postrender"}),79330:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="prerender"}),93183:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerarotatecomplete"}),80112:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerarotatestart"}),62252:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerashakecomplete"}),86017:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerashakestart"}),539:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerazoomcomplete"}),51892:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="camerazoomstart"}),19715:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={DESTROY:t(16438),FADE_IN_COMPLETE:t(32726),FADE_IN_START:t(87807),FADE_OUT_COMPLETE:t(45917),FADE_OUT_START:t(95666),FLASH_COMPLETE:t(47056),FLASH_START:t(91261),FOLLOW_UPDATE:t(45047),PAN_COMPLETE:t(81927),PAN_START:t(74264),POST_RENDER:t(54419),PRE_RENDER:t(79330),ROTATE_COMPLETE:t(93183),ROTATE_START:t(80112),SHAKE_COMPLETE:t(62252),SHAKE_START:t(86017),ZOOM_COMPLETE:t(539),ZOOM_START:t(51892)}}),87969:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Camera:t(38058),BaseCamera:t(71911),CameraManager:t(32743),Effects:t(20052),Events:t(19715)}}),63091:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(35154),h=new d({initialize:function(n){this.camera=c(n,"camera",null),this.left=c(n,"left",null),this.right=c(n,"right",null),this.up=c(n,"up",null),this.down=c(n,"down",null),this.zoomIn=c(n,"zoomIn",null),this.zoomOut=c(n,"zoomOut",null),this.zoomSpeed=c(n,"zoomSpeed",.01),this.minZoom=c(n,"minZoom",.001),this.maxZoom=c(n,"maxZoom",1e3),this.speedX=0,this.speedY=0;var e=c(n,"speed",null);typeof e=="number"?(this.speedX=e,this.speedY=e):(this.speedX=c(n,"speed.x",0),this.speedY=c(n,"speed.y",0)),this._zoom=0,this.active=this.camera!==null},start:function(){return this.active=this.camera!==null,this},stop:function(){return this.active=!1,this},setCamera:function(r){return this.camera=r,this},update:function(r){if(this.active){r===void 0&&(r=1);var n=this.camera;this.up&&this.up.isDown?n.scrollY-=this.speedY*r|0:this.down&&this.down.isDown&&(n.scrollY+=this.speedY*r|0),this.left&&this.left.isDown?n.scrollX-=this.speedX*r|0:this.right&&this.right.isDown&&(n.scrollX+=this.speedX*r|0),this.zoomIn&&this.zoomIn.isDown?(n.zoom-=this.zoomSpeed,n.zoom<this.minZoom&&(n.zoom=this.minZoom)):this.zoomOut&&this.zoomOut.isDown&&(n.zoom+=this.zoomSpeed,n.zoom>this.maxZoom&&(n.zoom=this.maxZoom))}},destroy:function(){this.camera=null,this.left=null,this.right=null,this.up=null,this.down=null,this.zoomIn=null,this.zoomOut=null}});p.exports=h}),58818:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(35154),h=new d({initialize:function(n){this.camera=c(n,"camera",null),this.left=c(n,"left",null),this.right=c(n,"right",null),this.up=c(n,"up",null),this.down=c(n,"down",null),this.zoomIn=c(n,"zoomIn",null),this.zoomOut=c(n,"zoomOut",null),this.zoomSpeed=c(n,"zoomSpeed",.01),this.minZoom=c(n,"minZoom",.001),this.maxZoom=c(n,"maxZoom",1e3),this.accelX=0,this.accelY=0;var e=c(n,"acceleration",null);typeof e=="number"?(this.accelX=e,this.accelY=e):(this.accelX=c(n,"acceleration.x",0),this.accelY=c(n,"acceleration.y",0)),this.dragX=0,this.dragY=0;var s=c(n,"drag",null);typeof s=="number"?(this.dragX=s,this.dragY=s):(this.dragX=c(n,"drag.x",0),this.dragY=c(n,"drag.y",0)),this.maxSpeedX=0,this.maxSpeedY=0;var o=c(n,"maxSpeed",null);typeof o=="number"?(this.maxSpeedX=o,this.maxSpeedY=o):(this.maxSpeedX=c(n,"maxSpeed.x",0),this.maxSpeedY=c(n,"maxSpeed.y",0)),this._speedX=0,this._speedY=0,this._zoom=0,this.active=this.camera!==null},start:function(){return this.active=this.camera!==null,this},stop:function(){return this.active=!1,this},setCamera:function(r){return this.camera=r,this},update:function(r){if(this.active){r===void 0&&(r=1);var n=this.camera;this._speedX>0?(this._speedX-=this.dragX*r,this._speedX<0&&(this._speedX=0)):this._speedX<0&&(this._speedX+=this.dragX*r,this._speedX>0&&(this._speedX=0)),this._speedY>0?(this._speedY-=this.dragY*r,this._speedY<0&&(this._speedY=0)):this._speedY<0&&(this._speedY+=this.dragY*r,this._speedY>0&&(this._speedY=0)),this.up&&this.up.isDown?(this._speedY+=this.accelY,this._speedY>this.maxSpeedY&&(this._speedY=this.maxSpeedY)):this.down&&this.down.isDown&&(this._speedY-=this.accelY,this._speedY<-this.maxSpeedY&&(this._speedY=-this.maxSpeedY)),this.left&&this.left.isDown?(this._speedX+=this.accelX,this._speedX>this.maxSpeedX&&(this._speedX=this.maxSpeedX)):this.right&&this.right.isDown&&(this._speedX-=this.accelX,this._speedX<-this.maxSpeedX&&(this._speedX=-this.maxSpeedX)),this.zoomIn&&this.zoomIn.isDown?this._zoom=-this.zoomSpeed:this.zoomOut&&this.zoomOut.isDown?this._zoom=this.zoomSpeed:this._zoom=0,this._speedX!==0&&(n.scrollX-=this._speedX*r|0),this._speedY!==0&&(n.scrollY-=this._speedY*r|0),this._zoom!==0&&(n.zoom+=this._zoom,n.zoom<this.minZoom?n.zoom=this.minZoom:n.zoom>this.maxZoom&&(n.zoom=this.maxZoom))}},destroy:function(){this.camera=null,this.left=null,this.right=null,this.up=null,this.down=null,this.zoomIn=null,this.zoomOut=null}});p.exports=h}),38865:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={FixedKeyControl:t(63091),SmoothedKeyControl:t(58818)}}),26638:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Controls:t(38865),Scene2D:t(87969)}}),8054:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d={VERSION:"3.90.0",LOG_VERSION:"v390",BlendModes:t(10312),ScaleModes:t(29795),AUTO:0,CANVAS:1,WEBGL:2,HEADLESS:3,FOREVER:-1,NONE:4,UP:5,DOWN:6,LEFT:7,RIGHT:8};p.exports=d}),69547:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(8054),h=t(42363),r=t(82264),n=t(95540),e=t(35154),s=t(41212),o=t(29747),i=t(75508),a=t(36060),l=t(80333),f=new d({initialize:function(v){v===void 0&&(v={});var m=["#ff0000","#ffff00","#00ff00","#00ffff","#000000"],x="#ffffff",g=e(v,"scale",null);this.width=e(g,"width",1024,v),this.height=e(g,"height",768,v),this.zoom=e(g,"zoom",1,v),this.parent=e(g,"parent",void 0,v),this.scaleMode=e(g,g?"mode":"scaleMode",0,v),this.expandParent=e(g,"expandParent",!0,v),this.autoRound=e(g,"autoRound",!1,v),this.autoCenter=e(g,"autoCenter",0,v),this.resizeInterval=e(g,"resizeInterval",500,v),this.fullscreenTarget=e(g,"fullscreenTarget",null,v),this.minWidth=e(g,"min.width",0,v),this.maxWidth=e(g,"max.width",0,v),this.minHeight=e(g,"min.height",0,v),this.maxHeight=e(g,"max.height",0,v),this.snapWidth=e(g,"snap.width",0,v),this.snapHeight=e(g,"snap.height",0,v),this.renderType=e(v,"type",c.AUTO),this.canvas=e(v,"canvas",null),this.context=e(v,"context",null),this.canvasStyle=e(v,"canvasStyle",null),this.customEnvironment=e(v,"customEnvironment",!1),this.sceneConfig=e(v,"scene",null),this.seed=e(v,"seed",[(Date.now()*Math.random()).toString()]),i.RND=new i.RandomDataGenerator(this.seed),this.gameTitle=e(v,"title",""),this.gameURL=e(v,"url","https://phaser.io/"+c.LOG_VERSION),this.gameVersion=e(v,"version",""),this.autoFocus=e(v,"autoFocus",!0),this.stableSort=e(v,"stableSort",-1),this.stableSort===-1&&(this.stableSort=r.browser.es2019?1:0),r.features.stableSort=this.stableSort,this.domCreateContainer=e(v,"dom.createContainer",!1),this.domPointerEvents=e(v,"dom.pointerEvents","none"),this.inputKeyboard=e(v,"input.keyboard",!0),this.inputKeyboardEventTarget=e(v,"input.keyboard.target",window),this.inputKeyboardCapture=e(v,"input.keyboard.capture",[]),this.inputMouse=e(v,"input.mouse",!0),this.inputMouseEventTarget=e(v,"input.mouse.target",null),this.inputMousePreventDefaultDown=e(v,"input.mouse.preventDefaultDown",!0),this.inputMousePreventDefaultUp=e(v,"input.mouse.preventDefaultUp",!0),this.inputMousePreventDefaultMove=e(v,"input.mouse.preventDefaultMove",!0),this.inputMousePreventDefaultWheel=e(v,"input.mouse.preventDefaultWheel",!0),this.inputTouch=e(v,"input.touch",r.input.touch),this.inputTouchEventTarget=e(v,"input.touch.target",null),this.inputTouchCapture=e(v,"input.touch.capture",!0),this.inputActivePointers=e(v,"input.activePointers",1),this.inputSmoothFactor=e(v,"input.smoothFactor",0),this.inputWindowEvents=e(v,"input.windowEvents",!0),this.inputGamepad=e(v,"input.gamepad",!1),this.inputGamepadEventTarget=e(v,"input.gamepad.target",window),this.disableContextMenu=e(v,"disableContextMenu",!1),this.audio=e(v,"audio",{}),this.hideBanner=e(v,"banner",null)===!1,this.hidePhaser=e(v,"banner.hidePhaser",!1),this.bannerTextColor=e(v,"banner.text",x),this.bannerBackgroundColor=e(v,"banner.background",m),this.gameTitle===""&&this.hidePhaser&&(this.hideBanner=!0),this.fps=e(v,"fps",null),this.disablePreFX=e(v,"disablePreFX",!1),this.disablePostFX=e(v,"disablePostFX",!1);var y=e(v,"render",null);this.pipeline=e(y,"pipeline",null,v),this.autoMobilePipeline=e(y,"autoMobilePipeline",!0,v),this.defaultPipeline=e(y,"defaultPipeline",a.MULTI_PIPELINE,v),this.antialias=e(y,"antialias",!0,v),this.antialiasGL=e(y,"antialiasGL",!0,v),this.mipmapFilter=e(y,"mipmapFilter","",v),this.desynchronized=e(y,"desynchronized",!1,v),this.roundPixels=e(y,"roundPixels",!1,v),this.pixelArt=e(y,"pixelArt",this.zoom!==1,v),this.pixelArt&&(this.antialias=!1,this.antialiasGL=!1,this.roundPixels=!0),this.transparent=e(y,"transparent",!1,v),this.clearBeforeRender=e(y,"clearBeforeRender",!0,v),this.preserveDrawingBuffer=e(y,"preserveDrawingBuffer",!1,v),this.premultipliedAlpha=e(y,"premultipliedAlpha",!0,v),this.failIfMajorPerformanceCaveat=e(y,"failIfMajorPerformanceCaveat",!1,v),this.powerPreference=e(y,"powerPreference","default",v),this.batchSize=e(y,"batchSize",4096,v),this.maxTextures=e(y,"maxTextures",-1,v),this.maxLights=e(y,"maxLights",10,v);var T=e(v,"backgroundColor",0);this.backgroundColor=l(T),this.transparent&&(this.backgroundColor=l(0),this.backgroundColor.alpha=0),this.preBoot=e(v,"callbacks.preBoot",o),this.postBoot=e(v,"callbacks.postBoot",o),this.physics=e(v,"physics",{}),this.defaultPhysicsSystem=e(this.physics,"default",!1),this.loaderBaseURL=e(v,"loader.baseURL",""),this.loaderPath=e(v,"loader.path",""),this.loaderMaxParallelDownloads=e(v,"loader.maxParallelDownloads",r.os.android?6:32),this.loaderCrossOrigin=e(v,"loader.crossOrigin",void 0),this.loaderResponseType=e(v,"loader.responseType",""),this.loaderAsync=e(v,"loader.async",!0),this.loaderUser=e(v,"loader.user",""),this.loaderPassword=e(v,"loader.password",""),this.loaderTimeout=e(v,"loader.timeout",0),this.loaderMaxRetries=e(v,"loader.maxRetries",2),this.loaderWithCredentials=e(v,"loader.withCredentials",!1),this.loaderImageLoadType=e(v,"loader.imageLoadType","XHR"),this.loaderLocalScheme=e(v,"loader.localScheme",["file://","capacitor://"]),this.glowFXQuality=e(v,"fx.glow.quality",.1),this.glowFXDistance=e(v,"fx.glow.distance",10),this.installGlobalPlugins=[],this.installScenePlugins=[];var C=e(v,"plugins",null),E=h.DefaultScene;C&&(Array.isArray(C)?this.defaultPlugins=C:s(C)&&(this.installGlobalPlugins=n(C,"global",[]),this.installScenePlugins=n(C,"scene",[]),Array.isArray(C.default)?E=C.default:Array.isArray(C.defaultMerge)&&(E=E.concat(C.defaultMerge)))),this.defaultPlugins=E;var A="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAg";this.defaultImage=e(v,"images.default",A+"AQMAAABJtOi3AAAAA1BMVEX///+nxBvIAAAAAXRSTlMAQObYZgAAABVJREFUeF7NwIEAAAAAgKD9qdeocAMAoAABm3DkcAAAAABJRU5ErkJggg=="),this.missingImage=e(v,"images.missing",A+"CAIAAAD8GO2jAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAJ9JREFUeNq01ssOwyAMRFG46v//Mt1ESmgh+DFmE2GPOBARKb2NVjo+17PXLD8a1+pl5+A+wSgFygymWYHBb0FtsKhJDdZlncG2IzJ4ayoMDv20wTmSMzClEgbWYNTAkQ0Z+OJ+A/eWnAaR9+oxCF4Os0H8htsMUp+pwcgBBiMNnAwF8GqIgL2hAzaGFFgZauDPKABmowZ4GL369/0rwACp2yA/ttmvsQAAAABJRU5ErkJggg=="),this.whiteImage=e(v,"images.white","data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAIAAAAmkwkpAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAABdJREFUeNpi/P//PwMMMDEgAdwcgAADAJZuAwXJYZOzAAAAAElFTkSuQmCC"),window&&(window.FORCE_WEBGL?this.renderType=c.WEBGL:window.FORCE_CANVAS&&(this.renderType=c.CANVAS))}});p.exports=f}),86054:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(20623),c=t(27919),h=t(8054),r=t(89357),n=function(e){var s=e.config;if((s.customEnvironment||s.canvas)&&s.renderType===h.AUTO)throw new Error("Must set explicit renderType in custom environment");if(!s.customEnvironment&&!s.canvas&&s.renderType!==h.HEADLESS)if(s.renderType===h.AUTO&&(s.renderType=r.webGL?h.WEBGL:h.CANVAS),s.renderType===h.WEBGL){if(!r.webGL)throw new Error("Cannot create WebGL context, aborting.")}else if(s.renderType===h.CANVAS){if(!r.canvas)throw new Error("Cannot create Canvas context, aborting.")}else throw new Error("Unknown value for renderer type: "+s.renderType);s.antialias||c.disableSmoothing();var o=e.scale.baseSize,i=o.width,a=o.height;if(s.canvas?(e.canvas=s.canvas,e.canvas.width=i,e.canvas.height=a):e.canvas=c.create(e,i,a,s.renderType),s.canvasStyle&&(e.canvas.style=s.canvasStyle),s.antialias||d.setCrisp(e.canvas),s.renderType!==h.HEADLESS){var l,f;l=t(68627),f=t(74797),s.renderType===h.WEBGL?e.renderer=new f(e):(e.renderer=new l(e),e.context=e.renderer.gameContext)}};p.exports=n}),96391:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(8054),c=function(h){var r=h.config;if(!r.hideBanner){var n="WebGL";r.renderType===d.CANVAS?n="Canvas":r.renderType===d.HEADLESS&&(n="Headless");var e=r.audio,s=h.device.audio,o;if(s.webAudio&&!e.disableWebAudio?o="Web Audio":e.noAudio||!s.webAudio&&!s.audioData?o="No Audio":o="HTML5 Audio",h.device.browser.ie)window.console&&console.log("Phaser v"+d.VERSION+" / https://phaser.io");else{var i="",a=[i];if(Array.isArray(r.bannerBackgroundColor)){var l;r.bannerBackgroundColor.forEach(function(u){i=i.concat("%c "),a.push("background: "+u),l=u}),a[a.length-1]="color: "+r.bannerTextColor+"; background: "+l}else i=i.concat("%c "),a.push("color: "+r.bannerTextColor+"; background: "+r.bannerBackgroundColor);a.push("background: transparent"),r.gameTitle&&(i=i.concat(r.gameTitle),r.gameVersion&&(i=i.concat(" v"+r.gameVersion)),r.hidePhaser||(i=i.concat(" / ")));var f="";r.hidePhaser||(i=i.concat("Phaser v"+d.VERSION+f+" ("+n+" | "+o+")")),i=i.concat(" %c "+r.gameURL),a[0]=i,console.log.apply(console,a)}}};p.exports=c}),50127:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40366),c=t(60848),h=t(24047),r=t(27919),n=t(83419),e=t(69547),s=t(83719),o=t(86054),i=t(45893),a=t(96391),l=t(82264),f=t(57264),u=t(50792),v=t(8443),m=t(7003),x=t(37277),g=t(77332),y=t(76531),T=t(60903),C=t(69442),E=t(17130),A=t(65898),P=t(51085),M=t(14747),R=new n({initialize:function(w){this.config=new e(w),this.renderer=null,this.domContainer=null,this.canvas=null,this.context=null,this.isBooted=!1,this.isRunning=!1,this.events=new u,this.anims=new c(this),this.textures=new E(this),this.cache=new h(this),this.registry=new i(this,new u),this.input=new m(this,this.config),this.scene=new T(this,this.config.sceneConfig),this.device=l,this.scale=new y(this,this.config),this.sound=null,this.sound=M.create(this),this.loop=new A(this,this.config.fps),this.plugins=new g(this,this.config),this.pendingDestroy=!1,this.removeCanvas=!1,this.noReturn=!1,this.hasFocus=!1,this.isPaused=!1,f(this.boot.bind(this))},boot:function(){if(!x.hasCore("EventEmitter")){console.warn("Aborting. Core Plugins missing.");return}this.isBooted=!0,this.config.preBoot(this),this.scale.preBoot(),o(this),s(this),a(this),d(this.canvas,this.config.parent),this.textures.once(C.READY,this.texturesReady,this),this.events.emit(v.BOOT)},texturesReady:function(){this.events.emit(v.READY),this.start()},start:function(){this.isRunning=!0,this.config.postBoot(this),this.renderer?this.loop.start(this.step.bind(this)):this.loop.start(this.headlessStep.bind(this)),P(this);var F=this.events;F.on(v.HIDDEN,this.onHidden,this),F.on(v.VISIBLE,this.onVisible,this),F.on(v.BLUR,this.onBlur,this),F.on(v.FOCUS,this.onFocus,this)},step:function(F,w){if(this.pendingDestroy)return this.runDestroy();if(!this.isPaused){var I=this.events;I.emit(v.PRE_STEP,F,w),I.emit(v.STEP,F,w),this.scene.update(F,w),I.emit(v.POST_STEP,F,w);var U=this.renderer;U.preRender(),I.emit(v.PRE_RENDER,U,F,w),this.scene.render(U),U.postRender(),I.emit(v.POST_RENDER,U,F,w)}},headlessStep:function(F,w){if(this.pendingDestroy)return this.runDestroy();if(!this.isPaused){var I=this.events;I.emit(v.PRE_STEP,F,w),I.emit(v.STEP,F,w),this.scene.update(F,w),I.emit(v.POST_STEP,F,w),this.scene.isProcessing=!1,I.emit(v.PRE_RENDER,null,F,w),I.emit(v.POST_RENDER,null,F,w)}},onHidden:function(){this.loop.pause(),this.events.emit(v.PAUSE)},pause:function(){var F=this.isPaused;this.isPaused=!0,F||this.events.emit(v.PAUSE)},onVisible:function(){this.loop.resume(),this.events.emit(v.RESUME,this.loop.pauseDuration)},resume:function(){var F=this.isPaused;this.isPaused=!1,F&&this.events.emit(v.RESUME,0)},onBlur:function(){this.hasFocus=!1,this.loop.blur()},onFocus:function(){this.hasFocus=!0,this.loop.focus()},getFrame:function(){return this.loop.frame},getTime:function(){return this.loop.now},destroy:function(F,w){w===void 0&&(w=!1),this.pendingDestroy=!0,this.removeCanvas=F,this.noReturn=w},runDestroy:function(){this.scene.destroy(),this.events.emit(v.DESTROY),this.events.removeAllListeners(),this.renderer&&this.renderer.destroy(),this.removeCanvas&&this.canvas&&(r.remove(this.canvas),this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas)),this.domContainer&&this.domContainer.parentNode&&this.domContainer.parentNode.removeChild(this.domContainer),this.loop.destroy(),this.pendingDestroy=!1}});p.exports=R}),65898:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(35154),h=t(29747),r=t(43092),n=new d({initialize:function(s,o){this.game=s,this.raf=new r,this.started=!1,this.running=!1,this.minFps=c(o,"min",5),this.targetFps=c(o,"target",60),this.fpsLimit=c(o,"limit",0),this.hasFpsLimit=this.fpsLimit>0,this._limitRate=this.hasFpsLimit?1e3/this.fpsLimit:0,this._min=1e3/this.minFps,this._target=1e3/this.targetFps,this.actualFps=this.targetFps,this.nextFpsUpdate=0,this.framesThisSecond=0,this.callback=h,this.forceSetTimeOut=c(o,"forceSetTimeOut",!1),this.time=0,this.startTime=0,this.lastTime=0,this.frame=0,this.inFocus=!0,this.pauseDuration=0,this._pauseTime=0,this._coolDown=0,this.delta=0,this.deltaIndex=0,this.deltaHistory=[],this.deltaSmoothingMax=c(o,"deltaHistory",10),this.panicMax=c(o,"panicMax",120),this.rawDelta=0,this.now=0,this.smoothStep=c(o,"smoothStep",!0)},blur:function(){this.inFocus=!1},focus:function(){this.inFocus=!0,this.resetDelta()},pause:function(){this._pauseTime=window.performance.now()},resume:function(){this.resetDelta(),this.pauseDuration=this.time-this._pauseTime,this.startTime+=this.pauseDuration},resetDelta:function(){var e=window.performance.now();this.time=e,this.lastTime=e,this.nextFpsUpdate=e+1e3,this.framesThisSecond=0;for(var s=0;s<this.deltaSmoothingMax;s++)this.deltaHistory[s]=Math.min(this._target,this.deltaHistory[s]);this.delta=0,this.deltaIndex=0,this._coolDown=this.panicMax},start:function(e){if(this.started)return this;this.started=!0,this.running=!0;for(var s=0;s<this.deltaSmoothingMax;s++)this.deltaHistory[s]=this._target;this.resetDelta(),this.startTime=window.performance.now(),this.callback=e;var o=this.hasFpsLimit?this.stepLimitFPS.bind(this):this.step.bind(this);this.raf.start(o,this.forceSetTimeOut,this._target)},smoothDelta:function(e){var s=this.deltaIndex,o=this.deltaHistory,i=this.deltaSmoothingMax;(this._coolDown>0||!this.inFocus)&&(this._coolDown--,e=Math.min(e,this._target)),e>this._min&&(e=o[s],e=Math.min(e,this._min)),o[s]=e,this.deltaIndex++,this.deltaIndex>=i&&(this.deltaIndex=0);for(var a=0,l=0;l<i;l++)a+=o[l];return a/=i,a},updateFPS:function(e){this.actualFps=.25*this.framesThisSecond+.75*this.actualFps,this.nextFpsUpdate=e+1e3,this.framesThisSecond=0},stepLimitFPS:function(e){this.now=e;var s=Math.max(0,e-this.lastTime);this.rawDelta=s,this.time+=this.rawDelta,this.smoothStep&&(s=this.smoothDelta(s)),this.delta+=s,e>=this.nextFpsUpdate&&this.updateFPS(e),this.framesThisSecond++,this.delta>=this._limitRate&&(this.callback(e,this.delta),this.delta=0),this.lastTime=e,this.frame++},step:function(e){this.now=e;var s=Math.max(0,e-this.lastTime);this.rawDelta=s,this.time+=this.rawDelta,this.smoothStep&&(s=this.smoothDelta(s)),this.delta=s,e>=this.nextFpsUpdate&&this.updateFPS(e),this.framesThisSecond++,this.callback(e,s),this.lastTime=e,this.frame++},tick:function(){var e=window.performance.now();this.hasFpsLimit?this.stepLimitFPS(e):this.step(e)},sleep:function(){this.running&&(this.raf.stop(),this.running=!1)},wake:function(e){e===void 0&&(e=!1);var s=window.performance.now();if(!this.running){e&&(this.startTime+=-this.lastTime+(this.lastTime+s));var o=this.hasFpsLimit?this.stepLimitFPS.bind(this):this.step.bind(this);this.raf.start(o,this.forceSetTimeOut,this._target),this.running=!0,this.nextFpsUpdate=s+1e3,this.framesThisSecond=0,this.fpsLimitTriggered=!1,this.tick()}},getDuration:function(){return Math.round(this.lastTime-this.startTime)/1e3},getDurationMS:function(){return Math.round(this.lastTime-this.startTime)},stop:function(){return this.running=!1,this.started=!1,this.raf.stop(),this},destroy:function(){this.stop(),this.raf.destroy(),this.raf=null,this.game=null,this.callback=null}});p.exports=n}),51085:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(8443),c=function(h){var r,n=h.events;if(document.hidden!==void 0)r="visibilitychange";else{var e=["webkit","moz","ms"];e.forEach(function(o){document[o+"Hidden"]!==void 0&&(document.hidden=function(){return document[o+"Hidden"]},r=o+"visibilitychange")})}var s=function(o){document.hidden||o.type==="pause"?n.emit(d.HIDDEN):n.emit(d.VISIBLE)};r&&document.addEventListener(r,s,!1),window.onblur=function(){n.emit(d.BLUR)},window.onfocus=function(){n.emit(d.FOCUS)},window.focus&&h.config.autoFocus&&window.focus()};p.exports=c}),97217:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="blur"}),47548:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="boot"}),19814:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="contextlost"}),68446:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="destroy"}),41700:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="focus"}),25432:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="hidden"}),65942:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="pause"}),59211:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="postrender"}),47789:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="poststep"}),39066:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="prerender"}),460:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="prestep"}),16175:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="ready"}),42331:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="resume"}),11966:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="step"}),32969:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="systemready"}),94830:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="visible"}),8443:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={BLUR:t(97217),BOOT:t(47548),CONTEXT_LOST:t(19814),DESTROY:t(68446),FOCUS:t(41700),HIDDEN:t(25432),PAUSE:t(65942),POST_RENDER:t(59211),POST_STEP:t(47789),PRE_RENDER:t(39066),PRE_STEP:t(460),READY:t(16175),RESUME:t(42331),STEP:t(11966),SYSTEM_READY:t(32969),VISIBLE:t(94830)}}),42857:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Config:t(69547),CreateRenderer:t(86054),DebugHeader:t(96391),Events:t(8443),TimeStep:t(65898),VisibilityHandler:t(51085)}}),99584:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(5290),c=t(27919),h=t(35154),r=function(n){var e=h(n,"data",[]),s=h(n,"canvas",null),o=h(n,"palette",d),i=h(n,"pixelWidth",1),a=h(n,"pixelHeight",i),l=h(n,"resizeCanvas",!0),f=h(n,"clearCanvas",!0),u=h(n,"preRender",null),v=h(n,"postRender",null),m=Math.floor(Math.abs(e[0].length*i)),x=Math.floor(Math.abs(e.length*a));s||(s=c.create2D(this,m,x),l=!1,f=!1),l&&(s.width=m,s.height=x);var g=s.getContext("2d",{willReadFrequently:!0});f&&g.clearRect(0,0,m,x),u&&u(s,g);for(var y=0;y<e.length;y++)for(var T=e[y],C=0;C<T.length;C++){var E=T[C];E!=="."&&E!==" "&&(g.fillStyle=o[E],g.fillRect(C*i,y*a,i,a))}return v&&v(s,g),s};p.exports=r}),15822:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={GenerateTexture:t(99584),Palettes:t(57763)}}),5290:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={0:"#000",1:"#9D9D9D",2:"#FFF",3:"#BE2633",4:"#E06F8B",5:"#493C2B",6:"#A46422",7:"#EB8931",8:"#F7E26B",9:"#2F484E",A:"#44891A",B:"#A3CE27",C:"#1B2632",D:"#005784",E:"#31A2F2",F:"#B2DCEF"}}),23816:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={0:"#000",1:"#fff",2:"#8b4131",3:"#7bbdc5",4:"#8b41ac",5:"#6aac41",6:"#3931a4",7:"#d5de73",8:"#945a20",9:"#5a4100",A:"#bd736a",B:"#525252",C:"#838383",D:"#acee8b",E:"#7b73de",F:"#acacac"}}),9866:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={0:"#000",1:"#2234d1",2:"#0c7e45",3:"#44aacc",4:"#8a3622",5:"#5c2e78",6:"#aa5c3d",7:"#b5b5b5",8:"#5e606e",9:"#4c81fb",A:"#6cd947",B:"#7be2f9",C:"#eb8a60",D:"#e23d69",E:"#ffd93f",F:"#fff"}}),77552:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={0:"#000",1:"#191028",2:"#46af45",3:"#a1d685",4:"#453e78",5:"#7664fe",6:"#833129",7:"#9ec2e8",8:"#dc534b",9:"#e18d79",A:"#d6b97b",B:"#e9d8a1",C:"#216c4b",D:"#d365c8",E:"#afaab9",F:"#f5f4eb"}}),92259:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={0:"#000",1:"#191028",2:"#46af45",3:"#a1d685",4:"#453e78",5:"#7664fe",6:"#833129",7:"#9ec2e8",8:"#dc534b",9:"#e18d79",A:"#d6b97b",B:"#e9d8a1",C:"#216c4b",D:"#d365c8",E:"#afaab9",F:"#fff"}}),57763:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={ARNE16:t(5290),C64:t(23816),CGA:t(9866),JMP:t(77552),MSX:t(92259)}}),46728:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(36316),h=t(80021),r=t(26099),n=new d({Extends:h,initialize:function(s,o,i,a){h.call(this,"CubicBezierCurve"),Array.isArray(s)&&(a=new r(s[6],s[7]),i=new r(s[4],s[5]),o=new r(s[2],s[3]),s=new r(s[0],s[1])),this.p0=s,this.p1=o,this.p2=i,this.p3=a},getStartPoint:function(e){return e===void 0&&(e=new r),e.copy(this.p0)},getResolution:function(e){return e},getPoint:function(e,s){s===void 0&&(s=new r);var o=this.p0,i=this.p1,a=this.p2,l=this.p3;return s.set(c(e,o.x,i.x,a.x,l.x),c(e,o.y,i.y,a.y,l.y))},draw:function(e,s){s===void 0&&(s=32);var o=this.getPoints(s);e.beginPath(),e.moveTo(this.p0.x,this.p0.y);for(var i=1;i<o.length;i++)e.lineTo(o[i].x,o[i].y);return e.strokePath(),e},toJSON:function(){return{type:this.type,points:[this.p0.x,this.p0.y,this.p1.x,this.p1.y,this.p2.x,this.p2.y,this.p3.x,this.p3.y]}}});n.fromJSON=function(e){var s=e.points,o=new r(s[0],s[1]),i=new r(s[2],s[3]),a=new r(s[4],s[5]),l=new r(s[6],s[7]);return new n(o,i,a,l)},p.exports=n}),80021:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(19217),h=t(87841),r=t(26099),n=new d({initialize:function(s){this.type=s,this.defaultDivisions=5,this.arcLengthDivisions=100,this.cacheArcLengths=[],this.needsUpdate=!0,this.active=!0,this._tmpVec2A=new r,this._tmpVec2B=new r},draw:function(e,s){return s===void 0&&(s=32),e.strokePoints(this.getPoints(s))},getBounds:function(e,s){e||(e=new h),s===void 0&&(s=16);var o=this.getLength();s>o&&(s=o/2);var i=Math.max(1,Math.round(o/s));return c(this.getSpacedPoints(i),e)},getDistancePoints:function(e){var s=this.getLength(),o=Math.max(1,s/e);return this.getSpacedPoints(o)},getEndPoint:function(e){return e===void 0&&(e=new r),this.getPointAt(1,e)},getLength:function(){var e=this.getLengths();return e[e.length-1]},getLengths:function(e){if(e===void 0&&(e=this.arcLengthDivisions),this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;var s=[],o,i=this.getPoint(0,this._tmpVec2A),a=0;s.push(0);for(var l=1;l<=e;l++)o=this.getPoint(l/e,this._tmpVec2B),a+=o.distance(i),s.push(a),i.copy(o);return this.cacheArcLengths=s,s},getPointAt:function(e,s){var o=this.getUtoTmapping(e);return this.getPoint(o,s)},getPoints:function(e,s,o){o===void 0&&(o=[]),e||(s?e=this.getLength()/s:e=this.defaultDivisions);for(var i=0;i<=e;i++)o.push(this.getPoint(i/e));return o},getRandomPoint:function(e){return e===void 0&&(e=new r),this.getPoint(Math.random(),e)},getSpacedPoints:function(e,s,o){o===void 0&&(o=[]),e||(s?e=this.getLength()/s:e=this.defaultDivisions);for(var i=0;i<=e;i++){var a=this.getUtoTmapping(i/e,null,e);o.push(this.getPoint(a))}return o},getStartPoint:function(e){return e===void 0&&(e=new r),this.getPointAt(0,e)},getTangent:function(e,s){s===void 0&&(s=new r);var o=1e-4,i=e-o,a=e+o;return i<0&&(i=0),a>1&&(a=1),this.getPoint(i,this._tmpVec2A),this.getPoint(a,s),s.subtract(this._tmpVec2A).normalize()},getTangentAt:function(e,s){var o=this.getUtoTmapping(e);return this.getTangent(o,s)},getTFromDistance:function(e,s){return e<=0?0:this.getUtoTmapping(0,e,s)},getUtoTmapping:function(e,s,o){var i=this.getLengths(o),a=0,l=i.length,f;s?f=Math.min(s,i[l-1]):f=e*i[l-1];for(var u=0,v=l-1,m;u<=v;)if(a=Math.floor(u+(v-u)/2),m=i[a]-f,m<0)u=a+1;else if(m>0)v=a-1;else{v=a;break}if(a=v,i[a]===f)return a/(l-1);var x=i[a],g=i[a+1],y=g-x,T=(f-x)/y;return(a+T)/(l-1)},updateArcLengths:function(){this.needsUpdate=!0,this.getLengths()}});p.exports=n}),73825:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(80021),h=t(39506),r=t(35154),n=t(43396),e=t(26099),s=new d({Extends:c,initialize:function(i,a,l,f,u,v,m,x){if(typeof i=="object"){var g=i;i=r(g,"x",0),a=r(g,"y",0),l=r(g,"xRadius",0),f=r(g,"yRadius",l),u=r(g,"startAngle",0),v=r(g,"endAngle",360),m=r(g,"clockwise",!1),x=r(g,"rotation",0)}else f===void 0&&(f=l),u===void 0&&(u=0),v===void 0&&(v=360),m===void 0&&(m=!1),x===void 0&&(x=0);c.call(this,"EllipseCurve"),this.p0=new e(i,a),this._xRadius=l,this._yRadius=f,this._startAngle=h(u),this._endAngle=h(v),this._clockwise=m,this._rotation=h(x)},getStartPoint:function(o){return o===void 0&&(o=new e),this.getPoint(0,o)},getResolution:function(o){return o*2},getPoint:function(o,i){i===void 0&&(i=new e);for(var a=Math.PI*2,l=this._endAngle-this._startAngle,f=Math.abs(l)<Number.EPSILON;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(f?l=0:l=a),this._clockwise&&!f&&(l===a?l=-a:l=l-a);var u=this._startAngle+o*l,v=this.p0.x+this._xRadius*Math.cos(u),m=this.p0.y+this._yRadius*Math.sin(u);if(this._rotation!==0){var x=Math.cos(this._rotation),g=Math.sin(this._rotation),y=v-this.p0.x,T=m-this.p0.y;v=y*x-T*g+this.p0.x,m=y*g+T*x+this.p0.y}return i.set(v,m)},setXRadius:function(o){return this.xRadius=o,this},setYRadius:function(o){return this.yRadius=o,this},setWidth:function(o){return this.xRadius=o/2,this},setHeight:function(o){return this.yRadius=o/2,this},setStartAngle:function(o){return this.startAngle=o,this},setEndAngle:function(o){return this.endAngle=o,this},setClockwise:function(o){return this.clockwise=o,this},setRotation:function(o){return this.rotation=o,this},x:{get:function(){return this.p0.x},set:function(o){this.p0.x=o}},y:{get:function(){return this.p0.y},set:function(o){this.p0.y=o}},xRadius:{get:function(){return this._xRadius},set:function(o){this._xRadius=o}},yRadius:{get:function(){return this._yRadius},set:function(o){this._yRadius=o}},startAngle:{get:function(){return n(this._startAngle)},set:function(o){this._startAngle=h(o)}},endAngle:{get:function(){return n(this._endAngle)},set:function(o){this._endAngle=h(o)}},clockwise:{get:function(){return this._clockwise},set:function(o){this._clockwise=o}},angle:{get:function(){return n(this._rotation)},set:function(o){this._rotation=h(o)}},rotation:{get:function(){return this._rotation},set:function(o){this._rotation=o}},toJSON:function(){return{type:this.type,x:this.p0.x,y:this.p0.y,xRadius:this._xRadius,yRadius:this._yRadius,startAngle:n(this._startAngle),endAngle:n(this._endAngle),clockwise:this._clockwise,rotation:n(this._rotation)}}});s.fromJSON=function(o){return new s(o)},p.exports=s}),33951:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(80021),h=t(19217),r=t(87841),n=t(26099),e=new d({Extends:c,initialize:function(o,i){c.call(this,"LineCurve"),Array.isArray(o)&&(i=new n(o[2],o[3]),o=new n(o[0],o[1])),this.p0=o,this.p1=i,this.arcLengthDivisions=1},getBounds:function(s){return s===void 0&&(s=new r),h([this.p0,this.p1],s)},getStartPoint:function(s){return s===void 0&&(s=new n),s.copy(this.p0)},getResolution:function(s){return s===void 0&&(s=1),s},getPoint:function(s,o){return o===void 0&&(o=new n),s===1?o.copy(this.p1):(o.copy(this.p1).subtract(this.p0).scale(s).add(this.p0),o)},getPointAt:function(s,o){return this.getPoint(s,o)},getTangent:function(s,o){return o===void 0&&(o=new n),o.copy(this.p1).subtract(this.p0).normalize(),o},getUtoTmapping:function(s,o,i){var a;if(o){var l=this.getLengths(i),f=l[l.length-1],u=Math.min(o,f);a=u/f}else a=s;return a},draw:function(s){return s.lineBetween(this.p0.x,this.p0.y,this.p1.x,this.p1.y),s},toJSON:function(){return{type:this.type,points:[this.p0.x,this.p0.y,this.p1.x,this.p1.y]}}});e.fromJSON=function(s){var o=s.points,i=new n(o[0],o[1]),a=new n(o[2],o[3]);return new e(i,a)},p.exports=e}),14744:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(80021),h=t(32112),r=t(26099),n=new d({Extends:c,initialize:function(s,o,i){c.call(this,"QuadraticBezierCurve"),Array.isArray(s)&&(i=new r(s[4],s[5]),o=new r(s[2],s[3]),s=new r(s[0],s[1])),this.p0=s,this.p1=o,this.p2=i},getStartPoint:function(e){return e===void 0&&(e=new r),e.copy(this.p0)},getResolution:function(e){return e},getPoint:function(e,s){s===void 0&&(s=new r);var o=this.p0,i=this.p1,a=this.p2;return s.set(h(e,o.x,i.x,a.x),h(e,o.y,i.y,a.y))},draw:function(e,s){s===void 0&&(s=32);var o=this.getPoints(s);e.beginPath(),e.moveTo(this.p0.x,this.p0.y);for(var i=1;i<o.length;i++)e.lineTo(o[i].x,o[i].y);return e.strokePath(),e},toJSON:function(){return{type:this.type,points:[this.p0.x,this.p0.y,this.p1.x,this.p1.y,this.p2.x,this.p2.y]}}});n.fromJSON=function(e){var s=e.points,o=new r(s[0],s[1]),i=new r(s[2],s[3]),a=new r(s[4],s[5]);return new n(o,i,a)},p.exports=n}),42534:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(87842),c=t(83419),h=t(80021),r=t(26099),n=new c({Extends:h,initialize:function(s){s===void 0&&(s=[]),h.call(this,"SplineCurve"),this.points=[],this.addPoints(s)},addPoints:function(e){for(var s=0;s<e.length;s++){var o=new r;typeof e[s]=="number"?(o.x=e[s],o.y=e[s+1],s++):Array.isArray(e[s])?(o.x=e[s][0],o.y=e[s][1]):(o.x=e[s].x,o.y=e[s].y),this.points.push(o)}return this},addPoint:function(e,s){var o=new r(e,s);return this.points.push(o),o},getStartPoint:function(e){return e===void 0&&(e=new r),e.copy(this.points[0])},getResolution:function(e){return e*this.points.length},getPoint:function(e,s){s===void 0&&(s=new r);var o=this.points,i=(o.length-1)*e,a=Math.floor(i),l=i-a,f=o[a===0?a:a-1],u=o[a],v=o[a>o.length-2?o.length-1:a+1],m=o[a>o.length-3?o.length-1:a+2];return s.set(d(l,f.x,u.x,v.x,m.x),d(l,f.y,u.y,v.y,m.y))},toJSON:function(){for(var e=[],s=0;s<this.points.length;s++)e.push(this.points[s].x),e.push(this.points[s].y);return{type:this.type,points:e}}});n.fromJSON=function(e){return new n(e.points)},p.exports=n}),25410:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Path:t(46669),MoveTo:t(68618),CubicBezier:t(46728),Curve:t(80021),Ellipse:t(73825),Line:t(33951),QuadraticBezier:t(14744),Spline:t(42534)}}),68618:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(26099),h=new d({initialize:function(n,e){this.active=!1,this.p0=new c(n,e)},getPoint:function(r,n){return n===void 0&&(n=new c),n.copy(this.p0)},getPointAt:function(r,n){return this.getPoint(r,n)},getResolution:function(){return 1},getLength:function(){return 0},toJSON:function(){return{type:"MoveTo",points:[this.p0.x,this.p0.y]}}});p.exports=h}),46669:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(46728),h=t(73825),r=t(39429),n=t(33951),e=t(68618),s=t(14744),o=t(87841),i=t(42534),a=t(26099),l=t(36383),f=new d({initialize:function(v,m){v===void 0&&(v=0),m===void 0&&(m=0),this.name="",this.defaultDivisions=12,this.curves=[],this.cacheLengths=[],this.autoClose=!1,this.startPoint=new a,this._tmpVec2A=new a,this._tmpVec2B=new a,typeof v=="object"?this.fromJSON(v):this.startPoint.set(v,m)},add:function(u){return this.curves.push(u),this},circleTo:function(u,v,m){return v===void 0&&(v=!1),this.ellipseTo(u,u,0,360,v,m)},closePath:function(){var u=this.curves[0].getPoint(0),v=this.curves[this.curves.length-1].getPoint(1);return u.equals(v)||this.curves.push(new n(v,u)),this},cubicBezierTo:function(u,v,m,x,g,y){var T=this.getEndPoint(),C,E,A;return u instanceof a?(C=u,E=v,A=m):(C=new a(m,x),E=new a(g,y),A=new a(u,v)),this.add(new c(T,C,E,A))},quadraticBezierTo:function(u,v,m,x){var g=this.getEndPoint(),y,T;return u instanceof a?(y=u,T=v):(y=new a(m,x),T=new a(u,v)),this.add(new s(g,y,T))},draw:function(u,v){for(var m=0;m<this.curves.length;m++){var x=this.curves[m];x.active&&x.draw(u,v)}return u},ellipseTo:function(u,v,m,x,g,y){var T=new h(0,0,u,v,m,x,g,y),C=this.getEndPoint(this._tmpVec2A),E=T.getStartPoint(this._tmpVec2B);return C.subtract(E),T.x=C.x,T.y=C.y,this.add(T)},fromJSON:function(u){this.curves=[],this.cacheLengths=[],this.startPoint.set(u.x,u.y),this.autoClose=u.autoClose;for(var v=0;v<u.curves.length;v++){var m=u.curves[v];switch(m.type){case"LineCurve":this.add(n.fromJSON(m));break;case"EllipseCurve":this.add(h.fromJSON(m));break;case"SplineCurve":this.add(i.fromJSON(m));break;case"CubicBezierCurve":this.add(c.fromJSON(m));break;case"QuadraticBezierCurve":this.add(s.fromJSON(m));break}}return this},getBounds:function(u,v){u===void 0&&(u=new o),v===void 0&&(v=16),u.x=Number.MAX_VALUE,u.y=Number.MAX_VALUE;for(var m=new o,x=l.MIN_SAFE_INTEGER,g=l.MIN_SAFE_INTEGER,y=0;y<this.curves.length;y++){var T=this.curves[y];T.active&&(T.getBounds(m,v),u.x=Math.min(u.x,m.x),u.y=Math.min(u.y,m.y),x=Math.max(x,m.right),g=Math.max(g,m.bottom))}return u.right=x,u.bottom=g,u},getCurveLengths:function(){if(this.cacheLengths.length===this.curves.length)return this.cacheLengths;for(var u=[],v=0,m=0;m<this.curves.length;m++)v+=this.curves[m].getLength(),u.push(v);return this.cacheLengths=u,u},getCurveAt:function(u){for(var v=u*this.getLength(),m=this.getCurveLengths(),x=0;x<m.length;){if(m[x]>=v)return this.curves[x];x++}return null},getEndPoint:function(u){return u===void 0&&(u=new a),this.curves.length>0?this.curves[this.curves.length-1].getPoint(1,u):u.copy(this.startPoint),u},getLength:function(){var u=this.getCurveLengths();return u[u.length-1]},getPoint:function(u,v){v===void 0&&(v=new a);for(var m=u*this.getLength(),x=this.getCurveLengths(),g=0;g<x.length;){if(x[g]>=m){var y=x[g]-m,T=this.curves[g],C=T.getLength(),E=C===0?0:1-y/C;return T.getPointAt(E,v)}g++}return null},getPoints:function(u,v){!u&&!v&&(u=this.defaultDivisions);for(var m=[],x,g=0;g<this.curves.length;g++){var y=this.curves[g];if(y.active)for(var T=y.getResolution(u),C=y.getPoints(T,v),E=0;E<C.length;E++){var A=C[E];x&&x.equals(A)||(m.push(A),x=A)}}return this.autoClose&&m.length>1&&!m[m.length-1].equals(m[0])&&m.push(m[0]),m},getRandomPoint:function(u){return u===void 0&&(u=new a),this.getPoint(Math.random(),u)},getSpacedPoints:function(u){u===void 0&&(u=40);for(var v=[],m=0;m<=u;m++)v.push(this.getPoint(m/u));return this.autoClose&&v.push(v[0]),v},getStartPoint:function(u){return u===void 0&&(u=new a),u.copy(this.startPoint)},getTangent:function(u,v){v===void 0&&(v=new a);for(var m=u*this.getLength(),x=this.getCurveLengths(),g=0;g<x.length;){if(x[g]>=m){var y=x[g]-m,T=this.curves[g],C=T.getLength(),E=C===0?0:1-y/C;return T.getTangentAt(E,v)}g++}return null},lineTo:function(u,v){u instanceof a?this._tmpVec2B.copy(u):typeof u=="object"?this._tmpVec2B.setFromObject(u):this._tmpVec2B.set(u,v);var m=this.getEndPoint(this._tmpVec2A);return this.add(new n([m.x,m.y,this._tmpVec2B.x,this._tmpVec2B.y]))},splineTo:function(u){return u.unshift(this.getEndPoint()),this.add(new i(u))},moveTo:function(u,v){return u instanceof a?this.add(new e(u.x,u.y)):this.add(new e(u,v))},toJSON:function(){for(var u=[],v=0;v<this.curves.length;v++)u.push(this.curves[v].toJSON());return{type:"Path",x:this.startPoint.x,y:this.startPoint.y,autoClose:this.autoClose,curves:u}},updateArcLengths:function(){this.cacheLengths=[],this.getCurveLengths()},destroy:function(){this.curves.length=0,this.cacheLengths.length=0,this.startPoint=void 0}});r.register("path",function(u,v){return new f(u,v)}),p.exports=f}),45893:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(24882),h=new d({initialize:function(n,e){this.parent=n,this.events=e,e||(this.events=n.events?n.events:n),this.list={},this.values={},this._frozen=!1,!n.hasOwnProperty("sys")&&this.events&&this.events.once(c.DESTROY,this.destroy,this)},get:function(r){var n=this.list;if(Array.isArray(r)){for(var e=[],s=0;s<r.length;s++)e.push(n[r[s]]);return e}else return n[r]},getAll:function(){var r={};for(var n in this.list)this.list.hasOwnProperty(n)&&(r[n]=this.list[n]);return r},query:function(r){var n={};for(var e in this.list)this.list.hasOwnProperty(e)&&e.match(r)&&(n[e]=this.list[e]);return n},set:function(r,n){if(this._frozen)return this;if(typeof r=="string")return this.setValue(r,n);for(var e in r)this.setValue(e,r[e]);return this},inc:function(r,n){if(this._frozen)return this;n===void 0&&(n=1);var e=this.get(r);return e===void 0&&(e=0),this.set(r,e+n),this},toggle:function(r){return this._frozen?this:(this.set(r,!this.get(r)),this)},setValue:function(r,n){if(this._frozen)return this;if(this.has(r))this.values[r]=n;else{var e=this,s=this.list,o=this.events,i=this.parent;Object.defineProperty(this.values,r,{enumerable:!0,configurable:!0,get:function(){return s[r]},set:function(a){if(!e._frozen){var l=s[r];s[r]=a,o.emit(c.CHANGE_DATA,i,r,a,l),o.emit(c.CHANGE_DATA_KEY+r,i,a,l)}}}),s[r]=n,o.emit(c.SET_DATA,i,r,n)}return this},each:function(r,n){for(var e=[this.parent,null,void 0],s=1;s<arguments.length;s++)e.push(arguments[s]);for(var o in this.list)e[1]=o,e[2]=this.list[o],r.apply(n,e);return this},merge:function(r,n){n===void 0&&(n=!0);for(var e in r)r.hasOwnProperty(e)&&(n||!n&&!this.has(e))&&this.setValue(e,r[e]);return this},remove:function(r){if(this._frozen)return this;if(Array.isArray(r))for(var n=0;n<r.length;n++)this.removeValue(r[n]);else return this.removeValue(r);return this},removeValue:function(r){if(this.has(r)){var n=this.list[r];delete this.list[r],delete this.values[r],this.events.emit(c.REMOVE_DATA,this.parent,r,n)}return this},pop:function(r){var n=void 0;return!this._frozen&&this.has(r)&&(n=this.list[r],delete this.list[r],delete this.values[r],this.events.emit(c.REMOVE_DATA,this.parent,r,n)),n},has:function(r){return this.list.hasOwnProperty(r)},setFreeze:function(r){return this._frozen=r,this},reset:function(){for(var r in this.list)delete this.list[r],delete this.values[r];return this._frozen=!1,this},destroy:function(){this.reset(),this.events.off(c.CHANGE_DATA),this.events.off(c.SET_DATA),this.events.off(c.REMOVE_DATA),this.parent=null},freeze:{get:function(){return this._frozen},set:function(r){this._frozen=!!r}},count:{get:function(){var r=0;for(var n in this.list)this.list[n]!==void 0&&r++;return r}}});p.exports=h}),63646:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(45893),h=t(37277),r=t(44594),n=new d({Extends:c,initialize:function(s){c.call(this,s,s.sys.events),this.scene=s,this.systems=s.sys,s.sys.events.once(r.BOOT,this.boot,this),s.sys.events.on(r.START,this.start,this)},boot:function(){this.events=this.systems.events,this.events.once(r.DESTROY,this.destroy,this)},start:function(){this.events.once(r.SHUTDOWN,this.shutdown,this)},shutdown:function(){this.systems.events.off(r.SHUTDOWN,this.shutdown,this)},destroy:function(){c.prototype.destroy.call(this),this.events.off(r.START,this.start,this),this.scene=null,this.systems=null}});h.register("DataManagerPlugin",n,"data"),p.exports=n}),10700:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="changedata"}),93608:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="changedata-"}),60883:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="destroy"}),69780:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="removedata"}),22166:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="setdata"}),24882:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={CHANGE_DATA:t(10700),CHANGE_DATA_KEY:t(93608),DESTROY:t(60883),REMOVE_DATA:t(69780),SET_DATA:t(22166)}}),44965:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={DataManager:t(45893),DataManagerPlugin:t(63646),Events:t(24882)}}),7098:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(84148),c={flac:!1,aac:!1,audioData:!1,dolby:!1,m4a:!1,mp3:!1,ogg:!1,opus:!1,wav:!1,webAudio:!1,webm:!1};function h(){if(typeof importScripts=="function")return c;c.audioData=!!window.Audio,c.webAudio=!!(window.AudioContext||window.webkitAudioContext);var r=document.createElement("audio"),n=!!r.canPlayType;try{if(n){var e=function(i,a){var l=r.canPlayType("audio/"+i).replace(/^no$/,"");return a?!!(l||r.canPlayType("audio/"+a).replace(/^no$/,"")):!!l};if(c.ogg=e('ogg; codecs="vorbis"'),c.opus=e('ogg; codecs="opus"',"opus"),c.mp3=e("mpeg"),c.wav=e("wav"),c.m4a=e("x-m4a"),c.aac=e("aac"),c.flac=e("flac","x-flac"),c.webm=e('webm; codecs="vorbis"'),r.canPlayType('audio/mp4; codecs="ec-3"')!==""){if(d.edge)c.dolby=!0;else if(d.safari&&d.safariVersion>=9&&/Mac OS X (\d+)_(\d+)/.test(navigator.userAgent)){var s=parseInt(RegExp.$1,10),o=parseInt(RegExp.$2,10);(s===10&&o>=11||s>10)&&(c.dolby=!0)}}}}catch{}return c}p.exports=h()}),84148:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25892),c={chrome:!1,chromeVersion:0,edge:!1,firefox:!1,firefoxVersion:0,ie:!1,ieVersion:0,mobileSafari:!1,opera:!1,safari:!1,safariVersion:0,silk:!1,trident:!1,tridentVersion:0,es2019:!1};function h(){var r=navigator.userAgent;return/Edg\/\d+/.test(r)?(c.edge=!0,c.es2019=!0):/OPR/.test(r)?(c.opera=!0,c.es2019=!0):/Chrome\/(\d+)/.test(r)&&!d.windowsPhone?(c.chrome=!0,c.chromeVersion=parseInt(RegExp.$1,10),c.es2019=c.chromeVersion>69):/Firefox\D+(\d+)/.test(r)?(c.firefox=!0,c.firefoxVersion=parseInt(RegExp.$1,10),c.es2019=c.firefoxVersion>10):/AppleWebKit\/(?!.*CriOS)/.test(r)&&d.iOS?(c.mobileSafari=!0,c.es2019=!0):/MSIE (\d+\.\d+);/.test(r)?(c.ie=!0,c.ieVersion=parseInt(RegExp.$1,10)):/Version\/(\d+\.\d+(\.\d+)?) Safari/.test(r)&&!d.windowsPhone?(c.safari=!0,c.safariVersion=parseInt(RegExp.$1,10),c.es2019=c.safariVersion>10):/Trident\/(\d+\.\d+)(.*)rv:(\d+\.\d+)/.test(r)&&(c.ie=!0,c.trident=!0,c.tridentVersion=parseInt(RegExp.$1,10),c.ieVersion=parseInt(RegExp.$3,10)),/Silk/.test(r)&&(c.silk=!0),c}p.exports=h()}),89289:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(27919),c={supportInverseAlpha:!1,supportNewBlendModes:!1};function h(){var e="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABAQMAAADD8p2OAAAAA1BMVEX/",s="AAAACklEQVQI12NgAAAAAgAB4iG8MwAAAABJRU5ErkJggg==",o=new Image;return o.onload=function(){var i=new Image;i.onload=function(){var a=d.create2D(i,6),l=a.getContext("2d",{willReadFrequently:!0});if(l.globalCompositeOperation="multiply",l.drawImage(o,0,0),l.drawImage(i,2,0),!l.getImageData(2,0,1,1))return!1;var f=l.getImageData(2,0,1,1).data;d.remove(i),c.supportNewBlendModes=f[0]===255&&f[1]===0&&f[2]===0},i.src=e+"/wCKxvRF"+s},o.src=e+"AP804Oa6"+s,!1}function r(){var e=d.create2D(this,2),s=e.getContext("2d",{willReadFrequently:!0});s.fillStyle="rgba(10, 20, 30, 0.5)",s.fillRect(0,0,1,1);var o=s.getImageData(0,0,1,1);if(o===null)return!1;s.putImageData(o,1,0);var i=s.getImageData(1,0,1,1),a=i.data[0]===o.data[0]&&i.data[1]===o.data[1]&&i.data[2]===o.data[2]&&i.data[3]===o.data[3];return d.remove(this),a}function n(){return typeof importScripts!="function"&&document!==void 0&&(c.supportNewBlendModes=h(),c.supportInverseAlpha=r()),c}p.exports=n()}),89357:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25892),c=t(84148),h=t(27919),r={canvas:!1,canvasBitBltShift:null,file:!1,fileSystem:!1,getUserMedia:!0,littleEndian:!1,localStorage:!1,pointerLock:!1,stableSort:!1,support32bit:!1,vibration:!1,webGL:!1,worker:!1};function n(){var s=new ArrayBuffer(4),o=new Uint8Array(s),i=new Uint32Array(s);return o[0]=161,o[1]=178,o[2]=195,o[3]=212,i[0]===3569595041?!0:i[0]===2712847316?!1:null}function e(){if(typeof importScripts=="function")return r;r.canvas=!!window.CanvasRenderingContext2D;try{r.localStorage=!!localStorage.getItem}catch{r.localStorage=!1}r.file=!!window.File&&!!window.FileReader&&!!window.FileList&&!!window.Blob,r.fileSystem=!!window.requestFileSystem;var s=!1,o=function(){if(window.WebGLRenderingContext)try{var i=h.createWebGL(this),a=i.getContext("webgl")||i.getContext("experimental-webgl"),l=h.create2D(this),f=l.getContext("2d",{willReadFrequently:!0}),u=f.createImageData(1,1);return s=u.data instanceof Uint8ClampedArray,h.remove(i),h.remove(l),!!a}catch{return!1}return!1};return r.webGL=o(),r.worker=!!window.Worker,r.pointerLock="pointerLockElement"in document||"mozPointerLockElement"in document||"webkitPointerLockElement"in document,navigator.getUserMedia=navigator.getUserMedia||navigator.webkitGetUserMedia||navigator.mozGetUserMedia||navigator.msGetUserMedia||navigator.oGetUserMedia,window.URL=window.URL||window.webkitURL||window.mozURL||window.msURL,r.getUserMedia=r.getUserMedia&&!!navigator.getUserMedia&&!!window.URL,c.firefox&&c.firefoxVersion<21&&(r.getUserMedia=!1),!d.iOS&&(c.ie||c.firefox||c.chrome)&&(r.canvasBitBltShift=!0),(c.safari||c.mobileSafari)&&(r.canvasBitBltShift=!1),navigator.vibrate=navigator.vibrate||navigator.webkitVibrate||navigator.mozVibrate||navigator.msVibrate,navigator.vibrate&&(r.vibration=!0),typeof ArrayBuffer<"u"&&typeof Uint8Array<"u"&&typeof Uint32Array<"u"&&(r.littleEndian=n()),r.support32bit=typeof ArrayBuffer<"u"&&typeof Uint8ClampedArray<"u"&&typeof Int32Array<"u"&&r.littleEndian!==null&&s,r}p.exports=e()}),91639:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={available:!1,cancel:"",keyboard:!1,request:""};function t(){if(typeof importScripts=="function")return S;var d,c="Fullscreen",h="FullScreen",r=["request"+c,"request"+h,"webkitRequest"+c,"webkitRequest"+h,"msRequest"+c,"msRequest"+h,"mozRequest"+h,"mozRequest"+c];for(d=0;d<r.length;d++)if(document.documentElement[r[d]]){S.available=!0,S.request=r[d];break}var n=["cancel"+h,"exit"+c,"webkitCancel"+h,"webkitExit"+c,"msCancel"+h,"msExit"+c,"mozCancel"+h,"mozExit"+c];if(S.available){for(d=0;d<n.length;d++)if(document[n[d]]){S.cancel=n[d];break}}return window.Element&&Element.ALLOW_KEYBOARD_INPUT&&!/ Version\/5\.1(?:\.\d+)? Safari\//.test(navigator.userAgent)&&(S.keyboard=!0),Object.defineProperty(S,"active",{get:function(){return!!(document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement)}}),S}p.exports=t()}),31784:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(84148),c={gamepads:!1,mspointer:!1,touch:!1,wheelEvent:null};function h(){return typeof importScripts=="function"||(("ontouchstart"in document.documentElement||navigator.maxTouchPoints&&navigator.maxTouchPoints>=1)&&(c.touch=!0),(navigator.msPointerEnabled||navigator.pointerEnabled)&&(c.mspointer=!0),navigator.getGamepads&&(c.gamepads=!0),"onwheel"in window||d.ie&&"WheelEvent"in window?c.wheelEvent="wheel":"onmousewheel"in window?c.wheelEvent="mousewheel":d.firefox&&"MouseScrollEvent"in window&&(c.wheelEvent="DOMMouseScroll")),c}p.exports=h()}),25892:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={android:!1,chromeOS:!1,cordova:!1,crosswalk:!1,desktop:!1,ejecta:!1,electron:!1,iOS:!1,iOSVersion:0,iPad:!1,iPhone:!1,kindle:!1,linux:!1,macOS:!1,node:!1,nodeWebkit:!1,pixelRatio:1,webApp:!1,windows:!1,windowsPhone:!1};function t(){if(typeof importScripts=="function")return S;var d=navigator.userAgent;/Windows/.test(d)?S.windows=!0:/Mac OS/.test(d)&&!/like Mac OS/.test(d)?navigator.maxTouchPoints&&navigator.maxTouchPoints>2?(S.iOS=!0,S.iPad=!0,navigator.appVersion.match(/Version\/(\d+)/),S.iOSVersion=parseInt(RegExp.$1,10)):S.macOS=!0:/Android/.test(d)?S.android=!0:/Linux/.test(d)?S.linux=!0:/iP[ao]d|iPhone/i.test(d)?(S.iOS=!0,navigator.appVersion.match(/OS (\d+)/),S.iOSVersion=parseInt(RegExp.$1,10),S.iPhone=d.toLowerCase().indexOf("iphone")!==-1,S.iPad=d.toLowerCase().indexOf("ipad")!==-1):/Kindle/.test(d)||/\bKF[A-Z][A-Z]+/.test(d)||/Silk.*Mobile Safari/.test(d)?S.kindle=!0:/CrOS/.test(d)&&(S.chromeOS=!0),(/Windows Phone/i.test(d)||/IEMobile/i.test(d))&&(S.android=!1,S.iOS=!1,S.macOS=!1,S.windows=!0,S.windowsPhone=!0);var c=/Silk/.test(d);return(S.windows||S.macOS||S.linux&&!c||S.chromeOS)&&(S.desktop=!0),(S.windowsPhone||/Windows NT/i.test(d)&&/Touch/i.test(d))&&(S.desktop=!1),navigator.standalone&&(S.webApp=!0),typeof importScripts!="function"&&(window.cordova!==void 0&&(S.cordova=!0),window.ejecta!==void 0&&(S.ejecta=!0)),typeof process<"u"&&process.versions&&process.versions.node&&(S.node=!0),S.node&&typeof process.versions=="object"&&(S.nodeWebkit=!!process.versions["node-webkit"],S.electron=!!process.versions.electron),/Crosswalk/.test(d)&&(S.crosswalk=!0),S.pixelRatio=window.devicePixelRatio||1,S}p.exports=t()}),43267:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(95540),c={h264:!1,hls:!1,mp4:!1,m4v:!1,ogg:!1,vp9:!1,webm:!1,hasRequestVideoFrame:!1};function h(){if(typeof importScripts=="function")return c;var r=document.createElement("video"),n=!!r.canPlayType,e=/^no$/;try{n&&(r.canPlayType('video/ogg; codecs="theora"').replace(e,"")&&(c.ogg=!0),r.canPlayType('video/mp4; codecs="avc1.42E01E"').replace(e,"")&&(c.h264=!0,c.mp4=!0),r.canPlayType("video/x-m4v").replace(e,"")&&(c.m4v=!0),r.canPlayType('video/webm; codecs="vp8, vorbis"').replace(e,"")&&(c.webm=!0),r.canPlayType('video/webm; codecs="vp9"').replace(e,"")&&(c.vp9=!0),r.canPlayType('application/x-mpegURL; codecs="avc1.42E01E"').replace(e,"")&&(c.hls=!0))}catch{}return r.parentNode&&r.parentNode.removeChild(r),c.getVideoURL=function(s){Array.isArray(s)||(s=[s]);for(var o=0;o<s.length;o++){var i=d(s[o],"url",s[o]);if(i.indexOf("blob:")===0)return{url:i,type:""};var a;if(i.indexOf("data:")===0?a=i.split(",")[0].match(/\/(.*?);/):a=i.match(/\.([a-zA-Z0-9]+)($|\?)/),a=d(s[o],"type",a?a[1]:"").toLowerCase(),c[a])return{url:i,type:a}}return null},c}p.exports=h()}),82264:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={os:t(25892),browser:t(84148),features:t(89357),input:t(31784),audio:t(7098),video:t(43267),fullscreen:t(91639),canvasFeatures:t(89289)}}),89422:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new Float32Array(20),h=new d({initialize:function(){this._matrix=new Float32Array(20),this.alpha=1,this._dirty=!0,this._data=new Float32Array(20),this.reset()},set:function(r){return this._matrix.set(r),this._dirty=!0,this},reset:function(){var r=this._matrix;return r.fill(0),r[0]=1,r[6]=1,r[12]=1,r[18]=1,this.alpha=1,this._dirty=!0,this},getData:function(){var r=this._data;return this._dirty&&(r.set(this._matrix),r[4]/=255,r[9]/=255,r[14]/=255,r[19]/=255,this._dirty=!1),r},brightness:function(r,n){r===void 0&&(r=0),n===void 0&&(n=!1);var e=r;return this.multiply([e,0,0,0,0,0,e,0,0,0,0,0,e,0,0,0,0,0,1,0],n)},saturate:function(r,n){r===void 0&&(r=0),n===void 0&&(n=!1);var e=r*2/3+1,s=(e-1)*-.5;return this.multiply([e,s,s,0,0,s,e,s,0,0,s,s,e,0,0,0,0,0,1,0],n)},desaturate:function(r){return r===void 0&&(r=!1),this.saturate(-1,r)},hue:function(r,n){r===void 0&&(r=0),n===void 0&&(n=!1),r=r/180*Math.PI;var e=Math.cos(r),s=Math.sin(r),o=.213,i=.715,a=.072;return this.multiply([o+e*(1-o)+s*-o,i+e*-i+s*-i,a+e*-a+s*(1-a),0,0,o+e*-o+s*.143,i+e*(1-i)+s*.14,a+e*-a+s*-.283,0,0,o+e*-o+s*-.787,i+e*-i+s*i,a+e*(1-a)+s*a,0,0,0,0,0,1,0],n)},grayscale:function(r,n){return r===void 0&&(r=1),n===void 0&&(n=!1),this.saturate(-r,n)},blackWhite:function(r){return r===void 0&&(r=!1),this.multiply(h.BLACK_WHITE,r)},contrast:function(r,n){r===void 0&&(r=0),n===void 0&&(n=!1);var e=r+1,s=-.5*(e-1);return this.multiply([e,0,0,0,s,0,e,0,0,s,0,0,e,0,s,0,0,0,1,0],n)},negative:function(r){return r===void 0&&(r=!1),this.multiply(h.NEGATIVE,r)},desaturateLuminance:function(r){return r===void 0&&(r=!1),this.multiply(h.DESATURATE_LUMINANCE,r)},sepia:function(r){return r===void 0&&(r=!1),this.multiply(h.SEPIA,r)},night:function(r,n){return r===void 0&&(r=.1),n===void 0&&(n=!1),this.multiply([r*-2,-r,0,0,0,-r,0,r,0,0,0,r,r*2,0,0,0,0,0,1,0],n)},lsd:function(r){return r===void 0&&(r=!1),this.multiply(h.LSD,r)},brown:function(r){return r===void 0&&(r=!1),this.multiply(h.BROWN,r)},vintagePinhole:function(r){return r===void 0&&(r=!1),this.multiply(h.VINTAGE,r)},kodachrome:function(r){return r===void 0&&(r=!1),this.multiply(h.KODACHROME,r)},technicolor:function(r){return r===void 0&&(r=!1),this.multiply(h.TECHNICOLOR,r)},polaroid:function(r){return r===void 0&&(r=!1),this.multiply(h.POLAROID,r)},shiftToBGR:function(r){return r===void 0&&(r=!1),this.multiply(h.SHIFT_BGR,r)},multiply:function(r,n){n===void 0&&(n=!1),n||this.reset();var e=this._matrix,s=c;return s.set(e),e.set([s[0]*r[0]+s[1]*r[5]+s[2]*r[10]+s[3]*r[15],s[0]*r[1]+s[1]*r[6]+s[2]*r[11]+s[3]*r[16],s[0]*r[2]+s[1]*r[7]+s[2]*r[12]+s[3]*r[17],s[0]*r[3]+s[1]*r[8]+s[2]*r[13]+s[3]*r[18],s[0]*r[4]+s[1]*r[9]+s[2]*r[14]+s[3]*r[19]+s[4],s[5]*r[0]+s[6]*r[5]+s[7]*r[10]+s[8]*r[15],s[5]*r[1]+s[6]*r[6]+s[7]*r[11]+s[8]*r[16],s[5]*r[2]+s[6]*r[7]+s[7]*r[12]+s[8]*r[17],s[5]*r[3]+s[6]*r[8]+s[7]*r[13]+s[8]*r[18],s[5]*r[4]+s[6]*r[9]+s[7]*r[14]+s[8]*r[19]+s[9],s[10]*r[0]+s[11]*r[5]+s[12]*r[10]+s[13]*r[15],s[10]*r[1]+s[11]*r[6]+s[12]*r[11]+s[13]*r[16],s[10]*r[2]+s[11]*r[7]+s[12]*r[12]+s[13]*r[17],s[10]*r[3]+s[11]*r[8]+s[12]*r[13]+s[13]*r[18],s[10]*r[4]+s[11]*r[9]+s[12]*r[14]+s[13]*r[19]+s[14],s[15]*r[0]+s[16]*r[5]+s[17]*r[10]+s[18]*r[15],s[15]*r[1]+s[16]*r[6]+s[17]*r[11]+s[18]*r[16],s[15]*r[2]+s[16]*r[7]+s[17]*r[12]+s[18]*r[17],s[15]*r[3]+s[16]*r[8]+s[17]*r[13]+s[18]*r[18],s[15]*r[4]+s[16]*r[9]+s[17]*r[14]+s[18]*r[19]+s[19]]),this._dirty=!0,this}});h.BLACK_WHITE=[.3,.6,.1,0,0,.3,.6,.1,0,0,.3,.6,.1,0,0,0,0,0,1,0],h.NEGATIVE=[-1,0,0,1,0,0,-1,0,1,0,0,0,-1,1,0,0,0,0,1,0],h.DESATURATE_LUMINANCE=[.2764723,.929708,.0938197,0,-37.1,.2764723,.929708,.0938197,0,-37.1,.2764723,.929708,.0938197,0,-37.1,0,0,0,1,0],h.SEPIA=[.393,.7689999,.18899999,0,0,.349,.6859999,.16799999,0,0,.272,.5339999,.13099999,0,0,0,0,0,1,0],h.LSD=[2,-.4,.5,0,0,-.5,2,-.4,0,0,-.4,-.5,3,0,0,0,0,0,1,0],h.BROWN=[.5997023498159715,.34553243048391263,-.2708298674538042,0,47.43192855600873,-.037703249837783157,.8609577587992641,.15059552388459913,0,-36.96841498319127,.24113635128153335,-.07441037908422492,.44972182064877153,0,-7.562075277591283,0,0,0,1,0],h.VINTAGE=[.6279345635605994,.3202183420819367,-.03965408211312453,0,9.651285835294123,.02578397704808868,.6441188644374771,.03259127616149294,0,7.462829176470591,.0466055556782719,-.0851232987247891,.5241648018700465,0,5.159190588235296,0,0,0,1,0],h.KODACHROME=[1.1285582396593525,-.3967382283601348,-.03992559172921793,0,63.72958762196502,-.16404339962244616,1.0835251566291304,-.05498805115633132,0,24.732407896706203,-.16786010706155763,-.5603416277695248,1.6014850761964943,0,35.62982807460946,0,0,0,1,0],h.TECHNICOLOR=[1.9125277891456083,-.8545344976951645,-.09155508482755585,0,11.793603434377337,-.3087833385928097,1.7658908555458428,-.10601743074722245,0,-70.35205161461398,-.231103377548616,-.7501899197440212,1.847597816108189,0,30.950940869491138,0,0,0,1,0],h.POLAROID=[1.438,-.062,-.062,0,0,-.122,1.378,-.122,0,0,-.016,-.016,1.483,0,0,0,0,0,1,0],h.SHIFT_BGR=[0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0],p.exports=h}),51767:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(29747),h=new d({initialize:function(n,e,s){this._rgb=[0,0,0],this.onChangeCallback=c,this.dirty=!1,this.set(n,e,s)},set:function(r,n,e){return r===void 0&&(r=0),n===void 0&&(n=0),e===void 0&&(e=0),this._rgb=[r,n,e],this.onChange(),this},equals:function(r,n,e){var s=this._rgb;return s[0]===r&&s[1]===n&&s[2]===e},onChange:function(){this.dirty=!0;var r=this._rgb;this.onChangeCallback.call(this,r[0],r[1],r[2])},r:{get:function(){return this._rgb[0]},set:function(r){this._rgb[0]=r,this.onChange()}},g:{get:function(){return this._rgb[1]},set:function(r){this._rgb[1]=r,this.onChange()}},b:{get:function(){return this._rgb[2]},set:function(r){this._rgb[2]=r,this.onChange()}},destroy:function(){this.onChangeCallback=null}});p.exports=h}),60461:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={TOP_LEFT:0,TOP_CENTER:1,TOP_RIGHT:2,LEFT_TOP:3,LEFT_CENTER:4,LEFT_BOTTOM:5,CENTER:6,RIGHT_TOP:7,RIGHT_CENTER:8,RIGHT_BOTTOM:9,BOTTOM_LEFT:10,BOTTOM_CENTER:11,BOTTOM_RIGHT:12};p.exports=S}),54312:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(35893),h=t(86327),r=t(88417),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)+o),h(e,d(s)+i),e};p.exports=n}),46768:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(26541),h=t(86327),r=t(385),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)-o),h(e,d(s)+i),e};p.exports=n}),35827:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(54380),h=t(86327),r=t(40136),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)+o),h(e,d(s)+i),e};p.exports=n}),46871:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(66786),c=t(35893),h=t(7702),r=function(n,e,s,o){return s===void 0&&(s=0),o===void 0&&(o=0),d(n,c(e)+s,h(e)+o),n};p.exports=r}),5198:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7702),c=t(26541),h=t(20786),r=t(385),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)-o),h(e,d(s)+i),e};p.exports=n}),11879:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(60461),c=[];c[d.BOTTOM_CENTER]=t(54312),c[d.BOTTOM_LEFT]=t(46768),c[d.BOTTOM_RIGHT]=t(35827),c[d.CENTER]=t(46871),c[d.LEFT_CENTER]=t(5198),c[d.RIGHT_CENTER]=t(80503),c[d.TOP_CENTER]=t(89698),c[d.TOP_LEFT]=t(922),c[d.TOP_RIGHT]=t(21373),c[d.LEFT_BOTTOM]=c[d.BOTTOM_LEFT],c[d.LEFT_TOP]=c[d.TOP_LEFT],c[d.RIGHT_BOTTOM]=c[d.BOTTOM_RIGHT],c[d.RIGHT_TOP]=c[d.TOP_RIGHT];var h=function(r,n,e,s,o){return c[e](r,n,s,o)};p.exports=h}),80503:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7702),c=t(54380),h=t(20786),r=t(40136),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)+o),h(e,d(s)+i),e};p.exports=n}),89698:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(35893),c=t(17717),h=t(88417),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,d(s)+o),r(e,c(s)-i),e};p.exports=n}),922:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26541),c=t(17717),h=t(385),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,d(s)-o),r(e,c(s)-i),e};p.exports=n}),21373:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(54380),c=t(17717),h=t(40136),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,d(s)+o),r(e,c(s)-i),e};p.exports=n}),91660:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={BottomCenter:t(54312),BottomLeft:t(46768),BottomRight:t(35827),Center:t(46871),LeftCenter:t(5198),QuickSet:t(11879),RightCenter:t(80503),TopCenter:t(89698),TopLeft:t(922),TopRight:t(21373)}}),71926:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(60461),c=t(79291),h={In:t(91660),To:t(16694)};h=c(!1,h,d),p.exports=h}),21578:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(35893),h=t(88417),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,c(s)+o),r(e,d(s)+i),e};p.exports=n}),10210:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(26541),h=t(385),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,c(s)-o),r(e,d(s)+i),e};p.exports=n}),82341:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(54380),h=t(40136),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,c(s)+o),r(e,d(s)+i),e};p.exports=n}),87958:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(26541),h=t(86327),r=t(40136),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)-o),h(e,d(s)+i),e};p.exports=n}),40080:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7702),c=t(26541),h=t(20786),r=t(40136),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)-o),h(e,d(s)+i),e};p.exports=n}),88466:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26541),c=t(17717),h=t(40136),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,d(s)-o),r(e,c(s)-i),e};p.exports=n}),38829:((p,S,t)=>{/**
 * @author       samme
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(60461),c=[];c[d.BOTTOM_CENTER]=t(21578),c[d.BOTTOM_LEFT]=t(10210),c[d.BOTTOM_RIGHT]=t(82341),c[d.LEFT_BOTTOM]=t(87958),c[d.LEFT_CENTER]=t(40080),c[d.LEFT_TOP]=t(88466),c[d.RIGHT_BOTTOM]=t(19211),c[d.RIGHT_CENTER]=t(34609),c[d.RIGHT_TOP]=t(48741),c[d.TOP_CENTER]=t(49440),c[d.TOP_LEFT]=t(81288),c[d.TOP_RIGHT]=t(61323);var h=function(r,n,e,s,o){return c[e](r,n,s,o)};p.exports=h}),19211:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(54380),h=t(86327),r=t(385),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)+o),h(e,d(s)+i),e};p.exports=n}),34609:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7702),c=t(54380),h=t(20786),r=t(385),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,c(s)+o),h(e,d(s)+i),e};p.exports=n}),48741:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(54380),c=t(17717),h=t(385),r=t(66737),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),h(e,d(s)+o),r(e,c(s)-i),e};p.exports=n}),49440:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(35893),c=t(17717),h=t(86327),r=t(88417),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,d(s)+o),h(e,c(s)-i),e};p.exports=n}),81288:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26541),c=t(17717),h=t(86327),r=t(385),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,d(s)-o),h(e,c(s)-i),e};p.exports=n}),61323:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(54380),c=t(17717),h=t(86327),r=t(40136),n=function(e,s,o,i){return o===void 0&&(o=0),i===void 0&&(i=0),r(e,d(s)+o),h(e,c(s)-i),e};p.exports=n}),16694:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={BottomCenter:t(21578),BottomLeft:t(10210),BottomRight:t(82341),LeftBottom:t(87958),LeftCenter:t(40080),LeftTop:t(88466),QuickSet:t(38829),RightBottom:t(19211),RightCenter:t(34609),RightTop:t(48741),TopCenter:t(49440),TopLeft:t(81288),TopRight:t(61323)}}),66786:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(88417),c=t(20786),h=function(r,n,e){return d(r,n),c(r,e)};p.exports=h}),62235:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.y+t.height-t.height*t.originY};p.exports=S}),72873:((p,S,t)=>{/**
 * @author       samme
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62235),c=t(26541),h=t(54380),r=t(17717),n=t(87841),e=function(s,o){o===void 0&&(o=new n);var i=c(s),a=r(s);return o.x=i,o.y=a,o.width=h(s)-i,o.height=d(s)-a,o};p.exports=e}),35893:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.x-t.width*t.originX+t.width*.5};p.exports=S}),7702:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.y-t.height*t.originY+t.height*.5};p.exports=S}),26541:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.x-t.width*t.originX};p.exports=S}),87431:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.width*t.originX};p.exports=S}),46928:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.height*t.originY};p.exports=S}),54380:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.x+t.width-t.width*t.originX};p.exports=S}),17717:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t.y-t.height*t.originY};p.exports=S}),86327:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){return t.y=d-t.height+t.height*t.originY,t};p.exports=S}),88417:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){var c=t.width*t.originX;return t.x=d+c-t.width*.5,t};p.exports=S}),20786:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){var c=t.height*t.originY;return t.y=d+c-t.height*.5,t};p.exports=S}),385:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){return t.x=d+t.width*t.originX,t};p.exports=S}),40136:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){return t.x=d-t.width+t.width*t.originX,t};p.exports=S}),66737:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){return t.y=d+t.height*t.originY,t};p.exports=S}),58724:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={CenterOn:t(66786),GetBottom:t(62235),GetBounds:t(72873),GetCenterX:t(35893),GetCenterY:t(7702),GetLeft:t(26541),GetOffsetX:t(87431),GetOffsetY:t(46928),GetRight:t(54380),GetTop:t(17717),SetBottom:t(86327),SetCenterX:t(88417),SetCenterY:t(20786),SetLeft:t(385),SetRight:t(40136),SetTop:t(66737)}}),20623:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={setCrisp:function(t){var d=["optimizeSpeed","-moz-crisp-edges","-o-crisp-edges","-webkit-optimize-contrast","optimize-contrast","crisp-edges","pixelated"];return d.forEach(function(c){t.style["image-rendering"]=c}),t.style.msInterpolationMode="nearest-neighbor",t},setBicubic:function(t){return t.style["image-rendering"]="auto",t.style.msInterpolationMode="bicubic",t}};p.exports=S}),27919:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(8054),c=t(68703),h=[],r=!1,n=function(){var e=function(m,x,g,y,T){x===void 0&&(x=1),g===void 0&&(g=1),y===void 0&&(y=d.CANVAS),T===void 0&&(T=!1);var C,E=i(y);return E===null?(E={parent:m,canvas:document.createElement("canvas"),type:y},y===d.CANVAS&&h.push(E),C=E.canvas):(E.parent=m,C=E.canvas),T&&(E.parent=C),C.width=x,C.height=g,r&&y===d.CANVAS&&c.disable(C.getContext("2d",{willReadFrequently:!1})),C},s=function(m,x,g){return e(m,x,g,d.CANVAS)},o=function(m,x,g){return e(m,x,g,d.WEBGL)},i=function(m){if(m===void 0&&(m=d.CANVAS),m===d.WEBGL)return null;for(var x=0;x<h.length;x++){var g=h[x];if(!g.parent&&g.type===m)return g}return null},a=function(m){var x=m instanceof HTMLCanvasElement;h.forEach(function(g){(x&&g.canvas===m||!x&&g.parent===m)&&(g.parent=null,g.canvas.width=1,g.canvas.height=1)})},l=function(){var m=0;return h.forEach(function(x){x.parent&&m++}),m},f=function(){return h.length-l()},u=function(){r=!0},v=function(){r=!1};return{create2D:s,create:e,createWebGL:o,disableSmoothing:u,enableSmoothing:v,first:i,free:f,pool:h,remove:a,total:l}};p.exports=n()}),68703:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S="",t=function(){var d=function(n){for(var e=["i","webkitI","msI","mozI","oI"],s=0;s<e.length;s++){var o=e[s]+"mageSmoothingEnabled";if(o in n)return o}return null},c=function(n){return S===""&&(S=d(n)),S&&(n[S]=!0),n},h=function(n){return S===""&&(S=d(n)),S&&(n[S]=!1),n},r=function(n){return S!==null?n[S]:null};return{disable:h,enable:c,getPrefix:d,isEnabled:r}};p.exports=t()}),65208:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){return d===void 0&&(d="none"),t.style.msTouchAction=d,t.style["ms-touch-action"]=d,t.style["touch-action"]=d,t};p.exports=S}),91610:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){d===void 0&&(d="none");var c=["-webkit-","-khtml-","-moz-","-ms-",""];return c.forEach(function(h){t.style[h+"user-select"]=d}),t.style["-webkit-touch-callout"]=d,t.style["-webkit-tap-highlight-color"]="rgba(0, 0, 0, 0)",t};p.exports=S}),26253:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={CanvasInterpolation:t(20623),CanvasPool:t(27919),Smoothing:t(68703),TouchAction:t(65208),UserSelect:t(91610)}}),40987:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(37589),h=t(1e3),r=t(7537),n=t(87837),e=new d({initialize:function(o,i,a,l){o===void 0&&(o=0),i===void 0&&(i=0),a===void 0&&(a=0),l===void 0&&(l=255),this.r=0,this.g=0,this.b=0,this.a=255,this._h=0,this._s=0,this._v=0,this._locked=!1,this.gl=[0,0,0,1],this._color=0,this._color32=0,this._rgba="",this.setTo(o,i,a,l)},transparent:function(){return this._locked=!0,this.red=0,this.green=0,this.blue=0,this.alpha=0,this._locked=!1,this.update(!0)},setTo:function(s,o,i,a,l){return a===void 0&&(a=255),l===void 0&&(l=!0),this._locked=!0,this.red=s,this.green=o,this.blue=i,this.alpha=a,this._locked=!1,this.update(l)},setGLTo:function(s,o,i,a){return a===void 0&&(a=1),this._locked=!0,this.redGL=s,this.greenGL=o,this.blueGL=i,this.alphaGL=a,this._locked=!1,this.update(!0)},setFromRGB:function(s){return this._locked=!0,this.red=s.r,this.green=s.g,this.blue=s.b,s.hasOwnProperty("a")&&(this.alpha=s.a),this._locked=!1,this.update(!0)},setFromHSV:function(s,o,i){return r(s,o,i,this)},update:function(s){if(s===void 0&&(s=!1),this._locked)return this;var o=this.r,i=this.g,a=this.b,l=this.a;return this._color=c(o,i,a),this._color32=h(o,i,a,l),this._rgba="rgba("+o+","+i+","+a+","+l/255+")",s&&n(o,i,a,this),this},updateHSV:function(){var s=this.r,o=this.g,i=this.b;return n(s,o,i,this),this},clone:function(){return new e(this.r,this.g,this.b,this.a)},gray:function(s){return this.setTo(s,s,s)},random:function(s,o){s===void 0&&(s=0),o===void 0&&(o=255);var i=Math.floor(s+Math.random()*(o-s)),a=Math.floor(s+Math.random()*(o-s)),l=Math.floor(s+Math.random()*(o-s));return this.setTo(i,a,l)},randomGray:function(s,o){s===void 0&&(s=0),o===void 0&&(o=255);var i=Math.floor(s+Math.random()*(o-s));return this.setTo(i,i,i)},saturate:function(s){return this.s+=s/100,this},desaturate:function(s){return this.s-=s/100,this},lighten:function(s){return this.v+=s/100,this},darken:function(s){return this.v-=s/100,this},brighten:function(s){var o=this.r,i=this.g,a=this.b;return o=Math.max(0,Math.min(255,o-Math.round(255*-(s/100)))),i=Math.max(0,Math.min(255,i-Math.round(255*-(s/100)))),a=Math.max(0,Math.min(255,a-Math.round(255*-(s/100)))),this.setTo(o,i,a)},color:{get:function(){return this._color}},color32:{get:function(){return this._color32}},rgba:{get:function(){return this._rgba}},redGL:{get:function(){return this.gl[0]},set:function(s){this.gl[0]=Math.min(Math.abs(s),1),this.r=Math.floor(this.gl[0]*255),this.update(!0)}},greenGL:{get:function(){return this.gl[1]},set:function(s){this.gl[1]=Math.min(Math.abs(s),1),this.g=Math.floor(this.gl[1]*255),this.update(!0)}},blueGL:{get:function(){return this.gl[2]},set:function(s){this.gl[2]=Math.min(Math.abs(s),1),this.b=Math.floor(this.gl[2]*255),this.update(!0)}},alphaGL:{get:function(){return this.gl[3]},set:function(s){this.gl[3]=Math.min(Math.abs(s),1),this.a=Math.floor(this.gl[3]*255),this.update()}},red:{get:function(){return this.r},set:function(s){s=Math.floor(Math.abs(s)),this.r=Math.min(s,255),this.gl[0]=s/255,this.update(!0)}},green:{get:function(){return this.g},set:function(s){s=Math.floor(Math.abs(s)),this.g=Math.min(s,255),this.gl[1]=s/255,this.update(!0)}},blue:{get:function(){return this.b},set:function(s){s=Math.floor(Math.abs(s)),this.b=Math.min(s,255),this.gl[2]=s/255,this.update(!0)}},alpha:{get:function(){return this.a},set:function(s){s=Math.floor(Math.abs(s)),this.a=Math.min(s,255),this.gl[3]=s/255,this.update()}},h:{get:function(){return this._h},set:function(s){this._h=s,r(s,this._s,this._v,this)}},s:{get:function(){return this._s},set:function(s){this._s=s,r(this._h,s,this._v,this)}},v:{get:function(){return this._v},set:function(s){this._v=s,r(this._h,this._s,s,this)}}});p.exports=e}),92728:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(37589),c=function(h){h===void 0&&(h=1024);var r=[],n=255,e,s=255,o=0,i=0;for(e=0;e<=n;e++)r.push({r:s,g:e,b:i,color:d(s,e,i)});for(o=255,e=n;e>=0;e--)r.push({r:e,g:o,b:i,color:d(e,o,i)});for(s=0,e=0;e<=n;e++,o--)r.push({r:s,g:o,b:e,color:d(s,o,e)});for(o=0,i=255,e=0;e<=n;e++,i--,s++)r.push({r:s,g:o,b:i,color:d(s,o,i)});if(h===1024)return r;var a=[],l=0,f=1024/h;for(e=0;e<h;e++)a.push(r[Math.floor(l)]),l+=f;return a};p.exports=c}),91588:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){var d={r:t>>16&255,g:t>>8&255,b:t&255,a:255};return t>16777215&&(d.a=t>>>24),d};p.exports=S}),62957:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){var d=t.toString(16);return d.length===1?"0"+d:d};p.exports=S}),37589:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){return t<<16|d<<8|c};p.exports=S}),1e3:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){return h<<24|t<<16|d<<8|c};p.exports=S}),62183:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987),c=t(89528),h=function(r,n,e){var s=e,o=e,i=e;if(n!==0){var a=e<.5?e*(1+n):e+n-e*n,l=2*e-a;s=c(l,a,r+1/3),o=c(l,a,r),i=c(l,a,r-1/3)}var f=new d;return f.setGLTo(s,o,i,1)};p.exports=h}),27939:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(7537),c=function(h,r){h===void 0&&(h=1),r===void 0&&(r=1);for(var n=[],e=0;e<=359;e++)n.push(d(e/359,h,r));return n};p.exports=c}),7537:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(37589);function c(r,n,e,s){var o=(r+n*6)%6,i=Math.min(o,4-o,1);return Math.round(255*(s-s*e*Math.max(0,i)))}var h=function(r,n,e,s){n===void 0&&(n=1),e===void 0&&(e=1);var o=c(5,r,n,e),i=c(3,r,n,e),a=c(1,r,n,e);return s?s.setTo?s.setTo(o,i,a,s.alpha,!0):(s.r=o,s.g=i,s.b=a,s.color=d(o,i,a),s):{r:o,g:i,b:a,color:d(o,i,a)}};p.exports=h}),70238:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987),c=function(h){var r=new d;h=h.replace(/^(?:#|0x)?([a-f\d])([a-f\d])([a-f\d])$/i,function(i,a,l,f){return a+a+l+l+f+f});var n=/^(?:#|0x)?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h);if(n){var e=parseInt(n[1],16),s=parseInt(n[2],16),o=parseInt(n[3],16);r.setTo(e,s,o)}return r};p.exports=c}),89528:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){return c<0&&(c+=1),c>1&&(c-=1),c<.16666666666666666?t+(d-t)*6*c:c<.5?d:c<.6666666666666666?t+(d-t)*(.6666666666666666-c)*6:t};p.exports=S}),30100:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987),c=t(90664),h=function(r){var n=c(r);return new d(n.r,n.g,n.b,n.a)};p.exports=h}),90664:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){return t>16777215?{a:t>>>24,r:t>>16&255,g:t>>8&255,b:t&255}:{a:255,r:t>>16&255,g:t>>8&255,b:t&255}};p.exports=S}),13699:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(28915),c=t(37589),h=function(e,s,o,i,a,l,f,u){f===void 0&&(f=100),u===void 0&&(u=0);var v=u/f,m=d(e,i,v),x=d(s,a,v),g=d(o,l,v);return{r:m,g:x,b:g,a:255,color:c(m,x,g)}},r=function(e,s,o,i){return o===void 0&&(o=100),i===void 0&&(i=0),h(e.r,e.g,e.b,s.r,s.g,s.b,o,i)},n=function(e,s,o,i,a,l){return a===void 0&&(a=100),l===void 0&&(l=0),h(e.r,e.g,e.b,s,o,i,a,l)};p.exports={RGBWithRGB:h,ColorWithRGB:n,ColorWithColor:r}}),68957:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987),c=function(h){return new d(h.r,h.g,h.b,h.a)};p.exports=c}),87388:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987),c=function(h){var r=new d,n=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?))?\s*\)$/.exec(h.toLowerCase());if(n){var e=parseInt(n[1],10),s=parseInt(n[2],10),o=parseInt(n[3],10),i=n[4]!==void 0?parseFloat(n[4]):1;r.setTo(e,s,o,i*255)}return r};p.exports=c}),87837:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){h===void 0&&(h={h:0,s:0,v:0}),t/=255,d/=255,c/=255;var r=Math.min(t,d,c),n=Math.max(t,d,c),e=n-r,s=0,o=n===0?0:e/n,i=n;return n!==r&&(n===t?s=(d-c)/e+(d<c?6:0):n===d?s=(c-t)/e+2:n===c&&(s=(t-d)/e+4),s/=6),h.hasOwnProperty("_h")?(h._h=s,h._s=o,h._v=i):(h.h=s,h.s=o,h.v=i),h};p.exports=S}),75723:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62957),c=function(h,r,n,e,s){return e===void 0&&(e=255),s===void 0&&(s="#"),s==="#"?"#"+((1<<24)+(h<<16)+(r<<8)+n).toString(16).slice(1,7):"0x"+d(e)+d(h)+d(r)+d(n)};p.exports=c}),85386:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(30976),c=t(40987),h=function(r,n){return r===void 0&&(r=0),n===void 0&&(n=255),new c(d(r,n),d(r,n),d(r,n))};p.exports=h}),80333:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(70238),c=t(30100),h=t(68957),r=t(87388),n=function(e){var s=typeof e;switch(s){case"string":return e.substr(0,3).toLowerCase()==="rgb"?r(e):d(e);case"number":return c(e);case"object":return h(e)}};p.exports=n}),3956:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40987);d.ColorSpectrum=t(92728),d.ColorToRGBA=t(91588),d.ComponentToHex=t(62957),d.GetColor=t(37589),d.GetColor32=t(1e3),d.HexStringToColor=t(70238),d.HSLToColor=t(62183),d.HSVColorWheel=t(27939),d.HSVToRGB=t(7537),d.HueToComponent=t(89528),d.IntegerToColor=t(30100),d.IntegerToRGB=t(90664),d.Interpolate=t(13699),d.ObjectToColor=t(68957),d.RandomRGB=t(85386),d.RGBStringToColor=t(87388),d.RGBToHSV=t(87837),d.RGBToString=t(75723),d.ValueToColor=t(80333),p.exports=d}),27460:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Align:t(71926),BaseShader:t(73894),Bounds:t(58724),Canvas:t(26253),Color:t(3956),ColorMatrix:t(89422),Masks:t(69781),RGB:t(51767)}}),6858:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(39429),h=new d({initialize:function(n,e,s,o,i,a){e||(e=n.sys.make.image({x:s,y:o,key:i,frame:a,add:!1})),this.bitmapMask=e,this.invertAlpha=!1,this.isStencil=!1},setBitmap:function(r){this.bitmapMask=r},preRenderWebGL:function(r,n,e){r.pipelines.BITMAPMASK_PIPELINE.beginMask(this,n,e)},postRenderWebGL:function(r,n,e){r.pipelines.BITMAPMASK_PIPELINE.endMask(this,n,e)},preRenderCanvas:function(){},postRenderCanvas:function(){},destroy:function(){this.bitmapMask=null}});c.register("bitmapMask",function(r,n,e,s,o){return new h(this.scene,r,n,e,s,o)}),p.exports=h}),80661:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n){this.geometryMask=n,this.invertAlpha=!1,this.isStencil=!0,this.level=0},setShape:function(h){return this.geometryMask=h,this},setInvertAlpha:function(h){return h===void 0&&(h=!0),this.invertAlpha=h,this},preRenderWebGL:function(h,r,n){var e=h.gl;h.flush(),h.maskStack.length===0&&(e.enable(e.STENCIL_TEST),e.clear(e.STENCIL_BUFFER_BIT),h.maskCount=0),h.currentCameraMask.mask!==this&&(h.currentMask.mask=this),h.maskStack.push({mask:this,camera:n}),this.applyStencil(h,n,!0),h.maskCount++},applyStencil:function(h,r,n){var e=h.gl,s=this.geometryMask,o=h.maskCount,i=255;e.colorMask(!1,!1,!1,!1),n?(e.stencilFunc(e.EQUAL,o,i),e.stencilOp(e.KEEP,e.KEEP,e.INCR),o++):(e.stencilFunc(e.EQUAL,o+1,i),e.stencilOp(e.KEEP,e.KEEP,e.DECR)),this.level=o,s.renderWebGL(h,s,r),h.flush(),e.colorMask(!0,!0,!0,!0),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),this.invertAlpha?e.stencilFunc(e.NOTEQUAL,o,i):e.stencilFunc(e.EQUAL,o,i)},postRenderWebGL:function(h){var r=h.gl;h.maskStack.pop(),h.maskCount--,h.flush();var n=h.currentMask;if(h.maskStack.length===0)n.mask=null,r.disable(r.STENCIL_TEST);else{var e=h.maskStack[h.maskStack.length-1];e.mask.applyStencil(h,e.camera,!1),h.currentCameraMask.mask!==e.mask?(n.mask=e.mask,n.camera=e.camera):n.mask=null}},preRenderCanvas:function(h,r,n){var e=this.geometryMask;h.currentContext.save(),e.renderCanvas(h,e,n,null,null,!0),h.currentContext.clip()},postRenderCanvas:function(h){h.currentContext.restore()},destroy:function(){this.geometryMask=null}});p.exports=c}),69781:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={BitmapMask:t(6858),GeometryMask:t(80661)}}),73894:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n,e,s){(!n||n==="")&&(n=["precision mediump float;","uniform vec2 resolution;","varying vec2 fragCoord;","void main () {","    vec2 uv = fragCoord / resolution.xy;","    gl_FragColor = vec4(uv.xyx, 1.0);","}"].join(`
`)),(!e||e==="")&&(e=["precision mediump float;","uniform mat4 uProjectionMatrix;","uniform mat4 uViewMatrix;","uniform vec2 uResolution;","attribute vec2 inPosition;","varying vec2 fragCoord;","varying vec2 outTexCoord;","void main () {","   gl_Position = uProjectionMatrix * uViewMatrix * vec4(inPosition, 1.0, 1.0);","   fragCoord = vec2(inPosition.x, uResolution.y - inPosition.y);","   outTexCoord = vec2(inPosition.x / uResolution.x, fragCoord.y / uResolution.y);","}"].join(`
`)),s===void 0&&(s=null),this.key=r,this.fragmentSrc=n,this.vertexSrc=e,this.uniforms=s}});p.exports=c}),40366:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d){var c;if(d)typeof d=="string"?c=document.getElementById(d):typeof d=="object"&&d.nodeType===1&&(c=d);else if(t.parentElement||d===null)return t;return c||(c=document.body),c.appendChild(t),t};p.exports=S}),83719:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(40366),c=function(h){var r=h.config;if(!(!r.parent||!r.domCreateContainer)){var n=document.createElement("div");n.style.cssText=["display: block;","width: "+h.scale.width+"px;","height: "+h.scale.height+"px;","padding: 0; margin: 0;","position: absolute;","overflow: hidden;","pointer-events: "+r.domPointerEvents+";","transform: scale(1);","transform-origin: left top;"].join(" "),h.domContainer=n,d(n,r.parent)}};p.exports=c}),57264:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25892),c=function(h){if(document.readyState==="complete"||document.readyState==="interactive"){h();return}var r=function(){document.removeEventListener("deviceready",r,!0),document.removeEventListener("DOMContentLoaded",r,!0),window.removeEventListener("load",r,!0),h()};document.body?d.cordova?document.addEventListener("deviceready",r,!1):(document.addEventListener("DOMContentLoaded",r,!0),window.addEventListener("load",r,!0)):window.setTimeout(r,20)};p.exports=c}),57811:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){if(!t)return window.innerHeight;var d=Math.abs(window.orientation),c={w:0,h:0},h=document.createElement("div");return h.setAttribute("style","position: fixed; height: 100vh; width: 0; top: 0"),document.documentElement.appendChild(h),c.w=d===90?h.offsetHeight:window.innerWidth,c.h=d===90?window.innerWidth:h.offsetHeight,document.documentElement.removeChild(h),h=null,Math.abs(window.orientation)!==90?c.h:c.w};p.exports=S}),45818:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(13560),c=function(h,r){var n=window.screen,e=n?n.orientation||n.mozOrientation||n.msOrientation:!1;if(e&&typeof e.type=="string")return e.type;if(typeof e=="string")return e;if(typeof window.orientation=="number")return window.orientation===0||window.orientation===180?d.ORIENTATION.PORTRAIT:d.ORIENTATION.LANDSCAPE;if(window.matchMedia){if(window.matchMedia("(orientation: portrait)").matches)return d.ORIENTATION.PORTRAIT;if(window.matchMedia("(orientation: landscape)").matches)return d.ORIENTATION.LANDSCAPE}else return r>h?d.ORIENTATION.PORTRAIT:d.ORIENTATION.LANDSCAPE};p.exports=c}),74403:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){var d;return t!==""&&(typeof t=="string"?d=document.getElementById(t):t&&t.nodeType===1&&(d=t)),d||(d=document.body),d};p.exports=S}),56836:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){var d="";try{if(window.DOMParser){var c=new DOMParser;d=c.parseFromString(t,"text/xml")}else d=new ActiveXObject("Microsoft.XMLDOM"),d.loadXML(t)}catch{d=null}return!d||!d.documentElement||d.getElementsByTagName("parsererror").length?null:d};p.exports=S}),35846:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){t.parentNode&&t.parentNode.removeChild(t)};p.exports=S}),43092:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(29747),h=new d({initialize:function(){this.isRunning=!1,this.callback=c,this.isSetTimeOut=!1,this.timeOutID=null,this.delay=0;var n=this;this.step=function e(s){n.callback(s),n.isRunning&&(n.timeOutID=window.requestAnimationFrame(e))},this.stepTimeout=function e(){n.isRunning&&(n.timeOutID=window.setTimeout(e,n.delay)),n.callback(window.performance.now())}},start:function(r,n,e){this.isRunning||(this.callback=r,this.isSetTimeOut=n,this.delay=e,this.isRunning=!0,this.timeOutID=n?window.setTimeout(this.stepTimeout,0):window.requestAnimationFrame(this.step))},stop:function(){this.isRunning=!1,this.isSetTimeOut?clearTimeout(this.timeOutID):window.cancelAnimationFrame(this.timeOutID)},destroy:function(){this.stop(),this.callback=c}});p.exports=h}),84902:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d={AddToDOM:t(40366),DOMContentLoaded:t(57264),GetInnerHeight:t(57811),GetScreenOrientation:t(45818),GetTarget:t(74403),ParseXML:t(56836),RemoveFromDOM:t(35846),RequestAnimationFrame:t(43092)};p.exports=d}),47565:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(50792),h=t(37277),r=new d({Extends:c,initialize:function(){c.call(this)},shutdown:function(){this.removeAllListeners()},destroy:function(){this.removeAllListeners()}});h.register("EventEmitter",r,"events"),p.exports=r}),93055:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={EventEmitter:t(47565)}}),20122:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s){s===void 0&&(s=1),c.call(this,h.BARREL,e),this.amount=s}});p.exports=r}),32251:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f){o===void 0&&(o=1),i===void 0&&(i=1),a===void 0&&(a=1),l===void 0&&(l=1),f===void 0&&(f=4),c.call(this,h.BLOOM,e),this.steps=f,this.offsetX=o,this.offsetY=i,this.blurStrength=a,this.strength=l,this.glcolor=[1,1,1],s!=null&&(this.color=s)},color:{get:function(){var n=this.glcolor;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}}});p.exports=r}),9047:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f){s===void 0&&(s=0),o===void 0&&(o=2),i===void 0&&(i=2),a===void 0&&(a=1),f===void 0&&(f=4),c.call(this,h.BLUR,e),this.quality=s,this.x=o,this.y=i,this.steps=f,this.strength=a,this.glcolor=[1,1,1],l!=null&&(this.color=l)},color:{get:function(){var n=this.glcolor;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}}});p.exports=r}),27885:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f,u){s===void 0&&(s=.5),o===void 0&&(o=1),i===void 0&&(i=.2),a===void 0&&(a=!1),l===void 0&&(l=1),f===void 0&&(f=1),u===void 0&&(u=1),c.call(this,h.BOKEH,e),this.radius=s,this.amount=o,this.contrast=i,this.isTiltShift=a,this.strength=u,this.blurX=l,this.blurY=f}});p.exports=r}),12578:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l){s===void 0&&(s=8),a===void 0&&(a=1),l===void 0&&(l=.005),c.call(this,h.CIRCLE,e),this.scale=a,this.feather=l,this.thickness=s,this.glcolor=[1,.2,.7],this.glcolor2=[1,0,0,.4],o!=null&&(this.color=o),i!=null&&(this.backgroundColor=i)},color:{get:function(){var n=this.glcolor;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}},backgroundColor:{get:function(){var n=this.glcolor2;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor2;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}},backgroundAlpha:{get:function(){return this.glcolor2[3]},set:function(n){this.glcolor2[3]=n}}});p.exports=r}),15802:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(89422),h=t(14811),r=new d({Extends:c,initialize:function(e){c.call(this),this.type=h.COLOR_MATRIX,this.gameObject=e,this.active=!0},destroy:function(){this.gameObject=null,this._matrix=null,this._data=null}});p.exports=r}),72898:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n){this.type=r,this.gameObject=n,this.active=!0},setActive:function(h){return this.active=h,this},destroy:function(){this.gameObject=null,this.active=!1}});p.exports=c}),44553:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i){s===void 0&&(s="__WHITE"),o===void 0&&(o=.005),i===void 0&&(i=.005),c.call(this,h.DISPLACEMENT,e),this.x=o,this.y=i,this.glTexture,this.setTexture(s)},setTexture:function(n){var e=this.gameObject.scene.sys.textures.getFrame(n);return e&&(this.glTexture=e.glTexture),this}});p.exports=r}),68531:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a){o===void 0&&(o=4),i===void 0&&(i=0),a===void 0&&(a=!1),c.call(this,h.GLOW,e),this.outerStrength=o,this.innerStrength=i,this.knockout=a,this.glcolor=[1,1,1,1],s!==void 0&&(this.color=s)},color:{get:function(){var n=this.glcolor;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}}});p.exports=r}),37102:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f,u,v){i===void 0&&(i=.2),a===void 0&&(a=0),l===void 0&&(l=0),f===void 0&&(f=0),u===void 0&&(u=1),v===void 0&&(v=0),c.call(this,h.GRADIENT,e),this.alpha=i,this.size=v,this.fromX=a,this.fromY=l,this.toX=f,this.toY=u,this.glcolor1=[255,0,0],this.glcolor2=[0,255,0],s!=null&&(this.color1=s),o!=null&&(this.color2=o)},color1:{get:function(){var n=this.glcolor1;return(n[0]<<16)+(n[1]<<8)+(n[2]|0)},set:function(n){var e=this.glcolor1;e[0]=n>>16&255,e[1]=n>>8&255,e[2]=n&255}},color2:{get:function(){var n=this.glcolor2;return(n[0]<<16)+(n[1]<<8)+(n[2]|0)},set:function(n){var e=this.glcolor2;e[0]=n>>16&255,e[1]=n>>8&255,e[2]=n&255}}});p.exports=r}),86886:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s){s===void 0&&(s=1),c.call(this,h.PIXELATE,e),this.amount=s}});p.exports=r}),92322:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f,u){s===void 0&&(s=0),o===void 0&&(o=0),i===void 0&&(i=.1),a===void 0&&(a=1),f===void 0&&(f=6),u===void 0&&(u=1),c.call(this,h.SHADOW,e),this.x=s,this.y=o,this.decay=i,this.power=a,this.glcolor=[0,0,0,1],this.samples=f,this.intensity=u,l!==void 0&&(this.color=l)},color:{get:function(){var n=this.glcolor;return(n[0]*255<<16)+(n[1]*255<<8)+(n[2]*255|0)},set:function(n){var e=this.glcolor;e[0]=(n>>16&255)/255,e[1]=(n>>8&255)/255,e[2]=(n&255)/255}}});p.exports=r}),39563:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a){s===void 0&&(s=.5),o===void 0&&(o=.5),i===void 0&&(i=3),a===void 0&&(a=!1),c.call(this,h.SHINE,e),this.speed=s,this.lineWidth=o,this.gradient=i,this.reveal=a}});p.exports=r}),56448:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a){s===void 0&&(s=.5),o===void 0&&(o=.5),i===void 0&&(i=.5),a===void 0&&(a=.5),c.call(this,h.VIGNETTE,e),this.x=s,this.y=o,this.radius=i,this.strength=a}});p.exports=r}),38433:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(72898),h=t(14811),r=new d({Extends:c,initialize:function(e,s,o,i,a){s===void 0&&(s=.1),o===void 0&&(o=0),i===void 0&&(i=0),a===void 0&&(a=!1),c.call(this,h.WIPE,e),this.progress=0,this.wipeWidth=s,this.direction=o,this.axis=i,this.reveal=a}});p.exports=r}),14811:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={GLOW:4,SHADOW:5,PIXELATE:6,VIGNETTE:7,SHINE:8,BLUR:9,GRADIENT:12,BLOOM:13,COLOR_MATRIX:14,CIRCLE:15,BARREL:16,DISPLACEMENT:17,WIPE:18,BOKEH:19};p.exports=S}),66064:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(79291),c=t(14811),h={Barrel:t(20122),Controller:t(72898),Bloom:t(32251),Blur:t(9047),Bokeh:t(27885),Circle:t(12578),ColorMatrix:t(15802),Displacement:t(44553),Glow:t(68531),Gradient:t(37102),Pixelate:t(86886),Shadow:t(92322),Shine:t(39563),Vignette:t(56448),Wipe:t(38433)};h=d(!1,h,c),p.exports=h}),25305:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(10312),c=t(23568),h=function(r,n,e){n.x=c(e,"x",0),n.y=c(e,"y",0),n.depth=c(e,"depth",0),n.flipX=c(e,"flipX",!1),n.flipY=c(e,"flipY",!1);var s=c(e,"scale",null);typeof s=="number"?n.setScale(s):s!==null&&(n.scaleX=c(s,"x",1),n.scaleY=c(s,"y",1));var o=c(e,"scrollFactor",null);typeof o=="number"?n.setScrollFactor(o):o!==null&&(n.scrollFactorX=c(o,"x",1),n.scrollFactorY=c(o,"y",1)),n.rotation=c(e,"rotation",0);var i=c(e,"angle",null);i!==null&&(n.angle=i),n.alpha=c(e,"alpha",1);var a=c(e,"origin",null);if(typeof a=="number")n.setOrigin(a);else if(a!==null){var l=c(a,"x",.5),f=c(a,"y",.5);n.setOrigin(l,f)}n.blendMode=c(e,"blendMode",d.NORMAL),n.visible=c(e,"visible",!0);var u=c(e,"add",!0);return u&&r.sys.displayList.add(n),n.preUpdate&&r.sys.updateList.add(n),n};p.exports=h}),13059:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(23568),c=function(h,r){var n=d(r,"anims",null);if(n===null)return h;if(typeof n=="string")h.anims.play(n);else if(typeof n=="object"){var e=h.anims,s=d(n,"key",void 0);if(s){var o=d(n,"startFrame",void 0),i=d(n,"delay",0),a=d(n,"repeat",0),l=d(n,"repeatDelay",0),f=d(n,"yoyo",!1),u=d(n,"play",!1),v=d(n,"delayedPlay",0),m={key:s,delay:i,repeat:a,repeatDelay:l,yoyo:f,startFrame:o};u?e.play(m):v>0?e.playAfterDelay(m,v):e.load(m)}}return h};p.exports=c}),8050:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(73162),h=t(37277),r=t(51708),n=t(44594),e=t(19186),s=new d({Extends:c,initialize:function(i){c.call(this,i),this.sortChildrenFlag=!1,this.scene=i,this.systems=i.sys,this.events=i.sys.events,this.addCallback=this.addChildCallback,this.removeCallback=this.removeChildCallback,this.events.once(n.BOOT,this.boot,this),this.events.on(n.START,this.start,this)},boot:function(){this.events.once(n.DESTROY,this.destroy,this)},addChildCallback:function(o){o.displayList&&o.displayList!==this&&o.removeFromDisplayList(),o.parentContainer&&o.parentContainer.remove(o),o.displayList||(this.queueDepthSort(),o.displayList=this,o.emit(r.ADDED_TO_SCENE,o,this.scene),this.events.emit(n.ADDED_TO_SCENE,o,this.scene))},removeChildCallback:function(o){this.queueDepthSort(),o.displayList=null,o.emit(r.REMOVED_FROM_SCENE,o,this.scene),this.events.emit(n.REMOVED_FROM_SCENE,o,this.scene)},start:function(){this.events.once(n.SHUTDOWN,this.shutdown,this)},queueDepthSort:function(){this.sortChildrenFlag=!0},depthSort:function(){this.sortChildrenFlag&&(e(this.list,this.sortByDepth),this.sortChildrenFlag=!1)},sortByDepth:function(o,i){return o._depth-i._depth},getChildren:function(){return this.list},shutdown:function(){for(var o=this.list,i=o.length;i--;)o[i]&&o[i].destroy(!0);o.length=0,this.events.off(n.SHUTDOWN,this.shutdown,this)},destroy:function(){this.shutdown(),this.events.off(n.START,this.start,this),this.scene=null,this.systems=null,this.events=null}});h.register("DisplayList",s,"displayList"),p.exports=s}),95643:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(53774),h=t(45893),r=t(50792),n=t(51708),e=t(44594),s=new d({Extends:r,initialize:function(i,a){r.call(this),this.scene=i,this.displayList=null,this.type=a,this.state=0,this.parentContainer=null,this.name="",this.active=!0,this.tabIndex=-1,this.data=null,this.renderFlags=15,this.cameraFilter=0,this.input=null,this.body=null,this.ignoreDestroy=!1,this.on(n.ADDED_TO_SCENE,this.addedToScene,this),this.on(n.REMOVED_FROM_SCENE,this.removedFromScene,this),i.sys.queueDepthSort()},setActive:function(o){return this.active=o,this},setName:function(o){return this.name=o,this},setState:function(o){return this.state=o,this},setDataEnabled:function(){return this.data||(this.data=new h(this)),this},setData:function(o,i){return this.data||(this.data=new h(this)),this.data.set(o,i),this},incData:function(o,i){return this.data||(this.data=new h(this)),this.data.inc(o,i),this},toggleData:function(o){return this.data||(this.data=new h(this)),this.data.toggle(o),this},getData:function(o){return this.data||(this.data=new h(this)),this.data.get(o)},setInteractive:function(o,i,a){return this.scene.sys.input.enable(this,o,i,a),this},disableInteractive:function(o){return o===void 0&&(o=!1),this.scene.sys.input.disable(this,o),this},removeInteractive:function(o){return o===void 0&&(o=!1),this.scene.sys.input.clear(this),o&&this.scene.sys.input.resetCursor(),this.input=void 0,this},addedToScene:function(){},removedFromScene:function(){},update:function(){},toJSON:function(){return c(this)},willRender:function(o){var i=this.displayList&&this.displayList.active?this.displayList.willRender(o):!0;return!(!i||s.RENDER_MASK!==this.renderFlags||this.cameraFilter!==0&&this.cameraFilter&o.id)},getIndexList:function(){for(var o=this,i=this.parentContainer,a=[];i&&(a.unshift(i.getIndex(o)),o=i,i.parentContainer);)i=i.parentContainer;return this.displayList?a.unshift(this.displayList.getIndex(o)):a.unshift(this.scene.sys.displayList.getIndex(o)),a},addToDisplayList:function(o){return o===void 0&&(o=this.scene.sys.displayList),this.displayList&&this.displayList!==o&&this.removeFromDisplayList(),o.exists(this)||(this.displayList=o,o.add(this,!0),o.queueDepthSort(),this.emit(n.ADDED_TO_SCENE,this,this.scene),o.events.emit(e.ADDED_TO_SCENE,this,this.scene)),this},addToUpdateList:function(){return this.scene&&this.preUpdate&&this.scene.sys.updateList.add(this),this},removeFromDisplayList:function(){var o=this.displayList||this.scene.sys.displayList;return o&&o.exists(this)&&(o.remove(this,!0),o.queueDepthSort(),this.displayList=null,this.emit(n.REMOVED_FROM_SCENE,this,this.scene),o.events.emit(e.REMOVED_FROM_SCENE,this,this.scene)),this},removeFromUpdateList:function(){return this.scene&&this.preUpdate&&this.scene.sys.updateList.remove(this),this},getDisplayList:function(){var o=null;return this.parentContainer?o=this.parentContainer.list:this.displayList&&(o=this.displayList.list),o},destroy:function(o){!this.scene||this.ignoreDestroy||(o===void 0&&(o=!1),this.preDestroy&&this.preDestroy.call(this),this.emit(n.DESTROY,this,o),this.removeAllListeners(),this.postPipelines&&this.resetPostPipeline(!0),this.removeFromDisplayList(),this.removeFromUpdateList(),this.input&&(this.scene.sys.input.clear(this),this.input=void 0),this.data&&(this.data.destroy(),this.data=void 0),this.body&&(this.body.destroy(),this.body=void 0),this.preFX&&(this.preFX.destroy(),this.preFX=void 0),this.postFX&&(this.postFX.destroy(),this.postFX=void 0),this.active=!1,this.visible=!1,this.scene=void 0,this.parentContainer=void 0)}});s.RENDER_MASK=15,p.exports=s}),44603:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(37277),h=t(44594),r=new d({initialize:function(e){this.scene=e,this.systems=e.sys,this.events=e.sys.events,this.displayList,this.updateList,this.events.once(h.BOOT,this.boot,this),this.events.on(h.START,this.start,this)},boot:function(){this.displayList=this.systems.displayList,this.updateList=this.systems.updateList,this.events.once(h.DESTROY,this.destroy,this)},start:function(){this.events.once(h.SHUTDOWN,this.shutdown,this)},shutdown:function(){this.events.off(h.SHUTDOWN,this.shutdown,this)},destroy:function(){this.shutdown(),this.events.off(h.START,this.start,this),this.scene=null,this.systems=null,this.events=null,this.displayList=null,this.updateList=null}});r.register=function(n,e){r.prototype.hasOwnProperty(n)||(r.prototype[n]=e)},r.remove=function(n){r.prototype.hasOwnProperty(n)&&delete r.prototype[n]},c.register("GameObjectCreator",r,"make"),p.exports=r}),39429:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(37277),h=t(44594),r=new d({initialize:function(e){this.scene=e,this.systems=e.sys,this.events=e.sys.events,this.displayList,this.updateList,this.events.once(h.BOOT,this.boot,this),this.events.on(h.START,this.start,this)},boot:function(){this.displayList=this.systems.displayList,this.updateList=this.systems.updateList,this.events.once(h.DESTROY,this.destroy,this)},start:function(){this.events.once(h.SHUTDOWN,this.shutdown,this)},existing:function(n){return(n.renderCanvas||n.renderWebGL)&&this.displayList.add(n),n.preUpdate&&this.updateList.add(n),n},shutdown:function(){this.events.off(h.SHUTDOWN,this.shutdown,this)},destroy:function(){this.shutdown(),this.events.off(h.START,this.start,this),this.scene=null,this.systems=null,this.events=null,this.displayList=null,this.updateList=null}});r.register=function(n,e){r.prototype.hasOwnProperty(n)||(r.prototype[n]=e)},r.remove=function(n){r.prototype.hasOwnProperty(n)&&delete r.prototype[n]},c.register("GameObjectFactory",r,"add"),p.exports=r}),91296:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(61340),c=new d,h=new d,r=new d,n={camera:c,sprite:h,calc:r},e=function(s,o,i){var a=c,l=h,f=r;return l.applyITRS(s.x,s.y,s.rotation,s.scaleX,s.scaleY),a.copyFrom(o.matrix),i?(a.multiplyWithOffset(i,-o.scrollX*s.scrollFactorX,-o.scrollY*s.scrollFactorY),l.e=s.x,l.f=s.y):(l.e-=o.scrollX*s.scrollFactorX,l.f-=o.scrollY*s.scrollFactorY),a.multiply(l,f),n};p.exports=e}),45027:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(25774),h=t(37277),r=t(44594),n=new d({Extends:c,initialize:function(s){c.call(this),this.checkQueue=!0,this.scene=s,this.systems=s.sys,s.sys.events.once(r.BOOT,this.boot,this),s.sys.events.on(r.START,this.start,this)},boot:function(){this.systems.events.once(r.DESTROY,this.destroy,this)},start:function(){var e=this.systems.events;e.on(r.PRE_UPDATE,this.update,this),e.on(r.UPDATE,this.sceneUpdate,this),e.once(r.SHUTDOWN,this.shutdown,this)},sceneUpdate:function(e,s){for(var o=this._active,i=o.length,a=0;a<i;a++){var l=o[a];l.active&&l.preUpdate.call(l,e,s)}},shutdown:function(){for(var e=this._active.length;e--;)this._active[e].destroy(!0);for(e=this._pending.length;e--;)this._pending[e].destroy(!0);for(e=this._destroy.length;e--;)this._destroy[e].destroy(!0);this._toProcess=0,this._pending=[],this._active=[],this._destroy=[],this.removeAllListeners();var s=this.systems.events;s.off(r.PRE_UPDATE,this.update,this),s.off(r.UPDATE,this.sceneUpdate,this),s.off(r.SHUTDOWN,this.shutdown,this)},destroy:function(){this.shutdown(),this.systems.events.off(r.START,this.start,this),this.scene=null,this.systems=null}});h.register("UpdateList",n,"updateList"),p.exports=n}),3217:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h,r,n,e,s,o,i,a,l,f,u,v){var m=c.x-d.displayOriginX+r,x=c.y-d.displayOriginY+n,g=m+c.w,y=x+c.h,T=e.a,C=e.b,E=e.c,A=e.d,P=e.e,M=e.f,R=m*T+x*E+P,F=m*C+x*A+M,w=m*T+y*E+P,I=m*C+y*A+M,U=g*T+y*E+P,N=g*C+y*A+M,D=g*T+x*E+P,B=g*C+x*A+M;s&&(R=Math.round(R),F=Math.round(F),w=Math.round(w),I=Math.round(I),U=Math.round(U),N=Math.round(N),D=Math.round(D),B=Math.round(B)),t.batchQuad(d,R,F,w,I,U,N,D,B,h.u0,h.v0,h.u1,h.v1,o,i,a,l,f,u,v)};p.exports=S}),53048:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){if(c===void 0&&(c=!1),h===void 0)return h={local:{x:0,y:0,width:0,height:0},global:{x:0,y:0,width:0,height:0},lines:{shortest:0,longest:0,lengths:null,height:0},wrappedText:"",words:[],characters:[],scaleX:0,scaleY:0},h;var r=t.text,n=r.length,e=t.maxWidth,s=t.wordWrapCharCode,o=Number.MAX_VALUE,i=Number.MAX_VALUE,a=0,l=0,f=t.fontData.chars,u=t.fontData.lineHeight,v=t.letterSpacing,m=t.lineSpacing,x=0,g=0,y=0,T=null,C=t._align,E=0,A=0,P=t.fontSize/t.fontData.size,M=P*t.scaleX,R=P*t.scaleY,F=null,w=0,I=[],U=Number.MAX_VALUE,N=0,D=0,B=0,L,G,O,z=[],X=[],V=null,b=function(gt,Et){for(var ct=0,xt=0;xt<gt.length;xt++){var yt=gt.charCodeAt(xt),Pt=Et.chars[yt];Pt&&(ct+=Pt.xAdvance)}return ct*M};if(e>0){O=r.split(`
`);var H=[];for(L=0;L<O.length;L++){var Q=O[L],j="",$="",_="",et="";for(G=0;G<Q.length;G++)if(y=Q.charCodeAt(G),j+=Q[G],y===s||G===Q.length-1){et=_+j;var q=b(et,t.fontData);q<=e?_=et:($=$.slice(0,-1),$+=($?`
`:"")+_,_=j),j=""}$=$.slice(0,-1),$+=($?`
`:"")+_,H.push($)}r=H.join(`
`),h.wrappedText=r,n=r.length}var nt=0;for(L=0;L<n;L++){if(y=r.charCodeAt(L),y===10){V!==null&&(z.push({word:V.word,i:V.i,x:V.x*M,y:V.y*R,w:V.w*M,h:V.h*R}),V=null),F=null,I[D]=B,B>N&&(N=B),B<U&&(U=B),D++,B=0,x=0,g=(u+m)*D;continue}if(T=f[y],!!T){if(E=x,A=g,F!==null){var rt=T.kerning[w];E+=rt!==void 0?rt:0}o>E&&(o=E),i>A&&(i=A);var at=E+T.xAdvance,tt=A+u;a<at&&(a=at),l<tt&&(l=tt);var it=T.xOffset+T.xAdvance+(rt!==void 0?rt:0);y===s?V!==null&&(z.push({word:V.word,i:V.i,x:V.x*M,y:V.y*R,w:V.w*M,h:V.h*R}),V=null):(V===null&&(V={word:"",i:nt,x,y:g,w:0,h:u}),V.word=V.word.concat(r[L]),V.w+=it),X.push({i:nt,idx:L,char:r[L],code:y,x:(T.xOffset+E)*P,y:(T.yOffset+g)*P,w:T.width*P,h:T.height*P,t:g*P,r:at*P,b:u*P,line:D,glyph:T}),x+=T.xAdvance+v+(rt!==void 0?rt:0),F=T,w=y,B=at*P,nt++}}if(V!==null&&z.push({word:V.word,i:V.i,x:V.x*M,y:V.y*R,w:V.w*M,h:V.h*R}),I[D]=B,B>N&&(N=B),B<U&&(U=B),C>0)for(var st=0;st<X.length;st++){var lt=X[st];if(C===1){var vt=(N-I[lt.line])/2;lt.x+=vt,lt.r+=vt}else if(C===2){var mt=N-I[lt.line];lt.x+=mt,lt.r+=mt}}var ft=h.local,dt=h.global;return O=h.lines,ft.x=o*P,ft.y=i*P,ft.width=a*P,ft.height=l*P,dt.x=t.x-t._displayOriginX+o*M,dt.y=t.y-t._displayOriginY+i*R,dt.width=a*M,dt.height=l*R,O.shortest=U,O.longest=N,O.lengths=I,d&&(ft.x=Math.ceil(ft.x),ft.y=Math.ceil(ft.y),ft.width=Math.ceil(ft.width),ft.height=Math.ceil(ft.height),dt.x=Math.ceil(dt.x),dt.y=Math.ceil(dt.y),dt.width=Math.ceil(dt.width),dt.height=Math.ceil(dt.height),O.shortest=Math.ceil(U),O.longest=Math.ceil(N)),c&&(t._displayOriginX=t.originX*ft.width,t._displayOriginY=t.originY*ft.height,dt.x=t.x-t._displayOriginX*t.scaleX,dt.y=t.y-t._displayOriginY*t.scaleY,d&&(dt.x=Math.ceil(dt.x),dt.y=Math.ceil(dt.y))),h.words=z,h.characters=X,h.lines.height=u,h.scale=P,h.scaleX=t.scaleX,h.scaleY=t.scaleY,h};p.exports=S}),61327:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(21859),c=function(h,r,n,e,s,o,i){var a=h.sys.textures.get(n),l=a.get(e),f=h.sys.cache.xml.get(s);if(l&&f){var u=d(f,l,o,i,a);return h.sys.cache.bitmapFont.add(r,{data:u,texture:n,frame:e,fromAtlas:!0}),!0}else return!1};p.exports=c}),6925:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(35154),c=function(h,r){var n=r.width,e=r.height,s=Math.floor(n/2),o=Math.floor(e/2),i=d(r,"chars","");if(i!==""){var a=d(r,"image",""),l=h.sys.textures.getFrame(a),f=l.cutX,u=l.cutY,v=l.source.width,m=l.source.height,x=d(r,"offset.x",0),g=d(r,"offset.y",0),y=d(r,"spacing.x",0),T=d(r,"spacing.y",0),C=d(r,"lineSpacing",0),E=d(r,"charsPerRow",null);E===null&&(E=v/n,E>i.length&&(E=i.length));for(var A=x,P=g,M={retroFont:!0,font:a,size:n,lineHeight:e+C,chars:{}},R=0,F=0;F<i.length;F++){var w=i.charCodeAt(F),I=(f+A)/v,U=(u+P)/m,N=(f+A+n)/v,D=(u+P+e)/m;M.chars[w]={x:A,y:P,width:n,height:e,centerX:s,centerY:o,xOffset:0,yOffset:0,xAdvance:n,data:{},kerning:{},u0:I,v0:U,u1:N,v1:D},R++,R===E?(R=0,A=x,P+=e+T):A+=n+y}var B={data:M,frame:null,texture:a};return B}};p.exports=c}),21859:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */function S(d,c){return parseInt(d.getAttribute(c),10)}var t=function(d,c,h,r,n){h===void 0&&(h=0),r===void 0&&(r=0);var e=c.cutX,s=c.cutY,o=c.source.width,i=c.source.height,a=c.sourceIndex,l={},f=d.getElementsByTagName("info")[0],u=d.getElementsByTagName("common")[0];l.font=f.getAttribute("face"),l.size=S(f,"size"),l.lineHeight=S(u,"lineHeight")+r,l.chars={};var v=d.getElementsByTagName("char"),m=c!==void 0&&c.trimmed;if(m)var x=c.height,g=c.width;for(var y=0;y<v.length;y++){var T=v[y],C=S(T,"id"),E=String.fromCharCode(C),A=S(T,"x"),P=S(T,"y"),M=S(T,"width"),R=S(T,"height");m&&(A<g&&(g=A),P<x&&(x=P)),m&&x!==0&&g!==0&&(A-=c.x,P-=c.y);var F=(e+A)/o,w=(s+P)/i,I=(e+A+M)/o,U=(s+P+R)/i;if(l.chars[C]={x:A,y:P,width:M,height:R,centerX:Math.floor(M/2),centerY:Math.floor(R/2),xOffset:S(T,"xoffset"),yOffset:S(T,"yoffset"),xAdvance:S(T,"xadvance")+h,data:{},kerning:{},u0:F,v0:w,u1:I,v1:U},n&&M!==0&&R!==0){var N=n.add(E,a,A,P,M,R);N&&N.setUVs(M,R,F,w,I,U)}}var D=d.getElementsByTagName("kerning");for(y=0;y<D.length;y++){var B=D[y],L=S(B,"first"),G=S(B,"second"),O=S(B,"amount");l.chars[G].kerning[L]=O}return l};p.exports=t}),196:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(87662),c=t(79291),h={Parse:t(6925)};h=c(!1,h,d),p.exports=h}),87662:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={TEXT_SET1:" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~",TEXT_SET2:` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ`,TEXT_SET3:"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ",TEXT_SET4:"ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789",TEXT_SET5:"ABCDEFGHIJKLMNOPQRSTUVWXYZ.,/() '!?-*:0123456789",TEXT_SET6:`ABCDEFGHIJKLMNOPQRSTUVWXYZ!?:;0123456789"(),-.' `,TEXT_SET7:`AGMSY+:4BHNTZ!;5CIOU.?06DJPV,(17EKQW")28FLRX-'39`,TEXT_SET8:"0123456789 .ABCDEFGHIJKLMNOPQRSTUVWXYZ",TEXT_SET9:`ABCDEFGHIJKLMNOPQRSTUVWXYZ()-0123456789.:,'"?!`,TEXT_SET10:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",TEXT_SET11:`ABCDEFGHIJKLMNOPQRSTUVWXYZ.,"-+!?()':;0123456789`};p.exports=S}),2638:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(22186),c=t(83419),h=t(12310),r=new c({Extends:d,Mixins:[h],initialize:function(e,s,o,i,a,l,f){d.call(this,e,s,o,i,a,l,f),this.type="DynamicBitmapText",this.scrollX=0,this.scrollY=0,this.cropWidth=0,this.cropHeight=0,this.displayCallback,this.callbackData={parent:this,color:0,tint:{topLeft:0,topRight:0,bottomLeft:0,bottomRight:0},index:0,charCode:0,x:0,y:0,scale:0,rotation:0,data:0}},setSize:function(n,e){return this.cropWidth=n,this.cropHeight=e,this},setDisplayCallback:function(n){return this.displayCallback=n,this},setScrollX:function(n){return this.scrollX=n,this},setScrollY:function(n){return this.scrollY=n,this}});p.exports=r}),86741:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(20926),c=function(h,r,n,e){var s=r._text,o=s.length,i=h.currentContext;if(!(o===0||!d(h,i,r,n,e))){n.addToRenderList(r);var a=r.fromAtlas?r.frame:r.texture.frames.__BASE,l=r.displayCallback,f=r.callbackData,u=r.fontData.chars,v=r.fontData.lineHeight,m=r._letterSpacing,x=0,g=0,y=0,T=null,C=0,E=0,A=0,P=0,M=0,R=0,F=null,w=0,I=r.frame.source.image,U=a.cutX,N=a.cutY,D=0,B=0,L=r._fontSize/r.fontData.size,G=r._align,O=0,z=0;r.getTextBounds(!1);var X=r._bounds.lines;G===1?z=(X.longest-X.lengths[0])/2:G===2&&(z=X.longest-X.lengths[0]),i.translate(-r.displayOriginX,-r.displayOriginY);var V=n.roundPixels;r.cropWidth>0&&r.cropHeight>0&&(i.beginPath(),i.rect(0,0,r.cropWidth,r.cropHeight),i.clip());for(var b=0;b<o;b++){if(B=L,D=0,y=s.charCodeAt(b),y===10){O++,G===1?z=(X.longest-X.lengths[O])/2:G===2&&(z=X.longest-X.lengths[O]),x=0,g+=v,F=null;continue}if(T=u[y],!!T){if(C=U+T.x,E=N+T.y,A=T.width,P=T.height,M=T.xOffset+x-r.scrollX,R=T.yOffset+g-r.scrollY,F!==null){var H=T.kerning[w];M+=H!==void 0?H:0}if(l){f.index=b,f.charCode=y,f.x=M,f.y=R,f.scale=B,f.rotation=D,f.data=T.data;var Q=l(f);M=Q.x,R=Q.y,B=Q.scale,D=Q.rotation}M*=B,R*=B,M+=z,x+=T.xAdvance+m+(H!==void 0?H:0),F=T,w=y,!(A===0||P===0||y===32)&&(V&&(M=Math.round(M),R=Math.round(R)),i.save(),i.translate(M,R),i.rotate(D),i.scale(B,B),i.drawImage(I,C,E,A,P,0,0,A,P),i.restore())}}i.restore()}};p.exports=c}),11164:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(2638),c=t(25305),h=t(44603),r=t(23568);h.register("dynamicBitmapText",function(n,e){n===void 0&&(n={});var s=r(n,"font",""),o=r(n,"text",""),i=r(n,"size",!1),a=new d(this.scene,0,0,s,o,i);return e!==void 0&&(n.add=e),c(this.scene,a,n),a})}),72566:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(2638),c=t(39429);c.register("dynamicBitmapText",function(h,r,n,e,s){return this.displayList.add(new d(this.scene,h,r,n,e,s))})}),12310:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(73482),h=t(86741),p.exports={renderWebGL:c,renderCanvas:h}}),73482:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(91296),c=t(61340),h=t(70554),r=new c,n=function(e,s,o,i){var a=s.text,l=a.length;if(l!==0){o.addToRenderList(s);var f=e.pipelines.set(s.pipeline,s),u=d(s,o,i);e.pipelines.preBatch(s);var v=u.sprite,m=u.calc,x=r,g=s.cropWidth>0||s.cropHeight>0;g&&(f.flush(),e.pushScissor(m.tx,m.ty,s.cropWidth*m.scaleX,s.cropHeight*m.scaleY));var y=s.frame,T=y.glTexture,C=s.tintFill,E=h.getTintAppendFloatAlpha(s.tintTopLeft,o.alpha*s._alphaTL),A=h.getTintAppendFloatAlpha(s.tintTopRight,o.alpha*s._alphaTR),P=h.getTintAppendFloatAlpha(s.tintBottomLeft,o.alpha*s._alphaBL),M=h.getTintAppendFloatAlpha(s.tintBottomRight,o.alpha*s._alphaBR),R=f.setGameObject(s),F=0,w=0,I=0,U=0,N=s.letterSpacing,D,B=0,L=0,G,O=s.scrollX,z=s.scrollY,X=s.fontData,V=X.chars,b=X.lineHeight,H=s.fontSize/X.size,Q=0,j=s._align,$=0,_=0,et=s.getTextBounds(!1);s.maxWidth>0&&(a=et.wrappedText,l=a.length);var q=s._bounds.lines;j===1?_=(q.longest-q.lengths[0])/2:j===2&&(_=q.longest-q.lengths[0]);for(var nt=o.roundPixels,rt=s.displayCallback,at=s.callbackData,tt=0;tt<l;tt++){if(I=a.charCodeAt(tt),I===10){$++,j===1?_=(q.longest-q.lengths[$])/2:j===2&&(_=q.longest-q.lengths[$]),F=0,w+=b,G=null;continue}if(D=V[I],!!D){B=D.width,L=D.height;var it=D.xOffset+F-O,st=D.yOffset+w-z;if(G!==null){var lt=D.kerning[U]||0;it+=lt,F+=lt}if(F+=D.xAdvance+N,G=D,U=I,!(B===0||L===0||I===32)){if(H=s.fontSize/s.fontData.size,Q=0,rt){at.color=0,at.tint.topLeft=E,at.tint.topRight=A,at.tint.bottomLeft=P,at.tint.bottomRight=M,at.index=tt,at.charCode=I,at.x=it,at.y=st,at.scale=H,at.rotation=Q,at.data=D.data;var vt=rt(at);it=vt.x,st=vt.y,H=vt.scale,Q=vt.rotation,vt.color?(E=vt.color,A=vt.color,P=vt.color,M=vt.color):(E=vt.tint.topLeft,A=vt.tint.topRight,P=vt.tint.bottomLeft,M=vt.tint.bottomRight),E=h.getTintAppendFloatAlpha(E,o.alpha*s._alphaTL),A=h.getTintAppendFloatAlpha(A,o.alpha*s._alphaTR),P=h.getTintAppendFloatAlpha(P,o.alpha*s._alphaBL),M=h.getTintAppendFloatAlpha(M,o.alpha*s._alphaBR)}it*=H,st*=H,it-=s.displayOriginX,st-=s.displayOriginY,it+=_,x.applyITRS(it,st,Q,H,H),m.multiply(x,v);var mt=D.u0,ft=D.v0,dt=D.u1,gt=D.v1,Et=B,ct=L,xt=v.e,yt=v.f,Pt=ct*v.c+v.e,Ft=ct*v.d+v.f,Lt=Et*v.a+ct*v.c+v.e,Ot=Et*v.b+ct*v.d+v.f,Dt=Et*v.a+v.e,wt=Et*v.b+v.f;nt&&(xt=Math.round(xt),yt=Math.round(yt),Pt=Math.round(Pt),Ft=Math.round(Ft),Lt=Math.round(Lt),Ot=Math.round(Ot),Dt=Math.round(Dt),wt=Math.round(wt)),f.shouldFlush(6)&&(f.flush(),R=f.setGameObject(s)),f.batchQuad(s,xt,yt,Pt,Ft,Lt,Ot,Dt,wt,mt,ft,dt,gt,E,A,P,M,C,T,R)}}}g&&(f.flush(),e.popScissor()),e.pipelines.postBatch(s)}};p.exports=n}),22186:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(45319),h=t(31401),r=t(95643),n=t(53048),e=t(61327),s=t(21859),o=t(87841),i=t(18658),a=new d({Extends:r,Mixins:[h.Alpha,h.BlendMode,h.Depth,h.GetBounds,h.Mask,h.Origin,h.Pipeline,h.PostPipeline,h.ScrollFactor,h.Texture,h.Tint,h.Transform,h.Visible,i],initialize:function(f,u,v,m,x,g,y){x===void 0&&(x=""),y===void 0&&(y=0),r.call(this,f,"BitmapText"),this.font=m;var T=this.scene.sys.cache.bitmapFont.get(m);if(!T)throw new Error("Invalid BitmapText key: "+m);this.fontData=T.data,this._text="",this._fontSize=g||this.fontData.size,this._letterSpacing=0,this._lineSpacing=0,this._align=y,this._bounds=n(),this._dirty=!0,this._maxWidth=0,this.wordWrapCharCode=32,this.charColors=[],this.dropShadowX=0,this.dropShadowY=0,this.dropShadowColor=0,this.dropShadowAlpha=.5,this.fromAtlas=T.fromAtlas,this.setTexture(T.texture,T.frame),this.setPosition(u,v),this.setOrigin(0,0),this.initPipeline(),this.initPostPipeline(),this.setText(x)},setLeftAlign:function(){return this._align=a.ALIGN_LEFT,this._dirty=!0,this},setCenterAlign:function(){return this._align=a.ALIGN_CENTER,this._dirty=!0,this},setRightAlign:function(){return this._align=a.ALIGN_RIGHT,this._dirty=!0,this},setFontSize:function(l){return this._fontSize=l,this._dirty=!0,this},setLetterSpacing:function(l){return l===void 0&&(l=0),this._letterSpacing=l,this._dirty=!0,this},setLineSpacing:function(l){return l===void 0&&(l=0),this.lineSpacing=l,this},setText:function(l){return!l&&l!==0&&(l=""),Array.isArray(l)&&(l=l.join(`
`)),l!==this.text&&(this._text=l.toString(),this._dirty=!0,this.updateDisplayOrigin()),this},setDropShadow:function(l,f,u,v){return l===void 0&&(l=0),f===void 0&&(f=0),u===void 0&&(u=0),v===void 0&&(v=.5),this.dropShadowX=l,this.dropShadowY=f,this.dropShadowColor=u,this.dropShadowAlpha=v,this},setCharacterTint:function(l,f,u,v,m,x,g){l===void 0&&(l=0),f===void 0&&(f=1),u===void 0&&(u=!1),v===void 0&&(v=-1),m===void 0&&(m=v,x=v,g=v);var y=this.text.length;f===-1&&(f=y),l<0&&(l=y+l),l=c(l,0,y-1);for(var T=c(l+f,l,y),C=this.charColors,E=l;E<T;E++){var A=C[E];if(v===-1)C[E]=null;else{var P=u?1:0;A?(A.tintEffect=P,A.tintTL=v,A.tintTR=m,A.tintBL=x,A.tintBR=g):C[E]={tintEffect:P,tintTL:v,tintTR:m,tintBL:x,tintBR:g}}}return this},setWordTint:function(l,f,u,v,m,x,g){f===void 0&&(f=1);for(var y=this.getTextBounds(),T=y.words,C=typeof l=="number",E=0,A=0;A<T.length;A++){var P=T[A];if((C&&A===l||!C&&P.word===l)&&(this.setCharacterTint(P.i,P.word.length,u,v,m,x,g),E++,E===f))return this}return this},getTextBounds:function(l){var f=this._bounds;return(this._dirty||l||this.scaleX!==f.scaleX||this.scaleY!==f.scaleY)&&(n(this,l,!0,f),this._dirty=!1),f},getCharacterAt:function(l,f,u){for(var v=this.getLocalPoint(l,f,null,u),m=this.getTextBounds(),x=m.characters,g=new o,y=0;y<x.length;y++){var T=x[y];if(g.setTo(T.x,T.t,T.r-T.x,T.b),g.contains(v.x,v.y))return T}return null},updateDisplayOrigin:function(){return this._dirty=!0,this.getTextBounds(!1),this},setFont:function(l,f,u){f===void 0&&(f=this._fontSize),u===void 0&&(u=this._align);var v=this.scene.sys.cache.bitmapFont.get(l);return v&&(this.font=l,this.fontData=v.data,this._fontSize=f,this._align=u,this.fromAtlas=v.fromAtlas===!0,this.setTexture(v.texture,v.frame),n(this,!1,!0,this._bounds)),this},setMaxWidth:function(l,f){return this._maxWidth=l,this._dirty=!0,f!==void 0&&(this.wordWrapCharCode=f),this},setDisplaySize:function(l,f){this.setScale(1,1),this.getTextBounds(!1);var u=l/this.width,v=f/this.height;return this.setScale(u,v),this},align:{set:function(l){this._align=l,this._dirty=!0},get:function(){return this._align}},text:{set:function(l){this.setText(l)},get:function(){return this._text}},fontSize:{set:function(l){this._fontSize=l,this._dirty=!0},get:function(){return this._fontSize}},letterSpacing:{set:function(l){this._letterSpacing=l,this._dirty=!0},get:function(){return this._letterSpacing}},lineSpacing:{set:function(l){this._lineSpacing=l,this._dirty=!0},get:function(){return this._lineSpacing}},maxWidth:{set:function(l){this._maxWidth=l,this._dirty=!0},get:function(){return this._maxWidth}},width:{get:function(){return this.getTextBounds(!1),this._bounds.global.width}},height:{get:function(){return this.getTextBounds(!1),this._bounds.global.height}},displayWidth:{set:function(l){this.setScaleX(1),this.getTextBounds(!1);var f=l/this.width;this.setScaleX(f)},get:function(){return this.width}},displayHeight:{set:function(l){this.setScaleY(1),this.getTextBounds(!1);var f=l/this.height;this.setScaleY(f)},get:function(){return this.height}},toJSON:function(){var l=h.ToJSON(this),f={font:this.font,text:this.text,fontSize:this.fontSize,letterSpacing:this.letterSpacing,lineSpacing:this.lineSpacing,align:this.align};return l.data=f,l},preDestroy:function(){this.charColors.length=0,this._bounds=null,this.fontData=null}});a.ALIGN_LEFT=0,a.ALIGN_CENTER=1,a.ALIGN_RIGHT=2,a.ParseFromAtlas=e,a.ParseXMLBitmapFont=s,p.exports=a}),37289:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(20926),c=function(h,r,n,e){var s=r._text,o=s.length,i=h.currentContext;if(!(o===0||!d(h,i,r,n,e))){n.addToRenderList(r);var a=r.fromAtlas?r.frame:r.texture.frames.__BASE,l=r.fontData.chars,f=r.fontData.lineHeight,u=r._letterSpacing,v=r._lineSpacing,m=0,x=0,g=0,y=null,T=0,C=0,E=0,A=0,P=0,M=0,R=null,F=0,w=a.source.image,I=a.cutX,U=a.cutY,N=r._fontSize/r.fontData.size,D=r._align,B=0,L=0,G=r.getTextBounds(!1);r.maxWidth>0&&(s=G.wrappedText,o=s.length);var O=r._bounds.lines;D===1?L=(O.longest-O.lengths[0])/2:D===2&&(L=O.longest-O.lengths[0]),i.translate(-r.displayOriginX,-r.displayOriginY);for(var z=n.roundPixels,X=0;X<o;X++){if(g=s.charCodeAt(X),g===10){B++,D===1?L=(O.longest-O.lengths[B])/2:D===2&&(L=O.longest-O.lengths[B]),m=0,x+=f+v,R=null;continue}if(y=l[g],!!y){if(T=I+y.x,C=U+y.y,E=y.width,A=y.height,P=y.xOffset+m,M=y.yOffset+x,R!==null){var V=y.kerning[F];P+=V!==void 0?V:0}P*=N,M*=N,P+=L,m+=y.xAdvance+u+(V!==void 0?V:0),R=y,F=g,!(E===0||A===0||g===32)&&(z&&(P=Math.round(P),M=Math.round(M)),i.save(),i.translate(P,M),i.scale(N,N),i.drawImage(w,T,C,E,A,0,0,E,A),i.restore())}}i.restore()}};p.exports=c}),57336:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(22186),c=t(25305),h=t(44603),r=t(23568),n=t(35154);h.register("bitmapText",function(e,s){e===void 0&&(e={});var o=n(e,"font",""),i=r(e,"text",""),a=r(e,"size",!1),l=n(e,"align",0),f=new d(this.scene,0,0,o,i,a,l);return s!==void 0&&(e.add=s),c(this.scene,f,e),f})}),34914:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(22186),c=t(39429);c.register("bitmapText",function(h,r,n,e,s,o){return this.displayList.add(new d(this.scene,h,r,n,e,s,o))})}),18658:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(33590),h=t(37289),p.exports={renderWebGL:c,renderCanvas:h}}),33590:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(3217),c=t(91296),h=t(70554),r=function(n,e,s,o){var i=e._text,a=i.length;if(a!==0){s.addToRenderList(e);var l=n.pipelines.set(e.pipeline,e),f=c(e,s,o).calc;n.pipelines.preBatch(e);var u=s.roundPixels,v=s.alpha,m=e.charColors,x=e.tintFill,g=h.getTintAppendFloatAlpha,y=g(e.tintTopLeft,v*e._alphaTL),T=g(e.tintTopRight,v*e._alphaTR),C=g(e.tintBottomLeft,v*e._alphaBL),E=g(e.tintBottomRight,v*e._alphaBR),A=e.frame.glTexture,P=l.setGameObject(e),M=e.getTextBounds(!1),R,F,w,I=M.characters,U=e.dropShadowX,N=e.dropShadowY,D=U!==0||N!==0;if(D){var B=e.dropShadowColor,L=e.dropShadowAlpha,G=g(B,v*L*e._alphaTL),O=g(B,v*L*e._alphaTR),z=g(B,v*L*e._alphaBL),X=g(B,v*L*e._alphaBR);for(R=0;R<I.length;R++)F=I[R],w=F.glyph,!(F.code===32||w.width===0||w.height===0)&&d(l,e,F,w,U,N,f,u,G,O,z,X,1,A,P)}for(R=0;R<I.length;R++)if(F=I[R],w=F.glyph,!(F.code===32||w.width===0||w.height===0))if(l.shouldFlush(6)&&(l.flush(),P=l.setGameObject(e)),m[F.i]){var V=m[F.i],b=V.tintEffect,H=g(V.tintTL,v*e._alphaTL),Q=g(V.tintTR,v*e._alphaTR),j=g(V.tintBL,v*e._alphaBL),$=g(V.tintBR,v*e._alphaBR);d(l,e,F,w,0,0,f,u,H,Q,j,$,b,A,P)}else d(l,e,F,w,0,0,f,u,y,T,C,E,x,A,P);n.pipelines.postBatch(e)}};p.exports=r}),6107:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(48011),c=t(46590),h=t(83419),r=t(31401),n=t(4327),e=t(95643),s=t(73162),o=new h({Extends:e,Mixins:[r.Alpha,r.BlendMode,r.Depth,r.Mask,r.Pipeline,r.PostPipeline,r.ScrollFactor,r.Size,r.Texture,r.Transform,r.Visible,d],initialize:function(a,l,f,u,v){e.call(this,a,"Blitter"),this.setTexture(u,v),this.setPosition(l,f),this.initPipeline(),this.initPostPipeline(),this.children=new s,this.renderList=[],this.dirty=!1},create:function(i,a,l,f,u){f===void 0&&(f=!0),u===void 0&&(u=this.children.length),l===void 0?l=this.frame:l instanceof n||(l=this.texture.get(l));var v=new c(this,i,a,l,f);return this.children.addAt(v,u,!1),this.dirty=!0,v},createFromCallback:function(i,a,l,f){for(var u=this.createMultiple(a,l,f),v=0;v<u.length;v++){var m=u[v];i.call(this,m,v)}return u},createMultiple:function(i,a,l){a===void 0&&(a=this.frame.name),l===void 0&&(l=!0),Array.isArray(a)||(a=[a]);var f=[],u=this;return a.forEach(function(v){for(var m=0;m<i;m++)f.push(u.create(0,0,v,l))}),f},childCanRender:function(i){return i.visible&&i.alpha>0},getRenderList:function(){return this.dirty&&(this.renderList=this.children.list.filter(this.childCanRender,this),this.dirty=!1),this.renderList},clear:function(){this.children.removeAll(),this.dirty=!0},preDestroy:function(){this.children.destroy(),this.renderList=[]}});p.exports=o}),72396:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){var r=d.getRenderList();if(r.length!==0){var n=t.currentContext,e=c.alpha*d.alpha;if(e!==0){c.addToRenderList(d),n.globalCompositeOperation=t.blendModes[d.blendMode],n.imageSmoothingEnabled=!d.frame.source.scaleMode;var s=d.x-c.scrollX*d.scrollFactorX,o=d.y-c.scrollY*d.scrollFactorY;n.save(),h&&h.copyToContext(n);for(var i=c.roundPixels,a=0;a<r.length;a++){var l=r[a],f=l.flipX||l.flipY,u=l.frame,v=u.canvasData,m=u.x,x=u.y,g=1,y=1,T=l.alpha*e;T!==0&&(n.globalAlpha=T,f?(l.flipX&&(g=-1,m-=v.width),l.flipY&&(y=-1,x-=v.height),v.width>0&&v.height>0&&(n.save(),n.translate(l.x+s,l.y+o),n.scale(g,y),n.drawImage(u.source.image,v.x,v.y,v.width,v.height,m,x,v.width,v.height),n.restore())):(i&&(m=Math.round(m),x=Math.round(x)),v.width>0&&v.height>0&&n.drawImage(u.source.image,v.x,v.y,v.width,v.height,m+l.x+s,x+l.y+o,v.width,v.height)))}n.restore()}}};p.exports=S}),9403:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(6107),c=t(25305),h=t(44603),r=t(23568);h.register("blitter",function(n,e){n===void 0&&(n={});var s=r(n,"key",null),o=r(n,"frame",null),i=new d(this.scene,0,0,s,o);return e!==void 0&&(n.add=e),c(this.scene,i,n),i})}),12709:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(6107),c=t(39429);c.register("blitter",function(h,r,n,e){return this.displayList.add(new d(this.scene,h,r,n,e))})}),48011:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(99485),h=t(72396),p.exports={renderWebGL:c,renderCanvas:h}}),99485:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(61340),c=t(70554),h=new d,r=function(n,e,s,o){var i=e.getRenderList(),a=s.alpha*e.alpha;if(!(i.length===0||a===0)){s.addToRenderList(e);var l=n.pipelines.set(this.pipeline,e),f=s.scrollX*e.scrollFactorX,u=s.scrollY*e.scrollFactorY,v=h.copyFrom(s.matrix);o&&(v.multiplyWithOffset(o,-f,-u),f=0,u=0);var m=e.x-f,x=e.y-u,g=-1,y=!1,T=s.roundPixels;n.pipelines.preBatch(e);for(var C=0;C<i.length;C++){var E=i[C],A=E.frame,P=E.alpha*a;if(P!==0){var M=A.width,R=A.height,F=m+E.x+A.x,w=x+E.y+A.y;E.flipX&&(M*=-1,F+=A.width),E.flipY&&(R*=-1,w+=A.height);var I=v.setQuad(F,w,F+M,w+R,T),U=c.getTintAppendFloatAlpha(E.tint,P);if(A.sourceIndex!==g){var N=l.setGameObject(e,A);g=A.sourceIndex}l.batchQuad(e,I[0],I[1],I[2],I[3],I[4],I[5],I[6],I[7],A.u0,A.v0,A.u1,A.v1,U,U,U,U,y,A.glTexture,N)&&(g=-1)}}n.pipelines.postBatch(e)}};p.exports=r}),46590:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(4327),h=new d({initialize:function(n,e,s,o,i){this.parent=n,this.x=e,this.y=s,this.frame=o,this.data={},this.tint=16777215,this._visible=i,this._alpha=1,this.flipX=!1,this.flipY=!1,this.hasTransformComponent=!0},setFrame:function(r){return r===void 0?this.frame=this.parent.frame:r instanceof c&&r.texture===this.parent.texture?this.frame=r:this.frame=this.parent.texture.get(r),this},resetFlip:function(){return this.flipX=!1,this.flipY=!1,this},reset:function(r,n,e){return this.x=r,this.y=n,this.flipX=!1,this.flipY=!1,this._alpha=1,this._visible=!0,this.parent.dirty=!0,e&&this.setFrame(e),this},setPosition:function(r,n){return this.x=r,this.y=n,this},setFlipX:function(r){return this.flipX=r,this},setFlipY:function(r){return this.flipY=r,this},setFlip:function(r,n){return this.flipX=r,this.flipY=n,this},setVisible:function(r){return this.visible=r,this},setAlpha:function(r){return this.alpha=r,this},setTint:function(r){return this.tint=r,this},destroy:function(){this.parent.dirty=!0,this.parent.children.remove(this),this.parent=void 0,this.frame=void 0,this.data=void 0},visible:{get:function(){return this._visible},set:function(r){this.parent.dirty|=this._visible!==r,this._visible=r}},alpha:{get:function(){return this._alpha},set:function(r){this.parent.dirty|=this._alpha>0!=r>0,this._alpha=r}}});p.exports=h}),16005:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=2,h={_alpha:1,_alphaTL:1,_alphaTR:1,_alphaBL:1,_alphaBR:1,clearAlpha:function(){return this.setAlpha(1)},setAlpha:function(r,n,e,s){return r===void 0&&(r=1),n===void 0?this.alpha=r:(this._alphaTL=d(r,0,1),this._alphaTR=d(n,0,1),this._alphaBL=d(e,0,1),this._alphaBR=d(s,0,1)),this},alpha:{get:function(){return this._alpha},set:function(r){var n=d(r,0,1);this._alpha=n,this._alphaTL=n,this._alphaTR=n,this._alphaBL=n,this._alphaBR=n,n===0?this.renderFlags&=~c:this.renderFlags|=c}},alphaTopLeft:{get:function(){return this._alphaTL},set:function(r){var n=d(r,0,1);this._alphaTL=n,n!==0&&(this.renderFlags|=c)}},alphaTopRight:{get:function(){return this._alphaTR},set:function(r){var n=d(r,0,1);this._alphaTR=n,n!==0&&(this.renderFlags|=c)}},alphaBottomLeft:{get:function(){return this._alphaBL},set:function(r){var n=d(r,0,1);this._alphaBL=n,n!==0&&(this.renderFlags|=c)}},alphaBottomRight:{get:function(){return this._alphaBR},set:function(r){var n=d(r,0,1);this._alphaBR=n,n!==0&&(this.renderFlags|=c)}}};p.exports=h}),88509:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(45319),c=2,h={_alpha:1,clearAlpha:function(){return this.setAlpha(1)},setAlpha:function(r){return r===void 0&&(r=1),this.alpha=r,this},alpha:{get:function(){return this._alpha},set:function(r){var n=d(r,0,1);this._alpha=n,n===0?this.renderFlags&=~c:this.renderFlags|=c}}};p.exports=h}),90065:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(10312),c={_blendMode:d.NORMAL,blendMode:{get:function(){return this._blendMode},set:function(h){typeof h=="string"&&(h=d[h]),h|=0,h>=-1&&(this._blendMode=h)}},setBlendMode:function(h){return this.blendMode=h,this}};p.exports=c}),94215:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={width:0,height:0,displayWidth:{get:function(){return this.scaleX*this.width},set:function(t){this.scaleX=t/this.width}},displayHeight:{get:function(){return this.scaleY*this.height},set:function(t){this.scaleY=t/this.height}},setSize:function(t,d){return this.width=t,this.height=d,this},setDisplaySize:function(t,d){return this.displayWidth=t,this.displayHeight=d,this}};p.exports=S}),61683:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={texture:null,frame:null,isCropped:!1,setCrop:function(t,d,c,h){if(t===void 0)this.isCropped=!1;else if(this.frame){if(typeof t=="number")this.frame.setCropUVs(this._crop,t,d,c,h,this.flipX,this.flipY);else{var r=t;this.frame.setCropUVs(this._crop,r.x,r.y,r.width,r.height,this.flipX,this.flipY)}this.isCropped=!0}return this},resetCropObject:function(){return{u0:0,v0:0,u1:0,v1:0,width:0,height:0,x:0,y:0,flipX:!1,flipY:!1,cx:0,cy:0,cw:0,ch:0}}};p.exports=S}),89272:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(37105),c={_depth:0,depth:{get:function(){return this._depth},set:function(h){this.displayList&&this.displayList.queueDepthSort(),this._depth=h}},setDepth:function(h){return h===void 0&&(h=0),this.depth=h,this},setToTop:function(){var h=this.getDisplayList();return h&&d.BringToTop(h,this),this},setToBack:function(){var h=this.getDisplayList();return h&&d.SendToBack(h,this),this},setAbove:function(h){var r=this.getDisplayList();return r&&h&&d.MoveAbove(r,this,h),this},setBelow:function(h){var r=this.getDisplayList();return r&&h&&d.MoveBelow(r,this,h),this}};p.exports=c}),47059:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(66064),h=t(19133),r=new d({initialize:function(e,s){this.gameObject=e,this.isPost=s,this.enabled=!1,this.list=[],this.padding=0},setPadding:function(n){return n===void 0&&(n=0),this.padding=n,this.gameObject},onFXCopy:function(){},onFX:function(){},enable:function(n){if(!this.isPost){var e=this.gameObject.scene.sys.renderer;e&&e.pipelines?(this.gameObject.pipeline=e.pipelines.FX_PIPELINE,n!==void 0&&(this.padding=n),this.enabled=!0):this.enabled=!1}},clear:function(){if(this.isPost)this.gameObject.resetPostPipeline(!0);else{for(var n=this.list,e=0;e<n.length;e++)n[e].destroy();this.list=[]}return this.enabled=!1,this.gameObject},remove:function(n){var e;if(this.isPost){var s=this.gameObject.getPostPipeline(String(n.type));for(Array.isArray(s)||(s=[s]),e=0;e<s.length;e++){var o=s[e];if(o.controller===n){this.gameObject.removePostPipeline(o),n.destroy();break}}}else{var i=this.list;for(e=0;e<i.length;e++)i[e]===n&&(h(i,e),n.destroy())}return this.gameObject},disable:function(n){return n===void 0&&(n=!1),this.isPost||this.gameObject.resetPipeline(),this.enabled=!1,n&&this.clear(),this.gameObject},add:function(n,e){if(this.isPost){var s=String(n.type);this.gameObject.setPostPipeline(s,e);var o=this.gameObject.getPostPipeline(s);if(o)return Array.isArray(o)&&(o=o.pop()),o&&(o.controller=n),n}else return this.enabled||this.enable(),this.list.push(n),n},addGlow:function(n,e,s,o,i,a){return this.add(new c.Glow(this.gameObject,n,e,s,o),{quality:i,distance:a})},addShadow:function(n,e,s,o,i,a,l){return this.add(new c.Shadow(this.gameObject,n,e,s,o,i,a,l))},addPixelate:function(n){return this.add(new c.Pixelate(this.gameObject,n))},addVignette:function(n,e,s,o){return this.add(new c.Vignette(this.gameObject,n,e,s,o))},addShine:function(n,e,s,o){return this.add(new c.Shine(this.gameObject,n,e,s,o))},addBlur:function(n,e,s,o,i,a){return this.add(new c.Blur(this.gameObject,n,e,s,o,i,a))},addGradient:function(n,e,s,o,i,a,l,f){return this.add(new c.Gradient(this.gameObject,n,e,s,o,i,a,l,f))},addBloom:function(n,e,s,o,i,a){return this.add(new c.Bloom(this.gameObject,n,e,s,o,i,a))},addColorMatrix:function(){return this.add(new c.ColorMatrix(this.gameObject))},addCircle:function(n,e,s,o,i){return this.add(new c.Circle(this.gameObject,n,e,s,o,i))},addBarrel:function(n){return this.add(new c.Barrel(this.gameObject,n))},addDisplacement:function(n,e,s){return this.add(new c.Displacement(this.gameObject,n,e,s))},addWipe:function(n,e,s){return this.add(new c.Wipe(this.gameObject,n,e,s))},addReveal:function(n,e,s){return this.add(new c.Wipe(this.gameObject,n,e,s,!0))},addBokeh:function(n,e,s){return this.add(new c.Bokeh(this.gameObject,n,e,s))},addTiltShift:function(n,e,s,o,i,a){return this.add(new c.Bokeh(this.gameObject,n,e,s,!0,o,i,a))},destroy:function(){this.clear(),this.gameObject=null}});p.exports=r}),54434:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={flipX:!1,flipY:!1,toggleFlipX:function(){return this.flipX=!this.flipX,this},toggleFlipY:function(){return this.flipY=!this.flipY,this},setFlipX:function(t){return this.flipX=t,this},setFlipY:function(t){return this.flipY=t,this},setFlip:function(t,d){return this.flipX=t,this.flipY=d,this},resetFlip:function(){return this.flipX=!1,this.flipY=!1,this}};p.exports=S}),8004:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(87841),c=t(11520),h=t(26099),r={prepareBoundsOutput:function(n,e){if(e===void 0&&(e=!1),this.rotation!==0&&c(n,this.x,this.y,this.rotation),e&&this.parentContainer){var s=this.parentContainer.getBoundsTransformMatrix();s.transformPoint(n.x,n.y,n)}return n},getCenter:function(n,e){return n===void 0&&(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth/2,n.y=this.y-this.displayHeight*this.originY+this.displayHeight/2,this.prepareBoundsOutput(n,e)},getTopLeft:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX,n.y=this.y-this.displayHeight*this.originY,this.prepareBoundsOutput(n,e)},getTopCenter:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth/2,n.y=this.y-this.displayHeight*this.originY,this.prepareBoundsOutput(n,e)},getTopRight:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth,n.y=this.y-this.displayHeight*this.originY,this.prepareBoundsOutput(n,e)},getLeftCenter:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX,n.y=this.y-this.displayHeight*this.originY+this.displayHeight/2,this.prepareBoundsOutput(n,e)},getRightCenter:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth,n.y=this.y-this.displayHeight*this.originY+this.displayHeight/2,this.prepareBoundsOutput(n,e)},getBottomLeft:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX,n.y=this.y-this.displayHeight*this.originY+this.displayHeight,this.prepareBoundsOutput(n,e)},getBottomCenter:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth/2,n.y=this.y-this.displayHeight*this.originY+this.displayHeight,this.prepareBoundsOutput(n,e)},getBottomRight:function(n,e){return n||(n=new h),n.x=this.x-this.displayWidth*this.originX+this.displayWidth,n.y=this.y-this.displayHeight*this.originY+this.displayHeight,this.prepareBoundsOutput(n,e)},getBounds:function(n){n===void 0&&(n=new d);var e,s,o,i,a,l,f,u;if(this.parentContainer){var v=this.parentContainer.getBoundsTransformMatrix();this.getTopLeft(n),v.transformPoint(n.x,n.y,n),e=n.x,s=n.y,this.getTopRight(n),v.transformPoint(n.x,n.y,n),o=n.x,i=n.y,this.getBottomLeft(n),v.transformPoint(n.x,n.y,n),a=n.x,l=n.y,this.getBottomRight(n),v.transformPoint(n.x,n.y,n),f=n.x,u=n.y}else this.getTopLeft(n),e=n.x,s=n.y,this.getTopRight(n),o=n.x,i=n.y,this.getBottomLeft(n),a=n.x,l=n.y,this.getBottomRight(n),f=n.x,u=n.y;return n.x=Math.min(e,o,a,f),n.y=Math.min(s,i,l,u),n.width=Math.max(e,o,a,f)-n.x,n.height=Math.max(s,i,l,u)-n.y,n}};p.exports=r}),8573:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(6858),c=t(80661),h={mask:null,setMask:function(r){return this.mask=r,this},clearMask:function(r){return r===void 0&&(r=!1),r&&this.mask&&this.mask.destroy(),this.mask=null,this},createBitmapMask:function(r,n,e,s,o){return r===void 0&&(this.texture||this.shader||this.geom)&&(r=this),new d(this.scene,r,n,e,s,o)},createGeometryMask:function(r){return r===void 0&&(this.type==="Graphics"||this.geom)&&(r=this),new c(this.scene,r)}};p.exports=h}),27387:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={_originComponent:!0,originX:.5,originY:.5,_displayOriginX:0,_displayOriginY:0,displayOriginX:{get:function(){return this._displayOriginX},set:function(t){this._displayOriginX=t,this.originX=t/this.width}},displayOriginY:{get:function(){return this._displayOriginY},set:function(t){this._displayOriginY=t,this.originY=t/this.height}},setOrigin:function(t,d){return t===void 0&&(t=.5),d===void 0&&(d=t),this.originX=t,this.originY=d,this.updateDisplayOrigin()},setOriginFromFrame:function(){return!this.frame||!this.frame.customPivot?this.setOrigin():(this.originX=this.frame.pivotX,this.originY=this.frame.pivotY,this.updateDisplayOrigin())},setDisplayOrigin:function(t,d){return t===void 0&&(t=0),d===void 0&&(d=t),this.displayOriginX=t,this.displayOriginY=d,this},updateDisplayOrigin:function(){return this._displayOriginX=this.originX*this.width,this._displayOriginY=this.originY*this.height,this}};p.exports=S}),37640:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(39506),c=t(57355),h=t(35154),r=t(86353),n=t(26099),e={path:null,rotateToPath:!1,pathRotationOffset:0,pathOffset:null,pathVector:null,pathDelta:null,pathTween:null,pathConfig:null,_prevDirection:r.PLAYING_FORWARD,setPath:function(s,o){o===void 0&&(o=this.pathConfig);var i=this.pathTween;return i&&i.isPlaying()&&i.stop(),this.path=s,o&&this.startFollow(o),this},setRotateToPath:function(s,o){return o===void 0&&(o=0),this.rotateToPath=s,this.pathRotationOffset=o,this},isFollowing:function(){var s=this.pathTween;return s&&s.isPlaying()},startFollow:function(s,o){s===void 0&&(s={}),o===void 0&&(o=0);var i=this.pathTween;i&&i.isPlaying()&&i.stop(),typeof s=="number"&&(s={duration:s}),s.from=h(s,"from",0),s.to=h(s,"to",1);var a=c(s,"positionOnPath",!1);this.rotateToPath=c(s,"rotateToPath",!1),this.pathRotationOffset=h(s,"rotationOffset",0);var l=h(s,"startAt",o);if(l&&(s.onStart=function(u){var v=u.data[0];v.progress=l,v.elapsed=v.duration*l;var m=v.ease(v.progress);v.current=v.start+(v.end-v.start)*m,v.setTargetValue()}),this.pathOffset||(this.pathOffset=new n(this.x,this.y)),this.pathVector||(this.pathVector=new n),this.pathDelta||(this.pathDelta=new n),this.pathDelta.reset(),s.persist=!0,this.pathTween=this.scene.sys.tweens.addCounter(s),this.path.getStartPoint(this.pathOffset),a&&(this.x=this.pathOffset.x,this.y=this.pathOffset.y),this.pathOffset.x=this.x-this.pathOffset.x,this.pathOffset.y=this.y-this.pathOffset.y,this._prevDirection=r.PLAYING_FORWARD,this.rotateToPath){var f=this.path.getPoint(.1);this.rotation=Math.atan2(f.y-this.y,f.x-this.x)+d(this.pathRotationOffset)}return this.pathConfig=s,this},pauseFollow:function(){var s=this.pathTween;return s&&s.isPlaying()&&s.pause(),this},resumeFollow:function(){var s=this.pathTween;return s&&s.isPaused()&&s.resume(),this},stopFollow:function(){var s=this.pathTween;return s&&s.isPlaying()&&s.stop(),this},pathUpdate:function(){var s=this.pathTween;if(s&&s.data){var o=s.data[0],i=this.pathDelta,a=this.pathVector;if(i.copy(a).negate(),o.state===r.COMPLETE){this.path.getPoint(o.end,a),i.add(a),a.add(this.pathOffset),this.setPosition(a.x,a.y);return}else if(o.state!==r.PLAYING_FORWARD&&o.state!==r.PLAYING_BACKWARD)return;this.path.getPoint(s.getValue(),a),i.add(a),a.add(this.pathOffset);var l=this.x,f=this.y;this.setPosition(a.x,a.y);var u=this.x-l,v=this.y-f;if(u===0&&v===0)return;if(o.state!==this._prevDirection){this._prevDirection=o.state;return}this.rotateToPath&&(this.rotation=Math.atan2(v,u)+d(this.pathRotationOffset))}}};p.exports=e}),72699:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62644),c={defaultPipeline:null,pipeline:null,pipelineData:null,initPipeline:function(h){this.pipelineData={};var r=this.scene.sys.renderer;if(!r)return!1;var n=r.pipelines;if(n){h===void 0&&(h=n.default);var e=n.get(h);if(e)return this.defaultPipeline=e,this.pipeline=e,!0}return!1},setPipeline:function(h,r,n){var e=this.scene.sys.renderer;if(!e)return this;var s=e.pipelines;if(s){var o=s.get(h);o&&(this.pipeline=o),r&&(this.pipelineData=n?d(r):r)}return this},setPipelineData:function(h,r){var n=this.pipelineData;return r===void 0?delete n[h]:n[h]=r,this},resetPipeline:function(h){return h===void 0&&(h=!1),this.pipeline=this.defaultPipeline,h&&(this.pipelineData={}),this.pipeline!==null},getPipelineName:function(){return this.pipeline===null?null:this.pipeline.name}};p.exports=c}),17581:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(62644),c=t(47059),h=t(19133),r={hasPostPipeline:!1,postPipelines:null,postPipelineData:null,preFX:null,postFX:null,initPostPipeline:function(n){this.postPipelines=[],this.postPipelineData={},this.postFX=new c(this,!0),n&&(this.preFX=new c(this,!1))},setPostPipeline:function(n,e,s){var o=this.scene.sys.renderer;if(!o)return this;var i=o.pipelines;if(i){Array.isArray(n)||(n=[n]);for(var a=0;a<n.length;a++){var l=i.getPostPipeline(n[a],this,e);l&&this.postPipelines.push(l)}e&&(this.postPipelineData=s?d(e):e)}return this.hasPostPipeline=this.postPipelines.length>0,this},setPostPipelineData:function(n,e){var s=this.postPipelineData;return e===void 0?delete s[n]:s[n]=e,this},getPostPipeline:function(n){for(var e=typeof n=="string",s=this.postPipelines,o=[],i=0;i<s.length;i++){var a=s[i];(e&&a.name===n||!e&&a instanceof n)&&o.push(a)}return o.length===1?o[0]:o},resetPostPipeline:function(n){n===void 0&&(n=!1);for(var e=this.postPipelines,s=0;s<e.length;s++)e[s].destroy();this.postPipelines=[],this.hasPostPipeline=!1,n&&(this.postPipelineData={})},removePostPipeline:function(n){for(var e=typeof n=="string",s=this.postPipelines,o=s.length-1;o>=0;o--){var i=s[o];(e&&i.name===n||!e&&i===n)&&(i.destroy(),h(s,o))}return this.hasPostPipeline=this.postPipelines.length>0,this},clearFX:function(){return this.preFX&&this.preFX.clear(),this.postFX&&this.postFX.clear(),this}};p.exports=r}),80227:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={scrollFactorX:1,scrollFactorY:1,setScrollFactor:function(t,d){return d===void 0&&(d=t),this.scrollFactorX=t,this.scrollFactorY=d,this}};p.exports=S}),16736:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={_sizeComponent:!0,width:0,height:0,displayWidth:{get:function(){return Math.abs(this.scaleX*this.frame.realWidth)},set:function(t){this.scaleX=t/this.frame.realWidth}},displayHeight:{get:function(){return Math.abs(this.scaleY*this.frame.realHeight)},set:function(t){this.scaleY=t/this.frame.realHeight}},setSizeToFrame:function(t){t||(t=this.frame),this.width=t.realWidth,this.height=t.realHeight;var d=this.input;return d&&!d.customHitArea&&(d.hitArea.width=this.width,d.hitArea.height=this.height),this},setSize:function(t,d){return this.width=t,this.height=d,this},setDisplaySize:function(t,d){return this.displayWidth=t,this.displayHeight=d,this}};p.exports=S}),37726:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(4327),c=8,h={texture:null,frame:null,isCropped:!1,setTexture:function(r,n,e,s){return this.texture=this.scene.sys.textures.get(r),this.setFrame(n,e,s)},setFrame:function(r,n,e){return n===void 0&&(n=!0),e===void 0&&(e=!0),r instanceof d?(this.texture=this.scene.sys.textures.get(r.texture.key),this.frame=r):this.frame=this.texture.get(r),!this.frame.cutWidth||!this.frame.cutHeight?this.renderFlags&=~c:this.renderFlags|=c,this._sizeComponent&&n&&this.setSizeToFrame(),this._originComponent&&e&&(this.frame.customPivot?this.setOrigin(this.frame.pivotX,this.frame.pivotY):this.updateDisplayOrigin()),this}};p.exports=h}),79812:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(4327),c=8,h={texture:null,frame:null,isCropped:!1,setCrop:function(r,n,e,s){if(r===void 0)this.isCropped=!1;else if(this.frame){if(typeof r=="number")this.frame.setCropUVs(this._crop,r,n,e,s,this.flipX,this.flipY);else{var o=r;this.frame.setCropUVs(this._crop,o.x,o.y,o.width,o.height,this.flipX,this.flipY)}this.isCropped=!0}return this},setTexture:function(r,n){return this.texture=this.scene.sys.textures.get(r),this.setFrame(n)},setFrame:function(r,n,e){return n===void 0&&(n=!0),e===void 0&&(e=!0),r instanceof d?(this.texture=this.scene.sys.textures.get(r.texture.key),this.frame=r):this.frame=this.texture.get(r),!this.frame.cutWidth||!this.frame.cutHeight?this.renderFlags&=~c:this.renderFlags|=c,this._sizeComponent&&n&&this.setSizeToFrame(),this._originComponent&&e&&(this.frame.customPivot?this.setOrigin(this.frame.pivotX,this.frame.pivotY):this.updateDisplayOrigin()),this.isCropped&&this.frame.updateCropUVs(this._crop,this.flipX,this.flipY),this},resetCropObject:function(){return{u0:0,v0:0,u1:0,v1:0,width:0,height:0,x:0,y:0,flipX:!1,flipY:!1,cx:0,cy:0,cw:0,ch:0}}};p.exports=h}),27472:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S={tintTopLeft:16777215,tintTopRight:16777215,tintBottomLeft:16777215,tintBottomRight:16777215,tintFill:!1,clearTint:function(){return this.setTint(16777215),this},setTint:function(t,d,c,h){return t===void 0&&(t=16777215),d===void 0&&(d=t,c=t,h=t),this.tintTopLeft=t,this.tintTopRight=d,this.tintBottomLeft=c,this.tintBottomRight=h,this.tintFill=!1,this},setTintFill:function(t,d,c,h){return this.setTint(t,d,c,h),this.tintFill=!0,this},tint:{get:function(){return this.tintTopLeft},set:function(t){this.setTint(t,t,t,t)}},isTinted:{get:function(){var t=16777215;return this.tintFill||this.tintTopLeft!==t||this.tintTopRight!==t||this.tintBottomLeft!==t||this.tintBottomRight!==t}}};p.exports=S}),53774:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t){var d={name:t.name,type:t.type,x:t.x,y:t.y,depth:t.depth,scale:{x:t.scaleX,y:t.scaleY},origin:{x:t.originX,y:t.originY},flipX:t.flipX,flipY:t.flipY,rotation:t.rotation,alpha:t.alpha,visible:t.visible,blendMode:t.blendMode,textureKey:"",frameKey:"",data:{}};return t.texture&&(d.textureKey=t.texture.key,d.frameKey=t.frame.name),d};p.exports=S}),16901:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(36383),c=t(61340),h=t(85955),r=t(86554),n=t(30954),e=t(26099),s=4,o={hasTransformComponent:!0,_scaleX:1,_scaleY:1,_rotation:0,x:0,y:0,z:0,w:0,scale:{get:function(){return(this._scaleX+this._scaleY)/2},set:function(i){this._scaleX=i,this._scaleY=i,i===0?this.renderFlags&=~s:this.renderFlags|=s}},scaleX:{get:function(){return this._scaleX},set:function(i){this._scaleX=i,i===0?this.renderFlags&=~s:this._scaleY!==0&&(this.renderFlags|=s)}},scaleY:{get:function(){return this._scaleY},set:function(i){this._scaleY=i,i===0?this.renderFlags&=~s:this._scaleX!==0&&(this.renderFlags|=s)}},angle:{get:function(){return n(this._rotation*d.RAD_TO_DEG)},set:function(i){this.rotation=n(i)*d.DEG_TO_RAD}},rotation:{get:function(){return this._rotation},set:function(i){this._rotation=r(i)}},setPosition:function(i,a,l,f){return i===void 0&&(i=0),a===void 0&&(a=i),l===void 0&&(l=0),f===void 0&&(f=0),this.x=i,this.y=a,this.z=l,this.w=f,this},copyPosition:function(i){return i.x!==void 0&&(this.x=i.x),i.y!==void 0&&(this.y=i.y),i.z!==void 0&&(this.z=i.z),i.w!==void 0&&(this.w=i.w),this},setRandomPosition:function(i,a,l,f){return i===void 0&&(i=0),a===void 0&&(a=0),l===void 0&&(l=this.scene.sys.scale.width),f===void 0&&(f=this.scene.sys.scale.height),this.x=i+Math.random()*l,this.y=a+Math.random()*f,this},setRotation:function(i){return i===void 0&&(i=0),this.rotation=i,this},setAngle:function(i){return i===void 0&&(i=0),this.angle=i,this},setScale:function(i,a){return i===void 0&&(i=1),a===void 0&&(a=i),this.scaleX=i,this.scaleY=a,this},setX:function(i){return i===void 0&&(i=0),this.x=i,this},setY:function(i){return i===void 0&&(i=0),this.y=i,this},setZ:function(i){return i===void 0&&(i=0),this.z=i,this},setW:function(i){return i===void 0&&(i=0),this.w=i,this},getLocalTransformMatrix:function(i){return i===void 0&&(i=new c),i.applyITRS(this.x,this.y,this._rotation,this._scaleX,this._scaleY)},getWorldTransformMatrix:function(i,a){i===void 0&&(i=new c);var l=this.parentContainer;if(!l)return this.getLocalTransformMatrix(i);var f=!1;for(a||(a=new c,f=!0),i.applyITRS(this.x,this.y,this._rotation,this._scaleX,this._scaleY);l;)a.applyITRS(l.x,l.y,l._rotation,l._scaleX,l._scaleY),a.multiply(i,i),l=l.parentContainer;return f&&a.destroy(),i},getLocalPoint:function(i,a,l,f){l||(l=new e),f||(f=this.scene.sys.cameras.main);var u=f.scrollX,v=f.scrollY,m=i+u*this.scrollFactorX-u,x=a+v*this.scrollFactorY-v;return this.parentContainer?this.getWorldTransformMatrix().applyInverse(m,x,l):h(m,x,this.x,this.y,this.rotation,this.scaleX,this.scaleY,l),this._originComponent&&(l.x+=this._displayOriginX,l.y+=this._displayOriginY),l},getWorldPoint:function(i,a,l){i===void 0&&(i=new e);var f=this.parentContainer;if(!f)return i.x=this.x,i.y=this.y,i;var u=this.getWorldTransformMatrix(a,l);return i.x=u.tx,i.y=u.ty,i},getParentRotation:function(){for(var i=0,a=this.parentContainer;a;)i+=a.rotation,a=a.parentContainer;return i}};p.exports=o}),61340:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(36383),h=t(26099),r=new d({initialize:function(e,s,o,i,a,l){e===void 0&&(e=1),s===void 0&&(s=0),o===void 0&&(o=0),i===void 0&&(i=1),a===void 0&&(a=0),l===void 0&&(l=0),this.matrix=new Float32Array([e,s,o,i,a,l,0,0,1]),this.decomposedMatrix={translateX:0,translateY:0,scaleX:1,scaleY:1,rotation:0},this.quad=new Float32Array(8)},a:{get:function(){return this.matrix[0]},set:function(n){this.matrix[0]=n}},b:{get:function(){return this.matrix[1]},set:function(n){this.matrix[1]=n}},c:{get:function(){return this.matrix[2]},set:function(n){this.matrix[2]=n}},d:{get:function(){return this.matrix[3]},set:function(n){this.matrix[3]=n}},e:{get:function(){return this.matrix[4]},set:function(n){this.matrix[4]=n}},f:{get:function(){return this.matrix[5]},set:function(n){this.matrix[5]=n}},tx:{get:function(){return this.matrix[4]},set:function(n){this.matrix[4]=n}},ty:{get:function(){return this.matrix[5]},set:function(n){this.matrix[5]=n}},rotation:{get:function(){return Math.acos(this.a/this.scaleX)*(Math.atan(-this.c/this.a)<0?-1:1)}},rotationNormalized:{get:function(){var n=this.matrix,e=n[0],s=n[1],o=n[2],i=n[3];return e||s?s>0?Math.acos(e/this.scaleX):-Math.acos(e/this.scaleX):o||i?c.TAU-(i>0?Math.acos(-o/this.scaleY):-Math.acos(o/this.scaleY)):0}},scaleX:{get:function(){return Math.sqrt(this.a*this.a+this.b*this.b)}},scaleY:{get:function(){return Math.sqrt(this.c*this.c+this.d*this.d)}},loadIdentity:function(){var n=this.matrix;return n[0]=1,n[1]=0,n[2]=0,n[3]=1,n[4]=0,n[5]=0,this},translate:function(n,e){var s=this.matrix;return s[4]=s[0]*n+s[2]*e+s[4],s[5]=s[1]*n+s[3]*e+s[5],this},scale:function(n,e){var s=this.matrix;return s[0]*=n,s[1]*=n,s[2]*=e,s[3]*=e,this},rotate:function(n){var e=Math.sin(n),s=Math.cos(n),o=this.matrix,i=o[0],a=o[1],l=o[2],f=o[3];return o[0]=i*s+l*e,o[1]=a*s+f*e,o[2]=i*-e+l*s,o[3]=a*-e+f*s,this},multiply:function(n,e){var s=this.matrix,o=n.matrix,i=s[0],a=s[1],l=s[2],f=s[3],u=s[4],v=s[5],m=o[0],x=o[1],g=o[2],y=o[3],T=o[4],C=o[5],E=e===void 0?s:e.matrix;return E[0]=m*i+x*l,E[1]=m*a+x*f,E[2]=g*i+y*l,E[3]=g*a+y*f,E[4]=T*i+C*l+u,E[5]=T*a+C*f+v,E},multiplyWithOffset:function(n,e,s){var o=this.matrix,i=n.matrix,a=o[0],l=o[1],f=o[2],u=o[3],v=o[4],m=o[5],x=e*a+s*f+v,g=e*l+s*u+m,y=i[0],T=i[1],C=i[2],E=i[3],A=i[4],P=i[5];return o[0]=y*a+T*f,o[1]=y*l+T*u,o[2]=C*a+E*f,o[3]=C*l+E*u,o[4]=A*a+P*f+x,o[5]=A*l+P*u+g,this},transform:function(n,e,s,o,i,a){var l=this.matrix,f=l[0],u=l[1],v=l[2],m=l[3],x=l[4],g=l[5];return l[0]=n*f+e*v,l[1]=n*u+e*m,l[2]=s*f+o*v,l[3]=s*u+o*m,l[4]=i*f+a*v+x,l[5]=i*u+a*m+g,this},transformPoint:function(n,e,s){s===void 0&&(s={x:0,y:0});var o=this.matrix,i=o[0],a=o[1],l=o[2],f=o[3],u=o[4],v=o[5];return s.x=n*i+e*l+u,s.y=n*a+e*f+v,s},invert:function(){var n=this.matrix,e=n[0],s=n[1],o=n[2],i=n[3],a=n[4],l=n[5],f=e*i-s*o;return n[0]=i/f,n[1]=-s/f,n[2]=-o/f,n[3]=e/f,n[4]=(o*l-i*a)/f,n[5]=-(e*l-s*a)/f,this},copyFrom:function(n){var e=this.matrix;return e[0]=n.a,e[1]=n.b,e[2]=n.c,e[3]=n.d,e[4]=n.e,e[5]=n.f,this},copyFromArray:function(n){var e=this.matrix;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],this},copyToContext:function(n){var e=this.matrix;return n.transform(e[0],e[1],e[2],e[3],e[4],e[5]),n},setToContext:function(n){return n.setTransform(this.a,this.b,this.c,this.d,this.e,this.f),n},copyToArray:function(n){var e=this.matrix;return n===void 0?n=[e[0],e[1],e[2],e[3],e[4],e[5]]:(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5]),n},setTransform:function(n,e,s,o,i,a){var l=this.matrix;return l[0]=n,l[1]=e,l[2]=s,l[3]=o,l[4]=i,l[5]=a,this},decomposeMatrix:function(){var n=this.decomposedMatrix,e=this.matrix,s=e[0],o=e[1],i=e[2],a=e[3],l=s*a-o*i;if(n.translateX=e[4],n.translateY=e[5],s||o){var f=Math.sqrt(s*s+o*o);n.rotation=o>0?Math.acos(s/f):-Math.acos(s/f),n.scaleX=f,n.scaleY=l/f}else if(i||a){var u=Math.sqrt(i*i+a*a);n.rotation=Math.PI*.5-(a>0?Math.acos(-i/u):-Math.acos(i/u)),n.scaleX=l/u,n.scaleY=u}else n.rotation=0,n.scaleX=0,n.scaleY=0;return n},applyITRS:function(n,e,s,o,i){var a=this.matrix,l=Math.sin(s),f=Math.cos(s);return a[4]=n,a[5]=e,a[0]=f*o,a[1]=l*o,a[2]=-l*i,a[3]=f*i,this},applyInverse:function(n,e,s){s===void 0&&(s=new h);var o=this.matrix,i=o[0],a=o[1],l=o[2],f=o[3],u=o[4],v=o[5],m=1/(i*f+l*-a);return s.x=f*m*n+-l*m*e+(v*l-u*f)*m,s.y=i*m*e+-a*m*n+(-v*i+u*a)*m,s},setQuad:function(n,e,s,o,i,a){i===void 0&&(i=!1),a===void 0&&(a=this.quad);var l=this.matrix,f=l[0],u=l[1],v=l[2],m=l[3],x=l[4],g=l[5],y=n*f+e*v+x,T=n*u+e*m+g,C=n*f+o*v+x,E=n*u+o*m+g,A=s*f+o*v+x,P=s*u+o*m+g,M=s*f+e*v+x,R=s*u+e*m+g;if(i){var F=Math.floor(y+.5),w=Math.floor(T+.5),I=F-y,U=w-T;a[0]=F,a[1]=w,a[2]=C+I,a[3]=E+U,a[4]=A+I,a[5]=P+U,a[6]=M+I,a[7]=R+U}else a[0]=y,a[1]=T,a[2]=C,a[3]=E,a[4]=A,a[5]=P,a[6]=M,a[7]=R;return a},getX:function(n,e){return n*this.a+e*this.c+this.e},getY:function(n,e){return n*this.b+e*this.d+this.f},getXRound:function(n,e,s){var o=this.getX(n,e);return s&&(o=Math.floor(o+.5)),o},getYRound:function(n,e,s){var o=this.getY(n,e);return s&&(o=Math.floor(o+.5)),o},getCSSMatrix:function(){var n=this.matrix;return"matrix("+n[0]+","+n[1]+","+n[2]+","+n[3]+","+n[4]+","+n[5]+")"},destroy:function(){this.matrix=null,this.quad=null,this.decomposedMatrix=null}});p.exports=r}),59715:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=1,t={_visible:!0,visible:{get:function(){return this._visible},set:function(d){d?(this._visible=!0,this.renderFlags|=S):(this._visible=!1,this.renderFlags&=~S)}},setVisible:function(d){return this.visible=d,this}};p.exports=t}),31401:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={Alpha:t(16005),AlphaSingle:t(88509),BlendMode:t(90065),ComputedSize:t(94215),Crop:t(61683),Depth:t(89272),Flip:t(54434),FX:t(47059),GetBounds:t(8004),Mask:t(8573),Origin:t(27387),PathFollower:t(37640),Pipeline:t(72699),PostPipeline:t(17581),ScrollFactor:t(80227),Size:t(16736),Texture:t(37726),TextureCrop:t(79812),Tint:t(27472),ToJSON:t(53774),Transform:t(16901),TransformMatrix:t(61340),Visible:t(59715)}}),31559:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(37105),c=t(10312),h=t(83419),r=t(31401),n=t(51708),e=t(95643),s=t(87841),o=t(29959),i=t(36899),a=t(26099),l=new r.TransformMatrix,f=new h({Extends:e,Mixins:[r.AlphaSingle,r.BlendMode,r.ComputedSize,r.Depth,r.Mask,r.PostPipeline,r.Transform,r.Visible,o],initialize:function(v,m,x,g){e.call(this,v,"Container"),this.list=[],this.exclusive=!0,this.maxSize=-1,this.position=0,this.localTransform=new r.TransformMatrix,this._sortKey="",this._sysEvents=v.sys.events,this.scrollFactorX=1,this.scrollFactorY=1,this.initPostPipeline(),this.setPosition(m,x),this.setBlendMode(c.SKIP_CHECK),g&&this.add(g)},originX:{get:function(){return .5}},originY:{get:function(){return .5}},displayOriginX:{get:function(){return this.width*.5}},displayOriginY:{get:function(){return this.height*.5}},setExclusive:function(u){return u===void 0&&(u=!0),this.exclusive=u,this},getBounds:function(u){if(u===void 0&&(u=new s),u.setTo(this.x,this.y,0,0),this.parentContainer){var v=this.parentContainer.getBoundsTransformMatrix(),m=v.transformPoint(this.x,this.y);u.setTo(m.x,m.y,0,0)}if(this.list.length>0){var x=this.list,g=new s,y=!1;u.setEmpty();for(var T=0;T<x.length;T++){var C=x[T];C.getBounds&&(C.getBounds(g),y?i(g,u,u):(u.setTo(g.x,g.y,g.width,g.height),y=!0))}}return u},addHandler:function(u){u.once(n.DESTROY,this.onChildDestroyed,this),this.exclusive&&(u.parentContainer&&u.parentContainer.remove(u),u.parentContainer=this,u.removeFromDisplayList(),u.addedToScene())},removeHandler:function(u){u.off(n.DESTROY,this.remove,this),this.exclusive&&(u.parentContainer=null,u.removedFromScene(),u.addToDisplayList())},pointToContainer:function(u,v){v===void 0&&(v=new a),this.parentContainer?this.parentContainer.pointToContainer(u,v):(v.x=u.x,v.y=u.y);var m=l;return m.applyITRS(this.x,this.y,this.rotation,this.scaleX,this.scaleY),m.invert(),m.transformPoint(u.x,u.y,v),v},getBoundsTransformMatrix:function(){return this.getWorldTransformMatrix(l,this.localTransform)},add:function(u){return d.Add(this.list,u,this.maxSize,this.addHandler,this),this},addAt:function(u,v){return d.AddAt(this.list,u,v,this.maxSize,this.addHandler,this),this},getAt:function(u){return this.list[u]},getIndex:function(u){return this.list.indexOf(u)},sort:function(u,v){return u?(v===void 0&&(v=function(m,x){return m[u]-x[u]}),d.StableSort(this.list,v),this):this},getByName:function(u){return d.GetFirst(this.list,"name",u)},getRandom:function(u,v){return d.GetRandom(this.list,u,v)},getFirst:function(u,v,m,x){return d.GetFirst(this.list,u,v,m,x)},getAll:function(u,v,m,x){return d.GetAll(this.list,u,v,m,x)},count:function(u,v,m,x){return d.CountAllMatching(this.list,u,v,m,x)},swap:function(u,v){return d.Swap(this.list,u,v),this},moveTo:function(u,v){return d.MoveTo(this.list,u,v),this},moveAbove:function(u,v){return d.MoveAbove(this.list,u,v),this},moveBelow:function(u,v){return d.MoveBelow(this.list,u,v),this},remove:function(u,v){var m=d.Remove(this.list,u,this.removeHandler,this);if(v&&m){Array.isArray(m)||(m=[m]);for(var x=0;x<m.length;x++)m[x].destroy()}return this},removeAt:function(u,v){var m=d.RemoveAt(this.list,u,this.removeHandler,this);return v&&m&&m.destroy(),this},removeBetween:function(u,v,m){var x=d.RemoveBetween(this.list,u,v,this.removeHandler,this);if(m)for(var g=0;g<x.length;g++)x[g].destroy();return this},removeAll:function(u){var v=this.list;if(u){for(var m=0;m<v.length;m++)v[m]&&v[m].scene&&(v[m].off(n.DESTROY,this.onChildDestroyed,this),v[m].destroy());this.list=[]}else d.RemoveBetween(v,0,v.length,this.removeHandler,this);return this},bringToTop:function(u){return d.BringToTop(this.list,u),this},sendToBack:function(u){return d.SendToBack(this.list,u),this},moveUp:function(u){return d.MoveUp(this.list,u),this},moveDown:function(u){return d.MoveDown(this.list,u),this},reverse:function(){return this.list.reverse(),this},shuffle:function(){return d.Shuffle(this.list),this},replace:function(u,v,m){var x=d.Replace(this.list,u,v);return x&&(this.addHandler(v),this.removeHandler(u),m&&u.destroy()),this},exists:function(u){return this.list.indexOf(u)>-1},setAll:function(u,v,m,x){return d.SetAll(this.list,u,v,m,x),this},each:function(u,v){var m=[null],x,g=this.list.slice(),y=g.length;for(x=2;x<arguments.length;x++)m.push(arguments[x]);for(x=0;x<y;x++)m[0]=g[x],u.apply(v,m);return this},iterate:function(u,v){var m=[null],x;for(x=2;x<arguments.length;x++)m.push(arguments[x]);for(x=0;x<this.list.length;x++)m[0]=this.list[x],u.apply(v,m);return this},setScrollFactor:function(u,v,m){return v===void 0&&(v=u),m===void 0&&(m=!1),this.scrollFactorX=u,this.scrollFactorY=v,m&&(d.SetAll(this.list,"scrollFactorX",u),d.SetAll(this.list,"scrollFactorY",v)),this},length:{get:function(){return this.list.length}},first:{get:function(){return this.position=0,this.list.length>0?this.list[0]:null}},last:{get:function(){return this.list.length>0?(this.position=this.list.length-1,this.list[this.position]):null}},next:{get:function(){return this.position<this.list.length?(this.position++,this.list[this.position]):null}},previous:{get:function(){return this.position>0?(this.position--,this.list[this.position]):null}},preDestroy:function(){this.removeAll(!!this.exclusive),this.localTransform.destroy(),this.list=[]},onChildDestroyed:function(u){d.Remove(this.list,u),this.exclusive&&(u.parentContainer=null,u.removedFromScene())}});p.exports=f}),53584:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c.addToRenderList(d);var r=d.list;if(r.length!==0){var n=d.localTransform;h?(n.loadIdentity(),n.multiply(h),n.translate(d.x,d.y),n.rotate(d.rotation),n.scale(d.scaleX,d.scaleY)):n.applyITRS(d.x,d.y,d.rotation,d.scaleX,d.scaleY);var e=d.blendMode!==-1;e||t.setBlendMode(0);var s=d._alpha,o=d.scrollFactorX,i=d.scrollFactorY;d.mask&&d.mask.preRenderCanvas(t,null,c);for(var a=0;a<r.length;a++){var l=r[a];if(l.willRender(c)){var f=l.alpha,u=l.scrollFactorX,v=l.scrollFactorY;!e&&l.blendMode!==t.currentBlendMode&&t.setBlendMode(l.blendMode),l.setScrollFactor(u*o,v*i),l.setAlpha(f*s),l.renderCanvas(t,l,c,n),l.setAlpha(f),l.setScrollFactor(u,v)}}d.mask&&d.mask.postRenderCanvas(t)}};p.exports=S}),77143:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(31559),h=t(44603),r=t(23568),n=t(95540);h.register("container",function(e,s){e===void 0&&(e={});var o=r(e,"x",0),i=r(e,"y",0),a=n(e,"children",null),l=new c(this.scene,o,i,a);return s!==void 0&&(e.add=s),d(this.scene,l,e),l})}),24961:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(31559),c=t(39429);c.register("container",function(h,r,n){return this.displayList.add(new d(this.scene,h,r,n))})}),29959:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(72249),h=t(53584),p.exports={renderWebGL:c,renderCanvas:h}}),72249:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @author       Felipe Alfonso <@bitnenfer>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c.addToRenderList(d);var r=d.list,n=r.length;if(n!==0){var e=d.localTransform;h?(e.loadIdentity(),e.multiply(h),e.translate(d.x,d.y),e.rotate(d.rotation),e.scale(d.scaleX,d.scaleY)):e.applyITRS(d.x,d.y,d.rotation,d.scaleX,d.scaleY),t.pipelines.preBatch(d);var s=d.blendMode!==-1;s||t.setBlendMode(0);for(var o=d.alpha,i=d.scrollFactorX,a=d.scrollFactorY,l=0;l<n;l++){var f=r[l];if(f.willRender(c)){var u,v,m,x;if(f.alphaTopLeft!==void 0)u=f.alphaTopLeft,v=f.alphaTopRight,m=f.alphaBottomLeft,x=f.alphaBottomRight;else{var g=f.alpha;u=g,v=g,m=g,x=g}var y=f.scrollFactorX,T=f.scrollFactorY;!s&&f.blendMode!==t.currentBlendMode&&t.setBlendMode(f.blendMode);var C=f.mask;C&&C.preRenderWebGL(t,f,c);var E=f.type;E!==t.currentType&&(t.newType=!0,t.currentType=E),t.nextTypeMatch=l<n-1?r[l+1].type===t.currentType:!1,f.setScrollFactor(y*i,T*a),f.setAlpha(u*o,v*o,m*o,x*o),f.renderWebGL(t,f,c,e,d),f.setAlpha(u,v,m,x),f.setScrollFactor(y,T),C&&C.postRenderWebGL(t,c),t.newType=!1}}t.pipelines.postBatch(d)}};p.exports=S}),47407:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports=["normal","multiply","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"]}),3069:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(441),r=t(95643),n=t(41212),e=t(35846),s=t(44594),o=t(61369),i=new d({Extends:r,Mixins:[c.AlphaSingle,c.BlendMode,c.Depth,c.Origin,c.ScrollFactor,c.Transform,c.Visible,h],initialize:function(l,f,u,v,m,x){if(r.call(this,l,"DOMElement"),this.parent=l.sys.game.domContainer,!this.parent)throw new Error("No DOM Container set in game config");this.cache=l.sys.cache.html,this.node,this.transformOnly=!1,this.skewX=0,this.skewY=0,this.rotate3d=new o,this.rotate3dAngle="deg",this.pointerEvents="auto",this.width=0,this.height=0,this.displayWidth=0,this.displayHeight=0,this.handler=this.dispatchNativeEvent.bind(this),this.setPosition(f,u),typeof v=="string"?v[0]==="#"?this.setElement(v.substr(1),m,x):this.createElement(v,m,x):v&&this.setElement(v,m,x),l.sys.events.on(s.SLEEP,this.handleSceneEvent,this),l.sys.events.on(s.WAKE,this.handleSceneEvent,this),l.sys.events.on(s.PRE_RENDER,this.preRender,this)},handleSceneEvent:function(a){var l=this.node,f=l.style;l&&(f.display=a.settings.visible?"block":"none")},setSkew:function(a,l){return a===void 0&&(a=0),l===void 0&&(l=a),this.skewX=a,this.skewY=l,this},setPerspective:function(a){return this.parent.style.perspective=a+"px",this},perspective:{get:function(){return parseFloat(this.parent.style.perspective)},set:function(a){this.parent.style.perspective=a+"px"}},addListener:function(a){if(this.node){a=a.split(" ");for(var l=0;l<a.length;l++)this.node.addEventListener(a[l],this.handler,!1)}return this},removeListener:function(a){if(this.node){a=a.split(" ");for(var l=0;l<a.length;l++)this.node.removeEventListener(a[l],this.handler)}return this},dispatchNativeEvent:function(a){this.emit(a.type,a)},createElement:function(a,l,f){return this.setElement(document.createElement(a),l,f)},setElement:function(a,l,f){this.removeElement();var u;if(typeof a=="string"?(a[0]==="#"&&(a=a.substr(1)),u=document.getElementById(a)):typeof a=="object"&&a.nodeType===1&&(u=a),!u)return this;if(this.node=u,l&&n(l))for(var v in l)u.style[v]=l[v];else typeof l=="string"&&(u.style=l);return u.style.zIndex="0",u.style.display="inline",u.style.position="absolute",u.phaser=this,this.parent.appendChild(u),f&&(u.innerText=f),this.updateSize()},createFromCache:function(a,l){var f=this.cache.get(a);return f&&this.createFromHTML(f,l),this},createFromHTML:function(a,l){l===void 0&&(l="div"),this.removeElement();var f=document.createElement(l);return this.node=f,f.style.zIndex="0",f.style.display="inline",f.style.position="absolute",f.phaser=this,this.parent.appendChild(f),f.innerHTML=a,this.updateSize()},removeElement:function(){return this.node&&(e(this.node),this.node=null),this},updateSize:function(){var a=this.node;return this.width=a.clientWidth,this.height=a.clientHeight,this.displayWidth=this.width*this.scaleX,this.displayHeight=this.height*this.scaleY,this},getChildByProperty:function(a,l){if(this.node){for(var f=this.node.querySelectorAll("*"),u=0;u<f.length;u++)if(f[u][a]===l)return f[u]}return null},getChildByID:function(a){return this.getChildByProperty("id",a)},getChildByName:function(a){return this.getChildByProperty("name",a)},setClassName:function(a){return this.node&&(this.node.className=a,this.updateSize()),this},setText:function(a){return this.node&&(this.node.innerText=a,this.updateSize()),this},setHTML:function(a){return this.node&&(this.node.innerHTML=a,this.updateSize()),this},preRender:function(){var a=this.parentContainer,l=this.node;l&&a&&!a.willRender()&&(l.style.display="none")},willRender:function(){return!0},preDestroy:function(){this.removeElement(),this.scene.sys.events.off(s.SLEEP,this.handleSceneEvent,this),this.scene.sys.events.off(s.WAKE,this.handleSceneEvent,this),this.scene.sys.events.off(s.PRE_RENDER,this.preRender,this)}});p.exports=i}),49381:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(47407),c=t(95643),h=t(61340),r=new h,n=new h,e=new h,s=function(o,i,a,l){if(i.node){var f=i.node.style,u=i.scene.sys.settings;if(!f||!u.visible||c.RENDER_MASK!==i.renderFlags||i.cameraFilter!==0&&i.cameraFilter&a.id||i.parentContainer&&!i.parentContainer.willRender()){f.display="none";return}var v=i.parentContainer,m=a.alpha*i.alpha;v&&(m*=v.alpha);var x=r,g=n,y=e,T=0,C=0,E="0%",A="0%";l?(T=i.width*i.scaleX*i.originX,C=i.height*i.scaleY*i.originY,g.applyITRS(i.x-T,i.y-C,i.rotation,i.scaleX,i.scaleY),x.copyFrom(a.matrix),x.multiplyWithOffset(l,-a.scrollX*i.scrollFactorX,-a.scrollY*i.scrollFactorY),g.e=i.x-T,g.f=i.y-C,x.multiply(g,y)):(T=i.width*i.originX,C=i.height*i.originY,g.applyITRS(i.x,i.y,i.rotation,i.scaleX,i.scaleY),x.copyFrom(a.matrix),E=100*i.originX+"%",A=100*i.originY+"%",g.e-=a.scrollX*i.scrollFactorX,g.f-=a.scrollY*i.scrollFactorY,x.multiply(g,y),y.e-=T,y.f-=C),i.transformOnly||(f.display="block",f.opacity=m,f.zIndex=i._depth,f.pointerEvents=i.pointerEvents,f.mixBlendMode=d[i._blendMode]),f.transform=y.getCSSMatrix()+" skew("+i.skewX+"rad, "+i.skewY+"rad) rotate3d("+i.rotate3d.x+","+i.rotate3d.y+","+i.rotate3d.z+","+i.rotate3d.w+i.rotate3dAngle+")",f.transformOrigin=E+" "+A}};p.exports=s}),2611:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(3069),c=t(39429);c.register("dom",function(h,r,n,e,s){var o=new d(this.scene,h,r,n,e,s);return this.displayList.add(o),o})}),441:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(49381),h=t(49381),p.exports={renderWebGL:c,renderCanvas:h}}),62980:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="addedtoscene"}),41337:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="destroy"}),44947:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="removedfromscene"}),49358:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="complete"}),35163:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="created"}),97249:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="error"}),19483:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="locked"}),56059:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="loop"}),26772:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="metadata"}),64437:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="playing"}),83411:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="play"}),75780:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="seeked"}),67799:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="seeking"}),63500:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="stalled"}),55541:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="stop"}),53208:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="textureready"}),4992:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="unlocked"}),12:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="unsupported"}),51708:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={ADDED_TO_SCENE:t(62980),DESTROY:t(41337),REMOVED_FROM_SCENE:t(44947),VIDEO_COMPLETE:t(49358),VIDEO_CREATED:t(35163),VIDEO_ERROR:t(97249),VIDEO_LOCKED:t(19483),VIDEO_LOOP:t(56059),VIDEO_METADATA:t(26772),VIDEO_PLAY:t(83411),VIDEO_PLAYING:t(64437),VIDEO_SEEKED:t(75780),VIDEO_SEEKING:t(67799),VIDEO_STALLED:t(63500),VIDEO_STOP:t(55541),VIDEO_TEXTURE:t(53208),VIDEO_UNLOCKED:t(4992),VIDEO_UNSUPPORTED:t(12)}}),42421:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(95643),r=t(64993),n=new d({Extends:h,Mixins:[c.Alpha,c.BlendMode,c.Depth,c.Flip,c.Origin,c.ScrollFactor,c.Size,c.Texture,c.Tint,c.Transform,c.Visible,r],initialize:function(s){h.call(this,s,"Extern")},addedToScene:function(){this.scene.sys.updateList.add(this)},removedFromScene:function(){this.scene.sys.updateList.remove(this)},preUpdate:function(){},render:function(){}});p.exports=n}),70217:(()=>{}),56315:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(42421),c=t(39429);c.register("extern",function(){var h=new d(this.scene);return this.displayList.add(h),h})}),64993:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(80287),h=t(70217),p.exports={renderWebGL:c,renderCanvas:h}}),80287:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(91296),c=function(h,r,n,e){h.pipelines.clear();var s=d(r,n,e).calc;r.render.call(r,h,n,s),h.pipelines.rebind()};p.exports=c}),85592:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={ARC:0,BEGIN_PATH:1,CLOSE_PATH:2,FILL_RECT:3,LINE_TO:4,MOVE_TO:5,LINE_STYLE:6,FILL_STYLE:7,FILL_PATH:8,STROKE_PATH:9,FILL_TRIANGLE:10,STROKE_TRIANGLE:11,SAVE:14,RESTORE:15,TRANSLATE:16,SCALE:17,ROTATE:18,GRADIENT_FILL_STYLE:21,GRADIENT_LINE_STYLE:22}}),43831:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(71911),c=t(83419),h=t(85592),r=t(31401),n=t(8497),e=t(95643),s=t(95540),o=t(35154),i=t(36383),a=t(84503),l=new c({Extends:e,Mixins:[r.AlphaSingle,r.BlendMode,r.Depth,r.Mask,r.Pipeline,r.PostPipeline,r.Transform,r.Visible,r.ScrollFactor,a],initialize:function(u,v){var m=o(v,"x",0),x=o(v,"y",0);e.call(this,u,"Graphics"),this.setPosition(m,x),this.initPipeline(),this.initPostPipeline(),this.displayOriginX=0,this.displayOriginY=0,this.commandBuffer=[],this.defaultFillColor=-1,this.defaultFillAlpha=1,this.defaultStrokeWidth=1,this.defaultStrokeColor=-1,this.defaultStrokeAlpha=1,this._lineWidth=1,this.lineStyle(1,0,0),this.fillStyle(0,0),this.setDefaultStyles(v)},setDefaultStyles:function(f){return o(f,"lineStyle",null)&&(this.defaultStrokeWidth=o(f,"lineStyle.width",1),this.defaultStrokeColor=o(f,"lineStyle.color",16777215),this.defaultStrokeAlpha=o(f,"lineStyle.alpha",1),this.lineStyle(this.defaultStrokeWidth,this.defaultStrokeColor,this.defaultStrokeAlpha)),o(f,"fillStyle",null)&&(this.defaultFillColor=o(f,"fillStyle.color",16777215),this.defaultFillAlpha=o(f,"fillStyle.alpha",1),this.fillStyle(this.defaultFillColor,this.defaultFillAlpha)),this},lineStyle:function(f,u,v){return v===void 0&&(v=1),this.commandBuffer.push(h.LINE_STYLE,f,u,v),this._lineWidth=f,this},fillStyle:function(f,u){return u===void 0&&(u=1),this.commandBuffer.push(h.FILL_STYLE,f,u),this},fillGradientStyle:function(f,u,v,m,x,g,y,T){return x===void 0&&(x=1),g===void 0&&(g=x),y===void 0&&(y=x),T===void 0&&(T=x),this.commandBuffer.push(h.GRADIENT_FILL_STYLE,x,g,y,T,f,u,v,m),this},lineGradientStyle:function(f,u,v,m,x,g){return g===void 0&&(g=1),this.commandBuffer.push(h.GRADIENT_LINE_STYLE,f,g,u,v,m,x),this},beginPath:function(){return this.commandBuffer.push(h.BEGIN_PATH),this},closePath:function(){return this.commandBuffer.push(h.CLOSE_PATH),this},fillPath:function(){return this.commandBuffer.push(h.FILL_PATH),this},fill:function(){return this.commandBuffer.push(h.FILL_PATH),this},strokePath:function(){return this.commandBuffer.push(h.STROKE_PATH),this},stroke:function(){return this.commandBuffer.push(h.STROKE_PATH),this},fillCircleShape:function(f){return this.fillCircle(f.x,f.y,f.radius)},strokeCircleShape:function(f){return this.strokeCircle(f.x,f.y,f.radius)},fillCircle:function(f,u,v){return this.beginPath(),this.arc(f,u,v,0,i.PI2),this.fillPath(),this},strokeCircle:function(f,u,v){return this.beginPath(),this.arc(f,u,v,0,i.PI2),this.strokePath(),this},fillRectShape:function(f){return this.fillRect(f.x,f.y,f.width,f.height)},strokeRectShape:function(f){return this.strokeRect(f.x,f.y,f.width,f.height)},fillRect:function(f,u,v,m){return this.commandBuffer.push(h.FILL_RECT,f,u,v,m),this},strokeRect:function(f,u,v,m){var x=this._lineWidth/2,g=f-x,y=f+x;return this.beginPath(),this.moveTo(f,u),this.lineTo(f,u+m),this.strokePath(),this.beginPath(),this.moveTo(f+v,u),this.lineTo(f+v,u+m),this.strokePath(),this.beginPath(),this.moveTo(g,u),this.lineTo(y+v,u),this.strokePath(),this.beginPath(),this.moveTo(g,u+m),this.lineTo(y+v,u+m),this.strokePath(),this},fillRoundedRect:function(f,u,v,m,x){x===void 0&&(x=20);var g=x,y=x,T=x,C=x;typeof x!="number"&&(g=s(x,"tl",20),y=s(x,"tr",20),T=s(x,"bl",20),C=s(x,"br",20));var E=g>=0,A=y>=0,P=T>=0,M=C>=0;return g=Math.abs(g),y=Math.abs(y),T=Math.abs(T),C=Math.abs(C),this.beginPath(),this.moveTo(f+g,u),this.lineTo(f+v-y,u),A?this.arc(f+v-y,u+y,y,-i.TAU,0):this.arc(f+v,u,y,Math.PI,i.TAU,!0),this.lineTo(f+v,u+m-C),M?this.arc(f+v-C,u+m-C,C,0,i.TAU):this.arc(f+v,u+m,C,-i.TAU,Math.PI,!0),this.lineTo(f+T,u+m),P?this.arc(f+T,u+m-T,T,i.TAU,Math.PI):this.arc(f,u+m,T,0,-i.TAU,!0),this.lineTo(f,u+g),E?this.arc(f+g,u+g,g,-Math.PI,-i.TAU):this.arc(f,u,g,i.TAU,0,!0),this.fillPath(),this},strokeRoundedRect:function(f,u,v,m,x){x===void 0&&(x=20);var g=x,y=x,T=x,C=x,E=Math.min(v,m)/2;typeof x!="number"&&(g=s(x,"tl",20),y=s(x,"tr",20),T=s(x,"bl",20),C=s(x,"br",20));var A=g>=0,P=y>=0,M=T>=0,R=C>=0;return g=Math.min(Math.abs(g),E),y=Math.min(Math.abs(y),E),T=Math.min(Math.abs(T),E),C=Math.min(Math.abs(C),E),this.beginPath(),this.moveTo(f+g,u),this.lineTo(f+v-y,u),this.moveTo(f+v-y,u),P?this.arc(f+v-y,u+y,y,-i.TAU,0):this.arc(f+v,u,y,Math.PI,i.TAU,!0),this.lineTo(f+v,u+m-C),this.moveTo(f+v,u+m-C),R?this.arc(f+v-C,u+m-C,C,0,i.TAU):this.arc(f+v,u+m,C,-i.TAU,Math.PI,!0),this.lineTo(f+T,u+m),this.moveTo(f+T,u+m),M?this.arc(f+T,u+m-T,T,i.TAU,Math.PI):this.arc(f,u+m,T,0,-i.TAU,!0),this.lineTo(f,u+g),this.moveTo(f,u+g),A?this.arc(f+g,u+g,g,-Math.PI,-i.TAU):this.arc(f,u,g,i.TAU,0,!0),this.strokePath(),this},fillPointShape:function(f,u){return this.fillPoint(f.x,f.y,u)},fillPoint:function(f,u,v){return!v||v<1?v=1:(f-=v/2,u-=v/2),this.commandBuffer.push(h.FILL_RECT,f,u,v,v),this},fillTriangleShape:function(f){return this.fillTriangle(f.x1,f.y1,f.x2,f.y2,f.x3,f.y3)},strokeTriangleShape:function(f){return this.strokeTriangle(f.x1,f.y1,f.x2,f.y2,f.x3,f.y3)},fillTriangle:function(f,u,v,m,x,g){return this.commandBuffer.push(h.FILL_TRIANGLE,f,u,v,m,x,g),this},strokeTriangle:function(f,u,v,m,x,g){return this.commandBuffer.push(h.STROKE_TRIANGLE,f,u,v,m,x,g),this},strokeLineShape:function(f){return this.lineBetween(f.x1,f.y1,f.x2,f.y2)},lineBetween:function(f,u,v,m){return this.beginPath(),this.moveTo(f,u),this.lineTo(v,m),this.strokePath(),this},lineTo:function(f,u){return this.commandBuffer.push(h.LINE_TO,f,u),this},moveTo:function(f,u){return this.commandBuffer.push(h.MOVE_TO,f,u),this},strokePoints:function(f,u,v,m){u===void 0&&(u=!1),v===void 0&&(v=!1),m===void 0&&(m=f.length),this.beginPath(),this.moveTo(f[0].x,f[0].y);for(var x=1;x<m;x++)this.lineTo(f[x].x,f[x].y);return u&&this.lineTo(f[0].x,f[0].y),v&&this.closePath(),this.strokePath(),this},fillPoints:function(f,u,v,m){u===void 0&&(u=!1),v===void 0&&(v=!1),m===void 0&&(m=f.length),this.beginPath(),this.moveTo(f[0].x,f[0].y);for(var x=1;x<m;x++)this.lineTo(f[x].x,f[x].y);return u&&this.lineTo(f[0].x,f[0].y),v&&this.closePath(),this.fillPath(),this},strokeEllipseShape:function(f,u){u===void 0&&(u=32);var v=f.getPoints(u);return this.strokePoints(v,!0)},strokeEllipse:function(f,u,v,m,x){x===void 0&&(x=32);var g=new n(f,u,v,m),y=g.getPoints(x);return this.strokePoints(y,!0)},fillEllipseShape:function(f,u){u===void 0&&(u=32);var v=f.getPoints(u);return this.fillPoints(v,!0)},fillEllipse:function(f,u,v,m,x){x===void 0&&(x=32);var g=new n(f,u,v,m),y=g.getPoints(x);return this.fillPoints(y,!0)},arc:function(f,u,v,m,x,g,y){return g===void 0&&(g=!1),y===void 0&&(y=0),this.commandBuffer.push(h.ARC,f,u,v,m,x,g,y),this},slice:function(f,u,v,m,x,g,y){return g===void 0&&(g=!1),y===void 0&&(y=0),this.commandBuffer.push(h.BEGIN_PATH),this.commandBuffer.push(h.MOVE_TO,f,u),this.commandBuffer.push(h.ARC,f,u,v,m,x,g,y),this.commandBuffer.push(h.CLOSE_PATH),this},save:function(){return this.commandBuffer.push(h.SAVE),this},restore:function(){return this.commandBuffer.push(h.RESTORE),this},translateCanvas:function(f,u){return this.commandBuffer.push(h.TRANSLATE,f,u),this},scaleCanvas:function(f,u){return this.commandBuffer.push(h.SCALE,f,u),this},rotateCanvas:function(f){return this.commandBuffer.push(h.ROTATE,f),this},clear:function(){return this.commandBuffer.length=0,this.defaultFillColor>-1&&this.fillStyle(this.defaultFillColor,this.defaultFillAlpha),this.defaultStrokeColor>-1&&this.lineStyle(this.defaultStrokeWidth,this.defaultStrokeColor,this.defaultStrokeAlpha),this},generateTexture:function(f,u,v){var m=this.scene.sys,x=m.game.renderer;u===void 0&&(u=m.scale.width),v===void 0&&(v=m.scale.height),l.TargetCamera.setScene(this.scene),l.TargetCamera.setViewport(0,0,u,v),l.TargetCamera.scrollX=this.x,l.TargetCamera.scrollY=this.y;var g,y,T={willReadFrequently:!0};if(typeof f=="string")if(m.textures.exists(f)){g=m.textures.get(f);var C=g.getSourceImage();C instanceof HTMLCanvasElement&&(y=C.getContext("2d",T))}else g=m.textures.createCanvas(f,u,v),y=g.getSourceImage().getContext("2d",T);else f instanceof HTMLCanvasElement&&(y=f.getContext("2d",T));return y&&(this.renderCanvas(x,this,l.TargetCamera,null,y,!1),g&&g.refresh()),this},preDestroy:function(){this.commandBuffer=[]}});l.TargetCamera=new d,p.exports=l}),32768:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(85592),c=t(20926),h=function(r,n,e,s,o,i){var a=n.commandBuffer,l=a.length,f=o||r.currentContext;if(!(l===0||!c(r,f,n,e,s))){e.addToRenderList(n);var u=1,v=1,m=0,x=0,g=1,y=0,T=0,C=0;f.beginPath();for(var E=0;E<l;++E){var A=a[E];switch(A){case d.ARC:f.arc(a[E+1],a[E+2],a[E+3],a[E+4],a[E+5],a[E+6]),E+=7;break;case d.LINE_STYLE:g=a[E+1],m=a[E+2],u=a[E+3],y=(m&16711680)>>>16,T=(m&65280)>>>8,C=m&255,f.strokeStyle="rgba("+y+","+T+","+C+","+u+")",f.lineWidth=g,E+=3;break;case d.FILL_STYLE:x=a[E+1],v=a[E+2],y=(x&16711680)>>>16,T=(x&65280)>>>8,C=x&255,f.fillStyle="rgba("+y+","+T+","+C+","+v+")",E+=2;break;case d.BEGIN_PATH:f.beginPath();break;case d.CLOSE_PATH:f.closePath();break;case d.FILL_PATH:i||f.fill();break;case d.STROKE_PATH:i||f.stroke();break;case d.FILL_RECT:i?f.rect(a[E+1],a[E+2],a[E+3],a[E+4]):f.fillRect(a[E+1],a[E+2],a[E+3],a[E+4]),E+=4;break;case d.FILL_TRIANGLE:f.beginPath(),f.moveTo(a[E+1],a[E+2]),f.lineTo(a[E+3],a[E+4]),f.lineTo(a[E+5],a[E+6]),f.closePath(),i||f.fill(),E+=6;break;case d.STROKE_TRIANGLE:f.beginPath(),f.moveTo(a[E+1],a[E+2]),f.lineTo(a[E+3],a[E+4]),f.lineTo(a[E+5],a[E+6]),f.closePath(),i||f.stroke(),E+=6;break;case d.LINE_TO:f.lineTo(a[E+1],a[E+2]),E+=2;break;case d.MOVE_TO:f.moveTo(a[E+1],a[E+2]),E+=2;break;case d.LINE_FX_TO:f.lineTo(a[E+1],a[E+2]),E+=5;break;case d.MOVE_FX_TO:f.moveTo(a[E+1],a[E+2]),E+=5;break;case d.SAVE:f.save();break;case d.RESTORE:f.restore();break;case d.TRANSLATE:f.translate(a[E+1],a[E+2]),E+=2;break;case d.SCALE:f.scale(a[E+1],a[E+2]),E+=2;break;case d.ROTATE:f.rotate(a[E+1]),E+=1;break;case d.GRADIENT_FILL_STYLE:E+=5;break;case d.GRADIENT_LINE_STYLE:E+=6;break}}f.restore()}};p.exports=h}),87079:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(44603),c=t(43831);d.register("graphics",function(h,r){h===void 0&&(h={}),r!==void 0&&(h.add=r);var n=new c(this.scene,h);return h.add&&this.scene.sys.displayList.add(n),n})}),1201:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(43831),c=t(39429);c.register("graphics",function(h){return this.displayList.add(new d(this.scene,h))})}),84503:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(77545),h=t(32768),h=t(32768),p.exports={renderWebGL:c,renderCanvas:h}}),77545:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(85592),c=t(91296),h=t(61340),r=t(70554),n=function(a,l,f){this.x=a,this.y=l,this.width=f},e=function(a,l,f){this.points=[],this.pointsLength=1,this.points[0]=new n(a,l,f)},s=[],o=new h,i=function(a,l,f,u){if(l.commandBuffer.length!==0){f.addToRenderList(l);var v=a.pipelines.set(l.pipeline,l);a.pipelines.preBatch(l);for(var m=c(l,f,u).calc,x=o.loadIdentity(),g=l.commandBuffer,y=f.alpha*l.alpha,T=1,C=v.fillTint,E=v.strokeTint,A=0,P=0,M=0,R=.01,F=Math.PI*2,w,I=[],U=0,N=!0,D=null,B=r.getTintAppendFloatAlpha,L=0;L<g.length;L++)switch(w=g[L],w){case d.BEGIN_PATH:{I.length=0,D=null,N=!0;break}case d.CLOSE_PATH:{N=!1,D&&D.points.length&&D.points.push(D.points[0]);break}case d.FILL_PATH:{for(U=0;U<I.length;U++)v.batchFillPath(I[U].points,x,m);break}case d.STROKE_PATH:{for(U=0;U<I.length;U++)v.batchStrokePath(I[U].points,T,N,x,m);break}case d.LINE_STYLE:{T=g[++L];var G=g[++L],O=g[++L]*y,z=B(G,O);E.TL=z,E.TR=z,E.BL=z,E.BR=z;break}case d.FILL_STYLE:{var X=g[++L],V=g[++L]*y,b=B(X,V);C.TL=b,C.TR=b,C.BL=b,C.BR=b;break}case d.GRADIENT_FILL_STYLE:{var H=g[++L]*y,Q=g[++L]*y,j=g[++L]*y,$=g[++L]*y;C.TL=B(g[++L],H),C.TR=B(g[++L],Q),C.BL=B(g[++L],j),C.BR=B(g[++L],$);break}case d.GRADIENT_LINE_STYLE:{T=g[++L];var _=g[++L]*y;E.TL=B(g[++L],_),E.TR=B(g[++L],_),E.BL=B(g[++L],_),E.BR=B(g[++L],_);break}case d.ARC:{var et=0,q=g[++L],nt=g[++L],rt=g[++L],at=g[++L],tt=g[++L],it=g[++L],st=g[++L];for(tt-=at,it?tt<-F?tt=-F:tt>0&&(tt=-F+tt%F):tt>F?tt=F:tt<0&&(tt=F+tt%F),D===null&&(D=new e(q+Math.cos(at)*rt,nt+Math.sin(at)*rt,T),I.push(D),et+=R);et<1+st;)M=tt*et+at,A=q+Math.cos(M)*rt,P=nt+Math.sin(M)*rt,D.points.push(new n(A,P,T)),et+=R;M=tt+at,A=q+Math.cos(M)*rt,P=nt+Math.sin(M)*rt,D.points.push(new n(A,P,T));break}case d.FILL_RECT:{v.batchFillRect(g[++L],g[++L],g[++L],g[++L],x,m);break}case d.FILL_TRIANGLE:{v.batchFillTriangle(g[++L],g[++L],g[++L],g[++L],g[++L],g[++L],x,m);break}case d.STROKE_TRIANGLE:{v.batchStrokeTriangle(g[++L],g[++L],g[++L],g[++L],g[++L],g[++L],T,x,m);break}case d.LINE_TO:{D!==null?D.points.push(new n(g[++L],g[++L],T)):(D=new e(g[++L],g[++L],T),I.push(D));break}case d.MOVE_TO:{D=new e(g[++L],g[++L],T),I.push(D);break}case d.SAVE:{s.push(x.copyToArray());break}case d.RESTORE:{x.copyFromArray(s.pop());break}case d.TRANSLATE:{q=g[++L],nt=g[++L],x.translate(q,nt);break}case d.SCALE:{q=g[++L],nt=g[++L],x.scale(q,nt);break}case d.ROTATE:{x.rotate(g[++L]);break}}a.pipelines.postBatch(l)}};p.exports=i}),26479:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(61061),c=t(83419),h=t(51708),r=t(50792),n=t(46710),e=t(95540),s=t(35154),o=t(97022),i=t(41212),a=t(88492),l=t(35072),f=t(68287),u=new c({Extends:r,initialize:function(m,x,g){r.call(this),g?x&&!Array.isArray(x)&&(x=[x]):Array.isArray(x)?i(x[0])&&(g=x,x=null):i(x)&&(g=x,x=null),this.scene=m,this.children=new l,this.isParent=!0,this.type="Group",this.classType=e(g,"classType",f),this.name=e(g,"name",""),this.active=e(g,"active",!0),this.maxSize=e(g,"maxSize",-1),this.defaultKey=e(g,"defaultKey",null),this.defaultFrame=e(g,"defaultFrame",null),this.runChildUpdate=e(g,"runChildUpdate",!1),this.createCallback=e(g,"createCallback",null),this.removeCallback=e(g,"removeCallback",null),this.createMultipleCallback=e(g,"createMultipleCallback",null),this.internalCreateCallback=e(g,"internalCreateCallback",null),this.internalRemoveCallback=e(g,"internalRemoveCallback",null),x&&this.addMultiple(x),g&&this.createMultiple(g),this.on(h.ADDED_TO_SCENE,this.addedToScene,this),this.on(h.REMOVED_FROM_SCENE,this.removedFromScene,this)},addedToScene:function(){this.scene.sys.updateList.add(this)},removedFromScene:function(){this.scene.sys.updateList.remove(this)},create:function(v,m,x,g,y,T){if(v===void 0&&(v=0),m===void 0&&(m=0),x===void 0&&(x=this.defaultKey),g===void 0&&(g=this.defaultFrame),y===void 0&&(y=!0),T===void 0&&(T=!0),this.isFull())return null;var C=new this.classType(this.scene,v,m,x,g);return C.addToDisplayList(this.scene.sys.displayList),C.addToUpdateList(),C.visible=y,C.setActive(T),this.add(C),C},createMultiple:function(v){if(this.isFull())return[];Array.isArray(v)||(v=[v]);var m=[];if(v[0].key)for(var x=0;x<v.length;x++){var g=this.createFromConfig(v[x]);m=m.concat(g)}return m},createFromConfig:function(v){if(this.isFull())return[];this.classType=e(v,"classType",this.classType);var m=e(v,"key",void 0),x=e(v,"frame",null),g=e(v,"visible",!0),y=e(v,"active",!0),T=[];if(m===void 0)return T;Array.isArray(m)||(m=[m]),Array.isArray(x)||(x=[x]);var C=e(v,"repeat",0),E=e(v,"randomKey",!1),A=e(v,"randomFrame",!1),P=e(v,"yoyo",!1),M=e(v,"quantity",!1),R=e(v,"frameQuantity",1),F=e(v,"max",0),w=a(m,x,{max:F,qty:M||R,random:E,randomB:A,repeat:C,yoyo:P});v.createCallback&&(this.createCallback=v.createCallback),v.removeCallback&&(this.removeCallback=v.removeCallback),v.internalCreateCallback&&(this.internalCreateCallback=v.internalCreateCallback),v.internalRemoveCallback&&(this.internalRemoveCallback=v.internalRemoveCallback);for(var I=0;I<w.length;I++){var U=this.create(0,0,w[I].a,w[I].b,g,y);if(!U)break;T.push(U)}if(o(v,"setXY")){var N=s(v,"setXY.x",0),D=s(v,"setXY.y",0),B=s(v,"setXY.stepX",0),L=s(v,"setXY.stepY",0);d.SetXY(T,N,D,B,L)}if(o(v,"setRotation")){var G=s(v,"setRotation.value",0),O=s(v,"setRotation.step",0);d.SetRotation(T,G,O)}if(o(v,"setScale")){var z=s(v,"setScale.x",1),X=s(v,"setScale.y",z),V=s(v,"setScale.stepX",0),b=s(v,"setScale.stepY",0);d.SetScale(T,z,X,V,b)}if(o(v,"setOrigin")){var H=s(v,"setOrigin.x",.5),Q=s(v,"setOrigin.y",H),j=s(v,"setOrigin.stepX",0),$=s(v,"setOrigin.stepY",0);d.SetOrigin(T,H,Q,j,$)}if(o(v,"setAlpha")){var _=s(v,"setAlpha.value",1),et=s(v,"setAlpha.step",0);d.SetAlpha(T,_,et)}if(o(v,"setDepth")){var q=s(v,"setDepth.value",0),nt=s(v,"setDepth.step",0);d.SetDepth(T,q,nt)}if(o(v,"setScrollFactor")){var rt=s(v,"setScrollFactor.x",1),at=s(v,"setScrollFactor.y",rt),tt=s(v,"setScrollFactor.stepX",0),it=s(v,"setScrollFactor.stepY",0);d.SetScrollFactor(T,rt,at,tt,it)}var st=e(v,"hitArea",null),lt=e(v,"hitAreaCallback",null);st&&d.SetHitArea(T,st,lt);var vt=e(v,"gridAlign",!1);return vt&&d.GridAlign(T,vt),this.createMultipleCallback&&this.createMultipleCallback.call(this,T),T},preUpdate:function(v,m){if(!(!this.runChildUpdate||this.children.size===0))for(var x=this.children.entries.slice(),g=0;g<x.length;g++){var y=x[g];y.active&&y.update(v,m)}},add:function(v,m){return m===void 0&&(m=!1),this.isFull()?this:(this.children.set(v),this.internalCreateCallback&&this.internalCreateCallback.call(this,v),this.createCallback&&this.createCallback.call(this,v),m&&(v.addToDisplayList(this.scene.sys.displayList),v.addToUpdateList()),v.on(h.DESTROY,this.remove,this),this)},addMultiple:function(v,m){if(m===void 0&&(m=!1),Array.isArray(v))for(var x=0;x<v.length;x++)this.add(v[x],m);return this},remove:function(v,m,x){return m===void 0&&(m=!1),x===void 0&&(x=!1),this.children.contains(v)?(this.children.delete(v),this.internalRemoveCallback&&this.internalRemoveCallback.call(this,v),this.removeCallback&&this.removeCallback.call(this,v),v.off(h.DESTROY,this.remove,this),x?v.destroy():m&&(v.removeFromDisplayList(),v.removeFromUpdateList()),this):this},clear:function(v,m){v===void 0&&(v=!1),m===void 0&&(m=!1);for(var x=this.children,g=0;g<x.size;g++){var y=x.entries[g];y.off(h.DESTROY,this.remove,this),m?y.destroy():v&&(y.removeFromDisplayList(),y.removeFromUpdateList())}return this.children.clear(),this},contains:function(v){return this.children.contains(v)},getChildren:function(){return this.children.entries},getLength:function(){return this.children.size},getMatching:function(v,m,x,g){return n(this.children.entries,v,m,x,g)},getFirst:function(v,m,x,g,y,T,C){return this.getHandler(!0,1,v,m,x,g,y,T,C)},getFirstNth:function(v,m,x,g,y,T,C,E){return this.getHandler(!0,v,m,x,g,y,T,C,E)},getLast:function(v,m,x,g,y,T,C){return this.getHandler(!1,1,v,m,x,g,y,T,C)},getLastNth:function(v,m,x,g,y,T,C,E){return this.getHandler(!1,v,m,x,g,y,T,C,E)},getHandler:function(v,m,x,g,y,T,C,E,A){x===void 0&&(x=!1),g===void 0&&(g=!1);var P,M,R=0,F=this.children.entries;if(v)for(M=0;M<F.length;M++)if(P=F[M],P.active===x){if(R++,R===m)break}else P=null;else for(M=F.length-1;M>=0;M--)if(P=F[M],P.active===x){if(R++,R===m)break}else P=null;return P?(typeof y=="number"&&(P.x=y),typeof T=="number"&&(P.y=T),P):g?this.create(y,T,C,E,A):null},get:function(v,m,x,g,y){return this.getFirst(!1,!0,v,m,x,g,y)},getFirstAlive:function(v,m,x,g,y,T){return this.getFirst(!0,v,m,x,g,y,T)},getFirstDead:function(v,m,x,g,y,T){return this.getFirst(!1,v,m,x,g,y,T)},playAnimation:function(v,m){return d.PlayAnimation(this.children.entries,v,m),this},isFull:function(){return this.maxSize===-1?!1:this.children.size>=this.maxSize},countActive:function(v){v===void 0&&(v=!0);for(var m=0,x=0;x<this.children.size;x++)this.children.entries[x].active===v&&m++;return m},getTotalUsed:function(){return this.countActive()},getTotalFree:function(){var v=this.getTotalUsed(),m=this.maxSize===-1?999999999999:this.maxSize;return m-v},setActive:function(v){return this.active=v,this},setName:function(v){return this.name=v,this},propertyValueSet:function(v,m,x,g,y){return d.PropertyValueSet(this.children.entries,v,m,x,g,y),this},propertyValueInc:function(v,m,x,g,y){return d.PropertyValueInc(this.children.entries,v,m,x,g,y),this},setX:function(v,m){return d.SetX(this.children.entries,v,m),this},setY:function(v,m){return d.SetY(this.children.entries,v,m),this},setXY:function(v,m,x,g){return d.SetXY(this.children.entries,v,m,x,g),this},incX:function(v,m){return d.IncX(this.children.entries,v,m),this},incY:function(v,m){return d.IncY(this.children.entries,v,m),this},incXY:function(v,m,x,g){return d.IncXY(this.children.entries,v,m,x,g),this},shiftPosition:function(v,m,x){return d.ShiftPosition(this.children.entries,v,m,x),this},angle:function(v,m){return d.Angle(this.children.entries,v,m),this},rotate:function(v,m){return d.Rotate(this.children.entries,v,m),this},rotateAround:function(v,m){return d.RotateAround(this.children.entries,v,m),this},rotateAroundDistance:function(v,m,x){return d.RotateAroundDistance(this.children.entries,v,m,x),this},setAlpha:function(v,m){return d.SetAlpha(this.children.entries,v,m),this},setTint:function(v,m,x,g){return d.SetTint(this.children.entries,v,m,x,g),this},setOrigin:function(v,m,x,g){return d.SetOrigin(this.children.entries,v,m,x,g),this},scaleX:function(v,m){return d.ScaleX(this.children.entries,v,m),this},scaleY:function(v,m){return d.ScaleY(this.children.entries,v,m),this},scaleXY:function(v,m,x,g){return d.ScaleXY(this.children.entries,v,m,x,g),this},setDepth:function(v,m){return d.SetDepth(this.children.entries,v,m),this},setBlendMode:function(v){return d.SetBlendMode(this.children.entries,v),this},setHitArea:function(v,m){return d.SetHitArea(this.children.entries,v,m),this},shuffle:function(){return d.Shuffle(this.children.entries),this},kill:function(v){this.children.contains(v)&&v.setActive(!1)},killAndHide:function(v){this.children.contains(v)&&(v.setActive(!1),v.setVisible(!1))},setVisible:function(v,m,x){return d.SetVisible(this.children.entries,v,m,x),this},toggleVisible:function(){return d.ToggleVisible(this.children.entries),this},destroy:function(v,m){v===void 0&&(v=!1),m===void 0&&(m=!1),!(!this.scene||this.ignoreDestroy)&&(this.emit(h.DESTROY,this),this.removeAllListeners(),this.scene.sys.updateList.remove(this),this.clear(m,v),this.scene=void 0,this.children=void 0)}});p.exports=u}),94975:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(44603),c=t(26479);d.register("group",function(h){return new c(this.scene,null,h)})}),3385:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(26479),c=t(39429);c.register("group",function(h,r){return this.updateList.add(new d(this.scene,h,r))})}),88571:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(95643),r=t(59819),n=new d({Extends:h,Mixins:[c.Alpha,c.BlendMode,c.Depth,c.Flip,c.GetBounds,c.Mask,c.Origin,c.Pipeline,c.PostPipeline,c.ScrollFactor,c.Size,c.TextureCrop,c.Tint,c.Transform,c.Visible,r],initialize:function(s,o,i,a,l){h.call(this,s,"Image"),this._crop=this.resetCropObject(),this.setTexture(a,l),this.setPosition(o,i),this.setSizeToFrame(),this.setOriginFromFrame(),this.initPipeline(),this.initPostPipeline(!0)}});p.exports=n}),40652:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c.addToRenderList(d),t.batchSprite(d,d.frame,c,h)};p.exports=S}),82459:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(44603),h=t(23568),r=t(88571);c.register("image",function(n,e){n===void 0&&(n={});var s=h(n,"key",null),o=h(n,"frame",null),i=new r(this.scene,0,0,s,o);return e!==void 0&&(n.add=e),d(this.scene,i,n),i})}),2117:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(88571),c=t(39429);c.register("image",function(h,r,n,e){return this.displayList.add(new d(this.scene,h,r,n,e))})}),59819:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(99517),h=t(40652),p.exports={renderWebGL:c,renderCanvas:h}}),99517:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c,h){c.addToRenderList(d),this.pipeline.batchSprite(d,c,h)};p.exports=S}),77856:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d={Events:t(51708),DisplayList:t(8050),GameObjectCreator:t(44603),GameObjectFactory:t(39429),UpdateList:t(45027),Components:t(31401),GetCalcMatrix:t(91296),BuildGameObject:t(25305),BuildGameObjectAnimation:t(13059),GameObject:t(95643),BitmapText:t(22186),Blitter:t(6107),Bob:t(46590),Container:t(31559),DOMElement:t(3069),DynamicBitmapText:t(2638),Extern:t(42421),Graphics:t(43831),Group:t(26479),Image:t(88571),Layer:t(93595),Particles:t(18404),PathFollower:t(1159),RenderTexture:t(591),RetroFont:t(196),Rope:t(77757),Sprite:t(68287),Text:t(50171),GetTextSize:t(14220),MeasureText:t(79557),TextStyle:t(35762),TileSprite:t(20839),Zone:t(41481),Video:t(18471),Shape:t(17803),Arc:t(23629),Curve:t(89),Ellipse:t(19921),Grid:t(30479),IsoBox:t(61475),IsoTriangle:t(16933),Line:t(57847),Polygon:t(24949),Rectangle:t(74561),Star:t(55911),Triangle:t(36931),Factories:{Blitter:t(12709),Container:t(24961),DOMElement:t(2611),DynamicBitmapText:t(72566),Extern:t(56315),Graphics:t(1201),Group:t(3385),Image:t(2117),Layer:t(20005),Particles:t(676),PathFollower:t(90145),RenderTexture:t(60505),Rope:t(96819),Sprite:t(46409),StaticBitmapText:t(34914),Text:t(68005),TileSprite:t(91681),Zone:t(84175),Video:t(89025),Arc:t(42563),Curve:t(40511),Ellipse:t(1543),Grid:t(34137),IsoBox:t(3933),IsoTriangle:t(49803),Line:t(2481),Polygon:t(64827),Rectangle:t(87959),Star:t(93697),Triangle:t(45245)},Creators:{Blitter:t(9403),Container:t(77143),DynamicBitmapText:t(11164),Graphics:t(87079),Group:t(94975),Image:t(82459),Layer:t(25179),Particles:t(92730),RenderTexture:t(34495),Rope:t(26209),Sprite:t(15567),StaticBitmapText:t(57336),Text:t(71259),TileSprite:t(14167),Zone:t(95261),Video:t(11511)}};d.Shader=t(20071),d.Mesh=t(4703),d.NineSlice=t(28103),d.PointLight=t(80321),d.Plane=t(33663),d.Factories.Shader=t(74177),d.Factories.Mesh=t(9225),d.Factories.NineSlice=t(47521),d.Factories.PointLight=t(71255),d.Factories.Plane=t(30985),d.Creators.Shader=t(54935),d.Creators.Mesh=t(20527),d.Creators.NineSlice=t(28279),d.Creators.PointLight=t(39829),d.Creators.Plane=t(56015),d.Light=t(41432),d.LightsManager=t(61356),d.LightsPlugin=t(88992),p.exports=d}),93595:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(10312),c=t(83419),h=t(31401),r=t(53774),n=t(45893),e=t(50792),s=t(51708),o=t(73162),i=t(33963),a=t(44594),l=t(19186),f=new c({Extends:o,Mixins:[h.AlphaSingle,h.BlendMode,h.Depth,h.Mask,h.PostPipeline,h.Visible,e,i],initialize:function(v,m){o.call(this,v),e.call(this),this.scene=v,this.displayList=null,this.type="Layer",this.state=0,this.parentContainer=null,this.name="",this.active=!0,this.tabIndex=-1,this.data=null,this.renderFlags=15,this.cameraFilter=0,this.input=null,this.body=null,this.ignoreDestroy=!1,this.systems=v.sys,this.events=v.sys.events,this.sortChildrenFlag=!1,this.addCallback=this.addChildCallback,this.removeCallback=this.removeChildCallback,this.initPostPipeline(),this.clearAlpha(),this.setBlendMode(d.SKIP_CHECK),m&&this.add(m),v.sys.queueDepthSort()},setActive:function(u){return this.active=u,this},setName:function(u){return this.name=u,this},setState:function(u){return this.state=u,this},setDataEnabled:function(){return this.data||(this.data=new n(this)),this},setData:function(u,v){return this.data||(this.data=new n(this)),this.data.set(u,v),this},incData:function(u,v){return this.data||(this.data=new n(this)),this.data.inc(u,v),this},toggleData:function(u){return this.data||(this.data=new n(this)),this.data.toggle(u),this},getData:function(u){return this.data||(this.data=new n(this)),this.data.get(u)},setInteractive:function(){return this},disableInteractive:function(){return this},removeInteractive:function(){return this},addedToScene:function(){},removedFromScene:function(){},update:function(){},toJSON:function(){return r(this)},willRender:function(u){return!(this.renderFlags!==15||this.list.length===0||this.cameraFilter!==0&&this.cameraFilter&u.id)},getIndexList:function(){for(var u=this,v=this.parentContainer,m=[];v&&(m.unshift(v.getIndex(u)),u=v,v.parentContainer);)v=v.parentContainer;return m.unshift(this.displayList.getIndex(u)),m},addChildCallback:function(u){var v=u.displayList;v&&v!==this&&u.removeFromDisplayList(),u.displayList||(this.queueDepthSort(),u.displayList=this,u.emit(s.ADDED_TO_SCENE,u,this.scene),this.events.emit(a.ADDED_TO_SCENE,u,this.scene))},removeChildCallback:function(u){this.queueDepthSort(),u.displayList=null,u.emit(s.REMOVED_FROM_SCENE,u,this.scene),this.events.emit(a.REMOVED_FROM_SCENE,u,this.scene)},queueDepthSort:function(){this.sortChildrenFlag=!0},depthSort:function(){this.sortChildrenFlag&&(l(this.list,this.sortByDepth),this.sortChildrenFlag=!1)},sortByDepth:function(u,v){return u._depth-v._depth},getChildren:function(){return this.list},addToDisplayList:function(u){return u===void 0&&(u=this.scene.sys.displayList),this.displayList&&this.displayList!==u&&this.removeFromDisplayList(),u.exists(this)||(this.displayList=u,u.add(this,!0),u.queueDepthSort(),this.emit(s.ADDED_TO_SCENE,this,this.scene),u.events.emit(a.ADDED_TO_SCENE,this,this.scene)),this},removeFromDisplayList:function(){var u=this.displayList||this.scene.sys.displayList;return u.exists(this)&&(u.remove(this,!0),u.queueDepthSort(),this.displayList=null,this.emit(s.REMOVED_FROM_SCENE,this,this.scene),u.events.emit(a.REMOVED_FROM_SCENE,this,this.scene)),this},getDisplayList:function(){var u=null;return this.parentContainer?u=this.parentContainer.list:this.displayList&&(u=this.displayList.list),u},destroy:function(u){if(!(!this.scene||this.ignoreDestroy)){this.emit(s.DESTROY,this);for(var v=this.list;v.length;)v[0].destroy(u);this.removeAllListeners(),this.resetPostPipeline(!0),this.displayList&&(this.displayList.remove(this,!0,!1),this.displayList.queueDepthSort()),this.data&&(this.data.destroy(),this.data=void 0),this.active=!1,this.visible=!1,this.list=void 0,this.scene=void 0,this.displayList=void 0,this.systems=void 0,this.events=void 0}}});p.exports=f}),2956:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){var h=d.list;if(h.length!==0){d.depthSort();var r=d.blendMode!==-1;r||t.setBlendMode(0);var n=d._alpha;d.mask&&d.mask.preRenderCanvas(t,null,c);for(var e=0;e<h.length;e++){var s=h[e];if(s.willRender(c)){var o=s.alpha;!r&&s.blendMode!==t.currentBlendMode&&t.setBlendMode(s.blendMode),s.setAlpha(o*n),s.renderCanvas(t,s,c),s.setAlpha(o)}}d.mask&&d.mask.postRenderCanvas(t)}};p.exports=S}),25179:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(93595),h=t(44603),r=t(23568);h.register("layer",function(n,e){n===void 0&&(n={});var s=r(n,"children",null),o=new c(this.scene,s);return e!==void 0&&(n.add=e),d(this.scene,o,n),o})}),20005:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(93595),c=t(39429);c.register("layer",function(h){return this.displayList.add(new d(this.scene,h))})}),33963:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(15869),h=t(2956),p.exports={renderWebGL:c,renderCanvas:h}}),15869:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(t,d,c){var h=d.list,r=h.length;if(r!==0){d.depthSort(),t.pipelines.preBatch(d);var n=d.blendMode!==-1;n||t.setBlendMode(0);for(var e=d.alpha,s=0;s<r;s++){var o=h[s];if(o.willRender(c)){var i,a,l,f;if(o.alphaTopLeft!==void 0)i=o.alphaTopLeft,a=o.alphaTopRight,l=o.alphaBottomLeft,f=o.alphaBottomRight;else{var u=o.alpha;i=u,a=u,l=u,f=u}!n&&o.blendMode!==t.currentBlendMode&&t.setBlendMode(o.blendMode);var v=o.mask;v&&v.preRenderWebGL(t,o,c);var m=o.type;m!==t.currentType&&(t.newType=!0,t.currentType=m),t.nextTypeMatch=s<r-1?h[s+1].type===t.currentType:!1,o.setAlpha(i*e,a*e,l*e,f*e),o.renderWebGL(t,o,c),o.setAlpha(i,a,l,f),v&&v.postRenderWebGL(t,c),t.newType=!1}}t.pipelines.postBatch(d)}};p.exports=S}),41432:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(96503),c=t(83419),h=t(31401),r=t(51767),n=t(70554),e=new c({Extends:d,Mixins:[h.Origin,h.ScrollFactor,h.Visible],initialize:function(o,i,a,l,f,u,v){d.call(this,o,i,a),this.color=new r(l,f,u),this.intensity=v,this.renderFlags=15,this.cameraFilter=0,this.setScrollFactor(1,1),this.setOrigin(),this.setDisplayOrigin(a)},displayWidth:{get:function(){return this.diameter},set:function(s){this.diameter=s}},displayHeight:{get:function(){return this.diameter},set:function(s){this.diameter=s}},width:{get:function(){return this.diameter},set:function(s){this.diameter=s}},height:{get:function(){return this.diameter},set:function(s){this.diameter=s}},willRender:function(s){return!(e.RENDER_MASK!==this.renderFlags||this.cameraFilter!==0&&this.cameraFilter&s.id)},setColor:function(s){var o=n.getFloatsFromUintRGB(s);return this.color.set(o[0],o[1],o[2]),this},setIntensity:function(s){return this.intensity=s,this},setRadius:function(s){return this.radius=s,this}});e.RENDER_MASK=15,p.exports=e}),61356:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(81491),c=t(83419),h=t(20339),r=t(41432),n=t(80321),e=t(51767),s=t(19133),o=t(19186),i=t(70554),a=new c({initialize:function(){this.lights=[],this.ambientColor=new e(.1,.1,.1),this.active=!1,this.maxLights=-1,this.visibleLights=0},addPointLight:function(l,f,u,v,m,x){return this.systems.displayList.add(new n(this.scene,l,f,u,v,m,x))},enable:function(){return this.maxLights===-1&&(this.maxLights=this.systems.renderer.config.maxLights),this.active=!0,this},disable:function(){return this.active=!1,this},getLights:function(l){for(var f=this.lights,u=l.worldView,v=[],m=0;m<f.length;m++){var x=f[m];x.willRender(l)&&d(x,u)&&v.push({light:x,distance:h(x.x,x.y,u.centerX,u.centerY)})}return v.length>this.maxLights&&(o(v,this.sortByDistance),v=v.slice(0,this.maxLights)),this.visibleLights=v.length,v},sortByDistance:function(l,f){return l.distance>=f.distance},setAmbientColor:function(l){var f=i.getFloatsFromUintRGB(l);return this.ambientColor.set(f[0],f[1],f[2]),this},getMaxVisibleLights:function(){return this.maxLights},getLightCount:function(){return this.lights.length},addLight:function(l,f,u,v,m){l===void 0&&(l=0),f===void 0&&(f=0),u===void 0&&(u=128),v===void 0&&(v=16777215),m===void 0&&(m=1);var x=i.getFloatsFromUintRGB(v),g=new r(l,f,u,x[0],x[1],x[2],m);return this.lights.push(g),g},removeLight:function(l){var f=this.lights.indexOf(l);return f>=0&&s(this.lights,f),this},shutdown:function(){this.lights.length=0},destroy:function(){this.shutdown()}});p.exports=a}),88992:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(61356),h=t(37277),r=t(44594),n=new d({Extends:c,initialize:function(s){this.scene=s,this.systems=s.sys,s.sys.settings.isBooted||s.sys.events.once(r.BOOT,this.boot,this),c.call(this)},boot:function(){var e=this.systems.events;e.on(r.SHUTDOWN,this.shutdown,this),e.on(r.DESTROY,this.destroy,this)},destroy:function(){this.shutdown(),this.scene=void 0,this.systems=void 0}});h.register("LightsPlugin",n,"lights"),p.exports=n}),4703:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(39506),r=t(83997),n=t(95643),e=t(34684),s=t(92515),o=t(91296),i=t(37867),a=t(29807),l=t(43396),f=t(19186),u=t(25836),v=t(39318),m=new d({Extends:n,Mixins:[c.AlphaSingle,c.BlendMode,c.Depth,c.Mask,c.Pipeline,c.PostPipeline,c.ScrollFactor,c.Size,c.Texture,c.Transform,c.Visible,a],initialize:function(g,y,T,C,E,A,P,M,R,F,w,I){y===void 0&&(y=0),T===void 0&&(T=0),C===void 0&&(C="__WHITE"),n.call(this,g,"Mesh"),this.faces=[],this.vertices=[],this.tintFill=!1,this.debugCallback=null,this.debugGraphic=null,this.hideCCW=!0,this.modelPosition=new u,this.modelScale=new u(1,1,1),this.modelRotation=new u,this.dirtyCache=[0,0,0,0,0,0,0,0,0,0,0,0],this.transformMatrix=new i,this.viewPosition=new u,this.viewMatrix=new i,this.projectionMatrix=new i,this.totalRendered=0,this.totalFrame=0,this.ignoreDirtyCache=!1,this.fov,this.displayOriginX=0,this.displayOriginY=0;var U=g.sys.renderer;this.setPosition(y,T),this.setTexture(C,E),this.setSize(U.width,U.height),this.initPipeline(),this.initPostPipeline(),this.setPerspective(U.width,U.height),A&&this.addVertices(A,P,M,R,F,w,I)},addedToScene:function(){this.scene.sys.updateList.add(this)},removedFromScene:function(){this.scene.sys.updateList.remove(this)},panX:function(x){return this.viewPosition.addScale(u.LEFT,x),this.dirtyCache[10]=1,this},panY:function(x){return this.viewPosition.y+=u.DOWN.y*x,this.dirtyCache[10]=1,this},panZ:function(x){return this.viewPosition.z+=x,this.dirtyCache[10]=1,this},setPerspective:function(x,g,y,T,C){return y===void 0&&(y=45),T===void 0&&(T=.01),C===void 0&&(C=1e3),this.fov=y,this.projectionMatrix.perspective(h(y),x/g,T,C),this.dirtyCache[10]=1,this.dirtyCache[11]=0,this},setOrtho:function(x,g,y,T){return x===void 0&&(x=this.scene.sys.renderer.getAspectRatio()),g===void 0&&(g=1),y===void 0&&(y=-1e3),T===void 0&&(T=1e3),this.fov=0,this.projectionMatrix.ortho(-x,x,-g,g,y,T),this.dirtyCache[10]=1,this.dirtyCache[11]=1,this},clear:function(){return this.faces.forEach(function(x){x.destroy()}),this.faces=[],this.vertices=[],this},addVerticesFromObj:function(x,g,y,T,C,E,A,P,M){var R=this.scene.sys.cache.obj.get(x),F;return R&&(F=e(R,this,g,y,T,C,E,A,P,M)),(!F||F.verts.length===0)&&console.warn("Mesh.addVerticesFromObj data empty:",x),this},sortByDepth:function(x,g){return x.depth-g.depth},depthSort:function(){return f(this.faces,this.sortByDepth),this},addVertex:function(x,g,y,T,C,E,A){var P=new v(x,g,y,T,C,E,A);return this.vertices.push(P),P},addFace:function(x,g,y){var T=new r(x,g,y);return this.faces.push(T),this.dirtyCache[9]=-1,T},addVertices:function(x,g,y,T,C,E,A){var P=s(x,g,y,T,C,E,A);return P?(this.faces=this.faces.concat(P.faces),this.vertices=this.vertices.concat(P.vertices)):console.warn("Mesh.addVertices data empty or invalid"),this.dirtyCache[9]=-1,this},getFaceCount:function(){return this.faces.length},getVertexCount:function(){return this.vertices.length},getFace:function(x){return this.faces[x]},hasFaceAt:function(x,g,y){y===void 0&&(y=this.scene.sys.cameras.main);for(var T=o(this,y).calc,C=this.faces,E=0;E<C.length;E++){var A=C[E];if(A.contains(x,g,T))return!0}return!1},getFaceAt:function(x,g,y){y===void 0&&(y=this.scene.sys.cameras.main);for(var T=o(this,y).calc,C=this.faces,E=[],A=0;A<C.length;A++){var P=C[A];P.contains(x,g,T)&&E.push(P)}return f(E,this.sortByDepth)},setDebug:function(x,g){return this.debugGraphic=x,!x&&!g?this.debugCallback=null:g?this.debugCallback=g:this.debugCallback=this.renderDebug,this},isDirty:function(){var x=this.modelPosition,g=this.modelRotation,y=this.modelScale,T=this.dirtyCache,C=x.x,E=x.y,A=x.z,P=g.x,M=g.y,R=g.z,F=y.x,w=y.y,I=y.z,U=this.getFaceCount(),N=T[0],D=T[1],B=T[2],L=T[3],G=T[4],O=T[5],z=T[6],X=T[7],V=T[8],b=T[9];return T[0]=C,T[1]=E,T[2]=A,T[3]=P,T[4]=M,T[5]=R,T[6]=F,T[7]=w,T[8]=I,T[9]=U,N!==C||D!==E||B!==A||L!==P||G!==M||O!==R||z!==F||X!==w||V!==I||b!==U},preUpdate:function(){this.totalRendered=this.totalFrame,this.totalFrame=0;var x=this.dirtyCache;if(!(!this.ignoreDirtyCache&&!x[10]&&!this.isDirty())){var g=this.width,y=this.height,T=this.viewMatrix,C=this.viewPosition;x[10]&&(T.identity(),T.translate(C),T.invert(),x[10]=0);var E=this.transformMatrix;E.setWorldMatrix(this.modelRotation,this.modelPosition,this.modelScale,this.viewMatrix,this.projectionMatrix);for(var A=C.z,P=this.faces,M=0;M<P.length;M++)P[M].transformCoordinatesLocal(E,g,y,A);this.depthSort()}},renderDebug:function(x,g){for(var y=x.debugGraphic,T=0;T<g.length;T++){var C=g[T],E=C.vertex1.tx,A=C.vertex1.ty,P=C.vertex2.tx,M=C.vertex2.ty,R=C.vertex3.tx,F=C.vertex3.ty;y.strokeTriangle(E,A,P,M,R,F)}},preDestroy:function(){this.clear(),this.debugCallback=null,this.debugGraphic=null},clearTint:function(){return this.setTint()},setInteractive:function(x){x===void 0&&(x={});var g=function(y,T,C){for(var E=this.faces,A=0;A<E.length;A++){var P=E[A];if(P.contains(T,C))return!0}return!1}.bind(this);return this.scene.sys.input.enable(this,x,g),this},setTint:function(x){x===void 0&&(x=16777215);for(var g=this.vertices,y=0;y<g.length;y++)g[y].color=x;return this},uvScroll:function(x,g){for(var y=this.faces,T=0;T<y.length;T++)y[T].scrollUV(x,g);return this},uvScale:function(x,g){for(var y=this.faces,T=0;T<y.length;T++)y[T].scaleUV(x,g);return this},tint:{set:function(x){this.setTint(x)}},rotateX:{get:function(){return l(this.modelRotation.x)},set:function(x){this.modelRotation.x=h(x)}},rotateY:{get:function(){return l(this.modelRotation.y)},set:function(x){this.modelRotation.y=h(x)}},rotateZ:{get:function(){return l(this.modelRotation.z)},set:function(x){this.modelRotation.z=h(x)}}});p.exports=m}),36488:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var S=function(){};p.exports=S}),20527:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(44603),h=t(23568),r=t(35154),n=t(4703);c.register("mesh",function(e,s){e===void 0&&(e={});var o=h(e,"key",null),i=h(e,"frame",null),a=r(e,"vertices",[]),l=r(e,"uvs",[]),f=r(e,"indicies",[]),u=r(e,"containsZ",!1),v=r(e,"normals",[]),m=r(e,"colors",16777215),x=r(e,"alphas",1),g=new n(this.scene,0,0,o,i,a,l,f,u,v,m,x);return s!==void 0&&(e.add=s),d(this.scene,g,e),g})}),9225:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(4703),c=t(39429);c.register("mesh",function(h,r,n,e,s,o,i,a,l,f,u){return this.displayList.add(new d(this.scene,h,r,n,e,s,o,i,a,l,f,u))})}),29807:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(48833),h=t(36488),p.exports={renderWebGL:c,renderCanvas:h}}),48833:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(91296),c=function(h,r,n,e){var s=r.faces,o=s.length;if(o!==0){n.addToRenderList(r);var i=h.pipelines.set(r.pipeline,r),a=d(r,n,e).calc;h.pipelines.preBatch(r);for(var l=i.setGameObject(r),f=i.vertexViewF32,u=i.vertexViewU32,v=i.vertexCount*i.currentShader.vertexComponentCount-1,m=r.tintFill,x=[],g=r.debugCallback,y=a.a,T=a.b,C=a.c,E=a.d,A=a.e,P=a.f,M=r.viewPosition.z,R=r.hideCCW,F=n.roundPixels,w=n.alpha*r.alpha,I=0,U=0;U<o;U++){var N=s[U];N.isInView(n,R,M,w,y,T,C,E,A,P,F)&&(i.shouldFlush(3)&&(i.flush(),l=i.setGameObject(r),v=i.vertexCount*i.currentShader.vertexComponentCount-1),v=N.load(f,u,v,l,m),I++,i.vertexCount+=3,i.currentBatch.count=i.vertexCount-i.currentBatch.start,g&&x.push(N))}r.totalFrame+=I,g&&g.call(r,r,x),h.pipelines.postBatch(r)}};p.exports=c}),28103:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(95643),r=t(78023),n=t(39318),e=new d({Extends:h,Mixins:[c.AlphaSingle,c.BlendMode,c.Depth,c.GetBounds,c.Mask,c.Origin,c.Pipeline,c.PostPipeline,c.ScrollFactor,c.Texture,c.Transform,c.Visible,r],initialize:function(o,i,a,l,f,u,v,m,x,g,y){h.call(this,o,"NineSlice"),this._width,this._height,this._originX=.5,this._originY=.5,this._sizeComponent=!0,this.vertices=[],this.leftWidth,this.rightWidth,this.topHeight,this.bottomHeight,this.tint=16777215,this.tintFill=!1;var T=o.textures.getFrame(l,f);this.is3Slice=!g&&!y,T&&T.scale9&&(this.is3Slice=T.is3Slice);for(var C=this.is3Slice?18:54,E=0;E<C;E++)this.vertices.push(new n);this.setPosition(i,a),this.setTexture(l,f),this.setSlices(u,v,m,x,g,y,!1),this.updateDisplayOrigin(),this.initPipeline(),this.initPostPipeline()},setSlices:function(s,o,i,a,l,f,u){i===void 0&&(i=10),a===void 0&&(a=10),l===void 0&&(l=0),f===void 0&&(f=0),u===void 0&&(u=!1);var v=this.frame,m=!1;if(this.is3Slice&&u&&l!==0&&f!==0&&(m=!0),m)console.warn("Cannot change 9 slice to 3 slice");else{if(v&&v.scale9&&!u){var x=v.data.scale9Borders,g=x.x,y=x.y;i=g,a=v.width-x.w-g,l=y,f=v.height-x.h-y,s===void 0&&(s=v.width),o===void 0&&(o=v.height)}else s===void 0&&(s=256),o===void 0&&(o=256);this._width=s,this._height=o,this.leftWidth=i,this.rightWidth=a,this.topHeight=l,this.bottomHeight=f,this.is3Slice&&(o=v.height,this._height=o,this.topHeight=o,this.bottomHeight=0),this.updateVertices(),this.updateUVs()}return this},updateUVs:function(){var s=this.leftWidth,o=this.rightWidth,i=this.topHeight,a=this.bottomHeight,l=this.frame.width,f=this.frame.height;this.updateQuadUVs(0,0,0,s/l,i/f),this.updateQuadUVs(6,s/l,0,1-o/l,i/f),this.updateQuadUVs(12,1-o/l,0,1,i/f),this.is3Slice||(this.updateQuadUVs(18,0,i/f,s/l,1-a/f),this.updateQuadUVs(24,s/l,i/f,1-o/l,1-a/f),this.updateQuadUVs(30,1-o/l,i/f,1,1-a/f),this.updateQuadUVs(36,0,1-a/f,s/l,1),this.updateQuadUVs(42,s/l,1-a/f,1-o/l,1),this.updateQuadUVs(48,1-o/l,1-a/f,1,1))},updateVertices:function(){var s=this.leftWidth,o=this.rightWidth,i=this.topHeight,a=this.bottomHeight,l=this.width,f=this.height;this.updateQuad(0,-.5,.5,-.5+s/l,.5-i/f),this.updateQuad(6,-.5+s/l,.5,.5-o/l,.5-i/f),this.updateQuad(12,.5-o/l,.5,.5,.5-i/f),this.is3Slice||(this.updateQuad(18,-.5,.5-i/f,-.5+s/l,-.5+a/f),this.updateQuad(24,-.5+s/l,.5-i/f,.5-o/l,-.5+a/f),this.updateQuad(30,.5-o/l,.5-i/f,.5,-.5+a/f),this.updateQuad(36,-.5,-.5+a/f,-.5+s/l,-.5),this.updateQuad(42,-.5+s/l,-.5+a/f,.5-o/l,-.5),this.updateQuad(48,.5-o/l,-.5+a/f,.5,-.5))},updateQuad:function(s,o,i,a,l){var f=this.width,u=this.height,v=this.originX,m=this.originY,x=this.vertices;x[s+0].resize(o,i,f,u,v,m),x[s+1].resize(o,l,f,u,v,m),x[s+2].resize(a,i,f,u,v,m),x[s+3].resize(o,l,f,u,v,m),x[s+4].resize(a,l,f,u,v,m),x[s+5].resize(a,i,f,u,v,m)},updateQuadUVs:function(s,o,i,a,l){var f=this.vertices,u=this.frame,v=u.u0,m=u.v0,x=u.u1,g=u.v1;if(v!==0||x!==1){var y=x-v;o=v+o*y,a=v+a*y}if(m!==0||g!==1){var T=g-m;i=m+i*T,l=m+l*T}f[s+0].setUVs(o,i),f[s+1].setUVs(o,l),f[s+2].setUVs(a,i),f[s+3].setUVs(o,l),f[s+4].setUVs(a,l),f[s+5].setUVs(a,i)},clearTint:function(){return this.setTint(16777215),this},setTint:function(s){return s===void 0&&(s=16777215),this.tint=s,this.tintFill=!1,this},setTintFill:function(s){return this.setTint(s),this.tintFill=!0,this},isTinted:{get:function(){return this.tint!==16777215}},width:{get:function(){return this._width},set:function(s){this._width=Math.max(s,this.leftWidth+this.rightWidth),this.updateVertices()}},height:{get:function(){return this._height},set:function(s){this.is3Slice||(this._height=Math.max(s,this.topHeight+this.bottomHeight),this.updateVertices())}},displayWidth:{get:function(){return this.scaleX*this.width},set:function(s){this.scaleX=s/this.width}},displayHeight:{get:function(){return this.scaleY*this.height},set:function(s){this.scaleY=s/this.height}},setSize:function(s,o){this.width=s,this.height=o,this.updateDisplayOrigin();var i=this.input;return i&&!i.customHitArea&&(i.hitArea.width=this.width,i.hitArea.height=this.height),this},setDisplaySize:function(s,o){return this.displayWidth=s,this.displayHeight=o,this},originX:{get:function(){return this._originX},set:function(s){this._originX=s,this.updateVertices()}},originY:{get:function(){return this._originY},set:function(s){this._originY=s,this.updateVertices()}},setOrigin:function(s,o){return s===void 0&&(s=.5),o===void 0&&(o=s),this._originX=s,this._originY=o,this.updateVertices(),this.updateDisplayOrigin()},setSizeToFrame:function(){if(this.is3Slice){var s=this.frame.height;this._height=s,this.topHeight=s,this.bottomHeight=0}return this.updateUVs(),this},preDestroy:function(){this.vertices=[]}});p.exports=e}),28279:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(44603),h=t(23568),r=t(35154),n=t(28103);c.register("nineslice",function(e,s){e===void 0&&(e={});var o=h(e,"key",null),i=h(e,"frame",null),a=r(e,"width",256),l=r(e,"height",256),f=r(e,"leftWidth",10),u=r(e,"rightWidth",10),v=r(e,"topHeight",0),m=r(e,"bottomHeight",0),x=new n(this.scene,0,0,o,i,a,l,f,u,v,m);return s!==void 0&&(e.add=s),d(this.scene,x,e),x})}),47521:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(28103),c=t(39429);c.register("nineslice",function(h,r,n,e,s,o,i,a,l,f){return this.displayList.add(new d(this.scene,h,r,n,e,s,o,i,a,l,f))})}),78023:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(52230),p.exports={renderWebGL:c,renderCanvas:h}}),52230:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(91296),c=t(70554),h=function(r,n,e,s){var o=n.vertices,i=o.length;if(i!==0){e.addToRenderList(n);var a=r.pipelines.set(n.pipeline,n),l=d(n,e,s,!1).calc;r.pipelines.preBatch(n);var f=a.setGameObject(n),u=a.vertexViewF32,v=a.vertexViewU32,m=a.vertexCount*a.currentShader.vertexComponentCount-1,x=e.roundPixels,g=n.tintFill,y=e.alpha*n.alpha,T=c.getTintAppendFloatAlpha(n.tint,y),C=a.vertexAvailable(),E=-1;C<i&&(E=C);for(var A=0;A<i;A++){var P=o[A];A===E&&(a.flush(),f=a.setGameObject(n),m=0),u[++m]=l.getXRound(P.vx,P.vy,x),u[++m]=l.getYRound(P.vx,P.vy,x),u[++m]=P.u,u[++m]=P.v,u[++m]=f,u[++m]=g,v[++m]=T,a.vertexCount++,a.currentBatch.count=a.vertexCount-a.currentBatch.start}r.pipelines.postBatch(n)}};p.exports=h}),76472:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(44777),h=t(37589),r=t(6113),n=t(91389),e=t(90664),s=new d({Extends:c,initialize:function(i){c.call(this,i,null,!1),this.active=!1,this.easeName="Linear",this.r=[],this.g=[],this.b=[]},getMethod:function(){return this.propertyValue===null?0:9},setMethods:function(){var o=this.propertyValue,i=o,a=this.defaultEmit,l=this.defaultUpdate;if(this.method===9){this.start=o[0],this.ease=r("Linear"),this.interpolation=n("linear"),a=this.easedValueEmit,l=this.easeValueUpdate,i=o[0],this.active=!0,this.r.length=0,this.g.length=0,this.b.length=0;for(var f=0;f<o.length;f++){var u=e(o[f]);this.r.push(u.r),this.g.push(u.g),this.b.push(u.b)}}return this.onEmit=a,this.onUpdate=l,this.current=i,this},setEase:function(o){this.easeName=o,this.ease=r(o)},easedValueEmit:function(){return this.current=this.start,this.start},easeValueUpdate:function(o,i,a){var l=this.ease(a),f=this.interpolation(this.r,l),u=this.interpolation(this.g,l),v=this.interpolation(this.b,l),m=h(f,u,v);return this.current=m,m}});p.exports=s}),44777:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(30976),c=t(45319),h=t(83419),r=t(99472),n=t(6113),e=t(95540),s=t(91389),o=t(77720),i=t(15994),a=new h({initialize:function(f,u,v){v===void 0&&(v=!1),this.propertyKey=f,this.propertyValue=u,this.defaultValue=u,this.steps=0,this.counter=0,this.yoyo=!1,this.direction=0,this.start=0,this.current=0,this.end=0,this.ease=null,this.interpolation=null,this.emitOnly=v,this.onEmit=this.defaultEmit,this.onUpdate=this.defaultUpdate,this.active=!0,this.method=0,this._onEmit,this._onUpdate},loadConfig:function(l,f){l===void 0&&(l={}),f&&(this.propertyKey=f),this.propertyValue=e(l,this.propertyKey,this.defaultValue),this.method=this.getMethod(),this.setMethods(),this.emitOnly&&(this.onUpdate=this.defaultUpdate)},toJSON:function(){return JSON.stringify(this.propertyValue)},onChange:function(l){var f;switch(this.method){case 1:case 3:case 8:f=l;break;case 2:this.propertyValue.indexOf(l)>=0&&(f=l);break;case 4:var u=(this.end-this.start)/this.steps;f=o(l,u),this.counter=f;break;case 5:case 6:case 7:f=c(l,this.start,this.end);break;case 9:f=this.start[0];break}return this.current=f,this},getMethod:function(){var l=this.propertyValue;if(l===null)return 0;var f=typeof l;if(f==="number")return 1;if(Array.isArray(l))return 2;if(f==="function")return 3;if(f==="object"){if(this.hasBoth(l,"start","end"))return this.has(l,"steps")?4:5;if(this.hasBoth(l,"min","max"))return 6;if(this.has(l,"random"))return 7;if(this.hasEither(l,"onEmit","onUpdate"))return 8;if(this.hasEither(l,"values","interpolation"))return 9}return 0},setMethods:function(){var l=this.propertyValue,f=l,u=this.defaultEmit,v=this.defaultUpdate;switch(this.method){case 1:u=this.staticValueEmit;break;case 2:u=this.randomStaticValueEmit,f=l[0];break;case 3:this._onEmit=l,u=this.proxyEmit,f=this.defaultValue;break;case 4:this.start=l.start,this.end=l.end,this.steps=l.steps,this.counter=this.start,this.yoyo=this.has(l,"yoyo")?l.yoyo:!1,this.direction=0,u=this.steppedEmit,f=this.start;break;case 5:this.start=l.start,this.end=l.end;var m=this.has(l,"ease")?l.ease:"Linear";this.ease=n(m,l.easeParams),u=this.has(l,"random")&&l.random?this.randomRangedValueEmit:this.easedValueEmit,v=this.easeValueUpdate,f=this.start;break;case 6:this.start=l.min,this.end=l.max,u=this.has(l,"int")&&l.int?this.randomRangedIntEmit:this.randomRangedValueEmit,f=this.start;break;case 7:var x=l.random;Array.isArray(x)&&(this.start=x[0],this.end=x[1]),u=this.randomRangedIntEmit,f=this.start;break;case 8:this._onEmit=this.has(l,"onEmit")?l.onEmit:this.defaultEmit,this._onUpdate=this.has(l,"onUpdate")?l.onUpdate:this.defaultUpdate,u=this.proxyEmit,v=this.proxyUpdate,f=this.defaultValue;break;case 9:this.start=l.values;var g=this.has(l,"ease")?l.ease:"Linear";this.ease=n(g,l.easeParams),this.interpolation=s(l.interpolation),u=this.easedValueEmit,v=this.easeValueUpdate,f=this.start[0];break}return this.onEmit=u,this.onUpdate=v,this.current=f,this},has:function(l,f){return l.hasOwnProperty(f)},hasBoth:function(l,f,u){return l.hasOwnProperty(f)&&l.hasOwnProperty(u)},hasEither:function(l,f,u){return l.hasOwnProperty(f)||l.hasOwnProperty(u)},defaultEmit:function(){return this.defaultValue},defaultUpdate:function(l,f,u,v){return v},proxyEmit:function(l,f,u){var v=this._onEmit(l,f,u);return this.current=v,v},proxyUpdate:function(l,f,u,v){var m=this._onUpdate(l,f,u,v);return this.current=m,m},staticValueEmit:function(){return this.current},staticValueUpdate:function(){return this.current},randomStaticValueEmit:function(){var l=Math.floor(Math.random()*this.propertyValue.length);return this.current=this.propertyValue[l],this.current},randomRangedValueEmit:function(l,f){var u=r(this.start,this.end);return l&&l.data[f]&&(l.data[f].min=u,l.data[f].max=this.end),this.current=u,u},randomRangedIntEmit:function(l,f){var u=d(this.start,this.end);return l&&l.data[f]&&(l.data[f].min=u,l.data[f].max=this.end),this.current=u,u},steppedEmit:function(){var l=this.counter,f=l,u=(this.end-this.start)/this.steps;if(this.yoyo){var v;this.direction===0?(f+=u,f>=this.end&&(v=f-this.end,f=this.end-v,this.direction=1)):(f-=u,f<=this.start&&(v=this.start-f,f=this.start+v,this.direction=0)),this.counter=f}else this.counter=i(f+u,this.start,this.end);return this.current=l,l},easedValueEmit:function(l,f){if(l&&l.data[f]){var u=l.data[f];u.min=this.start,u.max=this.end}return this.current=this.start,this.start},easeValueUpdate:function(l,f,u){var v=l.data[f],m,x=this.ease(u);return this.interpolation?m=this.interpolation(this.start,x):m=(v.max-v.min)*x+v.min,this.current=m,m},destroy:function(){this.propertyValue=null,this.defaultValue=null,this.ease=null,this.interpolation=null,this._onEmit=null,this._onUpdate=null}});p.exports=a}),24502:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(95540),h=t(20286),r=new d({Extends:h,initialize:function(e,s,o,i,a){if(typeof e=="object"){var l=e;e=c(l,"x",0),s=c(l,"y",0),o=c(l,"power",0),i=c(l,"epsilon",100),a=c(l,"gravity",50)}else e===void 0&&(e=0),s===void 0&&(s=0),o===void 0&&(o=0),i===void 0&&(i=100),a===void 0&&(a=50);h.call(this,e,s,!0),this._gravity=a,this._power=o*a,this._epsilon=i*i},update:function(n,e){var s=this.x-n.x,o=this.y-n.y,i=s*s+o*o;if(i!==0){var a=Math.sqrt(i);i<this._epsilon&&(i=this._epsilon);var l=this._power*e/(i*a)*100;n.velocityX+=s*l,n.velocityY+=o*l}},epsilon:{get:function(){return Math.sqrt(this._epsilon)},set:function(n){this._epsilon=n*n}},power:{get:function(){return this._power/this._gravity},set:function(n){this._power=n*this._gravity}},gravity:{get:function(){return this._gravity},set:function(n){var e=this.power;this._gravity=n,this.power=e}}});p.exports=r}),56480:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(9674),c=t(45319),h=t(83419),r=t(39506),n=t(87841),e=t(11520),s=t(26099),o=new h({initialize:function(a){this.emitter=a,this.texture=null,this.frame=null,this.x=0,this.y=0,this.worldPosition=new s,this.velocityX=0,this.velocityY=0,this.accelerationX=0,this.accelerationY=0,this.maxVelocityX=1e4,this.maxVelocityY=1e4,this.bounce=0,this.scaleX=1,this.scaleY=1,this.alpha=1,this.angle=0,this.rotation=0,this.tint=16777215,this.life=1e3,this.lifeCurrent=1e3,this.delayCurrent=0,this.holdCurrent=0,this.lifeT=0,this.data={tint:{min:16777215,max:16777215},alpha:{min:1,max:1},rotate:{min:0,max:0},scaleX:{min:1,max:1},scaleY:{min:1,max:1},x:{min:0,max:0},y:{min:0,max:0},accelerationX:{min:0,max:0},accelerationY:{min:0,max:0},maxVelocityX:{min:0,max:0},maxVelocityY:{min:0,max:0},moveToX:{min:0,max:0},moveToY:{min:0,max:0},bounce:{min:0,max:0}},this.isCropped=!1,this.scene=a.scene,this.anims=null,this.emitter.anims.length>0&&(this.anims=new d(this)),this.bounds=new n},emit:function(i,a,l,f,u,v){return this.emitter.emit(i,a,l,f,u,v)},isAlive:function(){return this.lifeCurrent>0},kill:function(){this.lifeCurrent=0},setPosition:function(i,a){i===void 0&&(i=0),a===void 0&&(a=0),this.x=i,this.y=a},fire:function(i,a){var l=this.emitter,f=l.ops,u=l.getAnim();if(u?this.anims.play(u):(this.frame=l.getFrame(),this.texture=this.frame.texture),!this.frame)throw new Error("Particle has no texture frame");if(l.getEmitZone(this),i===void 0?this.x+=f.x.onEmit(this,"x"):f.x.steps>0?this.x+=i+f.x.onEmit(this,"x"):this.x+=i,a===void 0?this.y+=f.y.onEmit(this,"y"):f.y.steps>0?this.y+=a+f.y.onEmit(this,"y"):this.y+=a,this.life=f.lifespan.onEmit(this,"lifespan"),this.lifeCurrent=this.life,this.lifeT=0,this.delayCurrent=f.delay.onEmit(this,"delay"),this.holdCurrent=f.hold.onEmit(this,"hold"),this.scaleX=f.scaleX.onEmit(this,"scaleX"),this.scaleY=f.scaleY.active?f.scaleY.onEmit(this,"scaleY"):this.scaleX,this.angle=f.rotate.onEmit(this,"rotate"),this.rotation=r(this.angle),l.worldMatrix.transformPoint(this.x,this.y,this.worldPosition),this.delayCurrent===0&&l.getDeathZone(this))return this.lifeCurrent=0,!1;var v=f.speedX.onEmit(this,"speedX"),m=f.speedY.active?f.speedY.onEmit(this,"speedY"):v;if(l.radial){var x=r(f.angle.onEmit(this,"angle"));this.velocityX=Math.cos(x)*Math.abs(v),this.velocityY=Math.sin(x)*Math.abs(m)}else if(l.moveTo){var g=f.moveToX.onEmit(this,"moveToX"),y=f.moveToY.onEmit(this,"moveToY"),T=this.life/1e3;this.velocityX=(g-this.x)/T,this.velocityY=(y-this.y)/T}else this.velocityX=v,this.velocityY=m;return l.acceleration&&(this.accelerationX=f.accelerationX.onEmit(this,"accelerationX"),this.accelerationY=f.accelerationY.onEmit(this,"accelerationY")),this.maxVelocityX=f.maxVelocityX.onEmit(this,"maxVelocityX"),this.maxVelocityY=f.maxVelocityY.onEmit(this,"maxVelocityY"),this.bounce=f.bounce.onEmit(this,"bounce"),this.alpha=f.alpha.onEmit(this,"alpha"),f.color.active?this.tint=f.color.onEmit(this,"tint"):this.tint=f.tint.onEmit(this,"tint"),!0},update:function(i,a,l){if(this.lifeCurrent<=0)return this.holdCurrent>0?(this.holdCurrent-=i,this.holdCurrent<=0):!0;if(this.delayCurrent>0)return this.delayCurrent-=i,!1;this.anims&&this.anims.update(0,i);var f=this.emitter,u=f.ops,v=1-this.lifeCurrent/this.life;if(this.lifeT=v,this.x=u.x.onUpdate(this,"x",v,this.x),this.y=u.y.onUpdate(this,"y",v,this.y),f.moveTo){var m=u.moveToX.onUpdate(this,"moveToX",v,f.moveToX),x=u.moveToY.onUpdate(this,"moveToY",v,f.moveToY),g=this.lifeCurrent/1e3;this.velocityX=(m-this.x)/g,this.velocityY=(x-this.y)/g}return this.computeVelocity(f,i,a,l,v),this.scaleX=u.scaleX.onUpdate(this,"scaleX",v,this.scaleX),u.scaleY.active?this.scaleY=u.scaleY.onUpdate(this,"scaleY",v,this.scaleY):this.scaleY=this.scaleX,this.angle=u.rotate.onUpdate(this,"rotate",v,this.angle),this.rotation=r(this.angle),f.getDeathZone(this)?(this.lifeCurrent=0,!0):(this.alpha=c(u.alpha.onUpdate(this,"alpha",v,this.alpha),0,1),u.color.active?this.tint=u.color.onUpdate(this,"color",v,this.tint):this.tint=u.tint.onUpdate(this,"tint",v,this.tint),this.lifeCurrent-=i,this.lifeCurrent<=0&&this.holdCurrent<=0)},computeVelocity:function(i,a,l,f,u){var v=i.ops,m=this.velocityX,x=this.velocityY,g=v.accelerationX.onUpdate(this,"accelerationX",u,this.accelerationX),y=v.accelerationY.onUpdate(this,"accelerationY",u,this.accelerationY),T=v.maxVelocityX.onUpdate(this,"maxVelocityX",u,this.maxVelocityX),C=v.maxVelocityY.onUpdate(this,"maxVelocityY",u,this.maxVelocityY);this.bounce=v.bounce.onUpdate(this,"bounce",u,this.bounce),m+=i.gravityX*l+g*l,x+=i.gravityY*l+y*l,m=c(m,-T,T),x=c(x,-C,C),this.velocityX=m,this.velocityY=x,this.x+=m*l,this.y+=x*l,i.worldMatrix.transformPoint(this.x,this.y,this.worldPosition);for(var E=0;E<f.length;E++){var A=f[E];A.active&&A.update(this,a,l,u)}},setSizeToFrame:function(){},getBounds:function(i){i===void 0&&(i=this.emitter.getWorldTransformMatrix());var a=Math.abs(i.scaleX)*this.scaleX,l=Math.abs(i.scaleY)*this.scaleY,f=this.x,u=this.y,v=this.rotation,m=this.frame.width*a/2,x=this.frame.height*l/2,g=this.bounds,y=new s(f-m,u-x),T=new s(f+m,u-x),C=new s(f-m,u+x),E=new s(f+m,u+x);return v!==0&&(e(y,f,u,v),e(T,f,u,v),e(C,f,u,v),e(E,f,u,v)),i.transformPoint(y.x,y.y,y),i.transformPoint(T.x,T.y,T),i.transformPoint(C.x,C.y,C),i.transformPoint(E.x,E.y,E),g.x=Math.min(y.x,T.x,C.x,E.x),g.y=Math.min(y.y,T.y,C.y,E.y),g.width=Math.max(y.x,T.x,C.x,E.x)-g.x,g.height=Math.max(y.y,T.y,C.y,E.y)-g.y,g},destroy:function(){this.anims&&this.anims.destroy(),this.anims=null,this.emitter=null,this.texture=null,this.frame=null,this.scene=null}});p.exports=o}),69601:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(20286),h=t(87841),r=new d({Extends:c,initialize:function(e,s,o,i,a,l,f,u){a===void 0&&(a=!0),l===void 0&&(l=!0),f===void 0&&(f=!0),u===void 0&&(u=!0),c.call(this,e,s,!0),this.bounds=new h(e,s,o,i),this.collideLeft=a,this.collideRight=l,this.collideTop=f,this.collideBottom=u},update:function(n){var e=this.bounds,s=-n.bounce,o=n.worldPosition;o.x<e.x&&this.collideLeft?(n.x+=e.x-o.x,n.velocityX*=s):o.x>e.right&&this.collideRight&&(n.x-=o.x-e.right,n.velocityX*=s),o.y<e.y&&this.collideTop?(n.y+=e.y-o.y,n.velocityY*=s):o.y>e.bottom&&this.collideBottom&&(n.y-=o.y-e.bottom,n.velocityY*=s)}});p.exports=r}),31600:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(53774),r=t(43459),n=t(26388),e=t(19909),s=t(76472),o=t(44777),i=t(20696),a=t(95643),l=t(95540),f=t(26546),u=t(24502),v=t(69036),m=t(1985),x=t(97022),g=t(86091),y=t(73162),T=t(20074),C=t(269),E=t(56480),A=t(69601),P=t(68875),M=t(87841),R=t(59996),F=t(72905),w=t(90668),I=t(19186),U=t(61340),N=t(26099),D=t(15994),B=["active","advance","blendMode","colorEase","deathCallback","deathCallbackScope","duration","emitCallback","emitCallbackScope","follow","frequency","gravityX","gravityY","maxAliveParticles","maxParticles","name","emitting","particleBringToTop","particleClass","radial","sortCallback","sortOrderAsc","sortProperty","stopAfter","tintFill","timeScale","trackVisible","visible"],L=["accelerationX","accelerationY","alpha","angle","bounce","color","delay","hold","lifespan","maxVelocityX","maxVelocityY","moveToX","moveToY","quantity","rotate","scaleX","scaleY","speedX","speedY","tint","x","y"],G=new d({Extends:a,Mixins:[c.AlphaSingle,c.BlendMode,c.Depth,c.Mask,c.Pipeline,c.PostPipeline,c.ScrollFactor,c.Texture,c.Transform,c.Visible,w],initialize:function(z,X,V,b,H){a.call(this,z,"ParticleEmitter"),this.particleClass=E,this.config=null,this.ops={accelerationX:new o("accelerationX",0),accelerationY:new o("accelerationY",0),alpha:new o("alpha",1),angle:new o("angle",{min:0,max:360},!0),bounce:new o("bounce",0),color:new s("color"),delay:new o("delay",0,!0),hold:new o("hold",0,!0),lifespan:new o("lifespan",1e3,!0),maxVelocityX:new o("maxVelocityX",1e4),maxVelocityY:new o("maxVelocityY",1e4),moveToX:new o("moveToX",0),moveToY:new o("moveToY",0),quantity:new o("quantity",1,!0),rotate:new o("rotate",0),scaleX:new o("scaleX",1),scaleY:new o("scaleY",1),speedX:new o("speedX",0,!0),speedY:new o("speedY",0,!0),tint:new o("tint",16777215),x:new o("x",0),y:new o("y",0)},this.radial=!0,this.gravityX=0,this.gravityY=0,this.acceleration=!1,this.moveTo=!1,this.emitCallback=null,this.emitCallbackScope=null,this.deathCallback=null,this.deathCallbackScope=null,this.maxParticles=0,this.maxAliveParticles=0,this.stopAfter=0,this.duration=0,this.frequency=0,this.emitting=!0,this.particleBringToTop=!0,this.timeScale=1,this.emitZones=[],this.deathZones=[],this.viewBounds=null,this.follow=null,this.followOffset=new N,this.trackVisible=!1,this.frames=[],this.randomFrame=!0,this.frameQuantity=1,this.anims=[],this.randomAnim=!0,this.animQuantity=1,this.dead=[],this.alive=[],this.counters=new Float32Array(10),this.skipping=!1,this.worldMatrix=new U,this.sortProperty="",this.sortOrderAsc=!0,this.sortCallback=this.depthSortCallback,this.processors=new y(this),this.tintFill=!1,this.initPipeline(),this.initPostPipeline(),this.setPosition(X,V),this.setTexture(b),H&&this.setConfig(H)},addedToScene:function(){this.scene.sys.updateList.add(this)},removedFromScene:function(){this.scene.sys.updateList.remove(this)},setConfig:function(O){if(!O)return this;this.config=O;var z=0,X="",V=this.ops;for(z=0;z<L.length;z++)X=L[z],V[X].loadConfig(O);for(z=0;z<B.length;z++)X=B[z],x(O,X)&&(this[X]=l(O,X));if(this.acceleration=this.accelerationX!==0||this.accelerationY!==0,this.moveTo=v(O,["moveToX","moveToY"]),x(O,"speed")&&(V.speedX.loadConfig(O,"speed"),V.speedY.active=!1),(m(O,["speedX","speedY"])||this.moveTo)&&(this.radial=!1),x(O,"scale")&&(V.scaleX.loadConfig(O,"scale"),V.scaleY.active=!1),x(O,"callbackScope")){var b=l(O,"callbackScope",null);this.emitCallbackScope=b,this.deathCallbackScope=b}if(x(O,"emitZone")&&this.addEmitZone(O.emitZone),x(O,"deathZone")&&this.addDeathZone(O.deathZone),x(O,"bounds")){var H=this.addParticleBounds(O.bounds);H.collideLeft=l(O,"collideLeft",!0),H.collideRight=l(O,"collideRight",!0),H.collideTop=l(O,"collideTop",!0),H.collideBottom=l(O,"collideBottom",!0)}return x(O,"followOffset")&&this.followOffset.setFromObject(l(O,"followOffset",0)),x(O,"texture")&&this.setTexture(O.texture),x(O,"frame")?this.setEmitterFrame(O.frame):x(O,"anim")&&this.setAnim(O.anim),x(O,"reserve")&&this.reserve(O.reserve),x(O,"advance")&&this.fastForward(O.advance),this.resetCounters(this.frequency,this.emitting),this.emitting&&this.emit(i.START,this),this},updateConfig:function(O){return O&&(this.config?this.setConfig(C(this.config,O)):this.setConfig(O)),this},toJSON:function(){var O=h(this),z=0,X="";for(z=0;z<B.length;z++)X=B[z],O[X]=this[X];var V=this.ops;for(z=0;z<L.length;z++)X=L[z],V[X]&&(O[X]=V[X].toJSON());return V.speedY.active||(delete O.speedX,O.speed=V.speedX.toJSON()),this.scaleX===this.scaleY&&(delete O.scaleX,delete O.scaleY,O.scale=V.scaleX.toJSON()),O},resetCounters:function(O,z){var X=this.counters;X.fill(0),X[0]=O,z&&(X[5]=1)},startFollow:function(O,z,X,V){return z===void 0&&(z=0),X===void 0&&(X=0),V===void 0&&(V=!1),this.follow=O,this.followOffset.set(z,X),this.trackVisible=V,this},stopFollow:function(){return this.follow=null,this.followOffset.set(0,0),this.trackVisible=!1,this},getFrame:function(){var O=this.frames,z=O.length,X;return z===1?X=O[0]:this.randomFrame?X=f(O):(X=O[this.currentFrame],this.frameCounter++,this.frameCounter===this.frameQuantity&&(this.frameCounter=0,this.currentFrame++,this.currentFrame===z&&(this.currentFrame=0))),this.texture.get(X)},setEmitterFrame:function(O,z,X){z===void 0&&(z=!0),X===void 0&&(X=1),this.randomFrame=z,this.frameQuantity=X,this.currentFrame=0;var V=typeof O;if(this.frames.length=0,Array.isArray(O))this.frames=this.frames.concat(O);else if(V==="string"||V==="number")this.frames.push(O);else if(V==="object"){var b=O;O=l(b,"frames",null),O&&(this.frames=this.frames.concat(O));var H=l(b,"cycle",!1);this.randomFrame=!H,this.frameQuantity=l(b,"quantity",X)}return this.frames.length===1&&(this.frameQuantity=1,this.randomFrame=!1),this},getAnim:function(){var O=this.anims,z=O.length;if(z===0)return null;if(z===1)return O[0];if(this.randomAnim)return f(O);var X=O[this.currentAnim];return this.animCounter++,this.animCounter>=this.animQuantity&&(this.animCounter=0,this.currentAnim=D(this.currentAnim+1,0,z)),X},setAnim:function(O,z,X){z===void 0&&(z=!0),X===void 0&&(X=1),this.randomAnim=z,this.animQuantity=X,this.currentAnim=0;var V=typeof O;if(this.anims.length=0,Array.isArray(O))this.anims=this.anims.concat(O);else if(V==="string")this.anims.push(O);else if(V==="object"){var b=O;O=l(b,"anims",null),O&&(this.anims=this.anims.concat(O));var H=l(b,"cycle",!1);this.randomAnim=!H,this.animQuantity=l(b,"quantity",X)}return this.anims.length===1&&(this.animQuantity=1,this.randomAnim=!1),this},setRadial:function(O){return O===void 0&&(O=!0),this.radial=O,this},addParticleBounds:function(O,z,X,V,b,H,Q,j){if(typeof O=="object"){var $=O;O=$.x,z=$.y,X=x($,"w")?$.w:$.width,V=x($,"h")?$.h:$.height}return this.addParticleProcessor(new A(O,z,X,V,b,H,Q,j))},setParticleSpeed:function(O,z){return z===void 0&&(z=O),this.ops.speedX.onChange(O),O===z?this.ops.speedY.active=!1:this.ops.speedY.onChange(z),this.radial=!0,this},setParticleScale:function(O,z){return O===void 0&&(O=1),z===void 0&&(z=O),this.ops.scaleX.onChange(O),this.ops.scaleY.onChange(z),this},setParticleGravity:function(O,z){return this.gravityX=O,this.gravityY=z,this},setParticleAlpha:function(O){return this.ops.alpha.onChange(O),this},setParticleTint:function(O){return this.ops.tint.onChange(O),this},setEmitterAngle:function(O){return this.ops.angle.onChange(O),this},setParticleLifespan:function(O){return this.ops.lifespan.onChange(O),this},setQuantity:function(O){return this.quantity=O,this},setFrequency:function(O,z){return this.frequency=O,this.flowCounter=O>0?O:0,z&&(this.quantity=z),this},addDeathZone:function(O){Array.isArray(O)||(O=[O]);for(var z,X=[],V=0;V<O.length;V++)if(z=O[V],z instanceof n)X.push(z);else if(typeof z.contains=="function")z=new n(z,!0),X.push(z);else{var b=l(z,"type","onEnter"),H=l(z,"source",null);if(H&&typeof H.contains=="function"){var Q=b==="onEnter";z=new n(H,Q),X.push(z)}}return this.deathZones=this.deathZones.concat(X),X},removeDeathZone:function(O){return F(this.deathZones,O),this},clearDeathZones:function(){return this.deathZones.length=0,this},addEmitZone:function(O){Array.isArray(O)||(O=[O]);for(var z,X=[],V=0;V<O.length;V++)if(z=O[V],z instanceof P||z instanceof e)X.push(z);else{var b=l(z,"source",null);if(b){var H=l(z,"type","random");if(H==="random"&&typeof b.getRandomPoint=="function")z=new P(b),X.push(z);else if(H==="edge"&&typeof b.getPoints=="function"){var Q=l(z,"quantity",1),j=l(z,"stepRate",0),$=l(z,"yoyo",!1),_=l(z,"seamless",!0),et=l(z,"total",-1);z=new e(b,Q,j,$,_,et),X.push(z)}}}return this.emitZones=this.emitZones.concat(X),X},removeEmitZone:function(O){return F(this.emitZones,O),this.zoneIndex=0,this},clearEmitZones:function(){return this.emitZones.length=0,this.zoneIndex=0,this},getEmitZone:function(O){var z=this.emitZones,X=z.length;if(X!==0){var V=z[this.zoneIndex];V.getPoint(O),V.total>-1&&(this.zoneTotal++,this.zoneTotal===V.total&&(this.zoneTotal=0,this.zoneIndex++,this.zoneIndex===X&&(this.zoneIndex=0)))}},getDeathZone:function(O){for(var z=this.deathZones,X=0;X<z.length;X++){var V=z[X];if(V.willKill(O))return this.emit(i.DEATH_ZONE,this,O,V),!0}return!1},setEmitZone:function(O){var z;return isFinite(O)?z=O:z=this.emitZones.indexOf(O),z>=0&&(this.zoneIndex=z),this},addParticleProcessor:function(O){return this.processors.exists(O)||(O.emitter&&O.emitter.removeParticleProcessor(O),this.processors.add(O),O.emitter=this),O},removeParticleProcessor:function(O){return this.processors.exists(O)&&(this.processors.remove(O,!0),O.emitter=null),O},getProcessors:function(){return this.processors.getAll("active",!0)},createGravityWell:function(O){return this.addParticleProcessor(new u(O))},reserve:function(O){var z=this.dead;if(this.maxParticles>0){var X=this.getParticleCount();X+O>this.maxParticles&&(O=this.maxParticles-(X+O))}for(var V=0;V<O;V++)z.push(new this.particleClass(this));return this},getAliveParticleCount:function(){return this.alive.length},getDeadParticleCount:function(){return this.dead.length},getParticleCount:function(){return this.getAliveParticleCount()+this.getDeadParticleCount()},atLimit:function(){return this.maxParticles>0&&this.getParticleCount()>=this.maxParticles?!0:this.maxAliveParticles>0&&this.getAliveParticleCount()>=this.maxAliveParticles},onParticleEmit:function(O,z){return O===void 0?(this.emitCallback=null,this.emitCallbackScope=null):typeof O=="function"&&(this.emitCallback=O,z&&(this.emitCallbackScope=z)),this},onParticleDeath:function(O,z){return O===void 0?(this.deathCallback=null,this.deathCallbackScope=null):typeof O=="function"&&(this.deathCallback=O,z&&(this.deathCallbackScope=z)),this},killAll:function(){for(var O=this.dead,z=this.alive;z.length>0;)O.push(z.pop());return this},forEachAlive:function(O,z){for(var X=this.alive,V=X.length,b=0;b<V;b++)O.call(z,X[b],this);return this},forEachDead:function(O,z){for(var X=this.dead,V=X.length,b=0;b<V;b++)O.call(z,X[b],this);return this},start:function(O,z){return O===void 0&&(O=0),this.emitting||(O>0&&this.fastForward(O),this.emitting=!0,this.resetCounters(this.frequency,!0),z!==void 0&&(this.duration=Math.abs(z)),this.emit(i.START,this)),this},stop:function(O){return O===void 0&&(O=!1),this.emitting&&(this.emitting=!1,O&&this.killAll(),this.emit(i.STOP,this)),this},pause:function(){return this.active=!1,this},resume:function(){return this.active=!0,this},setSortProperty:function(O,z){return O===void 0&&(O=""),z===void 0&&(z=this.true),this.sortProperty=O,this.sortOrderAsc=z,this.sortCallback=this.depthSortCallback,this},setSortCallback:function(O){return this.sortProperty!==""?O=this.depthSortCallback:O=null,this.sortCallback=O,this},depthSort:function(){return I(this.alive,this.sortCallback.bind(this)),this},depthSortCallback:function(O,z){var X=this.sortProperty;return this.sortOrderAsc?O[X]-z[X]:z[X]-O[X]},flow:function(O,z,X){return z===void 0&&(z=1),this.emitting=!1,this.frequency=O,this.quantity=z,X!==void 0&&(this.stopAfter=X),this.start()},explode:function(O,z,X){this.frequency=-1,this.resetCounters(-1,!0);var V=this.emitParticle(O,z,X);return this.emit(i.EXPLODE,this,V),V},emitParticleAt:function(O,z,X){return this.emitParticle(X,O,z)},emitParticle:function(O,z,X){if(!this.atLimit()){O===void 0&&(O=this.ops.quantity.onEmit());for(var V=this.dead,b=this.stopAfter,H=this.follow?this.follow.x+this.followOffset.x:z,Q=this.follow?this.follow.y+this.followOffset.y:X,j=0;j<O;j++){var $=V.pop();if($||($=new this.particleClass(this)),$.fire(H,Q)?(this.particleBringToTop?this.alive.push($):this.alive.unshift($),this.emitCallback&&this.emitCallback.call(this.emitCallbackScope,$,this)):this.dead.push($),b>0&&(this.stopCounter++,this.stopCounter>=b)||this.atLimit())break}return $}},fastForward:function(O,z){z===void 0&&(z=1e3/60);var X=0;for(this.skipping=!0;X<Math.abs(O);)this.preUpdate(0,z),X+=z;return this.skipping=!1,this},preUpdate:function(O,z){z*=this.timeScale;var X=z/1e3;this.trackVisible&&(this.visible=this.follow.visible),this.getWorldTransformMatrix(this.worldMatrix);var V=this.getProcessors(),b=this.alive,H=this.dead,Q=0,j=[],$=b.length;for(Q=0;Q<$;Q++){var _=b[Q];_.update(z,X,V)&&j.push({index:Q,particle:_})}if($=j.length,$>0){var et=this.deathCallback,q=this.deathCallbackScope;for(Q=$-1;Q>=0;Q--){var nt=j[Q];b.splice(nt.index,1),H.push(nt.particle),et&&et.call(q,nt.particle),nt.particle.setPosition()}}if(!this.emitting&&!this.skipping){this.completeFlag===1&&b.length===0&&(this.completeFlag=0,this.emit(i.COMPLETE,this));return}if(this.frequency===0)this.emitParticle();else if(this.frequency>0)for(this.flowCounter-=z;this.flowCounter<=0;)this.emitParticle(),this.flowCounter+=this.frequency;this.skipping||(this.duration>0&&(this.elapsed+=z,this.elapsed>=this.duration&&this.stop()),this.stopAfter>0&&this.stopCounter>=this.stopAfter&&this.stop())},overlap:function(O){for(var z=this.getWorldTransformMatrix(),X=this.alive,V=X.length,b=[],H=0;H<V;H++){var Q=X[H];R(O,Q.getBounds(z))&&b.push(Q)}return b},getBounds:function(O,z,X,V){O===void 0&&(O=0),z===void 0&&(z=0),X===void 0&&(X=1e3/60),V===void 0&&(V=new M);var b=this.getWorldTransformMatrix(),H,Q,j=this.alive,$=!1;if(V.setTo(0,0,0,0),z>0){var _=0;for(this.skipping=!0;_<Math.abs(z);){for(this.preUpdate(0,X),H=0;H<j.length;H++)Q=j[H].getBounds(b),$?T(V,Q):($=!0,r(Q,V));_+=X}this.skipping=!1}else for(H=0;H<j.length;H++)Q=j[H].getBounds(b),$?T(V,Q):($=!0,r(Q,V));return O>0&&g(V,O,O),V},createEmitter:function(){throw new Error("createEmitter removed. See ParticleEmitter docs for info")},particleX:{get:function(){return this.ops.x.current},set:function(O){this.ops.x.onChange(O)}},particleY:{get:function(){return this.ops.y.current},set:function(O){this.ops.y.onChange(O)}},accelerationX:{get:function(){return this.ops.accelerationX.current},set:function(O){this.ops.accelerationX.onChange(O)}},accelerationY:{get:function(){return this.ops.accelerationY.current},set:function(O){this.ops.accelerationY.onChange(O)}},maxVelocityX:{get:function(){return this.ops.maxVelocityX.current},set:function(O){this.ops.maxVelocityX.onChange(O)}},maxVelocityY:{get:function(){return this.ops.maxVelocityY.current},set:function(O){this.ops.maxVelocityY.onChange(O)}},speed:{get:function(){return this.ops.speedX.current},set:function(O){this.ops.speedX.onChange(O),this.ops.speedY.onChange(O)}},speedX:{get:function(){return this.ops.speedX.current},set:function(O){this.ops.speedX.onChange(O)}},speedY:{get:function(){return this.ops.speedY.current},set:function(O){this.ops.speedY.onChange(O)}},moveToX:{get:function(){return this.ops.moveToX.current},set:function(O){this.ops.moveToX.onChange(O)}},moveToY:{get:function(){return this.ops.moveToY.current},set:function(O){this.ops.moveToY.onChange(O)}},bounce:{get:function(){return this.ops.bounce.current},set:function(O){this.ops.bounce.onChange(O)}},particleScaleX:{get:function(){return this.ops.scaleX.current},set:function(O){this.ops.scaleX.onChange(O)}},particleScaleY:{get:function(){return this.ops.scaleY.current},set:function(O){this.ops.scaleY.onChange(O)}},particleColor:{get:function(){return this.ops.color.current},set:function(O){this.ops.color.onChange(O)}},colorEase:{get:function(){return this.ops.color.easeName},set:function(O){this.ops.color.setEase(O)}},particleTint:{get:function(){return this.ops.tint.current},set:function(O){this.ops.tint.onChange(O)}},particleAlpha:{get:function(){return this.ops.alpha.current},set:function(O){this.ops.alpha.onChange(O)}},lifespan:{get:function(){return this.ops.lifespan.current},set:function(O){this.ops.lifespan.onChange(O)}},particleAngle:{get:function(){return this.ops.angle.current},set:function(O){this.ops.angle.onChange(O)}},particleRotate:{get:function(){return this.ops.rotate.current},set:function(O){this.ops.rotate.onChange(O)}},quantity:{get:function(){return this.ops.quantity.current},set:function(O){this.ops.quantity.onChange(O)}},delay:{get:function(){return this.ops.delay.current},set:function(O){this.ops.delay.onChange(O)}},hold:{get:function(){return this.ops.hold.current},set:function(O){this.ops.hold.onChange(O)}},flowCounter:{get:function(){return this.counters[0]},set:function(O){this.counters[0]=O}},frameCounter:{get:function(){return this.counters[1]},set:function(O){this.counters[1]=O}},animCounter:{get:function(){return this.counters[2]},set:function(O){this.counters[2]=O}},elapsed:{get:function(){return this.counters[3]},set:function(O){this.counters[3]=O}},stopCounter:{get:function(){return this.counters[4]},set:function(O){this.counters[4]=O}},completeFlag:{get:function(){return this.counters[5]},set:function(O){this.counters[5]=O}},zoneIndex:{get:function(){return this.counters[6]},set:function(O){this.counters[6]=O}},zoneTotal:{get:function(){return this.counters[7]},set:function(O){this.counters[7]=O}},currentFrame:{get:function(){return this.counters[8]},set:function(O){this.counters[8]=O}},currentAnim:{get:function(){return this.counters[9]},set:function(O){this.counters[9]=O}},preDestroy:function(){this.texture=null,this.frames=null,this.anims=null,this.emitCallback=null,this.emitCallbackScope=null,this.deathCallback=null,this.deathCallbackScope=null,this.emitZones=null,this.deathZones=null,this.bounds=null,this.follow=null,this.counters=null;var O,z=this.ops;for(O=0;O<L.length;O++){var X=L[O];z[X].destroy()}for(O=0;O<this.alive.length;O++)this.alive[O].destroy();for(O=0;O<this.dead.length;O++)this.dead[O].destroy();this.ops=null,this.alive=[],this.dead=[],this.worldMatrix.destroy()}});p.exports=G}),9871:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(59996),c=t(61340),h=new c,r=new c,n=new c,e=new c,s=function(o,i,a,l){var f=h,u=r,v=n,m=e;l?(m.loadIdentity(),m.multiply(l),m.translate(i.x,i.y),m.rotate(i.rotation),m.scale(i.scaleX,i.scaleY)):m.applyITRS(i.x,i.y,i.rotation,i.scaleX,i.scaleY);var x=o.currentContext,g=a.roundPixels,y=a.alpha,T=i.alpha,C=i.alive,E=C.length,A=i.viewBounds;if(!(!i.visible||E===0||A&&!d(A,a.worldView))){i.sortCallback&&i.depthSort(),a.addToRenderList(i);var P=i.scrollFactorX,M=i.scrollFactorY;x.save(),x.globalCompositeOperation=o.blendModes[i.blendMode];for(var R=0;R<E;R++){var F=C[R],w=F.alpha*T*y;if(!(w<=0||F.scaleX===0||F.scaleY===0)){v.applyITRS(F.x,F.y,F.rotation,F.scaleX,F.scaleY),f.copyFrom(a.matrix),f.multiplyWithOffset(m,-a.scrollX*P,-a.scrollY*M),v.e=F.x,v.f=F.y,f.multiply(v,u);var I=F.frame,U=I.canvasData;if(U.width>0&&U.height>0){var N=-I.halfWidth,D=-I.halfHeight;x.globalAlpha=w,x.save(),u.setToContext(x),g&&(N=Math.round(N),D=Math.round(D)),x.imageSmoothingEnabled=!I.source.scaleMode,x.drawImage(I.source.image,U.x,U.y,U.width,U.height,N,D,U.width,U.height),x.restore()}}}x.restore()}};p.exports=s}),92730:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(44603),h=t(23568),r=t(95540),n=t(31600);c.register("particles",function(e,s){e===void 0&&(e={});var o=h(e,"key",null),i=r(e,"config",null),a=new n(this.scene,0,0,o);return s!==void 0&&(e.add=s),d(this.scene,a,e),i&&a.setConfig(i),a})}),676:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(39429),c=t(31600);d.register("particles",function(h,r,n,e){return h!==void 0&&typeof h=="string"&&console.warn("ParticleEmitterManager was removed in Phaser 3.60. See documentation for details"),this.displayList.add(new c(this.scene,h,r,n,e))})}),90668:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(29747),c=d,h=d;c=t(21188),h=t(9871),p.exports={renderWebGL:c,renderCanvas:h}}),21188:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(59996),c=t(61340),h=t(70554),r=new c,n=new c,e=new c,s=new c,o=function(i,a,l,f){var u=i.pipelines.set(a.pipeline),v=r,m=n,x=e,g=s;f?(g.loadIdentity(),g.multiply(f),g.translate(a.x,a.y),g.rotate(a.rotation),g.scale(a.scaleX,a.scaleY)):g.applyITRS(a.x,a.y,a.rotation,a.scaleX,a.scaleY);var y=h.getTintAppendFloatAlpha,T=l.alpha,C=a.alpha;i.pipelines.preBatch(a);var E=a.alive,A=E.length,P=a.viewBounds;if(!(A===0||P&&!d(P,l.worldView))){a.sortCallback&&a.depthSort(),l.addToRenderList(a),v.copyFrom(l.matrix),v.multiplyWithOffset(g,-l.scrollX*a.scrollFactorX,-l.scrollY*a.scrollFactorY),i.setBlendMode(a.blendMode),a.mask&&(a.mask.preRenderWebGL(i,a,l),i.pipelines.set(a.pipeline));for(var M=a.tintFill,R,F,w=0;w<A;w++){var I=E[w],U=I.alpha*C*T;if(!(U<=0||I.scaleX===0||I.scaleY===0)){x.applyITRS(I.x,I.y,I.rotation,I.scaleX,I.scaleY),x.e=I.x,x.f=I.y,v.multiply(x,m);var N=I.frame;N.glTexture!==F&&(F=N.glTexture,R=u.setGameObject(a,N));var D=-N.halfWidth,B=-N.halfHeight,L=m.setQuad(D,B,D+N.width,B+N.height),G=y(I.tint,U);u.shouldFlush(6)&&(u.flush(),R=u.setGameObject(a,N)),u.batchQuad(a,L[0],L[1],L[2],L[3],L[4],L[5],L[6],L[7],N.u0,N.v0,N.u1,N.v1,G,G,G,G,M,F,R)}}a.mask&&a.mask.postRenderWebGL(i,l),i.pipelines.postBatch(a)}};p.exports=o}),20286:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n,e){r===void 0&&(r=0),n===void 0&&(n=0),e===void 0&&(e=!0),this.emitter,this.x=r,this.y=n,this.active=e},update:function(){},destroy:function(){this.emitter=null}});p.exports=c}),9774:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="complete"}),812:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="deathzone"}),30522:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="explode"}),96695:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="start"}),18677:(p=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports="stop"}),20696:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={COMPLETE:t(9774),DEATH_ZONE:t(812),EXPLODE:t(30522),START:t(96695),STOP:t(18677)}}),18404:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={EmitterColorOp:t(76472),EmitterOp:t(44777),Events:t(20696),GravityWell:t(24502),Particle:t(56480),ParticleBounds:t(69601),ParticleEmitter:t(31600),ParticleProcessor:t(20286),Zones:t(21024)}}),26388:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n){this.source=r,this.killOnEnter=n},willKill:function(h){var r=h.worldPosition,n=this.source.contains(r.x,r.y);return n&&this.killOnEnter||!n&&!this.killOnEnter}});p.exports=c}),19909:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=new d({initialize:function(r,n,e,s,o,i){s===void 0&&(s=!1),o===void 0&&(o=!0),i===void 0&&(i=-1),this.source=r,this.points=[],this.quantity=n,this.stepRate=e,this.yoyo=s,this.counter=-1,this.seamless=o,this._length=0,this._direction=0,this.total=i,this.updateSource()},updateSource:function(){if(this.points=this.source.getPoints(this.quantity,this.stepRate),this.seamless){var h=this.points[0],r=this.points[this.points.length-1];h.x===r.x&&h.y===r.y&&this.points.pop()}var n=this._length;return this._length=this.points.length,this._length<n&&this.counter>this._length&&(this.counter=this._length-1),this},changeSource:function(h){return this.source=h,this.updateSource()},getPoint:function(h){this._direction===0?(this.counter++,this.counter>=this._length&&(this.yoyo?(this._direction=1,this.counter=this._length-1):this.counter=0)):(this.counter--,this.counter===-1&&(this.yoyo?(this._direction=0,this.counter=0):this.counter=this._length-1));var r=this.points[this.counter];r&&(h.x=r.x,h.y=r.y)}});p.exports=c}),68875:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(26099),h=new d({initialize:function(n){this.source=n,this._tempVec=new c,this.total=-1},getPoint:function(r){var n=this._tempVec;this.source.getRandomPoint(n),r.x=n.x,r.y=n.y}});p.exports=h}),21024:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */p.exports={DeathZone:t(26388),EdgeZone:t(19909),RandomZone:t(68875)}}),1159:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(68287),r=new d({Extends:h,Mixins:[c.PathFollower],initialize:function(e,s,o,i,a,l){h.call(this,e,o,i,a,l),this.path=s},preUpdate:function(n,e){this.anims.update(n,e),this.pathUpdate(n)}});p.exports=r}),90145:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(39429),c=t(1159);d.register("follower",function(h,r,n,e,s){var o=new c(this.scene,h,r,n,e,s);return this.displayList.add(o),this.updateList.add(o),o})}),33663:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(9674),c=t(83419),h=t(48803),r=t(90664),n=t(4703),e=t(45650),s=new c({Extends:n,initialize:function(i,a,l,f,u,v,m,x){f||(f="__DEFAULT"),n.call(this,i,a,l,f,u),this.type="Plane",this.anims=new d(this),this.gridWidth,this.gridHeight,this.isTiled,this._checkerboard=null,this.hideCCW=!1,this.setGridSize(v,m,x),this.setSizeToFrame(!1),this.setViewHeight()},originX:{get:function(){return .5}},originY:{get:function(){return .5}},setGridSize:function(o,i,a){o===void 0&&(o=8),i===void 0&&(i=8),a===void 0&&(a=!1);var l=!1;return a&&(l=!0),this.gridWidth=o,this.gridHeight=i,this.isTiled=a,this.clear(),h({mesh:this,widthSegments:o,heightSegments:i,isOrtho:!1,tile:a,flipY:l}),this},setSizeToFrame:function(o){o===void 0&&(o=!0);var i=this.frame;if(this.setPerspective(this.width/i.width,this.height/i.height),this._checkerboard&&this._checkerboard!==this.texture&&this.removeCheckerboard(),!o)return this;var a=this.gridWidth,l=this.gridHeight,f=this.vertices,u=i.u0,v=i.u1,m=i.v0,x=i.v1,g,y,T=0;if(this.isTiled)for(m=i.v1,x=i.v0,y=0;y<l;y++)for(g=0;g<a;g++)f[T++].setUVs(u,x),f[T++].setUVs(u,m),f[T++].setUVs(v,x),f[T++].setUVs(u,m),f[T++].setUVs(v,m),f[T++].setUVs(v,x);else{var C=a+1,E=l+1,A=v-u,P=x-m,M=[];for(y=0;y<E;y++)for(g=0;g<C;g++){var R=u+A*(g/a),F=m+P*(y/l);M.push(R,F)}for(y=0;y<l;y++)for(g=0;g<a;g++){var w=(g+C*y)*2,I=(g+C*(y+1))*2,U=(g+1+C*(y+1))*2,N=(g+1+C*y)*2;f[T++].setUVs(M[w],M[w+1]),f[T++].setUVs(M[I],M[I+1]),f[T++].setUVs(M[N],M[N+1]),f[T++].setUVs(M[I],M[I+1]),f[T++].setUVs(M[U],M[U+1]),f[T++].setUVs(M[N],M[N+1])}}return this},setViewHeight:function(o){o===void 0&&(o=this.frame.height);var i=this.fov*(Math.PI/180);this.viewPosition.z=this.height/o/Math.tan(i/2),this.dirtyCache[10]=1},createCheckerboard:function(o,i,a,l,f){o===void 0&&(o=16777215),i===void 0&&(i=255),a===void 0&&(a=255),l===void 0&&(l=255),f===void 0&&(f=128);for(var u=r(o),v=r(i),m=[],x=0;x<16;x++)for(var g=0;g<16;g++)x<8&&g<8||x>7&&g>7?m.push(u.r,u.g,u.b,a):m.push(v.r,v.g,v.b,l);var y=this.scene.sys.textures.addUint8Array(e(),new Uint8Array(m),16,16);return this.removeCheckerboard(),this.setTexture(y),this.setSizeToFrame(),this.setViewHeight(f),this},removeCheckerboard:function(){this._checkerboard&&(this._checkerboard.destroy(),this._checkerboard=null)},play:function(o,i){return this.anims.play(o,i)},playReverse:function(o,i){return this.anims.playReverse(o,i)},playAfterDelay:function(o,i){return this.anims.playAfterDelay(o,i)},playAfterRepeat:function(o,i){return this.anims.playAfterRepeat(o,i)},stop:function(){return this.anims.stop()},stopAfterDelay:function(o){return this.anims.stopAfterDelay(o)},stopAfterRepeat:function(o){return this.anims.stopAfterRepeat(o)},stopOnFrame:function(o){return this.anims.stopOnFrame(o)},preUpdate:function(o,i){n.prototype.preUpdate.call(this,o,i),this.anims.update(o,i)},preDestroy:function(){this.clear(),this.removeCheckerboard(),this.anims.destroy(),this.anims=void 0,this.debugCallback=null,this.debugGraphic=null}});p.exports=s}),56015:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(25305),c=t(13059),h=t(44603),r=t(23568),n=t(35154),e=t(33663);h.register("plane",function(s,o){s===void 0&&(s={});var i=r(s,"key",null),a=r(s,"frame",null),l=n(s,"width",8),f=n(s,"height",8),u=n(s,"tile",!1),v=new e(this.scene,0,0,i,a,l,f,u);o!==void 0&&(s.add=o);var m=n(s,"checkerboard",null);if(m){var x=n(m,"color1",16777215),g=n(m,"color2",255),y=n(m,"alpha1",255),T=n(m,"alpha2",255),C=n(m,"height",128);v.createCheckerboard(x,g,y,T,C)}return d(this.scene,v,s),c(v,s),v})}),30985:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(33663),c=t(39429);c.register("plane",function(h,r,n,e,s,o,i){return this.displayList.add(new d(this.scene,h,r,n,e,s,o,i))})}),80321:((p,S,t)=>{/**
 * @author       Richard Davey <rich@phaser.io>
 * @copyright    2013-2025 Phaser Studio Inc.
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */var d=t(83419),c=t(31401),h=t(95643),r=t(30100),n=t(36060),e=t(67277),s=new d({Extends:h,Mixins:[c.AlphaSingle,c.BlendMode,c.Depth,c.Mask,c.Pipeline,c.PostPipeline,c.ScrollFactor,c.Transform,c.Visible,e],initialize:function(i,a,l,f,u,v,m){f===void 0&&(f=16777215),u===void 0&&(u=128),v===void 0&&(v=1),m===void 0&&(m=.1),h.call(this,i,"PointLight"),this.initPipeline(n.POINTLIGHT_PIPELINE),this.initPostPipeline(),this.setPosition(a,l),this.color=r(f),this.intensity=v,this.attenuation=m,this.width=u*2,this.height=u*2,this._radius=u},radius:{get:function(){return this._radius},set:function(o){this._radius=o,this.width=o*2,this.height=o*2}},originX:{get:function(){return .5}},originY:{get:f×M<ë^›Ê×¬¢h­µç^Z[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý]^YÈ‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÌÈš[˜[ÛÛÜˆH™XÌÊŒŒŒ
NÈ‹ˆ™XÍ^[H™XÍ
Ý][˜™Üˆ
ˆÝ][˜KÝ][˜JNÈ‹ˆ™XÍ^\™HH^\™L‘
SXZ[”Ø[\\‹Ý]^ÛÛÜ™
NÈ‹ˆ™XÍÛÛÜˆH^\™H
ˆ^[È‹ˆYˆ
Ý][Y™™XÝOHKŒ
H‹ˆÈ‹ˆÛÛÜ‹œ™ØˆHZ^
^\™Kœ™Ø‹Ý][˜™Üˆ
ˆÝ][˜K^\™K˜JNÈ‹ˆH‹ˆ[ÙHYˆ
Ý][Y™™XÝOH‹Œ
H‹ˆÈ‹ˆÛÛÜˆH^[È‹ˆH‹ˆ™XÌÈ›Ü›X[X\H^\™L‘
S›Ü›TØ[\\‹Ý]^ÛÛÜ™
Kœ™ØŽÈ‹ˆ™XÌÈ›Ü›X[H›Ü›X[^™JR[™\œÙT›Ý][Û“X]š^
ˆ™XÌÊ›Ü›X[X\
ˆ‹ŒHKŒ
JNÈ‹ˆ™XÌˆ™\ÈH™XÌŠZ[ŠT™\ÛÛ][Û‹žT™\ÛÛ][Û‹žJJH
ˆPØ[Y\˜KÎÈ‹ˆ›Üˆ
[[™^HÈ[™^ÓX^YÚÎÈ
ÊÚ[™^
H‹ˆÈ‹ˆYˆ
[™^SYÚÛÝ[
H‹ˆÈ‹ˆYÚYÚHSYÚÖÚ[™^NÈ‹ˆ™XÌÈYÚ\ˆH™XÌÊ
YÚœÜÚ][Û‹žHÈ™\ÊHH
ÛÑœ˜YÐÛÛÜ™žHÈ™\ÊKŒJNÈ‹ˆ™XÌÈYÚ›Ü›X[H›Ü›X[^™JYÚ\ŠNÈ‹ˆ›Ø]\ÝÔÝ\™ˆH[™Ý
YÚ\ŠH
ˆPØ[Y\˜KÎÈ‹ˆ›Ø]Y™\ÙQ˜XÝÜˆHX^
Ý
›Ü›X[YÚ›Ü›X[
KŒ
NÈ‹ˆ›Ø]˜Y]\ÈH
YÚœ˜Y]\ÈÈ™\Ëž
ˆPØ[Y\˜KÊH
ˆPØ[Y\˜KÎÈ‹ˆ›Ø]][X][ÛˆHÛ[\
KŒH\ÝÔÝ\™ˆ
ˆ\ÝÔÝ\™ˆÈ
˜Y]\È
ˆ˜Y]\ÊKŒKŒ
NÈ‹ˆ™XÌÈY™\ÙHHYÚ˜ÛÛÜˆ
ˆY™\ÙQ˜XÝÜŽÈ‹ˆš[˜[ÛÛÜˆ
ÏH
][X][Ûˆ
ˆY™\ÙJH
ˆYÚš[[œÚ]NÈ‹ˆH‹ˆH‹ˆ™XÍÛÛÜ“Ý]]H™XÍ
P[XšY[YÚÛÛÜˆ
Èš[˜[ÛÛÜ‹KŒ
NÈ‹ˆÛÑœ˜YÐÛÛÜˆHÛÛÜˆ
ˆ™XÍ
ÛÛÜ“Ý]]œ™Øˆ
ˆÛÛÜ“Ý]]˜KÛÛÜ“Ý]]˜JNÈ‹ŸH—Kš›Ú[Š˜
_JKÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓS‘PT—Ð“S‘Ñ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\ŒNÈ‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\ŒŽÈ‹[šY›Ü›H›Ø]TÝ™[™ÝÈ‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÍœ˜[YLHH^\™L‘
SXZ[”Ø[\\ŒKÝ]^ÛÛÜ™
NÈ‹ˆ™XÍœ˜[YLˆH^\™L‘
SXZ[”Ø[\\Œ‹Ý]^ÛÛÜ™
NÈ‹ˆÛÑœ˜YÐÛÛÜˆHZ^
œ˜[YLKœ˜[YLˆ
ˆTÝ™[™ÝJNÈ‹ŸH—Kš›Ú[Š˜
_JKLŒMŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓQTÒÑ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›H™XÌÈSYÚÜÚ][ÛŽÈ‹[šY›Ü›H™XÌÈSYÚ[XšY[È‹[šY›Ü›H™XÌÈSYÚY™\ÙNÈ‹[šY›Ü›H™XÌÈSYÚÜXÝ[\ŽÈ‹[šY›Ü›H™XÌÈQ›ÙÐÛÛÜŽÈ‹[šY›Ü›H›Ø]Q›ÙÓ™X\ŽÈ‹[šY›Ü›H›Ø]Q›ÙÑ˜\ŽÈ‹[šY›Ü›H™XÌÈSX]\šX[[XšY[È‹[šY›Ü›H™XÌÈSX]\šX[Y™\ÙNÈ‹[šY›Ü›H™XÌÈSX]\šX[ÜXÝ[\ŽÈ‹[šY›Ü›H›Ø]SX]\šX[Ú[™NÈ‹[šY›Ü›H™XÌÈPØ[Y\˜TÜÚ][ÛŽÈ‹[šY›Ü›HØ[\\Œ‘U^\™NÈ‹˜\žZ[™È™XÌˆ•^\™PÛÛÜ™È‹˜\žZ[™È™XÌÈ“›Ü›X[È‹˜\žZ[™È™XÌÈ”ÜÚ][ÛŽÈ‹›ÚYXZ[ˆ
›ÚY
H‹žÈ‹ˆ™XÍÛÛÜˆH^\™L‘
U^\™K•^\™PÛÛÜ™
NÈ‹ˆ™XÌÈ[XšY[HSYÚ[XšY[
ˆSX]\šX[[XšY[È‹ˆ™XÌÈ›Ü›HH›Ü›X[^™J“›Ü›X[
NÈ‹ˆ™XÌÈYÚ\ˆH›Ü›X[^™JSYÚÜÚ][ÛˆH”ÜÚ][ÛŠNÈ‹ˆ›Ø]Y™ˆHX^
Ý
›Ü›KYÚ\ŠKŒ
NÈ‹ˆ™XÌÈY™\ÙHHSYÚY™\ÙH
ˆ
Y™ˆ
ˆSX]\šX[Y™\ÙJNÈ‹ˆ™XÌÈšY]Ñ\ˆH›Ü›X[^™JPØ[Y\˜TÜÚ][ÛˆH”ÜÚ][ÛŠNÈ‹ˆ™XÌÈ™Y›XÝ\ˆH™Y›XÝ
[YÚ\‹›Ü›JNÈ‹ˆ›Ø]ÜXÈHÝÊX^
Ý
šY]Ñ\‹™Y›XÝ\ŠKŒ
KSX]\šX[Ú[™JNÈ‹ˆ™XÌÈÜXÝ[\ˆHSYÚÜXÝ[\ˆ
ˆ
ÜXÈ
ˆSX]\šX[ÜXÝ[\ŠNÈ‹ˆ™XÌÈ™\Ý[H
[XšY[
ÈY™\ÙH
ÈÜXÝ[\ŠH
ˆÛÛÜ‹œ™ØŽÈ‹ˆ›Ø]\HÛÑœ˜YÐÛÛÜ™žˆÈÛÑœ˜YÐÛÛÜ™ÎÈ‹ˆ›Ø]›ÙÑ˜XÝÜˆHÛ[ÛÝÝ\
Q›ÙÓ™X\‹Q›ÙÑ˜\‹\
NÈ‹ˆÛÑœ˜YÐÛÛÜ‹œ™ØˆHZ^
™\Ý[œ™Ø‹Q›ÙÐÛÛÜ‹›ÙÑ˜XÝÜŠNÈ‹ˆÛÑœ˜YÐÛÛÜ‹˜HHÛÛÜ‹˜NÈ‹ŸH—Kš›Ú[Š˜
_JKÎMLÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓQTÒÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹˜]šX]H™XÌÈU™\^ÜÚ][ÛŽÈ‹˜]šX]H™XÌÈU™\^›Ü›X[È‹˜]šX]H™XÌˆU^\™PÛÛÜ™È‹[šY›Ü›HX]UšY]Ô›Ú™XÝ[Û“X]š^È‹[šY›Ü›HX]S[Ù[X]š^È‹[šY›Ü›HX]S›Ü›X[X]š^È‹˜\žZ[™È™XÌˆ•^\™PÛÛÜ™È‹˜\žZ[™È™XÌÈ“›Ü›X[È‹˜\žZ[™È™XÌÈ”ÜÚ][ÛŽÈ‹›ÚYXZ[ˆ

H‹žÈ‹ˆ•^\™PÛÛÜ™HU^\™PÛÛÜ™È‹ˆ”ÜÚ][ÛˆH™XÌÊS[Ù[X]š^
ˆ™XÍ
U™\^ÜÚ][Û‹KŒ
JNÈ‹ˆ“›Ü›X[H™XÌÊS›Ü›X[X]š^
ˆ™XÍ
U™\^›Ü›X[KŒ
JNÈ‹ˆÛÔÜÚ][ÛˆHUšY]Ô›Ú™XÝ[Û“X]š^
ˆS[Ù[X]š^
ˆ™XÍ
U™\^ÜÚ][Û‹KŒ
NÈ‹ŸH—Kš›Ú[Š˜
_JKŒŒMÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓSÐ’SWÑ”È‹ˆÚY™YˆÓÑ”QÓQS•Ô‘PÒTÒSÓ—ÒQÒ‹œ™XÚ\Ú[ÛˆYÚ›Ø]È‹ˆÙ[ÙH‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹ˆÙ[™Yˆ‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\ŽÈ‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÍ^[H™XÍ
Ý][˜™Üˆ
ˆÝ][˜KÝ][˜JNÈ‹ˆ™XÍ^\™HH^\™L‘
SXZ[”Ø[\\‹Ý]^ÛÛÜ™
NÈ‹ˆ™XÍÛÛÜˆH^\™H
ˆ^[È‹ˆYˆ
Ý][Y™™XÝOHKŒ
H‹ˆÈ‹ˆÛÛÜ‹œ™ØˆHZ^
^\™Kœ™Ø‹Ý][˜™Üˆ
ˆÝ][˜K^\™K˜JNÈ‹ˆH‹ˆ[ÙHYˆ
Ý][Y™™XÝOH‹Œ
H‹ˆÈ‹ˆÛÛÜˆH^[È‹ˆH‹ˆÛÑœ˜YÐÛÛÜˆHÛÛÜŽÈ‹ŸH—Kš›Ú[Š˜
_JKÎMŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓSÐ’SWÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HX]T›Ú™XÝ[Û“X]š^È‹[šY›Ü›H™XÌˆT™\ÛÛ][ÛŽÈ‹˜]šX]H™XÌˆ[”ÜÚ][ÛŽÈ‹˜]šX]H™XÌˆ[•^ÛÛÜ™È‹˜]šX]H›Ø][•^YÈ‹˜]šX]H›Ø][•[Y™™XÝÈ‹˜]šX]H™XÍ[•[È‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆÛÔÜÚ][ÛˆHT›Ú™XÝ[Û“X]š^
ˆ™XÍ
[”ÜÚ][Û‹KŒKŒ
NÈ‹ˆÝ]^ÛÛÜ™H[•^ÛÛÜ™È‹ˆÝ][H[•[È‹ˆÝ][Y™™XÝH[•[Y™™XÝÈ‹ŸH—Kš›Ú[Š˜
_JKNŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓUSWÑ”È‹ˆÚY™YˆÓÑ”QÓQS•Ô‘PÒTÒSÓ—ÒQÒ‹œ™XÚ\Ú[ÛˆYÚ›Ø]È‹ˆÙ[ÙH‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹ˆÙ[™Yˆ‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\–ÉXÛÝ[	WNÈ‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý]^YÈ‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÍ^\™NÈ‹ˆ	Y›Ü›ÛÜ	H‹ˆ™XÍ^[H™XÍ
Ý][˜™Üˆ
ˆÝ][˜KÝ][˜JNÈ‹ˆ™XÍÛÛÜˆH^\™H
ˆ^[È‹ˆYˆ
Ý][Y™™XÝOHKŒ
H‹ˆÈ‹ˆÛÛÜ‹œ™ØˆHZ^
^\™Kœ™Ø‹Ý][˜™Üˆ
ˆÝ][˜K^\™K˜JNÈ‹ˆH‹ˆ[ÙHYˆ
Ý][Y™™XÝOH‹Œ
H‹ˆÈ‹ˆÛÛÜˆH^[È‹ˆH‹ˆÛÑœ˜YÐÛÛÜˆHÛÛÜŽÈ‹ŸH—Kš›Ú[Š˜
_JKÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÓUSWÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HX]T›Ú™XÝ[Û“X]š^È‹[šY›Ü›H™XÌˆT™\ÛÛ][ÛŽÈ‹˜]šX]H™XÌˆ[”ÜÚ][ÛŽÈ‹˜]šX]H™XÌˆ[•^ÛÛÜ™È‹˜]šX]H›Ø][•^YÈ‹˜]šX]H›Ø][•[Y™™XÝÈ‹˜]šX]H™XÍ[•[È‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý]^YÈ‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆÛÔÜÚ][ÛˆHT›Ú™XÝ[Û“X]š^
ˆ™XÍ
[”ÜÚ][Û‹KŒKŒ
NÈ‹ˆÝ]^ÛÛÜ™H[•^ÛÛÜ™È‹ˆÝ]^YH[•^YÈ‹ˆÝ][H[•[È‹ˆÝ][Y™™XÝH[•[Y™™XÝÈ‹ŸH—Kš›Ú[Š˜
_JKLÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔÒS•QÒÑ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›H™XÌˆT™\ÛÛ][ÛŽÈ‹[šY›Ü›H›Ø]PØ[Y\˜V›ÛÛNÈ‹˜\žZ[™È™XÍYÚÜÚ][ÛŽÈ‹˜\žZ[™È™XÍYÚÛÛÜŽÈ‹˜\žZ[™È›Ø]YÚ˜Y]\ÎÈ‹˜\žZ[™È›Ø]YÚ][X][ÛŽÈ‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÌˆÙ[\ˆH
YÚÜÚ][Û‹žH
ÈKŒ
H
ˆ
T™\ÛÛ][Û‹žH
ˆJNÈ‹ˆ›Ø]\ÝÔÝ\™ˆH[™Ý
Ù[\ˆHÛÑœ˜YÐÛÛÜ™žJNÈ‹ˆ›Ø]˜Y]\ÈHKŒH\ÝÔÝ\™ˆÈ
YÚ˜Y]\È
ˆPØ[Y\˜V›ÛÛJNÈ‹ˆ›Ø][[œÚ]HHÛ[ÛÝÝ\
ŒKŒ˜Y]\È
ˆYÚ][X][ÛŠNÈ‹ˆ™XÍÛÛÜˆH™XÍ
[[œÚ]K[[œÚ]K[[œÚ]KŒ
H
ˆYÚÛÛÜŽÈ‹ˆÛÑœ˜YÐÛÛÜˆH™XÍ
ÛÛÜ‹œ™Øˆ
ˆYÚÛÛÜ‹˜KÛÛÜ‹˜JNÈ‹ŸH—Kš›Ú[Š˜
_JKNLŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔÒS•QÒÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HX]T›Ú™XÝ[Û“X]š^È‹˜]šX]H™XÌˆ[”ÜÚ][ÛŽÈ‹˜]šX]H™XÌˆ[“YÚÜÚ][ÛŽÈ‹˜]šX]H™XÍ[“YÚÛÛÜŽÈ‹˜]šX]H›Ø][“YÚ˜Y]\ÎÈ‹˜]šX]H›Ø][“YÚ][X][ÛŽÈ‹˜\žZ[™È™XÍYÚÜÚ][ÛŽÈ‹˜\žZ[™È™XÍYÚÛÛÜŽÈ‹˜\žZ[™È›Ø]YÚ˜Y]\ÎÈ‹˜\žZ[™È›Ø]YÚ][X][ÛŽÈ‹›ÚYXZ[ˆ

H‹žÈ‹ˆYÚÛÛÜˆH[“YÚÛÛÜŽÈ‹ˆYÚ˜Y]\ÈH[“YÚ˜Y]\ÎÈ‹ˆYÚ][X][ÛˆH[“YÚ][X][ÛŽÈ‹ˆYÚÜÚ][ÛˆHT›Ú™XÝ[Û“X]š^
ˆ™XÍ
[“YÚÜÚ][Û‹KŒKŒ
NÈ‹ˆÛÔÜÚ][ÛˆHT›Ú™XÝ[Û“X]š^
ˆ™XÍ
[”ÜÚ][Û‹KŒKŒ
NÈ‹ŸH—Kš›Ú[Š˜
_JKÍŽNŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔÔÕ–Ñ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\ŽÈ‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹›ÚYXZ[ˆ

H‹žÈ‹ˆÛÑœ˜YÐÛÛÜˆH^\™L‘
SXZ[”Ø[\\‹Ý]^ÛÛÜ™
NÈ‹ŸH—Kš›Ú[Š˜
_JKMŒÎŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔUPQÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹˜]šX]H™XÌˆ[”ÜÚ][ÛŽÈ‹˜]šX]H™XÌˆ[•^ÛÛÜ™È‹˜\žZ[™È™XÌˆÝ]œ˜YÐÛÛÜ™È‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹›ÚYXZ[ˆ

H‹žÈ‹ˆÝ]œ˜YÐÛÛÜ™H[”ÜÚ][Û‹žH
ˆH
ÈNÈ‹ˆÝ]^ÛÛÜ™H[•^ÛÛÜ™È‹ˆÛÔÜÚ][ÛˆH™XÍ
[”ÜÚ][Û‹JNÈ‹ŸH—Kš›Ú[Š˜
_JKMMŒNŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔÒS‘ÓWÑ”È‹ˆÚY™YˆÓÑ”QÓQS•Ô‘PÒTÒSÓ—ÒQÒ‹œ™XÚ\Ú[ÛˆYÚ›Ø]È‹ˆÙ[ÙH‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹ˆÙ[™Yˆ‹[šY›Ü›HØ[\\Œ‘SXZ[”Ø[\\ŽÈ‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆ™XÍ^\™HH^\™L‘
SXZ[”Ø[\\‹Ý]^ÛÛÜ™
NÈ‹ˆ™XÍ^[H™XÍ
Ý][˜™Üˆ
ˆÝ][˜KÝ][˜JNÈ‹ˆ™XÍÛÛÜˆH^\™H
ˆ^[È‹ˆYˆ
Ý][Y™™XÝOHKŒ
H‹ˆÈ‹ˆÛÛÜ‹œ™ØˆHZ^
^\™Kœ™Ø‹Ý][˜™Üˆ
ˆÝ][˜K^\™K˜JNÈ‹ˆH‹ˆ[ÙHYˆ
Ý][Y™™XÝOH‹Œ
H‹ˆÈ‹ˆÛÛÜˆH^[È‹ˆH‹ˆÛÑœ˜YÐÛÛÜˆHÛÛÜŽÈ‹ŸH—Kš›Ú[Š˜
_JKŒÌŒŽŠOžÜ™^ÜÏVÈˆÙYš[™HÒQT—ÓSQHTÑT—ÔÒS‘ÓWÕ”È‹œ™XÚ\Ú[ÛˆYY][\›Ø]È‹[šY›Ü›HX]T›Ú™XÝ[Û“X]š^È‹[šY›Ü›H™XÌˆT™\ÛÛ][ÛŽÈ‹˜]šX]H™XÌˆ[”ÜÚ][ÛŽÈ‹˜]šX]H™XÌˆ[•^ÛÛÜ™È‹˜]šX]H›Ø][•^YÈ‹˜]šX]H›Ø][•[Y™™XÝÈ‹˜]šX]H™XÍ[•[È‹˜\žZ[™È™XÌˆÝ]^ÛÛÜ™È‹˜\žZ[™È›Ø]Ý][Y™™XÝÈ‹˜\žZ[™È™XÍÝ][È‹›ÚYXZ[ˆ

H‹žÈ‹ˆÛÔÜÚ][ÛˆHT›Ú™XÝ[Û“X]š^
ˆ™XÍ
[”ÜÚ][Û‹KŒKŒ
NÈ‹ˆÝ]^ÛÛÜ™H[•^ÛÛÜ™È‹ˆÝ][H[•[È‹ˆÝ][Y™™XÝH[•[Y™™XÝÈ‹ŸH—Kš›Ú[Š˜
_JKLÍLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚÝÛœÝÜ›K˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒŒÈÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐY›[™œ˜YÎ
ÍMÊKš]X\X\ÚÑœ˜YÎ
ÎL
Kš]X\X\ÚÕ™\
LNLJKÛÛÜ“X]š^œ˜YÎ
MŒŽLÊKÛÜQœ˜YÎ
ÍŽŠK–˜\œ™[œ˜YÎ
NLMMJK–›ÛÛQœ˜YÎ

K–›\’YÚœ˜YÎ
MÌŽ
K–›\“ÝÑœ˜YÎ
MLM
K–›\“YYœ˜YÎ
LLÎ
K–›ÚÙZœ˜YÎ
LŒL
K–Ú\˜ÛQœ˜YÎ
LNNJK–\ÜXÙ[Y[œ˜YÎ
ÎÎ
K–ÛÝÑœ˜YÎ
NMŠK–Ü˜YY[œ˜YÎ
ÌŒÊK–^[]Qœ˜YÎ
LÌJK–ÚYÝÑœ˜YÎ
LNMJK–Ú[™Qœ˜YÎ
Ì
K–šYÛ™]Qœ˜YÎ
ÎLJK–Ú\Qœ˜YÎ
ŽÎ
KYÚœ˜YÎ
ÌLŒÊK[™X\›[™œ˜YÎ
ÊKY\Úœ˜YÎ
LŒM
KY\Ú™\
ÎMLÊK[Øš[Qœ˜YÎ
ŒŒMÊK[Øš[U™\
ÎM
K][Qœ˜YÎ
N
K][U™\
ÊKÚ[YÚœ˜YÎ
LÊKÚ[YÚ™\
NL
KÜÝ–œ˜YÎ
ÍŽJK]XY™\
MŒÊKÚ[™ÛQœ˜YÎ
MMŒJKÚ[™ÛU™\
ŒÌŒŠ__JKLÍMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹‹J^Ý\ËÙX‘Ó]šX“ØØ][ÛKLK\Ë™Û\‹\Ëœ›ÙÜ˜[O[‹\Ë›˜[YOYK\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^ÚYŠ\Ëœ›ÙÜ˜[KÙX‘Ó›ÙÜ˜[OOO[[
^Ý\ËÙX‘Ó]šX“ØØ][ÛKLNÜ™]\›Ÿ]˜\ˆ]\Ë™ÛÚš\ÐÛÛ^ÜÝ

_
\ËÙX‘Ó]šX“ØØ][ÛZ™Ù]]šX“ØØ][ÛŠ\Ëœ›ÙÜ˜[KÙX‘Ó›ÙÜ˜[K\Ë›˜[YJJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë™Û[[\Ëœ›ÙÜ˜[O[[\Ë›˜[YO[[\ËÙX‘Ó]šX“ØØ][ÛKL__JNÜ™^ÜÏXßJKŒLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹‹KÊ^Ý\ËÙX‘ÓY™™\[[\Ë™Û\‹\Ëš[š]X[]SÜ”Ú^™O[‹\Ë˜Y™™\•\OYK\Ë˜Y™™\•\ØYÙO\Ë\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^ÚYŠ\Ëš[š]X[]SÜ”Ú^™HOO[[
^Ý˜\ˆ]\Ë™ÛÚYŠZš\ÐÛÛ^ÜÝ

J^Ý˜\ˆ]\Ë˜Y™™\•\KZ˜Ü™X]PY™™\Š
NÝ\ËÙX‘ÓY™™\[‹˜š[™Y™™\Š‹\ËÙX‘ÓY™™\ŠK˜Y™™\‘]J‹\Ëš[š]X[]SÜ”Ú^™K\Ë˜Y™™\•\ØYÙJK˜š[™Y™™\Š‹[
___K\Ý›ÞN™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™ÛÚš\ÐÛÛ^ÜÝ

_™[]PY™™\Š\ËÙX‘ÓY™™\ŠK\ËÙX‘ÓY™™\[[\Ëš[š]X[]SÜ”Ú^™O[[\Ë™Û[[_JNÜ™^ÜÏXßJKÎÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ^ÌÍŒMˆ’[˜ÛÛ\]H]XÚY[‹ÍŒMNˆ“Z\ÜÚ[™È]XÚY[‹ÍŒMÎˆ’[˜ÛÛ\]H[Y[œÚ[ÛœÈ‹ÍŒŒNˆ‘œ˜[YXY™™\ˆ[œÝ\ÜYŸK[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹KËËJ^Ý\ËÙX‘Óœ˜[YXY™™\[[\Ë™Û[‹\ËÚYYK\ËšZYÚ\Ë\Ëœ™[™\•^\™O[Ë\Ë˜Y\Ý[˜Ú[Y™™\HHZK\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™ÛÚYŠ\‹š\ÐÛÛ^ÜÝ

J^Ý˜\ˆ]\Ëœ™[™\•^\™KOLÏ\‹˜Ü™X]Qœ˜[YXY™™\Š
NÚYŠ\ËÙX‘Óœ˜[YXY™™\\Ë‹˜š[™œ˜[YXY™™\Š‹‘”SQP•Q‘‘T‹ÊK‹š\Ô™[™\•^\™OHL‹š\Ð[T™[][\YYHLK‹™œ˜[YXY™™\•^\™L‘
‹‘”SQP•Q‘‘T‹‹ÓÓÔ—ÐUPÒQS•‹•VT‘WÌ‘‹ÙX‘Ó^\™K
KO\‹˜ÚXÚÑœ˜[YXY™™\”Ý]\Ê‹‘”SQP•Q‘‘TŠKHOO\‹‘”SQP•Q‘‘T—ÐÓÓTUJ]›ÝÈ™]È\œ›ÜŠ‘œ˜[YXY™™\ˆÝ]\ÎˆŠÊÖÙW_JJNÚYŠ\Ë˜Y\Ý[˜Ú[Y™™\Š^Ý˜\ˆÏ\‹˜Ü™X]T™[™\˜Y™™\Š
NÜ‹˜š[™™[™\˜Y™™\Š‹”‘S‘T•Q‘‘T‹ÊK‹œ™[™\˜Y™™\”ÝÜ˜YÙJ‹”‘S‘T•Q‘‘T‹‹‘TÔÕSÒS\ËÚY\ËšZYÚ
K‹™œ˜[YXY™™\”™[™\˜Y™™\Š‹‘”SQP•Q‘‘T‹‹‘TÔÕSÒSÐUPÒQS•‹”‘S‘T•Q‘‘T‹Ê_\‹˜š[™œ˜[YXY™™\Š‹‘”SQP•Q‘‘T‹[
__K\Ý›ÞN™[˜Ý[ÛŠ
^ÚYŠ\ËÙX‘Óœ˜[YXY™™\ˆOO[[
^Ý˜\ˆ]\Ë™ÛÚYŠ\‹š\ÐÛÛ^ÜÝ

J^Ü‹˜š[™œ˜[YXY™™\Š‹‘”SQP•Q‘‘T‹\ËÙX‘Óœ˜[YXY™™\ŠNÝ˜\ˆ\‹™Ù]œ˜[YXY™™\]XÚY[\˜[Y]\Š‹‘”SQP•Q‘‘T‹‹ÓÓÔ—ÐUPÒQS•‹‘”SQP•Q‘‘T—ÐUPÒQS•ÓÐ’‘PÕÓSQJNÛˆOO[[	‰Š‹™œ˜[YXY™™\•^\™L‘
‹‘”SQP•Q‘‘T‹‹ÓÓÔ—ÐUPÒQS•‹•VT‘WÌ‘[
K‹™[]U^\™JŠJNÝ˜\ˆO\‹™Ù]œ˜[YXY™™\]XÚY[\˜[Y]\Š‹‘”SQP•Q‘‘T‹‹‘TÔÕSÒSÐUPÒQS•‹‘”SQP•Q‘‘T—ÐUPÒQS•ÓÐ’‘PÕÓSQJNÙHOO[[	‰œ‹™[]T™[™\˜Y™™\ŠJK‹˜š[™œ˜[YXY™™\Š‹‘”SQP•Q‘‘T‹[
K‹™[]Qœ˜[YXY™™\Š\ËÙX‘Óœ˜[YXY™™\Š_]\Ëœ™[™\•^\™O[[\ËÙX‘Óœ˜[YXY™™\[[\Ë™Û[[__JNÜ™^ÜÏZJKMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹‹J^Ý\ËÙX‘Ó›ÙÜ˜[O[[\Ë™Û\‹\Ë™\^ÛÝ\˜ÙO[‹\Ë™œ˜YÛY[ÛÝ\˜ÙOYK\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™ÛÚYŠZš\ÐÛÛ^ÜÝ

J^Ý˜\ˆZ˜Ü™X]T›ÙÜ˜[J
KZ˜Ü™X]TÚY\Š•‘T•VÔÒQTŠKOZ˜Ü™X]TÚY\Š‘”QÓQS•ÔÒQTŠNÚœÚY\”ÛÝ\˜ÙJ‹\Ë™\^ÛÝ\˜ÙJKœÚY\”ÛÝ\˜ÙJK\Ë™œ˜YÛY[ÛÝ\˜ÙJK˜ÛÛ\[TÚY\ŠŠK˜ÛÛ\[TÚY\ŠJNÝ˜\ˆÏXÚY\ˆ˜Z[Y‚˜ÚYŠZ™Ù]ÚY\”\˜[Y]\Š‹ÓÓTSWÔÕUTÊJ]›ÝÈ™]È\œ›ÜŠ•™\^ŠÜÊÚ™Ù]ÚY\’[™›ÓÙÊŠJNÚYŠZ™Ù]ÚY\”\˜[Y]\ŠKÓÓTSWÔÕUTÊJ]›ÝÈ™]È\œ›ÜŠ‘œ˜YÛY[ŠÜÊÚ™Ù]ÚY\’[™›ÓÙÊJJNÚYŠ˜]XÚÚY\Š‹ŠK˜]XÚÚY\Š‹JK›[šÔ›ÙÜ˜[JŠKZ™Ù]›ÙÜ˜[T\˜[Y]\Š‹“S’×ÔÕUTÊJ]›ÝÈ™]È\œ›ÜŠ“[šÈŠÜÊÚ™Ù]›ÙÜ˜[R[™›ÓÙÊŠJNÚ\ÙT›ÙÜ˜[JŠK\ËÙX‘Ó›ÙÜ˜[O\Ÿ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËÙX‘Ó›ÙÜ˜[I‰Š\Ë™Ûš\ÐÛÛ^ÜÝ

_\Ë™Û™[]T›ÙÜ˜[J\ËÙX‘Ó›ÙÜ˜[JK\ËÙX‘Ó›ÙÜ˜[O[[\Ë™Û[[
__JNÜ™^ÜÏXßJKÍLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÌ
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹KËËKK‹K‹KÊ^Ý\ËÙX‘Ó^\™O[[\Ëš\Ô™[™\•^\™OHLK\Ë™Û[‹\Ë›Z\]™[YK\Ë›Z[‘š[\\Ë\Ë›XYÑš[\[Ë\ËÜ˜\ZK\ËÜ˜\ÏXK\Ë™›Ü›X][\Ëœ^[ÏY‹\ËÚY]K\ËšZYÚ]‹\ËœXO[OÏÈL\Ë™›Ü˜ÙTÚ^™OHH^\Ë™›\OHHYË\Ë—×ÔÔPÕÔ—ÓY]Y]O^ßK\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™ÛÚYŠ\‹š\ÐÛÛ^ÜÝ

J^ÚYŠ\Ëœ^[È[œÝ[˜Ù[Ùˆ
^Ý\ËÙX‘Ó^\™O]\Ëœ^[ËÙX‘Ó^\™NÜ™]\›Ÿ]˜\ˆ\‹˜Ü™X]U^\™J
NÛ‹—×ÔÔPÕÔ—ÓY]Y]O]\Ë—×ÔÔPÕÔ—ÓY]Y]K\ËÙX‘Ó^\™O[‹\Ë—Ü›ØÙ\ÜÕ^\™J
__K\]N™[˜Ý[ÛŠ‹‹KËËKKŠ^ÚYŠJOOLOOOL
J^Ý\Ëœ^[Ï\‹\ËÚY[‹\ËšZYÚYK\Ë™›\O\Ë\ËÜ˜\Ï[Ë\ËÜ˜\ZK\Ë›Z[‘š[\XK\Ë›XYÑš[\[\Ë™›Ü›X]YŽÝ˜\ˆO]\Ë™ÛÝKš\ÐÛÛ^ÜÝ

_\Ë—Ü›ØÙ\ÜÕ^\™J
__KÜ›ØÙ\ÜÕ^\™N™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™ÛÜ‹˜XÝ]™U^\™J‹•VT‘L
NÝ˜\ˆ\‹™Ù]\˜[Y]\Š‹•VT‘WÐ’S‘S‘×Ì‘
NÜ‹˜š[™^\™J‹•VT‘WÌ‘\ËÙX‘Ó^\™JK‹^\˜[Y]\šJ‹•VT‘WÌ‘‹•VT‘WÓRS—Ñ’ST‹\Ë›Z[‘š[\ŠK‹^\˜[Y]\šJ‹•VT‘WÌ‘‹•VT‘WÓPQ×Ñ’ST‹\Ë›XYÑš[\ŠK‹^\˜[Y]\šJ‹•VT‘WÌ‘‹•VT‘WÕÔTÔË\ËÜ˜\ÊK‹^\˜[Y]\šJ‹•VT‘WÌ‘‹•VT‘WÕÔTÕ\ËÜ˜\
K‹œ^[ÝÜ™ZJ‹•S”PÒ×Ô‘SUSTWÐSWÕÑP‘Ó\ËœXJK‹œ^[ÝÜ™ZJ‹•S”PÒ×Ñ“TÖWÕÑP‘Ó\Ë™›\JNÝ˜\ˆO]\Ëœ^[ËÏ]\Ë›Z\]™[Ï]\ËÚYO]\ËšZYÚO]\Ë™›Ü›X]HLNÚYŠOO[[
\‹^[XYÙL‘
‹•VT‘WÌ‘ËKËKK‹•S”ÒQÓ‘QÐ–UK[
KXÊËJNÙ[ÙHYŠK˜ÛÛ\™\ÜÙY
^ÛÏYKÚYOYKšZYÚYK™Ù[™\˜]SZ\X\Ù›ÜŠ˜\ˆLÙK›Z\X\Ë›[™ÝÙŠÊÊ\‹˜ÛÛ\™\ÜÙY^[XYÙL‘
‹•VT‘WÌ‘‹Kš[\›˜[›Ü›X]K›Z\X\ÖÙ—KÚYK›Z\X\ÖÙ—KšZYÚK›Z\X\ÖÙ—K™]J_Y[ÙHH[œÝ[˜Ù[ÙˆZ[\œ˜^OÊ‹^[XYÙL‘
‹•VT‘WÌ‘ËKËKK‹•S”ÒQÓ‘QÐ–UKJKXÊËJJNŠ\Ë™›Ü˜ÙTÚ^™_
ÏYKÚYOYKšZYÚ
K‹^[XYÙL‘
‹•VT‘WÌ‘ËKK‹•S”ÒQÓ‘QÐ–UKJKXÊËJJNÛ	‰œ‹™Ù[™\˜]SZ\X\
‹•VT‘WÌ‘
KÜ‹˜š[™^\™J‹•VT‘WÌ‘ŠNœ‹˜š[™^\™J‹•VT‘WÌ‘[
_KÜXÝÜ“Y]Y]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—×ÔÔPÕÔ—ÓY]Y]_KÙ]™[˜Ý[ÛŠŠ^Ý\Ë—×ÔÔPÕÔ—ÓY]Y]O\‹\Ë™Ûš\ÐÛÛ^ÜÝ

_
\ËÙX‘Ó^\™K—×ÔÔPÕÔ—ÓY]Y]O\Š__K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËÙX‘Ó^\™HOO[[	‰Š\Ë™Ûš\ÐÛÛ^ÜÝ

_\Ëœ^[È[œÝ[˜Ù[Ùˆ\Ë™Û™[]U^\™J\ËÙX‘Ó^\™JK\Ëœ^[Ï[[\ËÙX‘Ó^\™O[[\Ë™Û[[
__JNÜ™^ÜÏZJKMÌNÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹‹J^Ý\ËÙX‘Ó[šY›Ü›SØØ][Û[[\Ë™Û\‹\Ëœ›ÙÜ˜[O[‹\Ë›˜[YOYK\Ë˜Ü™X]T™\ÛÝ\˜ÙJ
_KÜ™X]T™\ÛÝ\˜ÙN™[˜Ý[ÛŠ
^ÚYŠ\Ëœ›ÙÜ˜[KÙX‘Ó›ÙÜ˜[OOO[[
^Ý\ËÙX‘Ó[šY›Ü›SØØ][Û[[Ü™]\›Ÿ]˜\ˆ]\Ë™ÛÚš\ÐÛÛ^ÜÝ

_
\ËÙX‘Ó[šY›Ü›SØØ][ÛZ™Ù][šY›Ü›SØØ][ÛŠ\Ëœ›ÙÜ˜[KÙX‘Ó›ÙÜ˜[K\Ë›˜[YJJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë™Û[[\Ëœ›ÙÜ˜[O[[\Ë›˜[YO[[\ËÙX‘Ó[šY›Ü›SØØ][Û[[_JNÜ™^ÜÏXßJKMLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[š˜[Z[ˆˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ^ÕÙX‘Ó]šX“ØØ][Û•Ü˜\\Ž
LÍMÊKÙX‘ÓY™™\•Ü˜\\Ž
ŒLŽ
KÙX‘Ó›ÙÜ˜[UÜ˜\\Ž
MŠKÙX‘Ó^\™UÜ˜\\Ž
ÍLJKÙX‘Óœ˜[YXY™™\•Ü˜\\Ž
ÎÊKÙX‘Ó[šY›Ü›SØØ][Û•Ü˜\\Ž
MÌNÊ_NÜ™^ÜÏYJKÍLÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÍMŒ
KÏ]
ÍNJK]
LÌNJK]
LÎLŠK]
MÍ
KO]
ÊKÏ]
MÎLJKÏ]
ÍÊKO]
NN
KO]
ŽMÍÊK]
ÎJK]
MMJKO]
MNÊK]
ŒNJKO]
ÎN
K[™]ÈÊÑ^[™Îœ‹[š]X[^™N™[˜Ý[ÛŠJ^Ü‹˜Ø[
\ÊK\Ë™Ø[YO^K\Ë˜Ø[˜\Ë\Ë˜Ø[˜\Ð›Ý[™Ï[™]È\Ëœ\™[[[\Ëœ\™[\ÕÚ[™ÝÏHLK\Ëœ\™[Ú^™O[™]È‹\Ë™Ø[YTÚ^™O[™]È‹\Ë˜˜\ÙTÚ^™O[™]È‹\Ë™\Ü^TÚ^™O[™]È‹\ËœØØ[S[ÙOY”ÐÐSWÓSÑK““Ó‘K\Ëž›ÛÛOLK\Ë—Ü™\Ù]›ÛÛOHLK\Ë™\Ü^TØØ[O[™]ÈŠKJK\Ë˜]]Ô›Ý[™HLK\Ë˜]]ÐÙ[\YÑS•T‹““×ÐÑS•T‹\Ë›ÜšY[][ÛY“Ô’QS•USÓ‹“S‘ÐÐTK\Ë™[ØÜ™Y[‹\Ë™[ØÜ™Y[•\™Ù][[\Ë—ØÜ™X]Y[ØÜ™Y[•\™Ù]HLK\Ë™\OHLK\Ëœ™\Ú^™R[\˜[ML\Ë—Û\ÝÚXÚÏL\Ë—ØÚXÚÓÜšY[][ÛHLK\Ë™Û[\Ý[™\œÏ^ÛÜšY[][ÛÚ[™ÙN˜KÚ[™ÝÔ™\Ú^™N˜K[ØÜ™Y[Ú[™ÙN˜K[ØÜ™Y[‘\œ›ÜŽ˜__K™P›ÛÝ™[˜Ý[ÛŠ
^Ý\Ëœ\œÙPÛÛ™šYÊ\Ë™Ø[YK˜ÛÛ™šYÊK\Ë™Ø[YK™]™[Ë›Û˜ÙJK“ÓÕ\Ë˜›ÛÝ\Ê_K›ÛÝ™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë™Ø[YNÝ\Ë˜Ø[˜\ÏYË˜Ø[˜\Ë\Ë™[ØÜ™Y[YË™]šXÙK™[ØÜ™Y[ŽÝ˜\ˆO]\ËœØØ[S[ÙNÞHOOY”ÐÐSWÓSÑK”‘TÒV‘I‰žHOOY”ÐÐSWÓSÑK‘VS‘	‰\Ë™\Ü^TÚ^™KœÙ]\ÜXÝ[ÙJJKOOOY”ÐÐSWÓSÑK““Ó‘OÝ\Ëœ™\Ú^™J\ËÚY\ËšZYÚ
NŠ\Ë™Ù]\™[›Ý[™Ê
K\Ëœ\™[Ú^™KÚYŒ	‰\Ëœ\™[Ú^™KšZYÚŒ	‰\Ë™\Ü^TÚ^™KœÙ]\™[
\Ëœ\™[Ú^™JK\Ëœ™Yœ™\Ú

JKË™]™[Ë›ÛŠK”‘WÔÕT\ËœÝ\\ÊKË™]™[Ë›Û˜ÙJK”‘PQK\Ëœ™Yœ™\Ú\ÊKË™]™[Ë›Û˜ÙJK‘TÕ“ÖK\Ë™\Ý›ÞK\ÊK\ËœÝ\\Ý[™\œÊ
_K\œÙPÛÛ™šYÎ™[˜Ý[ÛŠÊ^Ý\Ë™Ù]\™[
ÊK\Ë™Ù]\™[›Ý[™Ê
NÝ˜\ˆOYËÚYYËšZYÚÏYËœØØ[S[ÙKOYËž›ÛÛKOYË˜]]Ô›Ý[™ÚYŠ\[ÙˆOOHœÝš[™ÈŠZYŠKœÝXœÝŠLJHOOH‰HŠ^O\\œÙR[
KL
NÙ[Ù^Ý˜\ˆ]\Ëœ\™[Ú^™KÚYÔOOL	‰Š]Ú[™ÝËš[›™\•ÚY
NÝ˜\ˆO\\œÙR[
KL
KÌLÞOSX]™›ÛÜŠ
“J_ZYŠ\[ÙˆOHœÝš[™ÈŠZYŠœÝXœÝŠLJHOOH‰HŠU\\œÙR[
L
NÙ[Ù^Ý˜\ˆ]\Ëœ\™[Ú^™KšZYÚÔOOL	‰Š]Ú[™ÝËš[›™\’ZYÚ
NÝ˜\ˆ\\œÙR[
L
KÌLÕSX]™›ÛÜŠŠ‘Š_]\ËœØØ[S[ÙOPË\Ë˜]]Ô›Ý[™PK\Ë˜]]ÐÙ[\YË˜]]ÐÙ[\‹\Ëœ™\Ú^™R[\˜[YËœ™\Ú^™R[\˜[I‰ŠOSX]™›ÛÜŠJKSX]™›ÛÜŠ
JK\Ë™Ø[YTÚ^™KœÙ]Ú^™JK
KOOOY–“ÓÓK“PVÖ“ÓÓI‰ŠO]\Ë™Ù]X^›ÛÛJ
JK\Ëž›ÛÛOQKHOOLI‰Š\Ë—Ü™\Ù]›ÛÛOHL
K\Ë˜˜\ÙTÚ^™KœÙ]Ú^™JK
KI‰Š\Ë˜˜\ÙTÚ^™KÚYSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KÚY
K\Ë˜˜\ÙTÚ^™KšZYÚSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KšZYÚ
JKË›Z[•ÚYŒ	‰\Ë™\Ü^TÚ^™KœÙ]Z[ŠË›Z[•ÚY
‘KË›Z[’ZYÚ
‘JKË›X^ÚYŒ	‰\Ë™\Ü^TÚ^™KœÙ]X^
Ë›X^ÚY
‘KË›X^ZYÚ
‘JK\Ë™\Ü^TÚ^™KœÙ]Ú^™JK
K
ËœÛ˜\ÚYŒËœÛ˜\ZYÚŒ
I‰\Ë™\Ü^TÚ^™KœÙ]Û˜\
ËœÛ˜\ÚYËœÛ˜\ZYÚ
K\Ë›ÜšY[][ÛZJK
_KÙ]\™[™[˜Ý[ÛŠÊ^Ý˜\ˆOYËœ\™[ÚYŠHOO[[
^ÚYŠ\Ëœ\™[[ÊJK\Ëœ\™[\ÕÚ[™ÝÏ]\Ëœ\™[OOYØÝ[Y[˜›ÙKË™^[™\™[	‰™ËœØØ[S[ÙHOOY”ÐÐSWÓSÑK““Ó‘J^Ý˜\ˆ]\Ëœ\™[™Ù]›Ý[™[™ÐÛY[™XÝ

NÊ\Ëœ\™[\ÕÚ[™ÝßšZYÚOOL
I‰ŠØÝ[Y[™ØÝ[Y[[[Y[œÝ[KšZYÚHŒL	H‹ØÝ[Y[˜›ÙKœÝ[KšZYÚHŒL	H‹]\Ëœ\™[™Ù]›Ý[™[™ÐÛY[™XÝ

K]\Ëœ\™[\ÕÚ[™ÝÉ‰•šZYÚOOL	‰Š\Ëœ\™[œÝ[K›Ý™\™›ÝÏHšY[ˆ‹\Ëœ\™[œÝ[KÚYHŒL	H‹\Ëœ\™[œÝ[KšZYÚHŒL	HŠJ_YË™[ØÜ™Y[•\™Ù]	‰ˆ]\Ë™[ØÜ™Y[•\™Ù]	‰Š\Ë™[ØÜ™Y[•\™Ù][ÊË™[ØÜ™Y[•\™Ù]
J__KÙ]\™[›Ý[™Î™[˜Ý[ÛŠ
^ÚYŠ]\Ëœ\™[
\™]\›ˆLNÝ˜\ˆÏ]\Ëœ\™[Ú^™KO]\Ëœ\™[™Ù]›Ý[™[™ÐÛY[™XÝ

NÝ\Ëœ\™[\ÕÚ[™ÝÉ‰\Ë™Ø[YK™]šXÙK›ÜËšSÔÉ‰ŠKšZYÚ\ÊL
JNÝ˜\ˆ^KÚYÏ^KšZYÚÚYŠËÚYOOUËšZYÚOOPÊ\™]\›ˆËœÙ]Ú^™JÊKLÚYŠ\Ë˜Ø[˜\Ê^Ý˜\ˆO]\Ë˜Ø[˜\Ð›Ý[™ËO]\Ë˜Ø[˜\Ë™Ù]›Ý[™[™ÐÛY[™XÝ

NÚYŠKžOOQKžKžHOOQKžJ\™]\›ˆL\™]\›ˆL_KØÚÓÜšY[][ÛŽ™[˜Ý[ÛŠÊ^Ý˜\ˆO\ØÜ™Y[‹›ØÚÓÜšY[][ÛŸØÜ™Y[‹›[Þ“ØÚÓÜšY[][ÛŸØÜ™Y[‹›\ÓØÚÓÜšY[][ÛŽÜ™]\›ˆOÞK˜Ø[
ØÜ™Y[‹ÊNˆL_KÙ]\™[Ú^™N™[˜Ý[ÛŠËJ^Ü™]\›ˆ\Ëœ\™[Ú^™KœÙ]Ú^™JËJK\Ëœ™Yœ™\Ú

_KÙ]Ø[YTÚ^™N™[˜Ý[ÛŠËJ^Ý˜\ˆ]\Ë˜]]Ô›Ý[™Õ	‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJNÝ˜\ˆÏ]\ËÚYO]\ËšZYÚÜ™]\›ˆ\Ë™Ø[YTÚ^™Kœ™\Ú^™JËJK\Ë˜˜\ÙTÚ^™Kœ™\Ú^™JËJK	‰Š\Ë˜˜\ÙTÚ^™KÚYSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KÚY
K\Ë˜˜\ÙTÚ^™KšZYÚSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KšZYÚ
JK\Ë™\Ü^TÚ^™KœÙ]\ÜXÝ˜][ÊËÞJK\Ë˜Ø[˜\ËÚY]\Ë˜˜\ÙTÚ^™KÚY\Ë˜Ø[˜\ËšZYÚ]\Ë˜˜\ÙTÚ^™KšZYÚ\Ëœ™Yœ™\Ú
ËJ_K™\Ú^™N™[˜Ý[ÛŠËJ^Ý˜\ˆ]\Ëž›ÛÛKÏ]\Ë˜]]Ô›Ý[™ÐÉ‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJNÝ˜\ˆO]\ËÚYO]\ËšZYÚÝ\Ë™Ø[YTÚ^™Kœ™\Ú^™JËJK\Ë˜˜\ÙTÚ^™Kœ™\Ú^™JËJKÉ‰Š\Ë˜˜\ÙTÚ^™KÚYSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KÚY
K\Ë˜˜\ÙTÚ^™KšZYÚSX]™›ÛÜŠ\Ë˜˜\ÙTÚ^™KšZYÚ
JK\Ë™\Ü^TÚ^™KœÙ]Ú^™JÊ•J•
K\Ë˜Ø[˜\ËÚY]\Ë˜˜\ÙTÚ^™KÚY\Ë˜Ø[˜\ËšZYÚ]\Ë˜˜\ÙTÚ^™KšZYÚÝ˜\ˆ]\Ë˜Ø[˜\ËœÝ[KOYÊ•^J•Ü™]\›ˆÉ‰ŠOSX]™›ÛÜŠJKSX]™›ÛÜŠŠJK
HOOYßˆOO^JI‰ŠÚYSJÈœ‹šZYÚTŠÈœŠK\Ëœ™Yœ™\Ú
KJ_KÙ]›ÛÛN™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ëž›ÛÛOYË\Ë—Ü™\Ù]›ÛÛOHL\Ëœ™Yœ™\Ú

_KÙ]X^›ÛÛN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëž›ÛÛO]\Ë™Ù]X^›ÛÛJ
K\Ë—Ü™\Ù]›ÛÛOHL\Ëœ™Yœ™\Ú

_KÙ]Û˜\™[˜Ý[ÛŠËJ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏL
KOOO]›ÚY	‰ŠOYÊK\Ë™\Ü^TÚ^™KœÙ]Û˜\
ËJK\Ëœ™Yœ™\Ú

_K™Yœ™\Ú™[˜Ý[ÛŠËJ^ÙÏOO]›ÚY	‰ŠÏ]\ËÚY
KOOO]›ÚY	‰ŠO]\ËšZYÚ
K\Ë\]TØØ[J
K\Ë\]P›Ý[™Ê
K\Ë\]SÜšY[][ÛŠ
K\Ë™\Ü^TØØ[KœÙ]
\Ë˜˜\ÙTÚ^™KÚYÝ\Ë˜Ø[˜\Ð›Ý[™ËÚY\Ë˜˜\ÙTÚ^™KšZYÚÝ\Ë˜Ø[˜\Ð›Ý[™ËšZYÚ
NÝ˜\ˆ]\Ë™Ø[YK™ÛPÛÛZ[™\ŽÚYŠ
^Ý\Ë˜˜\ÙTÚ^™KœÙ]ÔÔÊ
NÝ˜\ˆÏ]\Ë˜Ø[˜\ËœÝ[KOUœÝ[NÑK˜[œÙ›Ü›OHœØØ[JŠÝ\Ë™\Ü^TÚ^™KÚYÝ\Ë˜˜\ÙTÚ^™KÚY
È‹ŠÝ\Ë™\Ü^TÚ^™KšZYÚÝ\Ë˜˜\ÙTÚ^™KšZYÚ
ÈŠH‹K›X\™Ú[“YPË›X\™Ú[“YK›X\™Ú[•ÜPË›X\™Ú[•Ü\™]\›ˆ\Ë™[Z]
‹”‘TÒV‘K\Ë™Ø[YTÚ^™K\Ë˜˜\ÙTÚ^™K\Ë™\Ü^TÚ^™KËJK\ßK\]SÜšY[][ÛŽ™[˜Ý[ÛŠ
^ÚYŠ\Ë—ØÚXÚÓÜšY[][ÛŠ^Ý\Ë—ØÚXÚÓÜšY[][ÛHLNÝ˜\ˆÏZJ\ËÚY\ËšZYÚ
NÙÈOO]\Ë›ÜšY[][Û‰‰Š\Ë›ÜšY[][ÛYË\Ë™[Z]
‹“Ô’QS•USÓ—ÐÒS‘ÑKÊJ__K\]TØØ[N™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë˜Ø[˜\ËœÝ[KO]\Ë™Ø[YTÚ^™KÚY]\Ë™Ø[YTÚ^™KšZYÚËKO]\Ëž›ÛÛK]\Ë˜]]Ô›Ý[™ÚYŠ\ËœØØ[S[ÙOOOY”ÐÐSWÓSÑK““Ó‘J]\Ë™\Ü^TÚ^™KœÙ]Ú^™JJK
JKÏ]\Ë™\Ü^TÚ^™KÚYO]\Ë™\Ü^TÚ^™KšZYÚ	‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJK\Ë—Ü™\Ù]›ÛÛI‰ŠËÚYPÊÈœ‹ËšZYÚQJÈœ‹\Ë—Ü™\Ù]›ÛÛOHLJNÙ[ÙHYŠ\ËœØØ[S[ÙOOOY”ÐÐSWÓSÑK”‘TÒV‘J]\Ë™\Ü^TÚ^™KœÙ]Ú^™J\Ëœ\™[Ú^™KÚY\Ëœ\™[Ú^™KšZYÚ
K\Ë™Ø[YTÚ^™KœÙ]Ú^™J\Ë™\Ü^TÚ^™KÚY\Ë™\Ü^TÚ^™KšZYÚ
K\Ë˜˜\ÙTÚ^™KœÙ]Ú^™J\Ë™\Ü^TÚ^™KÚY\Ë™\Ü^TÚ^™KšZYÚ
KÏ]\Ë™\Ü^TÚ^™KÚYO]\Ë™\Ü^TÚ^™KšZYÚ	‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJK\Ë˜Ø[˜\ËÚYPË\Ë˜Ø[˜\ËšZYÚQNÙ[ÙHYŠ\ËœØØ[S[ÙOOOY”ÐÐSWÓSÑK‘VS‘
^Ý˜\ˆO]\Ë™Ø[YK˜ÛÛ™šYËÚY]\Ë™Ø[YK˜ÛÛ™šYËšZYÚ]\Ëœ\™[Ú^™KÚYÏ]\Ëœ\™[Ú^™KšZYÚOQ‹ÓKO]ËÔ‹‹ÒOOÊSKRHOOLÝËÒN”ŠNŠUHOOLÑ‹ÕN“KTŠNÝ˜\ˆZ
‹\Ë™\Ü^TÚ^™K›Z[•ÚY\Ë™\Ü^TÚ^™K›X^ÚY
KZ
\Ë™\Ü^TÚ^™K›Z[’ZYÚ\Ë™\Ü^TÚ^™K›X^ZYÚ
NÝ\Ë˜˜\ÙTÚ^™KœÙ]Ú^™J‹
K\Ë™Ø[YTÚ^™KœÙ]Ú^™J‹
K	‰ŠSX]™›ÛÜŠŠKSX]™›ÛÜŠ
JK\Ë˜Ø[˜\ËÚYP‹\Ë˜Ø[˜\ËšZYÚSÝ˜\ˆÏQŠŠ‹ÓŠKÏ]ÊŠÑ
NÝ\Ë™\Ü^TÚ^™KœÙ]Ú^™JËÊKÏ]\Ë™\Ü^TÚ^™KÚYO]\Ë™\Ü^TÚ^™KšZYÚ	‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJKËÚYPÊÈœ‹ËšZYÚQJÈœŸY[ÙH\Ë™\Ü^TÚ^™KœÙ]Ú^™J\Ëœ\™[Ú^™KÚY\Ëœ\™[Ú^™KšZYÚ
KÏ]\Ë™\Ü^TÚ^™KÚYO]\Ë™\Ü^TÚ^™KšZYÚ	‰ŠÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJJKËÚYPÊÈœ‹ËšZYÚQJÈœŽÝ\Ë™Ù]\™[›Ý[™Ê
K\Ë\]PÙ[\Š
_KÙ]X^›ÛÛN™[˜Ý[ÛŠ
^Ý˜\ˆÏ]J\Ëœ\™[Ú^™KÚY\Ë™Ø[YTÚ^™KÚYL
KO]J\Ëœ\™[Ú^™KšZYÚ\Ë™Ø[YTÚ^™KšZYÚL
NÜ™]\›ˆX]›X^
X]›Z[ŠËJKJ_K\]PÙ[\Ž™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë˜]]ÐÙ[\ŽÚYŠÈOOYÑS•T‹““×ÐÑS•TŠ^Ý˜\ˆO]\Ë˜Ø[˜\Ë^KœÝ[KÏ^K™Ù]›Ý[™[™ÐÛY[™XÝ

KOPËÚYOPËšZYÚSX]™›ÛÜŠ
\Ëœ\™[Ú^™KÚYQJKÌŠKOSX]™›ÛÜŠ
\Ëœ\™[Ú^™KšZYÚPJKÌŠNÙÏOOYÑS•T‹ÑS•T—ÒÔ’V“Ó•SOÓOL™ÏOOYÑS•T‹ÑS•T—Õ‘T•PÐSI‰ŠL
K›X\™Ú[“YT
Èœ‹›X\™Ú[•ÜSJÈœŸ_K\]P›Ý[™Î™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë˜Ø[˜\Ð›Ý[™ËO]\Ë˜Ø[˜\Ë™Ù]›Ý[™[™ÐÛY[™XÝ

NÙËž^K›Y
ÊÚ[™ÝËœYÙVÙ™œÙ]
KJØÝ[Y[™ØÝ[Y[[[Y[˜ÛY[Y
KËžO^KÜ
ÊÚ[™ÝËœYÙVSÙ™œÙ]
KJØÝ[Y[™ØÝ[Y[[[Y[˜ÛY[Ü
KËÚY^KÚYËšZYÚ^KšZYÚK˜[œÙ›Ü›V™[˜Ý[ÛŠÊ^Ü™]\›ŠË]\Ë˜Ø[˜\Ð›Ý[™Ë›Y
J\Ë™\Ü^TØØ[KžK˜[œÙ›Ü›VN™[˜Ý[ÛŠÊ^Ü™]\›ŠË]\Ë˜Ø[˜\Ð›Ý[™ËÜ
J\Ë™\Ü^TØØ[Kž_KÝ\[ØÜ™Y[Ž™[˜Ý[ÛŠÊ^ÙÏOO]›ÚY	‰ŠÏ^Û˜]šYØ][Û•RNˆšYHŸJNÝ˜\ˆO]\Ë™[ØÜ™Y[ŽÚYŠ^K˜]˜Z[X›J^Ý\Ë™[Z]
‹‘•SÐÔ‘QS—ÕS”ÕTÔ•Q
NÜ™]\›ŸZYŠ^K˜XÝ]™J^Ý˜\ˆ]\Ë™Ù][ØÜ™Y[•\™Ù]

NÞKšÙ^X›Ø\™ÕÞKœ™\]Y\ÝJ[[Y[SÕ×ÒÑVP“ÐT‘ÒS”U
N•ÞKœ™\]Y\ÝJÊ__K[ØÜ™Y[”ÝXØÙ\ÜÒ[™\Ž™[˜Ý[ÛŠ
^Ý\Ë™Ù]\™[›Ý[™Ê
K\Ëœ™Yœ™\Ú

K\Ë™[Z]
‹‘S•T—Ñ•SÐÔ‘QSŠ_K[ØÜ™Y[‘\œ›Ü’[™\Ž™[˜Ý[ÛŠÊ^Ý\Ëœ™[[Ý™Q[ØÜ™Y[•\™Ù]

K\Ë™[Z]
‹‘•SÐÔ‘QS—ÑRSQÊ_KÙ][ØÜ™Y[•\™Ù]™[˜Ý[ÛŠ
^ÚYŠ]\Ë™[ØÜ™Y[•\™Ù]
^Ý˜\ˆÏYØÝ[Y[˜Ü™X]Q[[Y[
™]ˆŠNÙËœÝ[K›X\™Ú[HŒ‹ËœÝ[KœY[™ÏHŒ‹ËœÝ[KÚYHŒL	H‹ËœÝ[KšZYÚHŒL	H‹\Ë™[ØÜ™Y[•\™Ù]YË\Ë—ØÜ™X]Y[ØÜ™Y[•\™Ù]HLZYŠ\Ë—ØÜ™X]Y[ØÜ™Y[•\™Ù]
^Ý˜\ˆO]\Ë˜Ø[˜\Ëœ\™[›ÙNÞKš[œÙ\™Y›Ü™J\Ë™[ØÜ™Y[•\™Ù]\Ë˜Ø[˜\ÊK\Ë™[ØÜ™Y[•\™Ù]˜\[™Ú[
\Ë˜Ø[˜\Ê_\™]\›ˆ\Ë™[ØÜ™Y[•\™Ù]K™[[Ý™Q[ØÜ™Y[•\™Ù]™[˜Ý[ÛŠ
^ÚYŠ\Ë—ØÜ™X]Y[ØÜ™Y[•\™Ù]
^Ý˜\ˆÏ]\Ë™[ØÜ™Y[•\™Ù]ÚYŠÉ‰™Ëœ\™[›ÙJ^Ý˜\ˆOYËœ\™[›ÙNÞKš[œÙ\™Y›Ü™J\Ë˜Ø[˜\ËÊKKœ™[[Ý™PÚ[
Ê___KÝÜ[ØÜ™Y[Ž™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë™[ØÜ™Y[ŽÚYŠYË˜]˜Z[X›J\™]\›ˆ\Ë™[Z]
‹‘•SÐÔ‘QS—ÕS”ÕTÔ•Q
KLNÙË˜XÝ]™I‰™ØÝ[Y[ÙË˜Ø[˜Ù[J
K\Ëœ™[[Ý™Q[ØÜ™Y[•\™Ù]

_KX]™Q[ØÜ™Y[”ÝXØÙ\ÜÒ[™\Ž™[˜Ý[ÛŠ
^Ý\Ë™Ù]\™[›Ý[™Ê
K\Ë™[Z]
‹“PU‘WÑ•SÐÔ‘QSŠK\Ëœ™Yœ™\Ú

_KÙÙÛQ[ØÜ™Y[Ž™[˜Ý[ÛŠÊ^Ý\Ë™[ØÜ™Y[‹˜XÝ]™OÝ\ËœÝÜ[ØÜ™Y[Š
N\ËœÝ\[ØÜ™Y[ŠÊ_KÝ\\Ý[™\œÎ™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\ËO]\Ë™Û[\Ý[™\œÎÚYŠK›ÜšY[][ÛÚ[™ÙOY[˜Ý[ÛŠ
^ÙË\]P›Ý[™Ê
KË—ØÚXÚÓÜšY[][ÛHLË™\OHLËœ™Yœ™\Ú

_KKÚ[™ÝÔ™\Ú^™OY[˜Ý[ÛŠ
^ÙË\]P›Ý[™Ê
KË™\OHLKØÜ™Y[‹›ÜšY[][Û‰‰œØÜ™Y[‹›ÜšY[][Û‹˜Y]™[\Ý[™\ÜØÜ™Y[‹›ÜšY[][Û‹˜Y]™[\Ý[™\Š˜Ú[™ÙH‹K›ÜšY[][ÛÚ[™ÙKLJNÚ[™ÝË˜Y]™[\Ý[™\Š›ÜšY[][Û˜Ú[™ÙH‹K›ÜšY[][ÛÚ[™ÙKLJKÚ[™ÝË˜Y]™[\Ý[™\Šœ™\Ú^™H‹KÚ[™ÝÔ™\Ú^™KLJK\Ë™[ØÜ™Y[‹˜]˜Z[X›J^ÞK™[ØÜ™Y[Ú[™ÙOY[˜Ý[ÛŠÊ^Ü™]\›ˆË›Û‘[ØÜ™Y[Ú[™ÙJÊ_KK™[ØÜ™Y[‘\œ›ÜY[˜Ý[ÛŠÊ^Ü™]\›ˆË›Û‘[ØÜ™Y[‘\œ›ÜŠÊ_NÝ˜\ˆVÈÙXšÚ]‹›[Þˆ‹ˆ—NÕ™›Ü‘XXÚ
[˜Ý[ÛŠÊ^ÙØÝ[Y[˜Y]™[\Ý[™\ŠÊÈ™[ØÜ™Y[˜Ú[™ÙH‹K™[ØÜ™Y[Ú[™ÙKLJKØÝ[Y[˜Y]™[\Ý[™\ŠÊÈ™[ØÜ™Y[™\œ›Üˆ‹K™[ØÜ™Y[‘\œ›Ü‹LJ_JKØÝ[Y[˜Y]™[\Ý[™\Š“TÑ[ØÜ™Y[Ú[™ÙH‹K™[ØÜ™Y[Ú[™ÙKLJKØÝ[Y[˜Y]™[\Ý[™\Š“TÑ[ØÜ™Y[‘\œ›Üˆ‹K™[ØÜ™Y[‘\œ›Ü‹LJ__KÛ‘[ØÜ™Y[Ú[™ÙN™[˜Ý[ÛŠ
^ÙØÝ[Y[™[ØÜ™Y[‘[[Y[ØÝ[Y[ÙXšÚ][ØÜ™Y[‘[[Y[ØÝ[Y[›\Ñ[ØÜ™Y[‘[[Y[ØÝ[Y[›[Þ‘[ØÜ™Y[‘[[Y[Ý\Ë™[ØÜ™Y[”ÝXØÙ\ÜÒ[™\Š
NŠ\ËœÝÜ[ØÜ™Y[Š
K\Ë›X]™Q[ØÜ™Y[”ÝXØÙ\ÜÒ[™\Š
J_KÛ‘[ØÜ™Y[‘\œ›ÜŽ™[˜Ý[ÛŠ
^Ý\Ëœ™[[Ý™Q[ØÜ™Y[•\™Ù]

_KÙ]šY]ÔÜ™[˜Ý[ÛŠËJ^ÙÈ[œÝ[˜Ù[Ùˆ_
OYËÏ]›ÚY
KOOO]›ÚY	‰ŠO[™]È
NÝ˜\ˆ]\Ë˜˜\ÙTÚ^™KÏ]\Ëœ\™[Ú^™KO]\Ë˜Ø[˜\Ð›Ý[™ËO]\Ë™\Ü^TØØ[KQKžLÌ‹JKž
Kž
KOQKžOLÌ‹JKžJKžJKŽÐËÚYQKÚYÔUÚY”UÚYJKÚYPËÚY
JKžÝ˜\ˆŽÜ™]\›ˆËšZYÚQKšZYÚÑUšZYÚ‘UšZYÚJKšZYÚPËšZYÚ
JKžKKœÙ]ÊK‹ŠKÉ‰ŠKÚYÏYËž›ÛÛVKšZYÚÏYËž›ÛÛVKK˜Ù[\–YË˜Ù[\–
ÙËœØÜ›ÛK˜Ù[\–OYË˜Ù[\–JÙËœØÜ›ÛJK_KÝ\™[˜Ý[ÛŠËJ^Ý\Ëœ\™[	‰Š\Ë—Û\ÝÚXÚÊÏ^K
\Ë™\_\Ë—Û\ÝÚXÚÏ\Ëœ™\Ú^™R[\˜[
I‰Š\Ë™Ù]\™[›Ý[™Ê
I‰\Ëœ™Yœ™\Ú

K\Ë™\OHLK\Ë—Û\ÝÚXÚÏL
J_KÝÜ\Ý[™\œÎ™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë™Û[\Ý[™\œÎÜØÜ™Y[‹›ÜšY[][Û‰‰œØÜ™Y[‹›ÜšY[][Û‹˜Y]™[\Ý[™\ÜØÜ™Y[‹›ÜšY[][Û‹œ™[[Ý™Q]™[\Ý[™\Š˜Ú[™ÙH‹Ë›ÜšY[][ÛÚ[™ÙKLJNÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\Š›ÜšY[][Û˜Ú[™ÙH‹Ë›ÜšY[][ÛÚ[™ÙKLJKÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\Šœ™\Ú^™H‹ËÚ[™ÝÔ™\Ú^™KLJNÝ˜\ˆOVÈÙXšÚ]‹›[Þˆ‹ˆ—NÞK™›Ü‘XXÚ
[˜Ý[ÛŠ
^ÙØÝ[Y[œ™[[Ý™Q]™[\Ý[™\Š
È™[ØÜ™Y[˜Ú[™ÙH‹Ë™[ØÜ™Y[Ú[™ÙKLJKØÝ[Y[œ™[[Ý™Q]™[\Ý[™\Š
È™[ØÜ™Y[™\œ›Üˆ‹Ë™[ØÜ™Y[‘\œ›Ü‹LJ_JKØÝ[Y[œ™[[Ý™Q]™[\Ý[™\Š“TÑ[ØÜ™Y[Ú[™ÙH‹Ë™[ØÜ™Y[Ú[™ÙKLJKØÝ[Y[œ™[[Ý™Q]™[\Ý[™\Š“TÑ[ØÜ™Y[‘\œ›Üˆ‹Ë™[ØÜ™Y[‘\œ›Ü‹LJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ëœ™[[Ý™P[\Ý[™\œÊ
K\ËœÝÜ\Ý[™\œÊ
K\Ë™Ø[YO[[\Ë˜Ø[˜\Ï[[\Ë˜Ø[˜\Ð›Ý[™Ï[[\Ëœ\™[[[\Ë™[ØÜ™Y[•\™Ù][[\Ëœ\™[Ú^™K™\Ý›ÞJ
K\Ë™Ø[YTÚ^™K™\Ý›ÞJ
K\Ë˜˜\ÙTÚ^™K™\Ý›ÞJ
K\Ë™\Ü^TÚ^™K™\Ý›ÞJ
_K\Ñ[ØÜ™Y[ŽžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[ØÜ™Y[‹˜XÝ]™__KÚYžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™Ø[YTÚ^™KÚY_KZYÚžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™Ø[YTÚ^™KšZYÚ_K\ÔÜ˜Z]žÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›ÜšY[][ÛOOY“Ô’QS•USÓ‹”Ô•RU_K\Ó[™ØØ\NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›ÜšY[][ÛOOY“Ô’QS•USÓ‹“S‘ÐÐT__K\ÑØ[YTÜ˜Z]žÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËšZYÚ\ËÚY_K\ÑØ[YS[™ØØ\NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËÚY\ËšZYÚ__JNÜ™^ÜÏ^JKÍÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ó“×ÐÑS•TŽŒÑS•T—Ð“ÕŒKÑS•T—ÒÔ’V“Ó•SNŒ‹ÑS•T—Õ‘T•PÐSNŒß_JKÎLŒNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÓS‘ÐÐTNˆ›[™ØØ\K\š[X\žH‹S‘ÐÐTWÔÑPÓÓ‘T–Nˆ›[™ØØ\K\ÙXÛÛ™\žH‹Ô•RUˆœÜ˜Z]\š[X\žH‹Ô•RUÔÑPÓÓ‘T–NˆœÜ˜Z]\ÙXÛÛ™\žHŸ_JKLLŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ó“Ó‘NŒÒQÐÓÓ•“Ó×ÒRQÒŒKRQÒÐÓÓ•“Ó×ÕÒQŒ‹’UŒËS•‘SÔ‘TÒV‘NKVS‘Ÿ_JKNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ó“×Ö“ÓÓNŒK“ÓÓWÌ–Œ‹“ÓÓWÍPVÖ“ÓÓN‹L__JKLÍMŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ^ÐÑS•TŽ
ÍÊKÔ’QS•USÓŽ
ÎLŒN
KÐÐSWÓSÑN
LL
K“ÓÓN
J_NÜ™^ÜÏYJKMŒLÎNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™[\™[ØÜ™Y[ˆŸJKŒÌÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™[ØÜ™Y[™˜Z[YŸJKÍLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™[ØÜ™Y[[œÝ\ÜYŸJKLMLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›X]™Y[ØÜ™Y[ˆŸJKŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›ÜšY[][Û˜Ú[™ÙHŸJKÎMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\Ú^™HŸJKMÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÑS•T—Ñ•SÐÔ‘QSŽ
MŒLÎJK•SÐÔ‘QS—ÑRSQ
ŒÌÍŠK•SÐÔ‘QS—ÕS”ÕTÔ•Q
ÍLŠKPU‘WÑ•SÐÔ‘QSŽ
LMLŠKÔ’QS•USÓ—ÐÒS‘ÑN
ŒŠK‘TÒV‘N
ÎMJ__JKLÌÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLŽLJKÏ]
LÍMŒ
K^ÐÙ[\Ž
ÍÊK]™[Î
MÍ
KÜšY[][ÛŽ
ÎLŒN
KØØ[SX[˜YÙ\Ž
ÍLÌJKØØ[S[Ù\Î
LL
K›ÛÛN
J_NÚY
LKËÑS•TŠKY
LKË“Ô’QS•USÓŠKY
LKË”ÐÐSWÓSÑJKY
LKË–“ÓÓJK™^ÜÏZJKÌÎMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏ]
ÍLÍMJKY[˜Ý[ÛŠŠ^Ý˜\ˆ\‹™Ø[YK˜ÛÛ™šYË™Y˜][\ÚXÜÔÞ\Ý[KOY
‹œÙ][™ÜËœ\ÚXÜÈ‹LJNÚYŠJ[‰‰ˆYJJ^Ý˜\ˆÏV×NÚYŠ‰‰œËœ\Ú
ÊŠÈ”\ÚXÜÈŠJKJY›ÜŠ˜\ˆÈ[ˆJ[ÏXÊË˜ÛÛ˜Ø]
”\ÚXÜÈŠJKËš[™^ÙŠÊOOOKLI‰œËœ\Ú
ÊNÜ™]\›ˆß_NÜ™^ÜÏZJKLŒLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏY[˜Ý[ÛŠ
^Ý˜\ˆZœYÚ[œË™Ù]Y˜][ØÙ[™TYÚ[œÊ
KY
œÙ][™ÜËœYÚ[œÈ‹LJNÜ™]\›ˆ\œ˜^Kš\Ð\œ˜^JŠOÛŽœŸ×_NÜ™^ÜÏXßJKÌÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏ^ÙØ[YNˆ™Ø[YH‹™[™\™\Žˆœ™[™\™\ˆ‹[š[\Îˆ˜[š[\È‹ØXÚNˆ˜ØXÚH‹YÚ[œÎˆœYÚ[œÈ‹™YÚ\ÝžNˆœ™YÚ\ÝžH‹ØØ[NˆœØØ[H‹ÛÝ[™ˆœÛÝ[™‹^\™\Îˆ^\™\È‹]™[Îˆ™]™[È‹Ø[Y\˜\Îˆ˜Ø[Y\˜\È‹Yˆ˜Y‹XZÙNˆ›XZÙH‹ØÙ[™TYÚ[ŽˆœØÙ[™H‹\Ü^S\Ýˆ˜Ú[™[ˆ‹YÚÎˆ›YÚÈ‹]Nˆ™]H‹[œ]ˆš[œ]‹ØYˆ›ØY‹[YNˆ[YH‹ÙY[œÎˆÙY[œÈ‹\˜ØYT\ÚXÜÎˆœ\ÚXÜÈ‹[\XÝ\ÚXÜÎˆš[\XÝ‹X]\”\ÚXÜÎˆ›X]\ˆŸNÜ™^ÜÏTßJKMÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ŒÍŽ
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^Ý\ËœÞ\Ï[™]ÈÊ\ËŠK\Ë™Ø[YK\Ë˜[š[\Ë\Ë˜ØXÚK\Ëœ™YÚ\ÝžK\ËœÛÝ[™\Ë^\™\Ë\Ë™]™[Ë\Ë˜Ø[Y\˜\Ë\Ë˜Y\Ë›XZÙK\ËœØÙ[™K\Ë˜Ú[™[‹\Ë›YÚË\Ë™]K\Ëš[œ]\Ë›ØY\Ë[YK\ËÙY[œË\Ëœ\ÚXÜË\Ë›X]\‹\ËœØØ[K\ËœYÚ[œË\Ëœ™[™\™\ŸK\]N™[˜Ý[ÛŠ
^ß_JNÜ™^ÜÏZJKŒLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
NNLÊK]
NM
K]
ÊK]
ÍLMM
KO]
MNJKÏ]
ŽMÍÊKÏ]
MÍŠKO]
ŒÍŽ
KO[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹J^ÚYŠ\Ë™Ø[YOY‹\ËšÙ^\Ï^ßK\ËœØÙ[™\ÏV×K\Ë—Ü[™[™ÏV×K\Ë—ÜÝ\V×K\Ë—Ü]Y]YOV×K\Ë—Ù]O^ßK\Ëš\Ô›ØÙ\ÜÚ[™ÏHLK\Ëš\Ð›ÛÝYHLK\Ë˜Ý\ÝÛUšY]ÜÜÏL\ËœÞ\Ý[TØÙ[™KJ^Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÝWJNÙ›ÜŠ˜\ˆLÝK›[™ÝÝŠÊÊ]\Ë—Ü[™[™Ëœ\Ú
ÚÙ^Nˆ™Y˜][‹ØÙ[™NVÝ—K]]ÔÝ\OOL]Nžß_J_Y‹™]™[Ë›Û˜ÙJ‹”‘PQK\Ë˜›ÛÝ]Y]YK\Ê_K›ÛÝ]Y]YN™[˜Ý[ÛŠ
^ÚYŠ]\Ëš\Ð›ÛÝY
^Ý\ËœÞ\Ý[TØÙ[™O]\Ë˜Ü™X]TØÙ[™Qœ›ÛR[œÝ[˜ÙJ—×ÔÖTÕSH‹™]ÈÊK\Ë™Ø[YK™]™[Ë™[Z]
‹”ÖTÕSWÔ‘PQK\ËœÞ\Ý[TØÙ[™K\ÊNÝ˜\ˆ‹KŽÙ›ÜŠLÛ\Ë—Ü[™[™Ë›[™ÝÛ
ÊÊ^Ù]\Ë—Ü[™[™ÖÛKOY‹šÙ^KY‹œØÙ[™NÝ˜\ˆNÝˆ[œÝ[˜Ù[ÙˆÏÛO]\Ë˜Ü™X]TØÙ[™Qœ›ÛR[œÝ[˜ÙJKŠN\[ÙˆOH›Øš™XÝÛO]\Ë˜Ü™X]TØÙ[™Qœ›ÛSØš™XÝ
KŠN\[ÙˆOH™[˜Ý[Ûˆ‰‰ŠO]\Ë˜Ü™X]TØÙ[™Qœ›ÛQ[˜Ý[ÛŠKŠJKO[KœÞ\ËœÙ][™ÜËšÙ^K\ËšÙ^\ÖÝWO[K\ËœØÙ[™\Ëœ\Ú
JK\Ë—Ù]VÝWI‰ŠKœÞ\ËœÙ][™ÜË™]O]\Ë—Ù]VÝWK™]K\Ë—Ù]VÝWK˜]]ÔÝ\	‰Š‹˜]]ÔÝ\HL
JK
‹˜]]ÔÝ\KœÞ\ËœÙ][™ÜË˜XÝ]™JI‰\Ë—ÜÝ\œ\Ú
J_Y›ÜŠ\Ë—Ü[™[™Ë›[™ÝL\Ë—Ù]O^ßK\Ëš\Ð›ÛÝYHLLÛ\Ë—ÜÝ\›[™ÝÛ
ÊÊY]\Ë—ÜÝ\ÛK\ËœÝ\
ŠNÝ\Ë—ÜÝ\›[™ÝL_K›ØÙ\ÜÔ]Y]YN™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë—Ü[™[™Ë›[™Ý]\Ë—Ü]Y]YK›[™ÝÚYŠJOOL	‰™OOL
J^Ý˜\ˆKŽÚYŠ
^Ù›ÜŠOLÝOÝJÊÊ]]\Ë—Ü[™[™ÖÝWK\Ë˜Y
‹šÙ^K‹œØÙ[™K‹˜]]ÔÝ\‹™]JNÙ›ÜŠOLÝO\Ë—ÜÝ\›[™ÝÝJÊÊ]]\Ë—ÜÝ\ÝWK\ËœÝ\
ŠNÝ\Ë—ÜÝ\›[™ÝL\Ë—Ü[™[™Ë›[™ÝLY›ÜŠOLÝO\Ë—Ü]Y]YK›[™ÝÝJÊÊ]]\Ë—Ü]Y]YVÝWK\ÖÝ‹›ÜJ‹šÙ^PK‹šÙ^P‹‹™]JNÝ\Ë—Ü]Y]YK›[™ÝL_KY™[˜Ý[ÛŠ‹KŠ^ÚYŠOOO]›ÚY	‰ŠOHLJKOO]›ÚY	‰Š^ßJK\Ëš\Ô›ØÙ\ÜÚ[™ß]\Ëš\Ð›ÛÝY
\™]\›ˆ\Ë—Ü[™[™Ëœ\Ú
ÚÙ^N›ØÙ[™N™‹]]ÔÝ\K]NŸJK\Ëš\Ð›ÛÝY
\Ë—Ù]VÛO^Ù]NŸJK[Û]\Ë™Ù]Ù^JŠNÝ˜\ˆNÜ™]\›ˆˆ[œÝ[˜Ù[ÙˆÏÛO]\Ë˜Ü™X]TØÙ[™Qœ›ÛR[œÝ[˜ÙJŠN\[ÙˆOH›Øš™XÝÊ‹šÙ^O[O]\Ë˜Ü™X]TØÙ[™Qœ›ÛSØš™XÝ
ŠJN\[ÙˆOH™[˜Ý[Ûˆ‰‰ŠO]\Ë˜Ü™X]TØÙ[™Qœ›ÛQ[˜Ý[ÛŠŠJKKœÞ\ËœÙ][™ÜË™]O]‹[KœÞ\ËœÙ][™ÜËšÙ^K\ËšÙ^\ÖÛO[K\ËœØÙ[™\Ëœ\Ú
JK
_KœÞ\ËœÙ][™ÜË˜XÝ]™JI‰Š\Ë—Ü[™[™Ë›[™ÝÝ\Ë—ÜÝ\œ\Ú

N\ËœÝ\

JK_K™[[Ý™N™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
œ™[[Ý™H‹
NÝ˜\ˆ]\Ë™Ù]ØÙ[™J
NÚYŠYŸ‹œÞ\Ëš\Õ˜[œÚ][Ûš[™Ê
J\™]\›ˆ\ÎÝ˜\ˆO]\ËœØÙ[™\Ëš[™^ÙŠŠKY‹œÞ\ËœÙ][™ÜËšÙ^NÜ™]\›ˆO‹LI‰Š[]H\ËšÙ^\ÖÝ—K\ËœØÙ[™\ËœÜXÙJKJK\Ë—ÜÝ\š[™^ÙŠŠO‹LI‰ŠO]\Ë—ÜÝ\š[™^ÙŠŠK\Ë—ÜÝ\œÜXÙJKJJK‹œÞ\Ë™\Ý›ÞJ
JK\ßK›ÛÝØÙ[™N™[˜Ý[ÛŠ
^Ý˜\ˆ[œÞ\ËOY‹œÙ][™ÜÎÙ‹œØÙ[™U\]O\Ëš[š]	‰Šš[š]˜Ø[
K™]JKKœÝ]\ÏXË’S’UKš\Õ˜[œÚ][Û‰‰™‹™]™[Ë™[Z]
•S”ÒUSÓ—ÒS’UK˜[œÚ][Û‘œ›ÛKK˜[œÚ][Û‘\˜][ÛŠJNÝ˜\ˆŽÙ‹›ØY	‰ŠY‹›ØY‹œ™\Ù]

JK‰‰›œ™[ØYÊœ™[ØY˜Ø[

KKœÝ]\ÏXË“ÐQS‘Ë‹›Û˜ÙJKÓÓTUK\Ë›ØYÛÛ\]K\ÊK‹œÝ\

JN\Ë˜Ü™X]J
_KØYÛÛ\]N™[˜Ý[ÛŠ
^Ý\Ë˜Ü™X]JœØÙ[™J_K^[ØYÛÛ\]N™[˜Ý[ÛŠ
^Ý\Ë˜›ÛÝØÙ[™JœØÙ[™J_K\]N™[˜Ý[ÛŠŠ^Ý\Ëœ›ØÙ\ÜÔ]Y]YJ
K\Ëš\Ô›ØÙ\ÜÚ[™ÏHLÙ›ÜŠ˜\ˆO]\ËœØÙ[™\Ë›[™ÝLNÝOLÝKKJ^Ý˜\ˆ]\ËœØÙ[™\ÖÝWKœÞ\ÎÝ‹œÙ][™ÜËœÝ]\Ï˜Ë”ÕT•	‰‹œÙ][™ÜËœÝ]\ÏXË”•S“’S‘É‰‹œÝ\
ŠK‹œØÙ[™TYÚ[‰‰‹œØÙ[™TYÚ[‹—Ý\™Ù]	‰‹œØÙ[™TYÚ[‹œÝ\
Š__K™[™\Ž™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆLÙ\ËœØÙ[™\Ë›[™ÝÙŠÊÊ^Ý˜\ˆO]\ËœØÙ[™\ÖÙ—KœÞ\ÎÝKœÙ][™ÜËš\ÚX›I‰KœÙ][™ÜËœÝ]\ÏXË“ÐQS‘É‰KœÙ][™ÜËœÝ]\ÏË”ÓQTS‘É‰Kœ™[™\Š
_]\Ëš\Ô›ØÙ\ÜÚ[™ÏHL_KÜ™X]N™[˜Ý[ÛŠ
^Ý˜\ˆ[œÞ\ËOY‹œÙ][™ÜÎÛ˜Ü™X]I‰ŠKœÝ]\ÏXËÔ‘PUS‘Ë˜Ü™X]K˜Ø[
K™]JKKœÝ]\ÏOOXË‘TÕ“ÖQQ
_
Kš\Õ˜[œÚ][Û‰‰™‹™]™[Ë™[Z]
•S”ÒUSÓ—ÔÕT•K˜[œÚ][Û‘œ›ÛKK˜[œÚ][Û‘\˜][ÛŠK\]I‰Š‹œØÙ[™U\]O[\]JKKœÝ]\ÏXË”•S“’S‘Ë‹™]™[Ë™[Z]
Ô‘PUK
J_KÜ™X]TØÙ[™Qœ›ÛQ[˜Ý[ÛŽ™[˜Ý[ÛŠŠ^Ý˜\ˆO[™]ÈŽÚYŠH[œÝ[˜Ù[ÙˆÊ^Ý˜\ˆ]KœÞ\ËœÙ][™ÜËšÙ^NÚYŠˆOOHˆ‰‰Š]ŠK\ËšÙ^\Ëš\ÓÝÛ”›Ü\J
J]›ÝÈ™]È\œ›ÜŠØ[››ÝYØÙ[™HÚ]\XØ]HÙ^NˆŠÛ
NÜ™]\›ˆ\Ë˜Ü™X]TØÙ[™Qœ›ÛR[œÝ[˜ÙJJ_Y[ÙH™]\›ˆKœÞ\Ï[™]ÈJJKKœÞ\ËœÙ][™ÜËšÙ^O[KœÞ\Ëš[š]
\Ë™Ø[YJK_KÜ™X]TØÙ[™Qœ›ÛR[œÝ[˜ÙN™[˜Ý[ÛŠŠ^Ý˜\ˆOY‹œÞ\ËœÙ][™ÜËšÙ^NÜ™]\›ˆOOOHˆ‰‰Š‹œÞ\ËœÙ][™ÜËšÙ^O[
K‹œÞ\Ëš[š]
\Ë™Ø[YJKŸKÜ™X]TØÙ[™Qœ›ÛSØš™XÝ™[˜Ý[ÛŠŠ^Ý˜\ˆO[™]ÈÊŠK]KœÞ\ËœÙ][™ÜËšÙ^NÝˆOOHˆÛ]ŽKœÞ\ËœÙ][™ÜËšÙ^O[KœÞ\Ëš[š]
\Ë™Ø[YJNÙ›ÜŠ˜\ˆOVÈš[š]‹œ™[ØY‹˜Ü™X]H‹\]H‹œ™[™\ˆ—KLÞK›[™ÝÞ
ÊÊ^Ý˜\ˆÏ[Š‹VÞK[
NÙÉ‰ŠVÛVÞWOYÊ_ZYŠ‹š\ÓÝÛ”›Ü\J™^[™ŠJ^Ù›ÜŠ˜\ˆH[ˆ‹™^[™
ZYŠ‹™^[™š\ÓÝÛ”›Ü\JJJ^Ý˜\ˆY‹™^[™ÞWNÞOOOH™]H‰‰Kš\ÓÝÛ”›Ü\J™]HŠI‰\[ÙˆOH›Øš™XÝÝK™]K›Y\™ÙJ
NžHOOHœÞ\È‰‰ŠVÞWOU
__\™]\›ˆ_KÙ]Ù^N™[˜Ý[ÛŠŠ^ÚYŠ
H™Y˜][ŠK\[ÙˆOH™[˜Ý[ÛˆŠ\™]\›ˆÚYŠˆ[œÝ[˜Ù[ÙˆÏÛY‹œÞ\ËœÙ][™ÜËšÙ^N\[ÙˆOH›Øš™XÝ‰‰™‹š\ÓÝÛ”›Ü\JšÙ^HŠI‰ŠY‹šÙ^JK\ËšÙ^\Ëš\ÓÝÛ”›Ü\J
J]›ÝÈ™]È\œ›ÜŠØ[››ÝYØÙ[™HÚ]\XØ]HÙ^NˆŠÛ
NÜ™]\›ˆKÙ]ØÙ[™\Î™[˜Ý[ÛŠŠ^ÛOO]›ÚY	‰ŠHL
KOO]›ÚY	‰ŠHLJNÙ›ÜŠ˜\ˆOV×K]\ËœØÙ[™\ËOLÛO‹›[™ÝÛJÊÊ^Ý˜\ˆ]–ÛWNÞ	‰Š[	‰žœÞ\Ëš\ÐXÝ]™J
JI‰Kœ\Ú

_\™]\›ˆÝKœ™]™\œÙJ
N_KÙ]ØÙ[™N™[˜Ý[ÛŠ
^ÚYŠ\[ÙˆOHœÝš[™ÈŠ^ÚYŠ\ËšÙ^\ÖÛJ\™]\›ˆ\ËšÙ^\ÖÛ_Y[ÙH›ÜŠ˜\ˆLÙ\ËœØÙ[™\Ë›[™ÝÙŠÊÊZYŠOO]\ËœØÙ[™\ÖÙ—J\™]\›ˆÜ™]\›ˆ[K\ÐXÝ]™N™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆÙ‹œÞ\Ëš\ÐXÝ]™J
N›[K\Ô]\ÙY™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆÙ‹œÞ\Ëš\Ô]\ÙY

N›[K\Õš\ÚX›N™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆÙ‹œÞ\Ëš\Õš\ÚX›J
N›[K\ÔÛY\[™Î™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆÙ‹œÞ\Ëš\ÔÛY\[™Ê
N›[K]\ÙN™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆI‰KœÞ\Ëœ]\ÙJŠK\ßK™\Ý[YN™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆI‰KœÞ\Ëœ™\Ý[YJŠK\ßKÛY\™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆI‰ˆ]KœÞ\Ëš\Õ˜[œÚ][Ûš[™Ê
I‰KœÞ\ËœÛY\
ŠK\ßKØZÙN™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆI‰KœÞ\ËØZÙJŠK\ßK[Ž™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÚYŠ]J^Ù›ÜŠ˜\ˆLÝ\Ë—Ü[™[™Ë›[™ÝÝŠÊÊZYŠ\Ë—Ü[™[™ÖÝ—KšÙ^OOO[
^Ý\Ëœ]Y]YSÜ
œÝ\‹ŠNØœ™XZß\™]\›ˆ\ß]KœÞ\Ëš\ÔÛY\[™Ê
OÝKœÞ\ËØZÙJŠNKœÞ\Ëš\Ô]\ÙY

OÝKœÞ\Ëœ™\Ý[YJŠN\ËœÝ\
Š_KÝ\™[˜Ý[ÛŠŠ^ÚYŠ]\Ëš\Ð›ÛÝY
\™]\›ˆ\Ë—Ù]VÛO^Ø]]ÔÝ\ˆL]N™ŸK\ÎÝ˜\ˆO]\Ë™Ù]ØÙ[™J
NÚYŠ]J\™]\›ˆÛÛœÛÛKØ\›Š”ØÙ[™HÙ^H›Ý›Ý[™ˆŠÛ
K\ÎÝ˜\ˆ]KœÞ\ËO]‹œÙ][™ÜËœÝ]\ÎÚYŠOXË”ÕT•	‰›OXËÔ‘PUS‘Ê\™]\›ˆ\ÎÚYŠOXË”•S“’S‘É‰›OXË”ÓQTS‘Ê]‹œÚ]ÝÛŠ
K‹œØÙ[™U\]O\Ë‹œÝ\
ŠNÙ[Ù^Ý‹œØÙ[™U\]O\Ë‹œÝ\
ŠNÝ˜\ˆÚYŠ‹›ØY	‰Š]‹›ØY
K	‰‹œÙ][™ÜËš\ÓÝÛ”›Ü\JœXÚÈŠI‰Šœ™\Ù]

K˜YXÚÊÜ^[ØY‹œÙ][™ÜËœXÚßJJJ\™]\›ˆ‹œÙ][™ÜËœÝ]\ÏXË“ÐQS‘Ë›Û˜ÙJKÓÓTUK\Ëœ^[ØYÛÛ\]K\ÊKœÝ\

K\ß\™]\›ˆ\Ë˜›ÛÝØÙ[™JJK\ßKÝÜ™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÚYŠI‰ˆ]KœÞ\Ëš\Õ˜[œÚ][Ûš[™Ê
I‰KœÞ\ËœÙ][™ÜËœÝ]\ÈOOXË”ÒUÕÓŠ^Ý˜\ˆ]KœÞ\Ë›ØYÝ‰‰Š‹›Ù™ŠKÓÓTUK\Ë›ØYÛÛ\]K\ÊK‹›Ù™ŠKÓÓTUK\Ëœ^[ØYÛÛ\]K\ÊJKKœÞ\ËœÚ]ÝÛŠŠ_\™]\›ˆ\ßKÝÚ]Ú™[˜Ý[ÛŠ‹J^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
KO]\Ë™Ù]ØÙ[™JŠNÜ™]\›ˆ‰‰›I‰ˆOO[I‰Š\ËœÛY\

K\Ëš\ÔÛY\[™ÊŠOÝ\ËØZÙJ‹JN\ËœÝ\
‹JJK\ßKÙ]]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœØÙ[™\ÖÛ_KÙ][™^™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÜ™]\›ˆ\ËœØÙ[™\Ëš[™^ÙŠŠ_Kœš[™ÕÕÜ™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
˜œš[™ÕÕÜ‹
NÝ˜\ˆ]\Ë™Ù][™^

KO]\ËœØÙ[™\ÎÚYŠˆOOKLI‰™K›[™Ý
^Ý˜\ˆ]\Ë™Ù]ØÙ[™J
NÝKœÜXÙJ‹JKKœ\Ú
Š_\™]\›ˆ\ßKÙ[™Ð˜XÚÎ™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
œÙ[™Ð˜XÚÈ‹
NÝ˜\ˆ]\Ë™Ù][™^

NÚYŠˆOOKLI‰™Œ
^Ý˜\ˆO]\Ë™Ù]ØÙ[™J
NÝ\ËœØÙ[™\ËœÜXÙJ‹JK\ËœØÙ[™\Ë[œÚY
J_\™]\›ˆ\ßK[Ý™QÝÛŽ™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
›[Ý™QÝÛˆ‹
NÝ˜\ˆ]\Ë™Ù][™^

NÚYŠŒ
^Ý˜\ˆOY‹LK]\Ë™Ù]ØÙ[™J
KO]\Ë™Ù]]
JNÝ\ËœØÙ[™\ÖÙ—O[K\ËœØÙ[™\ÖÝWO]Ÿ\™]\›ˆ\ßK[Ý™U\™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
›[Ý™U\‹
NÝ˜\ˆ]\Ë™Ù][™^

NÚYŠ\ËœØÙ[™\Ë›[™ÝLJ^Ý˜\ˆOYŠÌK]\Ë™Ù]ØÙ[™J
KO]\Ë™Ù]]
JNÝ\ËœØÙ[™\ÖÙ—O[K\ËœØÙ[™\ÖÝWO]Ÿ\™]\›ˆ\ßK[Ý™PX›Ý™N™[˜Ý[ÛŠŠ^ÚYŠOOYŠ\™]\›ˆ\ÎÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
›[Ý™PX›Ý™H‹ŠNÝ˜\ˆO]\Ë™Ù][™^

K]\Ë™Ù][™^
ŠNÚYŠHOOKLI‰ˆOOKLI‰J^Ý˜\ˆO]\Ë™Ù]]
ŠNÝ\ËœØÙ[™\ËœÜXÙJ‹JK\ËœØÙ[™\ËœÜXÙJJÊJKJ_\™]\›ˆ\ßK[Ý™P™[ÝÎ™[˜Ý[ÛŠŠ^ÚYŠOOYŠ\™]\›ˆ\ÎÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
›[Ý™P™[ÝÈ‹ŠNÝ˜\ˆO]\Ë™Ù][™^

K]\Ë™Ù][™^
ŠNÚYŠHOOKLI‰ˆOOKLI‰J^Ý˜\ˆO]\Ë™Ù]]
ŠNÝ\ËœØÙ[™\ËœÜXÙJ‹JKOOOLÝ\ËœØÙ[™\Ë[œÚY
JN\ËœØÙ[™\ËœÜXÙJKJJKJ_\™]\›ˆ\ßK]Y]YSÜ™[˜Ý[ÛŠ‹KŠ^Ü™]\›ˆ\Ë—Ü]Y]YKœ\Ú
ÛÜ›Ù^PN™‹Ù^PŽK]NŸJK\ßKÝØ\ÜÚ][ÛŽ™[˜Ý[ÛŠŠ^ÚYŠOOYŠ\™]\›ˆ\ÎÚYŠ\Ëš\Ô›ØÙ\ÜÚ[™Ê\™]\›ˆ\Ëœ]Y]YSÜ
œÝØ\ÜÚ][Ûˆ‹ŠNÝ˜\ˆO]\Ë™Ù][™^

K]\Ë™Ù][™^
ŠNÚYŠHOO]‰‰HOOKLI‰ˆOOKLJ^Ý˜\ˆO]\Ë™Ù]]
JNÝ\ËœØÙ[™\ÖÝWO]\ËœØÙ[™\ÖÝ—K\ËœØÙ[™\ÖÝ—O[_\™]\›ˆ\ßK[\™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆV×KVÈœ[™[™È‹š[š]‹œÝ\‹›ØY[™È‹˜Ü™X][™È‹œ[›š[™È‹œ]\ÙY‹œÛY\[™È‹œÚ]ÝÛˆ‹™\Ý›ÞYY—KOLÝO\ËœØÙ[™\Ë›[™ÝÝJÊÊ^Ý˜\ˆ]\ËœØÙ[™\ÖÝWKœÞ\ËO]‹œÙ][™ÜËš\ÚX›I‰Š‹œÙ][™ÜËœÝ]\ÏOOXË”•S“’S‘ß‹œÙ][™ÜËœÝ]\ÏOOXË”UTÑQ
OÈ–Ê—HŽˆ–ËWHŽÛJÏ]‹œÙ][™ÜËšÙ^JÈˆ
ŠÙ–Ý‹œÙ][™ÜËœÝ]\×JÈŠH‹œ\Ú
J_XÛÛœÛÛK›ÙÊš›Ú[Š˜
J_K\Ý›ÞN™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆLÛ\ËœØÙ[™\Ë›[™ÝÛ
ÊÊ^Ý˜\ˆ]\ËœØÙ[™\ÖÛKœÞ\ÎÙ‹™\Ý›ÞJ
_]\ËœÞ\Ý[TØÙ[™KœÞ\Ë™\Ý›ÞJ
K\Ë\]O\Ë\ËœØÙ[™\ÏV×K\Ë—Ü[™[™ÏV×K\Ë—ÜÝ\V×K\Ë—Ü]Y]YOV×K\Ë™Ø[YO[[\ËœÞ\Ý[TØÙ[™O[[_JNÜ™^ÜÏX_JKLŒŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌNJKÏ]
ÍNJK]
NM
K]
MMM
K]
ÍÌÍÊKO[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠÊ^Ý\ËœØÙ[™O[Ë\ËœÞ\Ý[\Ï[ËœÞ\Ë\ËœÙ][™ÜÏ[ËœÞ\ËœÙ][™ÜË\ËšÙ^O[ËœÞ\ËœÙ][™ÜËšÙ^K\Ë›X[˜YÙ\[ËœÞ\Ë™Ø[YKœØÙ[™K\Ë˜[œÚ][Û”›ÙÜ™\ÜÏL\Ë—Ù[\ÙYL\Ë—Ý\™Ù][[\Ë—Ù\˜][ÛL\Ë—ÛÛ•\]K\Ë—ÛÛ•\]TØÛÜK\Ë—ÝÚ[ÛY\HLK\Ë—ÝÚ[™[[Ý™OHLKËœÞ\Ë™]™[Ë›Û˜ÙJ“ÓÕ\Ë˜›ÛÝ\ÊKËœÞ\Ë™]™[Ë›ÛŠ”ÕT•\ËœYÚ[”Ý\\Ê_K›ÛÝ™[˜Ý[ÛŠ
^Ý\ËœÞ\Ý[\Ë™]™[Ë›Û˜ÙJ‘TÕ“ÖK\Ë™\Ý›ÞK\Ê_KYÚ[”Ý\™[˜Ý[ÛŠ
^Ý\Ë—Ý\™Ù][[\ËœÞ\Ý[\Ë™]™[Ë›Û˜ÙJ”ÒUÕÓ‹\ËœÚ]ÝÛ‹\Ê_KÝ\™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝÜ‹\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝ\‹ËÊK\ßK™\Ý\™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\ËšÙ^NÜ™]\›ˆ\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝÜ‹ÊK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝ\‹ËÊK\ßK˜[œÚ][ÛŽ™[˜Ý[ÛŠÊ^ÜÏOO]›ÚY	‰ŠÏ^ßJNÝ˜\ˆÏ\ŠË\™Ù]‹LJKO]\Ë›X[˜YÙ\‹™Ù]ØÙ[™JÊNÚYŠ[ß]\Ë˜ÚXÚÕ˜[Y˜[œÚ][ÛŠJJ\™]\›ˆLNÝ˜\ˆO\ŠË™\˜][Ûˆ‹YLÊNÝ\Ë—Ù[\ÙYL\Ë—Ý\™Ù]ZK\Ë—Ù\˜][ÛXK\Ë—ÝÚ[ÛY\\ŠËœÛY\‹LJK\Ë—ÝÚ[™[[Ý™O\ŠËœ™[[Ý™H‹LJNÝ˜\ˆ\ŠË›Û•\]H‹[
NÛ	‰Š\Ë—ÛÛ•\]O[\Ë—ÛÛ•\]TØÛÜO\ŠË›Û•\]TØÛÜH‹\ËœØÙ[™JJNÝ˜\ˆ\ŠË˜[ÝÒ[œ]‹LJNÝ\ËœÙ][™ÜË˜[œÚ][Û[ÝÒ[œ]YŽÝ˜\ˆOZKœÞ\ËœÙ][™ÜÎÝKš\Õ˜[œÚ][ÛHLK˜[œÚ][Û‘œ›ÛO]\ËœØÙ[™KK˜[œÚ][Û‘\˜][ÛXKK˜[œÚ][Û[ÝÒ[œ]Y‹ŠË›[Ý™PX›Ý™H‹LJOÝ\Ë›X[˜YÙ\‹›[Ý™PX›Ý™J\ËšÙ^KÊNœŠË›[Ý™P™[ÝÈ‹LJI‰\Ë›X[˜YÙ\‹›[Ý™P™[ÝÊ\ËšÙ^KÊKKœÞ\Ëš\ÔÛY\[™Ê
OÚKœÞ\ËØZÙJŠË™]HŠJN\Ë›X[˜YÙ\‹œÝ\
ËŠË™]HŠJNÝ˜\ˆ\ŠË›Û”Ý\‹[
KO\ŠË›Û”Ý\ØÛÜH‹\ËœØÙ[™JNÜ™]\›ˆ‰‰‹˜Ø[
K\ËœØÙ[™KKJK\ËœÞ\Ý[\Ë™]™[Ë™[Z]
•S”ÒUSÓ—ÓÕUKJKLKÚXÚÕ˜[Y˜[œÚ][ÛŽ™[˜Ý[ÛŠÊ^Ü™]\›ˆJ\ßËœÞ\Ëš\ÐXÝ]™J
_ËœÞ\Ëš\Õ˜[œÚ][Ûš[™Ê
_ÏOO]\ËœØÙ[™_\ËœÞ\Ý[\Ëš\Õ˜[œÚ][Ûš[™Ê
J_KÝ\™[˜Ý[ÛŠËÊ^Ý\Ë—Ù[\ÙY
Ï[Ë\Ë˜[œÚ][Û”›ÙÜ™\ÜÏY
\Ë—Ù[\ÙYÝ\Ë—Ù\˜][Û‹JK\Ë—ÛÛ•\]I‰\Ë—ÛÛ•\]K˜Ø[
\Ë—ÛÛ•\]TØÛÜK\Ë˜[œÚ][Û”›ÙÜ™\ÜÊK\Ë—Ù[\ÙY]\Ë—Ù\˜][Û‰‰\Ë˜[œÚ][ÛÛÛ\]J
_K˜[œÚ][ÛÛÛ\]N™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë—Ý\™Ù]œÞ\ËÏ]\Ë—Ý\™Ù]œÞ\ËœÙ][™ÜÎÜË™]™[Ë™[Z]
•S”ÒUSÓ—ÐÓÓTUK\ËœØÙ[™JKËš\Õ˜[œÚ][ÛHLKË˜[œÚ][Û‘œ›ÛO[[\Ë—Ù\˜][ÛL\Ë—Ý\™Ù][[\Ë—ÛÛ•\]O[[\Ë—ÛÛ•\]TØÛÜO[[\Ë—ÝÚ[™[[Ý™OÝ\Ë›X[˜YÙ\‹œ™[[Ý™J\ËšÙ^JN\Ë—ÝÚ[ÛY\Ý\ËœÞ\Ý[\ËœÛY\

N\Ë›X[˜YÙ\‹œÝÜ
\ËšÙ^J_KY™[˜Ý[ÛŠËËKJ^Ü™]\›ˆ\Ë›X[˜YÙ\‹˜Y
ËËKJ_K][˜Ú™[˜Ý[ÛŠËÊ^Ü™]\›ˆÉ‰œÈOO]\ËšÙ^I‰\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝ\‹ËÊK\ßK[Ž™[˜Ý[ÛŠËÊ^Ü™]\›ˆÉ‰œÈOO]\ËšÙ^I‰\Ë›X[˜YÙ\‹œ]Y]YSÜ
œ[ˆ‹ËÊK\ßK]\ÙN™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œ]\ÙH‹ËÊK\ßK™\Ý[YN™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œ™\Ý[YH‹ËÊK\ßKÛY\™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÛY\‹ËÊK\ßKØZÙN™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
ØZÙH‹ËÊK\ßKÝÚ]Ú™[˜Ý[ÛŠËÊ^Ü™]\›ˆÈOO]\ËšÙ^I‰\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝÚ]Ú‹\ËšÙ^KËÊK\ßKÝÜ™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ]Y]YSÜ
œÝÜ‹ËÊK\ßKÙ]XÝ]™N™[˜Ý[ÛŠËËJ^ÛÏOO]›ÚY	‰ŠÏ]\ËšÙ^JNÝ˜\ˆO]\Ë›X[˜YÙ\‹™Ù]ØÙ[™JÊNÜ™]\›ˆI‰˜KœÞ\ËœÙ]XÝ]™JËJK\ßKÙ]š\ÚX›N™[˜Ý[ÛŠËÊ^ÛÏOO]›ÚY	‰ŠÏ]\ËšÙ^JNÝ˜\ˆO]\Ë›X[˜YÙ\‹™Ù]ØÙ[™JÊNÜ™]\›ˆI‰šKœÞ\ËœÙ]š\ÚX›JÊK\ßK\ÔÛY\[™Î™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹š\ÔÛY\[™ÊÊ_K\ÐXÝ]™N™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹š\ÐXÝ]™JÊ_K\Ô]\ÙY™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹š\Ô]\ÙY
Ê_K\Õš\ÚX›N™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹š\Õš\ÚX›JÊ_KÝØ\ÜÚ][ÛŽ™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JKÈOO[É‰\Ë›X[˜YÙ\‹œÝØ\ÜÚ][ÛŠËÊK\ßK[Ý™PX›Ý™N™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JKÈOO[É‰\Ë›X[˜YÙ\‹›[Ý™PX›Ý™JËÊK\ßK[Ý™P™[ÝÎ™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JKÈOO[É‰\Ë›X[˜YÙ\‹›[Ý™P™[ÝÊËÊK\ßK™[[Ý™N™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œ™[[Ý™JÊK\ßK[Ý™U\™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹›[Ý™U\
ÊK\ßK[Ý™QÝÛŽ™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹›[Ý™QÝÛŠÊK\ßKœš[™ÕÕÜ™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹˜œš[™ÕÕÜ
ÊK\ßKÙ[™Ð˜XÚÎ™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹œÙ[™Ð˜XÚÊÊK\ßKÙ]™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ë›X[˜YÙ\‹™Ù]ØÙ[™JÊ_KÙ]Ý]\Î™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë›X[˜YÙ\‹™Ù]ØÙ[™JÊNÚYŠÊ\™]\›ˆËœÞ\Ë™Ù]Ý]\Ê
_KÙ][™^™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ]\ËšÙ^JK\Ë›X[˜YÙ\‹™Ù][™^
Ê_KÚ]ÝÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\ËœÞ\Ý[\Ë™]™[ÎÜË›Ù™Š”ÒUÕÓ‹\ËœÚ]ÝÛ‹\ÊKË›Ù™Š•S”ÒUSÓ—ÓÕU
_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËœÚ]ÝÛŠ
K\ËœØÙ[™KœÞ\Ë™]™[Ë›Ù™Š”ÕT•\ËœÝ\\ÊK\ËœØÙ[™O[[\ËœÞ\Ý[\Ï[[\ËœÙ][™ÜÏ[[\Ë›X[˜YÙ\[[_JNÛ‹œ™YÚ\Ý\Š”ØÙ[™TYÚ[ˆ‹KœØÙ[™TYÚ[ˆŠK™^ÜÏY_JKMMŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NNLÊKÏ]
ÍLMM
K]
ŽMÍJK]
ÌÌÊK^ØÜ™X]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\[ÙˆOOHœÝš[™ÈÙO^ÚÙ^N™_N™OOO]›ÚY	‰ŠO^ßJKÜÝ]\Î™”S‘S‘ËÙ^N˜ÊKšÙ^H‹ˆŠKXÝ]™N˜ÊK˜XÝ]™H‹LJKš\ÚX›N˜ÊKš\ÚX›H‹L
K\Ð›ÛÝYˆLK\Õ˜[œÚ][ÛŽˆLK˜[œÚ][Û‘œ›ÛN›[˜[œÚ][Û‘\˜][ÛŽŒ˜[œÚ][Û[ÝÒ[œ]ˆL]NžßKXÚÎ˜ÊKœXÚÈ‹LJKØ[Y\˜\Î˜ÊK˜Ø[Y\˜\È‹[
KX\˜ÊK›X\‹
‹ÊK›X\Y‹ßJJJK\ÚXÜÎ˜ÊKœ\ÚXÜÈ‹ßJKØY\Ž˜ÊK›ØY\ˆ‹ßJKYÚ[œÎ˜ÊKœYÚ[œÈ‹LJK[œ]˜ÊKš[œ]‹ßJ___NÜ™^ÜÏ[ŸJKŒÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
NNLÊK]
ŒÍŒÊK]
NM
K]
ÌÎMÊKO]
LŒLŠKÏ]
ŽMÍÊKÏ]
MMŽJKO[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^Ý\ËœØÙ[™O[\Ë™Ø[YK\Ëœ™[™\™\‹\Ë˜ÛÛ™šYÏY‹\ËœÙ][™ÜÏ[Ë˜Ü™X]JŠK\Ë˜Ø[˜\Ë\Ë˜ÛÛ^\Ë˜[š[\Ë\Ë˜ØXÚK\ËœYÚ[œË\Ëœ™YÚ\ÝžK\ËœØØ[K\ËœÛÝ[™\Ë^\™\Ë\Ë˜Y\Ë˜Ø[Y\˜\Ë\Ë™\Ü^S\Ý\Ë™]™[Ë\Ë›XZÙK\ËœØÙ[™TYÚ[‹\Ë\]S\Ý\ËœØÙ[™U\]O\ßK[š]™[˜Ý[ÛŠJ^Ý\ËœÙ][™ÜËœÝ]\ÏXË’S’U\ËœØÙ[™U\]O\Ë\Ë™Ø[YOXK\Ëœ™[™\™\XKœ™[™\™\‹\Ë˜Ø[˜\ÏXK˜Ø[˜\Ë\Ë˜ÛÛ^XK˜ÛÛ^Ý˜\ˆXKœYÚ[œÎÝ\ËœYÚ[œÏ[˜YÔØÙ[™J\Ë‘ÛØ˜[ÚÛÜ™TØÙ[™KJ\ÊKŠ\ÊWJK\Ë™]™[Ë™[Z]
‹“ÓÕ\ÊK\ËœÙ][™ÜËš\Ð›ÛÝYHLKÝ\™[˜Ý[ÛŠK
^Ý˜\ˆ]\Ë™]™[ÎÙ‹™[Z]
‹”‘WÕTUKK
K‹™[Z]
‹•TUKK
K\ËœØÙ[™U\]K˜Ø[
\ËœØÙ[™KK
K‹™[Z]
‹”ÔÕÕTUKK
_K™[™\Ž™[˜Ý[ÛŠJ^Ý˜\ˆ]\Ë™\Ü^S\ÝÛ™\ÛÜ

K\Ë™]™[Ë™[Z]
‹”‘WÔ‘S‘T‹JK\Ë˜Ø[Y\˜\Ëœ™[™\ŠK
K\Ë™]™[Ë™[Z]
‹”‘S‘T‹J_K]Y]YQ\ÛÜ™[˜Ý[ÛŠ
^Ý\Ë™\Ü^S\Ýœ]Y]YQ\ÛÜ

_K\ÛÜ™[˜Ý[ÛŠ
^Ý\Ë™\Ü^S\Ý™\ÛÜ

_K]\ÙN™[˜Ý[ÛŠJ^Ý˜\ˆ]\ËœÙ][™ÜË]\Ë™Ù]Ý]\Ê
NÜ™]\›ˆˆOOXËÔ‘PUS‘É‰™ˆOOXË”•S“’S‘ÏØÛÛœÛÛKØ\›ŠØ[››Ý]\ÙH›Û‹\[›š[™ÈØÙ[™H‹šÙ^JN\ËœÙ][™ÜË˜XÝ]™I‰ŠœÝ]\ÏXË”UTÑQ˜XÝ]™OHLK\Ë™]™[Ë™[Z]
‹”UTÑK\ËJJK\ßK™\Ý[YN™[˜Ý[ÛŠJ^Ý˜\ˆ]\Ë™]™[Ë]\ËœÙ][™ÜÎÜ™]\›ˆ\ËœÙ][™ÜË˜XÝ]™_
‹œÝ]\ÏXË”•S“’S‘Ë‹˜XÝ]™OHL™[Z]
‹”‘TÕSQK\ËJJK\ßKÛY\™[˜Ý[ÛŠJ^Ý˜\ˆ]\ËœÙ][™ÜË]\Ë™Ù]Ý]\Ê
NÜ™]\›ˆˆOOXËÔ‘PUS‘É‰™ˆOOXË”•S“’S‘ÏØÛÛœÛÛKØ\›ŠØ[››ÝÛY\›Û‹\[›š[™ÈØÙ[™H‹šÙ^JNŠœÝ]\ÏXË”ÓQTS‘Ë˜XÝ]™OHLKš\ÚX›OHLK\Ë™]™[Ë™[Z]
‹”ÓQT\ËJJK\ßKØZÙN™[˜Ý[ÛŠJ^Ý˜\ˆ]\Ë™]™[Ë]\ËœÙ][™ÜÎÜ™]\›ˆ‹œÝ]\ÏXË”•S“’S‘Ë‹˜XÝ]™OHL‹š\ÚX›OHL™[Z]
‹•ÐRÑK\ËJK‹š\Õ˜[œÚ][Û‰‰›™[Z]
‹•S”ÒUSÓ—ÕÐRÑK‹˜[œÚ][Û‘œ›ÛK‹˜[œÚ][Û‘\˜][ÛŠK\ßKÙ]]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜË™]_KÙ]Ý]\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËœÝ]\ßKØ[’[œ]™[˜Ý[ÛŠ
^Ý˜\ˆO]\ËœÙ][™ÜËœÝ]\ÎÜ™]\›ˆO˜Ë”S‘S‘É‰˜OXË”•S“’S‘ßK\ÔÛY\[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËœÝ]\ÏOOXË”ÓQTS‘ßK\ÐXÝ]™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËœÝ]\ÏOOXË”•S“’S‘ßK\Ô]\ÙY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËœÝ]\ÏOOXË”UTÑQK\Õ˜[œÚ][Ûš[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËš\Õ˜[œÚ][ÛŸ\ËœØÙ[™TYÚ[‹—Ý\™Ù]OO[[K\Õ˜[œÚ][Û“Ý]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœØÙ[™TYÚ[‹—Ý\™Ù]OO[[	‰\ËœØÙ[™TYÚ[‹—Ù\˜][ÛŒK\Õ˜[œÚ][Û’[Ž™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËš\Õ˜[œÚ][ÛŸK\Õš\ÚX›N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÙ][™ÜËš\ÚX›_KÙ]š\ÚX›N™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœÙ][™ÜËš\ÚX›OXK\ßKÙ]XÝ]™N™[˜Ý[ÛŠK
^Ü™]\›ˆOÝ\Ëœ™\Ý[YJ
N\Ëœ]\ÙJ
_KÝ\™[˜Ý[ÛŠJ^Ý˜\ˆ]\Ë™]™[Ë]\ËœÙ][™ÜÎØI‰Š‹™]OXJK‹œÝ]\ÏXË”ÕT•‹˜XÝ]™OHL‹š\ÚX›OHL™[Z]
‹”ÕT•\ÊK™[Z]
‹”‘PQK\ËJ_KÚ]ÝÛŽ™[˜Ý[ÛŠJ^Ý˜\ˆ]\Ë™]™[Ë]\ËœÙ][™ÜÎÛ›Ù™Š‹•S”ÒUSÓ—ÒS’U
K›Ù™Š‹•S”ÒUSÓ—ÔÕT•
K›Ù™Š‹•S”ÒUSÓ—ÐÓÓTUJK›Ù™Š‹•S”ÒUSÓ—ÓÕU
K‹œÝ]\ÏXË”ÒUÕÓ‹‹˜XÝ]™OHLK‹š\ÚX›OHLK™[Z]
‹”ÒUÕÓ‹\ËJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë™]™[Ë]\ËœÙ][™ÜÎÛœÝ]\ÏXË‘TÕ“ÖQQ˜XÝ]™OHLKš\ÚX›OHLKK™[Z]
‹‘TÕ“ÖK\ÊKKœ™[[Ý™P[\Ý[™\œÊ
NÙ›ÜŠ˜\ˆVÈœØÙ[™H‹™Ø[YH‹˜[š[\È‹˜ØXÚH‹œYÚ[œÈ‹œ™YÚ\ÝžH‹œÛÝ[™‹^\™\È‹˜Y‹˜Ø[Y\˜H‹™\Ü^S\Ý‹™]™[È‹›XZÙH‹œØÙ[™TYÚ[ˆ‹\]S\Ý—KOLÝO‹›[™ÝÝJÊÊ]\ÖÙ–ÝWWO[[_JNÜ™^ÜÏZ_JKNNLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏ^ÔS‘S‘ÎŒS’UŒKÕT•Œ‹ÐQS‘ÎŒËÔ‘PUS‘Î•S“’S‘ÎKUTÑQ‹ÓQTS‘ÎËÒUÕÓŽŽTÕ“ÖQQŽ_NÜ™^ÜÏTßJKŽNÌŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜YYÜØÙ[™HŸJKÎLNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜›ÛÝŸJKÍŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜Ü™X]HŸJKLMÍŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™\Ý›ÞHŸJKÌMMMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ]\ÙHŸJKÍÌÍNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÜÝ\]HŸJKÎNŠOžËÊŠ‚ˆ
ˆ]]ÜˆØ[[YBˆ
ˆÛÜ\šYÚŒŒHÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\™[™\ˆŸJKLÌMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™]\]HŸJKNŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™XYHŸJKLMŒÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™[[Ý™Yœ›Û\ØÙ[™HŸJKLÌNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™[™\ˆŸJKÌLÌŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\Ý[YHŸJKNMŒNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÚ]ÝÛˆŸJKLNMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÛY\ŸJKŒNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÝ\ŸJKÌÌMÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜[œÚ][Û˜ÛÛ\]HŸJKÌŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜[œÚ][Ûš[š]ŸJKLLNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜[œÚ][Û›Ý]ŸJKŒMŒLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜[œÚ][ÛœÝ\ŸJKLŒNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜[œÚ][ÛØZÙHŸJKŒŽMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH\]HŸJKŒMÍÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHØZÙHŸJKNMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐQQÕ×ÔÐÑS‘N
ŽNÌ
K“ÓÕ
ÎLNJKÔ‘PUN
ÍŒÊKTÕ“ÖN
LMÍŒÊKUTÑN
ÌMMMJKÔÕÕTUN
ÍÌÍJK‘WÔ‘S‘TŽ
ÎJK‘WÕTUN
LÌMŠK‘PQN
NŒŠK‘SSÕ‘QÑ”“ÓWÔÐÑS‘N
LMŒÌÊK‘S‘TŽ
LÌNJK‘TÕSQN
ÌLÌŠKÒUÕÓŽ
NMŒJKÓQT
LNM
KÕT•
ŒJKS”ÒUSÓ—ÐÓÓTUN
ÌÌMÎ
KS”ÒUSÓ—ÒS’U
ÌŒÊKS”ÒUSÓ—ÓÕU
LLNJKS”ÒUSÓ—ÔÕT•
ŒMŒLJKS”ÒUSÓ—ÕÐRÑN
LŒJKTUN
ŒŽMŠKÐRÑN
ŒMÍÊ__JKŒŒNMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NNLÊKÏ]
ÎLŽLJK^Ñ]™[Î
NM
KÙ]\ÚXÜÔYÚ[œÎ
ÌÎMÊKÙ]ØÙ[™TYÚ[œÎ
LŒLŠKØÙ[™SX[˜YÙ\Ž
ŒLÊKØÙ[™TYÚ[Ž
LŒŒJKÙ][™ÜÎ
MMŽJKÞ\Ý[\Î
ŒÍŽ
_NÚXÊLK
K™^ÜÏZJKÌÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÎLŠK]
MŒÊK]
ÎLŽLJK]
ŽMÍÊKO[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠËKJ^ØË˜Ø[
\ÊK\Ë›X[˜YÙ\[Ë\ËšÙ^OZK\Ëš\Ô^Z[™ÏHLK\Ëš\Ô]\ÙYHLK\ËÝ[˜]OLK\Ë™\˜][Û]\Ë™\˜][ÛŸ\ËÝ[\˜][Û]\ËÝ[\˜][ÛŸ\Ë˜ÛÛ™šYÏ^Û]]NˆLK›Û[YNŒK˜]NŒK][™NŒÙYZÎŒÛÜˆLK[^NŒ[ŽŒK\Ë˜Ý\œ™[ÛÛ™šYÏ]\Ë˜ÛÛ™šYË\Ë˜ÛÛ™šYÏ\Š\Ë˜ÛÛ™šYËJK\Ë›X\šÙ\œÏ^ßK\Ë˜Ý\œ™[X\šÙ\[[\Ëœ[™[™Ô™[[Ý™OHL_KYX\šÙ\Ž™[˜Ý[ÛŠÊ^Ü™]\›ˆ\ß\Ë›˜[Y_\[ÙˆË›˜[YHOHœÝš[™ÈÈLN\Ë›X\šÙ\œÖÜË›˜[YWOÊÛÛœÛÛK™\œ›ÜŠ˜YX\šÙ\ˆŠÜË›˜[YJÈˆ[™XYH^\ÝÈ[ˆÛÝ[™ŠKLJNŠÏ\ŠLÛ˜[YNˆˆ‹Ý\Œ\˜][ÛŽ\ËÝ[\˜][Û‹JËœÝ\
KÛÛ™šYÎžÛ]]NˆLK›Û[YNŒK˜]NŒK][™NŒÙYZÎŒÛÜˆLK[^NŒ[ŽŒ_KÊK\Ë›X\šÙ\œÖÜË›˜[YWO\ËL
_K\]SX\šÙ\Ž™[˜Ý[ÛŠÊ^Ü™]\›ˆ\ß\Ë›˜[Y_\[ÙˆË›˜[YHOHœÝš[™ÈÈLN\Ë›X\šÙ\œÖÜË›˜[YWOÊ\Ë›X\šÙ\œÖÜË›˜[YWO\ŠL\Ë›X\šÙ\œÖÜË›˜[YWKÊKL
NŠÛÛœÛÛKØ\›Š]Y[ÈX\šÙ\ŽˆŠÜË›˜[YJÈˆZ\ÜÚ[™È[ˆÛÝ[™ˆŠÝ\ËšÙ^JKLJ_K™[[Ý™SX\šÙ\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë›X\šÙ\œÖÜ×NÜ™]\›ˆÏÊ\Ë›X\šÙ\œÖÜ×O[[ÊN›[K^N™[˜Ý[ÛŠËÊ^ÚYŠÏOO]›ÚY	‰ŠÏHˆŠK\[ÙˆÏOH›Øš™XÝ‰‰ŠÏ\ËÏHˆŠK\[ÙˆÈOHœÝš[™ÈŠ\™]\›ˆLNÚYŠ\Ê]\Ë˜Ý\œ™[X\šÙ\[[\Ë˜Ý\œ™[ÛÛ™šYÏ]\Ë˜ÛÛ™šYË\Ë™\˜][Û]\ËÝ[\˜][ÛŽÙ[Ù^ÚYŠ]\Ë›X\šÙ\œÖÜ×J\™]\›ˆÛÛœÛÛKØ\›Š“X\šÙ\ŽˆŠÜÊÈˆZ\ÜÚ[™È[ˆÛÝ[™ˆŠÝ\ËšÙ^JKLNÝ\Ë˜Ý\œ™[X\šÙ\]\Ë›X\šÙ\œÖÜ×K\Ë˜Ý\œ™[ÛÛ™šYÏ]\Ë˜Ý\œ™[X\šÙ\‹˜ÛÛ™šYË\Ë™\˜][Û]\Ë˜Ý\œ™[X\šÙ\‹™\˜][ÛŸ\™]\›ˆ\Ëœ™\Ù]ÛÛ™šYÊ
K\Ë˜Ý\œ™[ÛÛ™šYÏ\Š\Ë˜Ý\œ™[ÛÛ™šYËÊK\Ëš\Ô^Z[™ÏHL\Ëš\Ô]\ÙYHLKLK]\ÙN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ô]\ÙY]\Ëš\Ô^Z[™ÏÈLNŠ\Ëš\Ô^Z[™ÏHLK\Ëš\Ô]\ÙYHLL
_K™\Ý[YN™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ëš\Ô]\ÙY\Ëš\Ô^Z[™ÏÈLNŠ\Ëš\Ô^Z[™ÏHL\Ëš\Ô]\ÙYHLKL
_KÝÜ™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ëš\Ô]\ÙY	‰ˆ]\Ëš\Ô^Z[™ÏÈLNŠ\Ëš\Ô^Z[™ÏHLK\Ëš\Ô]\ÙYHLK\Ëœ™\Ù]ÛÛ™šYÊ
KL
_K\PÛÛ™šYÎ™[˜Ý[ÛŠ
^Ý\Ë›]]O]\Ë˜Ý\œ™[ÛÛ™šYË›]]K\Ë›Û[YO]\Ë˜Ý\œ™[ÛÛ™šYË›Û[YK\Ëœ˜]O]\Ë˜Ý\œ™[ÛÛ™šYËœ˜]K\Ë™][™O]\Ë˜Ý\œ™[ÛÛ™šYË™][™K\Ë›ÛÜ]\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜ\Ëœ[]\Ë˜Ý\œ™[ÛÛ™šYËœ[ŸK™\Ù]ÛÛ™šYÎ™[˜Ý[ÛŠ
^Ý\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏL\Ë˜Ý\œ™[ÛÛ™šYË™[^OLK\]N›‹Ø[Ý[]T˜]N™[˜Ý[ÛŠ
^Ý˜\ˆÏLKŒMÍÍÎMLMMÏ]\Ë˜Ý\œ™[ÛÛ™šYË™][™JÝ\Ë›X[˜YÙ\‹™][™KOSX]œÝÊËÊNÝ\ËÝ[˜]O]\Ë˜Ý\œ™[ÛÛ™šYËœ˜]J\Ë›X[˜YÙ\‹œ˜]Jš_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ëœ[™[™Ô™[[Ý™_
\ËœÝÜ

K\Ë™[Z]
‘TÕ“ÖK\ÊK\Ëœ™[[Ý™P[\Ý[™\œÊ
K\Ëœ[™[™Ô™[[Ý™OHL\Ë›X[˜YÙ\[[\Ë˜ÛÛ™šYÏ[[\Ë˜Ý\œ™[ÛÛ™šYÏ[[\Ë›X\šÙ\œÏ[[\Ë˜Ý\œ™[X\šÙ\[[
__JNÜ™^ÜÏY_JKLÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
MÎŠK]
LÎLŠK]
MŒÊK]
ÊKO]
ÌL
KÏ]
NÌÌJKÏ]
ŽMÍÊKO]
ŒNJKO[™]È
Ñ^[™Îš[š]X[^™N™[˜Ý[ÛŠŠ^Ú˜Ø[
\ÊK\Ë™Ø[YOY‹\ËšœÛÛØXÚOY‹˜ØXÚKšœÛÛ‹\ËœÛÝ[™ÏV×K\Ë›]]OHLK\Ë›Û[YOLK\Ëœ]\ÙSÛ›\HL\Ë—Ü˜]OLK\Ë—Ù][™OL\Ë›ØÚÙY]\Ë›ØÚÙYLK\Ë[›ØÚÙYHLK\Ë™Ø[YSÜÝ›ØÝ\ÏHLK\Ë›\Ý[™\”ÜÚ][Û[™]ÈNÝ˜\ˆOY‹™]™[ÎÝK›ÛŠ‹“T‹\Ë›Û‘Ø[YP›\‹\ÊKK›ÛŠ‹‘“ÐÕTË\Ë›Û‘Ø[YQ›ØÝ\Ë\ÊKK›ÛŠ‹”‘WÔÕT\Ë\]K\ÊKK›Û˜ÙJ‹‘TÕ“ÖK\Ë™\Ý›ÞK\Ê_KY›ËY]Y[ÔÜš]N™[˜Ý[ÛŠŠ^ÙOO]›ÚY	‰Š^ßJNÝ˜\ˆO]\Ë˜Y
ŠNÝKœÜš][X\]\ËšœÛÛØXÚK™Ù]

KœÜš][X\Ù›ÜŠ˜\ˆˆ[ˆKœÜš][X\
ZYŠKœÜš][X\š\ÓÝÛ”›Ü\JŠJ^Ý˜\ˆOXÊŠK]KœÜš][X\Ý—NÛK›ÛÜ^š\ÓÝÛ”›Ü\J›ÛÜŠOÞ›ÛÜˆLKK˜YX\šÙ\ŠÛ˜[YN‹Ý\žœÝ\\˜][ÛŽž™[™^œÝ\ÛÛ™šYÎ›_J_\™]\›ˆ_KÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆÊ\ËœÛÝ[™ËšÙ^H‹
_KÙ][™[˜Ý[ÛŠ
^Ü™]\›ˆÙJ\ËœÛÝ[™ËšÙ^H‹
N™J\ËœÛÝ[™Ê_KÙ][^Z[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆJ\ËœÛÝ[™Ëš\Ô^Z[™È‹L
_K^N™[˜Ý[ÛŠŠ^Ý˜\ˆO]\Ë˜Y

NÜ™]\›ˆK›Û˜ÙJ‹ÓÓTUKK™\Ý›ÞKJKÙ‹›˜[YOÊK˜YX\šÙ\ŠŠKKœ^J‹›˜[YJJNKœ^JŠNKœ^J
_K^P]Y[ÔÜš]N™[˜Ý[ÛŠ‹J^Ý˜\ˆ]\Ë˜Y]Y[ÔÜš]J
NÜ™]\›ˆ‹›Û˜ÙJ‹ÓÓTUK‹™\Ý›ÞKŠK‹œ^J‹J_K™[[Ý™N™[˜Ý[ÛŠ
^Ý˜\ˆ]\ËœÛÝ[™Ëš[™^ÙŠ
NÜ™]\›ˆˆOOKLOÊ™\Ý›ÞJ
K\ËœÛÝ[™ËœÜXÙJ‹JKL
NˆL_K™[[Ý™P[™[˜Ý[ÛŠ
^Ý\ËœÛÝ[™Ë™›Ü‘XXÚ
[˜Ý[ÛŠ
^Û™\Ý›ÞJ
_JK\ËœÛÝ[™Ë›[™ÝLK™[[Ý™PžRÙ^N™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆLO]\ËœÛÝ[™Ë›[™ÝLNÝOLÝKKJ^Ý˜\ˆ]\ËœÛÝ[™ÖÝWNÝ‹šÙ^OOO[	‰Š‹™\Ý›ÞJ
K\ËœÛÝ[™ËœÜXÙJKJKŠÊÊ_\™]\›ˆŸK]\ÙP[™[˜Ý[ÛŠ
^Ý\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠ
^Ûœ]\ÙJ
_JK\Ë™[Z]
‹”UTÑWÐS\Ê_K™\Ý[YP[™[˜Ý[ÛŠ
^Ý\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠ
^Ûœ™\Ý[YJ
_JK\Ë™[Z]
‹”‘TÕSQWÐS\Ê_KÙ]\Ý[™\”ÜÚ][ÛŽ›ËÝÜ[™[˜Ý[ÛŠ
^Ý\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠ
^ÛœÝÜ

_JK\Ë™[Z]
‹”ÕÔÐS\Ê_KÝÜžRÙ^N™[˜Ý[ÛŠ
^Ý˜\ˆLÜ™]\›ˆ\Ë™Ù][

K™›Ü‘XXÚ
[˜Ý[ÛŠJ^ÝKœÝÜ

I‰™ŠÊßJKŸK\Ô^Z[™Î™[˜Ý[ÛŠ
^Ý˜\ˆ]\ËœÛÝ[™ËOY‹›[™ÝLKŽÚYŠOO]›ÚY
^Ù›ÜŠÝOLÝKKJZYŠ]\ËœÛÝ[™ÖÝWK‹š\Ô^Z[™Ê\™]\›ˆLY[ÙH›ÜŠÝOLÝKKJZYŠ]\ËœÛÝ[™ÖÝWK‹šÙ^OOO[	‰‹š\Ô^Z[™Ê\™]\›ˆLÜ™]\›ˆL_K[›ØÚÎ›ËÛ›\Ž›ËÛ‘›ØÝ\Î›ËÛ‘Ø[YP›\Ž™[˜Ý[ÛŠ
^Ý\Ë™Ø[YSÜÝ›ØÝ\ÏHL\Ëœ]\ÙSÛ›\‰‰\Ë›Û›\Š
_KÛ‘Ø[YQ›ØÝ\Î™[˜Ý[ÛŠ
^Ý\Ë™Ø[YSÜÝ›ØÝ\ÏHLK\Ëœ]\ÙSÛ›\‰‰\Ë›Û‘›ØÝ\Ê
_K\]N™[˜Ý[ÛŠŠ^Ý\Ë[›ØÚÙY	‰Š\Ë[›ØÚÙYHLK\Ë›ØÚÙYHLK\Ë™[Z]
‹•S“ÐÒÑQ\ÊJNÙ›ÜŠ˜\ˆO]\ËœÛÝ[™Ë›[™ÝLNÝOLÝKKJ]\ËœÛÝ[™ÖÝWKœ[™[™Ô™[[Ý™I‰\ËœÛÝ[™ËœÜXÙJKJNÝ\ËœÛÝ[™Ë™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ý‹\]JŠ_J_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë™Ø[YK™]™[Ë›Ù™Š‹“T‹\Ë›Û‘Ø[YP›\‹\ÊK\Ë™Ø[YK™]™[Ë›Ù™Š‹‘“ÐÕTË\Ë›Û‘Ø[YQ›ØÝ\Ë\ÊK\Ë™Ø[YK™]™[Ë›Ù™Š‹”‘WÔÕT\Ë\]K\ÊK\Ëœ™[[Ý™P[\Ý[™\œÊ
K\Ëœ™[[Ý™P[

K\ËœÛÝ[™Ë›[™ÝL\ËœÛÝ[™Ï[[\Ë›\Ý[™\”ÜÚ][Û[[\Ë™Ø[YO[[K›Ü‘XXÚXÝ]™TÛÝ[™™[˜Ý[ÛŠŠ^Ý˜\ˆO]\ÎÝ\ËœÛÝ[™Ë™›Ü‘XXÚ
[˜Ý[ÛŠ‹J^Ý‰‰ˆ]‹œ[™[™Ô™[[Ý™I‰›˜Ø[
ŸK‹KKœÛÝ[™Ê_J_KÙ]˜]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ˜]O[\ßK˜]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ü˜]_KÙ]™[˜Ý[ÛŠ
^Ý\Ë—Ü˜]O[\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠŠ^Ù‹˜Ø[Ý[]T˜]J
_JK\Ë™[Z]
‹‘ÓÐSÔUK\Ë
__KÙ]][™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™][™O[\ßK][™NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ù][™_KÙ]™[˜Ý[ÛŠ
^Ý\Ë—Ù][™O[\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠŠ^Ù‹˜Ø[Ý[]T˜]J
_JK\Ë™[Z]
‹‘ÓÐSÑUS‘K\Ë
___JNÜ™^ÜÏX_JKMÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍŽ
KÏ]
NMŒ
K]
MÍL
K^ØÜ™X]N™[˜Ý[ÛŠŠ^Ý˜\ˆO[‹˜ÛÛ™šYË˜]Y[ËÏ[‹™]šXÙK˜]Y[ÎÜ™]\›ˆK››Ð]Y[ß\ËÙX]Y[É‰ˆ\Ë˜]Y[Ñ]OÛ™]ÈÊŠNœËÙX]Y[É‰ˆYK™\ØX›UÙX]Y[ÏÛ™]È
ŠN›™]È
Š__NÜ™^ÜÏ\ŸJKNMÌŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜ÛÛ\]HŸJKNŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™XÛÙY[ŸJKMÍLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™XÛÙYŸJKÌÌMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™\Ý›ÞHŸJKLLÌNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™][™HŸJKMÍÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH™][™HŸJKÌÌÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›]]HŸJKŒÎMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ˜]HŸJKŒNŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›Û[YHŸJKLŽNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›ÛÜYŸJKNLNLŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›ÛÜŸJKMÌLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›]]HŸJKLNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆKZÙZBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ[ˆŸJKÎNNŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ]\ÙX[ŸJKMÍNŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ]\ÙHŸJKNMŒNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ^HŸJKŒÌŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ˜]HŸJKLÎÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\Ý[YX[ŸJKMNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\Ý[YHŸJKNMŒŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÙYZÈŸJKNLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÝÜ[ŸJKNÌŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÝÜŸJKLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH[›ØÚÙYŸJKLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›Û[YHŸJKMŒÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÓÓTUN
NMÌŒÊKPÓÑQ
MÍLŠKPÓÑQÐS
NŠKTÕ“ÖN
ÌÌMŠKUS‘N
LLÌJKÓÐSÑUS‘N
MÍÊKÓÐSÓUUN
ÌÌÌÊKÓÐSÔUN
ŒÎM
KÓÐSÕ“ÓSQN
ŒNŠKÓÔ
NLNL
KÓÔQ
LŽNJKUUN
MÌLJKSŽ
LNJKUTÑWÐS
ÎNNŠKUTÑN
MÍNŠKVN
NMŒN
KUN
ŒÌŠK‘TÕSQWÐS
LÎÊK‘TÕSQN
MNJKÑQRÎ
NMŒ
KÕÔÐS
NLN
KÕÔ
NÌŽ
KS“ÐÒÑQ
LJK“ÓSQN
LN
__JKMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍJKÏ]
ÍNJK]
MŒÊK]
LÌNJK[™]ÈÊÑ^[™Î™[š]X[^™N™[˜Ý[ÛŠËËJ^ÚYŠOOO]›ÚY	‰ŠO^ßJK\ËYÜÏ\Ë™Ø[YK˜ØXÚK˜]Y[Ë™Ù]
ÊK]\ËYÜÊ]›ÝÈ™]È\œ›ÜŠ	Ó›ÈØXÚY]Y[È\ÜÙ]Ú]Ù^H‰ÊÛÊNÝ\Ë˜]Y[Ï[[\ËœÝ\[YOL\Ëœ™]š[Ý\Õ[YOL\Ë™\˜][Û]\ËYÜÖÌK™\˜][Û‹\ËÝ[\˜][Û]\ËYÜÖÌK™\˜][Û‹˜Ø[
\ËËËJ_K^N™[˜Ý[ÛŠKÊ^Ü™]\›ˆ\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ëœ^H‹ÙK×J_Yœ›ÝÝ\Kœ^K˜Ø[
\ËKÊ_]\ËœXÚÐ[™^P]Y[ÕYÊ
OÈLNŠ\Ë™[Z]
”VK\ÊKL
_K]\ÙN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ëœ]\ÙHŠ_\ËœÝ\[YOŒYœ›ÝÝ\Kœ]\ÙK˜Ø[
\ÊOÈLNŠ\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏ]\Ë˜]Y[Ë˜Ý\œ™[[YKJ\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\Œ
K\ËœÝÜ[™™[X\ÙP]Y[ÕYÊ
K\Ë™[Z]
”UTÑK\ÊKL
_K™\Ý[YN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ëœ™\Ý[YHŠ_\ËœÝ\[YOŒYœ›ÝÝ\Kœ™\Ý[YK˜Ø[
\Ê_]\ËœXÚÐ[™^P]Y[ÕYÊ
OÈLNŠ\Ë™[Z]
”‘TÕSQK\ÊKL
_KÝÜ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X[˜YÙ\‹š\ÓØÚÙY
\ËœÝÜŠ_Yœ›ÝÝ\KœÝÜ˜Ø[
\ÊOÈLNŠ\ËœÝÜ[™™[X\ÙP]Y[ÕYÊ
K\Ë™[Z]
”ÕÔ\ÊKL
_KXÚÐ[™^P]Y[ÕYÎ™[˜Ý[ÛŠ
^ÚYŠ]\ËœXÚÐ]Y[ÕYÊ
J\™]\›ˆ\Ëœ™\Ù]

KLNÝ˜\ˆO]\Ë˜Ý\œ™[ÛÛ™šYËœÙYZËÏ]\Ë˜Ý\œ™[ÛÛ™šYË™[^KÏJ\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\Œ
JÙNÜ™]\›ˆ\Ëœ™]š[Ý\Õ[YO[Ë\Ë˜]Y[Ë˜Ý\œ™[[YO[Ë\Ë˜\PÛÛ™šYÊ
KÏOOLÊ\ËœÝ\[YOL\Ë˜]Y[Ëœ]\ÙY	‰\Ëœ^PØ]Ú›ÛZ\ÙJ
JNŠ\ËœÝ\[YO]Ú[™ÝËœ\™›Ü›X[˜ÙK››ÝÊ
JÜÊŒYLË\Ë˜]Y[Ëœ]\ÙY\Ë˜]Y[Ëœ]\ÙJ
JK\Ëœ™\Ù]ÛÛ™šYÊ
KLKXÚÐ]Y[ÕYÎ™[˜Ý[ÛŠ
^ÚYŠ\Ë˜]Y[Ê\™]\›ˆLÙ›ÜŠ˜\ˆOLÙO\ËYÜË›[™ÝÙJÊÊ^Ý˜\ˆÏ]\ËYÜÖÙWNÚYŠË™]\Ù]\ÙYOOH™˜[ÙHŠ\™]\›ˆË™]\Ù]\ÙYHYH‹\Ë˜]Y[Ï\ËLZYŠ]\Ë›X[˜YÙ\‹›Ý™\œšYJ\™]\›ˆLNÝ˜\ˆÏV×NÝ\Ë›X[˜YÙ\‹™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠJ^ØKšÙ^OOO]\ËšÙ^I‰˜K˜]Y[É‰›Ëœ\Ú
J_K\ÊKËœÛÜ
[˜Ý[ÛŠK
^Ü™]\›ˆK›ÛÜOO[›ÛÜÛœÙYZËÛ™\˜][Û‹XKœÙYZËØK™\˜][ÛŽ˜K›ÛÜÌN‹L_JNÝ˜\ˆO[ÖÌNÜ™]\›ˆ\Ë˜]Y[ÏZK˜]Y[ËKœ™\Ù]

KK˜]Y[Ï[[KœÝ\[YOLKœ™]š[Ý\Õ[YOLLK^PØ]Ú›ÛZ\ÙN™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë˜]Y[Ëœ^J
NÙI‰™K˜Ø]Ú
[˜Ý[ÛŠÊ^ØÛÛœÛÛKØ\›ŠÊ_J_KÝÜ[™™[X\ÙP]Y[ÕYÎ™[˜Ý[ÛŠ
^Ý\ËœÝ\[YOL\Ëœ™]š[Ý\Õ[YOL\Ë˜]Y[É‰Š\Ë˜]Y[Ëœ]\ÙJ
K\Ë˜]Y[Ë™]\Ù]\ÙYH™˜[ÙH‹\Ë˜]Y[Ï[[
_K™\Ù]™[˜Ý[ÛŠ
^Ùœ›ÝÝ\KœÝÜ˜Ø[
\Ê_KÛ›\Ž™[˜Ý[ÛŠ
^Ý\Ëš\Ô^Z[™ÏHLK\Ëš\Ô]\ÙYHL\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏ]\Ë˜]Y[Ë˜Ý\œ™[[YKJ\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\Œ
K\Ë˜Ý\œ™[ÛÛ™šYË™[^OSX]›X^

\ËœÝ\[YK]Ú[™ÝËœ\™›Ü›X[˜ÙK››ÝÊ
JKÌYLÊK\ËœÝÜ[™™[X\ÙP]Y[ÕYÊ
_KÛ‘›ØÝ\Î™[˜Ý[ÛŠ
^Ý\Ëš\Ô^Z[™ÏHL\Ëš\Ô]\ÙYHLK\ËœXÚÐ[™^P]Y[ÕYÊ
_K\]N™[˜Ý[ÛŠJ^ÚYŠ\Ëš\Ô^Z[™Ê^ÚYŠ\ËœÝ\[YOŒ
^Ý\ËœÝ\[YOK]\Ë›X[˜YÙ\‹˜]Y[Ô^Q[^I‰Š\Ë˜]Y[Ë˜Ý\œ™[[YJÏSX]›X^
K]\ËœÝ\[YJKÌYLË\ËœÝ\[YOL\Ëœ™]š[Ý\Õ[YO]\Ë˜]Y[Ë˜Ý\œ™[[YK\Ëœ^PØ]Ú›ÛZ\ÙJ
JNÜ™]\›Ÿ]˜\ˆÏ]\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\ŒÏ\ÊÝ\Ë™\˜][Û‹O]\Ë˜]Y[Ë˜Ý\œ™[[YNÚYŠ\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜ
ZO[Ë]\Ë›X[˜YÙ\‹›ÛÜ[™Ù™œÙ]Ê\Ë˜]Y[Ë˜Ý\œ™[[YO\ÊÓX]›X^
K[ÊKO]\Ë˜]Y[Ë˜Ý\œ™[[YJNšOÉ‰Š\Ë˜]Y[Ë˜Ý\œ™[[YJÏ\ËO]\Ë˜]Y[Ë˜Ý\œ™[[YJKO\Ëœ™]š[Ý\Õ[YI‰\Ë™[Z]
“ÓÔQ\ÊNÙ[ÙHYŠO[Ê^Ý\Ëœ™\Ù]

K\ËœÝÜ[™™[X\ÙP]Y[ÕYÊ
K\Ë™[Z]
ÓÓTUK\ÊNÜ™]\›Ÿ]\Ëœ™]š[Ý\Õ[YOZ__K\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\ËYÜÏ[[\Ë˜]Y[É‰\ËœÝÜ[™™[X\ÙP]Y[ÕYÊ
_K\]S]]N™[˜Ý[ÛŠ
^Ý\Ë˜]Y[É‰Š\Ë˜]Y[Ë›]]Y]\Ë˜Ý\œ™[ÛÛ™šYË›]]_\Ë›X[˜YÙ\‹›]]J_K\]U›Û[YN™[˜Ý[ÛŠ
^Ý\Ë˜]Y[É‰Š\Ë˜]Y[Ë›Û[YO\Š\Ë˜Ý\œ™[ÛÛ™šYË›Û[YJ\Ë›X[˜YÙ\‹›Û[YKJJ_KØ[Ý[]T˜]N™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K˜Ø[Ý[]T˜]K˜Ø[
\ÊK\Ë˜]Y[É‰Š\Ë˜]Y[Ëœ^X˜XÚÔ˜]O]\ËÝ[˜]J_K]]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË›]]_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›]]OYK]\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ë›]]H‹JI‰Š\Ë\]S]]J
K\Ë™[Z]
“UUK\ËJJ__KÙ]]]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›]]OYK\ßK›Û[YNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË›Û[Y_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›Û[YOYK]\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ë›Û[YH‹JI‰Š\Ë\]U›Û[YJ
K\Ë™[Z]
•“ÓSQK\ËJJ__KÙ]›Û[YN™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›Û[YOYK\ßK˜]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYËœ˜]_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYËœ˜]OYK]\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ë”UKJI‰Š\Ë˜Ø[Ý[]T˜]J
K\Ë™[Z]
”UK\ËJJ__KÙ]˜]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëœ˜]OYK\ßK][™NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË™][™_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË™][™OYK]\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ë‘US‘KJI‰Š\Ë˜Ø[Ý[]T˜]J
K\Ë™[Z]
‘US‘K\ËJJ__KÙ]][™N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë™][™OYK\ßKÙYZÎžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ô^Z[™ÏÝ\Ë˜]Y[Ë˜Ý\œ™[[YKJ\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\Œ
N\Ëš\Ô]\ÙYÝ\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÎŒKÙ]™[˜Ý[ÛŠJ^Ý\Ë›X[˜YÙ\‹š\ÓØÚÙY
\ËœÙYZÈ‹J_\ËœÝ\[YOŒ
\Ëš\Ô^Z[™ß\Ëš\Ô]\ÙY
I‰ŠOSX]›Z[ŠX]›X^
JK\Ë™\˜][ÛŠK\Ëš\Ô^Z[™ÏÊ\Ëœ™]š[Ý\Õ[YOYK\Ë˜]Y[Ë˜Ý\œ™[[YOYJN\Ëš\Ô]\ÙY	‰Š\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏYJK\Ë™[Z]
”ÑQRË\ËJJ__KÙ]ÙYZÎ™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœÙYZÏYK\ßKÛÜžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜKÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜYK]\Ë›X[˜YÙ\‹š\ÓØÚÙY
\Ë›ÛÜ‹JI‰Š\Ë˜]Y[É‰Š\Ë˜]Y[Ë›ÛÜYJK\Ë™[Z]
“ÓÔ\ËJJ__KÙ]ÛÜ™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›ÛÜYK\ßK[ŽžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYËœ[ŸKÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYËœ[YK\Ë™[Z]
”S‹\ËJ__KÙ][Ž™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëœ[YK\ß_JNÜ™^ÜÏ[ŸJKÌÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÍ
KÏ]
ÍNJK]
MŒÊK]
MJK[™]ÈÊÑ^[™Î™[š]X[^™N™[˜Ý[ÛŠÊ^Ý\Ë›Ý™\œšYOHL\Ë˜]Y[Ô^Q[^OKŒK\Ë›ÛÜ[™Ù™œÙ]KŒK\Ë›Û›\”]\ÙYÛÝ[™ÏV×K\Ë›ØÚÙYH›ÛÝXÚÝ\š[ˆÚ[™ÝË\Ë›ØÚÙYXÝ[ÛœÔ]Y]YO]\Ë›ØÚÙYÖ×N›[\Ë—Û]]OHLK\Ë—Ý›Û[YOLK˜Ø[
\ËÊ_KY™[˜Ý[ÛŠKÊ^Ý˜\ˆÏ[™]ÈŠ\ËKÊNÜ™]\›ˆ\ËœÛÝ[™Ëœ\Ú
ÊKßK[›ØÚÎ™[˜Ý[ÛŠ
^Ý\Ë›ØÚÙYHLNÝ˜\ˆO]\ÎÚYŠ\Ë™Ø[YK˜ØXÚK˜]Y[Ë™[šY\Ë™XXÚ
[˜Ý[ÛŠK
^Ù›ÜŠ˜\ˆLÙ›[™ÝÙŠÊÊZYŠÙ—K™]\Ù]›ØÚÙYOOHYHŠ\™]\›ˆK›ØÚÙYHLLNÜ™]\›ˆLJKH]\Ë›ØÚÙY
^Ý˜\ˆÏHLKÏY[˜Ý[ÛŠ
^ÜÏHLKOY[˜Ý[ÛŠ
^ÚYŠÊ^ÜÏHLNÜ™]\›ŸYØÝ[Y[˜›ÙKœ™[[Ý™Q]™[\Ý[™\ŠÝXÚ[Ý™H‹ÊKØÝ[Y[˜›ÙKœ™[[Ý™Q]™[\Ý[™\ŠÝXÚ[™‹JNÝ˜\ˆOV×NÚYŠK™Ø[YK˜ØXÚK˜]Y[Ë™[šY\Ë™XXÚ
[˜Ý[ÛŠ‹J^Ù›ÜŠ˜\ˆLÝK›[™ÝÝŠÊÊ^Ý˜\ˆO]VÝ—NÛK™]\Ù]›ØÚÙYOOHYH‰‰˜Kœ\Ú
J_\™]\›ˆLJKK›[™ÝOOL
^Ý˜\ˆXVØK›[™ÝLWNÛ›Û˜Ø[œ^]›ÝYÚY[˜Ý[ÛŠ
^Û›Û˜Ø[œ^]›ÝYÚ[[K™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ù‹™]\Ù]›ØÚÙYH™˜[ÙHŸJKK[›ØÚÙYHLKK™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ù‹›ØY

_J__NÝ\Ë›Û˜ÙJ•S“ÐÒÑQ[˜Ý[ÛŠ
^Ù›ÜŠ\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠ
^Û˜Ý\œ™[X\šÙ\OO[[	‰›™\˜][ÛOOL	‰Š™\˜][Û[YÜÖÌK™\˜][ÛŠKÝ[\˜][Û[YÜÖÌK™\˜][ÛŸJNÝ\Ë›ØÚÙYXÝ[ÛœÔ]Y]YK›[™ÝÊ^Ý˜\ˆO]\Ë›ØÚÙYXÝ[ÛœÔ]Y]YKœÚY

NØKœÛÝ[™ØKœ›ÜK˜\OØKœÛÝ[™ØKœ›ÜK˜\JKœÛÝ[™K˜[Y_×JN˜KœÛÝ[™ØKœ›ÜOXK˜[Y__K\ÊKØÝ[Y[˜›ÙK˜Y]™[\Ý[™\ŠÝXÚ[Ý™H‹ËLJKØÝ[Y[˜›ÙK˜Y]™[\Ý[™\ŠÝXÚ[™‹KLJ__KÛ›\Ž™[˜Ý[ÛŠ
^Ý\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠJ^ÙKš\Ô^Z[™É‰Š\Ë›Û›\”]\ÙYÛÝ[™Ëœ\Ú
JKK›Û›\Š
J_J_KÛ‘›ØÝ\Î™[˜Ý[ÛŠ
^Ý\Ë›Û›\”]\ÙYÛÝ[™Ë™›Ü‘XXÚ
[˜Ý[ÛŠJ^ÙK›Û‘›ØÝ\Ê
_JK\Ë›Û›\”]\ÙYÛÝ[™Ë›[™ÝLK\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë›Û›\”]\ÙYÛÝ[™Ë›[™ÝL\Ë›Û›\”]\ÙYÛÝ[™Ï[[K\ÓØÚÙY™[˜Ý[ÛŠKËÊ^Ü™]\›ˆKYÜÖÌK™]\Ù]›ØÚÙYOOHYHÊ\Ë›ØÚÙYXÝ[ÛœÔ]Y]YKœ\Ú
ÜÛÝ[™™K›ÜœË˜[YN›ßJKL
NˆL_KÙ]]]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›]]OYK\ßK]]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Û]]_KÙ]™[˜Ý[ÛŠJ^Ý\Ë—Û]]OYK\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠÊ^ÜË\]S]]J
_JK\Ë™[Z]
‘ÓÐSÓUUK\ËJ__KÙ]›Û[YN™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›Û[YOYK\ßK›Û[YNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ý›Û[Y_KÙ]™[˜Ý[ÛŠJ^Ý\Ë—Ý›Û[YOYK\Ë™›Ü‘XXÚXÝ]™TÛÝ[™
[˜Ý[ÛŠÊ^ÜË\]U›Û[YJ
_JK\Ë™[Z]
‘ÓÐSÕ“ÓSQK\ËJ___JNÜ™^ÜÏ[ŸJKŒÍÌMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÔÛÝ[™X[˜YÙ\Ü™X]ÜŽ
MÍÊK]™[Î
MŒÊK˜\ÙTÛÝ[™
ÌÍJK˜\ÙTÛÝ[™X[˜YÙ\Ž
LÍ
KÙX]Y[ÔÛÝ[™
ÌMÍJKÙX]Y[ÔÛÝ[™X[˜YÙ\Ž
MÍL
KSP]Y[ÔÛÝ[™
MJKSP]Y[ÔÛÝ[™X[˜YÙ\Ž
ÌÍŽ
K›Ð]Y[ÔÛÝ[™
ŒÊK›Ð]Y[ÔÛÝ[™X[˜YÙ\Ž
NMŒ
__JKŒÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍJKÏ]
ÍNJK]
LÎLŠK]
ÎLŽLJK]
ŽMÍÊKOY[˜Ý[ÛŠ
^Ü™]\›ˆL_KÏY[˜Ý[ÛŠ
^Ü™]\›ˆ[KÏY[˜Ý[ÛŠ
^Ü™]\›ˆ\ßKO[™]ÈÊÑ^[™Îš[š]X[^™N™[˜Ý[ÛŠ‹J^ÝOOO]›ÚY	‰ŠO^ßJK˜Ø[
\ÊK\Ë›X[˜YÙ\[\ËšÙ^OY‹\Ëš\Ô^Z[™ÏHLK\Ëš\Ô]\ÙYHLK\ËÝ[˜]OLK\Ë™\˜][ÛL\ËÝ[\˜][ÛL\Ë˜ÛÛ™šYÏ\ŠÛ]]NˆLK›Û[YNŒK˜]NŒK][™NŒÙYZÎŒÛÜˆLK[^NŒ[ŽŒKJK\Ë˜Ý\œ™[ÛÛ™šYÏ]\Ë˜ÛÛ™šYË\Ë›]]OHLK\Ë›Û[YOLK\Ëœ˜]OLK\Ë™][™OL\ËœÙYZÏL\Ë›ÛÜHLK\Ëœ[L\Ë›X\šÙ\œÏ^ßK\Ë˜Ý\œ™[X\šÙ\[[\Ëœ[™[™Ô™[[Ý™OHL_KYX\šÙ\Ž™K\]SX\šÙ\Ž™K™[[Ý™SX\šÙ\ŽœË^N™K]\ÙN™K™\Ý[YN™KÝÜ™KÙ]]]N›ËÙ]›Û[YN›ËÙ]˜]N›ËÙ]][™N›ËÙ]ÙYZÎ›ËÙ]ÛÜ›ËÙ][Ž›Ë\PÛÛ™šYÎœË™\Ù]ÛÛ™šYÎœË\]N›‹Ø[Ý[]T˜]NœË\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\Ê__JNÜ™^ÜÏZ_JKNMŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÍ
KÏ]
ÍNJK]
LÎLŠK]
ŒÊK]
ŽMÍÊKO[™]ÈÊÑ^[™Îš[š]X[^™N™[˜Ý[ÛŠÊ^Ú˜Ø[
\ÊK\Ë™Ø[YO[Ë\ËœÛÝ[™ÏV×K\Ë›]]OHLK\Ë›Û[YOLK\Ëœ˜]OLK\Ë™][™OL\Ëœ]\ÙSÛ›\HL\Ë›ØÚÙYHL_KY™[˜Ý[ÛŠËÊ^Ý˜\ˆO[™]ÈŠ\ËËÊNÜ™]\›ˆ\ËœÛÝ[™Ëœ\Ú
JK_KY]Y[ÔÜš]N™[˜Ý[ÛŠËÊ^Ý˜\ˆO]\Ë˜Y
ËÊNÜ™]\›ˆKœÜš][X\^ßK_KÙ]™[˜Ý[ÛŠÊ^Ü™]\›ˆœ›ÝÝ\K™Ù]˜Ø[
\ËÊ_KÙ][™[˜Ý[ÛŠÊ^Ü™]\›ˆœ›ÝÝ\K™Ù][˜Ø[
\ËÊ_K^N™[˜Ý[ÛŠËÊ^Ü™]\›ˆL_K^P]Y[ÔÜš]N™[˜Ý[ÛŠËËJ^Ü™]\›ˆL_K™[[Ý™N™[˜Ý[ÛŠÊ^Ü™]\›ˆœ›ÝÝ\Kœ™[[Ý™K˜Ø[
\ËÊ_K™[[Ý™P[™[˜Ý[ÛŠ
^Ü™]\›ˆœ›ÝÝ\Kœ™[[Ý™P[˜Ø[
\Ê_K™[[Ý™PžRÙ^N™[˜Ý[ÛŠÊ^Ü™]\›ˆœ›ÝÝ\Kœ™[[Ý™PžRÙ^K˜Ø[
\ËÊ_KÝÜžRÙ^N™[˜Ý[ÛŠÊ^Ü™]\›ˆœ›ÝÝ\KœÝÜžRÙ^K˜Ø[
\ËÊ_KÛ›\Ž›‹Û‘›ØÝ\Î›‹Û‘Ø[YP›\Ž›‹Û‘Ø[YQ›ØÝ\Î›‹]\ÙP[›‹™\Ý[YP[›‹ÝÜ[›‹\]N›‹Ù]˜]N›‹Ù]][™N›‹Ù]]]N›‹Ù]›Û[YN›‹[›ØÚÎ›‹›Ü‘XXÚXÝ]™TÛÝ[™™[˜Ý[ÛŠËÊ^Ùœ›ÝÝ\K™›Ü‘XXÚXÝ]™TÛÝ[™˜Ø[
\ËËÊ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\Ê__JNÜ™^ÜÏY_JKÌMÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍJKÏ]
ÍNJK]
MŒÊK]
MMM
K[™]ÈÊÑ^[™Î™[š]X[^™N™[˜Ý[ÛŠËËJ^ÚYŠOOO]›ÚY	‰ŠO^ßJK\Ë˜]Y[ÐY™™\\Ë™Ø[YK˜ØXÚK˜]Y[Ë™Ù]
ÊK]\Ë˜]Y[ÐY™™\Š]›ÝÈ™]È\œ›ÜŠ	Ð]Y[ÈÙ^H‰ÊÛÊÉÈˆ›Ý›Ý[™[ˆØXÚIÊNÝ\ËœÛÝ\˜ÙO[[\Ë›ÛÜÛÝ\˜ÙO[[\Ë›]]S›ÙO\Ë˜ÛÛ^˜Ü™X]QØZ[Š
K\Ë›Û[YS›ÙO\Ë˜ÛÛ^˜Ü™X]QØZ[Š
K\Ëœ[›™\“›ÙO[[\ËœÜ]X[›ÙO[[\ËœÜ]X[ÛÝ\˜ÙO[[\Ëœ^U[YOL\ËœÝ\[YOL\Ë›ÛÜ[YOL\Ëœ˜]U\]\ÏV×K\Ëš\Ñ[™YHLK\Ëš\ÓÛÜYHLK\Ë›]]S›ÙK˜ÛÛ›™XÝ
\Ë›Û[YS›ÙJKË˜ÛÛ^˜Ü™X]T[›™\‰‰Š\ËœÜ]X[›ÙO\Ë˜ÛÛ^˜Ü™X]T[›™\Š
K\Ë›Û[YS›ÙK˜ÛÛ›™XÝ
\ËœÜ]X[›ÙJJKË˜ÛÛ^˜Ü™X]TÝ\™[Ô[›™\Ê\Ëœ[›™\“›ÙO\Ë˜ÛÛ^˜Ü™X]TÝ\™[Ô[›™\Š
KË˜ÛÛ^˜Ü™X]T[›™\Ý\ËœÜ]X[›ÙK˜ÛÛ›™XÝ
\Ëœ[›™\“›ÙJN\Ë›Û[YS›ÙK˜ÛÛ›™XÝ
\Ëœ[›™\“›ÙJK\Ëœ[›™\“›ÙK˜ÛÛ›™XÝ
Ë™\Ý[˜][ÛŠJNœË˜ÛÛ^˜Ü™X]T[›™\Ý\ËœÜ]X[›ÙK˜ÛÛ›™XÝ
Ë™\Ý[˜][ÛŠN\Ë›Û[YS›ÙK˜ÛÛ›™XÝ
Ë™\Ý[˜][ÛŠK\Ë™\˜][Û]\Ë˜]Y[ÐY™™\‹™\˜][Û‹\ËÝ[\˜][Û]\Ë˜]Y[ÐY™™\‹™\˜][Û‹˜Ø[
\ËËËJ_K^N™[˜Ý[ÛŠKÊ^Ü™]\›ˆœ›ÝÝ\Kœ^K˜Ø[
\ËKÊOÊ\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë˜Ü™X]P[™Ý\Y™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
”VK\ÊKL
NˆL_K]\ÙN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YO\ËœÝ\[Y_Yœ›ÝÝ\Kœ]\ÙK˜Ø[
\ÊOÈLNŠ\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏ]\Ë™Ù]Ý\œ™[[YJ
K\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
”UTÑK\ÊKL
_K™\Ý[YN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YO\ËœÝ\[Y_Yœ›ÝÝ\Kœ™\Ý[YK˜Ø[
\ÊOÈLNŠ\Ë˜Ü™X]P[™Ý\Y™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
”‘TÕSQK\ÊKL
_KÝÜ™[˜Ý[ÛŠ
^Ü™]\›ˆœ›ÝÝ\KœÝÜ˜Ø[
\ÊOÊ\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
”ÕÔ\ÊKL
NˆL_KÜ™X]P[™Ý\Y™™\”ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë˜Ý\œ™[ÛÛ™šYËœÙYZËÏ]\Ë˜Ý\œ™[ÛÛ™šYË™[^KÏ]\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YJÜËOJ\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\Œ
JÙKO]\Ë™\˜][Û‹YNÝ\Ëœ^U[YO[ËYK\ËœÝ\[YO[Ë\ËœÛÝ\˜ÙO]\Ë˜Ü™X]PY™™\”ÛÝ\˜ÙJ
K\Ë˜\PÛÛ™šYÊ
K\ËœÛÝ\˜ÙKœÝ\
X]›X^
ÊKX]›X^
JKX]›X^
JJK\Ëœ™\Ù]ÛÛ™šYÊ
_KÜ™X]P[™Ý\ÛÜY™™\”ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë™Ù]ÛÜ[YJ
KÏ]\Ë˜Ý\œ™[X\šÙ\Ý\Ë˜Ý\œ™[X\šÙ\‹œÝ\ŒÏ]\Ë™\˜][ÛŽÝ\Ë›ÛÜ[YOYK\Ë›ÛÜÛÝ\˜ÙO]\Ë˜Ü™X]PY™™\”ÛÝ\˜ÙJ
K\Ë›ÛÜÛÝ\˜ÙKœ^X˜XÚÔ˜]KœÙ]˜[YP][YJ\ËÝ[˜]K
K\Ë›ÛÜÛÝ\˜ÙKœÝ\
X]›X^
JKX]›X^
ÊKX]›X^
ÊJ_KÜ™X]PY™™\”ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆO]\ËÏ]\Ë›X[˜YÙ\‹˜ÛÛ^˜Ü™X]PY™™\”ÛÝ\˜ÙJ
NÜ™]\›ˆË˜Y™™\]\Ë˜]Y[ÐY™™\‹Ë˜ÛÛ›™XÝ
\Ë›]]S›ÙJKË›Û™[™YY[˜Ý[ÛŠÊ^Ý˜\ˆO[Ë\™Ù]ÊOOOYKœÛÝ\˜Ù_OOOYK›ÛÜÛÝ\˜ÙJI‰ŠK˜Ý\œ™[ÛÛ™šYË›ÛÜÙKš\ÓÛÜYHL™Kš\Ñ[™YHL
_KßKÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙN™[˜Ý[ÛŠ
^ÚYŠ\ËœÛÝ\˜ÙJ^Ý˜\ˆO]\ËœÛÝ\˜ÙNÝ\ËœÛÝ\˜ÙO[[KœÝÜ

KK™\ØÛÛ›™XÝ

_]\Ëœ^U[YOL\ËœÝ\[YOL\Ëš\Ñ[™YHLK\ËœÝÜ[™™[[Ý™SÛÜY™™\”ÛÝ\˜ÙJ
_KÝÜ[™™[[Ý™SÛÜY™™\”ÛÝ\˜ÙN™[˜Ý[ÛŠ
^Ý\Ë›ÛÜÛÝ\˜ÙI‰Š\Ë›ÛÜÛÝ\˜ÙKœÝÜ

K\Ë›ÛÜÛÝ\˜ÙK™\ØÛÛ›™XÝ

K\Ë›ÛÜÛÝ\˜ÙO[[
K\Ë›ÛÜ[YOLK\PÛÛ™šYÎ™[˜Ý[ÛŠ
^Ý\Ëœ˜]U\]\Ë›[™ÝL\Ëœ˜]U\]\Ëœ\Ú
Ý[YNŒ˜]NŒ_JNÝ˜\ˆO]\Ë˜Ý\œ™[ÛÛ™šYËœÛÝ\˜ÙNÚYŠI‰\Ë›X[˜YÙ\‹˜ÛÛ^˜Ü™X]T[›™\Š^Ý˜\ˆÏ]\ËœÜ]X[›ÙNÜËœ[›š[™Ó[Ù[\ŠKœ[›š[™Ó[Ù[‹™\]X[ÝÙ\ˆŠKË™\Ý[˜ÙS[Ù[\ŠK™\Ý[˜ÙS[Ù[‹š[™\œÙHŠKË›ÜšY[][Û–˜[YO\ŠK›ÜšY[][Û–‹
KË›ÜšY[][Û–K˜[YO\ŠK›ÜšY[][Û–H‹
KË›ÜšY[][Û–‹˜[YO\ŠK›ÜšY[][Û–ˆ‹LJKËœ™Y‘\Ý[˜ÙO\ŠKœ™Y‘\Ý[˜ÙH‹JKË›X^\Ý[˜ÙO\ŠK›X^\Ý[˜ÙH‹YM
KËœ›ÛÙ™‘˜XÝÜ\ŠKœ›ÛÙ™‘˜XÝÜˆ‹JKË˜ÛÛ™R[›™\[™ÛO\ŠK˜ÛÛ™R[›™\[™ÛH‹ÍŒ
KË˜ÛÛ™SÝ]\[™ÛO\ŠK˜ÛÛ™SÝ]\[™ÛH‹
KË˜ÛÛ™SÝ]\‘ØZ[\ŠK˜ÛÛ™SÝ]\‘ØZ[ˆ‹
K\ËœÜ]X[ÛÝ\˜ÙO\ŠK™›ÛÝÈ‹[
K\ËœÜ]X[ÛÝ\˜Ù_
ËœÜÚ][Û–˜[YO\ŠKž‹
KËœÜÚ][Û–K˜[YO\ŠKžH‹
KËœÜÚ][Û–‹˜[YO\ŠKžˆ‹
J_Yœ›ÝÝ\K˜\PÛÛ™šYË˜Ø[
\Ê_KžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÜ]X[›ÙOÝ\ËœÜ]X[›ÙKœÜÚ][Û–ŒKÙ]™[˜Ý[ÛŠJ^Ý\ËœÜ]X[›ÙI‰Š\ËœÜ]X[›ÙKœÜÚ][Û–˜[YOYJ__KNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÜ]X[›ÙOÝ\ËœÜ]X[›ÙKœÜÚ][Û–NŒKÙ]™[˜Ý[ÛŠJ^Ý\ËœÜ]X[›ÙI‰Š\ËœÜ]X[›ÙKœÜÚ][Û–K˜[YOYJ__K\]N™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô^Z[™É‰\ËœÜ]X[ÛÝ\˜ÙJ^Ý˜\ˆO\Š\ËœÜ]X[ÛÝ\˜ÙKž‹[
KÏ\Š\ËœÜ]X[ÛÝ\˜ÙKžH‹[
NÙI‰™HOO]\Ë—ÜÜ]X[	‰Š\Ë—ÜÜ]X[]\ËœÜ]X[›ÙKœÜÚ][Û–˜[YOYJKÉ‰œÈOO]\Ë—ÜÜ]X[I‰Š\Ë—ÜÜ]X[O]\ËœÜ]X[›ÙKœÜÚ][Û–K˜[YO\Ê_]\Ëš\Ñ[™YÊœ›ÝÝ\KœÝÜ˜Ø[
\ÊK\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
ÓÓTUK\ÊJN\Ëš\ÓÛÜY	‰Š\Ëš\ÓÛÜYHLK\ËœÛÝ\˜ÙO]\Ë›ÛÜÛÝ\˜ÙK\Ë›ÛÜÛÝ\˜ÙO[[\Ëœ^U[YO]\ËœÝ\[YO]\Ë›ÛÜ[YK\Ëœ˜]U\]\Ë›[™ÝL\Ëœ˜]U\]\Ëœ\Ú
Ý[YNŒ˜]N\ËÝ[˜]_JK\Ë˜Ü™X]P[™Ý\ÛÜY™™\”ÛÝ\˜ÙJ
K\Ë™[Z]
“ÓÔQ\ÊJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ëœ[™[™Ô™[[Ý™_
œ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë˜]Y[ÐY™™\[[\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë›]]S›ÙK™\ØÛÛ›™XÝ

K\Ë›]]S›ÙO[[\Ë›Û[YS›ÙK™\ØÛÛ›™XÝ

K\Ë›Û[YS›ÙO[[\Ëœ[›™\“›ÙI‰Š\Ëœ[›™\“›ÙK™\ØÛÛ›™XÝ

K\Ëœ[›™\“›ÙO[[
K\ËœÜ]X[›ÙI‰Š\ËœÜ]X[›ÙK™\ØÛÛ›™XÝ

K\ËœÜ]X[›ÙO[[\ËœÜ]X[ÛÝ\˜ÙO[[
K\Ëœ˜]U\]\Ë›[™ÝL\Ëœ˜]U\]\Ï[[
_KØ[Ý[]T˜]N™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K˜Ø[Ý[]T˜]K˜Ø[
\ÊNÝ˜\ˆO]\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YNÝ\ËœÛÝ\˜ÙI‰\[Ùˆ\ËÝ[˜]OOH›[X™\ˆ‰‰\ËœÛÝ\˜ÙKœ^X˜XÚÔ˜]KœÙ]˜[YP][YJ\ËÝ[˜]KJK\Ëš\Ô^Z[™É‰Š\Ëœ˜]U\]\Ëœ\Ú
Ý[YN“X]›X^
\ËœÝ\[YKJK]\Ëœ^U[YK˜]N\ËÝ[˜]_JK\Ë›ÛÜÛÝ\˜ÙI‰Š\ËœÝÜ[™™[[Ý™SÛÜY™™\”ÛÝ\˜ÙJ
K\Ë˜Ü™X]P[™Ý\ÛÜY™™\”ÛÝ\˜ÙJ
JJ_KÙ]Ý\œ™[[YN™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆOLÏLÜÏ\Ëœ˜]U\]\Ë›[™ÝÜÊÊÊ^Ý˜\ˆÏLÜÏ\Ëœ˜]U\]\Ë›[™ÝLOÛÏ]\Ëœ˜]U\]\ÖÜÊÌWK[YN›Ï]\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YK]\Ëœ^U[YKJÏJË]\Ëœ˜]U\]\ÖÜ×K[YJJ\Ëœ˜]U\]\ÖÜ×Kœ˜]_\™]\›ˆ_KÙ]ÛÜ[YN™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆOLÏLÜÏ\Ëœ˜]U\]\Ë›[™ÝLNÜÊÊÊYJÏJ\Ëœ˜]U\]\ÖÜÊÌWK[YK]\Ëœ˜]U\]\ÖÜ×K[YJJ\Ëœ˜]U\]\ÖÜ×Kœ˜]NÝ˜\ˆÏ]\Ëœ˜]U\]\ÖÝ\Ëœ˜]U\]\Ë›[™ÝLWNÜ™]\›ˆ\Ëœ^U[YJÛË[YJÊ\Ë™\˜][Û‹YJKÛËœ˜]_K˜]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYËœ˜]_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYËœ˜]OYK\Ë˜Ø[Ý[]T˜]J
K\Ë™[Z]
”UK\ËJ__KÙ]˜]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëœ˜]OYK\ßK][™NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË™][™_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË™][™OYK\Ë˜Ø[Ý[]T˜]J
K\Ë™[Z]
‘US‘K\ËJ__KÙ]][™N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë™][™OYK\ßK]]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›]]S›ÙK™ØZ[‹˜[YOOOLKÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›]]OYK\Ë›]]S›ÙK™ØZ[‹œÙ]˜[YP][YJOÌŒK
K\Ë™[Z]
“UUK\ËJ__KÙ]]]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›]]OYK\ßK›Û[YNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›Û[YS›ÙK™ØZ[‹˜[Y_KÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›Û[YOYK\Ë›Û[YS›ÙK™ØZ[‹œÙ]˜[YP][YJK
K\Ë™[Z]
•“ÓSQK\ËJ__KÙ]›Û[YN™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›Û[YOYK\ßKÙYZÎžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ô^Z[™ÏÝ\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YO\ËœÝ\[YOÝ\ËœÝ\[YK]\Ëœ^U[YN\Ë™Ù]Ý\œ™[[YJ
N\Ëš\Ô]\ÙYÝ\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÎŒKÙ]™[˜Ý[ÛŠJ^Ý\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YO\ËœÝ\[Y_
\Ëš\Ô^Z[™ß\Ëš\Ô]\ÙY
I‰ŠOSX]›Z[ŠX]›X^
JK\Ë™\˜][ÛŠK\Ë˜Ý\œ™[ÛÛ™šYËœÙYZÏYK\Ëš\Ô^Z[™É‰Š\ËœÝÜ[™™[[Ý™PY™™\”ÛÝ\˜ÙJ
K\Ë˜Ü™X]P[™Ý\Y™™\”ÛÝ\˜ÙJ
JK\Ë™[Z]
”ÑQRË\ËJJ__KÙ]ÙYZÎ™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœÙYZÏYK\ßKÛÜžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜKÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYË›ÛÜYK\Ëš\Ô^Z[™É‰Š\ËœÝÜ[™™[[Ý™SÛÜY™™\”ÛÝ\˜ÙJ
KI‰\Ë˜Ü™X]P[™Ý\ÛÜY™™\”ÛÝ\˜ÙJ
JK\Ë™[Z]
“ÓÔ\ËJ__KÙ]ÛÜ™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›ÛÜYK\ßK[ŽžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ[›™\“›ÙOÝ\Ëœ[›™\“›ÙKœ[‹˜[YNŒKÙ]™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[ÛÛ™šYËœ[YK\Ëœ[›™\“›ÙI‰\Ëœ[›™\“›ÙKœ[‹œÙ]˜[YP][YJK\Ë›X[˜YÙ\‹˜ÛÛ^˜Ý\œ™[[YJK\Ë™[Z]
”S‹\ËJ__KÙ][Ž™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëœ[YK\ß_JNÜ™^ÜÏ[ŸJKMÍLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ]›HÛÛÜÚÛÚÛÝšXÈÛÛÜÚÛÚÛÝšXÐÛXZ[˜ÛÛOˆ
‹ËÜ[™YØ[Y\Ë˜ÛÛJBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌLÍ
KÏ]
LÍ
K]
ÍNJK]
MŒÊK]
ÊKO]
ÌMÍJKÏ]
MMM
KÏ[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠJ^Ý\Ë˜ÛÛ^]\Ë˜Ü™X]P]Y[ÐÛÛ^
JK\Ë›X\Ý\“]]S›ÙO]\Ë˜ÛÛ^˜Ü™X]QØZ[Š
K\Ë›X\Ý\•›Û[YS›ÙO]\Ë˜ÛÛ^˜Ü™X]QØZ[Š
K\Ë›X\Ý\“]]S›ÙK˜ÛÛ›™XÝ
\Ë›X\Ý\•›Û[YS›ÙJK\Ë›X\Ý\•›Û[YS›ÙK˜ÛÛ›™XÝ
\Ë˜ÛÛ^™\Ý[˜][ÛŠK\Ë™\Ý[˜][Û]\Ë›X\Ý\“]]S›ÙK\Ë›ØÚÙY]\Ë˜ÛÛ^œÝ]OOOHœÝ\Ü[™Y‹Ë˜Ø[
\ËJK\Ë›ØÚÙY	‰ŠKš\Ð›ÛÝYÝ\Ë[›ØÚÊ
N˜K™]™[Ë›Û˜ÙJ‹“ÓÕ\Ë[›ØÚË\ÊJKK™]™[Ë›ÛŠ‹•’TÒP“K\Ë›Û‘Ø[YUš\ÚX›K\Ê_KÛ‘Ø[YUš\ÚX›N™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë˜ÛÛ^ÝÚ[™ÝËœÙ][Y[Ý]
[˜Ý[ÛŠ
^ÚI‰ŠKœÝ\Ü[™

KKœ™\Ý[YJ
J_KL
_KÜ™X]P]Y[ÐÛÛ^™[˜Ý[ÛŠJ^Ý˜\ˆOZK˜ÛÛ™šYË˜]Y[ÎÚYŠK˜ÛÛ^
\™]\›ˆK˜ÛÛ^œ™\Ý[YJ
KK˜ÛÛ^ÚYŠÚ[™ÝËš\ÓÝÛ”›Ü\J]Y[ÐÛÛ^ŠJ\™]\›ˆ™]È]Y[ÐÛÛ^ÚYŠÚ[™ÝËš\ÓÝÛ”›Ü\JÙXšÚ]]Y[ÐÛÛ^ŠJ\™]\›ˆ™]ÈÚ[™ÝËÙXšÚ]]Y[ÐÛÛ^KÙ]]Y[ÐÛÛ^™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë˜ÛÛ^	‰\Ë˜ÛÛ^˜ÛÜÙJ
K\Ë›X\Ý\“]]S›ÙI‰\Ë›X\Ý\“]]S›ÙK™\ØÛÛ›™XÝ

K\Ë›X\Ý\•›Û[YS›ÙI‰\Ë›X\Ý\•›Û[YS›ÙK™\ØÛÛ›™XÝ

K\Ë˜ÛÛ^ZK\Ë›X\Ý\“]]S›ÙOZK˜Ü™X]QØZ[Š
K\Ë›X\Ý\•›Û[YS›ÙOZK˜Ü™X]QØZ[Š
K\Ë›X\Ý\“]]S›ÙK˜ÛÛ›™XÝ
\Ë›X\Ý\•›Û[YS›ÙJK\Ë›X\Ý\•›Û[YS›ÙK˜ÛÛ›™XÝ
K™\Ý[˜][ÛŠK\Ë™\Ý[˜][Û]\Ë›X\Ý\“]]S›ÙK\ßKY™[˜Ý[ÛŠKJ^Ý˜\ˆ[™]ÈJ\ËKJNÜ™]\›ˆ\ËœÛÝ[™Ëœ\Ú

KKXÛÙP]Y[Î™[˜Ý[ÛŠKJ^Ý˜\ˆÐ\œ˜^Kš\Ð\œ˜^JJOÛZN›VÞÚÙ^NšK]N˜_WNÙ›ÜŠ˜\ˆ]\Ë™Ø[YK˜ØXÚK˜]Y[ËO[›[™ÝLÝ›[™ÝÝŠÊÊ^Ý˜\ˆO[Ý—K[KšÙ^KÏ[K™]NÝ\[ÙˆÏOHœÝš[™È‰‰ŠÏY
ÊJNÝ˜\ˆOY[˜Ý[ÛŠËJ^Ù‹˜Y
ËJK\Ë™[Z]
‹‘PÓÑQÊKKKKOOOL	‰\Ë™[Z]
‹‘PÓÑQÐS
_K˜š[™
\Ë
KY[˜Ý[ÛŠËJ^ØÛÛœÛÛK™\œ›ÜŠ‘\œ›ÜˆXÛÙ[™È]Y[ÎˆŠÐÊÈˆH‹OÑK›Y\ÜØYÙNˆˆŠKKKKOOOL	‰\Ë™[Z]
‹‘PÓÑQÐS
_K˜š[™
\Ë
NÝ\Ë˜ÛÛ^™XÛÙP]Y[Ñ]JËK
__KÙ]\Ý[™\”ÜÚ][ÛŽ™[˜Ý[ÛŠKJ^Ü™]\›ˆOOO]›ÚY	‰ŠO]\Ë™Ø[YKœØØ[KÚYÌŠKOOO]›ÚY	‰ŠO]\Ë™Ø[YKœØØ[KšZYÚÌŠK\Ë›\Ý[™\”ÜÚ][Û‹œÙ]
KJK\ßK[›ØÚÎ™[˜Ý[ÛŠ
^Ý˜\ˆO]\ËOYØÝ[Y[˜›ÙKY[˜Ý[ÛˆŠ
^ÚYŠK˜ÛÛ^	‰˜J^Ý˜\ˆOXKœ™[[Ý™Q]™[\Ý[™\‹˜š[™
JNÚK˜ÛÛ^œ™\Ý[YJ
K[Š[˜Ý[ÛŠ
^ÝJÝXÚÝ\‹ŠKJÝXÚ[™‹ŠKJ›[Ý\ÙYÝÛˆ‹ŠKJ›[Ý\Ù]\‹ŠKJšÙ^YÝÛˆ‹ŠKK[›ØÚÙYHLK[˜Ý[ÛŠ
^ÝJÝXÚÝ\‹ŠKJÝXÚ[™‹ŠKJ›[Ý\ÙYÝÛˆ‹ŠKJ›[Ý\Ù]\‹ŠKJšÙ^YÝÛˆ‹Š_J__NØI‰ŠK˜Y]™[\Ý[™\ŠÝXÚÝ\‹LJKK˜Y]™[\Ý[™\ŠÝXÚ[™‹LJKK˜Y]™[\Ý[™\Š›[Ý\ÙYÝÛˆ‹LJKK˜Y]™[\Ý[™\Š›[Ý\Ù]\‹LJKK˜Y]™[\Ý[™\ŠšÙ^YÝÛˆ‹LJJ_KÛ›\Ž™[˜Ý[ÛŠ
^Ý\Ë›ØÚÙY\Ë˜ÛÛ^œÝ\Ü[™

_KÛ‘›ØÝ\Î™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë˜ÛÛ^ÚI‰ˆ]\Ë›ØÚÙY	‰ŠKœÝ]OOOHœÝ\Ü[™YŸKœÝ]OOOHš[\œ\YŠI‰šKœ™\Ý[YJ
_K\]N™[˜Ý[ÛŠKJ^Ý˜\ˆ]\Ë˜ÛÛ^›\Ý[™\‹\Ê\Ë›\Ý[™\”ÜÚ][Û‹ž‹[
KO\Ê\Ë›\Ý[™\”ÜÚ][Û‹žH‹[
NÚYŠ	‰›œÜÚ][Û–OO]›ÚY
Y‰‰™ˆOO]\Ë—ÜÜ]X[	‰Š\Ë—ÜÜ]X[[œÜÚ][Û–˜[YOYŠKI‰HOO]\Ë—ÜÜ]X[I‰Š\Ë—ÜÜ]X[O[œÜÚ][Û–K˜[YO]JNÙ[ÙHYŠ
^Ù‰‰™ˆOO]\Ë—ÜÜ]X[	‰Š\Ë—ÜÜ]X[YŠKI‰HOO]\Ë—ÜÜ]X[I‰Š\Ë—ÜÜ]X[O]JNÝ˜\ˆ\Êžˆ‹
NÛœÙ]ÜÚ][ÛŠ\Ë—ÜÜ]X[\Ë—ÜÜ]X[_Š_XËœ›ÝÝ\K\]K˜Ø[
\ËKJK\Ë™Ø[YSÜÝ›ØÝ\ß\Ë›Û‘›ØÝ\Ê
_K\Ý›ÞN™[˜Ý[ÛŠ
^ÚYŠ\Ë™\Ý[˜][Û[[\Ë›X\Ý\•›Û[YS›ÙK™\ØÛÛ›™XÝ

K\Ë›X\Ý\•›Û[YS›ÙO[[\Ë›X\Ý\“]]S›ÙK™\ØÛÛ›™XÝ

K\Ë›X\Ý\“]]S›ÙO[[\Ë™Ø[YK˜ÛÛ™šYË˜]Y[Ë˜ÛÛ^
]\Ë˜ÛÛ^œÝ\Ü[™

NÙ[Ù^Ý˜\ˆO]\ÎÝ\Ë˜ÛÛ^˜ÛÜÙJ
K[Š[˜Ý[ÛŠ
^ÚK˜ÛÛ^[[J_]\Ë™Ø[YK™]™[Ë›Ù™Š‹•’TÒP“K\Ë›Û‘Ø[YUš\ÚX›K\ÊKËœ›ÝÝ\K™\Ý›ÞK˜Ø[
\Ê_KÙ]]]N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›]]OZK\ßK]]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X\Ý\“]]S›ÙK™ØZ[‹˜[YOOOLKÙ]™[˜Ý[ÛŠJ^Ý\Ë›X\Ý\“]]S›ÙK™ØZ[‹œÙ]˜[YP][YJOÌŒK
K\Ë™[Z]
‹‘ÓÐSÓUUK\ËJ__KÙ]›Û[YN™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›Û[YOZK\ßK›Û[YNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›X\Ý\•›Û[YS›ÙK™ØZ[‹˜[Y_KÙ]™[˜Ý[ÛŠJ^Ý\Ë›X\Ý\•›Û[YS›ÙK™ØZ[‹œÙ]˜[YP][YJK
K\Ë™[Z]
‹‘ÓÐSÕ“ÓSQK\ËJ___JNÜ™^ÜÏ[ßJKÌÌMŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍÌLJKÏ]
ÍNJK]
ŽMÍÊK]
NLNŠK[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠÊ^Ý\Ëœ\™[\Ë\Ë›\ÝV×K\ËœÜÚ][ÛL\Ë˜YØ[˜XÚÏZ\Ëœ™[[Ý™PØ[˜XÚÏZ\Ë—ÜÛÜÙ^OHˆŸKY™[˜Ý[ÛŠKÊ^Ü™]\›ˆÏÙY
\Ë›\ÝJN™Y
\Ë›\ÝK\Ë˜YØ[˜XÚË\Ê_KY]™[˜Ý[ÛŠKËÊ^Ü™]\›ˆÏÙY]
\Ë›\ÝKÊN™Y]
\Ë›\ÝKË\Ë˜YØ[˜XÚË\Ê_KÙ]]™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›\ÝÙW_KÙ][™^™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›\Ýš[™^ÙŠJ_KÛÜ™[˜Ý[ÛŠKÊ^Ü™]\›ˆOÊÏOO]›ÚY	‰ŠÏY[˜Ý[ÛŠËJ^Ü™]\›ˆÖÙWKZVÙW_JKŠ\Ë›\ÝÊK\ÊN\ßKÙ]žS˜[YN™[˜Ý[ÛŠJ^Ü™]\›ˆ‘Ù]š\œÝ
\Ë›\Ý›˜[YH‹J_KÙ]˜[™ÛN™[˜Ý[ÛŠKÊ^Ü™]\›ˆ‘Ù]˜[™ÛJ\Ë›\ÝKÊ_KÙ]š\œÝ™[˜Ý[ÛŠKËËJ^Ü™]\›ˆ‘Ù]š\œÝ
\Ë›\ÝKËËJ_KÙ][™[˜Ý[ÛŠKËËJ^Ü™]\›ˆ‘Ù][
\Ë›\ÝKËËJ_KÛÝ[™[˜Ý[ÛŠKÊ^Ü™]\›ˆÛÝ[[X]Ú[™Ê\Ë›\ÝKÊ_KÝØ\™[˜Ý[ÛŠKÊ^Ù”ÝØ\
\Ë›\ÝKÊ_K[Ý™UÎ™[˜Ý[ÛŠKÊ^Ü™]\›ˆ“[Ý™UÊ\Ë›\ÝKÊ_K[Ý™PX›Ý™N™[˜Ý[ÛŠKÊ^Ü™]\›ˆ“[Ý™PX›Ý™J\Ë›\ÝKÊ_K[Ý™P™[ÝÎ™[˜Ý[ÛŠKÊ^Ü™]\›ˆ“[Ý™P™[ÝÊ\Ë›\ÝKÊ_K™[[Ý™N™[˜Ý[ÛŠKÊ^Ü™]\›ˆÏÙ”™[[Ý™J\Ë›\ÝJN™”™[[Ý™J\Ë›\ÝK\Ëœ™[[Ý™PØ[˜XÚË\Ê_K™[[Ý™P]™[˜Ý[ÛŠKÊ^Ü™]\›ˆÏÙ”™[[Ý™P]
\Ë›\ÝJN™”™[[Ý™P]
\Ë›\ÝK\Ëœ™[[Ý™PØ[˜XÚË\Ê_K™[[Ý™P™]ÙY[Ž™[˜Ý[ÛŠKËÊ^Ü™]\›ˆÏÙ”™[[Ý™P™]ÙY[Š\Ë›\ÝKÊN™”™[[Ý™P™]ÙY[Š\Ë›\ÝKË\Ëœ™[[Ý™PØ[˜XÚË\Ê_K™[[Ý™P[™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆÏ]\Ë›\Ý›[™ÝÜËKNÊ]\Ëœ™[[Ý™J\Ë›\ÝÜ×KJNÜ™]\›ˆ\ßKœš[™ÕÕÜ™[˜Ý[ÛŠJ^Ü™]\›ˆœš[™ÕÕÜ
\Ë›\ÝJ_KÙ[™Ð˜XÚÎ™[˜Ý[ÛŠJ^Ü™]\›ˆ”Ù[™Ð˜XÚÊ\Ë›\ÝJ_K[Ý™U\™[˜Ý[ÛŠJ^Ü™]\›ˆ“[Ý™U\
\Ë›\ÝJK_K[Ý™QÝÛŽ™[˜Ý[ÛŠJ^Ü™]\›ˆ“[Ý™QÝÛŠ\Ë›\ÝJK_K™]™\œÙN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›\Ýœ™]™\œÙJ
K\ßKÚY™›N™[˜Ý[ÛŠ
^Ü™]\›ˆ”ÚY™›J\Ë›\Ý
K\ßK™\XÙN™[˜Ý[ÛŠKÊ^Ü™]\›ˆ”™\XÙJ\Ë›\ÝKÊ_K^\ÝÎ™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë›\Ýš[™^ÙŠJO‹L_KÙ][™[˜Ý[ÛŠKËËJ^Ü™]\›ˆ”Ù][
\Ë›\ÝKËËJK\ßKXXÚ™[˜Ý[ÛŠKÊ^Ù›ÜŠ˜\ˆÏVÛ[KOLŽÚO\™Ý[Y[Ë›[™ÝÚJÊÊ[Ëœ\Ú
\™Ý[Y[ÖÚWJNÙ›ÜŠOLÚO\Ë›\Ý›[™ÝÚJÊÊ[ÖÌO]\Ë›\ÝÚWKK˜\JËÊ_KÚ]ÝÛŽ™[˜Ý[ÛŠ
^Ý\Ëœ™[[Ý™P[

K\Ë›\ÝV×_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ëœ™[[Ý™P[

K\Ëœ\™[[[\Ë˜YØ[˜XÚÏ[[\Ëœ™[[Ý™PØ[˜XÚÏ[[K[™ÝžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›\Ý›[™Ý_Kš\œÝžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÜÚ][ÛL\Ë›\Ý›[™ÝŒÝ\Ë›\ÝÌN›[_K\ÝžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›\Ý›[™ÝŒÊ\ËœÜÚ][Û]\Ë›\Ý›[™ÝLK\Ë›\ÝÝ\ËœÜÚ][Û—JN›[_K™^žÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÜÚ][Û\Ë›\Ý›[™ÝÊ\ËœÜÚ][ÛŠÊË\Ë›\ÝÝ\ËœÜÚ][Û—JN›[_K™]š[Ý\ÎžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÜÚ][ÛŒÊ\ËœÜÚ][Û‹KK\Ë›\ÝÝ\ËœÜÚ][Û—JN›[__JNÜ™^ÜÏ[ŸJKLÌÌŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^Ý\Ë™[šY\Ï^ßK\ËœÚ^™OL\ËœÙ][
Š_KÙ][™[˜Ý[ÛŠ
^ÚYŠ\œ˜^Kš\Ð\œ˜^J
JY›ÜŠ˜\ˆLÜ›[™ÝÜŠÊÊ]\ËœÙ]
Ü—VÌKÜ—VÌWJNÜ™]\›ˆ\ßKÙ]™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ëš\Ê
_\ËœÚ^™JÊË\Ë™[šY\ÖÚO\‹\ßKÙ]™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ê
J\™]\›ˆ\Ë™[šY\ÖÚ_KÙ]\œ˜^N™[˜Ý[ÛŠ
^Ý˜\ˆV×K]\Ë™[šY\ÎÙ›ÜŠ˜\ˆˆ[ˆŠZœ\Ú
–Û—JNÜ™]\›ˆK\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ëš\ÓÝÛ”›Ü\J
_K[]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ê
I‰Š[]H\Ë™[šY\ÖÚK\ËœÚ^™KKJK\ßKÛX\Ž™[˜Ý[ÛŠ
^Ü™]\›ˆØš™XÝšÙ^\Ê\Ë™[šY\ÊK™›Ü‘XXÚ
[˜Ý[ÛŠ
^Ù[]H\Ë™[šY\ÖÚ_K\ÊK\ËœÚ^™OL\ßKÙ^\Î™[˜Ý[ÛŠ
^Ü™]\›ˆØš™XÝšÙ^\Ê\Ë™[šY\Ê_K˜[Y\Î™[˜Ý[ÛŠ
^Ý˜\ˆV×K]\Ë™[šY\ÎÙ›ÜŠ˜\ˆˆ[ˆŠZœ\Ú
–Û—JNÜ™]\›ˆK[\™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™[šY\ÎØÛÛœÛÛK™Ü›Ý\
“X\ŠNÙ›ÜŠ˜\ˆˆ[ˆ
XÛÛœÛÛK›ÙÊ‹Ü—JNØÛÛœÛÛK™Ü›Ý\[™

_KXXÚ™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™[šY\ÎÙ›ÜŠ˜\ˆˆ[ˆŠZYŠ
‹–Û—JOOOHLJXœ™XZÎÜ™]\›ˆ\ßKÛÛZ[œÎ™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™[šY\ÎÙ›ÜŠ˜\ˆˆ[ˆŠZYŠ–Û—OOOZ
\™]\›ˆLÜ™]\›ˆL_KY\™ÙN™[˜Ý[ÛŠŠ^ÜOO]›ÚY	‰ŠHLJNÝ˜\ˆ]\Ë™[šY\ËOZ™[šY\ÎÙ›ÜŠ˜\ˆÈ[ˆJ[‹š\ÓÝÛ”›Ü\JÊI‰œÛ–Ü×OYVÜ×N\ËœÙ]
ËVÜ×JNÜ™]\›ˆ\ß_JNÜ™^ÜÏXßJKMÍÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÎLŠK]
ŒÍ
K[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠ
^ØË˜Ø[
\ÊK\Ë—Ü[™[™ÏV×K\Ë—ØXÝ]™OV×K\Ë—Ù\Ý›ÞOV×K\Ë—ÝÔ›ØÙ\ÜÏL\Ë˜ÚXÚÔ]Y]YOHL_K\ÐXÝ]™N™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë—ØXÝ]™Kš[™^ÙŠŠO‹L_K\Ô[™[™Î™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë—ÝÔ›ØÙ\ÜÏŒ	‰\Ë—Ü[™[™Ëš[™^ÙŠŠO‹L_K\Ñ\Ý›ÞZ[™Î™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë—Ù\Ý›ÞKš[™^ÙŠŠO‹L_KY™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë˜ÚXÚÔ]Y]YI‰\Ëš\ÐXÝ]™JŠI‰ˆ]\Ëš\Ñ\Ý›ÞZ[™ÊŠ_\Ëš\Ô[™[™ÊŠ_
\Ë—Ü[™[™Ëœ\Ú
ŠK\Ë—ÝÔ›ØÙ\ÜÊÊÊKŸK™[[Ý™N™[˜Ý[ÛŠŠ^ÚYŠ\Ëš\Ô[™[™ÊŠJ^Ý˜\ˆO]\Ë—Ü[™[™ËÏYKš[™^ÙŠŠNÜÈOOKLI‰™KœÜXÙJËJ_Y[ÙH\Ëš\ÐXÝ]™JŠI‰Š\Ë—Ù\Ý›ÞKœ\Ú
ŠK\Ë—ÝÔ›ØÙ\ÜÊÊÊNÜ™]\›ˆŸK™[[Ý™P[™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ]\Ë—ØXÝ]™KO]\Ë—Ù\Ý›ÞKÏ[‹›[™ÝÜËKNÊYKœ\Ú
–Ü×JK\Ë—ÝÔ›ØÙ\ÜÊÊÎÜ™]\›ˆ\ßK\]N™[˜Ý[ÛŠ
^ÚYŠ\Ë—ÝÔ›ØÙ\ÜÏOOL
\™]\›ˆ\Ë—ØXÝ]™NÝ˜\ˆ]\Ë—Ù\Ý›ÞKO]\Ë—ØXÝ]™KËÎÙ›ÜŠÏLÜÏ‹›[™ÝÜÊÊÊ^ÛÏ[–Ü×NÝ˜\ˆOYKš[™^ÙŠÊNÚHOOKLI‰ŠKœÜXÙJKJK\Ë™[Z]
”“ÐÑTÔ×ÔUQUQWÔ‘SSÕ‘KÊJ_Y›ÜŠ‹›[™ÝL]\Ë—Ü[™[™ËÏLÜÏ‹›[™ÝÜÊÊÊ[Ï[–Ü×K
]\Ë˜ÚXÚÔ]Y]Y_\Ë˜ÚXÚÔ]Y]YI‰™Kš[™^ÙŠÊOOOKLJI‰ŠKœ\Ú
ÊK\Ë™[Z]
”“ÐÑTÔ×ÔUQUQWÐQÊJNÜ™]\›ˆ‹›[™ÝL\Ë—ÝÔ›ØÙ\ÜÏL_KÙ]XÝ]™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—ØXÝ]™_K[™ÝžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—ØXÝ]™K›[™Ý_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë—ÝÔ›ØÙ\ÜÏL\Ë—Ü[™[™ÏV×K\Ë—ØXÝ]™OV×K\Ë—Ù\Ý›ÞOV×__JNÜ™^ÜÏ\ŸJKNMMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ›Y[Z\ˆYØY›ÛšÚ[‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎŠNÙ[˜Ý[ÛˆÊÊ^ÚYŠJ\È[œÝ[˜Ù[ÙˆÊJ\™]\›ˆ™]ÈÊÊNÝ\Ë—ÛX^[šY\ÏSX]›X^
ßJK\Ë—ÛZ[‘[šY\ÏSX]›X^
‹X]˜ÙZ[
\Ë—ÛX^[šY\Ê‹
JK\Ë˜ÛX\Š
_XËœ›ÝÝ\O^Ø[™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ø[
\Ë™]K×J_KÙX\˜Ú™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™]KV×KÏ]\ËÐ›ÞÚYŠ]ŠËJJ\™]\›ˆÙ›ÜŠ˜\ˆOV×KKKŽÞNÊ^Ù›ÜŠOL^K˜Ú[™[‹›[™ÝÐOÐJÊÊSO^K˜Ú[™[–ÐWK^K›XYÐÊJN“KŠËŠI‰ŠK›XYÕœ\Ú
JNJËŠOÝ\Ë—Ø[
K
N‘Kœ\Ú
JJNÞOQKœÜ

_\™]\›ˆKÛÛY\Î™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™]K]\ËÐ›ÞÚYŠ]ŠËJJ\™]\›ˆLNÙ›ÜŠ˜\ˆÏV×KKKNÞNÊ^Ù›ÜŠOLO^K˜Ú[™[‹›[™ÝÑONÑJÊÊZYŠ^K˜Ú[™[–ÑWKO^K›XYÕ

N”ŠËJJ^ÚYŠK›XYŸJËJJ\™]\›ˆLÐËœ\Ú

_^OPËœÜ

_\™]\›ˆL_KØY™[˜Ý[ÛŠÊ^ÚYŠJÉ‰™Ë›[™Ý
J\™]\›ˆ\ÎÚYŠË›[™Ý\Ë—ÛZ[‘[šY\Ê^Ù›ÜŠ˜\ˆOLYË›[™ÝÞOÞJÊÊ]\Ëš[œÙ\
ÖÞWJNÜ™]\›ˆ\ß]˜\ˆÏ]\Ë—ØZ[
ËœÛXÙJ
KË›[™ÝLK
NÚYŠ]\Ë™]K˜Ú[™[‹›[™Ý
]\Ë™]OPÎÙ[ÙHYŠ\Ë™]KšZYÚOOPËšZYÚ
]\Ë—ÜÜ]›ÛÝ
\Ë™]KÊNÙ[Ù^ÚYŠ\Ë™]KšZYÚËšZYÚ
^Ý˜\ˆO]\Ë™]NÝ\Ë™]OPËÏQ_]\Ë—Ú[œÙ\
Ë\Ë™]KšZYÚPËšZYÚLKL
_\™]\›ˆ\ßK[œÙ\™[˜Ý[ÛŠÊ^Ü™]\›ˆÉ‰\Ë—Ú[œÙ\
Ë\Ë™]KšZYÚLJK\ßKÛX\Ž™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]O[J×JK\ßK™[[Ý™N™[˜Ý[ÛŠËJ^ÚYŠYÊ\™]\›ˆ\ÎÙ›ÜŠ˜\ˆ]\Ë™]KÏ]\ËÐ›Þ
ÊKOV×KOV×KK‹ŽÕK›[™ÝÊ^ÚYŠ
QKœÜ

KOQVÑK›[™ÝLWKPKœÜ

KHL
K›XY‰‰ŠZ
Ë˜Ú[™[‹JKˆOOKLJJ\™]\›ˆ˜Ú[™[‹œÜXÙJ‹JKKœ\Ú

K\Ë—ØÛÛ™[œÙJJK\ÎÈQ‰‰ˆU›XY‰‰JÊOÊKœ\Ú

KKœ\Ú

KLOUU˜Ú[™[–ÌJN“OÊ
ÊËSK˜Ú[™[–ÔKHLJN•[[\™]\›ˆ\ßKÐ›Þ™[˜Ý[ÛŠÊ^Ü™]\›ˆßKÛÛ\\™SZ[–œËÛÛ\\™SZ[–N›ËÒ”ÓÓŽ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]_Kœ›ÛR”ÓÓŽ™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ë™]OYË\ßKØ[™[˜Ý[ÛŠËJ^Ù›ÜŠ˜\ˆV×NÙÎÊYË›XYÞKœ\Ú˜\JKË˜Ú[™[ŠN•œ\Ú˜\JË˜Ú[™[ŠKÏUœÜ

NÜ™]\›ˆ_KØZ[™[˜Ý[ÛŠËKÊ^Ý˜\ˆOU^JÌKO]\Ë—ÛX^[šY\ËÚYŠOPJ\™]\›ˆ[JËœÛXÙJK
ÌJJKŠ\ËÐ›Þ
KÐß
ÏSX]˜ÙZ[
X]›ÙÊJKÓX]›ÙÊJJKOSX]˜ÙZ[
KÓX]œÝÊKËLJJJK[J×JK›XYHLKšZYÚPÎÝ˜\ˆOSX]˜ÙZ[
KÐJKSJ“X]˜ÙZ[
X]œÜ\
JJK‹ËKNÙ›ÜŠ
ËK‹\Ë˜ÛÛ\\™SZ[–
K^NÑUÑŠÏTŠY›ÜŠOSX]›Z[ŠŠÔ‹LK
K
Ë‹KK\Ë˜ÛÛ\\™SZ[–JKÏQŽÝÏRNÝÊÏSJUOSX]›Z[ŠÊÓKLKJK˜Ú[™[‹œ\Ú
\Ë—ØZ[
ËËKËLJJNÜ™]\›ˆŠ\ËÐ›Þ
KKØÚÛÜÙTÝX™YN™[˜Ý[ÛŠËKÊ^Ù›ÜŠ˜\ˆKKK‹‹ËNÐËœ\Ú
JKJK›XYŸË›[™ÝLOOOU
NÊ^Ù›ÜŠÏROLKÌOLO^K˜Ú[™[‹›[™ÝÑONÑJÊÊT^K˜Ú[™[–ÑWKZJ
K[
Ë
KT‹OÊOQ‹ÏTÏÔŽËOT
N‘OORI‰”É‰ŠÏT‹OT
NÞOS_K˜Ú[™[–Ì_\™]\›ˆ_KÚ[œÙ\™[˜Ý[ÛŠËK
^Ý˜\ˆÏ]\ËÐ›ÞOUÙÎÊÊKOV×K]\Ë—ØÚÛÜÙTÝX™YJK\Ë™]KKJNÙ›ÜŠ˜Ú[™[‹œ\Ú
ÊKJJNÞOL	‰VÞWK˜Ú[™[‹›[™Ý\Ë—ÛX^[šY\ÎÊ]\Ë—ÜÜ]
KJKKKNÝ\Ë—ØY\Ý\™[›Þ\ÊKKJ_KÜÜ]™[˜Ý[ÛŠËJ^Ý˜\ˆYÖÞWKÏU˜Ú[™[‹›[™ÝO]\Ë—ÛZ[‘[šY\ÎÝ\Ë—ØÚÛÜÙTÜ]^\ÊKÊNÝ˜\ˆO]\Ë—ØÚÛÜÙTÜ][™^
KÊK[J˜Ú[™[‹œÜXÙJK˜Ú[™[‹›[™ÝPJJNÔšZYÚUšZYÚ›XYU›XY‹Š\ËÐ›Þ
KŠ\ËÐ›Þ
KOÙÖÞKLWK˜Ú[™[‹œ\Ú

N\Ë—ÜÜ]›ÛÝ

_KÜÜ]›ÛÝ™[˜Ý[ÛŠËJ^Ý\Ë™]O[JÙËWJK\Ë™]KšZYÚYËšZYÚ
ÌK\Ë™]K›XYHLKŠ\Ë™]K\ËÐ›Þ
_KØÚÛÜÙTÜ][™^™[˜Ý[ÛŠËK
^Ý˜\ˆËKKK‹‹ÎÙ›ÜŠQLKÌÏ^NÐÏU^NÐÊÊÊQO[ŠËË\ËÐ›Þ
KO[ŠËË\ËÐ›Þ
KYŠKJKOZJJJÚJJKÊTÏPËSOÓN‘ŠN”OOT‰‰“O‰‰ŠSKÏPÊNÜ™]\›ˆßKØÚÛÜÙTÜ]^\Î™[˜Ý[ÛŠËK
^Ý˜\ˆÏYË›XYÝ\Ë˜ÛÛ\\™SZ[–œËOYË›XYÝ\Ë˜ÛÛ\\™SZ[–N›ËO]\Ë—Ø[\ÝX\™Ú[ŠËKÊK]\Ë—Ø[\ÝX\™Ú[ŠËKJNÐO	‰™Ë˜Ú[™[‹œÛÜ
Ê_KØ[\ÝX\™Ú[Ž™[˜Ý[ÛŠËKÊ^ÙË˜Ú[™[‹œÛÜ
ÊNÝ˜\ˆO]\ËÐ›ÞO[ŠËKJK[ŠË^KJKOXJJJØJ
K‹ŽÙ›ÜŠ^NÔ^NÔŠÊÊQYË˜Ú[™[–Ô—KJKË›XYÑJŠN‘ŠKJÏXJJNÙ›ÜŠU^KLNÔ^NÔ‹KJQYË˜Ú[™[–Ô—KJË›XYÑJŠN‘ŠKJÏXJ
NÜ™]\›ˆ_KØY\Ý\™[›Þ\Î™[˜Ý[ÛŠËK
^Ù›ÜŠ˜\ˆÏUÐÏLÐËKJYJVÐ×KÊ_KØÛÛ™[œÙN™[˜Ý[ÛŠÊ^Ù›ÜŠ˜\ˆOYË›[™ÝLKÞOLÞKKJYÖÞWK˜Ú[™[‹›[™ÝOOLÞOŒÊYÖÞKLWK˜Ú[™[‹œÜXÙJš[™^ÙŠÖÞWJKJJN\Ë˜ÛX\Š
NœŠÖÞWK\ËÐ›Þ
_KÛÛ\\™SZ[–™[˜Ý[ÛŠËJ^Ü™]\›ˆË›Y^K›YKÛÛ\\™SZ[–N™[˜Ý[ÛŠËJ^Ü™]\›ˆËÜ^KÜKÐ›Þ™[˜Ý[ÛŠÊ^Ü™]\›žÛZ[–™Ë›YZ[–N™ËÜX^™ËœšYÚX^N™Ë˜›ÝÛ___NÙ[˜Ý[Ûˆ
ËK
^ÚYŠU
\™]\›ˆKš[™^ÙŠÊNÙ›ÜŠ˜\ˆÏLÐÏK›[™ÝÐÊÊÊZYŠ
ËVÐ×JJ\™]\›ˆÎÜ™]\›‹L_Y[˜Ý[ÛˆŠËJ^ÛŠËË˜Ú[™[‹›[™ÝKÊ_Y[˜Ý[ÛˆŠËKËJ^Ñ_
O[J[
JKK›Z[–LKÌK›Z[–OLKÌK›X^KLKÌK›X^OKLKÌÙ›ÜŠ˜\ˆO^KÐOÐJÊÊTYË˜Ú[™[–ÐWKJKË›XYÐÊ
N”
NÜ™]\›ˆ_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆË›Z[–SX]›Z[ŠË›Z[–K›Z[–
KË›Z[–OSX]›Z[ŠË›Z[–KK›Z[–JKË›X^SX]›X^
Ë›X^K›X^
KË›X^OSX]›X^
Ë›X^KK›X^JKßY[˜Ý[ÛˆÊËJ^Ü™]\›ˆË›Z[–^K›Z[–Y[˜Ý[ÛˆÊËJ^Ü™]\›ˆË›Z[–K^K›Z[–_Y[˜Ý[ÛˆJÊ^Ü™]\›ŠË›X^YË›Z[–
JŠË›X^KYË›Z[–J_Y[˜Ý[ÛˆJÊ^Ü™]\›ˆË›X^YË›Z[–
ÊË›X^KYË›Z[–J_Y[˜Ý[Ûˆ
ËJ^Ü™]\›ŠX]›X^
K›X^Ë›X^
KSX]›Z[ŠK›Z[–Ë›Z[–
JJŠX]›X^
K›X^KË›X^JKSX]›Z[ŠK›Z[–KË›Z[–JJ_Y[˜Ý[ÛˆŠËJ^Ý˜\ˆSX]›X^
Ë›Z[–K›Z[–
KÏSX]›X^
Ë›Z[–KK›Z[–JKOSX]›Z[ŠË›X^K›X^
KOSX]›Z[ŠË›X^KK›X^JNÜ™]\›ˆX]›X^
KU
J“X]›X^
KPÊ_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆË›Z[–^K›Z[–	‰™Ë›Z[–O^K›Z[–I‰žK›X^YË›X^	‰žK›X^OYË›X^_Y[˜Ý[ÛˆŠËJ^Ü™]\›ˆK›Z[–YË›X^	‰žK›Z[–OYË›X^I‰žK›X^YË›Z[–	‰žK›X^OYË›Z[–_Y[˜Ý[ÛˆJÊ^Ü™]\›žØÚ[™[Ž™ËZYÚŒKXYŽˆLZ[–ŒKÌZ[–NŒKÌX^‹LKÌX^N‹LKÌ_Y[˜Ý[Ûˆ
ËKËJ^Ù›ÜŠ˜\ˆOVÞKKÐK›[™ÝÊUPKœÜ

KOPKœÜ

KJ^OPÊI‰Š^JÓX]˜ÙZ[

^JKÐËÌŠJË
ËKJKKœ\Ú
K
J_\™^ÜÏXßJKÍLÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^ÚYŠ\Ë™[šY\ÏV×K\œ˜^Kš\Ð\œ˜^JŠJY›ÜŠ˜\ˆLÛ‹›[™ÝÛŠÊÊ]\ËœÙ]
–Û—J_KÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ëš[™^ÙŠ
OOOKLI‰\Ë™[šY\Ëœ\Ú

K\ßKÙ]™[˜Ý[ÛŠŠ^Ù›ÜŠ˜\ˆLÛ\Ë™[šY\Ë›[™ÝÛŠÊÊ^Ý˜\ˆO]\Ë™[šY\ÖÛ—NÚYŠVÚOOO\Š\™]\›ˆ__KÙ]\œ˜^N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\ËœÛXÙJ
_K[]N™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë™[šY\Ëš[™^ÙŠ
NÜ™]\›ˆ‹LI‰\Ë™[šY\ËœÜXÙJ‹JK\ßK[\™[˜Ý[ÛŠ
^ØÛÛœÛÛK™Ü›Ý\
”Ù]ŠNÙ›ÜŠ˜\ˆLÚ\Ë™[šY\Ë›[™ÝÚ
ÊÊ^Ý˜\ˆ]\Ë™[šY\ÖÚNØÛÛœÛÛK›ÙÊŠ_XÛÛœÛÛK™Ü›Ý\[™

_KXXÚ™[˜Ý[ÛŠŠ^Ý˜\ˆ‹O]\Ë™[šY\ËœÛXÙJ
KÏYK›[™ÝÚYŠŠY›ÜŠLÛÉ‰š˜Ø[
‹VÛ—KŠHOOHLNÛŠÊÊNÙ[ÙH›ÜŠLÛÉ‰š
VÛ—KŠHOOHLNÛŠÊÊNÜ™]\›ˆ\ßK]\˜]N™[˜Ý[ÛŠŠ^Ý˜\ˆ‹O]\Ë™[šY\Ë›[™ÝÚYŠŠY›ÜŠLÛI‰š˜Ø[
‹\Ë™[šY\ÖÛ—KŠHOOHLNÛŠÊÊNÙ[ÙH›ÜŠLÛI‰š
\Ë™[šY\ÖÛ—KŠHOOHLNÛŠÊÊNÜ™]\›ˆ\ßK]\˜]SØØ[™[˜Ý[ÛŠ
^Ý˜\ˆ‹V×NÙ›ÜŠLNÜ\™Ý[Y[Ë›[™ÝÜŠÊÊ[‹œ\Ú
\™Ý[Y[ÖÜ—JNÝ˜\ˆO]\Ë™[šY\Ë›[™ÝÙ›ÜŠLÜNÜŠÊÊ^Ý˜\ˆÏ]\Ë™[šY\ÖÜ—NÜÖÚK˜\JËŠ_\™]\›ˆ\ßKÛX\Ž™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ë›[™ÝL\ßKÛÛZ[œÎ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ëš[™^ÙŠ
O‹L_K[š[ÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆ[™]ÈÎÜ™]\›ˆ™[šY\Ë™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ü‹œÙ]
Š_JK\Ë™[šY\Ë™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ü‹œÙ]
Š_JKŸK[\œÙXÝ™[˜Ý[ÛŠ
^Ý˜\ˆ[™]ÈÎÜ™]\›ˆ\Ë™[šY\Ë™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ú˜ÛÛZ[œÊŠI‰œ‹œÙ]
Š_JKŸKY™™\™[˜ÙN™[˜Ý[ÛŠ
^Ý˜\ˆ[™]ÈÎÜ™]\›ˆ\Ë™[šY\Ë™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ú˜ÛÛZ[œÊŠ_‹œÙ]
Š_JKŸKÚ^™NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ë›[™ÝKÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[šY\Ë›[™ÝÝ\Ë™[šY\Ë›[™ÝZ\Ë™[šY\Ë›[™Ý__JNÜ™^ÜÏXßJKMMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌNJKÏ]
ÍNJK]
MNÊK]
ŒNJK[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠËËKJ^ÜÏOO]›ÚY	‰ŠÏL
KÏOO]›ÚY	‰ŠÏ\ÊKOOO]›ÚY	‰ŠOL
KOOO]›ÚY	‰ŠO[[
K\Ë—ÝÚY\Ë\Ë—ÚZYÚ[Ë\Ë—Ü\™[XK\Ë˜\ÜXÝ[ÙOZK\Ë˜\ÜXÝ˜][Ï[ÏOOLÌNœËÛË\Ë›Z[•ÚYL\Ë›Z[’ZYÚL\Ë›X^ÚYS[X™\‹“PVÕSQK\Ë›X^ZYÚS[X™\‹“PVÕSQK\ËœÛ˜\Ï[™]ÈŸKÙ]\ÜXÝ[ÙN™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
K\Ë˜\ÜXÝ[ÙOYK\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_KÙ]Û˜\™[˜Ý[ÛŠKÊ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏYJK\ËœÛ˜\ËœÙ]
KÊK\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_KÙ]\™[™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë—Ü\™[YK\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_KÙ]Z[Ž™[˜Ý[ÛŠKÊ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏYJK\Ë›Z[•ÚYY
K\Ë›X^ÚY
K\Ë›Z[’ZYÚY
Ë\Ë›X^ZYÚ
K\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_KÙ]X^™[˜Ý[ÛŠKÊ^Ü™]\›ˆOOO]›ÚY	‰ŠOS[X™\‹“PVÕSQJKÏOO]›ÚY	‰ŠÏYJK\Ë›X^ÚYY
K\Ë›Z[•ÚY[X™\‹“PVÕSQJK\Ë›X^ZYÚY
Ë\Ë›Z[’ZYÚ[X™\‹“PVÕSQJK\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_KÙ]Ú^™N™[˜Ý[ÛŠKÊ^ÜÝÚ]Ú
OOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏYJK\Ë˜\ÜXÝ[ÙJ^ØØ\ÙH‹““Ó‘N\Ë—ÝÚY]\Ë™Ù]™]ÕÚY

K\ËœÛ˜\Ëž
JK\Ë—ÚZYÚ]\Ë™Ù]™]ÒZYÚ

Ë\ËœÛ˜\ËžJJK\Ë˜\ÜXÝ˜][Ï]\Ë—ÚZYÚOOLÌN\Ë—ÝÚYÝ\Ë—ÚZYÚØœ™XZÎØØ\ÙH‹•ÒQÐÓÓ•“Ó×ÒRQÒ\Ë—ÝÚY]\Ë™Ù]™]ÕÚY

K\ËœÛ˜\Ëž
JK\Ë—ÚZYÚ]\Ë™Ù]™]ÒZYÚ
\Ë—ÝÚY
ŠKÝ\Ë˜\ÜXÝ˜][ÊKLJNØœ™XZÎØØ\ÙH‹’RQÒÐÓÓ•“Ó×ÕÒQ\Ë—ÚZYÚ]\Ë™Ù]™]ÒZYÚ

Ë\ËœÛ˜\ËžJJK\Ë—ÝÚY]\Ë™Ù]™]ÕÚY
\Ë—ÚZYÚ
\Ë˜\ÜXÝ˜][ËLJNØœ™XZÎØØ\ÙH‹‘’U\Ë˜ÛÛœÝ˜Z[ŠKËL
NØœ™XZÎØØ\ÙH‹‘S•‘SÔ\Ë˜ÛÛœÝ˜Z[ŠKËLJNØœ™XZß\™]\›ˆ\ßKÙ]\ÜXÝ˜][Î™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë˜\ÜXÝ˜][ÏYK\ËœÙ]Ú^™J\Ë—ÝÚY\Ë—ÚZYÚ
_K™\Ú^™N™[˜Ý[ÛŠKÊ^Ü™]\›ˆ\Ë—ÝÚY]\Ë™Ù]™]ÕÚY

K\ËœÛ˜\Ëž
JK\Ë—ÚZYÚ]\Ë™Ù]™]ÒZYÚ

Ë\ËœÛ˜\ËžJJK\Ë˜\ÜXÝ˜][Ï]\Ë—ÚZYÚOOLÌN\Ë—ÝÚYÝ\Ë—ÚZYÚ\ßKÙ]™]ÕÚY™[˜Ý[ÛŠKÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KOY
K\Ë›Z[•ÚY\Ë›X^ÚY
KÉ‰\Ë—Ü\™[	‰™O\Ë—Ü\™[ÚY	‰ŠOSX]›X^
\Ë›Z[•ÚY\Ë—Ü\™[ÚY
JK_KÙ]™]ÒZYÚ™[˜Ý[ÛŠKÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KOY
K\Ë›Z[’ZYÚ\Ë›X^ZYÚ
KÉ‰\Ë—Ü\™[	‰™O\Ë—Ü\™[šZYÚ	‰ŠOSX]›X^
\Ë›Z[’ZYÚ\Ë—Ü\™[šZYÚ
JK_KÛÛœÝ˜Z[Ž™[˜Ý[ÛŠKËÊ^ÙOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏYJKÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]™]ÕÚY
JKÏ]\Ë™Ù]™]ÒZYÚ
ÊNÝ˜\ˆO]\ËœÛ˜\ËO\ÏOOLÌN™KÜÎÜ™]\›ˆÉ‰\Ë˜\ÜXÝ˜][Ï˜_[É‰\Ë˜\ÜXÝ˜][ÏOÊOZ
KKž
KÏYKÝ\Ë˜\ÜXÝ˜][ËKžOŒ	‰ŠÏZ
ËKžJKO\Ê\Ë˜\ÜXÝ˜][ÊJNŠÉ‰\Ë˜\ÜXÝ˜][Ï_[É‰\Ë˜\ÜXÝ˜][Ï˜JI‰ŠÏZ
ËKžJKO\Ê\Ë˜\ÜXÝ˜][ËKžŒ	‰ŠOZ
KKž
KÏYJŠKÝ\Ë˜\ÜXÝ˜][ÊJJK\Ë—ÝÚYYK\Ë—ÚZYÚ\Ë\ßKš]Î™[˜Ý[ÛŠKÊ^Ü™]\›ˆ\Ë˜ÛÛœÝ˜Z[ŠKËL
_K[™[Ü™[˜Ý[ÛŠKÊ^Ü™]\›ˆ\Ë˜ÛÛœÝ˜Z[ŠKËLJ_KÙ]ÚY™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœÙ]Ú^™JK\Ë—ÚZYÚ
_KÙ]ZYÚ™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœÙ]Ú^™J\Ë—ÝÚYJ_KÔÝš[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ–ÞÈÚ^™H
ÚYHŠÝ\Ë—ÝÚY
ÈˆZYÚHŠÝ\Ë—ÚZYÚ
Èˆ\ÜXÝ˜][ÏHŠÝ\Ë˜\ÜXÝ˜][ÊÈˆ\ÜXÝ[ÙOHŠÝ\Ë˜\ÜXÝ[ÙJÈŠHWHŸKÙ]ÔÔÎ™[˜Ý[ÛŠJ^ÙI‰™KœÝ[I‰ŠKœÝ[KÚY]\Ë—ÝÚY
Èœ‹KœÝ[KšZYÚ]\Ë—ÚZYÚ
ÈœŠ_KÛÜN™[˜Ý[ÛŠJ^Ü™]\›ˆKœÙ]\ÜXÝ[ÙJ\Ë˜\ÜXÝ[ÙJKK˜\ÜXÝ˜][Ï]\Ë˜\ÜXÝ˜][ËKœÙ]Ú^™J\ËÚY\ËšZYÚ
_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë—Ü\™[[[\ËœÛ˜\Ï[[KÚYžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—ÝÚYKÙ]™[˜Ý[ÛŠJ^Ý\ËœÙ]Ú^™JK\Ë—ÚZYÚ
__KZYÚžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—ÚZYÚKÙ]™[˜Ý[ÛŠJ^Ý\ËœÙ]Ú^™J\Ë—ÝÚYJ___JNÛ‹““Ó‘OL‹•ÒQÐÓÓ•“Ó×ÒRQÒLK‹’RQÒÐÓÓ•“Ó×ÕÒQL‹‹‘’ULË‹‘S•‘SÔM™^ÜÏ[ŸJKMLŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜YŸJKMŒNÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™[[Ý™HŸJKŒÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ô“ÐÑTÔ×ÔUQUQWÐQ
MLŒÎ
K“ÐÑTÔ×ÔUQUQWÔ‘SSÕ‘N
MŒNÊ__JKLÎLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ñ]™[Î
ŒÍ
K\Ý
ÌÌMŒŠKX\
LÌÌ
K›ØÙ\ÜÔ]Y]YN
MÍÍ
K•™YN
NMMŠKÙ]
ÍLÌŠKÚ^™N
MMJ__JKMÌÎŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÌNJK]
NÊK]
M
K]
LÌ
KO]
ÎLŒÍÊKÏ[™]È
Ñ^[™Î™K[š]X[^™N™[˜Ý[ÛŠKK‹J^ÙK˜Ø[
\ËKK‹JK\Ë˜Y
—×ÐTÑH‹‹JK\Ë—ÜÛÝ\˜ÙO]\Ë™œ˜[Y\Ë—×ÐTÑKœÛÝ\˜ÙK\Ë˜Ø[˜\Ï]\Ë—ÜÛÝ\˜ÙKš[XYÙK\Ë˜ÛÛ^]\Ë˜Ø[˜\Ë™Ù]ÛÛ^
Œ™‹ÝÚ[™XYœ™\]Y[NˆLJK\ËÚYY‹\ËšZYÚ]K\Ëš[XYÙQ]O]\Ë˜ÛÛ^™Ù][XYÙQ]J‹JK\Ë™]O[[\Ëš[XYÙQ]I‰Š\Ë™]O]\Ëš[XYÙQ]K™]JK\Ëœ^[Ï[[\Ë˜Y™™\‹\Ë™]I‰Š\Ëš[XYÙQ]K™]K˜Y™™\Ê\Ë˜Y™™\]\Ëš[XYÙQ]K™]K˜Y™™\‹\Ëœ^[Ï[™]ÈZ[Ì\œ˜^J\Ë˜Y™™\ŠJNÚ[™ÝË\œ˜^PY™™\Ê\Ë˜Y™™\[™]È\œ˜^PY™™\Š\Ëš[XYÙQ]K™]K›[™Ý
K\Ëœ^[Ï[™]ÈZ[Ì\œ˜^J\Ë˜Y™™\ŠJN\Ëœ^[Ï]\Ëš[XYÙQ]K™]J_K\]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš[XYÙQ]O]\Ë˜ÛÛ^™Ù][XYÙQ]J\ËÚY\ËšZYÚ
K\Ë™]O]\Ëš[XYÙQ]K™]K\Ëš[XYÙQ]K™]K˜Y™™\Ê\Ë˜Y™™\]\Ëš[XYÙQ]K™]K˜Y™™\‹\Ëœ^[Ï[™]ÈZ[Ì\œ˜^J\Ë˜Y™™\ŠJNÚ[™ÝË\œ˜^PY™™\Ê\Ë˜Y™™\[™]È\œ˜^PY™™\Š\Ëš[XYÙQ]K™]K›[™Ý
K\Ëœ^[Ï[™]ÈZ[Ì\œ˜^J\Ë˜Y™™\ŠJN\Ëœ^[Ï]\Ëš[XYÙQ]K™]K\Ë›X[˜YÙ\‹™Ø[YK˜ÛÛ™šYËœ™[™\•\OOO\‹•ÑP‘Ó	‰\Ëœ™Yœ™\Ú

K\ßK˜]Î™[˜Ý[ÛŠËKK
^Ü™]\›ˆOO]›ÚY	‰ŠHL
K\Ë˜ÛÛ^™˜]Ò[XYÙJKËJK	‰\Ë\]J
K\ßK˜]Ñœ˜[YN™[˜Ý[ÛŠËKKŠ^ØOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠHL
NÝ˜\ˆO]\Ë›X[˜YÙ\‹™Ù]œ˜[YJËJNÚYŠJ^Ý˜\ˆ]K˜Ø[˜\Ñ]KO]K˜Ý]ÚY]K˜Ý]ZYÚÏ]KœÛÝ\˜ÙKœ™\ÛÛ][ÛŽÝ\Ë˜ÛÛ^™˜]Ò[XYÙJKœÛÝ\˜ÙKš[XYÙK‹ž‹žKKKKÙËÙÊK‰‰\Ë\]J
_\™]\›ˆ\ßKÙ]^[™[˜Ý[ÛŠËKK‹J^ÝOOO]›ÚY	‰ŠOLMJKÏSX]˜XœÊX]™›ÛÜŠÊJKOSX]˜XœÊX]™›ÛÜŠJJNÝ˜\ˆ]\Ë™Ù][™^
ËJNÚYŠ‹LJ^Ý˜\ˆO]\Ë˜ÛÛ^™Ù][XYÙQ]JËKKJNÛK™]VÌOXKK™]VÌWO[K™]VÌ—OY‹K™]VÌ×O]K\Ë˜ÛÛ^œ][XYÙQ]JKËJ_\™]\›ˆ\ßK]]N™[˜Ý[ÛŠËKK‹KŠ^Ü™]\›ˆOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠO[ËÚY
KOO]›ÚY	‰Š[ËšZYÚ
K\Ë˜ÛÛ^œ][XYÙQ]JËKK‹KŠK\ßKÙ]]N™[˜Ý[ÛŠËKK
^ÛÏXÊX]™›ÛÜŠÊK\ËÚYLJKOXÊX]™›ÛÜŠJK\ËšZYÚLJKOXÊKK\ËÚY[ÊKXÊK\ËšZYÚZJNÝ˜\ˆ]\Ë˜ÛÛ^™Ù][XYÙQ]JËKK
NÜ™]\›ˆŸKÙ]^[™[˜Ý[ÛŠËKJ^Ø_
O[™]È
NÝ˜\ˆ]\Ë™Ù][™^
ËJNÚYŠ‹LJ^Ý˜\ˆ]\Ë™]KOY–Û
ÌKY–Û
ÌWKOY–Û
Ì—KY–Û
Ì×NØKœÙ]ÊK‹K
_\™]\›ˆ_KÙ]^[Î™[˜Ý[ÛŠËKK
^ÛÏOO]›ÚY	‰ŠÏL
KOOO]›ÚY	‰ŠOL
KOOO]›ÚY	‰ŠO]\ËÚY
KOO]›ÚY	‰ŠXJKÏSX]˜XœÊX]œ›Ý[™
ÊJKOSX]˜XœÊX]œ›Ý[™
JJNÙ›ÜŠ˜\ˆXÊË\ËÚY
KOXÊÊØK\ËÚY
KXÊK\ËšZYÚ
KOXÊJÛ\ËšZYÚ
K[™]ÈÏV×KO]ŽÞONÞJÊÊ^Ù›ÜŠ˜\ˆV×KÏYŽÐÏNÐÊÊÊ^]\Ë™Ù]^[
ËK
Kœ\Ú
ÞËKÛÛÜŽž˜ÛÛÜ‹[Nž˜[QÓJNÙËœ\Ú

_\™]\›ˆßKÙ][™^™[˜Ý[ÛŠËJ^Ü™]\›ˆÏSX]˜XœÊX]œ›Ý[™
ÊJKOSX]˜XœÊX]œ›Ý[™
JJKÏ\ËÚY	‰šO\ËšZYÚÊÊÚJ\ËÚY
J‹L_K™Yœ™\Ú™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—ÜÛÝ\˜ÙK\]J
K\ßKÙ]Ø[˜\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ø[˜\ßKÙ]ÛÛ^™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜ÛÛ^KÛX\Ž™[˜Ý[ÛŠËKKŠ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏL
KOOO]›ÚY	‰ŠOL
KOOO]›ÚY	‰ŠO]\ËÚY
KOO]›ÚY	‰Š]\ËšZYÚ
KOO]›ÚY	‰ŠHL
K\Ë˜ÛÛ^˜ÛX\”™XÝ
ËKK
K‰‰\Ë\]J
K\ßKÙ]Ú^™N™[˜Ý[ÛŠËJ^Ü™]\›ˆOOO]›ÚY	‰ŠO[ÊK
ÈOO]\ËÚYHOO]\ËšZYÚ
I‰Š\Ë˜Ø[˜\ËÚY[Ë\Ë˜Ø[˜\ËšZYÚZK\Ë—ÜÛÝ\˜ÙKÚY[Ë\Ë—ÜÛÝ\˜ÙKšZYÚZK\Ë—ÜÛÝ\˜ÙKš\ÔÝÙ\“ÙŒ[ŠËJK\Ë™œ˜[Y\Ë—×ÐTÑKœÙ]Ú^™JËK
K\ËÚY[Ë\ËšZYÚZK\Ëœ™Yœ™\Ú

JK\ßK\Ý›ÞN™[˜Ý[ÛŠ
^ÙKœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë—ÜÛÝ\˜ÙO[[\Ë˜Ø[˜\Ï[[\Ë˜ÛÛ^[[\Ëš[XYÙQ]O[[\Ë™]O[[\Ëœ^[Ï[[\Ë˜Y™™\[[_JNÜ™^ÜÏ\ßJKLÌŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌLŠKÏ]
ÎN
K]
ÎLNJK]
ÍNJK]
M
KO]
ÌÊKÏ]
MMM
KÏ]
ÍŒŒ
KO]
ÌŒÌŠKO]
ÎLŒÍÊK]
ÌMM
K[™]ÈŠÑ^[™Î˜K[š]X[^™N™[˜Ý[ÛŠ‹KËJ^ÞOO]›ÚY	‰ŠLMŠKÏOO]›ÚY	‰ŠÏLMŠKOOO]›ÚY	‰ŠOHL
K\Ë\OH‘[˜[ZXÕ^\™HŽÝ˜\ˆ]‹™Ø[YKœ™[™\™\‹ÏU	‰•\OOO[‹ÐS•TËOPÏÚ˜Ü™X]L‘
\ËÊN–Ý\×NØK˜Ø[
\Ë‹KKÊK\Ë˜Y
—×ÐTÑH‹ÊK\Ëœ™[™\™\U\ËÚYKLK\ËšZYÚKLK\Ëš\Ñ˜]Ú[™ÏHLK\Ë˜Ø[˜\ÏPÏÑN›[\Ë˜ÛÛ^PÏÑK™Ù]ÛÛ^
Œ™‹ÝÚ[™XYœ™\]Y[NˆLJN›[\Ë™\OHLK\Ëš\ÔÜš]U^\™OHL\Ë—Ù\˜\ÙS[ÙOHLK\Ë˜Ø[Y\˜O[™]ÈÊÊKœÙ]ØÙ[™J‹™Ø[YKœØÙ[™KœÞ\Ý[TØÙ[™KLJK\Ëœ™[™\•\™Ù]PÏÛ[›™]ÈJËKLKLKLLJK\Ëœ\[[™OPÏÛ[•œ\[[™\Ë™Ù]
Ë”ÒS‘ÓWÔTSS‘JK\ËœÙ]Ú^™JËJ_KÙ]Ú^™N™[˜Ý[ÛŠK‹J^ÝOO]›ÚY	‰Š]JKOOO]›ÚY	‰ŠOHL
KI‰ŠOSX]™›ÛÜŠJKSX]™›ÛÜŠŠKILˆOOL	‰JÊË‰LˆOOL	‰ŠÊÊNÝ˜\ˆ]\Ë™Ù]

KÏ^œÛÝ\˜ÙNÚYŠHOO]\ËÚYˆOO]\ËšZYÚ
^Ý\Ë˜Ø[˜\É‰Š\Ë˜Ø[˜\ËÚY]K\Ë˜Ø[˜\ËšZYÚ]ŠNÝ˜\ˆO]\Ëœ™[™\•\™Ù]ÞI‰ŠKÚ[™\Ú^™JKŠI‰žKœ™\Ú^™JKŠKK^\™HOOYË™Û^\™I‰\Ëœ™[™\™\‹™[]U^\™JË™Û^\™JK\ËœÙ]œ›ÛT™[™\•\™Ù]

JK\Ë˜Ø[Y\˜KœÙ]Ú^™JKŠKËÚY]KËšZYÚ]‹œÙ]Ú^™JKŠK\ËÚY]K\ËšZYÚ]ŸY[Ù^Ý˜\ˆ]\Ë™Ù]ÛÝ\˜ÙR[XYÙJ
NÞ˜Ý]
ÝO•ÚY	‰ŠOUÚY^˜Ý]
K˜Ý]JÝ•šZYÚ	‰ŠUšZYÚ^˜Ý]JKœÙ]Ú^™JK‹˜Ý]˜Ý]J_\™]\›ˆ\ßKÙ]œ›ÛT™[™\•\™Ù]™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë™Ù]

K]KœÛÝ\˜ÙKO]\Ëœ™[™\•\™Ù]Ü™]\›ˆ‹š\Ô™[™\•^\™OHL‹š\ÑÓ^\™OHL‹™Û^\™O[K^\™K\ßKÙ]\ÔÜš]U^\™N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëš\ÔÜš]U^\™O]K\ßKš[™[˜Ý[ÛŠK‹KËJ^Ý˜\ˆ]\Ë˜Ø[Y\˜KÏ]\Ëœ™[™\™\ŽÝOO]›ÚY	‰ŠLJKOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏ]\ËÚY
KOOO]›ÚY	‰ŠO]\ËšZYÚ
NÝ˜\ˆO]OŒM‰ŒMKO]OŽ	ŒMK]IŒMKO]\Ëœ™[™\•\™Ù]ÚYŠœ™T™[™\Š
KJ^ÓK˜š[™
L
NÝ˜\ˆ]\Ëœ\[[™K›X[˜YÙ\‹œÙ]
\Ëœ\[[™JKPËÚYÓKÚYÏPËšZYÚÓKšZYÚOSKšZYÚJ
ÞJNÔ‹™˜]Ñš[™XÝ
J‘‹JËÊ‘‹JË™Ù][œ›ÛQ›Ø]ÊÌMKKÌMKKÌMKJKŠKK[˜š[™
L
_Y[Ù^Ý˜\ˆO]\Ë˜ÛÛ^ÐËœÙ]ÛÛ^
JKK™ÛØ˜[ÛÛ\ÜÚ]SÜ\˜][ÛHœÛÝ\˜ÙK[Ý™\ˆ‹K™š[Ý[OHœ™Ø˜JŠÑJÈ‹ŠÐJÈ‹ŠÔ
È‹ŠÝŠÈŠH‹K™š[™XÝ
KËJKËœÙ]ÛÛ^

_\™]\›ˆ\Ë™\OHL\ßKÛX\Ž™[˜Ý[ÛŠK‹K
^ÚYŠ\Ë™\J^Ý˜\ˆÏ]\Ë˜ÛÛ^O]\Ëœ™[™\•\™Ù]ÞOÞK˜ÛX\ŠK‹K
N™É‰ŠHOO]›ÚY	‰ˆOO]›ÚY	‰›HOO]›ÚY	‰žOO]›ÚYÙË˜ÛX\”™XÝ
K‹K
NŠËœØ]™J
KËœÙ]˜[œÙ›Ü›JKK
KË˜ÛX\”™XÝ
\ËÚY\ËšZYÚ
KËœ™\ÝÜ™J
JJK\Ë™\OHL_\™]\›ˆ\ßKÝ[\™[˜Ý[ÛŠK‹KÊ^ÛOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
NÝ˜\ˆO\ÊË˜[H‹JK\ÊË[‹MÍÍÌŒMJKÏ\ÊË˜[™ÛH‹
KO\ÊËœ›Ý][Ûˆ‹
KO\ÊËœØØ[H‹JK\ÊËœØØ[V‹JKO\ÊËœØØ[VH‹JK\ÊË›ÜšYÚ[–‹JK\ÊË›ÜšYÚ[–H‹JKÏ\ÊË˜›[™[ÙH‹
KO\ÊË™\˜\ÙH‹LJKO\ÊËœÚÚ\˜]Ú‹LJK]\Ë›X[˜YÙ\‹œ™\Ù]Ý[\
K
NÜ™]\›ˆ‹œÙ][™ÛJ
KÈOOLÓ‹œÙ][™ÛJÊN‘HOOL	‰“‹œÙ]›Ý][ÛŠJK‹œÙ]ØØ[JJK‹œÙ]^\™JKŠK‹œÙ]ÜšYÚ[Š‹ŠK‹œÙ]›[™[ÙJÊKI‰Š\Ë—Ù\˜\ÙS[ÙOHL
KOÝ\Ë˜˜]ÚØ[YSØš™XÝ
‹K
N\Ë™˜]Ê‹K
KI‰Š\Ë—Ù\˜\ÙS[ÙOHLJK\ßK\˜\ÙN™[˜Ý[ÛŠK‹J^Ü™]\›ˆ\Ë—Ù\˜\ÙS[ÙOHL\Ë™˜]ÊK‹JK\Ë—Ù\˜\ÙS[ÙOHLK\ßK˜]Î™[˜Ý[ÛŠK‹KÊ^Ü™]\›ˆ\Ë˜™YÚ[‘˜]Ê
K\Ë˜˜]Ú˜]ÊK‹KÊK\Ë™[™˜]Ê
K\ßK˜]Ñœ˜[YN™[˜Ý[ÛŠK‹KËJ^Ü™]\›ˆ\Ë˜™YÚ[‘˜]Ê
K\Ë˜˜]Ú˜]Ñœ˜[YJK‹KËJK\Ë™[™˜]Ê
K\ßK™\X]™[˜Ý[ÛŠK‹KËKËJ^ÚYŠOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏ]\ËÚY
KOOO]›ÚY	‰ŠO]\ËšZYÚ
KOO]›ÚY	‰ŠLJKÏOO]›ÚY	‰ŠÏLMÍÍÌŒMJKOOO]›ÚY	‰ŠOHLJKH[œÝ[˜Ù[ÙˆOÝ]N]\Ë›X[˜YÙ\‹™Ù]œ˜[YJKŠK]Š\™]\›ˆ\ÎÝ˜\ˆO]\Ë›X[˜YÙ\‹œ™\Ù]Ý[\
ÊNÐKœÙ]œ˜[YJŠKKœÙ]ÜšYÚ[Š
NÝ˜\ˆ]‹ÚYO]‹šZYÚÙÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJNÝ˜\ˆSX]˜ÙZ[
ËÔ
KSX]˜ÙZ[
KÓJKÏTŠ”YËOQŠ“K^NÝÏŒ	‰ŠÏT]ÊKOŒ	‰ŠOSKRJKO	‰ŠŠÏSX]˜ÙZ[
X]˜XœÊJKÔ
JK	‰ŠŠÏSX]˜ÙZ[
X]˜XœÊ
KÓJJNÝ˜\ˆO[K^HLK]\Ë›X[˜YÙ\‹œÝ[\Ü›ÜœÙ]ÊJNÑ_\Ë˜™YÚ[‘˜]Ê
NÙ›ÜŠ˜\ˆLÓŽÓ
ÊÊ^ÚYŠŠÓO
^ÓŠÏSNØÛÛ[Y_Y›ÜŠ˜\ˆÏLÑÏŽÑÊÊÊ^ÚYŠHLKJÔ
^ÕJÏTØÛÛ[Y_Y[ÙHO	‰ŠHL‹ÚYT
ÕK‹žTP‹ÚY
NÓ	‰ŠHL‹šZYÚSJÓ‹‹žOSKP‹šZYÚ
KÏŒ	‰‘ÏOOT‹LI‰ŠHL‹ÚY]ÊKOŒ	‰“OOQ‹LI‰ŠHL‹šZYÚRJK	‰KœÙ]Ü›Ü
ŠK\Ë˜˜]ÚØ[YSØš™XÝ
KKŠKKš\ÐÜ›ÜYHLK‹œÙ]ÊJKJÏTUO[KŠÏS_\™]\›ˆ_\Ë™[™˜]Ê
K\ßK™YÚ[‘˜]Î™[˜Ý[ÛŠ
^ÚYŠ]\Ëš\Ñ˜]Ú[™Ê^Ý˜\ˆO]\Ë˜Ø[Y\˜K]\Ëœ™[™\™\‹O]\Ëœ™[™\•\™Ù]ÝKœ™T™[™\Š
KOÝ‹˜™YÚ[Ø\\™JKÚYKšZYÚ
N‹œÙ]ÛÛ^
\Ë˜ÛÛ^
K\Ëš\Ñ˜]Ú[™ÏHL\™]\›ˆ\ßK˜]Ú˜]Î™[˜Ý[ÛŠK‹KÊ^Ü™]\›ˆ\œ˜^Kš\Ð\œ˜^JJ_
OVÝWJK\Ë˜˜]Ú\Ý
K‹KÊK\ßK˜]Ú˜]Ñœ˜[YN™[˜Ý[ÛŠK‹KËJ^ÛOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏLJKOOO]›ÚY	‰ŠOLMÍÍÌŒMJNÝ˜\ˆ]\Ë›X[˜YÙ\‹™Ù]œ˜[YJKŠNÜ™]\›ˆ	‰Š\Ëœ™[™\•\™Ù]Ý\Ëœ\[[™K˜˜]Ú^\™Qœ˜[YJKKË\Ë˜Ø[Y\˜K›X]š^[
N\Ë˜˜]Ú^\™Qœ˜[YJKËJJK\ßK[™˜]Î™[˜Ý[ÛŠJ^ÚYŠOOO]›ÚY	‰ŠO]\Ë—Ù\˜\ÙS[ÙJK\Ëš\Ñ˜]Ú[™Ê^Ý˜\ˆ]\Ëœ™[™\™\‹O]\Ëœ™[™\•\™Ù]ÚYŠJ^Ý˜\ˆ]‹™[™Ø\\™J
KÏ]‹œ\[[™\ËœÙ]][]J
NÙË˜›]œ˜[YJKKLKLKK\Ëš\ÔÜš]U^\™JK‹œ™\Ù]ØÚ\ÜÛÜŠ
K‹œ™\Ù]šY]ÜÜ

_Y[ÙH‹œÙ]ÛÛ^

NÝ\Ë™\OHL\Ëš\Ñ˜]Ú[™ÏHL_\™]\›ˆ\ßK˜]Ú\Ý™[˜Ý[ÛŠK‹KÊ^Ý˜\ˆO]K›[™ÝÚYŠHOOL
Y›ÜŠ˜\ˆLÕNÕ
ÊÊ^Ý˜\ˆÏ]VÕNÈPßÏOO]\ß
Ëœ™[™\•ÙX‘ÓËœ™[™\Ø[˜\ÏÝ\Ë˜˜]ÚØ[YSØš™XÝ
Ë‹JNËš\Ô\™[Ë›\ÝÝ\Ë˜˜]ÚÜ›Ý\
Ë™Ù]Ú[™[Š
K‹JN\[ÙˆÏOHœÝš[™ÈÝ\Ë˜˜]Ú^\™Qœ˜[YRÙ^JË[‹KÊNÈ[œÝ[˜Ù[ÙˆOÝ\Ë˜˜]Ú^\™Qœ˜[YJË‹KÊN\œ˜^Kš\Ð\œ˜^JÊI‰\Ë˜˜]Ú\Ý
Ë‹KÊJ__K˜]ÚÜ›Ý\™[˜Ý[ÛŠK‹J^ÝOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠOL
NÙ›ÜŠ˜\ˆLÞK›[™ÝÞ
ÊÊ^Ý˜\ˆÏ]VÞNÙËÚ[™[™\Š\Ë˜Ø[Y\˜JI‰\Ë˜˜]ÚØ[YSØš™XÝ
ËËž
Ý‹ËžJÛJ__K˜]ÚØ[YSØš™XÝ™[˜Ý[ÛŠK‹J^ÝOO]›ÚY	‰Š]Kž
KOOO]›ÚY	‰ŠO]KžJNÝ˜\ˆ]KžÏ]KžKO]\Ë˜Ø[Y\˜K]\Ëœ™[™\™\‹Ï]\Ë—Ù\˜\ÙS[ÙKO]K›X\ÚÎÚYŠKœÙ]ÜÚ][ÛŠ‹JK\Ë˜Ø[˜\Ê^ÚYŠÊ^Ý˜\ˆO]K˜›[™[ÙNÝK˜›[™[ÙOY‘TTÑ_QI‰‘Kœ™T™[™\Ø[˜\ÊKJKKœ™[™\Ø[˜\ÊKK[
KI‰‘KœÜÝ™[™\Ø[˜\ÊKJKÉ‰ŠK˜›[™[ÙOPJ_Y[ÙH	‰ŠI‰‘Kœ™T™[™\•ÙX‘Ó
KJKßœÙ]›[™[ÙJK˜›[™[ÙJKKœ™[™\•ÙX‘Ó
KJKI‰‘KœÜÝ™[™\•ÙX‘Ó
K\Ëœ™[™\•\™Ù]
JNÝKœÙ]ÜÚ][ÛŠÊ_K˜]Ú^\™Qœ˜[YRÙ^N™[˜Ý[ÛŠK‹KËJ^Ý˜\ˆ]\Ë›X[˜YÙ\‹™Ù]œ˜[YJKŠNÕ	‰\Ë˜˜]Ú^\™Qœ˜[YJKËJ_K˜]Ú^\™Qœ˜[YN™[˜Ý[ÛŠK‹KÊ^ÝOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠLJKÏOO]›ÚY	‰ŠÏLMÍÍÌŒMJNÝ˜\ˆO]\Ë˜Ø[Y\˜K›X]š^]\Ëœ™[™\•\™Ù]ÚYŠ
]\Ëœ\[[™K˜˜]Ú^\™Qœ˜[YJK‹KËK[
NÙ[Ù^Ý˜\ˆÏ]\Ë˜ÛÛ^O]K˜Ø[˜\Ñ]KO]KœÛÝ\˜ÙKš[XYÙNÐËœØ]™J
KË™ÛØ˜[ÛÛ\ÜÚ]SÜ\˜][Û]\Ë—Ù\˜\ÙS[ÙOÈ™\Ý[˜][Û‹[Ý]ŽˆœÛÝ\˜ÙK[Ý™\ˆ‹Ë™ÛØ˜[[O^KœÙ]ÐÛÛ^
ÊKKÚYŒ	‰‘KšZYÚŒ	‰Ë™˜]Ò[XYÙJKKžKžKKÚYKšZYÚ‹KKÚYKšZYÚ
KËœ™\ÝÜ™J
__KÛ˜\ÚÝ\™XN™[˜Ý[ÛŠK‹KËK
^Ü™]\›ˆ\Ëœ™[™\•\™Ù]Ý\Ëœ™[™\™\‹œÛ˜\ÚÝœ˜[YXY™™\Š\Ëœ™[™\•\™Ù]™œ˜[YXY™™\‹\ËÚY\ËšZYÚËLKK‹KK
N\Ëœ™[™\™\‹œÛ˜\ÚÝØ[˜\Ê\Ë˜Ø[˜\ËËLKK‹KK
K\ßKÛ˜\ÚÝ™[˜Ý[ÛŠK‹J^Ü™]\›ˆ\ËœÛ˜\ÚÝ\™XJ\ËÚY\ËšZYÚK‹J_KÛ˜\ÚÝ^[™[˜Ý[ÛŠK‹J^Ü™]\›ˆ\ËœÛ˜\ÚÝ\™XJK‹KKKœ^[Š_KÙ]ÙX‘Ó^\™N™[˜Ý[ÛŠ
^ÚYŠ\Ëœ™[™\•\™Ù]
\™]\›ˆ\Ëœ™[™\•\™Ù]^\™_K™[™\•ÙX‘Ó™[˜Ý[ÛŠK‹K
^Ý˜\ˆÏ]\Ë›X[˜YÙ\‹œ™\Ù]Ý[\

NÙËœÙ]^\™J\ÊKËœÙ]ÜšYÚ[Š
KËœ™[™\•ÙX‘Ó
KËK
_K™[™\Ø[˜\Î™[˜Ý[ÛŠ
^ßK\Ý›ÞN™[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë›X[˜YÙ\‹œÝ[\ÝI‰K^\™OOO]\É‰\Ë›X[˜YÙ\‹œ™\Ù]Ý[\

KKœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊKœ™[[Ý™J\Ë˜Ø[˜\ÊK\Ëœ™[™\•\™Ù]	‰\Ëœ™[™\•\™Ù]™\Ý›ÞJ
K\Ë˜Ø[Y\˜K™\Ý›ÞJ
K\Ë˜Ø[˜\Ï[[\Ë˜ÛÛ^[[\Ëœ™[™\™\[[_JNÜ™^ÜÏYŸJKÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÌNJK]
ÎLŽLJK[™]È
Ú[š]X[^™N™[˜Ý[ÛŠKËËKKŠ^Ý\Ë^\™OYK\Ë›˜[YO\Ë\ËœÛÝ\˜ÙOYKœÛÝ\˜ÙVÛ×K\ËœÛÝ\˜ÙR[™^[Ë\Ë˜Ý]\Ë˜Ý]K\Ë˜Ý]ÚY\Ë˜Ý]ZYÚ\ËžL\ËžOL\ËÚY\ËšZYÚ\Ëš[•ÚY\Ëš[’ZYÚ\Ë˜Ù[\–\Ë˜Ù[\–K\Ëœ]›ÝL\Ëœ]›ÝOL\Ë˜Ý\ÝÛT]›ÝHLK\Ëœ›Ý]YHLK\Ë˜]]Ô›Ý[™KLK\Ë˜Ý\ÝÛQ]O^ßK\ËLL\ËŒL\ËLOL\ËŒOL\Ë™]O^ØÝ]žÞŒNŒÎŒŒŽŒŽŒKš[NˆLKÛÝ\˜ÙTÚ^™NžÝÎŒŒKÜš]TÛÝ\˜ÙTÚ^™NžÞŒNŒÎŒŒŽŒŽŒK˜Y]\ÎŒ˜]Ò[XYÙNžÞŒNŒÚYŒZYÚŒK\ÌÔÛXÙNˆLKØØ[NNˆLKØØ[NP›Ü™\œÎžÞŒNŒÎŒŒ_K\ËœÙ]Ú^™J‹KJ_KÙ]Ý]ÜÚ][ÛŽ™[˜Ý[ÛŠ‹J^Ü™]\›ˆOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠOL
K\Ë˜Ý][‹\Ë˜Ý]OYK\Ë\]UUœÊ
_KÙ]Ý]Ú^™N™[˜Ý[ÛŠ‹J^Ü™]\›ˆ\Ë˜Ý]ÚY[‹\Ë˜Ý]ZYÚYK\Ë\]UUœÊ
_KÙ]Ú^™N™[˜Ý[ÛŠ‹KËÊ^ÜÏOO]›ÚY	‰ŠÏL
KÏOO]›ÚY	‰ŠÏL
K\ËœÙ]Ý]ÜÚ][ÛŠËÊK\ËœÙ]Ý]Ú^™J‹JK\ËÚY[‹\ËšZYÚYK\Ëš[•ÚYSX]™›ÛÜŠŠ‹JK\Ëš[’ZYÚSX]™›ÛÜŠJ‹JK\Ë˜Ù[\–SX]™›ÛÜŠ‹ÌŠK\Ë˜Ù[\–OSX]™›ÛÜŠKÌŠNÝ˜\ˆO]\Ë™]KOZK˜Ý]ØKž\ËKžO[ËKÏ[‹KšYKKœ\ÊÛ‹K˜[ÊÙKKœÛÝ\˜ÙTÚ^™KÏ[‹KœÛÝ\˜ÙTÚ^™KšYKKœÜš]TÛÝ\˜ÙTÚ^™KÏ[‹KœÜš]TÛÝ\˜ÙTÚ^™KšYKKœ˜Y]\ÏKJ“X]œÜ\
Š›ŠÙJ™JNÝ˜\ˆZK™˜]Ò[XYÙNÜ™]\›ˆž\ËžO[ËÚY[‹šZYÚYK\Ë\]UUœÊ
_KÙ]š[N™[˜Ý[ÛŠ‹KËËKJ^Ý˜\ˆ]\Ë™]K[œÜš]TÛÝ\˜ÙTÚ^™NÜ™]\›ˆš[OHLœÛÝ\˜ÙTÚ^™KÏ[‹œÛÝ\˜ÙTÚ^™KšYK‹ž\Ë‹žO[Ë‹ÏZK‹šXK‹œ\ÊÚK‹˜[ÊØK\Ëž\Ë\ËžO[Ë\ËÚYZK\ËšZYÚXK\Ëš[•ÚYZJ‹K\Ëš[’ZYÚXJ‹K\Ë˜Ù[\–SX]™›ÛÜŠKÌŠK\Ë˜Ù[\–OSX]™›ÛÜŠKÌŠK\Ë\]UUœÊ
_KÙ]ØØ[NN™[˜Ý[ÛŠ‹KËÊ^Ý˜\ˆO]\Ë™]NÜ™]\›ˆKœØØ[NOHLKš\ÌÔÛXÙOYOOOL	‰›ÏOO]\ËšZYÚKœØØ[NP›Ü™\œËž[‹KœØØ[NP›Ü™\œËžOYKKœØØ[NP›Ü™\œËÏ\ËKœØØ[NP›Ü™\œËš[Ë\ßKÙ]Ü›ÜUœÎ™[˜Ý[ÛŠ‹KËËKK
^Ý˜\ˆ]\Ë˜Ý]O]\Ë˜Ý]K]\Ë˜Ý]ÚYO]\Ë˜Ý]ZYÚ]\Ëœ™X[ÚYÏ]\Ëœ™X[ZYÚÙOXÊK
KÏXÊËÊKÏXÊËYJKOXÊKË\ÊNÝ˜\ˆOYŠÙK]JÜËÏ[ËOZKO]\Ë™]NÚYŠKš[J^Ý˜\ˆPKœÜš]TÛÝ\˜ÙTÚ^™NÛÏXÊËž
Ý‹YJKOXÊKžJÛK\ÊNÝ˜\ˆOYJÛË\ÊÚKHJœ_˜ßž“_žO”ŠNÚYŠŠ^Ý˜\ˆÏSX]›X^
žJKOSX]›X^
žKÊKOSX]›Z[Šœ‹JK]ËSX]›Z[Š˜‹ŠKRNÐÏUKOS‹OÞOYŠÊ‹JËTž
KUJNžOYŠÊËTž
KÕ]JÊKJKTžJKSŠN•]JÊKTžJKO]ËÏRKÏUKOSŸY[ÙHOLLÏLOLY[ÙHI‰ŠOYŠÊ‹YK[ÊJK	‰Š]JÊK\ËZJJNÝ˜\ˆ]\ËœÛÝ\˜ÙKÚY]\ËœÛÝ\˜ÙKšZYÚÜ™]\›ˆ‹LSX]›X^
KÑ
K‹ŒSX]›X^
ÐŠK‹LOSX]›Z[ŠK
JÐÊKÑ
K‹ŒOSX]›Z[ŠK

ÑJKÐŠK‹žYK‹žO\Ë‹˜Þ^K‹˜ÞOU‹˜ÝÏPË‹˜ÚQK‹ÚY[Ë‹šZYÚZK‹™›\XK‹™›\O[ŸK\]PÜ›ÜUœÎ™[˜Ý[ÛŠ‹KÊ^Ü™]\›ˆ\ËœÙ]Ü›ÜUœÊ‹‹ž‹žK‹ÚY‹šZYÚKÊ_KÙ]UœÎ™[˜Ý[ÛŠ‹KËËKJ^Ý˜\ˆ]\Ë™]K™˜]Ò[XYÙNÜ™]\›ˆÚY[‹šZYÚYK\ËL\Ë\ËŒ[Ë\ËLOZK\ËŒOXK\ßK\]UUœÎ™[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë˜Ý]O]\Ë˜Ý]KÏ]\Ë˜Ý]ÚYÏ]\Ë˜Ý]ZYÚO]\Ë™]K™˜]Ò[XYÙNÚKÚY\ËKšZYÚ[ÎÝ˜\ˆO]\ËœÛÝ\˜ÙKÚY]\ËœÛÝ\˜ÙKšZYÚÜ™]\›ˆ\ËL[‹ØK\ËŒYKÛ\ËLOJŠÜÊKØK\ËŒOJJÛÊKÛ\ßK\]UUœÒ[™\Y™[˜Ý[ÛŠ
^Ý˜\ˆ]\ËœÛÝ\˜ÙKÚYO]\ËœÛÝ\˜ÙKšZYÚÜ™]\›ˆ\ËLJ\Ë˜Ý]
Ý\Ë˜Ý]ZYÚ
KÛ‹\ËŒ]\Ë˜Ý]KÙK\ËLO]\Ë˜Ý]Û‹\ËŒOJ\Ë˜Ý]JÝ\Ë˜Ý]ÚY
KÙK\ßKÛÛ™N™[˜Ý[ÛŠ
^Ý˜\ˆ[™]ÈŠ\Ë^\™K\Ë›˜[YK\ËœÛÝ\˜ÙR[™^
NÜ™]\›ˆ‹˜Ý]]\Ë˜Ý]‹˜Ý]O]\Ë˜Ý]K‹˜Ý]ÚY]\Ë˜Ý]ÚY‹˜Ý]ZYÚ]\Ë˜Ý]ZYÚ‹ž]\Ëž‹žO]\ËžK‹ÚY]\ËÚY‹šZYÚ]\ËšZYÚ‹š[•ÚY]\Ëš[•ÚY‹š[’ZYÚ]\Ëš[’ZYÚ‹˜Ù[\–]\Ë˜Ù[\–‹˜Ù[\–O]\Ë˜Ù[\–K‹œ›Ý]Y]\Ëœ›Ý]Y‹™]OZ
L‹™]K\Ë™]JK‹\]UUœÊ
KŸK\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë^\™O[[\ËœÛÝ\˜ÙO[[\Ë˜Ý\ÝÛQ]O[[\Ë™]O[[KÛ^\™NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÛÝ\˜ÙK™Û^\™__K™X[ÚYžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]KœÛÝ\˜ÙTÚ^™Kß_K™X[ZYÚžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]KœÛÝ\˜ÙTÚ^™Kš_K˜Y]\ÎžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]Kœ˜Y]\ß_Kš[[YYžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]Kš[__KØØ[NNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]KœØØ[N__K\ÌÔÛXÙNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]Kš\ÌÔÛXÙ__KØ[˜\Ñ]NžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™]K™˜]Ò[XYÙ___JNÜ™^ÜÏ\ŸJKÎLŒÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ÌÊK]
LNÍŠKIÕ^\™H‰\Èˆ\È›Èœ˜[YH‰\È‰Ë[™]È
Ú[š]X[^™N™[˜Ý[ÛŠËËKK
^Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÚWJK\Ë›X[˜YÙ\\Ë\ËšÙ^O[Ë\ËœÛÝ\˜ÙOV×K\Ë™]TÛÝ\˜ÙOV×K\Ë™œ˜[Y\Ï^ßK\Ë˜Ý\ÝÛQ]O^ßK\Ë™š\œÝœ˜[YOH—×ÐTÑH‹\Ë™œ˜[YUÝ[LÙ›ÜŠ˜\ˆLÙK›[™ÝÙŠÊÊ]\ËœÛÝ\˜ÙKœ\Ú
™]È
\ËVÙ—KK
J_KY™[˜Ý[ÛŠKËËKK
^ÚYŠ\Ëš\ÊJJ\™]\›ˆ[Ý˜\ˆ[™]ÈÊ\ËKËËKK
NÜ™]\›ˆ\Ë™œ˜[Y\ÖÙWOY‹\Ë™š\œÝœ˜[YOOOH—×ÐTÑH‰‰Š\Ë™š\œÝœ˜[YOYJK\Ë™œ˜[YUÝ[
ÊËŸK™[[Ý™N™[˜Ý[ÛŠJ^ÚYŠ\Ëš\ÊJJ^Ý˜\ˆÏ]\Ë™Ù]
JNÜ™]\›ˆË™\Ý›ÞJ
K[]H\Ë™œ˜[Y\ÖÙWKL\™]\›ˆL_K\Î™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë™œ˜[Y\Ëš\ÓÝÛ”›Ü\JJ_KÙ]™[˜Ý[ÛŠJ^Ù_
O]\Ë™š\œÝœ˜[YJNÝ˜\ˆÏ]\Ë™œ˜[Y\ÖÙWNÜ™]\›ˆß
ÛÛœÛÛKØ\›Š‹\ËšÙ^KJKÏ]\Ë™œ˜[Y\ÖÝ\Ë™š\œÝœ˜[YWJKßKÙ]^\™TÛÝ\˜ÙR[™^™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆÏLÜÏ\ËœÛÝ\˜ÙK›[™ÝÜÊÊÊZYŠ\ËœÛÝ\˜ÙVÜ×OOOYJ\™]\›ˆÎÜ™]\›‹L_KÙ]œ˜[Y\Ñœ›ÛU^\™TÛÝ\˜ÙN™[˜Ý[ÛŠKÊ^ÜÏOO]›ÚY	‰ŠÏHLJNÝ˜\ˆÏV×NÙ›ÜŠ˜\ˆH[ˆ\Ë™œ˜[Y\ÊZYŠJOOOH—×ÐTÑH‰‰ˆ\ÊJ^Ý˜\ˆO]\Ë™œ˜[Y\ÖÚWNØKœÛÝ\˜ÙR[™^OOYI‰›Ëœ\Ú
J_\™]\›ˆßKÙ]œ˜[YP›Ý[™Î™[˜Ý[ÛŠJ^ÙOOO]›ÚY	‰ŠOL
NÙ›ÜŠ˜\ˆÏ]\Ë™Ù]œ˜[Y\Ñœ›ÛU^\™TÛÝ\˜ÙJKL
KÏ\ÖÌKO[Ë˜Ý]O[Ë˜Ý]K[Ë˜Ý]
ÛË˜Ý]ÚY[Ë˜Ý]JÛË˜Ý]ZYÚOLNÝOË›[™ÝÝJÊÊ^Ý˜\ˆ\ÖÝWNÝ‹˜Ý]I‰ŠO]‹˜Ý]
K‹˜Ý]OI‰ŠO]‹˜Ý]JK‹˜Ý]
Ý‹˜Ý]ÚY›	‰Š]‹˜Ý]
Ý‹˜Ý]ÚY
K‹˜Ý]JÝ‹˜Ý]ZYÚ™‰‰Š]‹˜Ý]JÝ‹˜Ý]ZYÚ
_\™]\›žÞšKN˜KÚY›ZKZYÚ™‹X__KÙ]œ˜[YS˜[Y\Î™[˜Ý[ÛŠJ^ÙOOO]›ÚY	‰ŠOHLJNÝ˜\ˆÏSØš™XÝšÙ^\Ê\Ë™œ˜[Y\ÊNÚYŠYJ^Ý˜\ˆÏ\Ëš[™^ÙŠ—×ÐTÑHŠNÛÈOOKLI‰œËœÜXÙJËJ_\™]\›ˆßKÙ]ÛÝ\˜ÙR[XYÙN™[˜Ý[ÛŠJ^ÊOO[[\Ë™œ˜[YUÝ[OOLJI‰ŠOH—×ÐTÑHŠNÝ˜\ˆÏ]\Ë™œ˜[Y\ÖÙWNÜ™]\›ˆÏÜËœÛÝ\˜ÙKš[XYÙNŠÛÛœÛÛKØ\›Š‹\ËšÙ^KJK\Ë™œ˜[Y\Ë—×ÐTÑKœÛÝ\˜ÙKš[XYÙJ_KÙ]]TÛÝ\˜ÙR[XYÙN™[˜Ý[ÛŠJ^ÊOO[[\Ë™œ˜[YUÝ[OOLJI‰ŠOH—×ÐTÑHŠNÝ˜\ˆÏ]\Ë™œ˜[Y\ÖÙWKÎÜ™]\›ˆÏÛÏ\ËœÛÝ\˜ÙR[™^ŠÛÛœÛÛKØ\›Š‹\ËšÙ^KJKÏ]\Ë™œ˜[Y\Ë—×ÐTÑKœÛÝ\˜ÙR[™^
K\Ë™]TÛÝ\˜ÙVÛ×Kš[XYÙ_KÙ]]TÛÝ\˜ÙN™[˜Ý[ÛŠJ^Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÙWJNÙ›ÜŠ˜\ˆÏLÜÏK›[™ÝÜÊÊÊ^Ý˜\ˆÏ]\ËœÛÝ\˜ÙVÜ×NÝ\Ë™]TÛÝ\˜ÙKœ\Ú
™]È
\ËVÜ×KËÚYËšZYÚ
J__KÙ]š[\Ž™[˜Ý[ÛŠJ^Ý˜\ˆÎÙ›ÜŠÏLÜÏ\ËœÛÝ\˜ÙK›[™ÝÜÊÊÊ]\ËœÛÝ\˜ÙVÜ×KœÙ]š[\ŠJNÙ›ÜŠÏLÜÏ\Ë™]TÛÝ\˜ÙK›[™ÝÜÊÊÊ]\Ë™]TÛÝ\˜ÙVÜ×KœÙ]š[\ŠJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý˜\ˆKÏ]\ËœÛÝ\˜ÙKÏ]\Ë™]TÛÝ\˜ÙNÙ›ÜŠOLÙOË›[™ÝÙJÊÊ\ÖÙWI‰œÖÙWK™\Ý›ÞJ
NÙ›ÜŠOLÙOË›[™ÝÙJÊÊ[ÖÙWI‰›ÖÙWK™\Ý›ÞJ
NÙ›ÜŠ˜\ˆH[ˆ\Ë™œ˜[Y\Ê^Ý˜\ˆO]\Ë™œ˜[Y\ÖÚWNØI‰˜K™\Ý›ÞJ
_]\ËœÛÝ\˜ÙOV×K\Ë™]TÛÝ\˜ÙOV×K\Ë™œ˜[Y\Ï^ßK\Ë›X[˜YÙ\‹œ™[[Ý™RÙ^J\ËšÙ^JK\Ë›X[˜YÙ\[[_JNÜ™^ÜÏ[ŸJKMÌLÌŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLNJKÏ]
MÌÎŠK]
ÍNJK]
NÊK]
M
KO]
LÌŒ
KÏ]
LÎLŠKÏ]
ŽMŠKO]
ÌÊKO]
ÊK]
NMN
K]
ÍLMM
KO]
MÌJK]
LŒLŠKO]
ŒLÌJK]
ÎJKÏ]
ÎLŒÍÊKO[™]È
Ñ^[™ÎœË[š]X[^™N™[˜Ý[ÛŠÊ^ÜË˜Ø[
\ÊK\Ë™Ø[YOPË\Ë›˜[YOH•^\™SX[˜YÙ\ˆ‹\Ë›\Ý^ßK\Ë—Ý[\Ø[˜\ÏY˜Ü™X]L‘
\ÊK\Ë—Ý[\ÛÛ^]\Ë—Ý[\Ø[˜\Ë™Ù]ÛÛ^
Œ™‹ÝÚ[™XYœ™\]Y[NˆLJK\Ë—Ü[™[™ÏL\ËœÝ[\\ËœÝ[\Ü›Ü[™]È\ËœÚ[[Ø\›š[™ÜÏHLKË™]™[Ë›Û˜ÙJK“ÓÕ\Ë˜›ÛÝ\Ê_K›ÛÝ™[˜Ý[ÛŠ
^Ý\Ë—Ü[™[™ÏLË\Ë›ÛŠË“ÐQ\Ë\]T[™[™Ë\ÊK\Ë›ÛŠË‘T”“Ô‹\Ë\]T[™[™Ë\ÊNÝ˜\ˆ]\Ë™Ø[YK˜ÛÛ™šYÎÕ™Y˜][[XYÙHOO[[	‰\Ë˜Y˜\ÙM
—×ÑQUS‹™Y˜][[XYÙJK›Z\ÜÚ[™Ò[XYÙHOO[[	‰\Ë˜Y˜\ÙM
—×ÓRTÔÒS‘È‹›Z\ÜÚ[™Ò[XYÙJKÚ]R[XYÙHOO[[	‰\Ë˜Y˜\ÙM
—×ÕÒUH‹Ú]R[XYÙJK\Ë™Ø[YKœ™[™\™\‰‰\Ë™Ø[YKœ™[™\™\‹™Û	‰\Ë˜YZ[\œ˜^J—×Ó“Ô“PS‹™]ÈZ[\œ˜^JÌLËLËMKMWJKKJK\Ë™Ø[YK™]™[Ë›Û˜ÙJK‘TÕ“ÖK\Ë™\Ý›ÞK\ÊK\Ë™Ø[YK™]™[Ë›Û˜ÙJK”ÖTÕSWÔ‘PQK[˜Ý[ÛŠÊ^Ý\ËœÝ[\[™]ÈJÊKœÙ]ÜšYÚ[Š
_K\Ê_K\]T[™[™Î™[˜Ý[ÛŠ
^Ý\Ë—Ü[™[™ËKK\Ë—Ü[™[™ÏOOL	‰Š\Ë›Ù™ŠË“ÐQ
K\Ë›Ù™ŠË‘T”“ÔŠK\Ë™[Z]
Ë”‘PQJJ_KÚXÚÒÙ^N™[˜Ý[ÛŠ
^Ü™]\›ˆU\[ÙˆOHœÝš[™ÈŸ\Ë™^\ÝÊ
OÊ\ËœÚ[[Ø\›š[™ÜßÛÛœÛÛK™\œ›ÜŠ•^\™HÙ^H[™XYH[ˆ\ÙNˆŠÕ
KLJNˆLK™[[Ý™N™[˜Ý[ÛŠ
^ÚYŠ\[ÙˆOHœÝš[™ÈŠZYŠ\Ë™^\ÝÊ
JU]\Ë™Ù]

NÙ[ÙH™]\›ˆ\ËœÚ[[Ø\›š[™ÜßÛÛœÛÛKØ\›Š“›È^\™H›Ý[™X]Ú[™ÈÙ^NˆŠÕ
K\ÎÝ˜\ˆÏUšÙ^NÜ™]\›ˆ\Ë›\Ýš\ÓÝÛ”›Ü\JÊI‰Š™\Ý›ÞJ
K\Ë™[Z]
Ë”‘SSÕ‘KÊK\Ë™[Z]
Ë”‘SSÕ‘WÒÑVJÐÊJK\ßK™[[Ý™RÙ^N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›\Ýš\ÓÝÛ”›Ü\J
I‰™[]H\Ë›\ÝÕK\ßKY˜\ÙM™[˜Ý[ÛŠÊ^ÚYŠ\Ë˜ÚXÚÒÙ^J
J^Ý˜\ˆO]\ËO[™]È[XYÙNÐK›Û™\œ›ÜY[˜Ý[ÛŠ
^ÑK™[Z]
Ë‘T”“Ô‹
_KK›Û›ØYY[˜Ý[ÛŠ
^Ý˜\ˆQK˜Ü™X]JJNÔ	‰ŠK’[XYÙJ
KK™[Z]
ËQ
KK™[Z]
ËQÒÑVJÕ
KK™[Z]
Ë“ÐQ
J_KKœÜ˜ÏPß\™]\›ˆ\ßKÙ]˜\ÙM™[˜Ý[ÛŠËKJ^ÑOOO]›ÚY	‰ŠOHš[XYÙKÜ™ÈŠKOOO]›ÚY	‰ŠOKŽLŠNÝ˜\ˆHˆ‹O]\Ë™Ù]œ˜[YJÊNÚYŠI‰ŠKœÛÝ\˜ÙKš\Ô™[™\•^\™_KœÛÝ\˜ÙKš\ÑÓ^\™JJ]\ËœÚ[[Ø\›š[™ÜßÛÛœÛÛKØ\›ŠØ[››ÝÙ]˜\ÙMœ›ÛHÙX‘Ó^\™HŠNÙ[ÙHYŠJ^Ý˜\ˆSK˜Ø[˜\Ñ]KY˜Ü™X]L‘
\Ë‹ÚY‹šZYÚ
KÏQ‹™Ù]ÛÛ^
Œ™‹ÝÚ[™XYœ™\]Y[NˆLJNÔ‹ÚYŒ	‰”‹šZYÚŒ	‰Ë™˜]Ò[XYÙJKœÛÝ\˜ÙKš[XYÙK‹ž‹žK‹ÚY‹šZYÚ‹ÚY‹šZYÚ
KQ‹Ñ]UT“
KJKœ™[[Ý™JŠ_\™]\›ˆKY[XYÙN™[˜Ý[ÛŠËJ^Ý˜\ˆO[[Ü™]\›ˆ\Ë˜ÚXÚÒÙ^J
I‰ŠO]\Ë˜Ü™X]JÊKK’[XYÙJK
KI‰KœÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJJK_KYÓ^\™N™[˜Ý[ÛŠÊ^Ý˜\ˆO[[ÚYŠ\Ë˜ÚXÚÒÙ^J
J^Ý˜\ˆOPËÚYPËšZYÚÑO]\Ë˜Ü™X]JËK
KK˜Y
—×ÐTÑH‹K
K\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJ_\™]\›ˆ_KYÛÛ\™\ÜÙY^\™N™[˜Ý[ÛŠËJ^Ý˜\ˆO[[ÚYŠ\Ë˜ÚXÚÒÙ^J
J^ÚYŠO]\Ë˜Ü™X]JÊKK˜Y
—×ÐTÑH‹ËÚYËšZYÚ
KJ^Ý˜\ˆY[˜Ý[ÛŠ‹‹Ê^Ð\œ˜^Kš\Ð\œ˜^JË^\™\Ê_\œ˜^Kš\Ð\œ˜^JË™œ˜[Y\ÊOÛK’”ÓÓ\œ˜^J‹‹ÊN›K’”ÓÓ’\Ú
‹‹Ê_NÚYŠ\œ˜^Kš\Ð\œ˜^JJJY›ÜŠ˜\ˆOLÓOK›[™ÝÓJÊÊT
KKVÓWJNÙ[ÙH
KJ_]\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJ_\™]\›ˆ_KY™[™\•^\™N™[˜Ý[ÛŠÊ^Ý˜\ˆO[[Ü™]\›ˆ\Ë˜ÚXÚÒÙ^J
I‰ŠO]\Ë˜Ü™X]JÊKK˜Y
—×ÐTÑH‹ËÚYËšZYÚ
K\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJJK_KÙ[™\˜]N™[˜Ý[ÛŠÊ^ÚYŠ\Ë˜ÚXÚÒÙ^J
J^Ý˜\ˆOY˜Ü™X]J\ËKJNÜ™]\›ˆË˜Ø[˜\ÏQK
ÊK\Ë˜YØ[˜\ÊJ_Y[ÙH™]\›ˆ[KÜ™X]PØ[˜\Î™[˜Ý[ÛŠËJ^ÚYŠÏOO]›ÚY	‰ŠÏLMŠKOOO]›ÚY	‰ŠOLMŠK\Ë˜ÚXÚÒÙ^J
J^Ý˜\ˆOY˜Ü™X]J\ËËK‹ÐS•TËL
NÜ™]\›ˆ\Ë˜YØ[˜\ÊJ_\™]\›ˆ[KYØ[˜\Î™[˜Ý[ÛŠËJ^ÑOOO]›ÚY	‰ŠOHLJNÝ˜\ˆO[[Ü™]\›ˆOÐO[™]ÈÊ\ËËËÚYËšZYÚ
N\Ë˜ÚXÚÒÙ^J
I‰ŠO[™]ÈÊ\ËËËÚYËšZYÚ
K\Ë›\ÝÕOPK\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJJK_KY[˜[ZXÕ^\™N™[˜Ý[ÛŠËJ^Ý˜\ˆO[[Ü™]\›ˆ\[ÙˆOHœÝš[™È‰‰ˆ]\Ë™^\ÝÊ
OÐO[™]ÈJ\ËËJNŠOUPKšÙ^JK\Ë˜ÚXÚÒÙ^J
OÊ\Ë›\ÝÕOPK\Ë™[Z]
ËQJK\Ë™[Z]
ËQÒÑVJÕJJNO[[_KY]\Î™[˜Ý[ÛŠËKJ^Ü™]\›ˆ\œ˜^Kš\Ð\œ˜^JK^\™\Ê_\œ˜^Kš\Ð\œ˜^JK™œ˜[Y\ÊOÝ\Ë˜Y]\Ò”ÓÓ\œ˜^JËKJN\Ë˜Y]\Ò”ÓÓ’\Ú
ËKJ_KY]\Ò”ÓÓ\œ˜^N™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[ÚYŠÈ[œÝ[˜Ù[ÙˆÏÊPËšÙ^KPÊN\Ë˜ÚXÚÒÙ^J
I‰Š]\Ë˜Ü™X]JÊJK
^ÚYŠ\œ˜^Kš\Ð\œ˜^JJJY›ÜŠ˜\ˆOQK›[™ÝOOLKLÔœÛÝ\˜ÙK›[™ÝÔŠÊÊ^Ý˜\ˆSOÑVÌN‘VÔ—NÛK’”ÓÓ\œ˜^J‹Š_Y[ÙHK’”ÓÓ\œ˜^JJNÐI‰”œÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
_\™]\›ˆKY]\Ò”ÓÓ’\Ú™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[ÚYŠÈ[œÝ[˜Ù[ÙˆÏÊPËšÙ^KPÊN\Ë˜ÚXÚÒÙ^J
I‰Š]\Ë˜Ü™X]JÊJK
^ÚYŠ\œ˜^Kš\Ð\œ˜^JJJY›ÜŠ˜\ˆOLÓOK›[™ÝÓJÊÊ[K’”ÓÓ’\Ú
KVÓWJNÙ[ÙHK’”ÓÓ’\Ú
JNÐI‰”œÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
_\™]\›ˆKY]\ÖS™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[Ü™]\›ˆÈ[œÝ[˜Ù[ÙˆÏÊPËšÙ^KPÊN\Ë˜ÚXÚÒÙ^J
I‰Š]\Ë˜Ü™X]JÊJK	‰ŠK]\ÖS
JKI‰”œÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
JKKY[š]P]\Î™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[Ü™]\›ˆÈ[œÝ[˜Ù[ÙˆÏÊPËšÙ^KPÊN\Ë˜ÚXÚÒÙ^J
I‰Š]\Ë˜Ü™X]JÊJK	‰ŠK•[š]VPSS
JKI‰”œÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
JKKYÜš]TÚY]™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[ÚYŠÈ[œÝ[˜Ù[ÙˆÏÊPËšÙ^KPÊN\Ë˜ÚXÚÒÙ^J
I‰Š]\Ë˜Ü™X]JÊJK
^Ý˜\ˆOTœÛÝ\˜ÙVÌKÚYTœÛÝ\˜ÙVÌKšZYÚÛK”Üš]TÚY]
K‹JKI‰”œÙ]]TÛÝ\˜ÙJJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
_\™]\›ˆKYÜš]TÚY]œ›ÛP]\Î™[˜Ý[ÛŠÊ^ÚYŠ]\Ë˜ÚXÚÒÙ^J
J\™]\›ˆ[Ý˜\ˆOYŠË˜]\È‹[
KOYŠË™œ˜[YH‹[
NÚYŠJQ_PJJ^Ý˜\ˆ]\Ë™Ù]
JKOT™Ù]
JNÚYŠJ^Ý˜\ˆSKœÛÝ\˜ÙKš[XYÙNÔŸ
SKœÛÝ\˜ÙK™Û^\™JNÝ˜\ˆ]\Ë˜Ü™X]JŠNÜ™]\›ˆKš[[YYÛK”Üš]TÚY]œ›ÛP]\Ê‹KÊN›K”Üš]TÚY]
‹K˜Ý]K˜Ý]KK˜Ý]ÚYK˜Ý]ZYÚÊK\Ë™[Z]
ËQŠK\Ë™[Z]
ËQÒÑVJÕŠKŸ__KYZ[\œ˜^N™[˜Ý[ÛŠËKJ^ÚYŠ]\Ë˜ÚXÚÒÙ^J
_Ë›[™ÝÍOOQJJ\™]\›ˆ[Ý˜\ˆ]\Ë˜Ü™X]JËKJNÜ™]\›ˆ˜Y
—×ÐTÑH‹KJK\Ë™[Z]
ËQ
K\Ë™[Z]
ËQÒÑVJÕ
KKÜ™X]N™[˜Ý[ÛŠËKJ^Ý˜\ˆ[[Ü™]\›ˆ\Ë˜ÚXÚÒÙ^J
I‰Š[™]ÈÊ\ËËKJK\Ë›\ÝÕOT
KK^\ÝÎ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›\Ýš\ÓÝÛ”›Ü\J
_KÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆOO]›ÚY	‰ŠH—×ÑQUSŠK\Ë›\ÝÕOÝ\Ë›\ÝÕN•[œÝ[˜Ù[ÙˆÏÕ•[œÝ[˜Ù[ÙˆOÕ^\™N\Ë›\Ý—×ÓRTÔÒS‘ßKÛÛ™Qœ˜[YN™[˜Ý[ÛŠÊ^ÚYŠ\Ë›\ÝÕJ\™]\›ˆ\Ë›\ÝÕK™Ù]
ÊK˜ÛÛ™J
_KÙ]œ˜[YN™[˜Ý[ÛŠÊ^ÚYŠ\Ë›\ÝÕJ\™]\›ˆ\Ë›\ÝÕK™Ù]
Ê_K\œÙQœ˜[YN™[˜Ý[ÛŠ
^ÚYŠ
^ÚYŠ\[ÙˆOHœÝš[™ÈŠ\™]\›ˆ\Ë™Ù]œ˜[YJ
NÚYŠ\œ˜^Kš\Ð\œ˜^J
I‰•›[™ÝOOLŠ\™]\›ˆ\Ë™Ù]œ˜[YJÌKÌWJNÚYŠŠ
J\™]\›ˆ\Ë™Ù]œ˜[YJšÙ^K™œ˜[YJNÚYŠ[œÝ[˜Ù[ÙˆÊ\™]\›ˆ™Ù]

NÚYŠ[œÝ[˜Ù[ÙˆJ\™]\›ˆY[ÙH™]\›ŸKÙ]^\™RÙ^\Î™[˜Ý[ÛŠ
^Ý˜\ˆV×NÙ›ÜŠ˜\ˆÈ[ˆ\Ë›\Ý
PÈOOH—×ÑQUS‰‰ÈOOH—×ÓRTÔÒS‘È‰‰ÈOOH—×ÕÒUH‰‰ÈOOH—×Ó“Ô“PS‰‰•œ\Ú
ÊNÜ™]\›ˆKÙ]^[™[˜Ý[ÛŠËKJ^Ý˜\ˆ]\Ë™Ù]œ˜[YJKJNÚYŠ
^ÕOTžËOTžNÝ˜\ˆOT™]K˜Ý]ÚYŠ
ÏSKžÊÏSKžKSKž	‰•Kœ‰‰ÏSKžI‰ÏK˜Š^Ý˜\ˆ]\Ë—Ý[\ÛÛ^Ô‹˜ÛX\”™XÝ
KJK‹™˜]Ò[XYÙJœÛÝ\˜ÙKš[XYÙKËKKKJNÝ˜\ˆT‹™Ù][XYÙQ]JKJNÜ™]\›ˆ™]ÈŠ‹™]VÌK‹™]VÌWK‹™]VÌ—K‹™]VÌ×J__\™]\›ˆ[KÙ]^[[N™[˜Ý[ÛŠËKJ^Ý˜\ˆ]\Ë™Ù]œ˜[YJKJNÚYŠ
^ÕOTžËOTžNÝ˜\ˆOT™]K˜Ý]ÚYŠ
ÏSKžÊÏSKžKSKž	‰•Kœ‰‰ÏSKžI‰ÏK˜Š^Ý˜\ˆ]\Ë—Ý[\ÛÛ^Ô‹˜ÛX\”™XÝ
KJK‹™˜]Ò[XYÙJœÛÝ\˜ÙKš[XYÙKËKKKJNÝ˜\ˆT‹™Ù][XYÙQ]JKJNÜ™]\›ˆ‹™]VÌ×__\™]\›ˆ[KÙ]^\™N™[˜Ý[ÛŠËJ^Ü™]\›ˆ\Ë›\ÝÐ×I‰Š^\™O]\Ë›\ÝÐ×K™œ˜[YOU^\™K™Ù]
JJKK™[˜[YU^\™N™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù]

NÜ™]\›ˆI‰•OOPÏÊKšÙ^OPË\Ë›\ÝÐ×OQK[]H\Ë›\ÝÕKL
NˆL_KXXÚ™[˜Ý[ÛŠÊ^Ù›ÜŠ˜\ˆOVÛ[KOLNÐO\™Ý[Y[Ë›[™ÝÐJÊÊQKœ\Ú
\™Ý[Y[ÖÐWJNÙ›ÜŠ˜\ˆ[ˆ\Ë›\Ý
QVÌO]\Ë›\ÝÔK˜\JËJ_K™\Ù]Ý[\™[˜Ý[ÛŠÊ^ÕOO]›ÚY	‰ŠLJKÏOO]›ÚY	‰ŠÏLMÍÍÌŒMJNÝ˜\ˆO]\ËœÝ[\Ü™]\›ˆKœÙ]Ü›Ü

KKœÙ]ÜÚ][ÛŠ
KKœÙ][™ÛJ
KKœÙ]ØØ[JJKKœÙ][J
KKœÙ][
ÊKKœÙ]^\™J—×ÕÒUHŠK_K\Ý›ÞN™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ[ˆ\Ë›\Ý
]\Ë›\ÝÕK™\Ý›ÞJ
NÝ\Ë›\Ý^ßK\ËœÝ[\™\Ý›ÞJ
K\Ë™Ø[YO[[\ËœÝ[\[[œ™[[Ý™J\Ë—Ý[\Ø[˜\Ê__JNÜ™^ÜÏ^_JKLNÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLNJKÏ]
ÍNJK]
LÌ
K]
ŽMÎMJK]
ÍLJKO[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠËKKŠ^ÙOO]›ÚY	‰ŠHLJNÝ˜\ˆO[Ë›X[˜YÙ\‹™Ø[YNÝ\Ëœ™[™\™\]Kœ™[™\™\‹\Ë^\™O[Ë\ËœÛÝ\˜ÙOZK\Ëš[XYÙOZK˜ÛÛ\™\ÜÙYÛ[šK\Ë˜ÛÛ\™\ÜÚ[Û[ÛÜš]OZK˜ÛÛ\™\ÜÙYÚK™›Ü›X]›[\Ëœ™\ÛÛ][ÛLK\ËÚYX_K›˜]\˜[ÚYKšY[ÕÚYKÚY\ËšZYÚ[K›˜]\˜[ZYÚKšY[ÒZYÚKšZYÚ\ËœØØ[S[ÙO\‹‘QUS\Ëš\ÐØ[˜\ÏZH[œÝ[˜Ù[ÙˆSØ[˜\Ñ[[Y[\Ëš\ÕšY[Ï]Ú[™ÝËš\ÓÝÛ”›Ü\J’SšY[Ñ[[Y[ŠI‰šH[œÝ[˜Ù[ÙˆSšY[Ñ[[Y[\Ëš\Ô™[™\•^\™OZK\OOOH”™[™\•^\™HŸK\OOOH‘[˜[ZXÕ^\™H‹\Ëš\ÑÓ^\™OZH[œÝ[˜Ù[Ùˆ‹\Ëš\ÔÝÙ\“ÙŒZ
\ËÚY\ËšZYÚ
K\Ë™Û^\™O[[\Ë™›\OY‹\Ëš[š]
J_K[š]™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ëœ™[™\™\ŽÚYŠÊ^Ý˜\ˆO]\ËœÛÝ\˜ÙNÚYŠË™Û
^Ý˜\ˆO]\Ëš[XYÙK]\Ë™›\K]\ËÚYO]\ËšZYÚ]\ËœØØ[S[ÙNÝ\Ëš\ÐØ[˜\ÏÝ\Ë™Û^\™O[Ë˜Ü™X]PØ[˜\Õ^\™JKLK
N\Ëš\ÕšY[ÏÝ\Ë™Û^\™O[Ë˜Ü™X]UšY[Õ^\™JKLK
N\Ëš\Ô™[™\•^\™OÝ\Ë™Û^\™O[Ë˜Ü™X]U^\™Qœ›ÛTÛÝ\˜ÙJ[‹KŠN\Ëš\ÑÓ^\™OÝ\Ë™Û^\™OZN\Ë˜ÛÛ\™\ÜÚ[Û[ÛÜš]OÝ\Ë™Û^\™O[Ë˜Ü™X]U^\™Qœ›ÛTÛÝ\˜ÙJK›ÚY›ÚYŠNšH[œÝ[˜Ù[ÙˆZ[\œ˜^OÝ\Ë™Û^\™O[Ë˜Ü™X]UZ[\œ˜^U^\™JK‹KŠN\Ë™Û^\™O[Ë˜Ü™X]U^\™Qœ›ÛTÛÝ\˜ÙJK‹KŠ_Y[ÙH\Ëš\Ô™[™\•^\™I‰Š\Ëš[XYÙOZK˜Ø[˜\Ê_\Ë˜ÛÛ™šYË˜[X[X\ß\ËœÙ]š[\ŠJ_KÙ]š[\Ž™[˜Ý[ÛŠÊ^Ý\Ëœ™[™\™\‰‰\Ëœ™[™\™\‹™Û	‰\Ëœ™[™\™\‹œÙ]^\™Qš[\Š\Ë™Û^\™KÊK\ËœØØ[S[ÙO\ßKÙ]›\N™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KÏOO]\Ë™›\OÝ\ÎŠ\Ë™›\O\Ë\Ë\]J
K\Ê_K\]N™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ëœ™[™\™\‹Ï]\Ëš[XYÙKO]\Ë™›\KO\Ë™ÛØI‰\Ëš\ÐØ[˜\ÏÜË\]PØ[˜\Õ^\™JË\Ë™Û^\™KJN˜I‰\Ëš\ÕšY[É‰œË\]UšY[Õ^\™JË\Ë™Û^\™KJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë™Û^\™I‰\Ëœ™[™\™\‹™[]U^\™J\Ë™Û^\™JK\Ëš\ÐØ[˜\É‰™œ™[[Ý™J\Ëš[XYÙJK\Ëœ™[™\™\[[\Ë^\™O[[\ËœÛÝ\˜ÙO[[\Ëš[XYÙO[[\Ë™Û^\™O[[_JNÜ™^ÜÏY_JKNMÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏ^ÓS‘PTŽŒ‘PT‘TÕŒ_NÜ™^ÜÏTßJKLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜Y^\™HŸJKŒÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆØ[[YBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜Y^\™KHŸJKMLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›Û™\œ›ÜˆŸJKŽLNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›Û›ØYŸJKÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™XYHŸJKMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™[[Ý™]^\™HŸJKÌÎNŠOžËÊŠ‚ˆ
ˆ]]ÜˆØ[[YBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™[[Ý™]^\™KHŸJKŽMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐQ
LÎ
KQÒÑVN
ŒÍŠKT”“ÔŽ
MLJKÐQ
ŽLNJK‘PQN
Î
K‘SSÕ‘N
MJK‘SSÕ‘WÒÑVN
ÌÎJ__JKÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLŽLJKÏ]
NMÌÊK^ÐØ[˜\Õ^\™N
MÌÎŠK[˜[ZXÕ^\™N
LÌŒ
K]™[Î
ŽMŠKš[\“[ÙN˜Ëœ˜[YN
ÌÊK\œÙ\œÎ
ŒLÌJK^\™N
ÎLŒÍÊK^\™SX[˜YÙ\Ž
MÌLÌ
K^\™TÛÝ\˜ÙN
LNÍŠ_NÚY
LKÊK™^ÜÏZJKNLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠXË™Ù][[Y[ÐžUYÓ˜[YJ•^\™P]\ÈŠJ^ØÛÛœÛÛKØ\›Š’[˜[Y^\™H]\ÈSÚ]™[ˆŠNÜ™]\›Ÿ]˜\ˆ]œÛÝ\˜ÙVÙNÝ˜Y
—×ÐTÑH‹ÚYšZYÚ
NÙ›ÜŠ˜\ˆXË™Ù][[Y[ÐžUYÓ˜[YJ”ÝX•^\™HŠK‹OLÙO‹›[™ÝÙJÊÊ^Ý˜\ˆÏ\–ÙWK˜]šX]\ËÏ\Ë›˜[YK˜[YKO\\œÙR[
Ëž˜[YKL
KO\\œÙR[
ËžK˜[YKL
K\\œÙR[
ËÚY˜[YKL
K\\œÙR[
ËšZYÚ˜[YKL
NÚYŠ]˜Y
ËKKŠKË™œ˜[YV
^Ý˜\ˆOSX]˜XœÊ\œÙR[
Ë™œ˜[YV˜[YKL
JKSX]˜XœÊ\œÙR[
Ë™œ˜[YVK˜[YKL
JKO\\œÙR[
Ë™œ˜[YUÚY˜[YKL
K\\œÙR[
Ë™œ˜[YRZYÚ˜[YKL
NÛ‹œÙ]š[J‹K‹K
__\™]\›ˆNÜ™^ÜÏTßJKÌŽLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]œÛÝ\˜ÙVÙNÜ™]\›ˆ˜Y
—×ÐTÑH‹ËÚYËšZYÚ
KNÜ™^ÜÏTßJKÌŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]œÛÝ\˜ÙVÙNÜ™]\›ˆ˜Y
—×ÐTÑH‹ËÚYËšZYÚ
KNÜ™^ÜÏTßJKÎMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÎŠKÏY[˜Ý[ÛŠ‹Š^ÚYŠ[‹™œ˜[Y\É‰ˆ[‹^\™\Ê^ØÛÛœÛÛKØ\›Š’[˜[Y^\™H]\È”ÓÓˆ\œ˜^HŠNÜ™]\›Ÿ]˜\ˆOZœÛÝ\˜ÙVÜ—NÚ˜Y
—×ÐTÑH‹‹KÚYKšZYÚ
NÙ›ÜŠ˜\ˆÏP\œ˜^Kš\Ð\œ˜^J‹^\™\ÊOÛ‹^\™\ÖÜ—K™œ˜[Y\Î›‹™œ˜[Y\ËËOLÚOË›[™ÝÚJÊÊ^Ý˜\ˆO\ÖÚWNÚYŠÏZ˜Y
K™š[[˜[YK‹K™œ˜[YKžK™œ˜[YKžKK™œ˜[YKËK™œ˜[YKš
K[Ê^ØÛÛœÛÛKØ\›Š’[˜[Y]\ÈœÛÛ‹œ˜[YH[™XYH^\ÝÎˆŠØK™š[[˜[YJNØÛÛ[Y_XKš[[YY	‰›ËœÙ]š[JKœÛÝ\˜ÙTÚ^™KËKœÛÝ\˜ÙTÚ^™KšKœÜš]TÛÝ\˜ÙTÚ^™KžKœÜš]TÛÝ\˜ÙTÚ^™KžKKœÜš]TÛÝ\˜ÙTÚ^™KËKœÜš]TÛÝ\˜ÙTÚ^™Kš
KKœ›Ý]Y	‰ŠËœ›Ý]YHLË\]UUœÒ[™\Y

JNÝ˜\ˆXK˜[˜ÚÜŸKœ]›ÝÛ	‰ŠË˜Ý\ÝÛT]›ÝHLËœ]›Ý[žËœ]›ÝO[žJKKœØØ[NP›Ü™\œÉ‰›ËœÙ]ØØ[NJKœØØ[NP›Ü™\œËžKœØØ[NP›Ü™\œËžKKœØØ[NP›Ü™\œËËKœØØ[NP›Ü™\œËš
KË˜Ý\ÝÛQ]OY
J_Y›ÜŠ˜\ˆˆ[ˆŠYˆOOH™œ˜[Y\È‰‰Š\œ˜^Kš\Ð\œ˜^J–Ù—JOÚ˜Ý\ÝÛQ]VÙ—O[–Ù—KœÛXÙJ
Nš˜Ý\ÝÛQ]VÙ—O[–Ù—JNÜ™]\›ˆNÜ™^ÜÏXßJKÎMÌLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÎŠKÏY[˜Ý[ÛŠ‹Š^ÚYŠ[‹™œ˜[Y\Ê^ØÛÛœÛÛKØ\›Š’[˜[Y^\™H]\È”ÓÓˆ\ÚÚ]™[‹Z\ÜÚ[™È	Ùœ˜[Y\ÉÈØš™XÝŠNÜ™]\›Ÿ]˜\ˆOZœÛÝ\˜ÙVÜ—NÚ˜Y
—×ÐTÑH‹‹KÚYKšZYÚ
NÝ˜\ˆÏ[‹™œ˜[Y\ËÎÙ›ÜŠ˜\ˆH[ˆÊZYŠËš\ÓÝÛ”›Ü\JJJ^Ý˜\ˆO\ÖÚWNÚYŠÏZ˜Y
K‹K™œ˜[YKžK™œ˜[YKžKK™œ˜[YKËK™œ˜[YKš
K[Ê^ØÛÛœÛÛKØ\›Š’[˜[Y]\ÈœÛÛ‹œ˜[YH[™XYH^\ÝÎˆŠÚJNØÛÛ[Y_XKš[[YY	‰›ËœÙ]š[JKœÛÝ\˜ÙTÚ^™KËKœÛÝ\˜ÙTÚ^™KšKœÜš]TÛÝ\˜ÙTÚ^™KžKœÜš]TÛÝ\˜ÙTÚ^™KžKKœÜš]TÛÝ\˜ÙTÚ^™KËKœÜš]TÛÝ\˜ÙTÚ^™Kš
KKœ›Ý]Y	‰ŠËœ›Ý]YHLË\]UUœÒ[™\Y

JNÝ˜\ˆXK˜[˜ÚÜŸKœ]›ÝÛ	‰ŠË˜Ý\ÝÛT]›ÝHLËœ]›Ý[žËœ]›ÝO[žJKKœØØ[NP›Ü™\œÉ‰›ËœÙ]ØØ[NJKœØØ[NP›Ü™\œËžKœØØ[NP›Ü™\œËžKKœØØ[NP›Ü™\œËËKœØØ[NP›Ü™\œËš
KË˜Ý\ÝÛQ]OY
J_Y›ÜŠ˜\ˆˆ[ˆŠYˆOOH™œ˜[Y\È‰‰Š\œ˜^Kš\Ð\œ˜^J–Ù—JOÚ˜Ý\ÝÛQ]VÙ—O[–Ù—KœÛXÙJ
Nš˜Ý\ÝÛQ]VÙ—O[–Ù—JNÜ™]\›ˆNÜ™^ÜÏXßJKÌMÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒŒHÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆVÌMÌKÍKÌ‹KKNËLËL‹LKË[™]ÈZ[\œ˜^JLŠNÙ›ÜŠÏLØÏ›[™ÝØÊÊÊZYŠØ×HOOYØ×J^ØÛÛœÛÛKØ\›Š’Õ\œÙ\ˆH[˜[Yš[H›Ü›X]ŠNÜ™]\›Ÿ]˜\ˆUZ[Ì\œ˜^K–UT×ÔT—ÑSSQS•[™]È]UšY]ÊL‹LÊœŠKO[‹™Ù]Z[ÌŠL
OOOMÌÌNNKÏ[‹™Ù]Z[ÌŠJœ‹JNÚYŠÈOOL
^ØÛÛœÛÛKØ\›Š’Õ\œÙ\ˆHÛ›HÛÛ\™\ÜÙY›Ü›X]ÈÝ\ÜYŠNÜ™]\›Ÿ]˜\ˆÏ[‹™Ù]Z[ÌŠ
œ‹JKO[‹™Ù]Z[ÌŠŠœ‹JKO[‹™Ù]Z[ÌŠÊœ‹JKSX]›X^
K‹™Ù]Z[ÌŠLJœ‹JJK[‹™Ù]Z[ÌŠLŠœ‹JKO[™]È\œ˜^J
KM
Ù‹OZKXNÙ›ÜŠÏLØÏØÊÊÊ^Ý˜\ˆÏ[™]È[Ì\œ˜^J‹JVÌNÝŠÏMVØ×O^Ù]N›™]ÈZ[\œ˜^J‹ÊKÚY›KZYÚžKOSX]›X^
KOŒJKSX]›X^
KŒJKŠÏYß\™]\›žÛZ\X\ÎKÚYšKZYÚ˜K[\›˜[›Ü›X]›ËÛÛ\™\ÜÙYˆLÙ[™\˜]SZ\X\ˆL__NÜ™^ÜÏTßJKŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒŒHÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ù[˜Ý[ÛˆÊËKKK‹Š^Ü™]\›ˆOO]›ÚY	‰ŠLMŠKX]™›ÛÜŠ
ÊÐJKÓJJ“X]™›ÛÜŠ
JÔ
KÔŠJ‘ŸY[˜Ý[Ûˆ
ËJ^Ü™]\›ˆÏSX]›X^
ËMŠKOSX]›X^
K
KÊ‘KÍY[˜Ý[Ûˆ
ËJ^Ü™]\›ˆÏSX]›X^
Ë
KOSX]›X^
K
KÊ‘KÌŸY[˜Ý[ÛˆÊËJ^Ü™]\›ˆX]˜ÙZ[
ËÍ
J“X]˜ÙZ[
KÍ
JŒMŸY[˜Ý[Ûˆ
ËJ^Ü™]\›ˆÊËKËË
_Y[˜Ý[ÛˆŠËJ^Ü™]\›ˆÊËKËË
_Y[˜Ý[ÛˆŠËJ^Ü™]\›ˆÊËKËK
_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆÊËKKJ_Y[˜Ý[ÛˆÊËJ^Ü™]\›ˆÊËKK‹J_Y[˜Ý[ÛˆÊËJ^Ü™]\›ˆÊËKKK‹Š_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆÊËKËJ_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆÊËKËKŠ_Y[˜Ý[Ûˆ
ËJ^Ü™]\›ˆÊËKËË
_Y[˜Ý[ÛˆŠËJ^Ü™]\›ˆÊËKKLJ_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆÊËKKKLŠ_Y[˜Ý[ÛˆŠËJ^Ü™]\›ˆÊËKKËL
_Y[˜Ý[ÛˆJËJ^Ü™]\›ˆÊËKKKLL
_Y[˜Ý[Ûˆ
ËJ^Ü™]\›ˆÊËKLKKL‹L
_Y[˜Ý[ÛˆÊËJ^Ü™]\›ˆÊËKLKLKL‹LŠ_]˜\ˆO^ÌžÜÚ^™Q[˜ÎÛ›Ü›X]–ÌÍNW_KNžÜÚ^™Q[˜ÎÛ›Ü›X]–ÌÍN×_KŽžÜÚ^™Q[˜Î™Û›Ü›X]–ÌÍN_KÎžÜÚ^™Q[˜Î™Û›Ü›X]–ÌÍN—_KŽžÜÚ^™Q[˜ÎšÛ›Ü›X]–ÌÍŒNM—_KÎžÜÚ^™Q[˜ÎšÛ›Ü›X]–ÌÌÍÍÍ‹ÍNLM—_KžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÌÍÍÍËÍNLM×_KNžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÌÍÍÎÍNLN_KLNžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÌÍÍÎKÍNLNW_KMžÜÚ^™Q[˜Î˜ËÛ›Ü›X]–ÌÍMÍMW_KMNžÜÚ^™Q[˜Î˜ËÛ›Ü›X]–ÌÍL‹ÍL×_KŒŽžÜÚ^™Q[˜ÎšÛ›Ü›X]–ÌÍÍL‹ÍÍL×_KŒÎžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÍÍM‹ÍÍM×_KžÜÚ^™Q[˜ÎšÛ›Ü›X]–ÌÍÍMÍÍMW_KNžÜÚ^™Q[˜ÎšÛ›Ü›X]–ÌÍÍ_KŽžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÍÍL_KÎžÜÚ^™Q[˜Îœ‹Û›Ü›X]–ÌÍÎÍÎ_KŽžÜÚ^™Q[˜Î›‹Û›Ü›X]–ÌÍÎKÍÎW_KŽNžÜÚ^™Q[˜Î™KÛ›Ü›X]–ÌÍÎLÍÎ—_KÌžÜÚ^™Q[˜ÎœËÛ›Ü›X]–ÌÍÎLKÍÎ×_KÌNžÜÚ^™Q[˜Î›ËÛ›Ü›X]–ÌÍÎL‹ÍÎ_KÌŽžÜÚ^™Q[˜ÎšKÛ›Ü›X]–ÌÍÎLËÍÎW_KÌÎžÜÚ^™Q[˜Î˜KÛ›Ü›X]–ÌÍÎMÍÎ—_KÍžÜÚ^™Q[˜Î›Û›Ü›X]–ÌÍÎMKÍÎ×_KÍNžÜÚ^™Q[˜Î™‹Û›Ü›X]–ÌÍÎM‹ÍÎ_KÍŽžÜÚ^™Q[˜ÎKÛ›Ü›X]–ÌÍÎMËÍÎW_KÍÎžÜÚ^™Q[˜Î‹Û›Ü›X]–ÌÍÎNÍÎL_KÎžÜÚ^™Q[˜Î›KÛ›Ü›X]–ÌÍÎNKÍÎLW_KÎNžÜÚ^™Q[˜ÎžÛ›Ü›X]–ÌÍÎŒÍÎL—_KžÜÚ^™Q[˜Î™ËÛ›Ü›X]–ÌÍÎŒKÍÎL×__KY[˜Ý[ÛŠÊ^Ù›ÜŠ˜\ˆO[™]ÈZ[Ì\œ˜^JËLÊKOQVÌKPOOOMMMÌÍŽM‹OTÑVÌ—N‘VÌ×KQVÍK^VÓWK™Û›Ü›X]Ô—KÏ^VÓWKœÚ^™Q[˜ËOQVÌLWKOQVÍ×KQVÍ—KMLŠÑVÌL—K[™]ÈZ[\œ˜^JË
K[™]È\œ˜^JJKÏLÏUKS‹LÖNÖ
ÊÊ^Ý˜\ˆ]ÊËŠNÓÖO^Ù]N›™]ÈZ[\œ˜^J‹˜Y™™\‹‹˜ž]SÙ™œÙ]
ÑËŠKÚY“ËZYÚžŸKÏSX]›X^
KÏŒJKSX]›X^
KŒJKÊÏUŸ\™]\›žÛZ\X\Î“ÚY•KZYÚ“‹[\›˜[›Ü›X]‘‹ÛÛ\™\ÜÙYˆLÙ[™\˜]SZ\X\ˆL__NÜ™^ÜÏUJKÍMMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏY[˜Ý[ÛŠ‹‹KËËJ^Ý˜\ˆOY
K™œ˜[YUÚY‹[
KY
K™œ˜[YRZYÚ‹JNÚYŠOOO[[
]›ÝÈ™]È\œ›ÜŠ•^\™SX[˜YÙ\‹”Üš]TÚY]ˆ[˜[Yœ˜[YUÚYÚ]™[‹ˆŠNÝ˜\ˆZœÛÝ\˜ÙVÜ—NÚ˜Y
—×ÐTÑH‹‹‹ÚY‹šZYÚ
NÝ˜\ˆOY
KœÝ\œ˜[YH‹
KY
K™[™œ˜[YH‹LJKOY
K›X\™Ú[ˆ‹
KY
KœÜXÚ[™È‹
KÏSX]™›ÛÜŠ
Ë[JÞ
KÊJÞ
JKOSX]™›ÛÜŠ
Ë[JÞ
KÊ
Þ
JKYÊžNÕOOL	‰˜ÛÛœÛÛKØ\›Š”Üš]TÚY]œ˜[YH[Y[œÚ[ÛœÈÚ[™\Ý[[ˆ™\›Èœ˜[Y\È›Üˆ^\™Nˆ‹šÙ^JK
O•OU
I‰ŠOL
KO	‰ŠOU
ÝJK
OOKL_•JI‰ŠU
NÙ›ÜŠ˜\ˆÏ[KO[KOLLOLLÔÔŠÊÊ^ÐOLLÝ˜\ˆPÊØKÏQJÛÑœÉ‰ŠOQ‹\ÊKÏ›É‰Š]Ë[ÊK]I‰”]‰‰Š˜Y
K‹ŠÐËJÑKKPKT
KJÊÊKÊÏXJÞÊØOœÉ‰ŠÏ[KJÏ[
Þ
_\™]\›ˆNÜ™^ÜÏXßJKÍLÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏY[˜Ý[ÛŠ‹Š^Ý˜\ˆOY
‹™œ˜[YUÚY‹[
KÏY
‹™œ˜[YRZYÚ‹JNÚYŠYJ]›ÝÈ™]È\œ›ÜŠ•^\™SX[˜YÙ\‹”Üš]TÚY]œ›ÛP]\Îˆ[˜[Yœ˜[YUÚYÚ]™[‹ˆŠNÝ˜\ˆÏZœÛÝ\˜ÙVÌNÚ˜Y
—×ÐTÑH‹ËÚYËšZYÚ
K
‹œÝ\œ˜[YH‹
K
‹™[™œ˜[YH‹LJNÙ›ÜŠ˜\ˆOY
‹›X\™Ú[ˆ‹
KOY
‹œÜXÚ[™È‹
K\‹˜Ý]\‹˜Ý]KO\‹˜Ý]ÚY\‹˜Ý]ZYÚO\‹œ™X[ÚY\‹œ™X[ZYÚÏSX]™›ÛÜŠ
KZJØJKÊJØJJKOSX]™›ÛÜŠ
ZJØJKÊÊØJJK\‹žÏYKUOYKJK]KU
KO\‹žK\ËPKO\ËJ]‹PJK‹ZKÏZKOLOLLÓNÓŠÊÊ^Ù›ÜŠ˜\ˆSOOLSOO^KLKLÓÎÓ
ÊÊ^Ý˜\ˆÏSOOLÏSOOYËLNÚYŠZ˜Y
KK
Ñ‹ŠÝËKÊKßßŠ^Ý˜\ˆQÏÕŒQÐNŒLLÑÉ‰ŠŠÏYKPÊKÉ‰ŠŠÏYKQJK	‰ŠŠÏ\ËT
K‰‰ŠŠÏ\ËSJNÝ˜\ˆYKU‹O\ËXŽÔ‹˜Ý]ÚYR‹˜Ý]ZYÚTK‹œÙ]š[JKË‹J_QŠÏXKÏÑŠÏPÎ“ÏÑŠÏQN‘ŠÏYKJÊßQZKÊÏXKÝÊÏTÝÊÏSNÊÏ\ß\™]\›ˆNÜ™^ÜÏXßJKŒMÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏLY[˜Ý[ÛŠË‹Š^Ý˜\ˆOTË[‹žK[‹šZYÚØË˜Y
‹‹žK‹ÚY‹šZYÚ
_KY[˜Ý[ÛŠËŠ^Ý˜\ˆXËœÛÝ\˜ÙVÚNØË˜Y
—×ÐTÑH‹‹ÚY‹šZYÚ
KÏ[‹šZYÚÙ›ÜŠ˜\ˆO\‹œÜ]
˜
KÏK×–ÈJŠH
JŠÊÊJÖÎˆJÊŠŠKËÏHˆ‹OHˆ‹O^ÞŒNŒÚYŒZYÚŒKLÛK›[™ÝÛ
ÊÊ^Ý˜\ˆYVÛK›X]Ú
ÊNÚYŠŠ^Ý˜\ˆOY–ÌWOOOH‹H‹Y–Ì—KOY–Ì×NÚYŠI‰ŠHOO[É‰Š
ËKJKÏZJKO^ÞŒNŒÚYŒZYÚŒJKOOH›˜[YHŠ^ÚO[NØÛÛ[Y_\ÝÚ]Ú
Š^ØØ\ÙHžŽ˜Ø\ÙHžHŽ˜Ø\ÙHÚYŽ˜Ø\ÙHšZYÚŽ˜VÝ—O\\œÙR[
KL
NØœ™XZß__\™]\›ˆHOO[É‰
ËKJKßNÜ™^ÜÏYJKMLŒŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]Üˆ™[ˆšXÚ\™È™[š˜[Z[™šXÚ\™ÐÛXZ[˜ÛÛO‚ˆ
ˆÛÜ\šYÚŒÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌ
KÏY[˜Ý[ÛŠÊ^Ù›ÜŠ˜\ˆO[Ë›Z\X\ËOLNØOK›[™ÝØJÊÊ^Ý˜\ˆZVØWKÚYZVØWKšZYÚÚYŠY
ŠJ\™]\›ˆÛÛœÛÛKØ\›Š“Z\]™[ŠØJÈˆ\È›ÝHÝÙ\‹[Ù‹]ÛÈÚ^™NˆŠÛ
ÈžŠÙŠKL_]˜\ˆO\ÖÛËš[\›˜[›Ü›X]NÜ™]\›ˆOÝJÊNŠÛÛœÛÛKØ\›Š“›È›Ü›X]ÚXÚÙ\ˆ›Ý[™›Üˆ[\›˜[›Ü›X]ŠÛËš[\›˜[›Ü›X]
È‹ˆ\ÜÝ[Z[™È˜[YˆŠKL
_NÙ[˜Ý[Ûˆ
Ê^Ù›ÜŠ˜\ˆO[Ë›Z\X\ËOLØOK›[™ÝØJÊÊ^Ý˜\ˆZVØWKÚYZVØWKšZYÚÚYŠ
JIMOOL
JIMOOL
\™]\›ˆÛÛœÛÛKØ\›Š”Ë‘ÕË[™ÌÕÈ[Y[œÚ[ÛœÈ]\Ý™HH][\HÙˆ^[Ë[™XXÚÝXØÙ\ÜÚ]™HZ\]™[]\Ý™H[ˆHÚ^™HÙˆH™]š[Ý\È]™[›Ý[™YÝÛ‹ˆZ\]™[ŠØJÈˆ\ÈŠÛ
ÈžŠÙŠKL_\™]\›ˆLY[˜Ý[ÛˆŠ
^Ü™]\›ˆLY[˜Ý[ÛˆŠÊ^Ý˜\ˆO[Ë›Z\X\ËOZVÌNÜ™]\›ˆ
KÚYKšZYÚ
OÈLŠÛÛœÛÛKØ\›Š””•È˜\ÙH[Y[œÚ[ÛœÈ]\Ý™HÝÙ\ˆÙˆÛËˆ˜\ÙH]™[\ÈŠØKÚY
ÈžŠØKšZYÚ
KLJ_Y[˜Ý[ÛˆJÊ^Ý˜\ˆO[Ë›Z\X\ËOZVÌNÜ™]\›ˆKÚY	MOOLKšZYÚ	MOOLÊÛÛœÛÛKØ\›Š”ÌÕÈÔ‘Ðˆ˜\ÙH[Y[œÚ[ÛœÈ]\Ý™HH][\HÙˆ^[Ëˆ˜\ÙH]™[\ÈŠØKÚY
ÈžŠØKšZYÚ
Èˆ^[ÈŠKLJNˆL]˜\ˆÏ^ÌÍÍœ‹ÍÍNœ‹ÍÍLœ‹ÍÍLNœ‹ÍÍLŽœ‹ÍÍLÎœ‹ÍÍMœ‹ÍÍMNœ‹ÍÍMŽœ‹ÍÍMÎœ‹ÍŒNMŽœ‹ÍÎœ‹ÍÎNœ‹ÍÎLœ‹ÍÎLNœ‹ÍÎLŽœ‹ÍÎLÎœ‹ÍÎMœ‹ÍÎMNœ‹ÍÎMŽœ‹ÍÎMÎœ‹ÍÎNœ‹ÍÎNNœ‹ÍÎŒœ‹ÍÎŒNœ‹ÍÎœ‹ÍÎNœ‹ÍÎŽœ‹ÍÎÎœ‹ÍÎœ‹ÍÎNœ‹ÍÎŽœ‹ÍÎÎœ‹ÍÎœ‹ÍÎNœ‹ÍÎLœ‹ÍÎLNœ‹ÍÎLŽœ‹ÍÎLÎœ‹ÍLŽšÍLÎšÍMšÍMNšÍŒŽÎšÍŒŽšÍŒŽNšÍŒŽŽšÍN›‹ÍNN›‹ÍNŽ›‹ÍNÎ›‹ÌÍÍÍŽšÌÍÍÍÎšÌÍÍÎšÌÍÍÎNšÍNLMŽ™KÍNLMÎ™KÍNLN™KÍNLNN™_NÜ™^ÜÏXßJKŒLÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ð]\ÖS
NLJKØ[˜\Î
ÌŽLÊK[XYÙN
ÌŠK”ÓÓ\œ˜^N
ÎMŠK”ÓÓ’\Ú
ÎMÌLJKÕ\œÙ\Ž
ÌMÊK””\œÙ\Ž
ŒÎ
KÜš]TÚY]
ÍMMJKÜš]TÚY]œ›ÛP]\Î
ÍLÍ
K[š]VPSS
ŒMÊ__JKÍNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÔÕŽŒSQÒ”ÓÓŽŒKT”VWÌ‘Œ‹ÑSQRTÕTŽŒß_JKMLÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹‹KËËKJ^ÊOOO]›ÚYOL
I‰ŠOLÌŠK
ÏOO]›ÚYÏL
I‰ŠÏLÌŠKÏOO]›ÚY	‰ŠÏL
KOOO]›ÚY	‰ŠOL
K\Ë›˜[YO\‹\Ë™š\œÝÚY[Ÿ\Ëš[XYÙUÚYY_\Ëš[XYÙRZYÚ\ß\Ëš[XYÙSX\™Ú[[ß\Ëš[XYÙTÜXÚ[™ÏZ_\Ëœ›Ü\Y\ÏX_ßK\Ëš[XYÙ\ÏV×K\ËÝ[LKÛÛZ[œÒ[XYÙR[™^™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ë™š\œÝÚY	‰š\Ë™š\œÝÚY
Ý\ËÝ[KY[XYÙN™[˜Ý[ÛŠ‹‹J^Ü™]\›ˆ\Ëš[XYÙ\Ëœ\Ú
ÙÚYš[XYÙNœ‹ÚY›‹ZYÚ™_JK\ËÝ[
ÊË\ß_JNÜ™^ÜÏXßJKÍŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒŒHÝÛˆÝÜ›H‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^ÚYŠ\Ë™ÚYÏV×KˆOO]›ÚY
Y›ÜŠ˜\ˆLÛ‹›[™ÝÊÊÛŠY›ÜŠ˜\ˆO\–Û—KÏLÜÏKÝ[ÊÊÜÊ]\Ë™ÚYÖÙK™š\œÝÚY
Ü×OYNÝ\Ë—ÙÚYÏ]\Ë™ÚYßK[˜X›YžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆH]\Ë™ÚYßKÙ]™[˜Ý[ÛŠ
^Ý\Ë™ÚYÏZÝ\Ë—ÙÚYÎ›ÚY_KÙ]\R[˜ÛY[™Õ[N™[˜Ý[ÛŠ
^ÚYŠ\HOO]›ÚY	‰š\HOOHˆŠ\™]\›ˆ\NÚYŠJ]\Ë™ÚYß™ÚYOO]›ÚY
J^Ý˜\ˆ]\Ë™ÚYÖÚ™ÚYNÚYŠŠ^Ý˜\ˆ\‹™Ù][Q]J™ÚY
NÚYŠŠ\™]\›ˆ‹\___KÙ]^\™P[™œ˜[YN™[˜Ý[ÛŠ‹‹J^ÚYŠOO[[	‰\Ë™ÚYÉ‰™K™ÚYOO]›ÚY
^Ý˜\ˆÏ]\Ë™ÚYÖÙK™ÚYNÜÉ‰ŠOO[[	‰œËš[XYÙHOO]›ÚY	‰Š\Ëš[XYÙKšÙ^JKOO[[	‰ŠYK™ÚY\Ë™š\œÝÚY
KœØÙ[™K^\™\Ë™Ù]œ˜[YJ‹Š_
[[[[
J_ZœÙ]^\™J‹Š_KÙ]›Ü\Y\Ñœ›ÛU[YØš™XÝ™[˜Ý[ÛŠŠ^ÚYŠ\Ë™ÚYÈOO]›ÚY	‰œ‹™ÚYOO]›ÚY
^Ý˜\ˆ]\Ë™ÚYÖÜ‹™ÚYNÛˆOO]›ÚY	‰\ËœÙ]œ›ÛR”ÓÓŠ‹™Ù][T›Ü\Y\Ê‹™ÚY
J_]\ËœÙ]œ›ÛR”ÓÓŠ‹œ›Ü\Y\Ê_KÙ]œ›ÛR”ÓÓŽ™[˜Ý[ÛŠŠ^ÚYŠŠ^ÚYŠ\œ˜^Kš\Ð\œ˜^JŠJ^Ù›ÜŠ˜\ˆLÛ‹›[™ÝÛŠÊÊ^Ý˜\ˆO\–Û—NÚÙK›˜[YWHOO]›ÚYÚÙK›˜[YWOYK˜[YNšœÙ]]JK›˜[YKK˜[YJ_\™]\›ŸY›ÜŠ˜\ˆÈ[ˆŠZÜ×HOO]›ÚYÚÜ×O\–Ü×NšœÙ]]JË–Ü×J___JNÜ™^ÜÏXßJKÌNNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍJKÏ]
ÌL
K]
ŒMÍÊK]
LÍJKY[˜Ý[ÛŠKËËKK‹J^ÛÏOO]›ÚY	‰ŠÏLÌŠKOOO]›ÚY	‰ŠOLÌŠKOOO]›ÚY	‰ŠOLL
KOO]›ÚY	‰ŠLL
KOOO]›ÚY	‰ŠOHLJNÝ˜\ˆ[[ÚYŠ\œ˜^Kš\Ð\œ˜^JŠJ^Ý˜\ˆO\ÈOO]›ÚYÜÎˆ›X\ŽÝZ
KT”VWÌ‘‹ËKJ_Y[ÙHYŠÈOO]›ÚY
^Ý˜\ˆYK˜ØXÚK[[X\™Ù]
ÊNÞÝZ
Ë™›Ü›X]™]KËKJN˜ÛÛœÛÛKØ\›Š“›ÈX\]H›Ý[™›ÜˆÙ^HŠÜÊ_\™]\›ˆOO[[	‰Š[™]ÈÊÝ[UÚY›Ë[RZYÚšKÚY˜KZYÚ›JJK™]ÈŠKŠ_NÜ™^ÜÏ[ŸJKŒÌŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ÌMJK]
LNLÊK]
Œ
K]
LÌŒÌŠKO[™]È
ÓZ^[œÎ–ØË[TÚ[™ÛKË‘›\Ë•š\ÚX›WK[š]X[^™N™[˜Ý[ÛŠËKK‹K‹J^Ý\Ë›^Y\[Ë\Ëš[™^ZK\ËžXK\ËžO[\ËÚYY‹\ËšZYÚ]K\ËœšYÚ\Ë˜›ÝÛK\Ë˜˜\ÙUÚY]ˆOO]›ÚYÝŽ™‹\Ë˜˜\ÙRZYÚ[HOO]›ÚYÛNK\Ëœ^[L\Ëœ^[OL\Ë\]T^[J
K\Ëœ›Ü\Y\Ï^ßK\Ëœ›Ý][ÛL\Ë˜ÛÛYSYHLK\Ë˜ÛÛYTšYÚHLK\Ë˜ÛÛYU\HLK\Ë˜ÛÛYQÝÛHLK\Ë™˜XÙSYHLK\Ë™˜XÙTšYÚHLK\Ë™˜XÙUÜHLK\Ë™˜XÙP›ÝÛOHLK\Ë˜ÛÛ\Ú[ÛØ[˜XÚÏ]›ÚY\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^]\Ë\Ë[LMÍÍÌŒMK\Ë[š[HLK\Ëœ\ÚXÜÏ^ß_KÛÛZ[œÔÚ[™[˜Ý[ÛŠËÊ^Ü™]\›ˆJÏ\Ëœ^[Ï\Ëœ^[_Ï\ËœšYÚÏ\Ë˜›ÝÛJ_KÛÜN™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ëš[™^\Ëš[™^\Ë˜[O\Ë˜[K\Ëœ›Ü\Y\Ï\ŠËœ›Ü\Y\ÊK\Ëš\ÚX›O\Ëš\ÚX›K\ËœÙ]›\
Ë™›\Ë™›\JK\Ë[\Ë[\Ëœ›Ý][Û\Ëœ›Ý][Û‹\Ë˜ÛÛYU\\Ë˜ÛÛYU\\Ë˜ÛÛYQÝÛ\Ë˜ÛÛYQÝÛ‹\Ë˜ÛÛYSY\Ë˜ÛÛYSY\Ë˜ÛÛYTšYÚ\Ë˜ÛÛYTšYÚ\Ë˜ÛÛ\Ú[ÛØ[˜XÚÏ\Ë˜ÛÛ\Ú[ÛØ[˜XÚË\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^\ßKÙ]ÛÛ\Ú[Û‘Ü›Ý\™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë[\Ù]Ý\Ë[\Ù]™Ù][PÛÛ\Ú[Û‘Ü›Ý\
\Ëš[™^
N›[KÙ][Q]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë[\Ù]Ý\Ë[\Ù]™Ù][Q]J\Ëš[™^
N›[KÙ]Y™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÚYŠÊ^Ý˜\ˆO[Ë[UÕÛÜ›J\Ëž\ËžK›ÚYÊNÜ™]\›ˆKž\™]\›ˆ\Ëž
\Ë˜˜\ÙUÚYKÙ]šYÚ™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÜ™]\›ˆÏÝ\Ë™Ù]Y
ÊJÝ\ËÚY
›ËœØØ[V\Ë™Ù]Y
ÊJÝ\ËÚYKÙ]Ü™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÚYŠÊ^Ý˜\ˆO[Ë[UÕÛÜ›J\Ëž\ËžK›ÚYÊNÜ™]\›ˆKž_\™]\›ˆ\ËžJ\Ë˜˜\ÙUÚYJ\ËšZYÚ]\Ë˜˜\ÙRZYÚ
_KÙ]›ÝÛN™[˜Ý[ÛŠÊ^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÜ™]\›ˆÏÝ\Ë™Ù]Ü
ÊJÝ\ËšZYÚ
›ËœØØ[VN\Ë™Ù]Ü
ÊJÝ\ËšZYÚKÙ]›Ý[™Î™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏ[™]ÈŠKËž]\Ë™Ù]Y
ÊKËžO]\Ë™Ù]Ü
ÊKËÚY]\Ë™Ù]šYÚ
ÊK[ËžËšZYÚ]\Ë™Ù]›ÝÛJÊK[ËžKßKÙ]Ù[\–™[˜Ý[ÛŠÊ^Ü™]\›Š\Ë™Ù]Y
ÊJÝ\Ë™Ù]šYÚ
ÊJKÌŸKÙ]Ù[\–N™[˜Ý[ÛŠÊ^Ü™]\›Š\Ë™Ù]Ü
ÊJÝ\Ë™Ù]›ÝÛJÊJKÌŸK[\œÙXÝÎ™[˜Ý[ÛŠËËKJ^Ü™]\›ˆJO]\Ëœ^[O]\Ëœ^[_Ï]\ËœšYÚÏ]\Ë˜›ÝÛJ_K\Ò[\™\Ý[™Î™[˜Ý[ÛŠËÊ^Ü™]\›ˆÉ‰›ÏÝ\Ë˜Ø[ÛÛY_\Ëš\Ò[\™\Ý[™Ñ˜XÙNœÏÝ\Ë˜ÛÛY\Î›ÏÝ\Ëš\Ò[\™\Ý[™Ñ˜XÙNˆL_K™\Ù]ÛÛ\Ú[ÛŽ™[˜Ý[ÛŠÊ^ÚYŠÏOO]›ÚY	‰ŠÏHL
K\Ë˜ÛÛYSYHLK\Ë˜ÛÛYTšYÚHLK\Ë˜ÛÛYU\HLK\Ë˜ÛÛYQÝÛHLK\Ë™˜XÙUÜHLK\Ë™˜XÙP›ÝÛOHLK\Ë™˜XÙSYHLK\Ë™˜XÙTšYÚHLKÊ^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÛÉ‰\Ë[[X\^Y\‹˜Ø[Ý[]Q˜XÙ\Ð]
\Ëž\ËžJ_\™]\›ˆ\ßK™\Ù]˜XÙ\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™˜XÙUÜHLK\Ë™˜XÙP›ÝÛOHLK\Ë™˜XÙSYHLK\Ë™˜XÙTšYÚHLK\ßKÙ]ÛÛ\Ú[ÛŽ™[˜Ý[ÛŠËËKK
^ÚYŠÏOO]›ÚY	‰ŠÏ\ÊKOOO]›ÚY	‰ŠO\ÊKOOO]›ÚY	‰ŠO\ÊKOO]›ÚY	‰ŠHL
K\Ë˜ÛÛYSY\Ë\Ë˜ÛÛYTšYÚ[Ë\Ë˜ÛÛYU\ZK\Ë˜ÛÛYQÝÛXK\Ë™˜XÙSY\Ë\Ë™˜XÙTšYÚ[Ë\Ë™˜XÙUÜZK\Ë™˜XÙP›ÝÛOXK
^Ý˜\ˆ]\Ë[[X\^Y\ŽÙ‰‰\Ë[[X\^Y\‹˜Ø[Ý[]Q˜XÙ\Ð]
\Ëž\ËžJ_\™]\›ˆ\ßKÙ]ÛÛ\Ú[ÛØ[˜XÚÎ™[˜Ý[ÛŠËÊ^Ü™]\›ˆÏOO[[Ê\Ë˜ÛÛ\Ú[ÛØ[˜XÚÏ]›ÚY\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^]›ÚY
NŠ\Ë˜ÛÛ\Ú[ÛØ[˜XÚÏ\Ë\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^[ÊK\ßKÙ]Ú^™N™[˜Ý[ÛŠËËKJ^Ü™]\›ˆÈOO]›ÚY	‰Š\ËÚY\ÊKÈOO]›ÚY	‰Š\ËšZYÚ[ÊKHOO]›ÚY	‰Š\Ë˜˜\ÙUÚYZJKHOO]›ÚY	‰Š\Ë˜˜\ÙRZYÚXJK\Ë\]T^[J
K\ßK\]T^[N™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë›^Y\‹›ÜšY[][ÛŽÚYŠÏOOZ“Ô•ÑÓÓS
]\Ëœ^[]\Ëž
\Ë˜˜\ÙUÚY\Ëœ^[O]\ËžJ\Ë˜˜\ÙRZYÚÙ[ÙHYŠÏOOZ’TÓÓQU’PÊ]\Ëœ^[J\Ëž]\ËžJJ\Ë˜˜\ÙUÚY
‹K\Ëœ^[OJ\Ëž
Ý\ËžJJ\Ë˜˜\ÙRZYÚ
‹NÙ[ÙHYŠÏOOZ”ÕQÑÑT‘Q
]\Ëœ^[]\Ëž
\Ë˜˜\ÙUÚY
Ý\ËžILŠŠ\Ë˜˜\ÙUÚYÌŠK\Ëœ^[O]\ËžJŠ\Ë˜˜\ÙRZYÚÌŠNÙ[ÙHYŠÏOOZ’VQÓÓS
^Ý˜\ˆÏ]\Ë›^Y\‹œÝYÙÙ\^\ËO]\Ë›^Y\‹œÝYÙÙ\’[™^O]\Ë›^Y\‹š^ÚYS[™ÝŽÛÏOOHžHÊJ\Ë˜˜\ÙRZYÚXJKÌŠØKOOOH›ÙÝ\Ëœ^[]\Ëž
\Ë˜˜\ÙUÚY
Ý\ËžILŠŠ\Ë˜˜\ÙUÚYÌŠN\Ëœ^[]\Ëž
\Ë˜˜\ÙUÚY]\ËžILŠŠ\Ë˜˜\ÙUÚYÌŠK\Ëœ^[O]\ËžJ™ŠN›ÏOOHž‰‰ŠJ\Ë˜˜\ÙUÚYXJKÌŠØK\Ëœ^[]\Ëž
›OOOH›ÙÝ\Ëœ^[O]\ËžJ\Ë˜˜\ÙRZYÚ
Ý\Ëž	LŠŠ\Ë˜˜\ÙRZYÚÌŠN\Ëœ^[O]\ËžJ\Ë˜˜\ÙRZYÚ]\Ëž	LŠŠ\Ë˜˜\ÙRZYÚÌŠJ_\™]\›ˆ\ËœšYÚ]\Ëœ^[
Ý\Ë˜˜\ÙUÚY\Ë˜›ÝÛO]\Ëœ^[JÝ\Ë˜˜\ÙRZYÚ\ßK\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë˜ÛÛ\Ú[ÛØ[˜XÚÏ]›ÚY\Ë˜ÛÛ\Ú[ÛØ[˜XÚÐÛÛ^]›ÚY\Ëœ›Ü\Y\Ï]›ÚYKØ[ÛÛYNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜ÛÛYSY\Ë˜ÛÛYTšYÚ\Ë˜ÛÛYU\\Ë˜ÛÛYQÝÛŸ\Ë˜ÛÛ\Ú[ÛØ[˜XÚÈOO]›ÚY_KÛÛY\ÎžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜ÛÛYSY\Ë˜ÛÛYTšYÚ\Ë˜ÛÛYU\\Ë˜ÛÛYQÝÛŸ_K\Ò[\™\Ý[™Ñ˜XÙNžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™˜XÙUÜ\Ë™˜XÙP›ÝÛ_\Ë™˜XÙSY\Ë™˜XÙTšYÚ_K[\Ù]žÙÙ]™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë›^Y\‹[[X\^Y\ŽÚYŠÊ^Ý˜\ˆÏ\Ë™ÚYX\Ý\Ëš[™^NÚYŠÊ\™]\›ˆß\™]\›ˆ[_K[[X\^Y\ŽžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›^Y\‹[[X\^Y\Ÿ_K[[X\žÙÙ]™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë[[X\^Y\ŽÜ™]\›ˆÏÜË[[X\›[__JNÜ™^ÜÏY_JKLÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LJKÏ]
ÍNJK]
ÎMLŠK]
ÍJK]
MMM
KO]
MMÍÊKÏ]
ÍŒŠKÏ]
LNLÊKO]
ÍŒÌJKO]
NLLÌÊK]
ŽŽÊK]
ŒÌŽJKO]
LŠK]
ŒŠKO]
ÌÍŒŽJK[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠK
^Ý\ËœØÙ[™O^K\Ë[UÚYU[UÚY\Ë[RZYÚU[RZYÚ\ËÚYUÚY\ËšZYÚUšZYÚ\Ë›ÜšY[][ÛU›ÜšY[][Û‹\Ëœ™[™\“Ü™\Uœ™[™\“Ü™\‹\Ë™›Ü›X]U™›Ü›X]\Ë™\œÚ[ÛU™\œÚ[Û‹\Ëœ›Ü\Y\ÏUœ›Ü\Y\Ë\ËÚY[”^[ÏUÚY[”^[Ë\ËšZYÚ[”^[ÏUšZYÚ[”^[Ë\Ëš[XYÙPÛÛXÝ[ÛœÏUš[XYÙPÛÛXÝ[ÛœË\Ëš[XYÙ\ÏUš[XYÙ\Ë\Ë›^Y\œÏU›^Y\œË\Ë[\ÏU[\Ë\Ë[\Ù]ÏU[\Ù]Ë\Ë›Øš™XÝÏU›Øš™XÝË\Ë˜Ý\œ™[^Y\’[™^L\Ëš^ÚYS[™ÝUš^ÚYS[™ÝÝ˜\ˆÏ]\Ë›ÜšY[][ÛŽÝ\Ë—ØÛÛ™\^ÕÛÜ›Õ[VNK‘Ù]ÛÜ›Õ[VQ[˜Ý[ÛŠÊKÛÜ›Õ[VK‘Ù]ÛÜ›Õ[V[˜Ý[ÛŠÊKÛÜ›Õ[VNK‘Ù]ÛÜ›Õ[VQ[˜Ý[ÛŠÊK[UÕÛÜ›NK‘Ù][UÕÛÜ›Q[˜Ý[ÛŠÊK[UÕÛÜ›K‘Ù][UÕÛÜ›[˜Ý[ÛŠÊK[UÕÛÜ›NK‘Ù][UÕÛÜ›Q[˜Ý[ÛŠÊKÙ][PÛÜ›™\œÎK‘Ù][PÛÜ›™\œÑ[˜Ý[ÛŠÊ__KÙ]™[™\“Ü™\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆOVÈœšYÚYÝÛˆ‹›YYÝÛˆ‹œšYÚ]\‹›Y]\—NÜ™]\›ˆ\[ÙˆÏOH›[X™\ˆ‰‰ŠÏ^VÙ×JKKš[™^ÙŠÊO‹LI‰Š\Ëœ™[™\“Ü™\YÊK\ßKY[\Ù][XYÙN™[˜Ý[ÛŠËKËKKJ^ÚYŠÏOO]›ÚY
\™]\›ˆ[ÞOO[[	‰ŠOYÊNÝ˜\ˆ]\ËœØÙ[™KœÞ\Ë^\™\ÎÚYŠT‹™^\ÝÊJJ\™]\›ˆÛÛœÛÛKØ\›Š	Õ^\™HÙ^H‰\Èˆ›Ý›Ý[™	ËJK[Ý˜\ˆT‹™Ù]
JKÏ]\Ë™Ù][\Ù][™^
ÊNÚYŠÏOO[[	‰\Ë™›Ü›X]OO\‹•SQÒ”ÓÓŠ\™]\›ˆÛÛœÛÛKØ\›Š	Õ[[X\\È›È[\Ù]‰\È‹ˆ]È[\Ù]È\™H	[ÉËË\Ë[\Ù]ÊK[Ý˜\ˆO]\Ë[\Ù]ÖÝ×NÜ™]\›ˆOÊ
ÊI‰’KœÙ][TÚ^™JÊK
_JI‰’KœÙ]ÜXÚ[™ÊKJKKœÙ][XYÙJŠKJNŠOO]›ÚY	‰Š]\Ë[UÚY
KÏOO]›ÚY	‰ŠÏ]\Ë[RZYÚ
KOOO]›ÚY	‰ŠOL
KOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠO^ÞŒNŒJKO[™]ÈJËËKK›ÚY›ÚYJKKœÙ][XYÙJŠK\Ë[\Ù]Ëœ\Ú
JK\Ë[\ÏY
\ÊKJ_KÛÜN™[˜Ý[ÛŠËKËKKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKHOO[[ÊKÛÜJËKËKKJK\ÊN›[KÜ™X]P›[šÓ^Y\Ž™[˜Ý[ÛŠËKËKKJ^ÕOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏL
KOOO]›ÚY	‰ŠO]\ËÚY
KOOO]›ÚY	‰ŠO]\ËšZYÚ
KOO]›ÚY	‰Š]\Ë[UÚY
KOOO]›ÚY	‰ŠO]\Ë[RZYÚ
NÝ˜\ˆ]\Ë™Ù]^Y\’[™^
ÊNÚYŠˆOO[[
\™]\›ˆÛÛœÛÛKØ\›Š’[˜[Y[[X\^Y\ˆQˆŠÙÊK[Ù›ÜŠ˜\ˆ[™]ÈJÛ˜[YN™Ë[UÚY”[RZYÚ“KÚY‘KZYÚKÜšY[][ÛŽ\Ë›ÜšY[][Û‹^ÚYS[™Ý\Ëš^ÚYS[™ÝJKËOLÒONÒJÊÊ^ÝÏV×NÙ›ÜŠ˜\ˆOLÕONÕJÊÊ]Ëœ\Ú
™]ÈŠ‹LKKKK\Ë[UÚY\Ë[RZYÚ
JNÑ‹™]Kœ\Ú
Ê_]\Ë›^Y\œËœ\Ú
ŠK\Ë˜Ý\œ™[^Y\’[™^]\Ë›^Y\œË›[™ÝLNÝ˜\ˆ[™]ÈŠ\ËœØÙ[™K\Ë\Ë˜Ý\œ™[^Y\’[™^KÊNÜ™]\›ˆ‹œÙ]™[™\“Ü™\Š\Ëœ™[™\“Ü™\ŠK\ËœØÙ[™KœÞ\Ë™\Ü^S\Ý˜Y
ŠKŸKÜ™X]S^Y\Ž™[˜Ý[ÛŠËKÊ^Ý˜\ˆO]\Ë™Ù]^Y\’[™^
ÊNÚYŠOOO[[
\™]\›ˆÛÛœÛÛKØ\›Š’[˜[Y[[X\^Y\ˆQˆŠÙÊK\[ÙˆÏOHœÝš[™È‰‰˜ÛÛœÛÛKØ\›Š•˜[Y[[^Y\ˆ˜[Y\Îˆ	[È‹\Ë™Ù][S^Y\“˜[Y\Ê
JK[Ý˜\ˆO]\Ë›^Y\œÖÑWNÚYŠK[[X\^Y\Š\™]\›ˆÛÛœÛÛKØ\›Š•[[X\^Y\ˆQ[™XYH^\ÝÎˆŠÙÊK[Ý\Ë˜Ý\œ™[^Y\’[™^QKOO]›ÚY	‰ŠPKž
KÏOO]›ÚY	‰ŠÏPKžJNÝ˜\ˆ[™]ÈŠ\ËœØÙ[™K\ËKKÊNÜ™]\›ˆœÙ]™[™\“Ü™\Š\Ëœ™[™\“Ü™\ŠK\ËœØÙ[™KœÞ\Ë™\Ü^S\Ý˜Y

KKÜ™X]Qœ›ÛSØš™XÝÎ™[˜Ý[ÛŠËK
^ÕOO]›ÚY	‰ŠHL
NÝ˜\ˆÏV×KO]\Ë™Ù]Øš™XÝ^Y\ŠÊNÚYŠQJ\™]\›ˆÛÛœÛÛKØ\›Š˜Ü™X]Qœ›ÛSØš™XÝÎˆ[˜[YØš™XÝ^Y\“˜[YHÚ]™[ŽˆŠÙÊKÎÝ˜\ˆO[™]ÈÊÝ\Ë[\Ù]Î›ÚY
NÐ\œ˜^Kš\Ð\œ˜^JJ_
OVÞWJNÙ›ÜŠ˜\ˆQK›Øš™XÝËOLÓOK›[™ÝÓJÊÊ^Ý˜\ˆ^VÓWK[Š‹šY‹[
KÏ[Š‹™ÚY‹[
KO[Š‹›˜[YH‹[
KO[Š‹\H‹[
NÐK™[˜X›YH[Š‹šYÛ›Ü™U[\Ù]‹[
NÙ›ÜŠ˜\ˆ‹V×KLÐ›[™ÝÐŠÊÊSTÐ—K
OO[[	‰ÏOO[[	‰’OOO[[	‰•OOO[[ˆOO[[	‰“‹šYOOQŸÈOO[[	‰“‹™ÚYOO]ßHOO[[	‰“‹›˜[YOOOR_HOO[[	‰K™Ù]\R[˜ÛY[™Õ[JŠOOOUJI‰‘œ\Ú
ŠNÙ›ÜŠ˜\ˆ[Š‹˜Û\ÜÕ\H‹
KÏ[Š‹œØÙ[™H‹\ËœØÙ[™JKÏ[Š‹˜ÛÛZ[™\ˆ‹[
K[Š‹šÙ^H‹[
K[Š‹™œ˜[YH‹[
KLÕ›[™ÝÕŠÊÊ^ÓQÕ—NÝ˜\ˆ[™]È
ÊNÚYŠ‹œÙ]˜[YJ‹›˜[YJK‹œÙ]ÜÚ][ÛŠ‹ž‹žJKKœÙ]^\™P[™œ˜[YJ‹‹ŠK‹ÚY	‰Š‹™\Ü^UÚYS‹ÚY
K‹šZYÚ	‰Š‹™\Ü^RZYÚS‹šZYÚ
K\Ë›ÜšY[][ÛOO[Ë’TÓÓQU’PÊ^Ý˜\ˆ]\Ë[UÚYÝ\Ë[RZYÚO^Þ˜‹žX‹žKNŠ‹ž
Ø‹žJKÒNØ‹žTKž‹žOTKž_]˜\ˆ^Þ˜‹›ÜšYÚ[–
“‹ÚYNŠ‹›ÜšYÚ[–KJ‹™ÚYÌNŒ
JJ“‹šZYÚNÚYŠ‹œ›Ý][ÛŠ^Ý˜\ˆ	Z
‹œ›Ý][ÛŠNÚJ‹	
K‹œ›Ý][ÛIX‹ž
ÏZ‹ž‹žJÏZ‹žK
‹™›\YÜš^›Û[OO]›ÚY‹™›\Y™\XØ[OO]›ÚY
I‰˜‹œÙ]›\
‹™›\YÜš^›Û[‹™›\Y™\XØ[
K‹š\ÚX›_
‹š\ÚX›OHLJKKœÙ]›Ü\Y\Ñœ›ÛU[YØš™XÝ
‹ŠKÏÓË˜Y
ŠN‘Ë˜Y™^\Ý[™ÊŠKËœ\Ú
Š__\™]\›ˆßKÜ™X]Qœ›ÛU[\Î™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[KÜ™X]Qœ›ÛU[\ÊËKËKJ_Kš[™[˜Ý[ÛŠËKËKK
^Ü™]\›ˆOOO]›ÚY	‰ŠOHL
K]\Ë™Ù]^Y\Š
KOO[[Û[ŠK‘š[
ËKËKK
K\Ê_Kš[\“Øš™XÝÎ™[˜Ý[ÛŠËK
^ÚYŠ\[ÙˆÏOHœÝš[™ÈŠ^Ý˜\ˆÏYÎÚYŠÏ]\Ë™Ù]Øš™XÝ^Y\ŠÊKYÊ\™]\›ˆÛÛœÛÛKØ\›Š“›ÈØš™XÝ^Y\ˆ›Ý[™Ú]H˜[YNˆŠÐÊK[\™]\›ˆË›Øš™XÝË™š[\ŠK
_Kš[\•[\Î™[˜Ý[ÛŠËKËKKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[K‘š[\•[\ÊËKËKKJ_Kš[™žR[™^™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[K‘š[™žR[™^
ËKÊ_Kš[™Øš™XÝ™[˜Ý[ÛŠËK
^ÚYŠ\[ÙˆÏOHœÝš[™ÈŠ^Ý˜\ˆÏYÎÚYŠÏ]\Ë™Ù]Øš™XÝ^Y\ŠÊKYÊ\™]\›ˆÛÛœÛÛKØ\›Š“›ÈØš™XÝ^Y\ˆ›Ý[™Ú]H˜[YNˆŠÐÊK[\™]\›ˆË›Øš™XÝË™š[™
K
_[Kš[™[N™[˜Ý[ÛŠËKËKKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[K‘š[™[JËKËKKJ_K›Ü‘XXÚ[N™[˜Ý[ÛŠËKËKKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK‘›Ü‘XXÚ[JËKËKKJK\Ê_KÙ][XYÙR[™^™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ë™Ù][™^
\Ëš[XYÙ\ËÊ_KÙ][XYÙS^Y\“˜[Y\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ëš[XYÙ\ßP\œ˜^Kš\Ð\œ˜^J\Ëš[XYÙ\ÊOÖ×N\Ëš[XYÙ\Ë›X\
[˜Ý[ÛŠÊ^Ü™]\›ˆË›˜[Y_J_KÙ][™^™[˜Ý[ÛŠËJ^Ù›ÜŠ˜\ˆLÕË›[™ÝÕ
ÊÊZYŠÖÕK›˜[YOOO^J\™]\›ˆÜ™]\›ˆ[KÙ]^Y\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù]^Y\’[™^
ÊNÜ™]\›ˆHOO[[Ý\Ë›^Y\œÖÞWN›[KÙ]Øš™XÝ^Y\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù][™^
\Ë›Øš™XÝËÊNÜ™]\›ˆHOO[[Ý\Ë›Øš™XÝÖÞWN›[KÙ]Øš™XÝ^Y\“˜[Y\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ë›Øš™XÝßP\œ˜^Kš\Ð\œ˜^J\Ë›Øš™XÝÊOÖ×N\Ë›Øš™XÝË›X\
[˜Ý[ÛŠÊ^Ü™]\›ˆË›˜[Y_J_KÙ]^Y\’[™^™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚYÝ\Ë˜Ý\œ™[^Y\’[™^\[ÙˆÏOHœÝš[™ÈÝ\Ë™Ù]^Y\’[™^žS˜[YJÊN\[ÙˆÏOH›[X™\ˆ‰‰™Ï\Ë›^Y\œË›[™ÝÙÎ™È[œÝ[˜Ù[Ùˆ‰‰™Ë[[X\OO]\ÏÙË›^Y\’[™^›[KÙ]^Y\’[™^žS˜[YN™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ë™Ù][™^
\Ë›^Y\œËÊ_KÙ][P]™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[K‘Ù][P]
ËKÊ_KÙ][P]ÛÜ›N™[˜Ý[ÛŠËKËJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[K‘Ù][P]ÛÜ›JËKËJ_KÙ][S^Y\“˜[Y\Î™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ë›^Y\œßP\œ˜^Kš\Ð\œ˜^J\Ë›^Y\œÊOÖ×N\Ë›^Y\œË›X\
[˜Ý[ÛŠÊ^Ü™]\›ˆË›˜[Y_J_KÙ][\ÕÚ][Ž™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[K‘Ù][\ÕÚ][ŠËKËKJ_KÙ][\ÕÚ][”Ú\N™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[K‘Ù][\ÕÚ][”Ú\JËKÊ_KÙ][\ÕÚ][•ÛÜ›N™[˜Ý[ÛŠËKËKK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[K‘Ù][\ÕÚ][•ÛÜ›JËKËKK
_KÙ][\Ù]™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù][™^
\Ë[\Ù]ËÊNÜ™]\›ˆHOO[[Ý\Ë[\Ù]ÖÞWN›[KÙ][\Ù][™^™[˜Ý[ÛŠÊ^Ü™]\›ˆ\Ë™Ù][™^
\Ë[\Ù]ËÊ_K\Õ[P]™[˜Ý[ÛŠËK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[K’\Õ[P]
ËK
_K\Õ[P]ÛÜ›N™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[K’\Õ[P]ÛÜ›JËKÊ_K^Y\ŽžÙÙ]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›^Y\œÖÝ\Ë˜Ý\œ™[^Y\’[™^_KÙ]™[˜Ý[ÛŠÊ^Ý\ËœÙ]^Y\ŠÊ__K][P]™[˜Ý[ÛŠËKËJ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[K”][P]
ËKËJ_K][P]ÛÜ›N™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[K”][P]ÛÜ›JËKËKJ_K][\Ð]™[˜Ý[ÛŠËKËJ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK”][\Ð]
ËKËJK\Ê_K˜[™ÛZ^™N™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK”˜[™ÛZ^™JËKËKJK\Ê_KØ[Ý[]Q˜XÙ\Ð]™[˜Ý[ÛŠËK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[ŠKØ[Ý[]Q˜XÙ\Ð]
ËK
K\Ê_KØ[Ý[]Q˜XÙ\ÕÚ][Ž™[˜Ý[ÛŠËKËJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠKØ[Ý[]Q˜XÙ\ÕÚ][ŠËKËJK\Ê_K™[[Ý™S^Y\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù]^Y\’[™^
ÊNÚYŠHOO[[
^ØJ\Ë›^Y\œËJNÙ›ÜŠ˜\ˆ^NÕ\Ë›^Y\œË›[™ÝÕ
ÊÊ]\Ë›^Y\œÖÕK[[X\^Y\‰‰\Ë›^Y\œÖÕK[[X\^Y\‹›^Y\’[™^KNÜ™]\›ˆ\Ë˜Ý\œ™[^Y\’[™^OO^I‰Š\Ë˜Ý\œ™[^Y\’[™^L
K\ßY[ÙH™]\›ˆ[K\Ý›ÞS^Y\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù]^Y\’[™^
ÊNÜ™]\›ˆHOO[[ÊÏ]\Ë›^Y\œÖÞWKË[[X\^Y\‹™\Ý›ÞJ
KJ\Ë›^Y\œËJK\Ë˜Ý\œ™[^Y\’[™^OO^I‰Š\Ë˜Ý\œ™[^Y\’[™^L
K\ÊN›[K™[[Ý™P[^Y\œÎ™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆÏ]\Ë›^Y\œËOLÞOË›[™ÝÞJÊÊYÖÞWK[[X\^Y\‰‰™ÖÞWK[[X\^Y\‹™\Ý›ÞJLJNÜ™]\›ˆË›[™ÝL\Ë˜Ý\œ™[^Y\’[™^L\ßK™[[Ý™U[N™[˜Ý[ÛŠËK
^ÞOOO]›ÚY	‰ŠOKLJKOO]›ÚY	‰ŠHL
NÝ˜\ˆÏV×NÐ\œ˜^Kš\Ð\œ˜^JÊ_
ÏVÙ×JNÙ›ÜŠ˜\ˆOLÑOË›[™ÝÑJÊÊ^Ý˜\ˆOYÖÑWNÐËœ\Ú
\Ëœ™[[Ý™U[P]
KžKžKLK[[X\^Y\ŠJKO‹LI‰\Ëœ][P]
KKžKžKK[[X\^Y\Š_\™]\›ˆßK™[[Ý™U[P]™[˜Ý[ÛŠËKËJ^Ü™]\›ˆOO]›ÚY	‰ŠHL
KÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[K”™[[Ý™U[P]
ËKËJ_K™[[Ý™U[P]ÛÜ›N™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆOO]›ÚY	‰ŠHL
KÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[K”™[[Ý™U[P]ÛÜ›JËKËKJ_K™[™\‘XYÎ™[˜Ý[ÛŠËK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[Š\Ë›ÜšY[][ÛOO[Ë“Ô•ÑÓÓS	‰K”™[™\‘XYÊËK
K\Ê_K™[™\‘XYÑ[™[˜Ý[ÛŠËJ^Ù›ÜŠ˜\ˆ]\Ë›^Y\œËÏLÐÏ›[™ÝÐÊÊÊ]K”™[™\‘XYÊËKÐ×JNÜ™]\›ˆ\ßK™\XÙPžR[™^™[˜Ý[ÛŠËKËKK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[ŠK”™\XÙPžR[™^
ËKËKK
K\Ê_KÙ]ÛÛ\Ú[ÛŽ™[˜Ý[ÛŠËKËJ^Ü™]\›ˆOOO]›ÚY	‰ŠOHL
KOO]›ÚY	‰ŠHL
KOOO]›ÚY	‰ŠOHL
KÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[ŠK”Ù]ÛÛ\Ú[ÛŠËKËJK\Ê_KÙ]ÛÛ\Ú[Û™]ÙY[Ž™[˜Ý[ÛŠËKËJ^Ü™]\›ˆOO]›ÚY	‰ŠHL
KÏOO]›ÚY	‰ŠÏHL
KO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK”Ù]ÛÛ\Ú[Û™]ÙY[ŠËKËJK\Ê_KÙ]ÛÛ\Ú[ÛžT›Ü\N™[˜Ý[ÛŠËKÊ^Ü™]\›ˆOOO]›ÚY	‰ŠOHL
KOO]›ÚY	‰ŠHL
KÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[ŠK”Ù]ÛÛ\Ú[ÛžT›Ü\JËKÊK\Ê_KÙ]ÛÛ\Ú[ÛžQ^Û\Ú[ÛŽ™[˜Ý[ÛŠËKÊ^Ü™]\›ˆOOO]›ÚY	‰ŠOHL
KOO]›ÚY	‰ŠHL
KÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[ŠK”Ù]ÛÛ\Ú[ÛžQ^Û\Ú[ÛŠËKÊK\Ê_KÙ]ÛÛ\Ú[Û‘œ›ÛPÛÛ\Ú[Û‘Ü›Ý\™[˜Ý[ÛŠËK
^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
KOOO]›ÚY	‰ŠOHL
K]\Ë™Ù]^Y\Š
KOO[[Û[ŠK”Ù]ÛÛ\Ú[Û‘œ›ÛPÛÛ\Ú[Û‘Ü›Ý\
ËK
K\Ê_KÙ][R[™^Ø[˜XÚÎ™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[ŠK”Ù][R[™^Ø[˜XÚÊËKÊK\Ê_KÙ][SØØ][ÛØ[˜XÚÎ™[˜Ý[ÛŠËKËKK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[ŠK”Ù][SØØ][ÛØ[˜XÚÊËKËKK
K\Ê_KÙ]^Y\Ž™[˜Ý[ÛŠÊ^Ý˜\ˆO]\Ë™Ù]^Y\’[™^
ÊNÜ™]\›ˆHOO[[	‰Š\Ë˜Ý\œ™[^Y\’[™^^JK\ßKÙ]˜\ÙU[TÚ^™N™[˜Ý[ÛŠËJ^Ý\Ë[UÚYYË\Ë[RZYÚ^K\ËÚY[”^[Ï]\ËÚY
™Ë\ËšZYÚ[”^[Ï]\ËšZYÚ
žNÙ›ÜŠ˜\ˆLÕ\Ë›^Y\œË›[™ÝÕ
ÊÊ^Ý\Ë›^Y\œÖÕK˜˜\ÙU[UÚYYË\Ë›^Y\œÖÕK˜˜\ÙU[RZYÚ^NÙ›ÜŠ˜\ˆÏ]\Ë›^Y\œÖÕK™]KO]\Ë›^Y\œÖÕKÚYO]\Ë›^Y\œÖÕKšZYÚLÔNÔ
ÊÊY›ÜŠ˜\ˆOLÓONÓJÊÊ^Ý˜\ˆPÖÔVÓWNÔˆOO[[	‰”‹œÙ]Ú^™J›ÚY›ÚYËJ__\™]\›ˆ\ßKÙ]^Y\•[TÚ^™N™[˜Ý[ÛŠËK
^ÚYŠ]\Ë™Ù]^Y\Š
KOO[[
\™]\›ˆ\ÎÕ[UÚYYË[RZYÚ^NÙ›ÜŠ˜\ˆÏU™]KOUÚYOUšZYÚLÔNÔ
ÊÊY›ÜŠ˜\ˆOLÓONÓJÊÊ^Ý˜\ˆPÖÔVÓWNÔˆOO[[	‰”‹œÙ]Ú^™JËJ_\™]\›ˆ\ßKÚY™›N™[˜Ý[ÛŠËKËJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK”ÚY™›JËKËJK\Ê_KÝØ\žR[™^™[˜Ý[ÛŠËKËKK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[ŠK”ÝØ\žR[™^
ËKËKK
K\Ê_K[UÕÛÜ›™[˜Ý[ÛŠËK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[\Ë—ØÛÛ™\•[UÕÛÜ›
ËK
_K[UÕÛÜ›N™[˜Ý[ÛŠËK
^Ü™]\›ˆ]\Ë™Ù]^Y\Š
KOO[[Û[\Ë—ØÛÛ™\•[UÕÛÜ›JËK
_K[UÕÛÜ›N™[˜Ý[ÛŠËKËJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[\Ë—ØÛÛ™\•[UÕÛÜ›JËKËJ_KÙ][PÛÜ›™\œÎ™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[\Ë—ØÛÛ™\‘Ù][PÛÜ›™\œÊËKÊ_KÙZYÚY˜[™ÛZ^™N™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[ŠK•ÙZYÚY˜[™ÛZ^™JKËKËJK\Ê_KÛÜ›Õ[V™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[\Ë—ØÛÛ™\•ÛÜ›Õ[V
ËKÊ_KÛÜ›Õ[VN™[˜Ý[ÛŠËKÊ^Ü™]\›ˆÏ]\Ë™Ù]^Y\ŠÊKÏOO[[Û[\Ë—ØÛÛ™\•ÛÜ›Õ[VJËKÊ_KÛÜ›Õ[VN™[˜Ý[ÛŠËKËKJ^Ü™]\›ˆO]\Ë™Ù]^Y\ŠJKOOO[[Û[\Ë—ØÛÛ™\•ÛÜ›Õ[VJËKËKJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ëœ™[[Ý™P[^Y\œÊ
K\Ë[\Ë›[™ÝL\Ë[\Ù]Ë›[™ÝL\Ë›Øš™XÝË›[™ÝL\ËœØÙ[™O[[_JNÜ™^ÜÏ^JKNLÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÊKÏ]
ÌNNJNÙœ™YÚ\Ý\Š[[X\‹[˜Ý[ÛŠ
^Ý˜\ˆZOO]›ÚYÚžßNÜ™]\›ˆÊ\ËœØÙ[™K‹šÙ^K‹[UÚY‹[RZYÚ‹ÚY‹šZYÚ‹™]K‹š[œÙ\[
_J_JKŒŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎMŽJKÏ]
ÌNNJNÙœ™YÚ\Ý\Š[[X\‹[˜Ý[ÛŠ‹‹KËËJ^Ü™]\›ˆOO[[	‰Š]›ÚY
KOO[[	‰Š]›ÚY
KOO[[	‰Š]›ÚY
KOOO[[	‰ŠO]›ÚY
KÏOO[[	‰ŠÏ]›ÚY
KÊ\ËœØÙ[™K‹‹KËËJ_J_JKŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ÎÎJK]
ÌMJK]
MMÊK]
LŠKO]
NLŒN
KÏ]
ŒNJKÏ[™]È
Ñ^[™Îœ‹Z^[œÎ–Ú[K›[™[ÙKÛÛ\]YÚ^™K‘\‘›\‘Ù]›Ý[™Ë“X\ÚË“ÜšYÚ[‹”\[[™K”ÜÝ\[[™K•˜[œÙ›Ü›K•š\ÚX›K”ØÜ›Û˜XÝÜ‹ËWK[š]X[^™N™[˜Ý[ÛŠK‹K‹J^Ü‹˜Ø[
\ËK•[[X\^Y\ˆŠK\Ëš\Õ[[X\HL\Ë[[X\[\Ë›^Y\’[™^Y‹\Ë›^Y\[›^Y\œÖÙ—K\Ë›^Y\‹[[X\^Y\]\Ë\Ë[\Ù]V×K\Ë[\Ñ˜]ÛL\Ë[\ÕÝ[]\Ë›^Y\‹ÚY
\Ë›^Y\‹šZYÚ\Ë˜Ý[Y[\ÏV×K\ËœÚÚ\Ý[HLK\Ë˜Ý[Y[™ÖLK\Ë˜Ý[Y[™ÖOLK\Ë˜Ý[Ø[˜XÚÏ[‹‘Ù]Ý[[\Ñ[˜Ý[ÛŠ\Ë›^Y\‹›ÜšY[][ÛŠK\Ë—Ü™[™\“Ü™\L\Ë™ÚYX\V×K\Ë[\™XÏ[™]ÈË\Ë˜ÛÛ\Ú[ÛØ]YÛÜžOLK\Ë˜ÛÛ\Ú[Û“X\ÚÏLK\ËœÙ][\Ù]ÊJK\ËœÙ][J\Ë›^Y\‹˜[JK\ËœÙ]ÜÚ][ÛŠ‹JK\ËœÙ]ÜšYÚ[Š
K\ËœÙ]Ú^™J[UÚY
\Ë›^Y\‹ÚY[RZYÚ
\Ë›^Y\‹šZYÚ
K\Ëš[š]\[[™J
K\Ëš[š]ÜÝ\[[™JLJ_KÙ][\Ù]Î™[˜Ý[ÛŠJ^Ý˜\ˆOV×KV×K]\Ë[[X\Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÚWJNÙ›ÜŠ˜\ˆOLÝOK›[™ÝÝJÊÊ^Ý˜\ˆZVÝWNÚYŠ\[ÙˆOHœÝš[™È‰‰ŠY‹™Ù][\Ù]
ŠJKŠ^Ûœ\Ú
ŠNÙ›ÜŠ˜\ˆO]‹™š\œÝÚYLÞ‹Ý[Þ
ÊÊXVÛJÞO]Ÿ_]\Ë™ÚYX\XK\Ë[\Ù][KÙ]™[™\“Ü™\Ž™[˜Ý[ÛŠJ^Ý˜\ˆOVÈœšYÚYÝÛˆ‹›YYÝÛˆ‹œšYÚ]\‹›Y]\—NÜ™]\›ˆ\[ÙˆOOHœÝš[™È‰‰ŠOXKš[™^ÙŠJJKOL	‰šO	‰Š\Ë—Ü™[™\“Ü™\ZJK\ßKØ[Ý[]Q˜XÙ\Ð]™[˜Ý[ÛŠKJ^Ü™]\›ˆ‹Ø[Ý[]Q˜XÙ\Ð]
KK\Ë›^Y\ŠK\ßKØ[Ý[]Q˜XÙ\ÕÚ][Ž™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹Ø[Ý[]Q˜XÙ\ÕÚ][ŠKK‹\Ë›^Y\ŠK\ßKÜ™X]Qœ›ÛU[\Î™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹Ü™X]Qœ›ÛU[\ÊKK‹K\Ë›^Y\Š_KÝ[™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë˜Ý[Ø[˜XÚÊ\Ë›^Y\‹K\Ë˜Ý[Y[\Ë\Ë—Ü™[™\“Ü™\Š_KÛÜN™[˜Ý[ÛŠKK‹K‹J^Ü™]\›ˆ‹ÛÜJKK‹K‹K\Ë›^Y\ŠK\ßKš[™[˜Ý[ÛŠKK‹KŠ^Ü™]\›ˆ‹‘š[
KK‹K‹\Ë›^Y\ŠK\ßKš[\•[\Î™[˜Ý[ÛŠKK‹K‹J^Ü™]\›ˆ‹‘š[\•[\ÊKK‹K‹K\Ë›^Y\Š_Kš[™žR[™^™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹‘š[™žR[™^
KK\Ë›^Y\Š_Kš[™[N™[˜Ý[ÛŠKK‹K‹J^Ü™]\›ˆ‹‘š[™[JKK‹K‹K\Ë›^Y\Š_K›Ü‘XXÚ[N™[˜Ý[ÛŠKK‹K‹J^Ü™]\›ˆ‹‘›Ü‘XXÚ[JKK‹K‹K\Ë›^Y\ŠK\ßKÙ][™[˜Ý[ÛŠKK‹KŠ^ÚOOO]›ÚY	‰ŠOLMÍÍÌŒMJNÝ˜\ˆOY[˜Ý[ÛŠ
^Þ[ZK[š[HL_NÜ™]\›ˆ\Ë™›Ü‘XXÚ[JK\ËK‹KŠ_KÙ][š[™[˜Ý[ÛŠKK‹KŠ^ÚOOO]›ÚY	‰ŠOLMÍÍÌŒMJNÝ˜\ˆOY[˜Ý[ÛŠ
^Þ[ZK[š[HLNÜ™]\›ˆ\Ë™›Ü‘XXÚ[JK\ËK‹KŠ_KÙ][P]™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹‘Ù][P]
KK\Ë›^Y\Š_KÙ][P]ÛÜ›N™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹‘Ù][P]ÛÜ›JKK‹\Ë›^Y\Š_KÙ]\ÛÕ[P]ÛÜ›N™[˜Ý[ÛŠKK‹J^ÛOO]›ÚY	‰ŠHL
NÝ˜\ˆ]\Ë[\™XÎÜ™]\›ˆ‹’\ÛÛY]šXÕÛÜ›Õ[VJKKL‹K\Ë›^Y\‹
K\Ë™Ù][P]
‹ž‹žKŠ_KÙ][\ÕÚ][Ž™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹‘Ù][\ÕÚ][ŠKK‹K\Ë›^Y\Š_KÙ][\ÕÚ][”Ú\N™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹‘Ù][\ÕÚ][”Ú\JKK\Ë›^Y\Š_KÙ][\ÕÚ][•ÛÜ›N™[˜Ý[ÛŠKK‹KŠ^Ü™]\›ˆ‹‘Ù][\ÕÚ][•ÛÜ›JKK‹K‹\Ë›^Y\Š_K\Õ[P]™[˜Ý[ÛŠKJ^Ü™]\›ˆ‹’\Õ[P]
KK\Ë›^Y\Š_K\Õ[P]ÛÜ›N™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹’\Õ[P]ÛÜ›JKK\Ë›^Y\Š_K][P]™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”][P]
KK‹\Ë›^Y\Š_K][P]ÛÜ›N™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹”][P]ÛÜ›JKK‹K\Ë›^Y\Š_K][\Ð]™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”][\Ð]
KK‹\Ë›^Y\ŠK\ßK˜[™ÛZ^™N™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹”˜[™ÛZ^™JKK‹K\Ë›^Y\ŠK\ßK™[[Ý™U[P]™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”™[[Ý™U[P]
KK‹\Ë›^Y\Š_K™[[Ý™U[P]ÛÜ›N™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹”™[[Ý™U[P]ÛÜ›JKK‹K\Ë›^Y\Š_K™[™\‘XYÎ™[˜Ý[ÛŠKJ^Ü™]\›ˆ‹”™[™\‘XYÊKK\Ë›^Y\ŠK\ßK™\XÙPžR[™^™[˜Ý[ÛŠKK‹KŠ^Ü™]\›ˆ‹”™\XÙPžR[™^
KK‹K‹\Ë›^Y\ŠK\ßKÙ]ÚÚ\Ý[™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚY	‰ŠOHL
K\ËœÚÚ\Ý[ZK\ßKÙ]Ý[Y[™Î™[˜Ý[ÛŠKJ^Ü™]\›ˆOOO]›ÚY	‰ŠOLJKOOO]›ÚY	‰ŠOLJK\Ë˜Ý[Y[™ÖZK\Ë˜Ý[Y[™ÖOXK\ßKÙ]ÛÛ\Ú[ÛŽ™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”Ù]ÛÛ\Ú[ÛŠKK\Ë›^Y\‹ŠK\ßKÙ]ÛÛ\Ú[Û™]ÙY[Ž™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”Ù]ÛÛ\Ú[Û™]ÙY[ŠKK‹\Ë›^Y\ŠK\ßKÙ]ÛÛ\Ú[ÛžT›Ü\N™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹”Ù]ÛÛ\Ú[ÛžT›Ü\JKK\Ë›^Y\ŠK\ßKÙ]ÛÛ\Ú[ÛžQ^Û\Ú[ÛŽ™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹”Ù]ÛÛ\Ú[ÛžQ^Û\Ú[ÛŠKK\Ë›^Y\ŠK\ßKÙ]ÛÛ\Ú[Û‘œ›ÛPÛÛ\Ú[Û‘Ü›Ý\™[˜Ý[ÛŠKJ^Ü™]\›ˆ‹”Ù]ÛÛ\Ú[Û‘œ›ÛPÛÛ\Ú[Û‘Ü›Ý\
KK\Ë›^Y\ŠK\ßKÙ][R[™^Ø[˜XÚÎ™[˜Ý[ÛŠKK
^Ü™]\›ˆ‹”Ù][R[™^Ø[˜XÚÊKK\Ë›^Y\ŠK\ßKÙ][SØØ][ÛØ[˜XÚÎ™[˜Ý[ÛŠKK‹KŠ^Ü™]\›ˆ‹”Ù][SØØ][ÛØ[˜XÚÊKK‹K‹\Ë›^Y\ŠK\ßKÚY™›N™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ‹”ÚY™›JKK‹\Ë›^Y\ŠK\ßKÝØ\žR[™^™[˜Ý[ÛŠKK‹KŠ^Ü™]\›ˆ‹”ÝØ\žR[™^
KK‹K‹\Ë›^Y\ŠK\ßK[UÕÛÜ›™[˜Ý[ÛŠKJ^Ü™]\›ˆ\Ë[[X\[UÕÛÜ›
KK\Ê_K[UÕÛÜ›N™[˜Ý[ÛŠKJ^Ü™]\›ˆ\Ë[[X\[UÕÛÜ›JKK\Ê_K[UÕÛÜ›N™[˜Ý[ÛŠKKŠ^Ü™]\›ˆ\Ë[[X\[UÕÛÜ›JKK‹\Ê_KÙ][PÛÜ›™\œÎ™[˜Ý[ÛŠKK
^Ü™]\›ˆ\Ë[[X\™Ù][PÛÜ›™\œÊKK\Ê_KÙZYÚY˜[™ÛZ^™N™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ‹•ÙZYÚY˜[™ÛZ^™JK‹KK\Ë›^Y\ŠK\ßKÛÜ›Õ[V™[˜Ý[ÛŠKK
^Ü™]\›ˆ\Ë[[X\ÛÜ›Õ[V
KK\Ê_KÛÜ›Õ[VN™[˜Ý[ÛŠKK
^Ü™]\›ˆ\Ë[[X\ÛÜ›Õ[VJKK\Ê_KÛÜ›Õ[VN™[˜Ý[ÛŠKK‹J^Ü™]\›ˆ\Ë[[X\ÛÜ›Õ[VJKK‹K\Ê_K\Ý›ÞN™[˜Ý[ÛŠJ^ÚOOO]›ÚY	‰ŠOHL
K\Ë[[X\	‰Š\Ë›^Y\‹[[X\^Y\OO]\É‰Š\Ë›^Y\‹[[X\^Y\]›ÚY
KI‰\Ë[[X\œ™[[Ý™S^Y\Š\ÊK\Ë[[X\]›ÚY\Ë›^Y\]›ÚY\Ë˜Ý[Y[\Ë›[™ÝL\Ë˜Ý[Ø[˜XÚÏ[[\Ë™ÚYX\V×K\Ë[\Ù]V×K‹œ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊJ__JNÜ™^ÜÏ[ßJKMŒMLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLÍ
KÏ[™]È[™]È[™]ÈY[˜Ý[ÛŠKËËJ^Ý˜\ˆO\Ë˜Ý[
ÊKXK›[™Ý[Ë˜[JœË˜[NÚYŠJOOLL
J^Ý˜\ˆOXËZO\ŽÝ‹˜\RU”ÊËžËžKËœ›Ý][Û‹ËœØØ[VËœØØ[VJKK˜ÛÜQœ›ÛJË›X]š^
NÝ˜\ˆYK˜Ý\œ™[ÛÛ^Ï\Ë™ÚYX\ÞœØ]™J
KOÊK›][\UÚ]Ù™œÙ]
K[ËœØÜ›Û
œËœØÜ›Û˜XÝÜ–[ËœØÜ›ÛJœËœØÜ›Û˜XÝÜ–JK‹™O\Ëž‹™\ËžKK›][\J‹JKK˜ÛÜUÐÛÛ^

JNŠ‹™KO[ËœØÜ›Û
œËœØÜ›Û˜XÝÜ–‹™‹O[ËœØÜ›ÛJœËœØÜ›Û˜XÝÜ–K‹˜ÛÜUÐÛÛ^

JK
YK˜[X[X\ßËœØØ[VŒ_ËœØØ[VOŒJI‰Šš[XYÙTÛ[ÛÝ[™Ñ[˜X›YHLJNÙ›ÜŠ˜\ˆOLÞOÞJÊÊ^Ý˜\ˆXVÞWKÏYÖÕš[™^NÚYŠÊ^Ý˜\ˆOPËš[XYÙK™Ù]ÛÝ\˜ÙR[XYÙJ
KOPË™Ù][U^\™PÛÛÜ™[˜]\Êš[™^
KPË[UÚYOPË[RZYÚÚYŠJOOO[[OOLOOOL
J^Ý˜\ˆT
‹KSJ‹NÐKž
ÏPË[SÙ™œÙ]žKžJÏPË[SÙ™œÙ]žKœØ]™J
K˜[œÛ]Jœ^[
Ô‹œ^[JÑŠKœ›Ý][ÛˆOOL	‰žœ›Ý]Jœ›Ý][ÛŠK
™›\™›\JI‰žœØØ[J™›\ËLNŒK™›\OËLNŒJK™ÛØ˜[[OYŠ•˜[K™˜]Ò[XYÙJKKžKžKKT‹Q‹JKœ™\ÝÜ™J
___^œ™\ÝÜ™J
__NÜ™^ÜÏ[ŸJKNLŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŽMÍÊKÏYYØÏ]
NMMN
K]
MŒMLÊK™^ÜÏ^Ü™[™\•ÙX‘Ó˜Ë™[™\Ø[˜\Îš_JKNMMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌMM
KÏY[˜Ý[ÛŠ‹Š^Ý˜\ˆO\‹˜Ý[
ŠKÏYK›[™ÝÏ[‹˜[Jœ‹˜[NÚYŠJÏOOLÏL
J^Ý˜\ˆO\‹™ÚYX\OZœ\[[™\ËœÙ]
‹œ\[[™KŠKY™Ù][\[™›Ø][K\‹œØÜ›Û˜XÝÜ–O\‹œØÜ›Û˜XÝÜ–K\‹žO\‹žK\‹œØØ[VÏ\‹œØØ[VNÚœ\[[™\Ëœ™P˜]Ú
ŠNÙ›ÜŠ˜\ˆOLÞOÎÞJÊÊ^Ý˜\ˆYVÞWKÏZVÕš[™^NÚYŠÊ^Ý˜\ˆOPË™Ù][U^\™PÛÛÜ™[˜]\Êš[™^
KOPË[UÚYPË[RZYÚÚYŠJQ_OOOLOOL
J^Ý˜\ˆOPJ‹KT
‹KPË™Û^\™KÏXKœÙ]^\™L‘
‹ŠKOPKOTQKžQKžKPË[SÙ™œÙ]žPË[SÙ™œÙ]žKÏ[
[Ê•˜[JNØK˜˜]Ú^\™J‹‹‹ÚY‹šZYÚŠÕœ^[
ž
ÊJžPŠKJÕœ^[J™ÊÊŠ™ËS
KKËœ›Ý][Û‹™›\™›\K‹KK‹‹KKËËËË[š[‹[LËL
___Zœ\[[™\ËœÜÝ˜]Ú
Š__NÜ™^ÜÏXßJKÌÍŒŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ŒNJK[™]È
Ú[š]X[^™N™[˜Ý[ÛŠ‹KËËKK‹J^ÊÏOO]›ÚYÏL
I‰ŠÏLÌŠK
ÏOO]›ÚYÏL
I‰ŠÏLÌŠKOOO]›ÚY	‰ŠOL
KOOO]›ÚY	‰ŠOL
KOO]›ÚY	‰Š^ßJKOO]›ÚY	‰Š^ßJK\Ë›˜[YO[‹\Ë™š\œÝÚYYK\Ë[UÚY\Ë\Ë[RZYÚ[Ë\Ë[SX\™Ú[ZK\Ë[TÜXÚ[™ÏXK\Ë[T›Ü\Y\Ï[\Ë[Q]OY‹\Ë[SÙ™œÙ][™]ÈËHOO]›ÚY	‰\Ë[SÙ™œÙ]œÙ]
KžKžJK\Ëš[XYÙO[[\Ë™Û^\™O[[\Ëœ›ÝÜÏL\Ë˜ÛÛ[[œÏL\ËÝ[L\Ë^ÛÛÜ™[˜]\ÏV×_KÙ][T›Ü\Y\Î™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë˜ÛÛZ[œÕ[R[™^
ŠOÝ\Ë[T›Ü\Y\ÖÜ‹]\Ë™š\œÝÚYN›[KÙ][Q]N™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë˜ÛÛZ[œÕ[R[™^
ŠOÝ\Ë[Q]VÜ‹]\Ë™š\œÝÚYN›[KÙ][PÛÛ\Ú[Û‘Ü›Ý\™[˜Ý[ÛŠŠ^Ý˜\ˆ]\Ë™Ù][Q]JŠNÜ™]\›ˆ‰‰›‹›Øš™XÝÜ›Ý\Û‹›Øš™XÝÜ›Ý\›[KÛÛZ[œÕ[R[™^™[˜Ý[ÛŠŠ^Ü™]\›ˆ]\Ë™š\œÝÚY	‰œ\Ë™š\œÝÚY
Ý\ËÝ[KÙ][U^\™PÛÛÜ™[˜]\Î™[˜Ý[ÛŠŠ^Ü™]\›ˆ\Ë˜ÛÛZ[œÕ[R[™^
ŠOÝ\Ë^ÛÛÜ™[˜]\ÖÜ‹]\Ë™š\œÝÚYN›[KÙ][XYÙN™[˜Ý[ÛŠŠ^Ý\Ëš[XYÙO\ŽÝ˜\ˆ\‹™Ù]

KO\‹™Ù]œ˜[YP›Ý[™Ê
NÜ™]\›ˆ\Ë™Û^\™O[‹œÛÝ\˜ÙK™Û^\™K‹ÚY™KÚY‹šZYÚ™KšZYÚÝ\Ë\]U[Q]J‹ÚY‹šZYÚ
N\Ë\]U[Q]JKÚYKšZYÚKžKžJK\ßKÙ][TÚ^™N™[˜Ý[ÛŠ‹Š^Ü™]\›ˆˆOO]›ÚY	‰Š\Ë[UÚY\ŠKˆOO]›ÚY	‰Š\Ë[RZYÚ[ŠK\Ëš[XYÙI‰\Ë\]U[Q]J\Ëš[XYÙKœÛÝ\˜ÙVÌKÚY\Ëš[XYÙKœÛÝ\˜ÙVÌKšZYÚ
K\ßKÙ]ÜXÚ[™Î™[˜Ý[ÛŠ‹Š^Ü™]\›ˆˆOO]›ÚY	‰Š\Ë[SX\™Ú[\ŠKˆOO]›ÚY	‰Š\Ë[TÜXÚ[™Ï[ŠK\Ëš[XYÙI‰\Ë\]U[Q]J\Ëš[XYÙKœÛÝ\˜ÙVÌKÚY\Ëš[XYÙKœÛÝ\˜ÙVÌKšZYÚ
K\ßK\]U[Q]N™[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏL
NÝ˜\ˆÏJ‹]\Ë[SX\™Ú[ŠŒŠÝ\Ë[TÜXÚ[™ÊKÊ\Ë[RZYÚ
Ý\Ë[TÜXÚ[™ÊKOJ‹]\Ë[SX\™Ú[ŠŒŠÝ\Ë[TÜXÚ[™ÊKÊ\Ë[UÚY
Ý\Ë[TÜXÚ[™ÊNÊÉLHOOLILHOOL
I‰˜ÛÛœÛÛKØ\›Š’[XYÙH[H\™XH›Ý[HÚ^™H][\H[ŽˆŠÝ\Ë›˜[YJKÏSX]™›ÛÜŠÊKOSX]™›ÛÜŠJK\Ëœ›ÝÜÏ[Ë\Ë˜ÛÛ[[œÏZK\ËÝ[[ÊšK\Ë^ÛÛÜ™[˜]\Ë›[™ÝLÙ›ÜŠ˜\ˆO]\Ë[SX\™Ú[ŠÙK]\Ë[SX\™Ú[ŠÜËLÙ\Ëœ›ÝÜÎÙŠÊÊ^Ù›ÜŠ˜\ˆOLÝO\Ë˜ÛÛ[[œÎÝJÊÊ]\Ë^ÛÛÜ™[˜]\Ëœ\Ú
Þ˜KN›JKJÏ]\Ë[UÚY
Ý\Ë[TÜXÚ[™ÎØO]\Ë[SX\™Ú[ŠÙK
Ï]\Ë[RZYÚ
Ý\Ë[TÜXÚ[™ß\™]\›ˆ\ß_JNÜ™^ÜÏZJKÌŒŒÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍŒÊKÏY[˜Ý[ÛŠ‹Š^Ý˜\ˆOY
‹LŠKÏY
‹LKLŠKÏY
ŠÌKLŠKOY
LK‹LŠKOY

ÌK‹LŠKYI‰™K˜ÛÛY\ÎÜ™]\›ˆ	‰ŠK™˜XÙUÜHLK™˜XÙP›ÝÛOHLK™˜XÙSYHLK™˜XÙTšYÚHL
KÉ‰œË˜ÛÛY\É‰Š	‰ŠK™˜XÙUÜHLJKË™˜XÙP›ÝÛOH[
KÉ‰›Ë˜ÛÛY\É‰Š	‰ŠK™˜XÙP›ÝÛOHLJKË™˜XÙUÜH[
KI‰šK˜ÛÛY\É‰Š	‰ŠK™˜XÙSYHLJKK™˜XÙTšYÚH[
KI‰˜K˜ÛÛY\É‰Š	‰ŠK™˜XÙTšYÚHLJKK™˜XÙSYH[
KI‰ˆYK˜ÛÛY\É‰™Kœ™\Ù]˜XÙ\Ê
K_NÜ™^ÜÏXßJKMÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍŒÊKÏ]
ÌÎŠKY[˜Ý[ÛŠ‹‹KËÊ^Ù›ÜŠ˜\ˆO[[O[[[[[[OXÊ‹‹KË[ÊKLÝK›[™ÝÝŠÊÊ^Ý˜\ˆO]VÝ—NÛI‰ŠK˜ÛÛY\ÏÊOY
KžKžKLKLÊKOY
KžKžJÌKLÊKY
KžLKKžKLÊKY
Kž
ÌKKžKLÊKK™˜XÙUÜHJI‰šK˜ÛÛY\ÊKK™˜XÙP›ÝÛOHJI‰˜K˜ÛÛY\ÊKK™˜XÙSYHJ	‰›˜ÛÛY\ÊKK™˜XÙTšYÚHJ‰‰™‹˜ÛÛY\ÊJN›Kœ™\Ù]˜XÙ\Ê
J__NÜ™^ÜÏZJKÌÍLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏ[™]ÈY[˜Ý[ÛŠ‹‹KÊ^Ý˜\ˆÏYK[[X\^Y\‹O[Ë˜Ý[Y[™ÖO[Ë˜Ý[Y[™ÖK[Ë[[X\[UÕÛÜ›J‹‹ËËÊNÜ™]\›ˆžœËÛÜ›šY]Ëž
ÛËœØØ[V
™K[UÚY
ŠZKKJI‰›žËÛÜ›šY]ËœšYÚ
ÛËœØØ[V
™K[UÚY
ŠKKJI‰›žOœËÛÜ›šY]ËžJÛËœØØ[VJ™K[RZYÚ
ŠXKLJI‰›žOËÛÜ›šY]Ë˜›ÝÛJÛËœØØ[VJ™K[RZYÚ
ŠKKJ_NÜ™^ÜÏZJKMÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÌÊKÏ]
ÌÎŠK]
ŒŽNLJK]
ŒÌŽJKY[˜Ý[ÛŠKËËKK‹J^ÙOO]›ÚY	‰ŠHL
NÝ˜\ˆXÊKËËK[JKOV×NÝ‹™›Ü‘XXÚ
[˜Ý[ÛŠJ^Ý˜\ˆ[™]ÈŠK›^Y\‹Kš[™^KžKžKKÚYKšZYÚK˜˜\ÙUÚYK˜˜\ÙRZYÚ
NÔ˜ÛÜJJKKœ\Ú

_JNÙ›ÜŠ˜\ˆXKYKÏ[\ËOLÞOK›[™ÝÞJÊÊ^Ý˜\ˆ[VÞWKÏUž
ÞOUžJÙÎÚ
ËKJI‰K™]VÑWVÐ×I‰ŠžPËžOQK\]T^[J
KK™]VÑWVÐ×OU
_Y‰‰™
KLKLKÊÌ‹JÌ‹JK‹›[™ÝLK›[™ÝLNÜ™^ÜÏ[ŸJKÎNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
Œ
KÏ]
ÌÎŠK]
ÎNÊKY[˜Ý[ÛŠ‹KËËKJ^Üß
Ï^ßJK\œ˜^Kš\Ð\œ˜^JŠ_
VÛ—JNÝ˜\ˆXK[[X\^Y\ŽÛß
Ï[œØÙ[™JK_
O[Ë˜Ø[Y\˜\Ë›XZ[ŠNÝ˜\ˆXKÚYOXKšZYÚXÊ‹K[JKOV×KÏY[˜Ý[ÛŠKK
^Ù›ÜŠ˜\ˆOLÓO›[™ÝÓJÊÊ^Ý˜\ˆTÓWNÑKš\ÓÝÛ”›Ü\JŠ_
VÔ—OPVÔ—J__NÙ›ÜŠLÞ‹›[™ÝÞ
ÊÊ^Ý˜\ˆO]–ÞKY
ÊNÚYŠ‹š[™^ÙŠKš[™^
HOOKLJ^Ý˜\ˆÏ[[UÕÛÜ›JKžKžK›ÚYKJNÕžPËžžOPËžKÊKÈœ›Ý][Ûˆ‹™›\‹™›\H‹˜[H‹š\ÚX›H‹[—JKš\ÓÝÛ”›Ü\J›ÜšYÚ[ˆŠ_
ž
Ï^KÚY
‹KžJÏ^KšZYÚ
‹JKš\ÓÝÛ”›Ü\J\ÙTÜš]TÚY]ŠI‰ŠšÙ^O^K[\Ù]š[XYÙK™œ˜[YO^Kš[™^^K[\Ù]™š\œÝÚY
KKœ\Ú
Ë›XZÙKœÜš]J
J__ZYŠ\œ˜^Kš\Ð\œ˜^JJJY›ÜŠLÞ‹›[™ÝÞ
ÊÊZ
–ÞKVÞK‹KJNÙ[ÙHYŠHOO[[
Y›ÜŠLÞ‹›[™ÝÞ
ÊÊZ
–ÞKK‹KJNÜ™]\›ˆ_NÜ™^ÜÏ\ŸJKNMMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎJKÏ]
ŒÍ
K]
MNÊK[™]ÈY[˜Ý[ÛŠKÊ^Ý˜\ˆÏYK[[X\^Y\‹[[X\OYK[[X\^Y\‹OSX]™›ÛÜŠË[UÚY
šKœØØ[V
KSX]™›ÛÜŠË[RZYÚ
šKœØØ[VJKZ
ËÛÜ›šY]ËžZKžKL
KZK˜Ý[Y[™ÖOXÊËÛÜ›šY]ËœšYÚZKžKL
JÚK˜Ý[Y[™ÖZ
ËÛÜ›šY]ËžKZKžKL
KZK˜Ý[Y[™ÖKOXÊËÛÜ›šY]Ë˜›ÝÛKZKžKL
JÚK˜Ý[Y[™ÖNÜ™]\›ˆ‹œÙ]Ê‹‹KY‹K]Š_NÜ™^ÜÏ[ŸJKÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NMMJKÏ]
ÌÊKY[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOV×JKÏOO]›ÚY	‰ŠÏL
KK›[™ÝLÝ˜\ˆÏ\‹[[X\^Y\‹OY
‹ŠNÜ™]\›ŠËœÚÚ\Ý[ËœØÜ›Û˜XÝÜ–OOL_ËœØÜ›Û˜XÝÜ–HOOLJI‰ŠK›YLKœšYÚ\‹ÚYKÜLK˜›ÝÛO\‹šZYÚ
KÊ‹KËJK_NÜ™^ÜÏZJKÍLLÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
MÌÊK]
ŒMÍŠKY[˜Ý[ÛŠ‹KËËKK
^Ù›ÜŠ˜\ˆ[˜ÛÛYR[™^\Ëš[™^ÙŠŠHOOKLKOY
KËËK[
KLÝK›[™ÝÝŠÊÊ]VÝ—Kš[™^[‹
VÝ—KŠNØI‰˜ÊKLKËLKÊÌ‹JÌ‹
_NÜ™^ÜÏ\ŸJKLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËKJ^Ý˜\ˆY
‹KËËKJNÜ™]\›ˆ™š[\ŠŠ_NÜ™^ÜÏXßJKLŽLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^ÙOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏHLJNÝ˜\ˆL‹KÎÚYŠÊ^Ù›ÜŠOZšZYÚLNÙOLÙKKJY›ÜŠZÚYLNÛLÛ‹KJZYŠÏZ™]VÙWVÛ—KÉ‰œËš[™^OO]
^ÚYŠOOY
\™]\›ˆÎÜŠÏL__Y[ÙH›ÜŠOLÙOšZYÚÙJÊÊY›ÜŠLÛÚYÛŠÊÊZYŠÏZ™]VÙWVÛ—KÉ‰œËš[™^OO]
^ÚYŠOOY
\™]\›ˆÎÜŠÏL_\™]\›ˆ[NÜ™^ÜÏTßJKŒMLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËKJ^Ý˜\ˆY
‹KËËKJNÜ™]\›ˆ™š[™
Š_[NÜ™^ÜÏXßJKMÍMŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËKJ^Ý˜\ˆY
‹KËËKJNÛ™›Ü‘XXÚ
Š_NÜ™^ÜÏXßJKÌÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ÌÊK]
MÍ
K]
MN
K]
ŽMÍÊKO]
MLÊKÏY[˜Ý[ÛŠÊ^Ü™]\›ˆÏOOY“Ô•ÑÓÓSØÎ›ÏOOY’VQÓÓSÚ›ÏOOY”ÕQÑÑT‘QÙN›ÏOOY’TÓÓQU’PÏÜŽ›ŸNÜ™^ÜÏ\ßJKÍŒÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒŽNLJKÏY[˜Ý[ÛŠ‹‹J^ÚYŠ
‹JJ^Ý˜\ˆÏYK™]VÜ—VÚ_[Ü™]\›ˆÏÜËš[™^OOKLOÛÜÎ›[œÎ›[Y[ÙH™]\›ˆ[NÜ™^ÜÏXßJKŒMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍŒÊKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËËJ^Ü™]\›ˆK[[X\^Y\‹ÛÜ›Õ[VJ‹KLÊK
žžKËJ_NÜ™^ÜÏ\ŸJKMNŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹J^Ý˜\ˆÏYK˜˜\ÙU[UÚYÏYK˜˜\ÙU[RZYÚOYK[[X\^Y\‹OLLÚI‰ŠŸ
ZKœØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKOZKž
Û‹œØÜ›Û
ŠKZKœØÜ›Û˜XÝÜ–
KZKžJÛ‹œØÜ›ÛJŠKZKœØÜ›Û˜XÝÜ–JKÊZKœØØ[VÊZKœØØ[VJNÝ˜\ˆXJÚ
œËO[
ÜŠ›ÎÜ™]\›–Û™]È
‹JK™]È
ŠÜËJK™]È
ŠÜËJÛÊK™]È
‹JÛÊW_NÜ™^ÜÏXßJKLMÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ÌŒŽJK]
ŽMÍÊK]
MNŠKY[˜Ý[ÛŠJ^Ü™]\›ˆOOOY“Ô•ÑÓÓSÜŽ™OOOY’TÓÓQU’PÏÚ™OOOY’VQÓÓSØÎŠOOOY”ÕQÑÑT‘Q
_NÜ™^ÜÏ[ŸJKÎLMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ŽMÍÊK]
MÌŽJKY[˜Ý[ÛŠŠ^Ü™]\›ˆOOY“Ô•ÑÓÓSÚ˜ßNÜ™^ÜÏ\ŸJKŒ™LÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
NNMLJK]
MLÊK]
ŽMÍÊK]
MÌŒŠKO]
ÌÌŠKÏY[˜Ý[ÛŠÊ^Ü™]\›ˆÏOOY“Ô•ÑÓÓSÙN›ÏOOY’TÓÓQU’PÏÚ›ÏOOY’VQÓÓSØÎ›ÏOOY”ÕQÑÑT‘QÛŽœŸNÜ™^ÜÏ\ßJKNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ŽMÍÊK]
ŽM
K]
ŽML
KY[˜Ý[ÛŠJ^Ü™]\›ˆOOOY“Ô•ÑÓÓSÜŽ™OOOY”ÕQÑÑT‘QÚ˜ßNÜ™^ÜÏ[ŸJKÌÎŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏY[˜Ý[ÛŠ‹‹KËÊ^ÚOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠL
KOO]›ÚY	‰Š[ËÚY
KOOO]›ÚY	‰ŠO[ËšZYÚ
Kß
Ï^ßJNÝ˜\ˆOY
Ëš\Ó›Ý[\H‹LJKOY
Ëš\ÐÛÛY[™È‹LJKY
Ëš\Ò[\™\Ý[™Ñ˜XÙH‹LJNÚ	‰ŠŠÏZL
K	‰ŠJÏ\‹L
K
Û›ËÚY	‰ŠSX]›X^
ËÚYZ
JKŠÙO›ËšZYÚ	‰ŠOSX]›X^
ËšZYÚ\‹
JNÙ›ÜŠ˜\ˆV×KO\ŽÝOŠÙNÝJÊÊY›ÜŠ˜\ˆZÝ
ÛŽÝŠÊÊ^Ý˜\ˆO[Ë™]VÝWVÝ—NÚYŠHOO[[
^ÚYŠI‰›Kš[™^OOKL_I‰ˆ[K˜ÛÛY\ß	‰ˆ[Kš\Ò[\™\Ý[™Ñ˜XÙJXÛÛ[YNÙ‹œ\Ú
J__\™]\›ˆŸNÜ™^ÜÏXßJKLLMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMÌÎ
KÏ]
ÌÎŠK]
LNJK]
ŽMÍÊK]
ŒNJKO]
LNLÊKÏY[˜Ý[ÛŠ‹J^Ü™]\›ˆ”™XÝ[™ÛUÕšX[™ÛJKŠ_KÏ[™]È‹O[™]È‹O[™]È‹Y[˜Ý[ÛŠ‹K‹J^ÚYŠK›ÜšY[][ÛˆOOYK“Ô•ÑÓÓS
\™]\›ˆÛÛœÛÛKØ\›Š‘Ù][\ÕÚ][”Ú\HÛ›HÛÜšÜÈÚ]ÜÙÛÛ˜[[[X\ÈŠK×NÚYŠOO]›ÚY
\™]\›–×NÝ˜\ˆ\ŽÙˆ[œÝ[˜Ù[ÙˆÚ\˜ÛOÞZÚ\˜ÛUÔ™XÝ[™ÛN™ˆ[œÝ[˜Ù[Ùˆ”™XÝ[™ÛOÞZ”™XÝ[™ÛUÔ™XÝ[™ÛN™ˆ[œÝ[˜Ù[Ùˆ•šX[™ÛOÞ\Î™ˆ[œÝ[˜Ù[Ùˆ“[™I‰ŠZ“[™UÔ™XÝ[™ÛJKK[[X\^Y\‹ÛÜ›Õ[VJ‹›Y‹ÜLKŠNÝ˜\ˆÏZKžOZKžNÛK[[X\^Y\‹ÛÜ›Õ[VJ‹œšYÚ‹˜›ÝÛKLKKŠNÝ˜\ˆSX]˜ÙZ[
Kž
KÏSX]˜ÙZ[
KžJKOSX]›X^
YËJKOSX]›X^
Ë^KJKXÊËKKKKJKO[K[UÚY[K[RZYÚÛK[[X\^Y\‰‰ŠJ[K[[X\^Y\‹œØØ[VŠ[K[[X\^Y\‹œØØ[VJNÙ›ÜŠ˜\ˆV×KÏ[™]È”™XÝ[™ÛJKŠKOLÒO›[™ÝÒJÊÊ^Ý˜\ˆOTÒWNÛK[[X\^Y\‹[UÕÛÜ›JKžKžKËŠKËž[ËžËžO[ËžK
‹ÊI‰‘‹œ\Ú
J_\™]\›ˆŸNÜ™^ÜÏ[JKMLŒÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
ŒNJK[™]ÈË[™]ÈËY[˜Ý[ÛŠKËËKKŠ^Ý˜\ˆOY‹[[X\^Y\‹[[X\—ØÛÛ™\•ÛÜ›Õ[VNÝJKËLŠNÝ˜\ˆZžOZžNÝJJÛËÊÚKLK‹ŠNÝ˜\ˆSX]˜ÙZ[
‹ž
KÏSX]˜ÙZ[
‹žJNÜ™]\›ˆ
‹K]‹Ë[KKŠ_NÜ™^ÜÏ[ŸJKMŒLLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ŒŠK]
LMJKY[˜Ý[ÛŠŠ^Ü™]\›ˆOOY“Ô•ÑÓÓSÚ˜ßNÜ™^ÜÏ\ŸJKMŽLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ŒJK]
MŽMÊK]
ŽMÍÊK]
MLL
KO]
NMŠKÏY[˜Ý[ÛŠÊ^Ü™]\›ˆÏOOY“Ô•ÑÓÓSÙN›ÏOOY’TÓÓQU’PÏÚ›ÏOOY’VQÓÓSØÎ›ÏOOY”ÕQÑÑT‘QÛŽœŸNÜ™^ÜÏ\ßJKMMÍŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏ]
ŒŠK]
LNL
K]
ŒÌŽ
KY[˜Ý[ÛŠJ^Ü™]\›ˆOOOY“Ô•ÑÓÓSÜŽ™OOOY”ÕQÑÑT‘QÚ˜ßNÜ™^ÜÏ[ŸJKLLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒŽNLJKÏY[˜Ý[ÛŠ‹Š^ÚYŠ
‹ŠJ^Ý˜\ˆO[‹™]VÜ—VÚNÜ™]\›ˆHOO[[	‰™Kš[™^‹L_Y[ÙH™]\›ˆL_NÜ™^ÜÏXßJKMLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LLJKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËÊ^ÛË[[X\^Y\‹ÛÜ›Õ[VJ‹KLÊNÝ˜\ˆOZžOZžNÜ™]\›ˆ
KKÊ_NÜ™^ÜÏ\ŸJKLMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÍ
KÏ]
MNÊKY[˜Ý[ÛŠ‹Š^Ý˜\ˆO\‹[[X\^Y\‹[[X\Ï\‹[[X\^Y\‹ÏSX]™›ÛÜŠK[UÚY
œËœØØ[V
KOSX]™›ÛÜŠK[RZYÚ
œËœØØ[VJKO\‹š^ÚYS[™Ý‹KŽÚYŠ‹œÝYÙÙ\^\ÏOOHžHŠ^Ý˜\ˆOJKXJKÌŠØNÛXÊ‹ÛÜ›šY]Ëž\ËžËL
K\Ë˜Ý[Y[™ÖY
‹ÛÜ›šY]ËœšYÚ\ËžËL
JÜË˜Ý[Y[™ÖOXÊ‹ÛÜ›šY]ËžK\ËžKKL
K\Ë˜Ý[Y[™ÖKY
‹ÛÜ›šY]Ë˜›ÝÛK\ËžKKL
JÜË˜Ý[Y[™Ö_Y[Ù^Ý˜\ˆJËXJKÌŠØNÛXÊ‹ÛÜ›šY]Ëž\ËžL
K\Ë˜Ý[Y[™ÖY
‹ÛÜ›šY]ËœšYÚ\ËžL
JÜË˜Ý[Y[™ÖOXÊ‹ÛÜ›šY]ËžK\ËžKKL
K\Ë˜Ý[Y[™ÖKY
‹ÛÜ›šY]Ë˜›ÝÛK\ËžKKL
JÜË˜Ý[Y[™Ö_\™]\›žÛY›šYÚ™‹ÜK›ÝÛNŸ_NÜ™^ÜÏZJKMÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LM
KÏ]
ÌÊKY[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOV×JKÏOO]›ÚY	‰ŠÏL
KK›[™ÝLÝ˜\ˆÏ\‹[[X\^Y\‹OY
‹ŠNÜ™]\›ˆËœÚÚ\Ý[	‰›ËœØÜ›Û˜XÝÜ–OOLI‰›ËœØÜ›Û˜XÝÜ–OOOLI‰ŠK›YLKœšYÚ\‹ÚYKÜLK˜›ÝÛO\‹šZYÚ
KÊ‹KËJK_NÜ™^ÜÏZJKÌŒŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NNMLJKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËÊ^Ý˜\ˆO[Ë˜˜\ÙU[UÚYO[Ë˜˜\ÙU[RZYÚ[Ë[[X\^Y\ŽÛ	‰ŠJ[œØØ[VJ[œØØ[VJNÝ˜\ˆY
‹KËÊKOV×KKMÍÌÍLŽLNMŒMËKÛËœÝYÙÙ\^\ÏOOHžHÊO]ŠšKXKÌŠNŠOZKÌ‹]Š˜JNÙ›ÜŠ˜\ˆÏLÙÏŽÙÊÊÊ^Ý˜\ˆOLŠ“X]”JŠKYÊKÍŽÝKœ\Ú
™]ÈÊ‹ž
ÛJ“X]˜ÛÜÊJK‹žJÞ
“X]œÚ[ŠJJJ_\™]\›ˆ_NÜ™^ÜÏ\ŸJKNNMLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KÊ^ÛŸ
[™]È
NÝ˜\ˆÏ\Ë˜˜\ÙU[UÚYO\Ë˜˜\ÙU[RZYÚO\Ë[[X\^Y\‹LLØI‰Š_
OXKœØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKXKž
ÙKœØÜ›Û
ŠKXKœØÜ›Û˜XÝÜ–
KXKžJÙKœØÜ›ÛJŠKXKœØÜ›Û˜XÝÜ–JKÊXKœØØ[VJXKœØØ[VJNÝ˜\ˆO[ËÌ‹ZKÌ‹KÏ\ËœÝYÙÙ\^\ËO\ËœÝYÙÙ\’[™^Ü™]\›ˆÏOOHžHÊO[
ÛÊš
ÛËYŠÌKJœŠŠÝ‹‰LOOL	‰ŠOOOH›ÙÛKO]N›JÏ]JJN™ÏOOHž‰‰žOOOH›Ù‰‰ŠO[
ÌKJš
JÝKYŠÚJš
ÚK	LOOL	‰ŠOOOH›ÙÞO]Žž
Ï]ŠJK‹œÙ]
K
_NÜ™^ÜÏXßJKŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KËÊ^Ù_
O[™]È
NÝ˜\ˆO[Ë˜˜\ÙU[UÚYO[Ë˜˜\ÙU[RZYÚ[Ë[[X\^Y\ŽÛ	‰Šß
Ï[œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKZJž
ÜËœØÜ›Û
ŠK[œØÜ›Û˜XÝÜ–
JK\‹JžJÜËœØÜ›ÛJŠK[œØÜ›Û˜XÝÜ–JJKJ[œØØ[VJ[œØØ[VJNÝ˜\ˆKMÍÌÍLŽLNMŒMËOKKŒÌÌÌÌÌÌÌÌÌÌÌÌÌÌÌËLOK‹ZKÌ‹ÏXKÌ‹KËKNÛËœÝYÙÙ\^\ÏOOHžHÊOJ^
KÊŠšJKJ‹YÊKÙËÏYŠžJÝJ•O]ŠžJÛJ•
NŠOJ^
KÞJ‹YÊKÊŠ˜JKÏ]JžJÙŠ•O[JžJÝŠ•
KOKPËQNÝ˜\ˆSX]œ›Ý[™
ÊKOSX]œ›Ý[™
JKSX]œ›Ý[™
JKSX]˜XœÊPÊKÏSX]˜XœÊKQJKOSX]˜XœÊ‹PJNÑÉ‰‘’OÔKSKTŽÏ’I‰ŠOKTTŠNÝ˜\ˆKSNÜ™]\›ˆËœÝYÙÙ\’[™^OOH›ÙÕOS‰LOOLÓKÌŠÔ“KÌŠÔKN•OS‰LOOLÓKÌŠÔ“KÌŠÔ
ËKKœÙ]
KŠ_NÜ™^ÜÏXßJKŒŽNLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ü™]\›ˆL	‰ËÚY	‰™L	‰™ËšZYÚNÜ™^ÜÏTßJKMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍLŽ
KÏY[˜Ý[ÛŠ‹‹J^ÛOO]›ÚY	‰ŠV×JKOOO]›ÚY	‰ŠOL
K‹›[™ÝLÝ˜\ˆÏZ[[X\^Y\‹ÏZ™]KOZÚYOZšZYÚ\ËœÚÚ\Ý[LOZKLOXKËNÚYŠOOOL
Y›ÜŠÏ]ŽÙÏNÙÊÊÊY›ÜŠYŽÞNÞ
ÊÊ^O[ÖÙ×VÞKJ^_Kš[™^OOKL_^Kš\ÚX›_K˜[OOOL
I‰Š[	‰ˆY
ËŠ_‹œ\Ú
JJNÙ[ÙHYŠOOOLJY›ÜŠÏ]ŽÙÏNÙÊÊÊY›ÜŠ]NÞYŽÞKJ^O[ÖÙ×VÞKJ^_Kš[™^OOKL_^Kš\ÚX›_K˜[OOOL
I‰Š[	‰ˆY
ËŠ_‹œ\Ú
JJNÙ[ÙHYŠOOOLŠY›ÜŠÏ[NÙÏ]ŽÙËKJY›ÜŠYŽÞNÞ
ÊÊ^O[ÖÙ×VÞKJ^_Kš[™^OOKL_^Kš\ÚX›_K˜[OOOL
I‰Š[	‰ˆY
ËŠ_‹œ\Ú
JJNÙ[ÙHYŠOOOLÊY›ÜŠÏ[NÙÏ]ŽÙËKJY›ÜŠ]NÞYŽÞKJ^O[ÖÙ×VÞKJ^_Kš[™^OOKL_^Kš\ÚX›_K˜[OOOL
I‰Š[	‰ˆY
ËŠ_‹œ\Ú
JJNÜ™]\›ˆË[\Ñ˜]Û[‹›[™ÝË[\ÕÝ[ZJ˜KŸNÜ™^ÜÏXßJKMLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KÊ^ÛŸ
[™]È
NÝ˜\ˆÏ\Ë˜˜\ÙU[UÚYO\Ë˜˜\ÙU[RZYÚO\Ë[[X\^Y\‹LLØI‰Š_
OXKœØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKXKž
ÙKœØÜ›Û
ŠKXKœØÜ›Û˜XÝÜ–
KÊXKœØØ[VXKžJÙKœØÜ›ÛJŠKXKœØÜ›Û˜XÝÜ–JKJXKœØØ[VJNÝ˜\ˆO[
Ê\ŠJŠËÌŠKYŠÊ
ÜŠJŠKÌŠNÜ™]\›ˆ‹œÙ]
KŠ_NÜ™^ÜÏXßJKMŽMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KËËJ^Ù_
O[™]È
NÝ˜\ˆO[Ë˜˜\ÙU[UÚY[Ë˜˜\ÙU[RZYÚ[Ë[[X\^Y\ŽÙ‰‰Šß
ÏY‹œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK\‹J‹žJÜËœØÜ›ÛJŠKY‹œØÜ›Û˜XÝÜ–JJK
Y‹œØØ[VKZJ‹ž
ÜËœØÜ›Û
ŠKY‹œØÜ›Û˜XÝÜ–
JKJY‹œØØ[V
NÝ˜\ˆOXKÌ‹[ÌŽÚZ]K_
\‹[
NÝ˜\ˆOKJŠÝJÜ‹ÝŠKKJŠZÝJÜ‹ÝŠNÜ™]\›ˆ‰‰ŠOSX]™›ÛÜŠJKSX]™›ÛÜŠ
JKKœÙ]
K
_NÜ™^ÜÏXßJKÌMMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÌŽJKÏ]
ŒŽNLJK]
ÌŒŒÊK]
ŒMÍŠKY[˜Ý[ÛŠKËËKJ^ÚYŠOOO]›ÚY	‰ŠOHL
KXÊËËJJ\™]\›ˆ[Ý˜\ˆXK™]VÛ×VÜ×KOY‰‰™‹˜ÛÛY\ÎÙH[œÝ[˜Ù[ÙˆÊK™]VÛ×VÜ×OOO[[	‰ŠK™]VÛ×VÜ×O[™]È
KKš[™^ËËK[UÚYK[RZYÚ
JKK™]VÛ×VÜ×K˜ÛÜJJJNŠYKK™]VÛ×VÜ×OOO[[ØK™]VÛ×VÜ×O[™]È
KËËK[UÚYK[RZYÚ
N˜K™]VÛ×VÜ×Kš[™^[
NÝ˜\ˆXK™]VÛ×VÜ×KOXK˜ÛÛYR[™^\Ëš[™^ÙŠ‹š[™^
HOOKLNÚYŠYH[œÝ[˜Ù[ÙˆÙKš[™^™KOOKLJ]‹ÚYXK[UÚY‹šZYÚXK[RZYÚÙ[Ù^Ý˜\ˆXK[[X\^Y\‹[[X\Ï^[\ËOYÖÛVÌ—K^[\Ù]ÖÞWNÝ‹ÚYU[UÚY‹šZYÚU[RZYÚ\™]\›ˆŠ‹JKI‰HOO]‹˜ÛÛY\É‰š
ËËJKŸNÜ™^ÜÏ[ŸJKŒÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌMMN
KÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËËKJ^Ü™]\›ˆK[[X\^Y\‹ÛÜ›Õ[VJKËLKJK
‹žžKËJ_NÜ™^ÜÏ\ŸJKMLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÌÊKÏ]
ÌMMN
KY[˜Ý[ÛŠ‹‹KËÊ^ÚYŠÏOO]›ÚY	‰ŠÏHL
KP\œ˜^Kš\Ð\œ˜^JŠJ\™]\›ˆ[Ð\œ˜^Kš\Ð\œ˜^J–ÌJ_
VÜ—JNÙ›ÜŠ˜\ˆO\‹›[™ÝO\–ÌK›[™ÝLÛNÛ
ÊÊY›ÜŠ˜\ˆLÙNÙŠÊÊ^Ý˜\ˆO\–ÛVÙ—NØÊKŠÙ‹JÛLKÊ_\É‰™
‹LKKLKJÌ‹JÌ‹Ê_NÜ™^ÜÏZJKÍÌÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
MŠKY[˜Ý[ÛŠ‹‹KËËJ^Ý˜\ˆKY
‹‹KËßKJNÚYŠ[ÊY›ÜŠÏV×KOLØO›[™ÝØJÊÊ[Ëš[™^ÙŠØWKš[™^
OOOKLI‰›Ëœ\Ú
ØWKš[™^
NÙ›ÜŠOLØO›[™ÝØJÊÊ[ØWKš[™^XÊÊ_NÜ™^ÜÏZJKŒÍMMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÌŽJKÏ]
ŒŽNLJK]
ÌŒŒÊKY[˜Ý[ÛŠ‹KËËJ^ÚYŠÏOO]›ÚY	‰ŠÏHL
KÏOO]›ÚY	‰ŠÏHL
KXÊ‹KJJ\™]\›ˆ[Ý˜\ˆOZK™]VÙWVÛ—NÚYŠJZK™]VÙWVÛ—O\ÏÛ[›™]È
KLK‹KK[UÚYK[RZYÚ
NÙ[ÙH™]\›ˆ[Ü™]\›ˆÉ‰˜I‰˜K˜ÛÛY\É‰š
‹KJK_NÜ™^ÜÏ\ŸJKMMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÍMMÊKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËËKJ^Ü™]\›ˆK[[X\^Y\‹ÛÜ›Õ[VJ‹KLKJK
žžKËËJ_NÜ™^ÜÏ\ŸJKMMLÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
ÎMMŠK[™]ÈÊLKŒLŒÌKML
K[™]ÈÊËLÍŒ
K[™]ÈÊÎKÍËML
KOY[˜Ý[ÛŠËËJ^ÛÏOO]›ÚY	‰ŠÏ^ßJNÝ˜\ˆO[Ë[PÛÛÜˆOO]›ÚYÛË[PÛÛÜŽš[Ë˜ÛÛY[™Õ[PÛÛÜˆOO]›ÚYÛË˜ÛÛY[™Õ[PÛÛÜŽœ‹[Ë™˜XÙPÛÛÜˆOO]›ÚYÛË™˜XÙPÛÛÜŽ›‹OY
KÚYKšZYÚ[JNÜË˜[œÛ]PØ[˜\ÊK[[X\^Y\‹žK[[X\^Y\‹žJKËœØØ[PØ[˜\ÊK[[X\^Y\‹œØØ[VK[[X\^Y\‹œØØ[VJNÙ›ÜŠ˜\ˆLÝK›[™ÝÝŠÊÊ^Ý˜\ˆO]VÝ—K[K[\Ù]ÛK[\Ù][SÙ™œÙ]žÞŒNŒKÏ[KÚYO[KšZYÚ[Kœ^[^žÏ[Kœ^[K^žKO[K˜ÛÛY\ÏÛ˜NÑHOO[[	‰ŠË™š[Ý[JK˜ÛÛÜ‹K˜[KÌMJKË™š[™XÝ
ËËJJK
ÏLKÊÏLKËOL‹KOL‹ˆOO[[	‰ŠË›[™TÝ[JK‹˜ÛÛÜ‹‹˜[KÌMJKK™˜XÙUÜ	‰œË›[™P™]ÙY[ŠË
ÙËÊKK™˜XÙTšYÚ	‰œË›[™P™]ÙY[Š
ÙËË
ÙËÊÞJKK™˜XÙP›ÝÛI‰œË›[™P™]ÙY[ŠÊÞK
ÙËÊÞJKK™˜XÙSY	‰œË›[™P™]ÙY[ŠËÊÞJJ__NÜ™^ÜÏY_JKÎNÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËJ^Ù›ÜŠ˜\ˆOY
‹KËË[JKLÛK›[™ÝÛ
ÊÊXVÛI‰˜VÛKš[™^OOZ	‰ŠVÛKš[™^\Š_NÜ™^ÜÏXßJKÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^Ý˜\ˆ]™]K]ÚYO]šZYÚÏ][[X\^Y\‹ÏSX]›X^
›Y
KOSX]›Z[Š‹œšYÚ
KOSX]›X^
Ü
KSX]›Z[ŠK˜›ÝÛJK‹KŽÚYŠÏOOL
Y›ÜŠOXNÝOÝJÊÊY›ÜŠ[ÎÜ–ÝWI‰™NÙŠÊÊ]\–ÝWVÙ—KJ]Ÿ‹š[™^OOKL_]‹š\ÚX›_‹˜[OOOL
I‰šœ\Ú
ŠNÙ[ÙHYŠÏOOLJY›ÜŠOXNÝOÝJÊÊY›ÜŠZNÜ–ÝWI‰™[ÎÙ‹KJ]\–ÝWVÙ—KJ]Ÿ‹š[™^OOKL_]‹š\ÚX›_‹˜[OOOL
I‰šœ\Ú
ŠNÙ[ÙHYŠÏOOLŠY›ÜŠO[ÝOXNÝKKJY›ÜŠ[ÎÜ–ÝWI‰™NÙŠÊÊ]\–ÝWVÙ—KJ]Ÿ‹š[™^OOKL_]‹š\ÚX›_‹˜[OOOL
I‰šœ\Ú
ŠNÙ[ÙHYŠÏOOLÊY›ÜŠO[ÝOXNÝKKJY›ÜŠZNÜ–ÝWI‰™[ÎÙ‹KJ]\–ÝWVÙ—KJ]Ÿ‹š[™^OOKL_]‹š\ÚX›_‹˜[OOOL
I‰šœ\Ú
ŠNÜ™]\›ˆË[\Ñ˜]ÛZ›[™ÝË[\ÕÝ[[Š™KNÜ™^ÜÏTßJKMÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒMÍŠKÏ]
MÌÊK]
MNJKY[˜Ý[ÛŠ‹KËËJ^ÙOOO]›ÚY	‰ŠOHL
KÏOO]›ÚY	‰ŠÏHL
KOOO]›ÚY	‰ŠOHL
K\œ˜^Kš\Ð\œ˜^JŠ_
VÛ—JNÙ›ÜŠ˜\ˆOLØO‹›[™ÝØJÊÊZ
–ØWKKÊNÚYŠJY›ÜŠ˜\ˆLÛËšZYÚÛ
ÊÊY›ÜŠ˜\ˆLÙËÚYÙŠÊÊ^Ý˜\ˆO[Ë™]VÛVÙ—NÝI‰›‹š[™^ÙŠKš[™^
HOOKLI‰™
KJ_\É‰˜ÊËÚYËšZYÚÊ_NÜ™^ÜÏ\ŸJKÍÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒMÍŠKÏ]
MÌÊK]
MNJKY[˜Ý[ÛŠ‹KËËKJ^ÚYŠÏOO]›ÚY	‰ŠÏHL
KÏOO]›ÚY	‰ŠÏHL
KOOO]›ÚY	‰ŠOHL
KJ™JJ^Ù›ÜŠ˜\ˆ[ŽÛYNÛ
ÊÊZ
ËJNÚYŠJY›ÜŠ˜\ˆLÙKšZYÚÙŠÊÊY›ÜŠ˜\ˆOLÝOKÚYÝJÊÊ^Ý˜\ˆZK™]VÙ—VÝWNÝ‰‰‹š[™^[‰‰‹š[™^YI‰™
‹Ê_[É‰˜ÊKÚYKšZYÚJ__NÜ™^ÜÏ\ŸJKÍMŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒMÍŠKÏ]
MÌÊK]
MNJKY[˜Ý[ÛŠ‹KËÊ^ÙOOO]›ÚY	‰ŠOHL
KÏOO]›ÚY	‰ŠÏHL
K\œ˜^Kš\Ð\œ˜^JŠ_
VÛ—JNÙ›ÜŠ˜\ˆOLÚOËšZYÚÚJÊÊY›ÜŠ˜\ˆOLØOËÚYØJÊÊ^Ý˜\ˆ[Ë™]VÚWVØWNÛ	‰›‹š[™^ÙŠš[™^
OOOKLI‰Š
JK
š[™^KÊJ_\É‰˜ÊËÚYËšZYÚÊ_NÜ™^ÜÏ\ŸJKÍŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒMÍŠKÏ]
MÌÊK]
MÌŒŠKY[˜Ý[ÛŠ‹KËÊ^ÙOOO]›ÚY	‰ŠOHL
KÏOO]›ÚY	‰ŠÏHL
NÙ›ÜŠ˜\ˆOLÚOËšZYÚÚJÊÊY›ÜŠ˜\ˆOLØOËÚYØJÊÊ^Ý˜\ˆ[Ë™]VÚWVØWNÚYŠ
^Ù›ÜŠ˜\ˆˆ[ˆŠZYŠ
œ›Ü\Y\ËŠJ^Ý˜\ˆO[–Ù—NÐ\œ˜^Kš\Ð\œ˜^JJ_
OVÝWJNÙ›ÜŠ˜\ˆLÝK›[™ÝÝŠÊÊ[œ›Ü\Y\ÖÙ—OOO]VÝ—I‰™
J___\É‰˜ÊËÚYËšZYÚÊ_NÜ™^ÜÏ\ŸJKŒÌÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒMÍŠKÏ]
MÌÊKY[˜Ý[ÛŠ‹‹J^ÜOO]›ÚY	‰ŠHL
KOO]›ÚY	‰ŠHL
NÙ›ÜŠ˜\ˆÏLÜÏKšZYÚÜÊÊÊY›ÜŠ˜\ˆÏLÛÏKÚYÛÊÊÊ^Ý˜\ˆOYK™]VÜ×VÛ×NÚYŠJ^Ý˜\ˆOZK™Ù]ÛÛ\Ú[Û‘Ü›Ý\

NØI‰˜K›Øš™XÝÉ‰˜K›Øš™XÝË›[™ÝŒ	‰™
KŠ__[‰‰˜ÊKÚYKšZYÚJ_NÜ™^ÜÏZJKMNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆXË˜ÛÛYR[™^\Ëš[™^ÙŠ
NÙ	‰šOOKLOØË˜ÛÛYR[™^\Ëœ\Ú

NˆY	‰šOOKLI‰˜Ë˜ÛÛYR[™^\ËœÜXÙJJ_NÜ™^ÜÏTßJKŒMÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÙÝœÙ]ÛÛ\Ú[ÛŠLLLLLJNœ™\Ù]ÛÛ\Ú[ÛŠLJ_NÜ™^ÜÏTßJKÎMNÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^ÚYŠ\[ÙˆOH›[X™\ˆŠZ˜Ø[˜XÚÜÖÝOYOO[[ÞØØ[˜XÚÎ™Ø[˜XÚÐÛÛ^˜ßN›ÚYÙ[ÙH›ÜŠ˜\ˆL]›[™ÝÜŽÜŠÊÊZ˜Ø[˜XÚÜÖÝÜ—WOYOO[[ÞØØ[˜XÚÎ™Ø[˜XÚÐÛÛ^˜ßN›ÚYNÜ™^ÜÏTßJKLÌMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËJ^Ù›ÜŠ˜\ˆOY
‹‹K[JKLÛK›[™ÝÛ
ÊÊXVÛKœÙ]ÛÛ\Ú[ÛØ[˜XÚÊËÊ_NÜ™^ÜÏXßJKÌŽLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
ÌÍŽ
KY[˜Ý[ÛŠ‹‹KËÊ^Ý˜\ˆOY
‹‹KË[ÊKOZK›X\
[˜Ý[ÛŠŠ^Ü™]\›ˆ‹š[™^JNØÊJNÙ›ÜŠ˜\ˆLÛK›[™ÝÛ
ÊÊZVÛKš[™^XVÛ_NÜ™^ÜÏZJKŒLÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÍ
KÏ]
MNÊKY[˜Ý[ÛŠ‹Š^Ý˜\ˆO\‹[[X\^Y\‹[[X\Ï\‹[[X\^Y\‹ÏSX]™›ÛÜŠK[UÚY
œËœØØ[V
KOSX]™›ÛÜŠK[RZYÚ
œËœØØ[VJKOXÊ‹ÛÜ›šY]Ëž\ËžËL
K\Ë˜Ý[Y[™ÖY
‹ÛÜ›šY]ËœšYÚ\ËžËL
JÜË˜Ý[Y[™ÖXÊ‹ÛÜ›šY]ËžK\ËžKKÌ‹L
K\Ë˜Ý[Y[™ÖKOY
‹ÛÜ›šY]Ë˜›ÝÛK\ËžKKÌ‹L
JÜË˜Ý[Y[™ÖNÜ™]\›žÛY˜KšYÚ›Ü™‹›ÝÛN__NÜ™^ÜÏZJKMLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLÌJKÏ]
ÌÊKY[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOV×JKÏOO]›ÚY	‰ŠÏL
KK›[™ÝLÝ˜\ˆÏ\‹[[X\^Y\‹OY
‹ŠNÜ™]\›ˆËœÚÚ\Ý[	‰›ËœØÜ›Û˜XÝÜ–OOLI‰›ËœØÜ›Û˜XÝÜ–OOOLI‰ŠK›YLKœšYÚ\‹ÚYKÜLK˜›ÝÛO\‹šZYÚ
KÊ‹KËJK_NÜ™^ÜÏZJKMÌŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KÊ^ÛŸ
[™]È
NÝ˜\ˆÏ\Ë˜˜\ÙU[UÚYO\Ë˜˜\ÙU[RZYÚO\Ë[[X\^Y\‹LLØI‰Š_
OXKœØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKXKž
ÙKœØÜ›Û
ŠKXKœØÜ›Û˜XÝÜ–
KÊXKœØØ[VXKžJÙKœØÜ›ÛJŠKXKœØÜ›Û˜XÝÜ–JKJXKœØØ[VJNÝ˜\ˆO[
Ú
›ÊÜ‰LŠŠËÌŠKYŠÜŠŠKÌŠNÜ™]\›ˆ‹œÙ]
KŠ_NÜ™^ÜÏXßJKŽMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆXË˜˜\ÙU[RZYÚXË[[X\^Y\‹LÜ™]\›ˆ‰‰ŠOO]›ÚY	‰Š\‹œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK\‹žJÙœØÜ›ÛJŠK\‹œØÜ›Û˜XÝÜ–JK
\‹œØØ[VJKŠÝ
ŠÌŠJÚNÜ™^ÜÏTßJKMLLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KËÊ^Ù_
O[™]È
NÝ˜\ˆO[Ë˜˜\ÙU[UÚYO[Ë˜˜\ÙU[RZYÚ[Ë[[X\^Y\ŽÛ	‰Šß
Ï[œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK\‹JžJÜËœØÜ›ÛJŠK[œØÜ›Û˜XÝÜ–JJKJ[œØØ[VKZJž
ÜËœØÜ›Û
ŠK[œØÜ›Û˜XÝÜ–
JKJ[œØØ[V
NÝ˜\ˆ[ÓX]™›ÛÜŠ‹ÊKÌŠJNœ‹ÊKÌŠKO[ÓX]™›ÛÜŠ

Ù‰LŠ‹JšJKÚJNŠ
Ù‰LŠ‹JšJKÚNÜ™]\›ˆKœÙ]
KŠ_NÜ™^ÜÏXßJKLNLŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^Ý˜\ˆZ˜˜\ÙU[RZYÚZ[[X\^Y\ŽÜ™]\›ˆ‰‰Šß
Ï[‹œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK]J‹žJØËœØÜ›ÛJŠK[‹œØÜ›Û˜XÝÜ–JJKŠ[‹œØØ[VJKÓX]™›ÛÜŠÊ‹ÌŠJNÊ‹ÌŠ_NÜ™^ÜÏTßJKMŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏY[˜Ý[ÛŠ‹‹KËËJ^Ù›ÜŠ˜\ˆOY
‹KËË[JKLÛK›[™ÝÛ
ÊÊXVÛI‰ŠVÛKš[™^OOZØVÛKš[™^\Ž˜VÛKš[™^OO\‰‰ŠVÛKš[™^Z
J_NÜ™^ÜÏXßJKMÌŽNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆXË˜˜\ÙU[UÚYXË[[X\^Y\‹LÜ™]\›ˆ‰‰Š
\‹œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK\‹ž
ÙœØÜ›Û
ŠK\‹œØÜ›Û˜XÝÜ–
K
\‹œØØ[V
KŠÝ
šNÜ™^ÜÏTßJKÌÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÌŽJKÏ]
ŽML
K]
ŒNJKY[˜Ý[ÛŠ‹KËËJ^Ü™]\›ˆß
Ï[™]È

JKËžY
‹ËJKËžOXÊKËJKßNÜ™^ÜÏ\ŸJKŽMLŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆXË˜˜\ÙU[RZYÚXË[[X\^Y\‹LÜ™]\›ˆ‰‰Š
\‹œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠK\‹žJÙœØÜ›ÛJŠK\‹œØÜ›Û˜XÝÜ–JK
\‹œØØ[VJKŠÝ
šNÜ™^ÜÏTßJKÍÌÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÎŠKÏ]
ÍML
KY[˜Ý[ÛŠ‹‹KËËJ^ÚYŠÊ^Ý˜\ˆKY
‹‹KË[JKLÙ›ÜŠOLØOË›[™ÝØJÊÊYŠÏ[ÖØWKÙZYÚÚYŠJL
JY›ÜŠOLØO›[™ÝØJÊÊ^Ù›ÜŠ˜\ˆOXË”“‘™œ˜XÊ
J™‹LOKLKLÞË›[™ÝÞ
ÊÊZYŠŠÏ[ÖÞKÙZYÚO]Š^Ý˜\ˆÏ[ÖÞKš[™^ÛOP\œ˜^Kš\Ð\œ˜^JÊOÙÖÓX]™›ÛÜŠË”“‘™œ˜XÊ
J™Ë›[™Ý
WN™ÎØœ™XZß[ØWKš[™^[___NÜ™^ÜÏZJKLMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NMŠKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËÊ^Ü™]\›ˆ
‹KËÊKžNÜ™^ÜÏ\ŸJKNMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒNJKÏY[˜Ý[ÛŠ‹‹KËÊ^ÛOO]›ÚY	‰ŠHL
K_
O[™]È
NÝ˜\ˆO[Ë˜˜\ÙU[UÚYO[Ë˜˜\ÙU[RZYÚ[Ë[[X\^Y\ŽÛ	‰Šß
Ï[œØÙ[™K˜Ø[Y\˜\Ë›XZ[ŠKZJž
ÜËœØÜ›Û
ŠK[œØÜ›Û˜XÝÜ–
JK\‹JžJÜËœØÜ›ÛJŠK[œØÜ›Û˜XÝÜ–JJKJ[œØØ[VJ[œØØ[VJNÝ˜\ˆZÚKO\‹ØNÜ™]\›ˆ‰‰ŠSX]™›ÛÜŠŠKOSX]™›ÛÜŠJJKKœÙ]
‹J_NÜ™^ÜÏXßJKŒÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NMŠKÏ]
ŒNJK[™]ÈËY[˜Ý[ÛŠ‹KËÊ^Ü™]\›ˆ
‹KËÊKž_NÜ™^ÜÏ\ŸJKLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐØ[Ý[]Q˜XÙ\Ð]
ÌŒŒÊKØ[Ý[]Q˜XÙ\ÕÚ][Ž
MÌÊKÚXÚÒ\ÛÐ›Ý[™Î
ÌÍLŽ
KÛÜN
MÎJKÜ™X]Qœ›ÛU[\Î
ÎNJKÝ[›Ý[™Î
NMMJKÝ[[\Î
ÌÊKš[
ÍLLÍÊKš[\•[\Î
LÊKš[™žR[™^
LŽLŠKš[™[N
ŒMLJK›Ü‘XXÚ[N
MÍMŒ
KÙ]Ý[[\Ñ[˜Ý[ÛŽ
ÌÌJKÙ][P]
ÍŒÊKÙ][P]ÛÜ›N
ŒM
KÙ][PÛÜ›™\œÎ
MNŠKÙ][PÛÜ›™\œÑ[˜Ý[ÛŽ
LMÍN
KÙ][\ÕÚ][Ž
ÌÎŠKÙ][\ÕÚ][”Ú\N
LLMJKÙ][\ÕÚ][•ÛÜ›N
MLŒÊKÙ][UÕÛÜ›[˜Ý[ÛŽ
ÎLMÊKÙ][UÕÛÜ›Q[˜Ý[ÛŽ
Œ™LÊKÙ][UÕÛÜ›Q[˜Ý[ÛŽ
NN
KÙ]ÛÜ›Õ[V[˜Ý[ÛŽ
MŒLLÊKÙ]ÛÜ›Õ[VQ[˜Ý[ÛŽ
MŽLŠKÙ]ÛÜ›Õ[VQ[˜Ý[ÛŽ
MMÍŒŠK\Õ[P]
LLJK\Õ[P]ÛÜ›N
MLŠK^YÛÛ˜[Ý[›Ý[™Î
LM
K^YÛÛ˜[Ý[[\Î
MÍ
K^YÛÛ˜[Ù][PÛÜ›™\œÎ
ÌŒŽJK^YÛÛ˜[[UÕÛÜ›N
NNMLJK^YÛÛ˜[ÛÜ›Õ[VN
ŒJK\Ò[“^Y\›Ý[™Î
ŒŽNLJK\ÛÛY]šXÐÝ[[\Î
MN
K\ÛÛY]šXÕ[UÕÛÜ›N
MLÊK\ÛÛY]šXÕÛÜ›Õ[VN
MŽMÊK][P]
ÌMMN
K][P]ÛÜ›N
ŒÌÊK][\Ð]
MLJK˜[™ÛZ^™N
ÍÌÎJK™[[Ý™U[P]
ŒÍMMÊK™[[Ý™U[P]ÛÜ›N
MMÎ
K™[™\‘XYÎ
MMLÌÊK™\XÙPžR[™^
ÎNÊK[Ý[
ÌÊKÙ]ÛÛ\Ú[ÛŽ
MÌŽ
KÙ]ÛÛ\Ú[Û™]ÙY[Ž
ÍÌŠKÙ]ÛÛ\Ú[ÛžQ^Û\Ú[ÛŽ
ÍMŒJKÙ]ÛÛ\Ú[ÛžT›Ü\N
Í
KÙ]ÛÛ\Ú[Û‘œ›ÛPÛÛ\Ú[Û‘Ü›Ý\
ŒÌÌÊKÙ]^Y\ÛÛ\Ú[Û’[™^
MNJKÙ][PÛÛ\Ú[ÛŽ
ŒMÍŠKÙ][R[™^Ø[˜XÚÎ
ÎMNÊKÙ][SØØ][ÛØ[˜XÚÎ
LÌM
KÚY™›N
ÌŽLÊKÝYÙÙ\™YÝ[›Ý[™Î
ŒLÌJKÝYÙÙ\™YÝ[[\Î
MLÊKÝYÙÙ\™Y[UÕÛÜ›N
MÌŒŠKÝYÙÙ\™Y[UÕÛÜ›N
ŽM
KÝYÙÙ\™YÛÜ›Õ[VN
MLL
KÝYÙÙ\™YÛÜ›Õ[VN
LNL
KÝØ\žR[™^
MŒ
K[UÕÛÜ›
MÌŽJK[UÕÛÜ›N
ÌÌŠK[UÕÛÜ›N
ŽML
KÙZYÚY˜[™ÛZ^™N
ÍÌÍŠKÛÜ›Õ[V
LMJKÛÜ›Õ[VN
NMŠKÛÜ›Õ[VN
ŒÌŽ
__JKLNLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÓÔ•ÑÓÓSŒTÓÓQU’PÎŒKÕQÑÑT‘QŒ‹VQÓÓSŒß_JKŒNŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ^ÓÔ’QS•USÓŽ
LNLÊ_NÜ™^ÜÏYJKŒLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLŽLJKÏ]
ŒNŽJK^ÐÛÛ\Û™[Î
LŠK\œÙ\œÎ
MÍŠK›Ü›X]Î
ÍJK[XYÙPÛÛXÝ[ÛŽ
MLÍŠK\œÙUÕ[[X\
ÌNNJK[N
ŒÌŽJK[[X\
LÍJK[[X\Ü™X]ÜŽ
NLÎJK[[X\˜XÝÜžN
ŒŽJK[\Ù]
ÌÍŒŽJK[[X\^Y\Ž
ŒŠKÜšY[][ÛŽ
LNLÊK^Y\‘]N
MMÍÊKX\]N
ÌL
KØš™XÝ^Y\Ž
Ì
_NÚY
LKË“Ô’QS•USÓŠK™^ÜÏZJKMMÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LNLÊK]
MMM
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠJ^ÙOOO]›ÚY	‰ŠO^ßJK\Ë›˜[YOZ
K›˜[YH‹›^Y\ˆŠK\ËšYZ
KšY‹
K\ËžZ
Kž‹
K\ËžOZ
KžH‹
K\ËÚYZ
KÚY‹
K\ËšZYÚZ
KšZYÚ‹
K\Ë[UÚYZ
K[UÚY‹
K\Ë[RZYÚZ
K[RZYÚ‹
K\Ë˜˜\ÙU[UÚYZ
K˜˜\ÙU[UÚY‹\Ë[UÚY
K\Ë˜˜\ÙU[RZYÚZ
K˜˜\ÙU[RZYÚ‹\Ë[RZYÚ
K\Ë›ÜšY[][ÛZ
K›ÜšY[][Ûˆ‹Ë“Ô•ÑÓÓS
K\ËÚY[”^[ÏZ
KÚY[”^[È‹\ËÚY
\Ë˜˜\ÙU[UÚY
K\ËšZYÚ[”^[ÏZ
KšZYÚ[”^[È‹\ËšZYÚ
\Ë˜˜\ÙU[RZYÚ
K\Ë˜[OZ
K˜[H‹JK\Ëš\ÚX›OZ
Kš\ÚX›H‹L
K\Ëœ›Ü\Y\ÏZ
Kœ›Ü\Y\È‹×JK\Ëš[™^\ÏZ
Kš[™^\È‹×JK\Ë˜ÛÛYR[™^\ÏZ
K˜ÛÛYR[™^\È‹×JK\Ë˜Ø[˜XÚÜÏZ
K˜Ø[˜XÚÜÈ‹×JK\Ë˜›ÙY\ÏZ
K˜›ÙY\È‹×JK\Ë™]OZ
K™]H‹×JK\Ë[[X\^Y\Z
K[[X\^Y\ˆ‹[
K\Ëš^ÚYS[™ÝZ
Kš^ÚYS[™Ý‹
K\ËœÝYÙÙ\^\ÏZ
KœÝYÙÙ\^\È‹žHŠK\ËœÝYÙÙ\’[™^Z
KœÝYÙÙ\’[™^‹›ÙŠ__JNÜ™^ÜÏ\ŸJKÌLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LNLÊK]
MMM
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠJ^ÙOOO]›ÚY	‰ŠO^ßJK\Ë›˜[YOZ
K›˜[YH‹›X\ŠK\ËÚYZ
KÚY‹
K\ËšZYÚZ
KšZYÚ‹
K\Ëš[™š[š]OZ
Kš[™š[š]H‹LJK\Ë[UÚYZ
K[UÚY‹
K\Ë[RZYÚZ
K[RZYÚ‹
K\ËÚY[”^[ÏZ
KÚY[”^[È‹\ËÚY
\Ë[UÚY
K\ËšZYÚ[”^[ÏZ
KšZYÚ[”^[È‹\ËšZYÚ
\Ë[RZYÚ
K\Ë™›Ü›X]Z
K™›Ü›X]‹[
K\Ë›ÜšY[][ÛZ
K›ÜšY[][Ûˆ‹Ë“Ô•ÑÓÓS
K\Ëœ™[™\“Ü™\Z
Kœ™[™\“Ü™\ˆ‹œšYÚYÝÛˆŠK\Ë™\œÚ[ÛZ
K™\œÚ[Ûˆ‹ŒHŠK\Ëœ›Ü\Y\ÏZ
Kœ›Ü\Y\È‹ßJK\Ë›^Y\œÏZ
K›^Y\œÈ‹×JK\Ëš[XYÙ\ÏZ
Kš[XYÙ\È‹×JK\Ë›Øš™XÝÏZ
K›Øš™XÝÈ‹×JK\œ˜^Kš\Ð\œ˜^J\Ë›Øš™XÝÊ_
\Ë›Øš™XÝÏV×JK\Ë˜ÛÛ\Ú[ÛZ
K˜ÛÛ\Ú[Ûˆ‹ßJK\Ë[\Ù]ÏZ
K[\Ù]È‹×JK\Ëš[XYÙPÛÛXÝ[ÛœÏZ
Kš[XYÙPÛÛXÝ[ÛœÈ‹×JK\Ë[\ÏZ
K[\È‹×JK\Ëš^ÚYS[™ÝZ
Kš^ÚYS[™Ý‹
K\ËœÝYÙÙ\^\ÏZ
KœÝYÙÙ\^\È‹žHŠK\ËœÝYÙÙ\’[™^Z
KœÝYÙÙ\’[™^‹›ÙŠ__JNÜ™^ÜÏ\ŸJKÌŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
MMM
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^ÛOO]›ÚY	‰Š^ßJK\Ë›˜[YOXÊ‹›˜[YH‹›Øš™XÝ^Y\ˆŠK\ËšYXÊ‹šY‹
K\Ë›ÜXÚ]OXÊ‹›ÜXÚ]H‹JK\Ëœ›Ü\Y\ÏXÊ‹œ›Ü\Y\È‹ßJK\Ëœ›Ü\U\\ÏXÊ‹œ›Ü\]\\È‹ßJK\Ë\OXÊ‹\H‹›Øš™XÝÜ›Ý\ŠK\Ëš\ÚX›OXÊ‹š\ÚX›H‹L
K\Ë›Øš™XÝÏXÊ‹›Øš™XÝÈ‹×JK\œ˜^Kš\Ð\œ˜^J\Ë›Øš™XÝÊ_
\Ë›Øš™XÝÏV×J__JNÜ™^ÜÏZJKNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LNLÊKÏY[˜Ý[ÛŠ
^Ü™]\›ˆZÓÝÙ\Ø\ÙJ
KOOHš\ÛÛY]šXÈÙ’TÓÓQU’PÎšOOHœÝYÙÙ\™YÙ”ÕQÑÑT‘QšOOHš^YÛÛ˜[Ù’VQÓÓS™“Ô•ÑÓÓSNÜ™^ÜÏXßJKŒMÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍJKÏ]
ŒÍŠK]
NLÊK]
NM
K]
ÌŒJKOY[˜Ý[ÛŠËËKKŠ^Ý˜\ˆNÜÝÚ]Ú
Ê^ØØ\ÙHT”VWÌ‘OXÊËKKŠNØœ™XZÎØØ\ÙHÔÕŽOZ
ËKKŠNØœ™XZÎØØ\ÙH•SQÒ”ÓÓŽO\ŠËKŠNØœ™XZÎØØ\ÙH•ÑSQRTÕTŽO[ŠËKŠNØœ™XZÎÙY˜][˜ÛÛœÛÛKØ\›Š•[œ™XÛÙÛš^™Y[[X\]H›Ü›X]ˆŠÛÊKO[[\™]\›ˆ_NÜ™^ÜÏY_JKŒÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍJKÏ]
MMÍÊK]
ÌL
K]
ŒÌŽJKY[˜Ý[ÛŠKËËKJ^Ù›ÜŠ˜\ˆ[™]ÈÊÝ[UÚY›Ë[RZYÚš_JK[™]È
Û˜[YN™K[UÚY›Ë[RZYÚšK›Ü›X]™T”VWÌ‘^Y\œÎ–Û_JKOV×K\Ë›[™ÝOLLÞË›[™ÝÞ
ÊÊ^ÝVÞOV×NÙ›ÜŠ˜\ˆÏ\ÖÞKOLÞOË›[™ÝÞJÊÊ^Ý˜\ˆ\\œÙR[
ÖÞWKL
NÚ\Ó˜SŠ
_OOKLOÝVÞVÞWOXOÛ[›™]ÈŠLKKËJNVÞVÞWO[™]ÈŠKËJ_[OOOL	‰ŠOYË›[™Ý
_\™]\›ˆ‹ÚY[ÚY[K‹šZYÚ[šZYÚ]‹‹ÚY[”^[Ï[ÚY[”^[Ï[J›Ë‹šZYÚ[”^[Ï[šZYÚ[”^[Ï]ŠšK™]O]KŸNÜ™^ÜÏ[ŸJKNLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍJKÏ]
ŒÍŠKY[˜Ý[ÛŠ‹‹KËÊ^Ý˜\ˆO[‹š[J
KœÜ]
˜
K›X\
[˜Ý[ÛŠ
^Ü™]\›ˆœÜ]
‹Š_JKOXÊ‹KKËÊNÜ™]\›ˆK™›Ü›X]YÔÕ‹_NÜ™^ÜÏZJKMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMÍÊKÏ]
ŒÌŽJKY[˜Ý[ÛŠ‹Š^Ù›ÜŠ˜\ˆOV×KÏLÜÏ‹›^Y\‹›[™ÝÜÊÊÊ^Ù›ÜŠ˜\ˆÏ\‹›^Y\–Ü×KO[™]È
Û˜[YN›Ë›˜[YKÚY›ËÚYZYÚ›ËšZYÚ[UÚY›Ë[\Ú^™K[RZYÚ›Ë[\Ú^™Kš\ÚX›N›Ëš\ÚX›OOOL_JKOV×KV×KLÙË™]K›[™ÝÙŠÊÊ^Ù›ÜŠ˜\ˆOLÝOË™]VÙ—K›[™ÝÝJÊÊ^Ý˜\ˆ[Ë™]VÙ—VÝWKLKNÝ‹LOÛO[™]ÈÊK‹K‹Ë[\Ú^™KË[\Ú^™JN›O[Û[›™]ÈÊKLKK‹Ë[\Ú^™KË[\Ú^™JKKœ\Ú
J_[œ\Ú
JKOV×_ZK™]O[Kœ\Ú
J_\™]\›ˆ_NÜ™^ÜÏZJKMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍŒŽJKÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆV×KV×KOLÙO›^Y\‹›[™ÝÙJÊÊ^Ý˜\ˆÏZ›^Y\–ÙWKÏ\Ë[\Ù]˜[YNÛÈOOHˆ‰‰›‹š[™^ÙŠÊOOOKLI‰Š‹œ\Ú
ÊK‹œ\Ú
™]È
ËË[\Ú^™KË[\Ú^™K
JJ_\™]\›ˆŸNÜ™^ÜÏXßJKÌŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍJKÏ]
ÌL
K]
MŠK]
MÊKY[˜Ý[ÛŠKËÊ^ÚYŠË›^Y\‹›[™ÝOOL
\™]\›ˆÛÛœÛÛKØ\›Š“›È^Y\œÈ›Ý[™[ˆHÙ[YZ\Ý\ˆX\ˆŠÙJK[Ù›ÜŠ˜\ˆOLOLLÛË›^Y\‹›[™ÝÛ
ÊÊ\Ë›^Y\–ÛKÚYšI‰ŠO\Ë›^Y\–ÛKÚY
KË›^Y\–ÛKšZYÚ˜I‰ŠO\Ë›^Y\–ÛKšZYÚ
NÝ˜\ˆ[™]ÈÊÝÚYšKZYÚ˜K˜[YN™K[UÚYœË›^Y\–ÌK[\Ú^™K[RZYÚœË›^Y\–ÌK[\Ú^™K›Ü›X]™•ÑSQRTÕTŸJNÜ™]\›ˆ‹›^Y\œÏZ
ËÊK‹[\Ù]Ï\ŠÊKŸNÜ™^ÜÏ[ŸJKLŽÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ô\œÙU[S^Y\œÎ
MŠK\œÙU[\Ù]Î
MÊK\œÙUÙ[YZ\Ý\Ž
ÌŒJ__JKMÍŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ñœ›ÛSÜšY[][Û”Ýš[™Î
JK\œÙN
ŒMÍÊK\œÙL‘\œ˜^N
ŒÍŠK\œÙPÔÕŽ
NLÊK[\XÝ
LŽÌÊK[Y
MÍŒJ__JKLLŒÌÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÎLŽLJKÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ‹‹KËËOLÚO›^Y\œË›[™ÝÚJÊÊ^ÜZ›^Y\œÖÚWKÏ[[Ù›ÜŠ˜\ˆOLØO‹™]K›[™ÝØJÊÊ^ÛÏ\‹™]VØWNÙ›ÜŠ˜\ˆLÛË›[™ÝÛ
ÊÊ[[ÖÛKJOO[[‹š[™^
I‰ŠOZ[\ÖÛ‹š[™^VÌ—KÏZ[\Ù]ÖÙWK‹ÚY\Ë[UÚY‹šZYÚ\Ë[RZYÚË[T›Ü\Y\É‰œË[T›Ü\Y\ÖÛ‹š[™^\Ë™š\œÝÚYI‰Š‹œ›Ü\Y\ÏY
‹œ›Ü\Y\ËË[T›Ü\Y\ÖÛ‹š[™^\Ë™š\œÝÚYJJJ___NÜ™^ÜÏXßJKNŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ]Ú[™ÝË˜]ØŠ
KÏY›[™Ý[™]È\œ˜^JËÍ
KLÜÎÜŠÏM
ZÜ‹ÍOJ˜Ú\ÛÙP]
Š_˜Ú\ÛÙP]
ŠÌJO˜Ú\ÛÙP]
ŠÌŠOMŸ˜Ú\ÛÙP]
ŠÌÊO
OŒÜ™]\›ˆNÜ™^ÜÏTßJKLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍŒŽJKÏY[˜Ý[ÛŠ
^Ý˜\ˆ‹‹OV×NÙ›ÜŠLÜš[XYÙPÛÛXÝ[ÛœË›[™ÝÜŠÊÊY›ÜŠ˜\ˆÏZš[XYÙPÛÛXÝ[ÛœÖÜ—KÏ\Ëš[XYÙ\ËOLÚOË›[™ÝÚJÊÊ^Ý˜\ˆO[ÖÚWK^ÞŒN˜KšZYÚZ[RZYÚNÛ[™]È
Kš[XYÙKK™ÚYKÚYKšZYÚ›ÚY›ÚY
K‹\]U[Q]JKÚYKšZYÚ
K[\Ù]Ëœ\Ú
Š_Y›ÜŠLÜ[\Ù]Ë›[™ÝÜŠÊÊ^ÛZ[\Ù]ÖÜ—NÙ›ÜŠ˜\ˆ[‹[SX\™Ú[‹O[‹[SX\™Ú[‹LOLLÏ[‹™š\œÝÚYÙÏ‹™š\œÝÚY
Û‹Ý[	‰ŠVÙ×OVÙ‹K—KŠÏ[‹[UÚY
Û‹[TÜXÚ[™ËŠÊËJOO[‹Ý[
JÊËOOO[‹˜ÛÛ[[œÉ‰Š[‹[SX\™Ú[‹JÏ[‹[RZYÚ
Û‹[TÜXÚ[™ËOL
ÊËOO[‹œ›ÝÜÊJJJNÙÊÊÊNß\™]\›ˆ_NÜ™^ÜÏXßJKÎMÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆÙ]™\œšY\ˆ™\œšY\œÐ]ÜÝÝ]™YO‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏY[˜Ý[ÛŠ‹Š^ÚYŠ\Š\™]\›žÚNŒ^Y\œÎš›^Y\œË˜[YNˆˆ‹ÜXÚ]NŒKš\ÚX›NˆLŒNŒNÝ˜\ˆO\‹ž
Ù
‹œÝ\‹
Jš[]ÚY
Ù
‹›Ù™œÙ]‹
KÏ\‹žJÙ
‹œÝ\H‹
Jš[ZZYÚ
Ù
‹›Ù™œÙ]H‹
NÜ™]\›žÚNŒ^Y\œÎœ‹›^Y\œË˜[YN›‹›˜[YJÜ‹›˜[YJÈ‹È‹ÜXÚ]N›‹›ÜXÚ]Jœ‹›ÜXÚ]Kš\ÚX›N›‹š\ÚX›I‰œ‹š\ÚX›K›‹ž
ÙKN›‹žJÜß_NÜ™^ÜÏXßJKŽNLŒŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏLŒMÍÍLLÌÍÍNMLÍŽÌLL‹ÏY[˜Ý[ÛŠ
^Ý˜\ˆHHJ	”ÊKHHJ	
KOHHJ	™
NÚZ	LÍŽÌLLNÝ˜\ˆÏLÏHLNÜ™]\›ˆ‰‰›‰‰™OÊÏSX]”KÌ‹ÏHL
Nœ‰‰›‰‰ˆYOÊÏSX]”KÏHLJNœ‰‰ˆ[‰‰™OÊÏSX]”KÌ‹ÏHLJNœ‰‰ˆ[‰‰ˆYOÊÏLÏHL
Nˆ\‰‰›‰‰™OÊÏLÊ“X]”KÌ‹ÏHLJNˆ\‰‰›‰‰ˆYOÊÏSX]”KÏHL
Nˆ\‰‰ˆ[‰‰™OÊÏLÊ“X]”KÌ‹ÏHL
Nˆ\‰‰ˆ[‰‰ˆYI‰ŠÏLÏHLJKÙÚYš›\YÜš^›Û[œ‹›\Y™\XØ[›‹›\Y[QXYÛÛ˜[™K›Ý][ÛŽœË›\Y›ß_NÜ™^ÜÏXßJKLŒÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏ]
ÎMÍÊKY[˜Ý[ÛŠŠ^Ù›ÜŠ˜\ˆV×KOV×KÏXÊŠNÜËšOË›^Y\œË›[™ÝK›[™ÝŒÊ^ÚYŠËšO\Ë›^Y\œË›[™Ý
^ÚYŠK›[™ÝJ^ØÛÛœÛÛKØ\›Š•[[X\\œÙ\‹œ\œÙU[Y”ÓÓˆH[˜[Y^Y\ˆÜ›Ý\Y\˜\˜ÚHŠNØœ™XZß\ÏYKœÜ

NØÛÛ[Y_]˜\ˆÏ\Ë›^Y\œÖÜËšWNÚYŠËšJÊËË\HOOHš[XYÙ[^Y\ˆŠ^ÚYŠË\OOOH™Ü›Ý\Š^Ý˜\ˆOXÊ‹ËÊNÙKœ\Ú
ÊKÏZ_XÛÛ[Y_]˜\ˆOY
Ë›Ù™œÙ]‹
JÙ
ËœÝ\‹
KY
Ë›Ù™œÙ]H‹
JÙ
ËœÝ\H‹
NÛ‹œ\Ú
Û˜[YNœË›˜[YJÛË›˜[YK[XYÙN›Ëš[XYÙKœËž
ØJÛËžNœËžJÛ
ÛËžK[NœË›ÜXÚ]J›Ë›ÜXÚ]Kš\ÚX›NœËš\ÚX›I‰›Ëš\ÚX›K›Ü\Y\Î™
Ëœ›Ü\Y\È‹ßJ_J_\™]\›ˆŸNÜ™^ÜÏZJKNMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LLŒÌÊKÏ]
LJK]
LNLÊK]
Œ
K]
ÍJKO]
JKÏ]
ÌL
KÏ]
LŒÍJKO]
ŒŒLJKO]
ŽŒ
K]
ŒNJKY[˜Ý[ÛŠK‹J^Ý˜\ˆ\ŠŠKÏ[™]ÈÊÝÚYžÚYZYÚžšZYÚ˜[YNK[UÚYž[]ÚY[RZYÚž[ZZYÚÜšY[][ÛŽ™J›ÜšY[][ÛŠK›Ü›X]›‹•SQÒ”ÓÓ‹™\œÚ[ÛŽž™\œÚ[Û‹›Ü\Y\Îžœ›Ü\Y\Ë™[™\“Ü™\Žžœ™[™\›Ü™\‹[™š[š]Nžš[™š[š]_JNÚYŠË›ÜšY[][ÛOOZ’VQÓÓS
ZYŠËš^ÚYS[™Ý^š^ÚY[[™ÝËœÝYÙÙ\^\Ï^œÝYÙÙ\˜^\ËËœÝYÙÙ\’[™^^œÝYÙÙ\š[™^ËœÝYÙÙ\^\ÏOOHžHŠ^Ý˜\ˆOJË[RZYÚYËš^ÚYS[™Ý
KÌŽÙËÚY[”^[ÏYË[UÚY
ŠËÚY
ËJKËšZYÚ[”^[ÏYËšZYÚ
ŠËš^ÚYS[™Ý
ÞJJÞ_Y[Ù^Ý˜\ˆJË[UÚYYËš^ÚYS[™Ý
KÌŽÙËÚY[”^[ÏYËÚY
ŠËš^ÚYS[™Ý
Õ
JÕËšZYÚ[”^[ÏYË[RZYÚ
ŠËšZYÚ
ËJ_YË›^Y\œÏXJJKËš[XYÙ\Ï[Ê
NÝ˜\ˆÏ[

NÜ™]\›ˆË[\Ù]ÏPË[\Ù]ËËš[XYÙPÛÛXÝ[ÛœÏPËš[XYÙPÛÛXÝ[ÛœËË›Øš™XÝÏZJ
KË[\ÏXÊÊK
ÊKßNÜ™^ÜÏYŸJKLŒŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NM
KÏ]
ŽNLŒ
KY[˜Ý[ÛŠJ^Ü™]\›žÞ™KžN™Kž__KVÈšY‹›˜[YH‹\H‹œ›Ý][Ûˆ‹œ›Ü\Y\È‹š\ÚX›H‹ž‹žH‹ÚY‹šZYÚ—KY[˜Ý[ÛŠKËÊ^ÜÏOO]›ÚY	‰ŠÏL
KÏOO]›ÚY	‰ŠÏL
NÝ˜\ˆOY
KŠNÚYŠKž
Ï\ËKžJÏ[ËK™ÚY
^Ý˜\ˆOXÊK™ÚY
NÚK™ÚYXK™ÚYK™›\YÜš^›Û[XK™›\YÜš^›Û[K™›\Y™\XØ[XK™›\Y™\XØ[K™›\Y[QXYÛÛ˜[XK™›\Y[QXYÛÛ˜[Y[ÙHKœÛ[[™OÚKœÛ[[™OYKœÛ[[™K›X\

N™KœÛYÛÛÚKœÛYÛÛYKœÛYÛÛ‹›X\

N™K™[\ÙOÚK™[\ÙOYK™[\ÙN™K^ÚK^YK^™KœÚ[ÚKœÚ[HLšKœ™XÝ[™ÛOHLÜ™]\›ˆ_NÜ™^ÜÏ[ŸJKŒŒLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MMM
KÏ]
LŒŒJK]
Ì
K]
ÎMÍÊKY[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆÏV×KÏV×KO\ŠJNÚKšOK›^Y\œË›[™ÝË›[™ÝŒÊ^ÚYŠKšOZK›^Y\œË›[™Ý
^ÚYŠË›[™ÝJ^ØÛÛœÛÛKØ\›Š•[[X\\œÙ\‹œ\œÙU[Y”ÓÓˆH[˜[Y^Y\ˆÜ›Ý\Y\˜\˜ÚHŠNØœ™XZßZO[ËœÜ

NØÛÛ[Y_]˜\ˆOZK›^Y\œÖÚKšWNÚYŠKšJÊËK›ÜXÚ]JZK›ÜXÚ]KKš\ÚX›OZKš\ÚX›I‰˜Kš\ÚX›KK\HOOH›Øš™XÝÜ›Ý\Š^ÚYŠK\OOOH™Ü›Ý\Š^Ý˜\ˆ\ŠKKJNÛËœ\Ú
JKO[XÛÛ[Y_XK›˜[YOZK›˜[YJØK›˜[YNÙ›ÜŠ˜\ˆZKž
Ù
KœÝ\‹
JÙ
K›Ù™œÙ]‹
KOZKžJÙ
KœÝ\H‹
JÙ
K›Ù™œÙ]H‹
KV×KOLÛOK›Øš™XÝË›[™ÝÛJÊÊ^Ý˜\ˆXÊK›Øš™XÝÖÛWK‹JNÝ‹œ\Ú

_]˜\ˆÏ[™]È
JNÙË›Øš™XÝÏ]‹Ëœ\Ú
Ê_\™]\›ˆßNÜ™^ÜÏ[ŸJKŽŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NŽ
KÏ]
LNLÊK]
ÎMÍÊK]
JK]
MMM
KO]
MMÍÊKÏ]
ŽNLŒ
KÏ]
ŒÌŽJKOY[˜Ý[ÛŠK
^Ù›ÜŠ˜\ˆ[ŠKš[™š[š]H‹LJKOV×KV×KOZ
JNÛKšOK›^Y\œË›[™Ý‹›[™ÝŒÊ^ÚYŠKšO[K›^Y\œË›[™Ý
^ÚYŠ‹›[™ÝJ^ØÛÛœÛÛKØ\›Š•[[X\\œÙ\‹œ\œÙU[Y”ÓÓˆH[˜[Y^Y\ˆÜ›Ý\Y\˜\˜ÚHŠNØœ™XZß[O]‹œÜ

NØÛÛ[Y_]˜\ˆ[K›^Y\œÖÛKšWNÚYŠKšJÊË\HOOH[[^Y\ˆŠ^ÚYŠ\OOOH™Ü›Ý\Š^Ý˜\ˆÏZ
KJNÝ‹œ\Ú
JKOYßXÛÛ[Y_ZYŠ˜ÛÛ\™\ÜÚ[ÛŠ^ØÛÛœÛÛKØ\›Š•[[X\\œÙ\‹œ\œÙU[Y”ÓÓˆH^Y\ˆÛÛ\™\ÜÚ[Ûˆ\È[œÝ\ÜYÚÚ\[™È^Y\ˆ	ÈŠÞ›˜[YJÈ‰ÈŠNØÛÛ[Y_Y[ÙHYŠ™[˜ÛÙ[™É‰ž™[˜ÛÙ[™ÏOOH˜˜\ÙMŠ^ÚYŠ˜Ú[šÜÊY›ÜŠ˜\ˆOLÞO˜Ú[šÜË›[™ÝÞJÊÊ^˜Ú[šÜÖÞWK™]OY
˜Ú[šÜÖÞWK™]JNÞ™]I‰Š™]OY
™]JJK[]H™[˜ÛÙ[™ß]˜\ˆËKKKV×KLÚYŠŠ^Ý˜\ˆÏ[ŠœÝ\‹
JÞžO[ŠœÝ\H‹
JÞžNÕ[™]ÈJÛ˜[YN›K›˜[YJÞ›˜[YKYžšY›Kž
ÛŠ›Ù™œÙ]‹
JÝÊ˜K[]ÚYN›KžJÛŠ›Ù™œÙ]H‹
JÒJ˜K[ZZYÚÚYžÚYZYÚžšZYÚ[UÚY˜K[]ÚY[RZYÚ˜K[ZZYÚ[N›K›ÜXÚ]Jž›ÜXÚ]Kš\ÚX›N›Kš\ÚX›I‰žš\ÚX›K›Ü\Y\Î›Šœ›Ü\Y\È‹×JKÜšY[][ÛŽœŠK›ÜšY[][ÛŠ_JK›ÜšY[][ÛOOXË’VQÓÓS	‰Šš^ÚYS[™ÝXKš^ÚY[[™ÝœÝYÙÙ\^\ÏXKœÝYÙÙ\˜^\ËœÝYÙÙ\’[™^XKœÝYÙÙ\š[™^œÝYÙÙ\^\ÏOOHžHÊJ[RZYÚUš^ÚYS[™Ý
KÌ‹ÚY[”^[ÏU[UÚY
ŠÚY
ËJKšZYÚ[”^[ÏUšZYÚ
Šš^ÚYS[™Ý
Ô
JÔ
NŠOJ[UÚYUš^ÚYS[™Ý
KÌ‹ÚY[”^[ÏUÚY
Šš^ÚYS[™Ý
ÓJJÓKšZYÚ[”^[ÏU[RZYÚ
ŠšZYÚ
ËJJJNÙ›ÜŠ˜\ˆOLÕOšZYÚÕJÊÊ^Ô–ÕWOVÛ[NÙ›ÜŠ˜\ˆLÓÚYÓŠÊÊT–ÕWVÓ—O[[Y›ÜŠOLO^˜Ú[šÜË›[™ÝÕONÕJÊÊY›ÜŠ˜\ˆ^˜Ú[šÜÖÕWKQž]ËQžKRKÏLÏLQ™]K›[™ÝÓÏŽÓÊÊÊ^Ý˜\ˆQŠÐ‹QÊÓÐÏ\Ê™]VÓ×JKË™ÚYŒÊO[™]ÈÊË™ÚY‹K[]ÚYK[ZZYÚ
KKœ›Ý][ÛPËœ›Ý][Û‹K™›\PË™›\Y–Õ—VÖOQJNŠO[Û[›™]ÈÊLK‹K[]ÚYK[ZZYÚ
K–Õ—VÖOPJKŠÊËOOQÚY	‰ŠÊÊËL
__Y[Ù^Õ[™]ÈJÛ˜[YN›K›˜[YJÞ›˜[YKYžšY›Kž
ÛŠ›Ù™œÙ]‹
JÞžN›KžJÛŠ›Ù™œÙ]H‹
JÞžKÚYžÚYZYÚžšZYÚ[UÚY˜K[]ÚY[RZYÚ˜K[ZZYÚ[N›K›ÜXÚ]Jž›ÜXÚ]Kš\ÚX›N›Kš\ÚX›I‰žš\ÚX›K›Ü\Y\Î›Šœ›Ü\Y\È‹×JKÜšY[][ÛŽœŠK›ÜšY[][ÛŠ_JK›ÜšY[][ÛOOXË’VQÓÓS	‰Šš^ÚYS[™ÝXKš^ÚY[[™ÝœÝYÙÙ\^\ÏXKœÝYÙÙ\˜^\ËœÝYÙÙ\’[™^XKœÝYÙÙ\š[™^œÝYÙÙ\^\ÏOOHžHÊJ[RZYÚUš^ÚYS[™Ý
KÌ‹ÚY[”^[ÏU[UÚY
ŠÚY
ËJKšZYÚ[”^[ÏUšZYÚ
Šš^ÚYS[™Ý
Ô
JÔ
NŠOJ[UÚYUš^ÚYS[™Ý
KÌ‹ÚY[”^[ÏUÚY
Šš^ÚYS[™Ý
ÓJJÓKšZYÚ[”^[ÏU[RZYÚ
ŠšZYÚ
ËJJJNÙ›ÜŠ˜\ˆV×KLO^™]K›[™ÝÒNÒ
ÊÊPÏ\Ê™]VÒJKË™ÚYŒÊO[™]ÈÊË™ÚY‹‹›[™ÝK[]ÚYK[ZZYÚ
KKœ›Ý][ÛPËœ›Ý][Û‹K™›\PË™›\Y‹œ\Ú
JJNŠO[Û[›™]ÈÊLK‹‹›[™ÝK[]ÚYK[ZZYÚ
K‹œ\Ú
JJKŠÊËOO^ÚY	‰Š‹œ\Ú
ŠKLV×J_U™]OT‹Kœ\Ú

_\™]\›ˆ_NÜ™^ÜÏZ_JKŒNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌÍŒŽJKÏ]
MLÍŠK]
LŒŒJK]
MÎ
KY[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆÏV×KÏV×KO[[KLÛK[\Ù]Ë›[™ÝÛ
ÊÊ^Ý˜\ˆYK[\Ù]ÖÛNÚYŠ‹œÛÝ\˜ÙJXÛÛœÛÛKØ\›Š‘^\›˜[[\Ù]È[œÝ\ÜYˆ\ÙH[X™Y[\Ù][™™KY^ÜŠNÙ[ÙHYŠ‹š[XYÙJ^Ý˜\ˆO[™]È
‹›˜[YK‹™š\œÝÚY‹[]ÚY‹[ZZYÚ‹›X\™Ú[‹‹œÜXÚ[™Ë›ÚY›ÚY‹[[Ù™œÙ]
NÚYŠK™\œÚ[ÛŒJ^Ý˜\ˆ]›ÚYO]›ÚYÚYŠ\œ˜^Kš\Ð\œ˜^J‹[\ÊJ^Ý]ŸßKO[_ßNÙ›ÜŠ˜\ˆLÞ‹[\Ë›[™ÝÞ
ÊÊ^Ý˜\ˆÏY‹[\ÖÞNÚYŠËœ›Ü\Y\Ê^Ý˜\ˆO^ßNÙËœ›Ü\Y\Ë™›Ü‘XXÚ
[˜Ý[ÛŠJ^ÞVÕK›˜[YWOUK˜[Y_JKVÙËšYO^_ZYŠË›Øš™XÝÜ›Ý\	‰Š
–ÙËšY_
–ÙËšYO^ßJJK›Øš™XÝÜ›Ý\YË›Øš™XÝÜ›Ý\Ë›Øš™XÝÜ›Ý\›Øš™XÝÊJ^Ý˜\ˆYË›Øš™XÝÜ›Ý\›Øš™XÝË›X\
[˜Ý[ÛŠJ^Ü™]\›ˆ
J_JNÝ–ÙËšYK›Øš™XÝÜ›Ý\›Øš™XÝÏUYË˜[š[X][Û‰‰Š
–ÙËšY_
–ÙËšYO^ßJJK˜[š[X][ÛYË˜[š[X][ÛŠKË\I‰Š
–ÙËšY_
–ÙËšYO^ßJJK\OYË\J__P\œ˜^Kš\Ð\œ˜^J‹Ø[™ÜÙ]ÊI‰Š]ŸßKO[_ßKŠ‹Ø[™ÜÙ]ËŠJK‰‰ŠK[Q]O]‹K[T›Ü\Y\Ï[J_Y[ÙHYŠ‹[\›Ü\Y\É‰ŠK[T›Ü\Y\ÏY‹[\›Ü\Y\ÊK‹[\Ê^ÝK[Q]OY‹[\ÎÙ›ÜŠH[ˆK[Q]J^Ý˜\ˆÏ]K[Q]VØWK›Øš™XÝÜ›Ý\ÚYŠÉ‰Ë›Øš™XÝÊ^Ý˜\ˆOPË›Øš™XÝË›X\
[˜Ý[ÛŠJ^Ü™]\›ˆ
J_JNÝK[Q]VØWK›Øš™XÝÜ›Ý\›Øš™XÝÏQ___]K\]U[Q]J‹š[XYÙ]ÚY‹š[XYÙZZYÚ
KËœ\Ú
J_Y[Ù^Ý˜\ˆO[™]ÈÊ‹›˜[YK‹™š\œÝÚY‹[]ÚY‹[ZZYÚ‹›X\™Ú[‹‹œÜXÚ[™Ë‹œ›Ü\Y\ÊKLÙ›ÜŠLÞ‹[\Ë›[™ÝÞ
ÊÊ^ÙÏY‹[\ÖÞNÝ˜\ˆOYËš[XYÙK\\œÙR[
ËšYL
KY‹™š\œÝÚY
Ô‹ÏYËš[XYÙ]ÚYOYËš[XYÙZZYÚÐK˜Y[XYÙJ‹KËJKSX]›X^
‹
_PK›X^YTËœ\Ú
J_ZI‰ŠK›\ÝÚYY‹™š\œÝÚYLJKOYŸ\™]\›žÝ[\Ù]ÎœË[XYÙPÛÛXÝ[ÛœÎ›ß_NÜ™^ÜÏ[ŸJKMÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆÏLØÏ›[™ÝØÊÊÊ^Ý˜\ˆ]Ø×KXÎÚYŠ›˜[YI‰š›˜[YHOOHˆ‰‰ŠZ›˜[YJK\œ˜^Kš\Ð\œ˜^JØ[™Ý[\ÊI‰šØ[™Ý[\Ë›[™ÝŒ
^Ý˜\ˆ^ßKO^ßKËËNÚYŠ\œ˜^Kš\Ð\œ˜^J™YÙXÛÛÜœÊJY›ÜŠÏLÜÏ™YÙXÛÛÜœË›[™ÝÜÊÊÊZOLJÜËÏZ™YÙXÛÛÜœÖÜ×KË›˜[YHOOHˆ‰‰Š–ÚWO[Ë›˜[YJNÚYŠ\œ˜^Kš\Ð\œ˜^J˜ÛÜ›™\˜ÛÛÜœÊJY›ÜŠÏLÜÏ˜ÛÜ›™\˜ÛÛÜœË›[™ÝÜÊÊÊZOLJÜËÏZ˜ÛÜ›™\˜ÛÛÜœÖÜ×KË›˜[YHOOHˆ‰‰ŠVÚWO[Ë›˜[YJNÚYŠ\œ˜^Kš\Ð\œ˜^J˜ÛÛÜœÊJY›ÜŠÏLÜÏ˜ÛÛÜœË›[™ÝÜÊÊÊ[ÏZ˜ÛÛÜœÖÜ×KOLJÜËË›˜[YHOOHˆ‰‰Š–ÚWOYVÚWO[Ë›˜[YJNÙ›ÜŠ˜\ˆOVÛ‹K‹K‹K‹WKLÛØ[™Ý[\Ë›[™ÝÛ
ÊÊ^Ý˜\ˆZØ[™Ý[\ÖÛKOYÙ‹[ZY_
Ù‹[ZYO^ßJNÝO]KØ[™ÚY
KØ[™ÚY^ßJNÙ›ÜŠ˜\ˆV×KOLÛOX]›Z[ŠK›[™Ý‹Ø[™ÚY›[™Ý
NÛJÊÊ^ÚYŠÏY‹Ø[™ÚYÛWKÏOOL
^Ý‹œ\Ú
›ÚY
NØÛÛ[Y_]˜\ˆXVÛWVÛ×NÚYŠOO]›ÚY
^Ý‹œ\Ú

NØÛÛ[Y_]‹œ\Ú
Ê_]VÜ—O]Ÿ___NÜ™^ÜÏTßJKMÍŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ð\ÜÚYÛ•[T›Ü\Y\Î
LLŒÌÊK˜\ÙMXÛÙN
NŽ
KZ[[\Ù][™^
LJKÜ™X]QÜ›Ý\^Y\Ž
ÎMÍÊK\œÙQÒQ
ŽNLŒ
K\œÙR[XYÙS^Y\œÎ
LŒÍJK\œÙR”ÓÓ•[Y
NM
K\œÙSØš™XÝ
LŒŒJK\œÙSØš™XÝ^Y\œÎ
ŒŒLJK\œÙU[S^Y\œÎ
ŽŒ
K\œÙU[\Ù]Î
ŒNJ__JKÌÌÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ÍÌÍÊK]
NM
K]
M
K]
ÌŽLJKO[™]È
Ú[š]X[^™N™[˜Ý[ÛŠÊ^Ý\ËœØÙ[™O[Ë\ËœÞ\Ý[\Ï[ËœÞ\Ë\Ë››ÝÏL\ËœÝ\[YOL\Ë[YTØØ[OLK\Ëœ]\ÙYHLK\Ë—ØXÝ]™OV×K\Ë—Ü[™[™Ò[œÙ\[ÛV×K\Ë—Ü[™[™Ô™[[Ý˜[V×KËœÞ\Ë™]™[Ë›Û˜ÙJ“ÓÕ\Ë˜›ÛÝ\ÊKËœÞ\Ë™]™[Ë›ÛŠ”ÕT•\ËœÝ\\Ê_K›ÛÝ™[˜Ý[ÛŠ
^Ý\Ë››ÝÏ]\ËœÞ\Ý[\Ë™Ø[YK›ÛÜ[YK\ËœÞ\Ý[\Ë™]™[Ë›Û˜ÙJ‘TÕ“ÖK\Ë™\Ý›ÞK\Ê_KÝ\™[˜Ý[ÛŠ
^Ý\ËœÝ\[YO]\ËœÞ\Ý[\Ë™Ø[YK›ÛÜ[YNÝ˜\ˆÏ]\ËœÞ\Ý[\Ë™]™[ÎÜË›ÛŠ”‘WÕTUK\Ëœ™U\]K\ÊKË›ÛŠ•TUK\Ë\]K\ÊKË›Û˜ÙJ”ÒUÕÓ‹\ËœÚ]ÝÛ‹\Ê_KY]™[™[˜Ý[ÛŠÊ^Ý˜\ˆÎÚYŠÈ[œÝ[˜Ù[ÙˆŠ^ÚYŠÏ\Ë\Ëœ™[[Ý™Q]™[
ÊKË™[\ÙY[ËœÝ\]Ëš\Ñ\Ü]ÚYHLKËœ™\X]ÛÝ[[Ëœ™\X]OOKL_Ë›ÛÜÎNNNNNNNNNNNN›Ëœ™\X]Ë™[^OL	‰›Ëœ™\X]ÛÝ[Œ
]›ÝÈ™]È\œ›ÜŠ•[Y\‘]™[[™š[š]HÛÜÜ™X]YšXH™\›È[^HŠ_Y[ÙHÏ[™]ÈŠÊNÜ™]\›ˆ\Ë—Ü[™[™Ò[œÙ\[Û‹œ\Ú
ÊKßK[^YYØ[™[˜Ý[ÛŠËËKJ^Ü™]\›ˆ\Ë˜Y]™[
Ù[^NœËØ[˜XÚÎ›Ë\™ÜÎšKØ[˜XÚÔØÛÜN˜_J_KÛX\”[™[™Ñ]™[Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ü[™[™Ò[œÙ\[ÛV×K\ßK™[[Ý™Q]™[™[˜Ý[ÛŠÊ^Ð\œ˜^Kš\Ð\œ˜^JÊ_
ÏVÜ×JNÙ›ÜŠ˜\ˆÏLÛÏË›[™ÝÛÊÊÊ^Ý˜\ˆO\ÖÛ×NÛŠ\Ë—Ü[™[™Ô™[[Ý˜[JKŠ\Ë—Ü[™[™Ò[œÙ\[Û‹JKŠ\Ë—ØXÝ]™KJ_\™]\›ˆ\ßK™[[Ý™P[]™[Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë—Ü[™[™Ô™[[Ý˜[]\Ë—Ü[™[™Ô™[[Ý˜[˜ÛÛ˜Ø]
\Ë—ØXÝ]™JK\ßK™U\]N™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\Ë—Ü[™[™Ô™[[Ý˜[›[™ÝÏ]\Ë—Ü[™[™Ò[œÙ\[Û‹›[™ÝÚYŠJÏOOL	‰›ÏOOL
J^Ý˜\ˆKNÙ›ÜŠOLÚOÎÚJÊÊ^ØO]\Ë—Ü[™[™Ô™[[Ý˜[ÚWNÝ˜\ˆ]\Ë—ØXÝ]™Kš[™^ÙŠJNÛ‹LI‰\Ë—ØXÝ]™KœÜXÙJJKK™\Ý›ÞJ
_Y›ÜŠOLÚOÎÚJÊÊXO]\Ë—Ü[™[™Ò[œÙ\[Û–ÚWK\Ë—ØXÝ]™Kœ\Ú
JNÝ\Ë—Ü[™[™Ô™[[Ý˜[›[™ÝL\Ë—Ü[™[™Ò[œÙ\[Û‹›[™ÝL_K\]N™[˜Ý[ÛŠËÊ^ÚYŠ\Ë››ÝÏ\Ë]\Ëœ]\ÙY
^ÛÊ]\Ë[YTØØ[NÙ›ÜŠ˜\ˆOLÚO\Ë—ØXÝ]™K›[™ÝÚJÊÊ^Ý˜\ˆO]\Ë—ØXÝ]™VÚWNÚYŠXKœ]\ÙY	‰ŠK™[\ÙY
Ï[Ê˜K[YTØØ[KK™[\ÙYXK™[^JJ^Ý˜\ˆXK™[\ÙYXK™[^NÚYŠK™[\ÙYXK™[^KXKš\Ñ\Ü]ÚY	‰˜K˜Ø[˜XÚÉ‰ŠKš\Ñ\Ü]ÚYHLK˜Ø[˜XÚË˜\JK˜Ø[˜XÚÔØÛÜKK˜\™ÜÊJKKœ™\X]ÛÝ[Œ
^ÚYŠKœ™\X]ÛÝ[KKXK™[^JY›ÜŠÛXK™[^I‰˜Kœ™\X]ÛÝ[ŒÊXK˜Ø[˜XÚÉ‰˜K˜Ø[˜XÚË˜\JK˜Ø[˜XÚÔØÛÜKK˜\™ÜÊKOXK™[^KKœ™\X]ÛÝ[KNØK™[\ÙY[Kš\Ñ\Ü]ÚYHL_Y[ÙHKš\Ñ\Ü]ÚY	‰\Ë—Ü[™[™Ô™[[Ý˜[œ\Ú
J____KÚ]ÝÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆÎÙ›ÜŠÏLÜÏ\Ë—Ü[™[™Ò[œÙ\[Û‹›[™ÝÜÊÊÊ]\Ë—Ü[™[™Ò[œÙ\[Û–Ü×K™\Ý›ÞJ
NÙ›ÜŠÏLÜÏ\Ë—ØXÝ]™K›[™ÝÜÊÊÊ]\Ë—ØXÝ]™VÜ×K™\Ý›ÞJ
NÙ›ÜŠÏLÜÏ\Ë—Ü[™[™Ô™[[Ý˜[›[™ÝÜÊÊÊ]\Ë—Ü[™[™Ô™[[Ý˜[Ü×K™\Ý›ÞJ
NÝ\Ë—ØXÝ]™K›[™ÝL\Ë—Ü[™[™Ô™[[Ý˜[›[™ÝL\Ë—Ü[™[™Ò[œÙ\[Û‹›[™ÝLÝ˜\ˆÏ]\ËœÞ\Ý[\Ë™]™[ÎÛË›Ù™Š”‘WÕTUK\Ëœ™U\]K\ÊKË›Ù™Š•TUK\Ë\]K\ÊKË›Ù™Š”ÒUÕÓ‹\ËœÚ]ÝÛ‹\Ê_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËœÚ]ÝÛŠ
K\ËœØÙ[™KœÞ\Ë™]™[Ë›Ù™Š”ÕT•\ËœÝ\\ÊK\ËœØÙ[™O[[\ËœÞ\Ý[\Ï[[_JNØËœ™YÚ\Ý\ŠÛØÚÈ‹K[YHŠK™^ÜÏY_JKMŒLŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÎLŠK]
ÎMŽJK]
MMM
K]
NM
KO]
NJKÏ[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠKJ^ØË˜Ø[
\ÊK\ËœØÙ[™OZK\ËœÞ\Ý[\ÏZKœÞ\Ë\Ë™[\ÙYL\Ë[YTØØ[OLK\Ëœ]\ÙYHL\Ë˜ÛÛ\]OHLK\ËÝ[ÛÛ\]OL\Ë›ÛÜL\Ëš]\˜][ÛL\Ë™]™[ÏV×NÝ˜\ˆ]\ËœÞ\Ý[\Ë™]™[ÎÛ›ÛŠ‹”‘WÕTUK\Ëœ™U\]K\ÊK›ÛŠ‹•TUK\Ë\]K\ÊK›Û˜ÙJ‹”ÒUÕÓ‹\Ë™\Ý›ÞK\ÊKI‰\Ë˜Y
J_K™U\]N™[˜Ý[ÛŠËJ^Ý\Ëœ]\ÙY
\Ë™[\ÙY
ÏZJ\Ë[YTØØ[J_K\]N™[˜Ý[ÛŠ
^ÚYŠJ\Ëœ]\ÙY\Ë˜ÛÛ\]JJ^Ý˜\ˆËO]\Ë™]™[ËOHLK]\ËœÞ\Ý[\ËŽÙ›ÜŠÏLÛÏK›[™ÝÛÊÊÊ^Ý˜\ˆOZVÛ×NÚYŠ]K˜ÛÛ\]I‰K[YO]\Ë™[\ÙY
^ÚYŠK˜ÛÛ\]OHL\ËÝ[ÛÛ\]JÊË]K\™Ù]ÝK\™Ù]\ËKšY‰‰ˆ]KšY‹˜Ø[
‹JJXÛÛ[YNÚYŠK›Û˜ÙI‰ŠOHL
KKœÙ]	‰K\™Ù]
Y›ÜŠ˜\ˆˆ[ˆKœÙ]
]K\™Ù]Ý—O]KœÙ]Ý—NÝ\Ëš]\˜][Û‰‰Kœ™\X]
ÊËK›ÛÜ	‰Kœ™\X]	‰K›ÛÜ˜Ø[
ŠKKÙY[‰‰ŠKÙY[’[œÝ[˜ÙO[ÙY[œË˜Y
KÙY[ŠJKKœÛÝ[™	‰Š\[ÙˆKœÛÝ[™OHœÝš[™ÈÛœÛÝ[™œ^JKœÛÝ[™
N›œÛÝ[™œ^JKœÛÝ[™šÙ^KKœÛÝ[™˜ÛÛ™šYÊJKK™]™[	‰\Ë™[Z]
K™]™[ŠKKœ[‰‰Kœ[‹˜Ø[
ŠKKœÝÜ	‰\ËœÝÜ

__ZYŠJY›ÜŠÏLÛÏK›[™ÝÛÊÊÊZVÛ×K˜ÛÛ\]I‰šVÛ×K›Û˜ÙI‰ŠKœÜXÙJËJKËKJNÝ\ËÝ[ÛÛ\]OZK›[™Ý	‰Š\Ë›ÛÜOOL	‰Š\Ë›ÛÜOOKL_\Ë›ÛÜ\Ëš]\˜][ÛŠOÊ\Ëš]\˜][ÛŠÊË\Ëœ™\Ù]
L
JN\Ë˜ÛÛ\]OHL
K\Ë˜ÛÛ\]I‰\Ë™[Z]
KÓÓTUK\Ê__K^N™[˜Ý[ÛŠÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏHL
K\Ëœ]\ÙYHLK\Ë˜ÛÛ\]OHLK\ËÝ[ÛÛ\]OLÉ‰\Ëœ™\Ù]

K\ßK]\ÙN™[˜Ý[ÛŠ
^Ý\Ëœ]\ÙYHLÙ›ÜŠ˜\ˆÏ]\Ë™]™[ËOLÚOË›[™ÝÚJÊÊ^Ý˜\ˆO[ÖÚWNØKÙY[’[œÝ[˜ÙI‰ŠKÙY[’[œÝ[˜ÙKœ]\ÙYHL
_\™]\›ˆ\ßK™\X]™[˜Ý[ÛŠÊ^Ü™]\›ŠÏOO]›ÚYÏOOHL
I‰ŠÏKLJKÏOOHLI‰ŠÏL
K\Ë›ÛÜ[Ë\ßK™\Ý[YN™[˜Ý[ÛŠ
^Ý\Ëœ]\ÙYHLNÙ›ÜŠ˜\ˆÏ]\Ë™]™[ËOLÚOË›[™ÝÚJÊÊ^Ý˜\ˆO[ÖÚWNØKÙY[’[œÝ[˜ÙI‰ŠKÙY[’[œÝ[˜ÙKœ]\ÙYHLJ_\™]\›ˆ\ßKÝÜ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙYHL\Ë˜ÛÛ\]OHL\ßK™\Ù]™[˜Ý[ÛŠÊ^ÛÏOO]›ÚY	‰ŠÏHLJK\Ë™[\ÙYLß
\Ëš]\˜][ÛL
NÙ›ÜŠ˜\ˆO]\Ë™]™[ËOLØOK›[™ÝØJÊÊ^Ý˜\ˆZVØWNÛ˜ÛÛ\]OHLKß
œ™\X]L
KÙY[’[œÝ[˜ÙI‰›ÙY[’[œÝ[˜ÙKœÝÜ

_\™]\›ˆ\Ëœ^JLJ_KY™[˜Ý[ÛŠÊ^Ð\œ˜^Kš\Ð\œ˜^JÊ_
ÏVÛ×JNÝ˜\ˆO]\Ë™]™[ËOLÚK›[™ÝŒ	‰ŠOZVÚK›[™ÝLWK[YJNÙ›ÜŠ˜\ˆLÛË›[™ÝÛ
ÊÊ^Ý˜\ˆ[ÖÛKO\Š‹˜]‹
K\Š‹š[ˆ‹[
NÝˆOO[[	‰ŠO]\Ë™[\ÙY
ÝŠNÝ˜\ˆO\Š‹™œ›ÛH‹[
NÛHOO[[	‰ŠOXJÛJKKœ\Ú
ØÛÛ\]NˆLK[YNK™\X]ŒYŽœŠ‹šYˆ‹[
K[ŽœŠ‹œ[ˆ‹[
KÛÜœŠ‹›ÛÜ‹[
K]™[œŠ‹™]™[‹[
K\™Ù]œŠ‹\™Ù]‹[
KÙ]œŠ‹œÙ]‹[
KÙY[ŽœŠ‹ÙY[ˆ‹[
KÛÝ[™œŠ‹œÛÝ[™‹[
KÛ˜ÙNœŠ‹›Û˜ÙH‹LJKÝÜœŠ‹œÝÜ‹LJ_JKO]_\™]\›ˆ\Ë˜ÛÛ\]OHLK\ßKÛX\Ž™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆÏ]\Ë™]™[ËOLÚOË›[™ÝÚJÊÊ^Ý˜\ˆO[ÖÚWNØKÙY[’[œÝ[˜ÙI‰˜KÙY[’[œÝ[˜ÙKœÝÜ

_\™]\›ˆÏV×K\Ë™[\ÙYL\Ëœ]\ÙYHL\ßK\Ô^Z[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ëœ]\ÙY	‰ˆ]\Ë˜ÛÛ\]_KÙ]›ÙÜ™\ÜÎ™[˜Ý[ÛŠ
^Ý˜\ˆÏSX]›Z[Š\ËÝ[ÛÛ\]K\Ë™]™[Ë›[™Ý
NÜ™]\›ˆËÝ\Ë™]™[Ë›[™ÝK\Ý›ÞN™[˜Ý[ÛŠ
^Ý˜\ˆÏ]\ËœÞ\Ý[\Ë™]™[ÎÛË›Ù™Š‹”‘WÕTUK\Ëœ™U\]K\ÊKË›Ù™Š‹•TUK\Ë\]K\ÊKË›Ù™Š‹”ÒUÕÓ‹\Ë™\Ý›ÞK\ÊK\Ë˜ÛX\Š
K\ËœØÙ[™O[[\ËœÞ\Ý[\Ï[[_JNÚœ™YÚ\Ý\Š[Y[[™H‹[˜Ý[ÛŠÊ^Ü™]\›ˆ™]ÈÊ\ËœØÙ[™KÊ_JK™^ÜÏ\ßJKMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
MMM
K[™]È
Ú[š]X[^™N™[˜Ý[ÛŠŠ^Ý\Ë™[^OL\Ëœ™\X]L\Ëœ™\X]ÛÝ[L\Ë›ÛÜHLK\Ë˜Ø[˜XÚË\Ë˜Ø[˜XÚÔØÛÜK\Ë˜\™ÜË\Ë[YTØØ[OLK\ËœÝ\]L\Ë™[\ÙYL\Ëœ]\ÙYHLK\Ëš\Ñ\Ü]ÚYHLK\Ëœ™\Ù]
Š_K™\Ù]™[˜Ý[ÛŠŠ^ÚYŠ\Ë™[^OXÊ‹™[^H‹
K\Ëœ™\X]XÊ‹œ™\X]‹
K\Ë›ÛÜXÊ‹›ÛÜ‹LJK\Ë˜Ø[˜XÚÏXÊ‹˜Ø[˜XÚÈ‹›ÚY
K\Ë˜Ø[˜XÚÔØÛÜOXÊ‹˜Ø[˜XÚÔØÛÜH‹\ÊK\Ë˜\™ÜÏXÊ‹˜\™ÜÈ‹×JK\Ë[YTØØ[OXÊ‹[YTØØ[H‹JK\ËœÝ\]XÊ‹œÝ\]‹
K\Ëœ]\ÙYXÊ‹œ]\ÙY‹LJK\Ë™[\ÙY]\ËœÝ\]\Ëš\Ñ\Ü]ÚYHLK\Ëœ™\X]ÛÝ[]\Ëœ™\X]OOKL_\Ë›ÛÜÎNNNNNNNNNNNN\Ëœ™\X]\Ë™[^OL	‰\Ëœ™\X]ÛÝ[Œ
]›ÝÈ™]È\œ›ÜŠ•[Y\‘]™[[™š[š]HÛÜÜ™X]YšXH™\›È[^HŠNÜ™]\›ˆ\ßKÙ]›ÙÜ™\ÜÎ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[\ÙYÝ\Ë™[^_KÙ]Ý™\˜[›ÙÜ™\ÜÎ™[˜Ý[ÛŠ
^ÚYŠ\Ëœ™\X]Œ
^Ý˜\ˆ]\Ë™[^JÝ\Ë™[^J\Ëœ™\X]]\Ë™[\ÙY
Ý\Ë™[^JŠ\Ëœ™\X]]\Ëœ™\X]ÛÝ[
NÜ™]\›ˆ‹ÜŸY[ÙH™]\›ˆ\Ë™Ù]›ÙÜ™\ÜÊ
_KÙ]™\X]ÛÝ[™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ™\X]ÛÝ[KÙ][\ÙY™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[\ÙYKÙ][\ÙYÙXÛÛ™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[\ÙY
‹Œ_KÙ]™[XZ[š[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[^K]\Ë™[\ÙYKÙ]™[XZ[š[™ÔÙXÛÛ™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™Ù]™[XZ[š[™Ê
J‹Œ_KÙ]Ý™\˜[™[XZ[š[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™[^JŠJÝ\Ëœ™\X]ÛÝ[
K]\Ë™[\ÙYKÙ]Ý™\˜[™[XZ[š[™ÔÙXÛÛ™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë™Ù]Ý™\˜[™[XZ[š[™Ê
J‹Œ_K™[[Ý™N™[˜Ý[ÛŠŠ^ÜOO]›ÚY	‰ŠHLJK\Ë™[\ÙY]\Ë™[^K\Ëš\Ñ\Ü]ÚYH\‹\Ëœ™\X]ÛÝ[LK\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë˜Ø[˜XÚÏ]›ÚY\Ë˜Ø[˜XÚÔØÛÜO]›ÚY\Ë˜\™ÜÏV×__JNÜ™^ÜÏZJKÍNMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜ÛÛ\]HŸJKNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÓÓTUN
ÍNMJ__JKLŽLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÛØÚÎ
ÌÌÎJK]™[Î
NJK[Y[[™N
MŒLŒ
K[Y\‘]™[
M
__JKÎŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŽLJKÏ]
ÍNJK]
ÍLJK]
ÌŠK]
ÍÌÍÊKO]
NM
KÏ]
LÌLJKÏ]
ŒJKO]
ÍMÊKO]
ÎMŒ
K]
ŒLŠK[™]ÈÊÚ[š]X[^™N™[˜Ý[ÛŠŠ^Ý\ËœØÙ[™O]‹\Ë™]™[Ï]‹œÞ\Ë™]™[Ë\Ë[YTØØ[OLK\Ëœ]\ÙYHLK\Ëœ›ØÙ\ÜÚ[™ÏHLK\ËÙY[œÏV×K\Ë[YOL\ËœÝ\[YOL\Ë›™^[YOL\Ëœ™]•[YOL\Ë›X^YÏML\Ë›YÔÚÚ\LÌË\Ë™Ø\LYLËÌ\Ë™]™[Ë›Û˜ÙJK“ÓÕ\Ë˜›ÛÝ\ÊK\Ë™]™[Ë›ÛŠK”ÕT•\ËœÝ\\Ê_K›ÛÝ™[˜Ý[ÛŠ
^Ý\Ë™]™[Ë›Û˜ÙJK‘TÕ“ÖK\Ë™\Ý›ÞK\Ê_KÝ\™[˜Ý[ÛŠ
^Ý\Ë[YTØØ[OLK\Ëœ]\ÙYHLK\ËœÝ\[YOQ]K››ÝÊ
K\Ëœ™]•[YO]\ËœÝ\[YK\Ë›™^[YO]\Ë™Ø\\Ë™]™[Ë›ÛŠK•TUK\Ë\]K\ÊK\Ë™]™[Ë›Û˜ÙJK”ÒUÕÓ‹\ËœÚ]ÝÛ‹\Ê_KÜ™X]N™[˜Ý[ÛŠJ^Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÝWJNÙ›ÜŠ˜\ˆV×KOLÛOK›[™ÝÛJÊÊ^Ý˜\ˆ]VÛWNÞ[œÝ[˜Ù[Ùˆß[œÝ[˜Ù[ÙˆOÝ‹œ\Ú

N\œ˜^Kš\Ð\œ˜^JÙY[œÊOÝ‹œ\Ú

\Ë
JN‹œ\Ú
J\Ë
J_\™]\›ˆ‹›[™ÝOOLOÝ–ÌNŸKY™[˜Ý[ÛŠJ^Ý˜\ˆ]KO]\ËÙY[œÎÜ™]\›ˆˆ[œÝ[˜Ù[Ùˆßˆ[œÝ[˜Ù[Ùˆ_
\œ˜^Kš\Ð\œ˜^J‹ÙY[œÊOÝ[
\ËŠNZJ\ËŠJKKœ\Ú
‹œ™\Ù]

JKŸKY][\N™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆ‹OV×K]\ËÙY[œËÏLÙÏK›[™ÝÙÊÊÊ]]VÙ×Kˆ[œÝ[˜Ù[Ùˆßˆ[œÝ[˜Ù[Ùˆ_
\œ˜^Kš\Ð\œ˜^J‹ÙY[œÊOÝ[
\ËŠNZJ\ËŠJKœ\Ú
‹œ™\Ù]

JKKœ\Ú
ŠNÜ™]\›ˆ_KÚZ[Ž™[˜Ý[ÛŠJ^Ý˜\ˆ[
\ËJNÜ™]\›ˆ\ËÙY[œËœ\Ú
‹š[š]

JKŸKÙ]ÚZ[™YÙY[œÎ™[˜Ý[ÛŠJ^Ü™]\›ˆK™Ù]ÚZ[™YÙY[œÊ
_K\Î™[˜Ý[ÛŠJ^Ü™]\›ˆ\ËÙY[œËš[™^ÙŠJO‹L_K^\Ý[™Î™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëš\ÊJ_\ËÙY[œËœ\Ú
Kœ™\Ù]

JK\ßKYÛÝ[\Ž™[˜Ý[ÛŠJ^Ý˜\ˆ\Š\ËJNÜ™]\›ˆ\ËÙY[œËœ\Ú
‹œ™\Ù]

JKŸKÝYÙÙ\Ž™[˜Ý[ÛŠKŠ^Ü™]\›ˆÊKŠ_KÙ]YÔÛ[ÛÝ™[˜Ý[ÛŠKŠ^Ü™]\›ˆOOO]›ÚY	‰ŠOLKÌYKN
KOO]›ÚY	‰ŠL
K\Ë›X^YÏ]K\Ë›YÔÚÚ\SX]›Z[Š‹\Ë›X^YÊK\ßKÙ]œÎ™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
K\Ë™Ø\LYLËÝK\Ë›™^[YO]\Ë[YJŒYLÊÝ\Ë™Ø\\ßKÙ][N™[˜Ý[ÛŠJ^Ý˜\ˆQ]K››ÝÊ
K]\Ëœ™]•[YNÝ\Ë›X^YÉ‰Š\ËœÝ\[YJÏ]‹]\Ë›YÔÚÚ\
K\Ëœ™]•[YJÏ]ŽÝ˜\ˆO]\Ëœ™]•[YK]\ËœÝ\[YK[K]\Ë›™^[YKÏ[K]\Ë[YJŒYLÎÜ™]\›ˆŒOÊKÏLYLË\Ë[YO[K\Ë›™^[YJÏ^
Ê]\Ë™Ø\Í\Ë™Ø\^
JN™ÏLßKXÚÎ™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ\
L
K\ßK\]N™[˜Ý[ÛŠ
^Ý\Ëœ]\ÙY\ËœÝ\
LJ_KÝ\™[˜Ý[ÛŠJ^ÝOOO]›ÚY	‰ŠOHLJNÝ˜\ˆ]\Ë™Ù][JJNÚYŠJL
J^Ý\Ëœ›ØÙ\ÜÚ[™ÏHLÝ˜\ˆKÏV×KO]\ËÙY[œÎÙ›ÜŠOLÛOK›[™ÝÛJÊÊ^^VÛWK\]JŠI‰™Ëœ\Ú

NÝ˜\ˆYË›[™ÝÚYŠ	‰žK›[™ÝŒ
^Ù›ÜŠOLÛOÛJÊÊ^ÞYÖÛWNÝ˜\ˆÏ^Kš[™^ÙŠ
NÐÏ‹LI‰Šš\Ô[™[™Ô™[[Ý™J
_š\Ñ\Ý›ÞYY

JI‰ŠKœÜXÙJËJK™\Ý›ÞJ
J_YË›[™ÝL]\Ëœ›ØÙ\ÜÚ[™ÏHL__K™[[Ý™N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ëœ›ØÙ\ÜÚ[™ÏÝKœÙ][™[™Ô™[[Ý™TÝ]J
NŠ
\ËÙY[œËJKKœÙ]™[[Ý™YÝ]J
JK\ßK™\Ù]™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë™^\Ý[™ÊJKKœÙYZÊ
KKœÙ]XÝ]™TÝ]J
K\ßKXZÙPXÝ]™N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë™^\Ý[™ÊJKKœÙ]XÝ]™TÝ]J
K\ßKXXÚ™[˜Ý[ÛŠKŠ^Ý˜\ˆKVÛ[NÙ›ÜŠOLNÛO\™Ý[Y[Ë›[™ÝÛJÊÊ^œ\Ú
\™Ý[Y[ÖÛWJNÜ™]\›ˆ\ËÙY[œË™›Ü‘XXÚ
[˜Ý[ÛŠÊ^ÞÌOYËK˜\J‹
_JK\ßKÙ]ÙY[œÎ™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËÙY[œËœÛXÙJ
_KÙ]ÙY[œÓÙŽ™[˜Ý[ÛŠJ^Ý˜\ˆV×KO]\ËÙY[œÎÐ\œ˜^Kš\Ð\œ˜^JJOÝOZ
JNOVÝWNÙ›ÜŠ˜\ˆ]K›[™ÝÏLÙÏK›[™ÝÙÊÊÊY›ÜŠ˜\ˆO[VÙ×KLÕÕ
ÊÊH^Kš\Ñ\Ý›ÞYY

I‰žKš\Õ\™Ù]
VÕJI‰‹œ\Ú
JNÜ™]\›ˆŸKÙ]ÛØ˜[[YTØØ[N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë[YTØØ[_KÙ]ÛØ˜[[YTØØ[N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë[YTØØ[O]K\ßK\ÕÙY[š[™Î™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆ]\ËÙY[œËKLÞ‹›[™ÝÞ
ÊÊZYŠO]–ÞKKš\Ô^Z[™Ê
I‰›Kš\Õ\™Ù]
JJ\™]\›ˆLÜ™]\›ˆL_KÚ[[™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆO]\Ëœ›ØÙ\ÜÚ[™ÏÝ\Ë™Ù]ÙY[œÊ
N\ËÙY[œËLÝK›[™ÝÝŠÊÊ]VÝ—K™\Ý›ÞJ
NÜ™]\›ˆ\Ëœ›ØÙ\ÜÚ[™ß
K›[™ÝL
K\ßKÚ[ÙY[œÓÙŽ™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆ]\Ë™Ù]ÙY[œÓÙŠJKOLÛO‹›[™ÝÛJÊÊ]–ÛWK™\Ý›ÞJ
NÜ™]\›ˆ\ßK]\ÙP[™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙYHL\ßK™\Ý[YP[™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙYHLK\ßKÚ]ÝÛŽ™[˜Ý[ÛŠ
^Ý\ËšÚ[[

K\ËÙY[œÏV×K\Ë™]™[Ë›Ù™ŠK•TUK\Ë\]K\ÊK\Ë™]™[Ë›Ù™ŠK”ÒUÕÓ‹\ËœÚ]ÝÛ‹\Ê_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËœÚ]ÝÛŠ
K\Ë™]™[Ë›Ù™ŠK”ÕT•\ËœÝ\\ÊK\ËœØÙ[™O[[\Ë™]™[Ï[[_JNÛ‹œ™YÚ\Ý\Š•ÙY[“X[˜YÙ\ˆ‹‹ÙY[œÈŠK™^ÜÏYŸJKMÌÍMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ü™]\›ˆ	‰š\ÓÝÛ”›Ü\J
OÝÙN˜ßNÜ™^ÜÏTßJKŒLLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
Œ
KÏ]
ÍLÍMJKY[˜Ý[ÛŠ‹Š^Ý˜\ˆOY”ÝÙ\ŒÚYŠ\[ÙˆOHœÝš[™ÈŠZYŠš\ÓÝÛ”›Ü\JŠJYOYÜ—NÙ[Ù^Ý˜\ˆÏHˆŽÚYŠ‹š[™^ÙŠ‹ˆŠJ^ÜÏ\‹œÝXœÝš[™Ê‹š[™^ÙŠ‹ˆŠJÌJNÝ˜\ˆÏ\ËÓÝÙ\Ø\ÙJ
NÛÏOOHš[ˆÜÏH™X\ÙR[ˆŽ›ÏOOH›Ý]ÜÏH™X\ÙSÝ]Ž›ÏOOHš[›Ý]‰‰ŠÏH™X\ÙR[“Ý]Š_\XÊ‹œÝXœÝš[™Ê‹š[™^ÙŠ‹ˆŠJÌJJÜÊKš\ÓÝÛ”›Ü\JŠI‰ŠOYÜ—J_Y[ÙH\[ÙˆOH™[˜Ý[Ûˆ‰‰ŠO\ŠNÚYŠ[Š\™]\›ˆNÝ˜\ˆO[‹œÛXÙJ
NÜ™]\›ˆK[œÚY

K[˜Ý[ÛŠJ^Ü™]\›ˆVÌOXKK˜\J\ËJ__NÜ™^ÜÏZJKLLÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÌN
KÏ]
ÍÌNJK]
ŽÎLŠK^Ø™^šY\Ž™Ø]][˜ËØ]][›ÛN˜Ë[™X\ŽšKY[˜Ý[ÛŠJ^ÚYŠOOO[[
\™]\›ˆ[Ý˜\ˆÏ\‹›[™X\ŽÜ™]\›ˆ\[ÙˆOOHœÝš[™ÈÜ‹š\ÓÝÛ”›Ü\JJI‰ŠÏ\–ÙWJN\[ÙˆOOH™[˜Ý[Ûˆ‰‰ŠÏYJKßNÜ™^ÜÏ[ŸJKMLŽLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆÚYŠš\ÓÝÛ”›Ü\J
J^Ý˜\ˆ]\[ÙˆÙNÜOOH™[˜Ý[ÛˆÚY[˜Ý[ÛŠ‹KËËKJ^Ü™]\›ˆÙJ‹KËËKJ_NšY[˜Ý[ÛŠ
^Ü™]\›ˆÙ__Y[ÙH\[ÙˆÏOH™[˜Ý[ÛˆÚXÎšY[˜Ý[ÛŠ
^Ü™]\›ˆßNÜ™]\›ˆNÜ™^ÜÏTßJKŽNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LÍŠKÏY[˜Ý[ÛŠ
^Ý˜\ˆ‹V×NÚYŠš\ÓÝÛ”›Ü\Jœ›ÜÈŠJY›ÜŠˆ[ˆœ›ÜÊ\‹œÝXœÝš[™ÊJHOOH—È‰‰›‹œ\Ú
ÚÙ^Nœ‹˜[YNšœ›ÜÖÜ—_JNÙ[ÙH›ÜŠˆ[ˆ
Yš[™^ÙŠŠOOOKLI‰œ‹œÝXœÝš[™ÊJHOOH—È‰‰›‹œ\Ú
ÚÙ^Nœ‹˜[YNšÜ—_JNÜ™]\›ˆŸNÜ™^ÜÏXßJKŒŒÌŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍLMM
KÏY[˜Ý[ÛŠ
^Ý˜\ˆY
\™Ù]È‹[
NÜ™]\›ˆOO[[
\[ÙˆOH™[˜Ý[Ûˆ‰‰Š\‹˜Ø[

JK\œ˜^Kš\Ð\œ˜^JŠ_
VÜ—JJKŸNÜ™^ÜÏXßJKMÍÍÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌMÍŠKÏ]
NMÌŠNÙ[˜Ý[Ûˆ
Ê^Ü™]\›ˆH[Ë™Ù]XÝ]™I‰\[ÙˆË™Ù]XÝ]™OOH™[˜Ý[ÛˆŸY[˜Ý[ÛˆŠÊ^Ü™]\›ˆH[Ë™Ù]Ý\	‰\[ÙˆË™Ù]Ý\OH™[˜Ý[ÛˆŸY[˜Ý[ÛˆŠÊ^Ü™]\›ˆH[Ë™Ù][™	‰\[ÙˆË™Ù][™OH™[˜Ý[ÛˆŸY[˜Ý[ÛˆJÊ^Ü™]\›ˆŠÊ_ŠÊ_
Ê_]˜\ˆÏY[˜Ý[ÛŠËJ^Ý˜\ˆKY[˜Ý[ÛŠK‹
^Ü™]\›ˆKY[˜Ý[ÛŠK‹
^Ü™]\›ˆKO[[]\[ÙˆNÚYŠOOH›[X™\ˆŠ[Y[˜Ý[ÛŠ
^Ü™]\›ˆ_NÙ[ÙHYŠ\œ˜^Kš\Ð\œ˜^JJJYY[˜Ý[ÛŠ
^Ü™]\›ˆVÌ_KY[˜Ý[ÛŠ
^Ü™]\›ˆVÚK›[™ÝLW_NÙ[ÙHYŠOOHœÝš[™ÈŠ^Ý˜\ˆOZKÓÝÙ\Ø\ÙJ
K[KœÝXœÝš[™ÊŠOOOHœ˜[™ÛH‹Ï[KœÝXœÝš[™ÊÊOOOHš[ŽÚYŠÊ^Ý˜\ˆO[Kš[™^ÙŠŠŠK[Kš[™^ÙŠŠHŠKÏ[Kš[™^ÙŠ‹ŠNÚYŠI‰•	‰Ê^Ý˜\ˆO\\œÙQ›Ø]
KœÝXœÝš[™ÊJÌKÊJKO\\œÙQ›Ø]
KœÝXœÝš[™ÊÊÌK
JNÞÛY[˜Ý[ÛŠ
^Ü™]\›ˆÊKJ_N›Y[˜Ý[ÛŠ
^Ü™]\›ˆ
KJ__Y[ÙH›ÝÈ™]È\œ›ÜŠš[˜[Y˜[™ÛJ
H›Ü›X]Š_Y[Ù^ÛO[VÌNÝ˜\ˆ\\œÙQ›Ø]
KœÝXœÝŠŠJNÜÝÚ]Ú
J^ØØ\ÙHŠÈŽ›Y[˜Ý[ÛŠK‹
^Ü™]\›ˆ
ÔNØœ™XZÎØØ\ÙH‹HŽ›Y[˜Ý[ÛŠK‹
^Ü™]\›ˆTNØœ™XZÎØØ\ÙHŠˆŽ›Y[˜Ý[ÛŠK‹
^Ü™]\›ˆ
”NØœ™XZÎØØ\ÙH‹ÈŽ›Y[˜Ý[ÛŠK‹
^Ü™]\›ˆÔNØœ™XZÎÙY˜][›Y[˜Ý[ÛŠ
^Ü™]\›ˆ\œÙQ›Ø]
J____Y[ÙHYŠOOH™[˜Ý[ÛˆŠ[ZNÙ[ÙHYŠOOH›Øš™XÝŠZYŠJJJZ
JI‰ŠOZK™Ù]XÝ]™JKŠJI‰ŠZK™Ù][™
KŠJI‰ŠZK™Ù]Ý\
NÙ[ÙHYŠKš\ÓÝÛ”›Ü\J˜[YHŠJXO\ÊËK˜[YJNÙ[Ù^Ý˜\ˆOZKš\ÓÝÛ”›Ü\JÈŠKZKš\ÓÝÛ”›Ü\J™œ›ÛHŠKZKš\ÓÝÛ”›Ü\JœÝ\ŠNÚYŠI‰ŠŸŠJ^ÚYŠO\ÊËKÊKŠ^Ý˜\ˆÏ\ÊËKœÝ\
NØK™Ù]XÝ]™O]Ë™Ù][™ZYŠŠ^Ý˜\ˆO\ÊËK™œ›ÛJNØK™Ù]Ý\RK™Ù][™__\™]\›ˆ_
O^ÙÙ]XÝ]™NKÙ][™›Ù]Ý\™ŸJK_NÜ™^ÜÏ\ßJKÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŠKÏ]
ŽNLŠK]
ŒÍMŽ
K]
MÌÍMJK]
ŒLLÊKO]
MMM
KÏ]
MLŽLŠKÏ]
ÍLMM
KO]
MÍÍÍÊKO]
ŽJK]
ŒJKY[˜Ý[ÛŠK‹J^ÚYŠˆ[œÝ[˜Ù[Ùˆ
\™]\›ˆ‹œ\™[]KŽÛOOO]›ÚYÛOXÎ›OXJËJNÝ˜\ˆYJ‹™œ›ÛH‹
KÏYJ‹È‹JKOVÞÝ˜[YNžWKYJ‹™[^H‹K™[^JKÏYJ‹™X\ÙT\˜[\È‹K™X\ÙT\˜[\ÊKOYJ‹™X\ÙH‹K™X\ÙJKOZJ˜[YH‹ÊK[™]È
KJKOT˜Y
˜[YH‹K™Ù][™K™Ù]Ý\K™Ù]XÝ]™KŠJ‹™X\ÙH‹JKJ‹™X\ÙT\˜[\È‹ÊJKÊ‹™[^H‹
KJ‹™\˜][Ûˆ‹K™\˜][ÛŠKŠ‹ž[Þ[È‹Kž[Þ[ÊKJ‹šÛ‹KšÛ
KJ‹œ™\X]‹Kœ™\X]
KJ‹œ™\X][^H‹Kœ™\X][^JKLKLJNÓKœÝ\^K˜Ý\œ™[^˜ÛÛ\]Q[^OZ
‹˜ÛÛ\]Q[^H‹
K›ÛÜSX]œ›Ý[™

‹›ÛÜ‹
JK›ÛÜ[^OSX]œ›Ý[™

‹›ÛÜ[^H‹
JKœ]\ÙY\Š‹œ]\ÙY‹LJKœ\œÚ\Ý\Š‹œ\œÚ\Ý‹LJKš\Ó[X™\•ÙY[HL˜Ø[˜XÚÔØÛÜO[Ê‹˜Ø[˜XÚÔØÛÜH‹
NÙ›ÜŠ˜\ˆY•TTËLÑ‹›[™ÝÑŠÊÊ^Ý˜\ˆÏT–Ñ—KO[Ê‹ËLJNÚYŠJ^Ý˜\ˆO[Ê‹ÊÈ”\˜[\È‹×JNÔœÙ]Ø[˜XÚÊËKJ__\™]\›ˆNÜ™^ÜÏYŸJKLÌLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLLÊKÏ]
ÍLMM
K]
ÍŒÎÊKY[˜Ý[ÛŠ‹J^ÙOOO]›ÚY	‰ŠO^ßJNÝ˜\ˆËÏXÊKœÝ\‹
KOXÊK™X\ÙH‹[
KOXÊK™ÜšY‹[
KXÊK™œ›ÛH‹
K[OOH™š\œÝ‹O[OOH˜Ù[\ˆ‹[OOH›\Ý‹O]\[ÙˆOH›[X™\ˆ‹P\œ˜^Kš\Ð\œ˜^JŠKÏ\\œÙQ›Ø]
Û–ÌN›ŠKO^Ü\œÙQ›Ø]
–ÌWJNŒSX]›X^
ËJNÚYŠ	‰ŠÊÏYÊKJ^Ý˜\ˆÏXVÌKOXVÌWKOLLOLLV×NÝÊOPËLKQKLJN›OÊO[	PËSX]™›ÛÜŠÐÊJNI‰ŠOJËLJKÌ‹JKLJKÌŠNÙ›ÜŠ˜\ˆÏZ“RS—ÔÐQ‘WÒS•QÑT‹OLÒONÒJÊÊ^Ñ–ÒWOV×NÙ›ÜŠ˜\ˆOLÕOÎÕJÊÊ^ÓOPKUKTRNÝ˜\ˆSX]œÜ\
J“JÔŠ”ŠNÓÉ‰ŠÏSŠK–ÒWVÕWOSŸ__]˜\ˆZOÙ
JN›[Ü™]\›ˆOÜÏY[˜Ý[ÛŠ‹ËÊ^Ý˜\ˆLSÉPËSX]™›ÛÜŠËÐÊNÖL	‰–É‰•L	‰•I‰ŠQ–Õ—VÖJNÝ˜\ˆŽÚYŠ
^Ý˜\ˆ^KYÎÑØ^‹ÝÊ’
‘
‹ÝÊN˜^‹ÝÊ’Y[ÙHØ^Š™Ê‘
‹ÝÊN˜^Š™ÎÜ™]\›ˆŠÛßNœÏY[˜Ý[ÛŠ‹ËËŠ^Þ‹KNÝ˜\ˆÙÖSÎOÖSX]˜XœÊ‹Ì‹SÊNÖ^‹SÎ›I‰ŠSX]˜XœÊSÊJNÝ˜\ˆŽÚYŠ
^Ý˜\ˆŽÝOØJKYÊKÞŠŠ
ŒŠN˜JKYÊKÞŠ–ÕXŠ‘
ÞŠN•XŸY[ÙHÕ^Š•
‘
ÞŠN•V
™ÎÜ™]\›ˆŠÛßKßNÜ™^ÜÏ\ŸJKÍMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŠKÏ]
ŽNLŠK]
ŒÍMŽ
K]
MÌÍMJK]
ŒLLÊKO]
MMM
KÏ]
LLÎJKÏ]
MLŽLŠKO]
ŽNJKO]
ŒŒÌŽJK]
ÍLMM
K]
MÍÍÍÊKO]
ŽJK]
ŒJKOY[˜Ý[ÛŠËJ^ÚYŠÈ[œÝ[˜Ù[ÙˆŠ\™]\›ˆËœ\™[^ÎÞOOO]›ÚYÞOXÎžO]JËJNÝ˜\ˆXJÊNÈU	‰žK\™Ù]É‰Š^K\™Ù]ÊNÙ›ÜŠ˜\ˆÏZJÊKOYJË™[^H‹K™[^JKOYJË™\˜][Ûˆ‹K™\˜][ÛŠKYJË™X\ÙT\˜[\È‹K™X\ÙT\˜[\ÊKOYJË™X\ÙH‹K™X\ÙJKYJËšÛ‹KšÛ
KYJËœ™\X]‹Kœ™\X]
KÏYJËœ™\X][^H‹Kœ™\X][^JKO\ŠËž[Þ[È‹Kž[Þ[ÊKO\ŠË™›\‹K™›\
K\ŠË™›\H‹K™›\JKYJËš[\œÛ][Ûˆ‹Kš[\œÛ][ÛŠKY[˜Ý[ÛŠ	Ë]J^ÚYŠ]OOH^\™HŠ^Ý˜\ˆ\K]›ÚYÐ\œ˜^Kš\Ð\œ˜^JJOÊ\VÌK\VÌWJNœKš\ÓÝÛ”›Ü\J˜[YHŠOÊ\K˜[YK\œ˜^Kš\Ð\œ˜^JK˜[YJOÊ\K˜[YVÌK\K˜[YVÌWJN\[ÙˆK˜[YOOHœÝš[™È‰‰Š\K˜[YJJN\[ÙˆOOHœÝš[™È‰‰Š\JK	˜Yœ˜[YJËÊK™[^H‹JKJK™\˜][Ûˆ‹JKJKšÛ‹ŠKJKœ™\X]‹ŠKJKœ™\X][^H‹ÊKŠK™›\‹JKŠK™›\H‹ŠJ_Y[Ù^Ý˜\ˆ]YŠ]JK\ÊJKš[\œÛ][Ûˆ‹
JNÉ˜Y
Ë]]™Ù][™]™Ù]Ý\]™Ù]XÝ]™KŠJK™X\ÙH‹JKJK™X\ÙT\˜[\È‹
JKÊK™[^H‹JKJK™\˜][Ûˆ‹JKŠKž[Þ[È‹JKJKšÛ‹ŠKJKœ™\X]‹ŠKJKœ™\X][^H‹ÊKŠK™›\‹JKŠK™›\H‹ŠKÜN›[
__K[™]ÈŠ
KÏLÑÏË›[™ÝÑÊÊÊY›ÜŠ˜\ˆÏPÖÑ×KšÙ^KPÖÑ×K˜[YKLÖ›[™ÝÖ
ÊÊSÏOOHœØØ[H‰‰ˆUÖKš\ÓÝÛ”›Ü\JœØØ[HŠOÊŠœØØ[V‹ŠKŠœØØ[VH‹ŠJNŠËŠNÓ˜ÛÛ\]Q[^OZ
Ë˜ÛÛ\]Q[^H‹
K›ÛÜSX]œ›Ý[™

Ë›ÛÜ‹
JK›ÛÜ[^OSX]œ›Ý[™

Ë›ÛÜ[^H‹
JKœ]\ÙY\ŠËœ]\ÙY‹LJKœ\œÚ\Ý\ŠËœ\œÚ\Ý‹LJK˜Ø[˜XÚÔØÛÜOYJË˜Ø[˜XÚÔØÛÜH‹
NÙ›ÜŠ˜\ˆY•TTËLØ‹›[™ÝØŠÊÊ^Ý˜\ˆU–Ø—KO[
ËLJNÚYŠJ^Ý˜\ˆ[
Ë
È”\˜[\È‹×JNÓœÙ]Ø[˜XÚÊKŠ__\™]\›ˆNÜ™^ÜÏ[_JKŒLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŠKÏ]
ŒÍMŽ
K]
MÌÍMJK]
ŒŒÌŽJK]
ÍLMM
KO]
ÍMÊKÏ]
ÎMŒ
KÏY[˜Ý[ÛŠKJ^ÚYŠH[œÝ[˜Ù[ÙˆÊ\™]\›ˆKœ\™[ZKNÝ˜\ˆ[™]ÈÊJNÛœÝ\[^O[ŠK™[^H‹
K˜ÛÛ\]Q[^OXÊK˜ÛÛ\]Q[^H‹
K›ÛÜSX]œ›Ý[™
ÊK›ÛÜ‹ŠKœ™\X]‹
JJK›ÛÜ[^OSX]œ›Ý[™
ÊK›ÛÜ[^H‹ŠKœ™\X][^H‹
JJKœ]\ÙYZ
Kœ]\ÙY‹LJKœ\œÚ\ÝZ
Kœ\œÚ\Ý‹LJK˜Ø[˜XÚÔØÛÜO[ŠK˜Ø[˜XÚÔØÛÜH‹
NÝ˜\ˆ‹OY•TTÎÙ›ÜŠLÙK›[™ÝÙŠÊÊ^Ý˜\ˆ]VÙ—KO[ŠK‹LJNÚYŠJ^Ý˜\ˆ[ŠKŠÈ”\˜[\È‹×JNÛœÙ]Ø[˜XÚÊ‹K
__]˜\ˆÏ[ŠKÙY[œÈ‹[
NÚYŠ\œ˜^Kš\Ð\œ˜^JÊJ^Ý˜\ˆOV×K\ŠJKÏ]›ÚYÙ›ÜŠ	‰ŠÏ^Ý\™Ù]Î•JKLÙË›[™ÝÙŠÊÊ^Kœ\Ú
JÖÙ—KÊJNÛ˜Y
J_\™]\›ˆNÜ™^ÜÏ[ßJKÌŒÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÑÙ]›ÛÛX[Ž
MÌÍMJKÙ]X\ÙQ[˜Ý[ÛŽ
ŒLLÊKÙ][\œÛ][Û‘[˜Ý[ÛŽ
LLÎJKÙ]™]Õ˜[YN
MLŽLŠKÙ]›ÜÎ
ŽNJKÙ]\™Ù]Î
ŒŒÌŽJKÙ]˜[YSÜ
MÍÍÍÊK[X™\•ÙY[Z[\Ž
ÌŠKÝYÙÙ\Z[\Ž
LÌLJKÙY[Z[\Ž
ÍMÊ__JKÌÍŽNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜XÝ]™HŸJKNMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH˜ÛÛ\]HŸJKÌŒÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH›ÛÜŸJKŽNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ]\ÙHŸJKNÌÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\X]ŸJKMÍŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœ™\Ý[YHŸJKÌŒNLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÝ\ŸJKÍÌNŠOžËÊŠ‚ˆ
ˆ]]ÜˆØ[[YBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHœÝÜŸJKÌÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏH\]HŸJKMMNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏHž[Þ[ÈŸJKŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÕÑQS—ÐPÕU‘N
ÌÍŽJKÑQS—ÐÓÓTUN
NM
KÑQS—ÓÓÔ
ÌŒÌÊKÑQS—ÔUTÑN
ŽNJKÑQS—Ô‘TÕSQN
MÍ
KÑQS—Ô‘TPU
NÌÍŠKÑQS—ÔÕT•
ÌŒNLÊKÑQS—ÔÕÔ
ÍÌJKÑQS—ÕTUN
ÌÍŠKÑQS—ÖSÖSÎ
MMNJ__JKÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ^ÔÝ]\Î
ŒÍLÊKZ[\œÎ
ÌŒÌJK]™[Î
ŠKÙY[“X[˜YÙ\Ž
ÎŠKÙY[Ž
ŒJKÙY[‘]N
MÍÊKÙY[‘œ˜[YQ]N
ŒŒŒ
K˜\ÙUÙY[Ž
ÌŠKÙY[ÚZ[Ž
ÎMŒ
_NÜ™^ÜÏYJKÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
LÎLŠK]
ŠK]
ŒÍLÊK[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠÊ^ØË˜Ø[
\ÊK\Ëœ\™[\Ë\Ë™]OV×K\ËÝ[]OL\ËœÝ\[^OL\Ëš\ÔÝ\YHLK\Ë[YTØØ[OLK\Ë›ÛÜL\Ë›ÛÜ[^OL\Ë›ÛÜÛÝ[\L\Ë˜ÛÛ\]Q[^OL\Ë˜ÛÝ[ÝÛL\ËœÝ]O\‹”S‘S‘Ë\Ëœ]\ÙYHLK\Ë˜Ø[˜XÚÜÏ^ÛÛXÝ]™N›[ÛÛÛ\]N›[Û“ÛÜ›[Û”]\ÙN›[Û”™\X]›[Û”™\Ý[YN›[Û”Ý\›[Û”ÝÜ›[Û•\]N›[Û–[Þ[Î›[K\Ë˜Ø[˜XÚÔØÛÜK\Ëœ\œÚ\ÝHL_KÙ][YTØØ[N™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë[YTØØ[OYK\ßKÙ][YTØØ[N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë[YTØØ[_K\Ô^Z[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ]\Ëœ]\ÙY	‰\Ëš\ÐXÝ]™J
_K\Ô]\ÙY™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙYK]\ÙN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙY
\Ëœ]\ÙYHL\Ë™\Ü]Ú]™[
•ÑQS—ÔUTÑK›Û”]\ÙHŠJK\ßK™\Ý[YN™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ]\ÙY	‰Š\Ëœ]\ÙYHLK\Ë™\Ü]Ú]™[
•ÑQS—Ô‘TÕSQK›Û”™\Ý[YHŠJK\ßKXZÙPXÝ]™N™[˜Ý[ÛŠ
^Ý\Ëœ\™[›XZÙPXÝ]™J\ÊK\Ë™\Ü]Ú]™[
•ÑQS—ÐPÕU‘K›ÛXÝ]™HŠ_KÛÛÛ\]R[™\Ž™[˜Ý[ÛŠ
^Ý\ËœÙ][™[™Ô™[[Ý™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÐÓÓTUK›ÛÛÛ\]HŠ_KÛÛ\]N™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
KOÊ\ËœÙ]ÛÛ\]Q[^TÝ]J
K\Ë˜ÛÝ[ÝÛYJN\Ë›ÛÛÛ\]R[™\Š
K\ßKÛÛ\]PY\“ÛÜ™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚY	‰ŠOL
K\Ë›ÛÜÛÝ[\™I‰Š\Ë›ÛÜÛÝ[\YJK\ßK™[[Ý™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ\™[	‰\Ëœ\™[œ™[[Ý™J\ÊK\ßKÝÜ™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëœ\™[	‰ˆ]\Ëš\Ô™[[Ý™Y

I‰ˆ]\Ëš\Ô[™[™Ô™[[Ý™J
I‰ˆ]\Ëš\Ñ\Ý›ÞYY

I‰Š\Ë™\Ü]Ú]™[
•ÑQS—ÔÕÔ›Û”ÝÜŠK\ËœÙ][™[™Ô™[[Ý™TÝ]J
JK\ßK\]SÛÜÛÝ[ÝÛŽ™[˜Ý[ÛŠJ^Ý\Ë˜ÛÝ[ÝÛ‹OYK\Ë˜ÛÝ[ÝÛL	‰Š\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÓÓÔ›Û“ÛÜŠJ_K\]TÝ\ÛÝ[ÝÛŽ™[˜Ý[ÛŠJ^Ü™]\›ˆ\Ë˜ÛÝ[ÝÛ‹OYK\Ë˜ÛÝ[ÝÛL	‰Š\Ëš\ÔÝ\YHL\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÔÕT•›Û”Ý\ŠKOL
K_K\]PÛÛ\]Q[^N™[˜Ý[ÛŠJ^Ý\Ë˜ÛÝ[ÝÛ‹OYK\Ë˜ÛÝ[ÝÛL	‰\Ë›ÛÛÛ\]R[™\Š
_KÙ]Ø[˜XÚÎ™[˜Ý[ÛŠKËÊ^Ü™]\›ˆÏOO]›ÚY	‰ŠÏV×JK\Ë˜Ø[˜XÚÜËš\ÓÝÛ”›Ü\JJI‰Š\Ë˜Ø[˜XÚÜÖÙWO^Ù[˜ÎœË\˜[\Î›ßJK\ßKÙ][™[™ÔÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹”S‘S‘ßKÙ]XÝ]™TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹PÕU‘K\Ëš\ÔÝ\YHL_KÙ]ÛÜ[^TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹“ÓÔÑSV_KÙ]ÛÛ\]Q[^TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹ÓÓTUWÑSV_KÙ]Ý\[^TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹”ÕT•ÑSVK\Ë˜ÛÝ[ÝÛ]\ËœÝ\[^K\Ëš\ÔÝ\YHL_KÙ][™[™Ô™[[Ý™TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹”S‘S‘×Ô‘SSÕ‘_KÙ]™[[Ý™YÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹”‘SSÕ‘QKÙ]š[š\ÚYÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹‘’S’TÒQKÙ]\Ý›ÞYYÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]O\‹‘TÕ“ÖQQK\Ô[™[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹”S‘S‘ßK\ÐXÝ]™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹PÕU‘_K\ÓÛÜ[^YY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹“ÓÔÑSV_K\ÐÛÛ\]Q[^YY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹ÓÓTUWÑSV_K\ÔÝ\[^YY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹”ÕT•ÑSV_K\Ô[™[™Ô™[[Ý™N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹”S‘S‘×Ô‘SSÕ‘_K\Ô™[[Ý™Y™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹”‘SSÕ‘QK\Ñš[š\ÚY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹‘’S’TÒQK\Ñ\Ý›ÞYY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOO\‹‘TÕ“ÖQQK\Ý›ÞN™[˜Ý[ÛŠ
^Ý\Ë™]I‰\Ë™]K™›Ü‘XXÚ
[˜Ý[ÛŠJ^ÙK™\Ý›ÞJ
_JK\Ëœ™[[Ý™P[\Ý[™\œÊ
K\Ë˜Ø[˜XÚÜÏ[[\Ë™]O[[\Ëœ\™[[[\ËœÙ]\Ý›ÞYYÝ]J
__JNÛ‹•TTÏVÈ›ÛXÝ]™H‹›ÛÛÛ\]H‹›Û“ÛÜ‹›Û”]\ÙH‹›Û”™\X]‹›Û”™\Ý[YH‹›Û”Ý\‹›Û”ÝÜ‹›Û•\]H‹›Û–[Þ[È—K™^ÜÏ[ŸJKMLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍNJKÏ]
ŠK]
ŒÍLÊK[™]È
Ú[š]X[^™N™[˜Ý[ÛŠKËËKK‹K‹J^Ý\ËÙY[YK\Ë\™Ù][™^\Ë\Ë™\˜][ÛZOLËŒNšK\ËÝ[\˜][ÛL\Ë™[^OL\Ë™Ù][^O[Ë\Ëž[Þ[ÏXK\ËšÛ[\Ëœ™\X]Y‹\Ëœ™\X][^O]K\Ëœ™\X]ÛÝ[\L\Ë™›\]‹\Ë™›\O[K\Ëœ›ÙÜ™\ÜÏL\Ë™[\ÙYL\ËœÝ]OL\Ëš\ÐÛÝ[ÝÛHL_KÙ]\™Ù]™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËÙY[‹\™Ù]ÖÝ\Ë\™Ù][™^_KÙ]\™Ù]˜[YN™[˜Ý[ÛŠŠ^ÛOO]›ÚY	‰Š]\Ë˜Ý\œ™[
K\ËÙY[‹\™Ù]ÖÝ\Ë\™Ù][™^VÝ\ËšÙ^WO[ŸKÙ]Ü™X]YÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZÔ‘PUQ\Ëš\ÐÛÝ[ÝÛHL_KÙ][^TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ‘SVK\Ëš\ÐÛÝ[ÝÛHLKÙ][™[™Ô™[™\”Ý]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ”S‘S‘×Ô‘S‘T‹\Ëš\ÐÛÝ[ÝÛHL_KÙ]^Z[™Ñ›ÜØ\™Ý]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ”VRS‘×Ñ“Ô•ÐT‘\Ëš\ÐÛÝ[ÝÛHL_KÙ]^Z[™Ð˜XÚÝØ\™Ý]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ”VRS‘×ÐPÒÕÐT‘\Ëš\ÐÛÝ[ÝÛHL_KÙ]ÛÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ’ÓÑSVK\Ëš\ÐÛÝ[ÝÛHLKÙ]™\X]Ý]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZ”‘TPUÑSVK\Ëš\ÐÛÝ[ÝÛHLKÙ]ÛÛ\]TÝ]N™[˜Ý[ÛŠ
^Ý\ËœÝ]OZÓÓTUK\Ëš\ÐÛÝ[ÝÛHL_K\ÐÜ™X]Y™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZÔ‘PUQK\Ñ[^YY™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ‘SV_K\Ô[™[™Ô™[™\Ž™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ”S‘S‘×Ô‘S‘TŸK\Ô^Z[™Ñ›ÜØ\™™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ”VRS‘×Ñ“Ô•ÐT‘K\Ô^Z[™Ð˜XÚÝØ\™™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ”VRS‘×ÐPÒÕÐT‘K\ÒÛ[™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ’ÓÑSV_K\Ô™\X][™Î™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZ”‘TPUÑSV_K\ÐÛÛ\]N™[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœÝ]OOOZÓÓTU_KÙ]Ý]Qœ›ÛQ[™™[˜Ý[ÛŠŠ^Ý\Ëž[Þ[ÏÝ\Ë›Û”™\X]
‹LL
N\Ëœ™\X]ÛÝ[\ŒÝ\Ë›Û”™\X]
‹LLJN\ËœÙ]ÛÛ\]TÝ]J
_KÙ]Ý]Qœ›ÛTÝ\™[˜Ý[ÛŠŠ^Ý\Ëœ™\X]ÛÝ[\ŒÝ\Ë›Û”™\X]
‹LJN\ËœÙ]ÛÛ\]TÝ]J
_K™\Ù]™[˜Ý[ÛŠ
^Ý˜\ˆ]\ËÙY[‹O[‹Ý[\™Ù]ËÏ]\Ë\™Ù][™^Ï[‹\™Ù]ÖÜ×KO]\ËšÙ^NÝ\Ëœ›ÙÜ™\ÜÏL\Ë™[\ÙYL\Ë™[^O]\Ë™Ù][^JËKËKŠK\Ëœ™\X]ÛÝ[\]\Ëœ™\X]OOKLOÚ“PV\Ëœ™\X]\ËœÙ][™[™Ô™[™\”Ý]J
NÝ˜\ˆO]\Ë™\˜][ÛŠÝ\ËšÛÝ\Ëž[Þ[É‰ŠJÏ]\Ë™\˜][ÛŠNÝ˜\ˆXJÝ\Ëœ™\X][^NÝ\ËÝ[\˜][Û]\Ë™[^JØK\Ëœ™\X]OOKLOÊ\ËÝ[\˜][ÛŠÏ[
š“PV‹š\Ò[™š[š]OHL
N\Ëœ™\X]Œ	‰Š\ËÝ[\˜][ÛŠÏ[
\Ëœ™\X]
K\ËÝ[\˜][Û›‹™\˜][Û‰‰Š‹™\˜][Û]\ËÝ[\˜][ÛŠK\Ë™[^O‹œÝ\[^I‰Š‹œÝ\[^O]\Ë™[^JK\Ë™[^OŒ	‰Š\Ë™[\ÙY]\Ë™[^K\ËœÙ][^TÝ]J
J_KÛ”™\X]™[˜Ý[ÛŠ‹KÊ^Ý˜\ˆÏ]\ËÙY[‹O[ËÝ[\™Ù]ËO]\Ë\™Ù][™^[Ë\™Ù]ÖØWK]\ËšÙ^KOYˆOOH^\™HŽÚYŠ\Ë™[\ÙY[‹\Ëœ›ÙÜ™\ÜÏ[‹Ý\Ë™\˜][Û‹\Ë™›\	‰›ÙÙÛQ›\

K\Ë™›\I‰›ÙÙÛQ›\J
KI‰Š_ÊI‰Š\ËœÝ\]\Ë™Ù]Ý\˜[YJ‹\ËœÝ\KKÊJKÊ^Ý\ËœÙ]^Z[™Ð˜XÚÝØ\™Ý]J
K\Ë™\Ü]Ú]™[
Ë•ÑQS—ÖSÖSË›Û–[Þ[ÈŠNÜ™]\›Ÿ]\Ëœ™\X]ÛÝ[\‹KKI‰Š\Ë™[™]\Ë™Ù][™˜[YJ‹\ËœÝ\KKÊJK\Ëœ™\X][^OŒÊ\Ë™[\ÙY]\Ëœ™\X][^K[‹I‰Š\Ë˜Ý\œ™[]\ËœÝ\Ù—O]\Ë˜Ý\œ™[
K\ËœÙ]™\X]Ý]J
JNŠ\ËœÙ]^Z[™Ñ›ÜØ\™Ý]J
K\Ë™\Ü]Ú]™[
Ë•ÑQS—Ô‘TPU›Û”™\X]ŠJ_K\Ý›ÞN™[˜Ý[ÛŠ
^Ý\ËÙY[[[\Ë™Ù][^O[[\ËœÙ]ÛÛ\]TÝ]J
__JNÜ™^ÜÏ\ŸJKŽNLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏ^Ý\™Ù]Î›[[^NŒ\˜][ÛŽŒYLËX\ÙNˆ”ÝÙ\Œ‹X\ÙT\˜[\Î›[ÛŒ™\X]Œ™\X][^NŒ[Þ[ÎˆLK›\ˆLK›\NˆLK\œÚ\ÝˆLK[\œÛ][ÛŽ›[NÜ™^ÜÏTßJKLÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏVÈ˜Ø[˜XÚÔØÛÜH‹˜ÛÛ\]Q[^H‹™[^H‹™\˜][Ûˆ‹™X\ÙH‹™X\ÙT\˜[\È‹™›\‹™›\H‹šÛ‹š[\œÛ][Ûˆ‹›ÛÜ‹›ÛÜ[^H‹›ÛXÝ]™H‹›ÛXÝ]™T\˜[\È‹›ÛÛÛ\]H‹›ÛÛÛ\]T\˜[\È‹›Û“ÛÜ‹›Û“ÛÜ\˜[\È‹›Û”]\ÙH‹›Û”]\ÙT\˜[\È‹›Û”™\X]‹›Û”™\X]\˜[\È‹›Û”™\Ý[YH‹›Û”™\Ý[YT\˜[\È‹›Û”Ý\‹›Û”Ý\\˜[\È‹›Û”ÝÜ‹›Û”ÝÜ\˜[\È‹›Û•\]H‹›Û•\]T\˜[\È‹›Û–[Þ[È‹›Û–[Þ[Ô\˜[\È‹œ]\ÙY‹œ\œÚ\Ý‹œ›ÜÈ‹œ™\X]‹œ™\X][^H‹\™Ù]È‹ž[Þ[È—_JKŒNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŠKÏ]
ÍNJK]
ŠK]
ŒÊK]
ÎMŽJKO]
ÍŒÎÊKÏ]
ŒÍLÊKÏ]
MÍÊKO]
ŒŒŒ
KO[™]ÈÊÑ^[™Î™[š]X[^™N™[˜Ý[ÛŠ‹J^Ù˜Ø[
\ËŠK\Ë\™Ù]Ï]K\ËÝ[\™Ù]Ï]K›[™Ý\Ëš\ÔÙYZÚ[™ÏHLK\Ëš\Ò[™š[š]OHLK\Ë™[\ÙYL\ËÝ[[\ÙYL\Ë™\˜][ÛL\Ëœ›ÙÜ™\ÜÏL\ËÝ[\˜][ÛL\ËÝ[›ÙÜ™\ÜÏL\Ëš\Ó[X™\•ÙY[HL_KY™[˜Ý[ÛŠ‹K‹KËKËKKK‹Š^Ý˜\ˆÏ[™]ÈÊ\Ë‹K‹KËKËKKK‹ŠNÜ™]\›ˆ\ËÝ[]O]\Ë™]Kœ\Ú
ÊKßKYœ˜[YN™[˜Ý[ÛŠ‹K‹KËKÊ^Ý˜\ˆO[™]ÈJ\Ë‹K‹KËKÊNÜ™]\›ˆ\ËÝ[]O]\Ë™]Kœ\Ú
JK_KÙ]˜[YN™[˜Ý[ÛŠ
^ÛOO]›ÚY	‰ŠL
NÝ˜\ˆ[[Ü™]\›ˆ\Ë™]I‰Š]\Ë™]VÛK˜Ý\œ™[
KŸK\Õ\™Ù]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë\™Ù]É‰\Ë\™Ù]Ëš[™^ÙŠ
HOOKL_K\]UÎ™[˜Ý[ÛŠ‹J^ÚYŠOOO]›ÚY	‰ŠOHLJKOOH^\™HŠY›ÜŠ˜\ˆLÝ\ËÝ[]NÝŠÊÊ^Ý˜\ˆO]\Ë™]VÝ—NÛKšÙ^OOO[	‰ŠKš\Ô^Z[™Ñ›ÜØ\™

_Kš\Ô^Z[™Ð˜XÚÝØ\™

JI‰ŠK™[™Y‹I‰ŠKœÝ\[K˜Ý\œ™[
J_\™]\›ˆ\ßK™\Ý\™[˜Ý[ÛŠ
^ÜÝÚ]Ú
\ËœÝ]J^ØØ\ÙHË”‘SSÕ‘Q˜Ø\ÙHË‘’S’TÒQ\ËœÙYZÊ
K\Ëœ\™[›XZÙPXÝ]™J\ÊNØœ™XZÎØØ\ÙHË”S‘S‘Î˜Ø\ÙHË”S‘S‘×Ô‘SSÕ‘N\Ëœ\™[œ™\Ù]
\ÊNØœ™XZÎØØ\ÙHË‘TÕ“ÖQQ˜ÛÛœÛÛKØ\›ŠØ[››Ý™\Ý\\Ý›ÞYYÙY[ˆ‹\ÊNØœ™XZÎÙY˜][\ËœÙYZÊ
NØœ™XZß\™]\›ˆ\Ëœ]\ÙYHLK\Ëš\ÔÝ\YHLK\ßK™^Ý]N™[˜Ý[ÛŠ
^ÚYŠ\Ë›ÛÜÛÝ[\Œ
]\Ë™[\ÙYL\Ëœ›ÙÜ™\ÜÏL\Ë›ÛÜÛÝ[\‹KK\Ëš[š]ÙY[‘]JL
K\Ë›ÛÜ[^OŒÊ\Ë˜ÛÝ[ÝÛ]\Ë›ÛÜ[^K\ËœÙ]ÛÜ[^TÝ]J
JNŠ\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÓÓÔ›Û“ÛÜŠJNÙ[ÙHYŠ\Ë˜ÛÛ\]Q[^OŒ
]\Ë˜ÛÝ[ÝÛ]\Ë˜ÛÛ\]Q[^K\ËœÙ]ÛÛ\]Q[^TÝ]J
NÙ[ÙH™]\›ˆ\Ë›ÛÛÛ\]R[™\Š
KLÜ™]\›ˆL_KÛÛÛ\]R[™\Ž™[˜Ý[ÛŠ
^Ý\Ëœ›ÙÜ™\ÜÏLK\ËÝ[›ÙÜ™\ÜÏLKœ›ÝÝ\K›ÛÛÛ\]R[™\‹˜Ø[
\Ê_K^N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ñ\Ý›ÞYY

OÊÛÛœÛÛKØ\›ŠØ[››Ý^H\Ý›ÞYYÙY[ˆ‹\ÊK\ÊNŠ
\Ëš\Ô[™[™Ô™[[Ý™J
_\Ëš\Ñš[š\ÚY

JI‰\ËœÙYZÊ
K\Ëœ]\ÙYHLK\ËœÙ]XÝ]™TÝ]J
K\Ê_KÙYZÎ™[˜Ý[ÛŠ‹J^ÚYŠOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠLM‹ŠKOOO]›ÚY	‰ŠOHLJK\Ëš\Ñ\Ý›ÞYY

J\™]\›ˆÛÛœÛÛKØ\›ŠØ[››ÝÙYZÈ\Ý›ÞYYÙY[ˆ‹\ÊK\ÎÝ_
\Ëš\ÔÙYZÚ[™ÏHL
K\Ëœ™\Ù]
L
K\Ëš[š]ÙY[‘]JL
K\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÐPÕU‘K›ÛXÝ]™HŠNÝ˜\ˆ]\Ëœ]\ÙYÚYŠ\Ëœ]\ÙYHLKŒ
^Ù›ÜŠ˜\ˆOSX]™›ÛÜŠÙŠK[[J™‹ÏLÙÏNÙÊÊÊ]\Ë\]JŠNÞŒ	‰\Ë\]J
_\™]\›ˆ\Ëœ]\ÙY]‹\Ëš\ÔÙYZÚ[™ÏHLK\ßK[š]ÙY[‘]N™[˜Ý[ÛŠ
^ÛOO]›ÚY	‰ŠHLJK\Ë™\˜][ÛL\ËœÝ\[^OYK“PVÔÐQ‘WÒS•QÑTŽÙ›ÜŠ˜\ˆ]\Ë™]KOLÝO\ËÝ[]NÝJÊÊY–ÝWKœ™\Ù]

NÝ\Ë™\˜][ÛSX]›X^
\Ë™\˜][Û‹ŒJNÝ˜\ˆ]\Ë™\˜][Û‹O]\Ë˜ÛÛ\]Q[^K]\Ë›ÛÜÛÝ[\‹Ï]\Ë›ÛÜ[^NÞŒÝ\ËÝ[\˜][Û]ŠÛJÊŠÙÊJž\ËÝ[\˜][Û]ŠÛ_K™\Ù]™[˜Ý[ÛŠ
^Ü™]\›ˆOO]›ÚY	‰ŠHLJK\Ë™[\ÙYL\ËÝ[[\ÙYL\Ëœ›ÙÜ™\ÜÏL\ËÝ[›ÙÜ™\ÜÏL\Ë›ÛÜÛÝ[\]\Ë›ÛÜ\Ë›ÛÜOOKLI‰Š\Ëš\Ò[™š[š]OHL\Ë›ÛÜÛÝ[\\Ë“PV
K
\Ëš[š]ÙY[‘]J
K\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
•ÑQS—ÐPÕU‘K›ÛXÝ]™HŠJK\ßK\]N™[˜Ý[ÛŠ
^ÚYŠ\Ëš\Ô[™[™Ô™[[Ý™J
_\Ëš\Ñ\Ý›ÞYY

J\™]\›ˆ\Ëœ\œÚ\ÝÊ\ËœÙ]š[š\ÚYÝ]J
KLJNˆLÚYŠ\Ëœ]\ÙY\Ëš\Ñš[š\ÚY

J\™]\›ˆLNÚYŠ
]\Ë[YTØØ[J\Ëœ\™[[YTØØ[K\Ëš\ÓÛÜ[^YY

J\™]\›ˆ\Ë\]SÛÜÛÝ[ÝÛŠ
KLNÚYŠ\Ëš\ÐÛÛ\]Q[^YY

J\™]\›ˆ\Ë\]PÛÛ\]Q[^J
KLNÝ\Ëš\ÔÝ\Y
\ËœÝ\[^KO[\ËœÝ\[^OL	‰Š\Ëš\ÔÝ\YHL\Ë™\Ü]Ú]™[
•ÑQS—ÔÕT•›Û”Ý\ŠKL
JNÝ˜\ˆHLNÚYŠ\Ëš\ÐXÝ]™J
JY›ÜŠ˜\ˆO]\Ë™]KLÝ\ËÝ[]NÝŠÊÊ]VÝ—K\]J
I‰ŠHL
NÝ\Ë™[\ÙY
Ï[\Ëœ›ÙÜ™\ÜÏSX]›Z[Š\Ë™[\ÙYÝ\Ë™\˜][Û‹JK\ËÝ[[\ÙY
Ï[\ËÝ[›ÙÜ™\ÜÏSX]›Z[Š\ËÝ[[\ÙYÝ\ËÝ[\˜][Û‹JKŸ\Ë›™^Ý]J
NÝ˜\ˆO]\Ëš\Ô[™[™Ô™[[Ý™J
NÜ™]\›ˆI‰\Ëœ\œÚ\Ý	‰Š\ËœÙ]š[š\ÚYÝ]J
KOHLJK_K›ÜØ\™™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë\]J
K\ßK™]Ú[™™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë\]J[
K\ßK\Ü]Ú]™[™[˜Ý[ÛŠŠ^ÚYŠ]\Ëš\ÔÙYZÚ[™Ê^ÚYŠ\Ë™[Z]
\Ë\Ë\™Ù]ÊK]\Ë˜Ø[˜XÚÜÊ\™]\›ŽÝ˜\ˆO]\Ë˜Ø[˜XÚÜÖÙ—NÝI‰K™[˜Ë˜\J\Ë˜Ø[˜XÚÔØÛÜKÝ\Ë\Ë\™Ù]×K˜ÛÛ˜Ø]
Kœ\˜[\ÊJ__K\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë\™Ù]Ï[[_JNÛ‹œ™YÚ\Ý\ŠÙY[ˆ‹[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœØÙ[™KœÞ\ËÙY[œË˜Y

_JK‹œ™YÚ\Ý\ŠÙY[ˆ‹[˜Ý[ÛŠ
^Ü™]\›ˆ\ËœØÙ[™KœÞ\ËÙY[œË˜Ü™X]J
_JK™^ÜÏX_JKÎMŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÌŽLJKÏ]
ÌŠK]
ÍNJK]
ŠK]
ŒÊKO]
ÎMŽJKÏ]
ŒÍLÊKÏ[™]È
Ñ^[™Î˜Ë[š]X[^™N™[˜Ý[ÛŠJ^ØË˜Ø[
\ËJK\Ë˜Ý\œ™[ÙY[[[\Ë˜Ý\œ™[[™^LK[š]™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë›ÛÜÛÝ[\]\Ë›ÛÜOOKLOÜË“PV\Ë›ÛÜ\ËœÙ]Ý\œ™[ÙY[Š
K\ËœÝ\[^OŒ	‰ˆ]\Ëš\ÔÝ\[^YY

OÝ\ËœÙ]Ý\[^TÝ]J
N\ËœÙ]XÝ]™TÝ]J
K\ßKY™[˜Ý[ÛŠJ^Ý˜\ˆO]\Ëœ\™[˜Ü™X]JJNÐ\œ˜^Kš\Ð\œ˜^JJ_
OVØWJNÙ›ÜŠ˜\ˆ]\Ë™]KLÙK›[™ÝÙŠÊÊ^Ý˜\ˆOXVÙ—NÝKœ\™[]\Ëœ\Ú
Kœ™\Ù]

J_\™]\›ˆ\ËÝ[]O[›[™Ý\ßK™[[Ý™N™[˜Ý[ÛŠJ^Ü™]\›ˆ
\Ë™]KJKKœÙ]™[[Ý™YÝ]J
KOOO]\Ë˜Ý\œ™[ÙY[‰‰\Ë›™^ÙY[Š
K\ËÝ[]O]\Ë™]K›[™Ý\ßK\Õ\™Ù]™[˜Ý[ÛŠJ^Ù›ÜŠ˜\ˆO]\Ë™]KLÛ\ËÝ[]NÛ
ÊÊZYŠVÛKš\Õ\™Ù]
JJ\™]\›ˆLÜ™]\›ˆL_K™\Ý\™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ñ\Ý›ÞYY

OÊÛÛœÛÛKØ\›ŠØ[››Ý™\Ý\\Ý›ÞYYÙY[ÚZ[ˆ‹\ÊK\ÊNŠ\Ëš\Ô™[[Ý™Y

I‰\Ëœ\™[›XZÙPXÝ]™J\ÊK\Ëœ™\Ù]ÙY[œÊ
K\Ëœ]\ÙYHLK\Ëš[š]

J_K™\Ù]™[˜Ý[ÛŠJ^Ü™]\›ˆKœÙYZÊ
KKœÙ]XÝ]™TÝ]J
K\ßKXZÙPXÝ]™N™[˜Ý[ÛŠJ^Ü™]\›ˆKœ™\Ù]

KKœÙ]XÝ]™TÝ]J
K\ßK™^Ý]N™[˜Ý[ÛŠ
^ÚYŠ\Ë›ÛÜÛÝ[\Œ
]\Ë›ÛÜÛÝ[\‹KK\Ëœ™\Ù]ÙY[œÊ
K\Ë›ÛÜ[^OŒÊ\Ë˜ÛÝ[ÝÛ]\Ë›ÛÜ[^K\ËœÙ]ÛÜ[^TÝ]J
JNŠ\ËœÙ]XÝ]™TÝ]J
K\Ë™\Ü]Ú]™[
‹•ÑQS—ÓÓÔ›Û“ÛÜŠJNÙ[ÙHYŠ\Ë˜ÛÛ\]Q[^OŒ
]\Ë˜ÛÝ[ÝÛ]\Ë˜ÛÛ\]Q[^K\ËœÙ]ÛÛ\]Q[^TÝ]J
NÙ[ÙH™]\›ˆ\Ë›ÛÛÛ\]R[™\Š
KLÜ™]\›ˆL_K^N™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ëš\Ñ\Ý›ÞYY

OÊÛÛœÛÛKØ\›ŠØ[››Ý^H\Ý›ÞYYÙY[ÚZ[ˆ‹\ÊK\ÊNŠ
\Ëš\Ô[™[™Ô™[[Ý™J
_\Ëš\Ô[™[™Ê
JI‰\Ëœ™\Ù]ÙY[œÊ
K\Ëœ]\ÙYHLK\ËœÝ\[^OŒ	‰ˆ]\Ëš\ÔÝ\[^YY

OÝ\ËœÙ]Ý\[^TÝ]J
N\ËœÙ]XÝ]™TÝ]J
K\Ê_K™\Ù]ÙY[œÎ™[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆO]\Ë™]KO]\ËÝ[]KLÛNÛ
ÊÊZVÛKœ™\Ù]
LJNÝ\ËœÙ]Ý\œ™[ÙY[Š
_K\]N™[˜Ý[ÛŠJ^ÚYŠ\Ëš\Ô[™[™Ô™[[Ý™J
_\Ëš\Ñ\Ý›ÞYY

J\™]\›ˆ\Ëœ\œÚ\ÝÊ\ËœÙ]š[š\ÚYÝ]J
KLJNˆLÚYŠ\Ëš\Ñš[š\ÚY

_\Ëœ]\ÙY
\™]\›ˆLNÚYŠJ]\Ëœ\™[[YTØØ[K\Ëš\ÓÛÜ[^YY

J\™]\›ˆ\Ë\]SÛÜÛÝ[ÝÛŠJKLNÚYŠ\Ëš\ÐÛÛ\]Q[^YY

J\™]\›ˆ\Ë\]PÛÛ\]Q[^JJKLNÝ\Ëš\ÔÝ\Y
\ËœÝ\[^KOZK\ËœÝ\[^OL	‰Š\Ëš\ÔÝ\YHL\Ë™\Ü]Ú]™[
‹•ÑQS—ÔÕT•›Û”Ý\ŠKOL
JNÝ˜\ˆOHLNÜ™]\›ˆ\Ëš\ÐXÝ]™J
I‰\Ë˜Ý\œ™[ÙY[‰‰Š\Ë˜Ý\œ™[ÙY[‹\]JJI‰\Ë›™^ÙY[Š
I‰\Ë›™^Ý]J
KO]\Ëš\Ô[™[™Ô™[[Ý™J
KI‰\Ëœ\œÚ\Ý	‰Š\ËœÙ]š[š\ÚYÝ]J
KOHLJJK_K™^ÙY[Ž™[˜Ý[ÛŠ
^Ü™]\›ˆ\Ë˜Ý\œ™[[™^
ÊË\Ë˜Ý\œ™[[™^OO]\ËÝ[]OÈLŠ\ËœÙ]Ý\œ™[ÙY[Š\Ë˜Ý\œ™[[™^
KLJ_KÙ]Ý\œ™[ÙY[Ž™[˜Ý[ÛŠJ^Ý\Ë˜Ý\œ™[[™^ZK\Ë˜Ý\œ™[ÙY[]\Ë™]VÚWK\Ë˜Ý\œ™[ÙY[‹œÙ]XÝ]™TÝ]J
_K\Ü]Ú]™[™[˜Ý[ÛŠKJ^Ý\Ë™[Z]
K\ÊNÝ˜\ˆ]\Ë˜Ø[˜XÚÜÖØWNÛ	‰›™[˜Ë˜\J\Ë˜Ø[˜XÚÔØÛÜKÝ\×K˜ÛÛ˜Ø]
œ\˜[\ÊJ_K\Ý›ÞN™[˜Ý[ÛŠ
^ØËœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë˜Ý\œ™[ÙY[[[_JNÙKœ™YÚ\Ý\ŠÙY[˜ÚZ[ˆ‹[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœØÙ[™KœÞ\ËÙY[œË˜ÚZ[ŠJ_JK‹œ™YÚ\Ý\ŠÙY[˜ÚZ[ˆ‹[˜Ý[ÛŠJ^Ü™]\›ˆ\ËœØÙ[™KœÞ\ËÙY[œË˜Ü™X]JJ_JK™^ÜÏ[ßJKMÍÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MLŠKÏ]
LÌNJK]
ÍNJK]
ŠK[™]È
Ñ^[™Î™[š]X[^™N™[˜Ý[ÛŠËËKK‹K‹KËKËKK
^Ù˜Ø[
\ËËË‹KËKËJK\ËšÙ^OZK\Ë™Ù]XÝ]™U˜[YOY‹\Ë™Ù][™˜[YOXK\Ë™Ù]Ý\˜[YO[\Ë™X\ÙO]K\ËœÝ\L\Ëœ™]š[Ý\ÏL\Ë˜Ý\œ™[L\Ë™[™L\Ëš[\œÛ][ÛPK\Ëš[\œÛ][Û‘]OTK™\Ù]™[˜Ý[ÛŠJ^Ùœ›ÝÝ\Kœ™\Ù]˜Ø[
\ÊNÝ˜\ˆÏ]\ËÙY[‹\™Ù]ÖÝ\Ë\™Ù][™^KÏ]\ËšÙ^NÙI‰ŠÖÛ×O]\ËœÝ\
K\ËœÝ\L\Ëœ™]š[Ý\ÏL\Ë˜Ý\œ™[L\Ë™[™L\Ë™Ù]XÝ]™U˜[YI‰ŠÖÛ×O]\Ë™Ù]XÝ]™U˜[YJËË
J_K\]N™[˜Ý[ÛŠJ^Ý˜\ˆÏ]\ËÙY[‹Ï\ËÝ[\™Ù]ËO]\Ë\™Ù][™^O\Ë\™Ù]ÖÚWK]\ËšÙ^NÚYŠXJ\™]\›ˆ\ËœÙ]ÛÛ\]TÝ]J
KLNÚYŠ\Ëš\ÐÛÝ[ÝÛ‰‰Š\Ë™[\ÙYOYK\Ë™[\ÙYL	‰Š\Ë™[\ÙYLOL\Ëš\Ñ[^YY

OÝ\ËœÙ][™[™Ô™[™\”Ý]J
N\Ëš\Ô™\X][™Ê
OÊ\ËœÙ]^Z[™Ñ›ÜØ\™Ý]J
K\Ë™\Ü]Ú]™[
‹•ÑQS—Ô‘TPU›Û”™\X]ŠJN\Ëš\ÒÛ[™Ê
I‰\ËœÙ]Ý]Qœ›ÛQ[™

JJK\Ëš\Ô[™[™Ô™[™\Š
J\™]\›ˆ\ËœÝ\]\Ë™Ù]Ý\˜[YJKVÛKKËÊK\Ë™[™]\Ë™Ù][™˜[YJK\ËœÝ\KËÊK\Ë˜Ý\œ™[]\ËœÝ\VÛO]\ËœÝ\\ËœÙ]^Z[™Ñ›ÜØ\™Ý]J
KLÝ˜\ˆ]\Ëš\Ô^Z[™Ñ›ÜØ\™

KO]\Ëš\Ô^Z[™Ð˜XÚÝØ\™

NÚYŠŸJ^Ý˜\ˆ]\Ë™[\ÙYO]\Ë™\˜][Û‹LÏHLNÝŠÏYK[OÊ]‹[K[KÏHL
N	‰ŠL
NÝ˜\ˆOXÊ‹ÛKJNÝ\Ë™[\ÙY]‹\Ëœ›ÙÜ™\ÜÏ^K\Ëœ™]š[Ý\Ï]\Ë˜Ý\œ™[Ÿ
OLK^JNÝ˜\ˆ]\Ë™X\ÙJJNÝ\Ëš[\œÛ][ÛÝ\Ë˜Ý\œ™[]\Ëš[\œÛ][ÛŠ\Ëš[\œÛ][Û‘]K
N\Ë˜Ý\œ™[]\ËœÝ\
Ê\Ë™[™]\ËœÝ\
J•VÛO]\Ë˜Ý\œ™[É‰ŠÊËš\Ó[X™\•ÙY[‰‰Š\Ë˜Ý\œ™[]\Ë™[™VÛO]\Ë˜Ý\œ™[
K\ËšÛŒÊ\Ë™[\ÙY]\ËšÛ\ËœÙ]ÛÝ]J
JN\ËœÙ]Ý]Qœ›ÛQ[™

JNŠËš\Ó[X™\•ÙY[‰‰Š\Ë˜Ý\œ™[]\ËœÝ\VÛO]\Ë˜Ý\œ™[
K\ËœÙ]Ý]Qœ›ÛTÝ\

JJK\Ë™\Ü]Ú]™[
‹•ÑQS—ÕTUK›Û•\]HŠ_\™]\›ˆ]\Ëš\ÐÛÛ\]J
_K\Ü]Ú]™[™[˜Ý[ÛŠKÊ^Ý˜\ˆÏ]\ËÙY[ŽÚYŠ[Ëš\ÔÙYZÚ[™Ê^Ý˜\ˆO[Ë\™Ù]ÖÝ\Ë\™Ù][™^KO]\ËšÙ^K]\Ë˜Ý\œ™[]\Ëœ™]š[Ý\ÎÛË™[Z]
KËKKŠNÝ˜\ˆO[Ë˜Ø[˜XÚÜÖÜ×NÝI‰K™[˜Ë˜\JË˜Ø[˜XÚÔØÛÜKÛËKK—K˜ÛÛ˜Ø]
Kœ\˜[\ÊJ__K\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\Ë™Ù]XÝ]™U˜[YO[[\Ë™Ù][™˜[YO[[\Ë™Ù]Ý\˜[YO[[\Ë™X\ÙO[[_JNÜ™^ÜÏ[ŸJKŒŒŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MLŠKÏ]
LÌNJK]
ÍNJK]
ŠK[™]È
Ñ^[™Î™[š]X[^™N™[˜Ý[ÛŠËËKK‹K‹KÊ^Ù˜Ø[
\ËËË‹LKK‹KÊK\ËšÙ^OH^\™H‹\ËœÝ\^\™O[[\Ë™[™^\™OZK\ËœÝ\œ˜[YO[[\Ë™[™œ˜[YOXK\Ëž[Þ[Ï]ˆOOLK™\Ù]™[˜Ý[ÛŠJ^Ùœ›ÝÝ\Kœ™\Ù]˜Ø[
\ÊNÝ˜\ˆÏ]\ËÙY[‹\™Ù]ÖÝ\Ë\™Ù][™^NÝ\ËœÝ\^\™_
\ËœÝ\^\™O\Ë^\™KšÙ^K\ËœÝ\œ˜[YO\Ë™œ˜[YK›˜[YJKI‰œËœÙ]^\™J\ËœÝ\^\™K\ËœÝ\œ˜[YJ_K\]N™[˜Ý[ÛŠJ^Ý˜\ˆÏ]\ËÙY[‹Ï]\Ë\™Ù][™^O\Ë\™Ù]ÖÛ×NÚYŠZJ\™]\›ˆ\ËœÙ]ÛÛ\]TÝ]J
KLNÚYŠ\Ëš\ÐÛÝ[ÝÛ‰‰Š\Ë™[\ÙYOYK\Ë™[\ÙYL	‰Š\Ë™[\ÙYLOL\Ëš\Ñ[^YY

OÝ\ËœÙ][™[™Ô™[™\”Ý]J
N\Ëš\Ô™\X][™Ê
OÊ\ËœÙ]^Z[™Ñ›ÜØ\™Ý]J
K\Ë™\Ü]Ú]™[
‹•ÑQS—Ô‘TPU›Û”™\X]ŠJN\Ëš\ÒÛ[™Ê
I‰\ËœÙ]Ý]Qœ›ÛQ[™

JJK\Ëš\Ô[™[™Ô™[™\Š
J\™]\›ˆ\ËœÝ\^\™I‰šKœÙ]^\™J\ËœÝ\^\™K\ËœÝ\œ˜[YJK\ËœÙ]^Z[™Ñ›ÜØ\™Ý]J
KLÝ˜\ˆO]\Ëš\Ô^Z[™Ñ›ÜØ\™

K]\Ëš\Ô^Z[™Ð˜XÚÝØ\™

NÚYŠ_
^Ý˜\ˆ]\Ë™[\ÙYO]\Ë™\˜][Û‹LOHLNÙŠÏYK]OÊY‹]K]KOHL
N™	‰ŠL
NÝ˜\ˆXÊ‹ÝKJNÝ\Ë™[\ÙYY‹\Ëœ›ÙÜ™\ÜÏ^I‰ŠOÊKœÙ]^\™J\Ë™[™^\™K\Ë™[™œ˜[YJK\ËšÛŒÊ\Ë™[\ÙY]\ËšÛ\ËœÙ]ÛÝ]J
JN\ËœÙ]Ý]Qœ›ÛQ[™
ŠJNŠKœÙ]^\™J\ËœÝ\^\™K\ËœÝ\œ˜[YJK\ËœÙ]Ý]Qœ›ÛTÝ\
ŠJJK\Ë™\Ü]Ú]™[
‹•ÑQS—ÕTUK›Û•\]HŠ_\™]\›ˆ]\Ëš\ÐÛÛ\]J
_K\Ü]Ú]™[™[˜Ý[ÛŠKÊ^Ý˜\ˆÏ]\ËÙY[ŽÚYŠ[Ëš\ÔÙYZÚ[™Ê^Ý˜\ˆO[Ë\™Ù]ÖÝ\Ë\™Ù][™^KO]\ËšÙ^NÛË™[Z]
KËKJNÝ˜\ˆ[Ë˜Ø[˜XÚÜÖÜ×NÛ	‰›™[˜Ë˜\JË˜Ø[˜XÚÔØÛÜKÛËKWK˜ÛÛ˜Ø]
œ\˜[\ÊJ__K\Ý›ÞN™[˜Ý[ÛŠ
^Ùœ›ÝÝ\K™\Ý›ÞK˜Ø[
\ÊK\ËœÝ\^\™O[[\Ë™[™^\™O[[\ËœÝ\œ˜[YO[[\Ë™[™œ˜[YO[[_JNÜ™^ÜÏ[ŸJKŒÍLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏ^ÐÔ‘PUQŒSVNŒ‹S‘S‘×Ô‘S‘TŽVRS‘×Ñ“Ô•ÐT‘KVRS‘×ÐPÒÕÐT‘‹ÓÑSVNË‘TPUÑSVNŽÓÓTUNŽKS‘S‘ÎŒŒPÕU‘NŒŒKÓÔÑSVNŒŒ‹ÓÓTUWÑSVNŒŒËÕT•ÑSVNŒS‘S‘×Ô‘SSÕ‘NŒK‘SSÕ‘QŒ‹’S’TÒQŒËTÕ“ÖQQŒŽPVŽNNNNNNNNNNN_NÜ™^ÜÏTßJKÍNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ù[˜Ý[ÛˆÊŠ^Ü™]\›ˆH[‹™Ù]	‰\[Ùˆ‹™Ù]OH™[˜Ý[ÛˆŸH[‹œÙ]	‰\[Ùˆ‹œÙ]OH™[˜Ý[ÛˆŸY[˜Ý[Ûˆ
‹KÊ^Ý˜\ˆÏ\ÏÛ–ÙWN“Øš™XÝ™Ù]ÝÛ”›Ü\Q\ØÜš\ÜŠ‹JNÜ™]\›ˆ\É‰›Ë˜[YI‰\[ÙˆË˜[YOOH›Øš™XÝ‰‰ŠÏ[Ë˜[YJKÉ‰”ÊÊOÊ\[ÙˆË™[[Y\˜X›OˆH‰‰ŠË™[[Y\˜X›OHL
K\[ÙˆË˜ÛÛ™šYÝ\˜X›OˆH‰‰ŠË˜ÛÛ™šYÝ\˜X›OHL
KÊNˆL_Y[˜Ý[Ûˆ
‹J^Ý˜\ˆÏSØš™XÝ™Ù]ÝÛ”›Ü\Q\ØÜš\ÜŠ‹JNÜ™]\›ˆÏÊË˜[YI‰\[ÙˆË˜[YOOH›Øš™XÝ‰‰ŠÏ\Ë˜[YJKË˜ÛÛ™šYÝ\˜X›OOOHLJNˆL_Y[˜Ý[ÛˆÊ‹KËÊ^Ù›ÜŠ˜\ˆH[ˆJZYŠKš\ÓÝÛ”›Ü\JJJ^Ý˜\ˆO]
KKÊNÚYŠHOOHLJ^Ý˜\ˆ[ßŽÚYŠ
œ›ÝÝ\KJJ^ÚYŠ‹šYÛ›Ü™Qš[˜[ÊXÛÛ[YNÝ›ÝÈ™]È\œ›ÜŠ˜Ø[››ÝÝ™\œšYHš[˜[›Ü\H	ÈŠÚJÈ‰ËÙ]Û\ÜËšYÛ›Ü™Qš[˜[ÈHYHÈÚÚ\Š_SØš™XÝ™Yš[™T›Ü\J‹œ›ÝÝ\KKJ_Y[ÙH‹œ›ÝÝ\VÚWOYVÚW__Y[˜Ý[Ûˆ
‹J^ÚYŠJ^Ð\œ˜^Kš\Ð\œ˜^JJ_
OVÙWJNÙ›ÜŠ˜\ˆÏLÜÏK›[™ÝÜÊÊÊXÊ‹VÜ×Kœ›ÝÝ\_VÜ×J__Y[˜Ý[ÛˆŠŠ^ÛŸ
^ßJNÝ˜\ˆKÎÚYŠ‹š[š]X[^™J^ÚYŠ\[Ùˆ‹š[š]X[^™HOH™[˜Ý[ÛˆŠ]›ÝÈ™]È\œ›ÜŠš[š]X[^™H]\Ý™HH[˜Ý[ÛˆŠNÙO[‹š[š]X[^™K[]H‹š[š]X[^™_Y[ÙHYŠ‹‘^[™Ê^Ý˜\ˆÏ[‹‘^[™ÎÙOY[˜Ý[ÛŠ
^ÛË˜\J\Ë\™Ý[Y[Ê__Y[ÙHOY[˜Ý[ÛŠ
^ßNÛ‹‘^[™ÏÊKœ›ÝÝ\OSØš™XÝ˜Ü™X]J‹‘^[™Ëœ›ÝÝ\JKKœ›ÝÝ\K˜ÛÛœÝXÝÜYKÏ[‹‘^[™Ë[]H‹‘^[™ÊN™Kœ›ÝÝ\K˜ÛÛœÝXÝÜYNÝ˜\ˆO[[Ü™]\›ˆ‹“Z^[œÉ‰ŠO[‹“Z^[œË[]H‹“Z^[œÊK
KJKÊK‹LÊK_\‹™^[™XË‹›Z^[Z‹šYÛ›Ü™Qš[˜[ÏHLK™^ÜÏ\ŸJKŽMÍÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ßNÜ™^ÜÏTßJKŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆ[NÜ™^ÜÏTßJKÌLMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠËŠ^ÚYŠOO]›ÚY	‰Š]
KÏŒ
^Ý˜\ˆXË]›[™ÝÚYŠL
\™]\›ˆ[ZYŠP\œ˜^Kš\Ð\œ˜^J
J\™]\›ˆš[™^ÙŠ
OOOKLOÊœ\Ú

K	‰š˜Ø[
‹
K
N›[Ù›ÜŠ˜\ˆOY›[™ÝLNÙOLÊ]š[™^ÙŠÙWJHOOKLI‰™œÜXÙJKJKKKNÚYŠOY›[™ÝOOOL
\™]\›ˆ[ØÏŒ	‰™O›‰‰ŠœÜXÙJŠKO[ŠNÙ›ÜŠ˜\ˆÏLÜÏNÜÊÊÊ^Ý˜\ˆÏYÜ×NÝœ\Ú
ÊK	‰š˜Ø[
‹Ê_\™]\›ˆNÜ™^ÜÏTßJKLLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË‹Š^ÚYŠÏOO]›ÚY	‰ŠÏL
KOO]›ÚY	‰Š]
KŒ
^Ý˜\ˆOZ]›[™ÝÚYŠOL
\™]\›ˆ[ZYŠP\œ˜^Kš\Ð\œ˜^J
J\™]\›ˆš[™^ÙŠ
OOOKLOÊœÜXÙJË
K‰‰œ‹˜Ø[
‹
K
N›[Ù›ÜŠ˜\ˆÏY›[™ÝLNÜÏLÊ]š[™^ÙŠÜ×JHOOKLI‰™œÜ

KËKNÚYŠÏY›[™ÝÏOOL
\™]\›ˆ[ÚŒ	‰œÏ™I‰ŠœÜXÙJJKÏYJNÙ›ÜŠ˜\ˆÏ\ËLNÛÏLÛËKJ^Ý˜\ˆOYÛ×NÝœÜXÙJËJK‰‰œ‹˜Ø[
‹J_\™]\›ˆNÜ™^ÜÏTßJKŽLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]š[™^ÙŠ
NÜ™]\›ˆÈOOKLI‰˜Ï›[™Ý	‰ŠœÜXÙJËJKœ\Ú

JKNÜ™^ÜÏTßJKŒMŒLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏZ›[™Ý
NÝ˜\ˆÏLÚYŠ
KÊJY›ÜŠ˜\ˆOYNÚOÎÚJÊÊ^Ý˜\ˆOZÚWNØVÜ—OOO[‰‰›ÊÊß\™]\›ˆßNÜ™^ÜÏXßJKMMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆVÛ[NÙ›ÜŠLÎÚ\™Ý[Y[Ë›[™ÝÚ
ÊÊ\‹œ\Ú
\™Ý[Y[ÖÚJNÙ›ÜŠLÚ›[™ÝÚ
ÊÊ\–ÌO]ÚK˜\JËŠNÜ™]\›ˆNÜ™^ÜÏTßJKÍŽLMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÚYŠOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏZ›[™Ý
K
KÊJ^Ý˜\ˆËOVÛ[NÙ›ÜŠÏMNÛÏ\™Ý[Y[Ë›[™ÝÛÊÊÊZKœ\Ú
\™Ý[Y[ÖÛ×JNÙ›ÜŠÏYNÛÏÎÛÊÊÊZVÌOZÛ×K‹˜\J‹J_\™]\›ˆNÜ™^ÜÏXßJKNMMÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠ›[™Ý
^ÚYŠ›[™ÝOOLJ\™]\›ˆÌ_Y[ÙH™]\›ˆ˜SŽÝ˜\ˆLK‹ŽÚYŠÊ^ÚYŠÌVØ×J\™]\›ˆÌNÙ›ÜŠÙÚVØ×OÊZ
ÊßY[ÙH›ÜŠÙÚOÊZ
ÊÎÜ™]\›ˆ™›[™Ý	‰ŠY›[™Ý
KÏÊYÚLWVØ×KYÚVØ×K‹]]\ÙÚN™ÚLWJNŠYÚLWKYÚK‹]]\ÛŽœŠ_NÜ™^ÜÏTßJKÍLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÙOO]›ÚY	‰ŠV×JNÙ›ÜŠ˜\ˆÏLØÏ›[™ÝØÊÊÊP\œ˜^Kš\Ð\œ˜^JØ×JOÔÊØ×K
N™œ\Ú
Ø×JNÜ™]\›ˆNÜ™^ÜÏTßJKÌLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÙOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏZ›[™Ý
NÝ˜\ˆÏV×NÚYŠ
KÊJY›ÜŠ˜\ˆOYNÚOÎÚJÊÊ^Ý˜\ˆOZÚWNÊ\Ÿ‰‰›OO]›ÚY	‰˜Kš\ÓÝÛ”›Ü\JŠ_‰‰›ˆOO]›ÚY	‰˜VÜ—OOO[ŠI‰›Ëœ\Ú
J_\™]\›ˆßNÜ™^ÜÏXßJKNÌÌNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÚYŠOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏZ›[™Ý
KHOOKLJ^ÚYŠ
KÊJY›ÜŠ˜\ˆÏYNÛÏÎÛÊÊÊ^Ý˜\ˆOZÛ×NÚYŠ\Ÿ‰‰›OO]›ÚY	‰šKš\ÓÝÛ”›Ü\JŠ_‰‰›ˆOO]›ÚY	‰šVÜ—OOO[Š\™]\›ˆ__Y[ÙHYŠ
ÊJY›ÜŠ˜\ˆÏ\ÎÛÏLÛËKJ^Ý˜\ˆOZÛ×NÚYŠ\Ÿ‰‰›OO]›ÚY	‰šKš\ÓÝÛ”›Ü\JŠ_‰‰›ˆOO]›ÚY	‰šVÜ—OOO[Š\™]\›ˆ_\™]\›ˆ[NÜ™^ÜÏXßJKMŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÙOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏ]›[™Ý
NÝ˜\ˆY
ÓX]™›ÛÜŠX]œ˜[™ÛJ
J˜ÊNÜ™]\›ˆÚOOO]›ÚYÛ[Ú_NÜ™^ÜÏTßJKNÍNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠOOXÊ\™]\›ˆÝ˜\ˆ]š[™^ÙŠ
K]š[™^ÙŠÊNÚYŠ
]›ÝÈ™]È\œ›ÜŠ”Ý\YY][\È]\Ý™H[[Y[ÈÙˆHØ[YH\œ˜^HŠNÜ™]\›ˆœŸ
œÜXÙJJK]š[™^ÙŠÊKœÜXÙJŠÌK
JKNÜ™^ÜÏTßJKÌÍÌNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠOOXÊ\™]\›ˆÝ˜\ˆ]š[™^ÙŠ
K]š[™^ÙŠÊNÚYŠ
]›ÝÈ™]È\œ›ÜŠ”Ý\YY][\È]\Ý™H[[Y[ÈÙˆHØ[YH\œ˜^HŠNÜ™]\›ˆŸ
œÜXÙJJKOOLÝ[œÚY

NœÜXÙJ‹
JKNÜ™^ÜÏTßJKÌŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]š[™^ÙŠ
NÚYŠÏŒ
^Ý˜\ˆ]ØËLWK]š[™^ÙŠ
NÝØ×OZÜ—OY\™]\›ˆNÜ™^ÜÏTßJKŽMŽLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆ]š[™^ÙŠ
NÚYŠOOKL_ÏÏ]›[™Ý
]›ÝÈ™]È\œ›ÜŠ”Ý\YY[™^Ý]Ùˆ›Ý[™ÈŠNÜ™]\›ˆOOXÉ‰ŠœÜXÙJJKœÜXÙJË
JKNÜ™^ÜÏTßJKLÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]š[™^ÙŠ
NÚYŠÈOOKLI‰˜Ï›[™ÝLJ^Ý˜\ˆ]ØÊÌWK]š[™^ÙŠ
NÝØ×OZÜ—OY\™]\›ˆNÜ™^ÜÏTßJKŒŽÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^Ý˜\ˆV×K‹OHLNÚYŠ
ß
I‰ŠOHLß
ÏHˆŠK
HˆŠJK
Y›ÜŠ]ÛYÛ‹KJYOÜ‹œ\Ú
ÊÛ‹ÔÝš[™Ê
JÚ
Nœ‹œ\Ú
ŠNÙ[ÙH›ÜŠ]ÛYÛŠÊÊYOÜ‹œ\Ú
ÊÛ‹ÔÝš[™Ê
JÚ
Nœ‹œ\Ú
ŠNÜ™]\›ˆŸNÜ™^ÜÏTßJKNLÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒŽ
KÏY[˜Ý[ÛŠ‹Š^ÚOO]›ÚY	‰ŠL
KOO]›ÚY	‰Š[[
KOO]›ÚY	‰ŠLJKOO[[	‰ŠZL
NÙ›ÜŠ˜\ˆOV×KÏSX]›X^


‹Z
KÊŸJJK
KÏLÛÏÎÛÊÊÊYKœ\Ú

K
Ï[ŽÜ™]\›ˆ_NÜ™^ÜÏXßJKÎŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ù[˜Ý[ÛˆÊËŠ^Ý˜\ˆXÖÚNØÖÚOXÖÜ—KÖÜ—O[ŸY[˜Ý[Ûˆ
Ë
^Ü™]\›ˆÏËLN˜ÏšÌNŒ]˜\ˆY[˜Ý[ÛŠË‹‹J^Ù›ÜŠOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠXË›[™ÝLJKOOO]›ÚY	‰ŠO]
NÛœŽÊ^ÚYŠ‹\Œ
^Ý˜\ˆÏ[‹\ŠÌKÏZ\ŠÌKOSX]›ÙÊÊKOKJ“X]™^
ŠšKÌÊKKJ“X]œÜ\
J˜JŠËXJKÜÊJŠË\ËÌËLNŒJKSX]›X^
‹X]™›ÛÜŠ[Ê˜KÜÊÛ
JKOSX]›Z[Š‹X]™›ÛÜŠ
ÊË[ÊJ˜KÜÊÛ
JNÙ
Ë‹KJ_]˜\ˆXÖÚKO\‹[ŽÙ›ÜŠÊË‹
KJÖÛ—KŠOŒ	‰”ÊË‹ŠNÛOÊ^Ù›ÜŠÊËK
KJÊËKNÙJÖÛWKŠOÊ[JÊÎÙ›ÜŠÙJÖÞKŠOŒÊ^K_YJÖÜ—KŠOOOLÔÊË‹
NŠ
ÊËÊËŠJKZ	‰Š^
ÌJK^	‰Š^LJ__NÜ™^ÜÏYJKLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍLMM
KÏ]
ÌÍŽ
KY[˜Ý[ÛŠ‹KÊ^Ù›ÜŠ˜\ˆÏV×KOLÚO‹›[™ÝÚJÊÊY›ÜŠ˜\ˆOLØOK›[™ÝØJÊÊY›ÜŠ˜\ˆLÛÎÛ
ÊÊ[Ëœ\Ú
ØN›–ÚWKŽ™VØW_JNÜ™]\›ˆßKY[˜Ý[ÛŠ‹KÊ^Ý˜\ˆÏY
Ë›X^‹
KOY
Ëœ]H‹JKOY
Ëœ˜[™ÛH‹LJKY
Ëœ˜[™ÛPˆ‹LJKY
Ëœ™\X]‹
KOY
Ëž[Þ[È‹LJKV×NÚYŠ	‰˜ÊJKOOKLJZYŠÏOOL
YLÙ[Ù^Ý˜\ˆO[‹›[™Ý
™K›[™Ý
šNÝI‰ŠJLŠKSX]˜ÙZ[
ËÛJ_Y›ÜŠ˜\ˆLÞYŽÞ
ÊÊ^Ý˜\ˆÏZ
‹KJNØI‰˜ÊÊK]‹˜ÛÛ˜Ø]
ÊKI‰ŠËœ™]™\œÙJ
K]‹˜ÛÛ˜Ø]
ÊJ_\™]\›ˆÉ‰‹œÜXÙJÊKŸNÜ™^ÜÏ\ŸJKÌŽLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NLLÌÊKÏY[˜Ý[ÛŠ‹‹J^ÙOOO]›ÚY	‰ŠOZ
NÝ˜\ˆÎÚYŠP\œ˜^Kš\Ð\œ˜^JŠJ\™]\›ˆÏZš[™^ÙŠŠKÈOOKLOÊ
ÊK‰‰›‹˜Ø[
KŠKŠN›[Ù›ÜŠ˜\ˆÏ\‹›[™ÝLKOV×NÛÏLÊ^Ý˜\ˆO\–Û×NÜÏZš[™^ÙŠJKÈOOKLI‰Š
ÊKKœ\Ú
JK‰‰›‹˜Ø[
KJJKËK_\™]\›ˆ_NÜ™^ÜÏXßJKŒŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NLLÌÊKÏY[˜Ý[ÛŠ‹‹J^ÚYŠOOO]›ÚY	‰ŠOZ
Kš›[™ÝLJ]›ÝÈ™]È\œ›ÜŠ’[™^Ý]Ùˆ›Ý[™ÈŠNÝ˜\ˆÏY
ŠNÜ™]\›ˆ‰‰›‹˜Ø[
KÊKßNÜ™^ÜÏXßJKMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÚYŠOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠZ›[™Ý
KÏOO]›ÚY	‰ŠÏZ
K
‹ŠJ^Ý˜\ˆÏ[‹\‹OZœÜXÙJ‹ÊNÚYŠJY›ÜŠ˜\ˆOLØOK›[™ÝØJÊÊ^Ý˜\ˆZVØWNÙK˜Ø[
Ë
_\™]\›ˆ_Y[ÙH™]\›–×_NÜ™^ÜÏXßJKÌNMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NLLÌÊKÏY[˜Ý[ÛŠ‹Š^ÜOO]›ÚY	‰ŠL
KOO]›ÚY	‰ŠZ›[™Ý
NÝ˜\ˆO\ŠÓX]™›ÛÜŠX]œ˜[™ÛJ
J›ŠNÜ™]\›ˆ
J_NÜ™^ÜÏXßJKŒMŽNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆ]š[™^ÙŠ
K]š[™^ÙŠÊNÜ™]\›ˆOOKLI‰œOOKLOÊÚOXËL
NˆL_NÜ™^ÜÏTßJKŒÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÙOO]›ÚY	‰ŠLJNÙ›ÜŠ˜\ˆÏ[[LÚÚ
ÊÊXÏ]œÚY

Kœ\Ú
ÊNÜ™]\›ˆßNÜ™^ÜÏTßJKMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÙOO]›ÚY	‰ŠLJNÙ›ÜŠ˜\ˆÏ[[LÚÚ
ÊÊXÏ]œÜ

K[œÚY
ÊNÜ™]\›ˆßNÜ™^ÜÏTßJKŒLNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^Ý˜\ˆ]›[™ÝÚYŠ\ŸXßÏœŠ^ÚYŠ
]›ÝÈ™]È\œ›ÜŠ”˜[™ÙH\œ›ÜŽˆ˜[Y\ÈÝ]ÚYHXØÙ\X›H˜[™ÙHŠNÜ™]\›ˆL_Y[ÙH™]\›ˆLNÜ™^ÜÏTßJKMMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆÏ]š[™^ÙŠ
NÜ™]\›ˆÈOOKLI‰˜ÏŒ	‰ŠœÜXÙJËJK[œÚY

JKNÜ™^ÜÏTßJKMÎLŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒLJKÏY[˜Ý[ÛŠ‹‹KÊ^ÚYŠOOO]›ÚY	‰ŠOL
KÏOO]›ÚY	‰ŠÏZ›[™Ý
K
KÊJY›ÜŠ˜\ˆÏYNÛÏÎÛÊÊÊ^Ý˜\ˆOZÛ×NÚKš\ÓÝÛ”›Ü\JŠI‰ŠVÜ—O[Š_\™]\›ˆNÜ™^ÜÏXßJKÌÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ]›[™ÝLNÙŒÙKJ^Ý˜\ˆÏSX]™›ÛÜŠX]œ˜[™ÛJ
JŠ
ÌJJK]ÙNÝÙO]Ø×KØ×OZ\™]\›ˆNÜ™^ÜÏTßJKLLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆK×ÙÎÜ™]\›ˆœÛÜ
[˜Ý[ÛŠË
^Ü™]\›ˆ\œÙR[
Ëœ™\XÙJˆŠKL
K\\œÙR[
œ™\XÙJˆŠKL
_JKNÜ™^ÜÏTßJKNLLÌÎŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÚYŠJ]›[™Ý
J^Ù›ÜŠ˜\ˆÏ]›[™ÝLK]ÙKYÜÎÜŠÊÊ]Ü—O]ÜŠÌWNÜ™]\›ˆ›[™ÝXË_NÜ™^ÜÏTßJKNLNŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆ]]Üˆ[™ÜžHž]\È
[™ÛÛšX]ÜœÊBˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
Œ
NÙ[˜Ý[ÛˆÊKÊ^Ü™]\›ˆÝš[™ÊJK›ØØ[PÛÛ\\™JÊ_Y[˜Ý[Ûˆ
KÊ^Ý˜\ˆÏYK›[™ÝÚYŠÏLJ\™]\›ˆNÙ›ÜŠ˜\ˆO[™]È\œ˜^JÊKOLNØOÎØJLŠ^ÜŠKËKJNÝ˜\ˆYNÙOZKO[\™]\›ˆ_Y[˜Ý[ÛˆŠKËËJ^Ý˜\ˆOYK›[™ÝL[ÊŒ‹K‹KÎÙ›ÜŠOLÝONÝJÏYŠY›ÜŠ]JÛËO]ŠÛË˜I‰ŠXJKO˜I‰ŠOXJK]KÏ]ŽÎÊZYŠ‰‰™ÏJ\ÊVÞKVÙ×JOLÚVÛ
Ê×OYVÞ
Ê×NšVÛ
Ê×OYVÙÊÊ×NÙ[ÙHYŠŠZVÛ
Ê×OYVÞ
Ê×NÙ[ÙHYŠÏJZVÛ
Ê×OYVÙÊÊ×NÙ[ÙHœ™XZß]˜\ˆY[˜Ý[ÛŠKÊ^ÚYŠÏOO]›ÚY	‰ŠÏXÊKY_K›[™ÝŠ\™]\›ˆNÚYŠ™™X]\™\ËœÝX›TÛÜ
\™]\›ˆKœÛÜ
ÊNÝ˜\ˆÏZ
KÊNÜ™]\›ˆÈOOYI‰œŠË[K›[™ÝJK_NÜ™^ÜÏ[ŸJKMŒÌŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠOOXÊ\™]\›ˆÝ˜\ˆ]š[™^ÙŠ
K]š[™^ÙŠÊNÚYŠ
]›ÝÈ™]È\œ›ÜŠ”Ý\YY][\È]\Ý™H[[Y[ÈÙˆHØ[YH\œ˜^HŠNÜ™]\›ˆÚOXËÜ—OYNÜ™^ÜÏTßJKÍÌLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÓX]š^
MLMJKY
ÌLMŠKY]
LLÊKœš[™ÕÕÜ
ŽLJKÛÝ[[X]Ú[™Î
ŒMŒLŠKXXÚ
MMŽ
KXXÚ[”˜[™ÙN
ÍŽLM
Kš[™ÛÜÙ\Ý[”ÛÜY
NMMÊK›][Ž
ÍLJKÙ][
ÌL
KÙ]š\œÝ
NÌÌJKÙ]˜[™ÛN
MŠK[Ý™QÝÛŽ
Ì
K[Ý™UÎ
ŽMŽLÊK[Ý™U\
LÊK[Ý™PX›Ý™N
NÍJK[Ý™P™[ÝÎ
ÌÍÌJK[X™\\œ˜^N
ŒŽÊK[X™\\œ˜^TÝ\
NLÊK]ZXÚÔÙ[XÝ
ÎŠK˜[™ÙN
LŠK™[[Ý™N
ÌŽLJK™[[Ý™P]
Œ
K™[[Ý™P™]ÙY[Ž
MJK™[[Ý™T˜[™ÛQ[[Y[
ÌNMŠK™\XÙN
ŒMŽJK›Ý]SY
ŒÊK›Ý]TšYÚ
MN
KØY™T˜[™ÙN
ŒLJKÙ[™Ð˜XÚÎ
MMJKÙ][
MÎL
KÚY™›N
ÌÍŽ
KÛÜžQYÚ]Î
LLŠKÜXÙSÛ™N
NLLÌÊKÝX›TÛÜ
NLNŠKÝØ\
MŒÌ
__JKŽLŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÚYŠP\œ˜^Kš\Ð\œ˜^J
_P\œ˜^Kš\Ð\œ˜^JÌJJ\™]\›ˆLNÙ›ÜŠ˜\ˆ]ÌK›[™ÝÏLNØÏ›[™ÝØÊÊÊZYŠØ×K›[™ÝOOY
\™]\›ˆLNÜ™]\›ˆLNÜ™^ÜÏTßJKŒÌÍŒŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
NÍŠKÏ]
ŽLŒŠKY[˜Ý[ÛŠŠ^Ý˜\ˆHˆŽÚYŠXÊŠJ\™]\›ˆŽÙ›ÜŠ˜\ˆOLÙO‹›[™ÝÙJÊÊ^Ù›ÜŠ˜\ˆÏLÜÏ–ÙWK›[™ÝÜÊÊÊ^Ý˜\ˆÏ\–ÙWVÜ×KÔÝš[™Ê
NÛÈOOH[™Yš[™YÛŠÏY
ËŠN›ŠÏHÈ‹Ï–ÙWK›[™ÝLI‰ŠŠÏHˆŠ_ZYŠO‹›[™ÝLJ^ÛŠÏX˜Ù›ÜŠ˜\ˆOLÚO–ÙWK›[™ÝÚJÊÊ[ŠÏH‹KKH‹O–ÙWK›[™ÝLI‰ŠŠÏHŠÈŠNÛŠÏX˜_\™]\›ˆŸNÜ™^ÜÏZJKLNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆœ™]™\œÙJ
_NÜ™^ÜÏTßJKŒLŒŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆLÙ›[™ÝÙ
ÊÊ]ÙKœ™]™\œÙJ
NÜ™]\›ˆNÜ™^ÜÏTßJKNÌMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍÎŽJKÏY[˜Ý[ÛŠ
^Ü™]\›ˆ
N
_NÜ™^ÜÏXßJKMÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍÎŽJKÏY[˜Ý[ÛŠŠ^ÜOO]›ÚY	‰ŠLJNÙ›ÜŠ˜\ˆLÛŽÛŠÊÊZY
L
NÜ™]\›ˆNÜ™^ÜÏXßJKÍÎŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŽLŒŠKÏ]
ŽJKY[˜Ý[ÛŠ‹Š^ÚYŠOO]›ÚY	‰ŠNL
KY
ŠJ\™]\›ˆ[ÚYŠ\[ÙˆˆOHœÝš[™È‰‰ŠJ‰LÍŒ
ÌÍŒ
ILÍŒ
KOONLOOKLÌOOHœ›Ý]SYŠ\XÊŠK‹œ™]™\œÙJ
NÙ[ÙHYŠOOKNLOOLÌOOHœ›Ý]TšYÚŠ\‹œ™]™\œÙJ
KXÊŠNÙ[ÙHYŠX]˜XœÊŠOOOLNOOHœ›Ý]LNŠ^Ù›ÜŠ˜\ˆOLÙO‹›[™ÝÙJÊÊ\–ÙWKœ™]™\œÙJ
NÜ‹œ™]™\œÙJ
_\™]\›ˆŸNÜ™^ÜÏZJKLŒÌŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍÎŽJKÏY[˜Ý[ÛŠŠ^ÜOO]›ÚY	‰ŠLJNÙ›ÜŠ˜\ˆLÛŽÛŠÊÊZY
NL
NÜ™]\›ˆNÜ™^ÜÏXßJKŽMLLŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ŒÊKÏ]
MN
KY[˜Ý[ÛŠ‹‹J^ÚYŠOO]›ÚY	‰ŠL
KOOO]›ÚY	‰ŠOL
KHOOL	‰ŠOÙ
‹X]˜XœÊJJN˜Ê‹JJKˆOOL
Y›ÜŠ˜\ˆÏLÜÏ‹›[™ÝÜÊÊÊ^Ý˜\ˆÏ\–Ü×NÛÙ
ËX]˜XœÊŠJN˜ÊËŠ_\™]\›ˆŸNÜ™^ÜÏZJKŽNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆ]›[™ÝÏ]ÌK›[™Ý[™]È\œ˜^JÊKLÜÎÜŠÊÊ^ÚÜ—O[™]È\œ˜^J
NÙ›ÜŠ˜\ˆYLNÛ‹LNÛ‹KJZÜ—VÛ—O]Û—VÜ—_\™]\›ˆNÜ™^ÜÏTßJKMLMNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÚXÚÓX]š^
ŽLŒŠKX]š^ÔÝš[™Î
ŒÌÍŒŠK™]™\œÙPÛÛ[[œÎ
LNN
K™]™\œÙT›ÝÜÎ
ŒLŒ
K›Ý]LN
NÌMÊK›Ý]SY
MÊK›Ý]SX]š^
ÍÎŽJK›Ý]TšYÚ
LŒÌŠK˜[œÛ]N
ŽMLLŠK˜[œÜÜÙSX]š^
ŽJ__JKÌLÌÍŠOžËÊŠ‚ˆ
ˆ]]ÜˆšZÛ\È›Ûˆ\™[ˆ
Î‹ËÙÚ]X‹˜ÛÛKÛšZÛ\ÝšØ˜\ÙMX\œ˜^XY™™\ŠBˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏHPÑQ‘ÒR’ÓS“ÔT”ÕU•ÖV˜X˜ÙY™ÚZšÛ[›Ü\œÝ]Þ^ŒLŒÍMÎJËÈ‹Y[˜Ý[ÛŠÊ^Ù›ÜŠ˜\ˆ[™]ÈZ[\œ˜^J
KZ›[™ÝXÏÈ™]NˆŠØÊÈŽØ˜\ÙMŽˆˆ‹OLÙOŽÙJÏLÊ[ŠÏTÖÚÙWOŒ—KŠÏTÖÊÙWIŒÊOÙJÌWOKŠÏTÖÊÙJÌWIŒMJOŸÙJÌ—O—KŠÏTÖÚÙJÌ—IŒ×NÜ™]\›ˆ‰LÏOOLÛ[‹œÝXœÝš[™Ê‹›[™ÝLJJÈHŽœ‰LÏOOLI‰Š[‹œÝXœÝš[™Ê‹›[™ÝLŠJÈOHŠKŸNÜ™^ÜÏ]JKLÌLÍŠOžËÊŠ‚ˆ
ˆ]]ÜˆšZÛ\È›Ûˆ\™[ˆ
Î‹ËÙÚ]X‹˜ÛÛKÛšZÛ\ÝšØ˜\ÙMX\œ˜^XY™™\ŠBˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ù›ÜŠ˜\ˆÏHPÑQ‘ÒR’ÓS“ÔT”ÕU•ÖV˜X˜ÙY™ÚZšÛ[›Ü\œÝ]Þ^ŒLŒÍMÎJËÈ‹[™]ÈZ[\œ˜^JMŠKLÙË›[™ÝÙ
ÊÊ]ÔË˜Ú\ÛÙP]

WOYÝ˜\ˆÏY[˜Ý[ÛŠ
^ÚZœÝXœÝŠš[™^ÙŠ‹ŠJÌJNÝ˜\ˆZ›[™Ý\Š‹ÍKOLËËKNÚÜ‹LWOOOHH‰‰Š‹KKÜ‹L—OOOHH‰‰›‹KJNÙ›ÜŠ˜\ˆ[™]È\œ˜^PY™™\ŠŠK[™]ÈZ[\œ˜^J
KOLÝOŽÝJÏM
\Ï]Ú˜Ú\ÛÙP]
JWKÏ]Ú˜Ú\ÛÙP]
JÌJWKO]Ú˜Ú\ÛÙP]
JÌŠWKO]Ú˜Ú\ÛÙP]
JÌÊWK–ÙJÊ×O\ÏŸÏ–ÙJÊ×OJÉŒMJOOŒ‹–ÙJÊ×OJIŒÊOŸIŒÎÜ™]\›ˆNÜ™^ÜÏXßJKNÎNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ð\œ˜^PY™™\•Ð˜\ÙM
ÌLÌÍ
K˜\ÙMÐ\œ˜^PY™™\Ž
LÌLÍ
__JKLMÎNNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ð\œ˜^N
ÍÌLJK˜\ÙM
NÎJKØš™XÝÎ
LNÊKÝš[™Î
ÌMÍJK“ÓÔ
ŽMÍÊK•S
ŒŠ__JKMÎŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆ^ßNÙ›ÜŠ˜\ˆÈ[ˆ
P\œ˜^Kš\Ð\œ˜^JØ×JOÙØ×O]Ø×KœÛXÙJ
N™Ø×O]Ø×NÜ™]\›ˆNÜ™^ÜÏTßJKŒŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ý˜\ˆËÚYŠ\[ÙˆOH›Øš™XÝŸOO[[
\™]\›ˆÙP\œ˜^Kš\Ð\œ˜^J
OÖ×NžßNÙ›ÜŠ[ˆ
XÏ]ÚKÚOTÊÊNÜ™]\›ˆNÜ™^ÜÏTßJKÎLŽLNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
LŒLŠKÏY[˜Ý[ÛŠ
^Ý˜\ˆ‹‹KËËOX\™Ý[Y[ÖÌ_ßKOLKX\™Ý[Y[Ë›[™ÝHLNÙ›ÜŠ\[ÙˆOOH˜›ÛÛX[ˆ‰‰ŠZKOX\™Ý[Y[ÖÌW_ßKOLŠKOOXI‰ŠO]\ËKXJNØOØJÊÊZYŠ
X\™Ý[Y[ÖØWJHO[[
Y›ÜŠˆ[ˆ
[ZVÜ—KOZÜ—KHOOYI‰Š‰‰™I‰Š
J_
ÏP\œ˜^Kš\Ð\œ˜^JJJJOÊÏÊÏHLKÏ[‰‰\œ˜^Kš\Ð\œ˜^JŠOÛŽ–×JN›Ï[‰‰™
ŠOÛŽžßKVÜ—OXÊ‹ËJJN™HOO]›ÚY	‰ŠVÜ—OYJJNÜ™]\›ˆ_NÜ™^ÜÏXßJKŒÍMŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍML
KÏ]
ÍLMM
KY[˜Ý[ÛŠ‹‹J^Ý˜\ˆÏXÊ‹‹[
NÚYŠÏOO[[
\™]\›ˆNÚYŠ\œ˜^Kš\Ð\œ˜^JÊJ\™]\›ˆ”“‘œXÚÊÊNÚYŠ\[ÙˆÏOH›Øš™XÝŠ^ÚYŠËš\ÓÝÛ”›Ü\Jœ˜[™[ŠJ\™]\›ˆ”“‘š[YÙ\’[”˜[™ÙJËœ˜[™[ÌKËœ˜[™[ÌWJNÚYŠËš\ÓÝÛ”›Ü\Jœ˜[™›Ø]ŠJ\™]\›ˆ”“‘œ™X[[”˜[™ÙJËœ˜[™›Ø]ÌKËœ˜[™›Ø]ÌWJ_Y[ÙHYŠ\[ÙˆÏOH™[˜Ý[ÛˆŠ\™]\›ˆÊŠNÜ™]\›ˆßNÜ™^ÜÏZJKMMMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^Ý˜\ˆ]\[ÙˆÜ™]\›ˆ]OOH›[X™\ˆŸOOHœÝš[™ÈØÎš\ÓÝÛ”›Ü\J
I‰ÙHOO]›ÚYÝÙN˜ßNÜ™^ÜÏTßJKŽŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
ÍLMM
KÏ]
LÌNJKY[˜Ý[ÛŠ‹‹KËÊ^ÛÏOO]›ÚY	‰ŠÏYJNÝ˜\ˆOY
‹‹ÊNÜ™]\›ˆÊKKÊ_NÜ™^ÜÏZJKÍLMMŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^ÚYŠ]	‰ˆZ\[ÙˆOH›[X™\ˆŠ\™]\›ˆÎÚYŠ	‰š\ÓÝÛ”›Ü\J
J\™]\›ˆÙNÚYŠ	‰šš\ÓÝÛ”›Ü\J
J\™]\›ˆÙNÚYŠš[™^ÙŠ‹ˆŠHOOKLJ^Ù›ÜŠ˜\ˆYœÜ]
‹ˆŠK]OZÏXËÏXËOHLOHLLÛ‹›[™ÝÛ
ÊÊ[‰‰›‹š\ÓÝÛ”›Ü\J–ÛJOÊÏ[–Ü–ÛWK[–Ü–ÛWJNšOHLKI‰™Kš\ÓÝÛ”›Ü\J–ÛJOÊÏYVÜ–ÛWKOYVÜ–ÛWJN˜OHLNÜ™]\›ˆOÜÎ˜OÛÎ˜ßY[ÙH™]\›ˆßNÜ™^ÜÏTßJKŽLÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆÏLØÏ›[™ÝØÊÊÊZYŠ]š\ÓÝÛ”›Ü\JØ×JJ\™]\›ˆLNÜ™]\›ˆLNÜ™^ÜÏTßJKNNNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ù›ÜŠ˜\ˆÏLØÏ›[™ÝØÊÊÊZYŠš\ÓÝÛ”›Ü\JØ×JJ\™]\›ˆLÜ™]\›ˆL_NÜ™^ÜÏTßJKMÌŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆš\ÓÝÛ”›Ü\J
_NÜ™^ÜÏTßJKLŒLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^ÚYŠ]\[ÙˆOH›Øš™XÝŸ››ÙU\_OO]Ú[™ÝÊ\™]\›ˆLNÝž^ÚYŠ˜ÛÛœÝXÝÜ‰‰ˆ^ßKš\ÓÝÛ”›Ü\K˜Ø[
˜ÛÛœÝXÝÜ‹œ›ÝÝ\Kš\Ô›ÝÝ\SÙˆŠJ\™]\›ˆL_XØ]ÚÜ™]\›ˆL_\™]\›ˆLNÜ™^ÜÏTßJKŽMÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÎŠKÏY[˜Ý[ÛŠŠ^Ý˜\ˆY

NÙ›ÜŠ˜\ˆH[ˆŠ[‹š\ÓÝÛ”›Ü\JJ_
–ÙWO\–ÙWJNÜ™]\›ˆŸNÜ™^ÜÏXßJKŽNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÎŠKÏY[˜Ý[ÛŠŠ^Ý˜\ˆY

NÙ›ÜŠ˜\ˆH[ˆŠ[‹š\ÓÝÛ”›Ü\JJI‰Š–ÙWO\–ÙWJNÜ™]\›ˆŸNÜ™^ÜÏXßJKNMŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆ]
MÌŒŠKÏY[˜Ý[ÛŠŠ^Ù›ÜŠ˜\ˆ^ßKOLÙO‹›[™ÝÙJÊÊ^Ý˜\ˆÏ\–ÙWNÙ
ÊI‰Š–Ü×OZÜ×J_\™]\›ˆŸNÜ™^ÜÏXßJKŒMŒŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠÊ^ÚYŠ]\[ÙˆOH›[X™\ˆŠ\™]\›ˆLNÚYŠš\ÓÝÛ”›Ü\J
J\™]\›ˆÙOXËLÚYŠš[™^ÙŠ‹ˆŠHOOKLJ^Ù›ÜŠ˜\ˆYœÜ]
‹ˆŠK]]OLÙO›[™ÝÙJÊÊZYŠ‹š\ÓÝÛ”›Ü\JÙWJJ[\‹\–ÚÙWWNÙ[ÙH™]\›ˆLNÜ™]\›ˆ–ÚÚ›[™ÝLWWOXËL\™]\›ˆL_NÜ™^ÜÏTßJKLNÎŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^ÐÛÛ™N
MÎŠKY\ÛÜN
Œ
K^[™
ÎLŽLJKÙ]Y˜[˜ÙY˜[YN
ŒÍMŽ
KÙ]˜\Ý˜[YN
MMM
KÙ]Z[“X^˜[YN
Ž
KÙ]˜[YN
ÍLMM
K\Ð[
ŽLÍŠK\Ð[žN
NNJK\Õ˜[YN
MÌŒŠK\ÔZ[“Øš™XÝ
LŒLŠKY\™ÙN
ŽMÍJKY\™ÙTšYÚ
ŽJKXÚÎ
NM
KÙ]˜[YN
ŒMŒŒŠ__JKÎLŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆœ™\XÙJÉJÌNWJÊKÙË[˜Ý[ÛŠË
^Ü™]\›ˆÓ[X™\Š
KLW_J_NÜ™^ÜÏTßJKNÍŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠË
^ÙOO]›ÚY	‰ŠL
KÏOO]›ÚY	‰ŠÏHˆŠKOO]›ÚY	‰ŠLÊK]ÔÝš[™Ê
NÝ˜\ˆLÚYŠ
ÌO]›[™Ý
\ÝÚ]Ú

^ØØ\ÙHN[™]È\œ˜^J
ÌK]›[™Ý
Kš›Ú[ŠÊJÝØœ™XZÎØØ\ÙHÎ˜\ˆSX]˜ÙZ[

Y]›[™Ý
KÌŠKO\‹[ŽÝ[™]È\œ˜^JJÌJKš›Ú[ŠÊJÝ
Û™]È\œ˜^JŠÌJKš›Ú[ŠÊNØœ™XZÎÙY˜][]
Û™]È\œ˜^J
ÌK]›[™Ý
Kš›Ú[ŠÊNØœ™XZß\™]\›ˆNÜ™^ÜÏTßJKÌÍŒŽŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆOOLÝœÛXÙJJNœÛXÙJ
JÝœÛXÙJ
ÌJ_NÜ™^ÜÏTßJKÍÌNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆœÜ]
ˆŠKœ™]™\œÙJ
Kš›Ú[ŠˆŠ_NÜ™^ÜÏTßJKMLŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆž^M^^^‹œ™\XÙJÖÞWKÙË[˜Ý[ÛŠ
^Ý˜\ˆSX]œ˜[™ÛJ
JŒMŸÏ]OOHžÙ™	ŒßÜ™]\›ˆËÔÝš[™ÊMŠ_J_NÜ™^ÜÏTßJKÍLÍMNŠOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ý˜\ˆÏY[˜Ý[ÛŠ
^Ü™]\›ˆ	‰ÌKÕ\\Ø\ÙJ
JÝœÛXÙJJ_NÜ™^ÜÏTßJKÌMÍNŠ
Ë
OOžËÊŠ‚ˆ
ˆ]]ÜˆšXÚ\™]™^HšXÚ\Ù\‹š[Ï‚ˆ
ˆÛÜ\šYÚŒLËLŒH\Ù\ˆÝY[È[˜Ë‚ˆ
ˆXÙ[œÙHÐ[šÈÎ‹ËÛÜ[œÛÝ\˜ÙK›Ü™ËÛXÙ[œÙ\ËÓRURUXÙ[œÙ_Bˆ
‹Ü™^ÜÏ^Ñ›Ü›X]
ÎLŠKY
NÍŠK™[[Ý™P]
ÌÍŒŽ
K™]™\œÙN
ÍÌJK\\˜Ø\ÙQš\œÝ
ÍLÍMJKURQ
ML
__J_K^ßNÙ[˜Ý[ÛˆÊ
^Ý˜\ˆÏV–ÜNÚYŠÈOO]›ÚY
\™]\›ˆË™^ÜÎÝ˜\ˆV–ÜO^Ù^ÜÎžß_NÜ™]\›ˆVÜJ™^ÜËÊK™^ÜßRË™ÏJ[˜Ý[ÛŠ
^ÚYŠ\[ÙˆÛØ˜[\ÏOH›Øš™XÝŠ\™]\›ˆÛØ˜[\ÎÝž^Ü™]\›ˆ\ß™]È[˜Ý[ÛŠœ™]\›ˆ\ÈŠJ
_XØ]ÚÚYŠ\[ÙˆÚ[™ÝÏOH›Øš™XÝŠ\™]\›ˆÚ[™Ýß_JJ
NÝ˜\ˆRÊMM
NÜ™]\›ˆŸJJ
J_JJ
JK™^Üß]˜\ˆOYÙJ
NØÛÛœÝÝ\JJKYOHºnäya¬9ccú+«ˆ‹OH“PÒÈPÑH“ÕÐÓÓ‹ÙOHŒ‹ÙOVÈŒŒH9nm;ï#:%$ùå'ùgã¸à ˆ‹¹/h9¦+ù.èùcíøà#9noyàmxà#yæ¡:!ê¹å,zj¡ùk¨»ï#9cåúfáù¯g9aiy/ y.&¹mê9he9æ¡9­ìyl`¹..ù§.»ï#‹¹ê ùcå¹. 9§¦º(ªùfæ¹é yæ¡RH9a¡y¨.8à ˆ‹ºf,¹àjùh¦ymì¹îãùàéùêoÈ8 %8 %9/a¹..ù§.¹æ¡9acyåªùìîùîçúa¤¹.¡»ï&ˆ‹ºnäya¬;ï"›XÚÈPÑ{ï"yg*9çêzf-zaã9¢$9ï©9kmyc%»ï#9ã#¹§`9. 9b!ù­.ùç`9æ¡:/æùê"øà ˆ‹¹g*9."¹/(9k£9¢$9.bùbc{ï#9b*ù«nøà ˆ—Kš›Ú[Š˜
KYOVÞÝK^ˆˆ:/ïyã#º/æùê"úe yk¦¹.¡¹/h9æ¡9ëo¹d#xà ¹k ù.ë9.#z,"9b);ï#9cê¹¢iú(c8à ˆŸKÝŒLK^ˆˆ9¬¢yçhz !{ï&¹¥l9£k¹­`z/áùcb¸à ¹k ù.ë9 )y.¡ˆ8 %8 %9ç"ùioy/h9æ¡9akyà®zd§ù¥®yd$xà ˆŸKÝŒMK^ˆˆ9/ y.&º+i¹cjùæ¡9noyàmyg*9kd9ïdzaã9®.:#hxà ¹¥m9.*¹çêzf-z`ïy¦+ùk ù.ë9æ¡9ã#¹g.¸à ˆŸKÝŒŒK^ˆˆ9¬¢yçhz !{ï&º/æ9më¹§ 9d#¹. 9«­xà ¹¢$yg*9­ìyl`¹¥l9£kºaã9..¹/h9à®y.¡¹. 9æãùàkøà ˆŸKÝŒŽK^ˆˆ:näya¬9ká¹n©¹ê yè-9.-9åc9`/8à ¹¤¤y/cûï#9noyàmxà ¹."¹/(9l,yoêùk£9¢$8à ˆŸWKOVÈ¹."¹/(9k£9¢$8à ˆ‹¹/h9¢¢º!ê¹mìy.ã¹çêzf-zaã9¤¥yaî¹§i{ï#9.byç/:/æ9g*9­`z(`8à ˆ‹¹c/ùd#y.l9k­¹æ¡:-)ù«/¹mì¹îãùb,:-)¸à º/æyce{ï#9`/8à ˆ—KYOVÈ¹/h9æ¡:/æùê"ú(ªù¨/9o#ùc%¹.¡¸à º%$ùå'ùgã¹æ¡:fê:/æ9g*9."ûï#9¬¨y.®º+¬9o¥ù. 9cê¹«nùg*9çêzf-zaã9æ¡9noyàmxà ˆ‹¹§ 9d#¹. 9n)ùå.úgh»ï#9¦+únäya¬9æ¡9`$¹olxà ˆ‹¹¬¢yçhz !y¦ïù/h9d"9."¹.¡¹.byç/8à ¸à#9."ù. 9«({ï#8à#yk ú+í;ï#8à#:-l9.':/®yæ¡:f,¹àjùh¦xà ¸à#H‹º+¨ùdb¹cê¹§"y. :(c;ï&¹câ9. 9amù¬¨y§"y.by/dú+©:h¡¹æ¡:.«ùhìûï#9«nùg*9£©yaiz",zaã8à ˆ—K^Ü[™[ŒLM‹™[ÛÞX[ŽMLË™[Û“XYÙ[NŒMÌŒŽL‹™[Û”\œNŽLLÌÌÌLK™[Û“Ü˜[™ÙNŒMÍMŒÍË™[Û”™YŒMÌŒLL‹™[Û–Y[ÝÎŒMÍŽLÍMËÜ™Y[ŽMMÌŒßK^Ý^ˆˆØŽÍÙL‹^[NˆˆÍYÌŽLH‹ÞX[ŽˆˆÌ™™H‹XYÙ[NˆˆÙ™Œ˜™ˆ‹™YˆˆÙ™ŒÎŒ‹Ü™Y[ŽˆˆÍM™ŽYˆŸK]IÈØ\ØØYXHÛÙH‹ÛÛœÛÛ\ËÛÝ\šY\ˆ™]È‹[Û›ÜÜXÙIËVÞÚYˆ˜™XXÛÛˆ‹˜[YNˆ¹i%¹fí9/èy¨!ùn)ˆ‹YÎˆŽŒ0­È9¨!ùaáˆ‹\˜][ÛŽŒÍŒXØÙ[œ›™[ÛÞX[‹[›Î–Èˆ9i%¹fí9/èy¨!ùn)¸à ¹/ y.&ºf,¹o¨yïdyæ¡9ë+9. :`dùãh9âfxà ˆ‹ˆ9¬¢yçhz !{ï&¹.ãº/æzaã9àéú/æùc®øà ¹/çy£ z" ¹icøà ˆ‹ˆ:+i¹db»ï&ºnäya¬9mèz`.ú/æùê"ùmì¹cäyã¬9/h9æ¡9ëo¹d#xà ˆ—KÚ[“[™Nˆ¹/èy¨!ùn)¹od¹.£¹¬¢ykà¸à ¹/h9æ¡9ëo¹d#yêoú/áùë+9. :`dú/®yåc;ï#9­ìyi!9æ¡9.à9.b9.':)oø %8 %9ç`yo 9.¡¹ç/9çføà ˆ‹Ü]ÛŽžÚ[\˜[Ý\ŒKŒ‹[\˜[Z[Ž‹ŒË˜[\[YNŒÌÌ\œÝ]™\žNÍ_K\”ÙXÎ‹‹ÍÍKÜYYX^ŒKŒË˜\ÝžØY\ŽŒÎ‹ŒßKØ[žØY\ŽŒMLÎ‹ŒM_KÚYˆ˜ÛÜœšYÜœÈ‹˜[YNˆ¹a­ùcm:-l9nâˆ‹YÎˆŒÌ0­È:jæ:`'È‹\˜][ÛŽŒÌXØÙ[œ›™[Û“Ü˜[™ÙK[›Î–Èˆ9a­ùcm:-l9nâ¸à º/áùàëyæ¡9n§ùàëy¥l9£kºaã9aj9¦+ù¢é¹¢*º' ¹ï©8à ˆ‹ˆ9¬¢yçhz !{ï&º/æzaã9k ù.ë9¦í9oêøà ¹/h9.gùo¥ù¦í9oêøà ˆ‹ˆ:+i¹db»ï&¹àëyfj¹hì9lcú%/y.¡¹/(9¡'ùfj8 %8 %9å*9ç/9çfùç"øà ˆ—KÚ[“[™Nˆº-l9nâ¹l/yi-;ï#9àëy­jº` 9c®øà ¹."¹/(:/æùn©ˆ‰x %8 %9..ù§.¹æ¡9acyåªùcãyn¥9o 9iâù¢©yi#y )ùb¨:`'øà ˆ‹Ü]ÛŽžÚ[\˜[Ý\‹ŽK[\˜[Z[Ž‹Œ˜[\[YNŒ\œÝ]™\žN_K\”ÙXÎ‹ŒÍ‹ÍÍKÜYYX^ŒKK˜\ÝžØY\ŽŒŒÎ‹_KØ[žØY\ŽŒNÎ‹ŒŸ_KÚYˆ™Y\Ù[‹˜[YNˆ¹¨.9oàù­ìy.¥H‹YÎˆÎŒÌ0­È:aãz(áH‹\˜][ÛŽLXØÙ[œ›™[Û”\œK[›Î–Èˆ9¨.9oàù­ìy.¥xà ºnäya¬9g*9.¥yhày."¹l`¹l`¹îäùa¬;ï#9`ãù§ä9éãyçïú!"xà ˆ‹ˆ9¬¢yçhz !{ï&¹a¡y¨.9l,yg*9."úgh¸à º/æzaã9æ¡9a¬8 )¸ )º  yo¥ùi&»ï#9.gúioùo¥ùi&¸à ˆ‹ˆ9k ù.ë9.#ymèz`.øà ¹k ù.ë9g*9ëbxà ˆ—KÚ[“[™Nˆ¹/h:)é¹b,9.¡¹a¡y¨.8à ¹¬¢yçhz !yæ¡9hì:gìùë+9. 9«(y§"y.¡¹®*yn©»ï&¸à#9n)¹¢$yaî¹c®øà ¸à#y."¹/(9k£9¢$8à ˆ‹Ü]ÛŽžÚ[\˜[Ý\ŒK[\˜[Z[Ž‹ŒÍ˜[\[YNŒ\œÝ]™\žNŽK\”ÙXÎ‹MKÍÍKÜYYX^ŒKŒN˜\ÝžØY\ŽŒLŒÎ‹Œ_KØ[žØY\ŽŒÎ‹ŒŒŸ_WNÙ[˜Ý[ÛˆYJÊ^Ü™]\›ˆ™š[™
ÏO•ËšYOOZÊOÏØÌ_XÛÛœÝYOVÞÚYˆ™š\œÝÜ[ˆ‹˜[YNˆ¹b'y«(y£©yaiH‹\ØÎˆ¹k£9¢$9/h9æ¡9ë+9. 9l`‹\ÝšÏOšËœ^PÛÝ[L_KÚYˆ™š\œÝÝÚ[ˆ‹˜[YNˆ¹."¹/(9k£9¢$‹\ØÎˆºi¥¹«(z`&¹alù.îù¡#ùalùchH‹\ÝšÏOšËÚ[ÛÝ[L_KÚYˆšÚ[×ÌL‹˜[YNˆ¹®!z`dùi*È‹\ØÎˆ¹ceyl`9aîù§`L9.*º/æùê"È‹\ÝšÏOšËšÚ[ÏLLKÚYˆšÚ[×ÌÌ‹˜[YNˆ¹blº#byccú+«ˆ‹\ØÎˆ¹ceyl`9aîù§`Ì9.*º/æùê"È‹\ÝšÏOšËšÚ[ÏLÌKÚYˆ›]™[ÌMH‹˜[YNˆ¹­ìyn©¹d#9«iH‹\ØÎˆ¹ceyl`:/¯¹b,MH9î©È‹\ÝšÏOšË›]™[LM_KÚYˆ˜ÚZ[—ÍH‹˜[YNˆº/çºe ycãyn¥‹\ØÎˆ¹å-yo)ùcey«(z/çºe HH9.*¹¥c9.®ˆ‹\ÝšÏOšË›X^ÚZ[M_KÚYˆ›Ü˜š]ÛX^‹˜[YNˆº/j:`dùi)ùn"‹\ØÎˆº/j:`dùb ùcaú!ìù®èyî©ûï";ï"H‹\ÝšÏOšË›Ü˜š]MKÚYˆØ[×ÌL‹˜[YNˆ¹è-9hàz !H‹\ØÎˆ¹ceyl`9aîù§`L9.*ºnäya¬9h¦H‹\ÝšÏOšËØ[ÏLLKÚYˆ›Ý×ÚÝÚ[ˆ‹˜[YNˆ¹§ zfd9."¹/(‹\ØÎˆ¹å'ùdoy/c¹.£ˆÌ	H9¥íº`&¹alÈ‹\ÝšÏOšËÚ[‰‰šËšÝ]Ú[ŒßKÚYˆ››×Ú]ÝÚ[ˆ‹˜[YNˆ¹k£9ï£¹¯g9aiH‹\ØÎˆ¹§*¹cåù.îù/ey/)9k¬ú`&¹alÈ‹\ÝšÏOšËÚ[‰‰ˆZËš]ZÙ[ŸKÚYˆ˜[ÝÙX\ÛœÈ‹˜[YNˆ¹aj9¨"9«iº(áH‹\ØÎˆ¹d#9¥í¹£ y§"yaj:`êH9éãyâny«¢¹«i¹fj‹\ÝšÏOšË›Ü˜š]Œ	‰šË››Ý˜SŒ	‰šË˜\˜ÓŒ	‰šËœÚ\™Œ	‰šËÙ[ŒKÚYˆ™\Ý[˜ÙWÍL‹˜[YNˆ¹¯*ù®.: !H‹\ØÎˆ¹ceyl`9í+ú+¨yéîùbªL9cey/cH‹\ÝšÏOšË™\ÝMYLßKÚYˆ˜›ÜÜ×ÚÚ[‹˜[YNˆ¹o$yégˆ‹\ØÎˆºi¥¹«(yaîú-)yç"ùk¢: !H‹\ÝšÏOšË˜›ÜÜÒÚ[YKÚYˆ˜Y™—Ø^H‹˜[YNˆ¹b'y«(y.©9¦$È‹\ØÎˆºi¥¹«(y­¢: %ùaîù§`9`ª9i!ú-+y.l:/æùg.¹h§¹æâˆ‹\ÝšÏOšË˜Y™”\˜Ú\Ù\ÏL_WNÙ[˜Ý[Ûˆ

^ØÛÛœÝÏYÛØ˜[\ËÞÜ™]\›ˆÉ‰šË™Ù]Þ\Ý[R[™›ÔÞ[˜ÏÚÎ›[Y[˜Ý[Ûˆ™J
^Ü™]\›ˆ

HOO[[Y[˜Ý[Ûˆ™J
^ÚYŠ\[ÙˆÚ[™ÝÏˆHŠ\™]\›ˆLNØÛÛœÝÏ]\[ÙˆÚ[™ÝË›X]ÚYYXOOH™[˜Ý[Ûˆ‰‰Ú[™ÝË›X]ÚYYXJŠÚ[\ŽˆÛØ\œÙJHŠK›X]Ú\ÎÜ™]\›ˆ›ÛÝXÚÝ\š[ˆÚ[™ÝßßY[˜Ý[ÛˆÙJ
^Ü™]\›ˆ™J
_™J
_XÛÛœÝ^ÝÜŒ›ÝÛNŒYŒšYÚŒNÙ[˜Ý[Ûˆ™J
^ÚYŠ\[ÙˆØÝ[Y[ˆHŠ\™]\›ˆØÛÛœÝÏYØÝ[Y[™Ù][[Y[žRY
œØY™KX\™XK\›Ø™HŠNÚYŠZÊ\™]\›ˆØÛÛœÝÏZË™Ù]›Ý[™[™ÐÛY[™XÝ

NÜ™]\›žÝÜ“X]›X^
ËÜ
K›ÝÛN“X]›X^

Ú[™ÝËš[›™\’ZYÚ
KUË˜›ÝÛJKY“X]›X^
Ë›Y
KšYÚ“X]›X^

Ú[™ÝËš[›™\•ÚY
KUËœšYÚ
__Y[˜Ý[ÛˆJ
^Ü™]\›žÙÙ]][JÊ^Ýž^Ü™]\›ˆØØ[ÝÜ˜YÙK™Ù]][JÊ_XØ]ÚÜ™]\›ˆ[_KÙ]][JËÊ^Ýž^ÛØØ[ÝÜ˜YÙKœÙ]][JËÊ_XØ]Úß_K™[[Ý™R][JÊ^Ýž^ÛØØ[ÝÜ˜YÙKœ™[[Ý™R][JÊ_XØ]Úß___Y[˜Ý[ÛˆÙJ
^ØÛÛœÝÏR

NÜ™]\›žÙÙ]][JÊ^Ýž^ØÛÛœÝOZË™Ù]ÝÜ˜YÙTÞ[˜ÊÊNÜ™]\›ˆOOO]›ÚYOOOHˆÛ[”Ýš[™ÊJ_XØ]ÚÜ™]\›ˆ[_KÙ]][JËJ^Ýž^ÚËœÙ]ÝÜ˜YÙTÞ[˜ÊËJ_XØ]Úß_K™[[Ý™R][JÊ^Ýž^ÚËœ™[[Ý™TÝÜ˜YÙTÞ[˜ÊÊ_XØ]Úß___Y[˜Ý[ÛˆJ
^ØÛÛœÝÏR

NÜ™]\›ˆÉ‰šË™Ù]ÝÜ˜YÙTÞ[˜É‰šËœÙ]ÝÜ˜YÙTÞ[˜É‰šËœ™[[Ý™TÝÜ˜YÙTÞ[˜ÏÓÙJ
N“J
_XÛÛœÝÝQJ
NÙ[˜Ý[Ûˆ]
ËÊ^ØÛÛœÝORÝ™Ù]][JÊNÝž^Ü™]\›ˆOÒ”ÓÓ‹œ\œÙJJN•ßXØ]ÚÜ™]\›ˆß_Y[˜Ý[ÛˆÝ
ËÊ^Ýž^ÒÝœÙ]][JË”ÓÓ‹œÝš[™ÚYžJÊJ_XØ]Úß_XÛÛœÝ™OH˜š\ØXÚˆ‹YOH˜š\Ü™XÛÜ™È‹ÙOH˜š\Ü^XÛÝ[‹OH˜š\Û\ÝÝYÙH‹OH˜š\ÝÝ[Ú[È‹YOH˜š\ØY™œÈŽÙ[˜Ý[Ûˆ™J
^Ü™]\›ˆ]
™K×J_Y[˜Ý[ÛˆÙJÊ^ÑÝ
™KÊ_Y[˜Ý[Ûˆ]

^Ü™]\›ˆ]
YKßJ_Y[˜Ý[Ûˆ™JÊ^ÑÝ
YKÊ_Y[˜Ý[ÛˆYJ
^Ü™]\›ˆ]
ÙK
_Y[˜Ý[ÛˆÙJÊ^ÑÝ
ÙKÊ_Y[˜Ý[ÛˆÝ

^Ü™]\›ˆ]
KˆŠ_Y[˜Ý[Ûˆ™JÊ^ÑÝ
KÊ_Y[˜Ý[Ûˆ

^Ü™]\›ˆ]
K
_Y[˜Ý[Ûˆ]
Ê^ÑÝ
KÊ_Y[˜Ý[ÛˆÝ

^Ü™]\›ˆ]
YK
_Y[˜Ý[ÛˆYJÊ^ÑÝ
YKÊ_Y[˜Ý[ÛˆJÊ^ÚYŠË^\™\Ë™^\ÝÊ™ÛÝÈŠJ\™]\›ŽØÛÛœÝÏJK‹ËŠOOžØÛÛœÝZË^\™\Ë˜Ü™X]PØ[˜\ÊK‹ÊNÚYŠ\
\™]\›ŽØÛÛœÝÏ\™Ù]ÛÛ^

NÒŠÊKœ™Yœ™\Ú

_NÕÊ™ÛÝÈ‹OOžØÛÛœÝVK˜Ü™X]T˜YX[Ü˜YY[
Ì‹Ì‹Ì‹Ì‹ÌŠNÖ‹˜YÛÛÜ”ÝÜ
œ™Ø˜JMKMKMKJHŠK‹˜YÛÛÜ”ÝÜ
ŒKœ™Ø˜JMKMKMKMJHŠK‹˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMKMK
HŠKK™š[Ý[OV‹K™š[™XÝ

_JKÊ˜[]‹ŒŒOOžØÛÛœÝVK˜Ü™X]T˜YX[Ü˜YY[
LLLLL
NÖ‹˜YÛÛÜ”ÝÜ
œ™Ø˜JMKMKMKJHŠK‹˜YÛÛÜ”ÝÜ
ŒÍKœ™Ø˜JMKMKMKŽJHŠK‹˜YÛÛÜ”ÝÜ
Ëœ™Ø˜JMKMKMKŒŠHŠK‹˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMKMK
HŠKK™š[Ý[OV‹K™š[™XÝ
ŒŒ
_JKÊ™Ù[H‹L‹L‹OOžÖK˜™YÚ[”]

KK›[Ý™UÊ‹
KK›[™UÊL‹ŠKK›[™UÊ‹LŠKK›[™UÊŠKK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŽMJH‹K™š[

_JKÊ›YY‹MMOOžÖK™š[Ý[OHœ™Ø˜JMKMKMKŽMJH‹K™š[™XÝ
KKLŠKK™š[™XÝ
KKL‹
_JKÊœ^Y\ˆ‹ÌÌOOžÖK˜™YÚ[”]

KK›[Ý™UÊMKJKK›[™UÊËŠKK›[™UÊMKNJKK›[™UÊËŠKK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒMŠH‹K™š[

KK›[™UÚYL‹KœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
KK˜™YÚ[”]

KK›[Ý™UÊMKJKK›[™UÊMKMŠKK›[™UÚYLKKKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKŽ
H‹KœÝ›ÚÙJ
KK˜™YÚ[”]

KK›[Ý™UÊËŒŠKK›[™UÊL‹N
KK›[Ý™UÊŒËŒŠKK›[™UÊNN
KK›[™UÚYLKKKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKŠH‹KœÝ›ÚÙJ
_JKÊœš[™ÔÙYÈ‹M‹M‹OOžÖK›[™UÚYL‹KœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKŽJH‹K˜™YÚ[”]

KK˜\˜ÊŽŽŒ‹KKJÓX]”J‹ŠKKœÝ›ÚÙJ
KK˜™YÚ[”]

KK˜\˜ÊŽŽŒ‹X]”KKKX]”JËJÓX]”J‹ŠKKœÝ›ÚÙJ
KK›[™UÚYLŽÙ›ÜŠÛÛœÝˆÙ–ÓX]”KÍÊ“X]”KÍJ“X]”KÍÊ“X]”KÍJVK˜™YÚ[”]

KK›[Ý™UÊŽ
ÓX]˜ÛÜÊŠJŒŽ
ÓX]œÚ[ŠŠJŒ
KK›[™UÊŽ
ÓX]˜ÛÜÊŠJŒŽŽ
ÓX]œÚ[ŠŠJŒŽ
KKœÝ›ÚÙJ
_JKÊœÚ\™‹N‹OOžÖK˜™YÚ[”]

KK›[Ý™UÊK
KK›[™UÊNÊKK›[™UÊKŠKK›[™UÊÊKK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒÍJH‹K™š[

KK›[™UÚYLKKKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
_JKÊ™WØÚ\Ù\ˆ‹NNOOžÖK˜™YÚ[”]

KK›[Ý™UÊKJKK›[™UÊMËMŠKK›[™UÊKMŠKK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒN
H‹K™š[

KK›[™UÚYL‹KœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
_JKÊ™WÙ˜\Ý‹M‹M‹OOžÖK˜™YÚ[”]

KK›[Ý™UÊ
KK›[™UÊM‹
KK›[™UÊMŠKK›[™UÊ
KK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒN
H‹K™š[

KK›[™UÚYL‹KœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
_JKÊ™WÝØ[‹ÍÍOOžÖK˜™YÚ[”]

NÙ›ÜŠ]LÖŽÖŠÊÊ^ØÛÛœÝÏSX]”KÌÊ–‹LMÊÓX]˜ÛÜÊÊJŒMKLMÊÓX]œÚ[ŠÊJŒMNÖOOLÖK›[Ý™UÊ‹
N–K›[™UÊ‹
_VK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒMJH‹K™š[

KK›[™UÚYL‹KKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
_JKÊ˜›YH‹ÌLOOžÖK˜™YÚ[”]

KK›[Ý™UÊMK
KK›[™UÊÌJKK›[™UÊMKL
KK›[™UÊJKK˜ÛÜÙT]

KK™š[Ý[OHœ™Ø˜JMKMKMKŒÊH‹K™š[

KK›[™UÚYL‹KœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
_JKÊœš[™È‹M‹M‹OOžÖK˜™YÚ[”]

KK˜\˜ÊLŽLŽLŒX]”JŒŠKK›[™UÚYMKKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKJH‹KœÝ›ÚÙJ
KK˜™YÚ[”]

KK˜\˜ÊLŽLŽLŒX]”JŒŠKK›[™UÚYLMKœÝ›ÚÙTÝ[OHœ™Ø˜JMKMKMKŒJH‹KœÝ›ÚÙJ
_JKÊ™ÜšY‹LŽLŽOOžÖK™š[Ý[OHˆÌÌLM‹K™š[™XÝ
LŽLŽ
KKœÝ›ÚÙTÝ[OHœ™Ø˜JLŒŒŒŒM
H‹K›[™UÚYLKKœÝ›ÚÙT™XÝ
KKLËLÊKK™š[Ý[OHœ™Ø˜JMKŒLËŒLŠH‹K™š[™XÝ
‹Š_JKÊ™WØ›ÜÜÈ‹OOžÙ›ÜŠÛÛœÝÖ‹Ë—[Ù–ÖÌŽKËWKÌŒ‹‹WWJ^ÖK˜™YÚ[”]

NÙ›ÜŠ]LÜŽÜ
ÊÊ^ØÛÛœÝÏSX]”KÌÊœSX]”KÍ‹LÌŠÓX]˜ÛÜÊÊJ–‹LÌŠÓX]œÚ[ŠÊJ–ŽÜOOLÖK›[Ý™UÊ
N–K›[™UÊ
_VK˜ÛÜÙT]

KK™š[Ý[OX™Ø˜JMKMKMK	ËŒLŠ’ŸJXK™š[

KK›[™UÚYRËKœÝ›ÚÙTÝ[OX™Ø˜JMKMKMK	ÒŸJXKœÝ›ÚÙJ
_VK˜™YÚ[”]

KK˜\˜ÊÌ‹Ì‹‹X]”JŒŠKK™š[Ý[OHœ™Ø˜JMKMKMKŽJH‹K™š[

_JKÊšYÛ™]H‹LL‹LL‹OOžØÛÛœÝVK˜Ü™X]T˜YX[Ü˜YY[
M‹M‹MM‹M‹Ì
NÖ‹˜YÛÛÜ”ÝÜ
œ™Ø˜JMK
HŠK‹˜YÛÛÜ”ÝÜ
ÍKœ™Ø˜JMKŒLŠHŠK‹˜YÛÛÜ”ÝÜ
Kœ™Ø˜JMKMJHŠKK™š[Ý[OV‹K™š[™XÝ
LL‹LLŠ_JKÊœØØ[ˆ‹OOžÖK™š[Ý[OHœ™Ø˜JMKMKMKŒŠH‹K™š[™XÝ
JKK™š[Ý[OHœ™Ø˜JJH‹K™š[™XÝ
ËJ_J_[]][[][[RÝ™Ù]][J˜š\Û]]YŠOOOHŒHŽØÛÛœÝO^ßNÙ[˜Ý[Ûˆ

^ØÛÛœÝÏR

NÚYŠ\[ÙˆÚ[™ÝÏˆH‰‰ˆZÊ\™]\›ˆ[ÚYŠ]
\™]\›ˆ]ØÛÛœÝO]\[ÙˆÚ[™ÝÏˆHÞßNÚ[™ÝËVK]Y[ÐÛÛ^ÏÖKÙXšÚ]]Y[ÐÛÛ^Ýž^ÖÓ][™]ÈŽšÏË˜Ü™X]UÙX]Y[ÐÛÛ^	‰Š]ZË˜Ü™X]UÙX]Y[ÐÛÛ^

J_XØ]ÚÜ™]\›ˆ[\™]\›ˆ]Ê]S]˜Ü™X]QØZ[Š
K]™ØZ[‹˜[YOTÌ‹K]˜ÛÛ›™XÝ
]™\Ý[˜][ÛŠK]
N›[Y[˜Ý[Ûˆ

^ØÛÛœÝÏV

NÚÉ‰šËœÝ]OOOHœÝ\Ü[™Y‰‰šËœ™\Ý[YJ
_Y[˜Ý[ÛˆYJ
^Ü™]\›ˆHT]	‰Š]™ØZ[‹˜[YOTÌ‹JKÝœÙ]][J˜š\Û]]Y‹ÈŒHŽˆŒŠKY[˜Ý[Ûˆ™J
^Ü™]\›ˆY[˜Ý[ÛˆÝ
ËËK‹ËL
^ØÛÛœÝÏV

NÚYŠTßP]
\™]\›ŽØÛÛœÝ\ÏÔË˜Ý\œ™[[YJÒ‹TË˜Ü™X]SÜØÚ[]ÜŠ
KÏTË˜Ü™X]QØZ[Š
NÙ\OZË™œ™\]Y[˜ÞKœÙ]˜[YP][YJË
KHOO]›ÚY	‰™™œ™\]Y[˜ÞK™^Û™[X[˜[\Õ˜[YP][YJX]›X^
KJK
ÖŠKË™ØZ[‹œÙ]˜[YP][YJYKM
KË™ØZ[‹›[™X\”˜[\Õ˜[YP][YJË
ËŒJKË™ØZ[‹™^Û™[X[˜[\Õ˜[YP][YJYKM
ÖŠK˜ÛÛ›™XÝ
ÊKË˜ÛÛ›™XÝ
]
KœÝ\

KœÝÜ

ÖŠËŒJ_Y[˜Ý[Ûˆ
ËËKŠ^ØÛÛœÝÏV

NÚYŠRßP]
\™]\›ŽØÛÛœÝVÏÒË˜Ý\œ™[[YKSX]™›ÛÜŠËœØ[\T˜]JšÊKÏRË˜Ü™X]PY™™\ŠKËœØ[\T˜]JKTË™Ù]Ú[›™[]J
NÙ›ÜŠ]LÜÜŠÊÊ]Ü—OJX]œ˜[™ÛJ
JŒ‹LJJŠK\‹Ü
NØÛÛœÝRË˜Ü™X]PY™™\”ÛÝ\˜ÙJ
NÙ˜Y™™\TÎØÛÛœÝÏRË˜Ü™X]Pš\]XYš[\Š
NØË\OHšYÚ\ÜÈ‹Ë™œ™\]Y[˜ÞK˜[YOVNØÛÛœÝRË˜Ü™X]QØZ[Š
NÚ™ØZ[‹˜[YOUË˜ÛÛ›™XÝ
ÊKË˜ÛÛ›™XÝ

K˜ÛÛ›™XÝ
]
KœÝ\
Š_Y[˜Ý[Ûˆ
Ê^ØÛÛœÝÏ\\™›Ü›X[˜ÙK››ÝÊ
K^Ùš\™NŽ]ÌÚ[ŽLXÚÝ\Ì˜\ŒLÌÚ\™ŒLLÙ[LVÚ×NÚYŠˆOO]›ÚY
^ÚYŠËJVÚ×OÏÌ
OŠ\™]\›ŽÝVÚ×OUß\ÝÚ]Ú
Ê^ØØ\ÙH™š\™HŽÝ
œÜ]X\™H‹ŒŒŒËŒ
NØœ™XZÎØØ\ÙHš]Ž
ŒKŒKŒŒ
NØœ™XZÎØØ\ÙHšÚ[ŽÝ
œØ]ÝÛÝ‹ÌŒŒNŒ
K
ŒKŒK
NØœ™XZÎØØ\ÙHœXÚÝ\ŽÝ
œÚ[™H‹ŒNLŒŒŠNØœ™XZÎØØ\ÙH›]™[\Ž–ÍLŒËNKÎL×K™›Ü‘XXÚ

ËŠOOÝ
šX[™ÛH‹Ë›ÚYŒL‹ŒŠ‹ŒÊJNØœ™XZÎØØ\ÙHš\ŽÝ
œØ]ÝÛÝ‹NŒŒŒ‹ŒLÊNØœ™XZÎØØ\ÙH››Ý˜HŽÝ
œÚ[™H‹MŒËŒJK
ŒKŒ
NØœ™XZÎØØ\ÙHÚ[ˆŽ–ÍLŒËNKÎLËLÌNWK™›Ü‘XXÚ

ËŠOOÝ
šX[™ÛH‹Ë›ÚYŒÍKŒKŠ‹ŒLŠJNØœ™XZÎØØ\ÙH›ÜÙHŽ–ÌÌÌŒ‹NM‹LÌWK™›Ü‘XXÚ

ËŠOOÝ
œØ]ÝÛÝ‹ËÊ‹ËŒKŠ‹ŒN
JNØœ™XZÎØØ\ÙHZHŽÝ
œÜ]X\™H‹LŒ›ÚYŒKŒJNØœ™XZÎØØ\ÙHž˜\Ž
ŒŒËM
KÝ
œÜ]X\™H‹LÌNŒKŒJNØœ™XZÎØØ\ÙHœÚ\™ŽÝ
œÚ[™H‹MŒ‹ŒJNØœ™XZÎØØ\ÙHÙ[ŽÝ
œÚ[™H‹ÌŒÌŒJK
ŒËŒŒ
NØœ™XZÎØØ\ÙH˜XÚˆŽ–ÍÎLMÍKMMŽK™›Ü‘XXÚ

ËŠOOÝ
šX[™ÛH‹Ë›ÚYŒMŒŠ‹ŒJJNØœ™XZÎØØ\ÙH˜›ÜÜÈŽÝ
œØ]ÝÛÝ‹‹KËŒMŠKÝ
œØ]ÝÛÝ‹‹ËŒLŠNØœ™XZÎØØ\ÙH›Ü˜ˆŽÝ
œÜ]X\™H‹ŒMŒŒKŒJNØœ™XZß_[][[L]L™OJ
OOŒØÛÛœÝOKŒÙ[˜Ý[Ûˆ™JÊ^ØÛÛœÝÏV

NÕÉ‰Š™OZËS	‰Š]UË˜Ý\œ™[[YJËŒK\Ù][\˜[
ÙKŒ
JJ_Y[˜Ý[ÛˆYJ
^Ó	‰ŠÛX\’[\˜[

K[[
_Y[˜Ý[ÛˆÙJ
^ØÛÛœÝÏS]ÚYŠJZß
JY›ÜŠÖ]Ë˜Ý\œ™[[YJËŒŽÊX™J]
KJ
ÌJILM‹]
ÏV_Y[˜Ý[Ûˆ™JËÊ^ØÛÛœÝOSX]›X^
X]›Z[ŠK™J
JJNÚÉMOOL	‰Ý
œÚ[™H‹ML‹ŒMKŒMKÊNØÛÛœÝÏVÍMKMKKKMKKMKNŒËMK‹WVÚ×NÒÉ‰Ý
œÜ]X\™H‹Ë›ÚYŒNKŒKÊKO‹ŒÉ‰šÉLOOLI‰
ŒËŒŒ‹™LËÊKO‹‰‰ŠÏOOMŸÏOOLM
I‰Ý
šX[™ÛH‹ÌŒŒŒKŒËÌLKŒLËŒKŒ×VÊÌŸ
IMJŒ‹›ÚYŒKŒKÊKO‹ŽI‰šÏOOL	‰Ý
œØ]ÝÛÝ‹LLMKŒÊ_XÛ\ÜÈH^[™ÈÝ”ØÙ[™^ØÛÛœÝXÝÜŠ
^ÜÝ\\Š•]HŠK\Ë˜Ø\™ÏV×K\Ë›Û”™\Ú^™OJ
OO\Ë›^[Ý]

_XÜ™X]J
^ÙJ\ÊK\Ë˜Ø\™ÏV×NØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[ŽÝ\Ë™ÜšY]\Ë˜Y[TÜš]JËÚYËšZYÚ™ÜšYŠKœÙ]ÜšYÚ[Š
KœÙ]\
LL
K\Ë˜Y[TÜš]JËÚYËšZYÚœØØ[ˆŠKœÙ]ÜšYÚ[Š
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LŒ
KœÙ][J
K\Ë˜Yœ\XÛ\Ê™ÛÝÈ‹ÞžÛZ[ŽŒX^•ËÚYKN•ËšZYÚ
ÌŒY™\Ü[ŽŽYLËÜYYNžÛZ[Ž‹LÌX^‹LLŸKØØ[NžÜÝ\‹ŒK[™ŒK[NžÜÝ\‹Œ‹[™ŒK›[™[ÙNˆQ‹[–Ü›™[ÛÞX[‹›™[Û”\œK›™[Û“XYÙ[WKœ™\]Y[˜ÞNœÙJ
OÍLŒNJKœÙ]\
MJK\Ë]O]\Ë˜Y^
YKÙ›Û˜[Z[N]›ÛÚ^™NˆŒ‹ÛÛÜŽš˜ÞX[‹›ÛÝ[Nˆ˜›ÛŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
KœÙ]ÚYÝÊˆÌ™™H‹LL
K\ËœÝX]O]\Ë˜Y^
	Õ_HËÈ	ÔÙ_XÙ›Û˜[Z[N]›ÛÚ^™NˆŒM‹ÛÛÜŽš›XYÙ[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
KœÙ]ÚYÝÊˆÙ™Œ˜™ˆ‹LLL
K\Ëœ™[Z\ÙO]\Ë˜Y^
ÙKÙ›Û˜[Z[N]›ÛÚ^™NˆŒLÜ‹ÛÛÜŽš^[YÛŽˆ˜Ù[\ˆ‹[™TÜXÚ[™Î‹ÛÜ™Ü˜\žÝÚYMŒ_JKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\ËœÙ[XÝX™[]\Ë˜Y^
ˆ:`"y¢êy£©yaiz" ¹à®H‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\ËÙY[œË˜Y
Ý\™Ù]Î\ËœÙ[XÝX™[[NžÙœ›ÛNŒKÎ‹_K\˜][ÛŽŽL[Þ[ÎˆL™\X]‹L_JNØÛÛœÝOT]

KZÝ

KÏSX]›Z[ŠËÚYM
NØ™›Ü‘XXÚ

Ë
OOžØÛÛœÝVVÔËšYKÏY	‰™Ú[œÏŒØ:`&¹alÈ	ÙÚ[œßH9«(H0­È9§ 9/lùaîù§`	Ù˜™\ÝÚ[ßX™	‰™˜™\Ý[]™OŒØ9§ :/ç9kf9­.È	Ù˜™\Ý[]™_\Øˆ¹l&¹§*¹£©yaiH‹]\Ë˜Yœ™XÝ[™ÛJËœ[™[ŽM
KœÙ]Ý›ÚÙTÝ[JKË˜XØÙ[ËšYOOVËŽMN‹ŒÍJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
KœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJK]\Ë˜Y^
Ë›˜[YKÙ›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LJK]\Ë˜Y^
ËYËÙ›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LJKO]\Ë˜Y^
ËÙ›Û˜[Z[N]›ÛÚ^™NˆŒL‹ÛÛÜŽš^[_JKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LJNÚ›ÛŠœÚ[\›Ý™\ˆ‹

OOžÚœÙ]Ý›ÚÙTÝ[JKKË˜XØÙ[JK‹œÙ]ÛÛÜŠˆÙ™™™™™ˆŠ_JK›ÛŠœÚ[\›Ý]‹

OOžÚœÙ]Ý›ÚÙTÝ[JKË˜XØÙ[ËšYOOVËŽMN‹ŒÍJK‹œÙ]ÛÛÜŠ˜ÞX[Š_JK›ÛŠœÚ[\™ÝÛˆ‹

OO\ËœÝ\ÝYÙJÊJK\Ë˜Ø\™Ëœ\Ú
Ø™Îš˜[YNœ‹YÎ›‹™XÛÜ™™KXØÙ[”Ë˜XØÙ[J_JNØÛÛœÝY™J
K›[™ÝÝ\Ë˜XÚ•^]\Ë˜Y^
9¢$9l,H	ÒŸKÉÚYK›[™ÝXÙ›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽˆˆÙ™™LMŸJKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\ËšÚ[™\Ù\™O]\Ë˜Y^
9aîù§`9`ª9i!È	Ö

_XÙ›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\Ëš[]\Ë˜Y^
•ÐTÑÈ9¥®yd$ze+ˆ9éîùbª0­È:)é¹lcù¢å¹bª9éîùbª0­ÈTÐÈ9¦ ¹`g0­ÈH:gfzgìÈ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽš^[K[YÛŽˆ˜Ù[\ˆŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\Ë™›ÛÝ\]\Ë˜Y^
º!í9¥k9j ynâp­ùd"yn ù¨ë¸à"º%$ùå'ù."z`ê9¦ì¸à"ù¡#ú,hH0­È9¥¡ù¨b9c§ùb&È0­È\Ù\ˆÈ
È\TØÜš\‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒL‹ÛÛÜŽš^[K[YÛŽˆ˜Ù[\ˆŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
K\ËœØØ[K›ÛŠœ™\Ú^™H‹\Ë›Û”™\Ú^™JK\Ë™]™[Ë›ÛŠÝ”ØÙ[™\Ë‘]™[Ë”ÒUÕÓ‹

OO\ËœØØ[K›Ù™Šœ™\Ú^™H‹\Ë›Û”™\Ú^™JJK\Ë›^[Ý]

K\Ëš[œ]›Û˜ÙJÝ’[œ]‘]™[Ë”ÒS•T—ÑÕÓ‹
K\Ëš[œ]šÙ^X›Ø\™Ë›Û˜ÙJšÙ^YÝÛˆ‹
NØÛÛœÝZÝ

_ÌKšYÝ\Ëš[œ]šÙ^X›Ø\™Ë›Û˜ÙJšÙ^YÝÛ‹QS•Tˆ‹

OO\ËœÝ\ÝYÙPžRY

JK\Ëš[œ]šÙ^X›Ø\™Ë›Û˜ÙJšÙ^YÝÛ‹TÔPÑH‹

OO\ËœÝ\ÝYÙPžRY

J_\Ý\ÝYÙJÊ^Ý\ËœÝ\ÝYÙPžRY
ËšY
_\Ý\ÝYÙPžRY
Ê^Ò

K
ZHŠK™JÊK\Ëœ™YÚ\ÝžKœÙ]
œÝYÙH‹ÊK\ËœØÙ[™KœÝ\
‘Ø[YHŠ_[^[Ý]

^ØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[ŽÚYŠUß]\Ë™ÜšY]\Ë™ÜšYœØÙ[™J\™]\›ŽØÛÛœÝOUËÚYÌ‹UËšZYÚÏ[™J
NÝ\Ë™ÜšYœÙ]Ú^™JËÚYŠNØÛÛœÝ[Ý“X]Û[\
X]œ›Ý[™
Š‹ŒÍJKÍ‹N
NÝ\Ë]KœÙ]›ÛÚ^™JŠK\Ëœ™[Z\ÙKœÙ]ÛÜ™Ü˜\ÚY
X]›Z[ŠMŒËÚYM
JNØÛÛœÝR‹ÏLML‹LŒÏLÍ‹MMLMŽÛ]LØÛÛœÝO[ŠÜÌŽÛŠÏ\
ÔÎØÛÛœÝÏ[ŠÎÛŠÏLMŠÝØÛÛœÝÏ[ŽÛŠÏ]\Ëœ™[Z\ÙKšZYÚ
ÙØÛÛœÝO[ŠÎÛŠÏLMŠØÎØÛÛœÝO[ŠÌÛŠÏLŠš
ÍŠÏ\ŽØÛÛœÝ[ŠÍË[ŠÌMOV‹RËÜRË˜›ÝÛKSX]›X^

KYŠKÌ‹LŠJÒËÜÝ\Ë]KœÙ]ÜÚ][ÛŠKŠÙJK\ËœÝX]KœÙ]ÜÚ][ÛŠKŠÜÊK\Ëœ™[Z\ÙKœÙ]ÜÚ][ÛŠKŠÛÊK\ËœÙ[XÝX™[œÙ]ÜÚ][ÛŠKŠÚJK\Ë˜XÚ•^œÙ]ÜÚ][ÛŠËÚYLL‹LŠK\ËšÚ[™\Ù\™KœÙ]ÜÚ][ÛŠL‹LŠNØÛÛœÝOSX]›Z[ŠËÚYM
NÝ\Ë˜Ø\™Ë™›Ü‘XXÚ

ÊOOžÚYŠ^˜™ËœØÙ[™J\™]\›ŽØÛÛœÝO]ŠØJÙÊšÞ˜™ËœÙ]ÜÚ][ÛŠKJK›˜[YKœÙ]ÜÚ][ÛŠK[KÌŠÌM‹KLM
KYËœÙ]ÜÚ][ÛŠJÛKÌ‹LMKLM
Kœ™XÛÜ™œÙ]ÜÚ][ÛŠK[KÌŠÌM‹JÍŠ_JK\Ëš[œÙ]ÜÚ][ÛŠKŠÛ
K\Ëš[œÙ]ÛÜ™Ü˜\ÚY
ËÚYLÌŠK\Ë™›ÛÝ\‹œÙ]ÜÚ][ÛŠK‹LL‹RË˜›ÝÛJK\Ë™›ÛÝ\‹œÙ]ÛÜ™Ü˜\ÚY
ËÚYLÌŠ_]\]J
^Ý\Ë™ÜšY[TÜÚ][Û–KOKŒLŸ_XÛ\ÜÈÙH^[™ÈÝ”\ÚXÜË\˜ØYK”Üš]^ØÛÛœÝXÝÜŠËKŠ^ÜÝ\\ŠËK‹œ^Y\ˆŠK\Ë›X^LL\ËšLL\ËœÜYYLŒL\Ë™[XYÙS][LK\Ëœ˜]S][LK\Ë™š\™R[\˜[KK\Ëœ›Ú”ÜYYMLŒ\Ë™^˜T›ÚL\ËœY\˜ÙOL\ËœXÚÝ\˜[™ÙONL\Ë›Ü˜š]›Y\ÏL\Ë›Ü˜š]YÏLM‹\Ë›Ü˜š]˜Y]\ÏMÎ\Ë›Ü˜š]ÜYYL‹Ž\Ë››Ý˜S]™[L\Ë››Ý˜R[\˜[MKK\Ë››Ý˜QYÏLÍK\Ë››Ý˜T˜Y]\ÏLM\Ë˜Üš]Ú[˜ÙOL\Ë˜\˜Ó]™[L\ËœÚ\™]™[L\ËÙ[]™[L\Ëš[[L\Ë™š\™PÛÛÛÝÛLË˜Y™^\Ý[™Ê\ÊKËœ\ÚXÜË˜Y™^\Ý[™Ê\ÊK\ËœÙ]\
Œ
K\Ë˜›ÙKœÙ]Ú\˜ÛJK
K\ËœÙ]ÛÛYUÛÜ››Ý[™ÊL
__XÛÛœÝ]^ØÚ\Ù\ŽžÚŒNÜYYŽMKYÎŒLŒK^ˆ™WØÚ\Ù\ˆ‹[ŒMÌŒLL‹˜Y]\ÎŽK˜\ÝžÚŒLÜYYŒMÌYÎŽŒK^ˆ™WÙ˜\Ý‹[ŒMÍŽLÍMË˜Y]\ÎßKØ[žÚŽMKÜYYMKYÎŒNK^ˆ™WÝØ[‹[ŽLLÌÌÌLK˜Y]\ÎŒM_K›ÜÜÎžÚMŒÜYYŽYÎŒ^ˆ™WØ›ÜÜÈ‹[ŒMÌŒLL‹˜Y]\ÎŒŽ_NØÛ\ÜÈ™H^[™ÈÝ”\ÚXÜË\˜ØYK”Üš]^ØÛÛœÝXÝÜŠËKŠ^ÜÝ\\ŠËK‹™WØÚ\Ù\ˆŠK\ËšÚ[™H˜Ú\Ù\ˆ‹\ËšLK\Ë›X^LK\ËœÜYYL\Ë™YÏL\ËžLK\ËÛØ˜›OL\Ë™[]OHLK\ËšØ–L\ËšØ–OL\Ë›Ü˜š]XÚÏLË˜Y™^\Ý[™Ê\ÊKËœ\ÚXÜË˜Y™^\Ý[™Ê\ÊK\ËœÙ]\
MJ_\Ü]ÛŠËK‹Ë‹HLJ^ØÛÛœÝÏU]Õ×NÝ\ËšÚ[™UË\Ë™[]O\\Ë™[˜X›P›ÙJLK‹LL
K\ËœÙ]^\™JË^
K\Ëš]\Ë›X^SX]›X^
KX]œ›Ý[™
Ëš
’ÊŠÍNŒJJJK\ËœÜYYTËœÜYY
’‹\Ë™YÏTË™YË\ËžTËž
ŠÍŽŒJK\ËÛØ˜›OSX]œ˜[™ÛJ
J“X]”JŒ‹\Ë›Ü˜š]XÚÏL\ËšØ–L\ËšØ–OL\ËœÙ][
Ë[
K\ËœÙ][JJK\ËœÙ]ØØ[JÌKŽ›Ý“X]‘›Ø]™]ÙY[ŠŽL‹KŒMJJNØÛÛœÝTËœ˜Y]\ÎÝ\Ë˜›ÙKœÙ]Ú\˜ÛJ\ËÚYÌ‹]\ËšZYÚÌ‹]
_Z]›\Ú

^ØÛÛœÝÏU]Ý\ËšÚ[™K[Ý\ËœÙ][š[
MÍÍÌŒMJK\ËœØÙ[™K[YK™[^YYØ[
Œ

OOžÝ\Ë˜XÝ]™I‰\ËœÙ][
Ê_J__XÛÛœÝ™OVÞÚYˆ™YÈ‹˜[YNˆº(àº)èùfj:-¡zh¤H‹\ØÎˆ¹¢`9§"y¥.ùaîù/)9k¬È
ÌIH‹X^ŽÙZYÚŒL\NŠËÊOOžÕË™[XYÙS][
ÏKŒ__KÚYˆœ˜]H‹˜[YNˆ¹ég¹îãùcãyl!9b¨:`'È‹\ØÎˆ¹l!9aîúh¤yã¡È
ÌN	H‹X^ŽÙZYÚŒL\NŠËÊOOžÕËœ˜]S][
ÏKŒN_KÚYˆœ›Úˆ‹˜[YNˆ¹i&¹î¯ùê"ùo.z`dÈ‹\ØÎˆºh§yi%¹cäyl!H9cäz!"ya¬¹o.H‹X^ÙZYÚË\NŠËÊOOžÕË™^˜T›ÚŠÏL__KÚYˆœY\˜ÙH‹˜[YNˆº`#ù¬è¹o.yi-‹\ØÎˆº!"ya¬¹o.ycëùêoú`#È
ÌH9.*¹æë¹¨!È‹X^ÙZYÚ‹\NŠËÊOOžÕËœY\˜ÙJÏL__KÚYˆœÜYY‹˜[YNˆ¹.by/dð­ùã#º,nz!oú`ê‹\ØÎˆ¹éîùbª:`'ùn©ˆ
ÌM	H‹X^KÙZYÚŽ\NŠËÊOOžÕËœÜYY
LKŒM_KÚYˆš‹˜[YNˆ¹.by/dð­ùi#yd":.«ùnlˆ‹\ØÎˆ¹å'ùdoy."ºfd
Ì{ï#9nm¹êâùclù h¹i#HH‹X^KÙZYÚŽ\NŠËÊOOžÕË›X^
ÏLKËšSX]›Z[ŠË›X^Ëš
ÌJ__KÚYˆ›Ü˜š]‹˜[YNˆº/j:`dùb ð­ù¥«z-ëÈ‹\ØÎˆ¹cë9e)H9§¦¹ã«ùîåz!êº.ªù¥âú/k9æ¡9¥l9£k¹b È‹X^ÙZYÚ‹\NŠËÊOOžÕË›Ü˜š]›Y\ÊÏLKËœÞ[˜ÓÜ˜š]›Y\Ê
__KÚYˆ››Ý˜H‹˜[YNˆº!"ya¬¹¥¬9¦'È‹\ØÎˆ¹dj9§'ù )úaâ¹¥/¹å-yèàya¬¹aîù¬è»ï#9cè9b¨9d#¹¦í9o.ˆ‹X^ÙZYÚ‹\NŠËÊOOžÕË››Ý˜S]™[
ÏLKË››Ý˜QYÊÏLKË››Ý˜T˜Y]\ÊÏL__KÚYˆ›XYÛ™]‹˜[YNˆ¹¥l9£k¹o%yb¦úf,H‹\ØÎˆ¹¢ï¹cåº# ùfí
ÍIH‹X^ÙZYÚË\NŠËÊOOžÕËœXÚÝ\˜[™ÙJLK__KÚYˆœ™\Z\ˆ‹˜[YNˆ¹î¬ùìlù/ë¹i#y­¬ˆ‹\ØÎˆ¹êâùclù h¹i#HŒ	H9å'ùdoH‹X^ŽKÙZYÚ\NŠËÊOOžÕËšSX]›Z[ŠË›X^Ëš
ÕË›X^
‹Š__KÚYˆ˜Üš]‹˜[YNˆº/áú/oyccú+«ˆ‹\ØÎˆ¹¦­9aîùã¡È
Î	{ï#9¦­9aîú`(9¢$‹H9`#y/)9k¬È‹X^KÙZYÚË\NŠËÊOOžÕË˜Üš]Ú[˜ÙJÏKŒ_KÚYˆ˜\˜È‹˜[YNˆºdï¹o#ùå-yo)È‹\ØÎˆ¸à$9å-xà$ydj9§'ù )úaâ¹¥/¹å-yo)ûï#9g*9¥c9.®ºeí:/çºe z-ìú-àÈ‹X^ÙZYÚ‹\NŠËÊOOžÕË˜\˜Ó]™[
ÏL__KÚYˆœÚ\™‹˜[YNˆº& 9b.úhç¹b È‹\ØÎˆ¸à$:& 8à$ydj9§'ù )ùl!9aîº!ê¹bª:/ïz.*¹¥c9.®¹æ¡:hç¹b È‹X^ÙZYÚ‹\NŠËÊOOžÕËœÚ\™]™[
ÏL__KÚYˆÙ[‹˜[YNˆ¹o%yb¦ùo ¹n.‹\ØÎˆ¸à$9o%xà$yå'ù¢$9o%yb¦ù.¥z f¹¢è¹¥c9.®»ï#:f£ùd#¹a¡yâ!ˆ‹X^ÙZYÚ‹\NŠËÊOOžÕËÙ[]™[
ÏL__WKÙOVÞÚYˆ˜[È‹˜[YNˆ¹b¨9fî¹.by/dÈ‹\ØÎˆ¹å'ùdoy."ºfd
ÍŒ;ï#9nm¹êâùclù h¹i#HŒ‹ÛÜÝŒMLKÚYˆœÜYY‹˜[YNˆ¹ég¹îãú-¡zh¤H‹\ØÎˆ¹§+9«(ykîyl`9éîùbª:`'ùn©ˆ
ÌMIH‹ÛÜÝŒMLKÚYˆ›XYÛ™]‹˜[YNˆº&nyd.9ccú+«ˆ‹\ØÎˆ¹¢ï¹cåº# ùfí
ÍŒ	{ï#9c.ùå¥ùc!y£¢yã¡ùïîù`#H‹ÛÜÝŒMLKÚYˆ™YÈ‹˜[YNˆº/áú/oy¨.9oàÈ‹\ØÎˆ¹§+9«(ykîyl`9¢`9§"y/)9k¬È
ÌIH‹ÛÜÝŒLKÚYˆ›Ü˜š]H‹˜[YNˆºh¡:(áz/j:`dùb È‹\ØÎˆ¹o 9l`:!ê¹n)ˆH9î©ú/j:`dùb È‹ÛÜÝŒLKÚYˆ›]™[È‹˜[YNˆ¹àëyd+ùbª‹\ØÎˆ¹o 9l`9êâùclú/ç¹caÈÈ9î©È‹ÛÜÝWNÙ[˜Ý[ÛˆYJÊ^ØÛÛœÝÏVË‹‹˜ÙWKOV×NÙ›ÜŠÖK›[™ÝÉ‰•Ë›[™ÝŒÊVKœ\Ú
‹‹•ËœÜXÙJX]™›ÛÜŠX]œ˜[™ÛJ
J•Ë›[™Ý
KJJNÜ™]\›ˆ_XÛÛœÝ	OSX]›Z[Š‹‹˜ÙK›X\
ÏOšË˜ÛÜÝ
JNØÛ\ÜÈ™^ØÛÛœÝXÝÜŠÊ^Ý\Ë™XÏ[™]ÈÝ“X]•™XÝÜŒŠ
K\Ë›X^\ÝM\ËœYKLK\Ë›ÜšYÚ[–L\Ë›ÜšYÚ[–OL\Ë˜˜\ÙOUË˜Y˜Ú\˜ÛJM‹MÍÍÌŒMKŒJKœÙ]Ý›ÚÙTÝ[J‹MLËŒÊKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
M
KœÙ]š\ÚX›JLJK\ËšÛ›ØUË˜Y˜Ú\˜ÛJMLËŒŽ
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ]š\ÚX›JLJKËš[œ]˜YÚ[\ŠŠKËš[œ]›ÛŠÝ’[œ]‘]™[Ë”ÒS•T—ÑÕÓ‹\Ë›Û‘ÝÛ‹\ÊKËš[œ]›ÛŠÝ’[œ]‘]™[Ë”ÒS•T—ÓSÕ‘K\Ë›Û“[Ý™K\ÊKËš[œ]›ÛŠÝ’[œ]‘]™[Ë”ÒS•T—ÕT\Ë›Û•\\ÊKËš[œ]›ÛŠÝ’[œ]‘]™[Ë”ÒS•T—ÕTÓÕUÒQK\Ë›Û•\\Ê_[Û‘ÝÛŠÊ^ÈUËØ\ÕÝXÚ\ËœYOOKL_
\ËœYUËšY\Ë›ÜšYÚ[–UËž\Ë›ÜšYÚ[–OUËžK\Ë™XËœÙ]

K\Ë˜˜\ÙKœÙ]ÜÚ][ÛŠËžËžJKœÙ]š\ÚX›JL
K\ËšÛ›Ø‹œÙ]ÜÚ][ÛŠËžËžJKœÙ]š\ÚX›JL
J_[Û“[Ý™JÊ^ÚYŠËšYOO]\ËœY
\™]\›ŽØÛÛœÝOUËž]\Ë›ÜšYÚ[–UËžK]\Ë›ÜšYÚ[–KÏSX]š\Ý
KŠKRÏ\Ë›X^\ÝÝ\Ë›X^\ÝÒÎŒNÝ\ËšÛ›Ø‹œÙ]ÜÚ][ÛŠ\Ë›ÜšYÚ[–
ÖJ’‹\Ë›ÜšYÚ[–JÖŠ’ŠKÏÝ\Ë™XËœÙ]
J’‹Ý\Ë›X^\ÝŠ’‹Ý\Ë›X^\Ý
N\Ë™XËœÙ]

_[Û•\
Ê^ÕËšYOO]\ËœY	‰Š\ËœYKLK\Ë™XËœÙ]

K\Ë˜˜\ÙKœÙ]š\ÚX›JLJK\ËšÛ›Ø‹œÙ]š\ÚX›JLJJ_ZYJ
^Ý\ËœYKLK\Ë™XËœÙ]

K\Ë˜˜\ÙKœÙ]š\ÚX›JLJK\ËšÛ›Ø‹œÙ]š\ÚX›JLJ__XÛ\ÜÈÙ^ØÛÛœÝXÝÜŠËOLN
^Ý\ËœÛÛV×NÙ›ÜŠ]LÖNÖŠÊÊ^ØÛÛœÝÏUË˜Y^
ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠJKœÙ]\
Ì
KœÙ][J
KœÙ]XÝ]™JLJNÝ\ËœÛÛœ\Ú
Ê__\ÚÝÊËK‹Ê^ØÛÛœÝ]\ËœÛÛ™š[™
Oˆ\˜XÝ]™JNÒ‰‰Š‹œÙ]XÝ]™JL
KœÙ]ÜÚ][ÛŠÊÛÝ“X]™]ÙY[ŠN
KJÛÝ“X]™]ÙY[ŠM‹ŠJKœÙ]^
ÏØ	ÖŸHX˜	ÖŸX
KœÙ]ÛÛÜŠÏÈˆÙ™™LMŽš^
KœÙ]›ÛÚ^™JÏÌMNŒLJKœÙ][JJKœÙ]\
ÏÌÌNŒÌ
K\ËœØÙ[™KÙY[œË˜Y
Ý\™Ù]Î’‹N’‹žKL‹[NŒ\˜][ÛŽ’ÏÍMLŒX\ÙNˆÝXšXË“Ý]‹ÛÛÛ\]NŠ
OO’‹œÙ]XÝ]™JLJ_JJ_YÙ]ØÙ[™J
^Ü™]\›ˆ\ËœÛÛÌKœØÙ[™__XÛ\ÜÈY^ØÛÛœÝXÝÜŠÊ^Ý\ËœØÙ[™OUË\Ëœ]Y]YOV×K\ËœÚÝÚ[™ÏHLK\Ë›ØšœÏV×_\\Ú
Ê^ÚYŠ\ËœÚÝÚ[™ß\Ë›ØšœË›[™ÝŒ\Ëœ]Y]YK›[™ÝLŠ^Ý\Ëœ]Y]YK›[™ÝÉ‰\Ëœ]Y]YKœ\Ú
ÊNÜ™]\›Ÿ]\Ëœ^JÊ_]žS™^

^ØÛÛœÝÏ]\Ëœ]Y]YKœÚY

NÕÉ‰\Ëœ^JÊ_\^JÊ^Ý\ËœÚÝÚ[™ÏHLØÛÛœÝO]\ËœØÙ[™K˜Ø[Y\˜\Ë›XZ[‹SX]›Z[ŠKÚYL
KÏMMMVKÚYLL‹ÏVKÚY
ÖŠÌŒ]\ËœØÙ[™K˜Yœ™XÝ[™ÛJŠÒËÌ‹‹Ëœ[™[ŽMJKœÙ]ÜšYÚ[ŠKJKœÙ]Ý›ÚÙTÝ[JK›™[Û–Y[ÝËÊKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LL
K]\ËœØÙ[™K˜Y^
LL‹ŠÎK‹ËÈ9¢$9l,z)èúe H‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒL‹ÛÛÜŽˆˆÙ™™LMŸJKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LLJKÏ]\ËœØÙ[™K˜Y^
LL‹ŠÌŒK8à#	ÕË›˜[Y_xà#XÙ›Û˜[Z[N]›ÛÚ^™NˆŒM\‹ÛÛÜŽˆˆÙ™™™™™ˆŸJKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LLJK]\ËœØÙ[™K˜Y^
LL‹ŠÍKË™\ØËÙ›Û˜[Z[N]›ÛÚ^™NˆŒL‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LLJNÝ\Ë›ØšœÏVÝËK
˜XÚˆŠKÜLL‹LL‹LL—K™›Ü‘XXÚ

KÊOOžÝ\ËœØÙ[™KÙY[œË˜Y
Ý\™Ù]Î\Ë›ØšœÖÜ×K™K\˜][ÛŽŒŽX\ÙNˆÝXšXË“Ý]ŸJ_JNØÛÛœÝ^ÝŒNÝ\ËœØÙ[™KÙY[œË˜Y
Ý\™Ù]Î›‹ŒK\˜][ÛŽŒÍÛÛÛ\]NŠ
OOžÙ›ÜŠÛÛœÝÈÙˆ\Ë›ØšœÊ]\ËœØÙ[™KÙY[œË˜Y
Ý\™Ù]ÎœË”Ë\˜][ÛŽŒŒX\ÙNˆÝXšXË’[ˆŸJNØÛÛœÝO^ÝŒNÝ\ËœØÙ[™KÙY[œË˜Y
Ý\™Ù]Î™KŒK\˜][ÛŽŒÌÛÛÛ\]NŠ
OOžÝ\Ë›ØšœË™›Ü‘XXÚ
ÏOœË™\Ý›ÞJ
JK\Ë›ØšœÏV×K\ËœÚÝÚ[™ÏHLK\ËžS™^

__J__J__XÛÛœÝÝLÙOLLÝ\ÙJ
KOUÝÎLŒMLØÛ\ÜÈZH^[™ÈÝ”ØÙ[™^ØÛÛœÝXÝÜŠ
^ÜÝ\\Š‘Ø[YHŠK\Ë˜›Y\ÏV×K\Ë˜›YP[™ÛOL\Ë˜™X][Y\ÏV×K\Ë™[\ÙYL\ËšÚ[ÏL\Ë›]™[LK\ËžL\Ëž™^MË\ËœÜ]Û•[Y\LKŒ‹\Ë˜\œÝ[Y\L\Ë››Ý˜U[Y\L\Ë˜\˜Õ[Y\L\ËœÚ\™[Y\L\ËÙ[[Y\L\ËZÙ[^ßK\Ë˜™X][™^L\Ë™[™YHLK\Ëœ]\ÙYHLK\Ëœ]\ÙSÜ[HLK\Ëœ[™[™Ó]™[ÏL\Ë˜[]Ù[L\Ë›™]Ô™XÛÜ™HLK\Ë˜\˜ÜÏV×K\ËÙ[ÏV×K\Ë›YYÚ[˜ÙOKŒ‹\Ë˜›ÜÜÏ[[\Ë˜›ÜÜÔÜ]Û™YHLK\Ë˜›ÜÜÔ\ÙOH˜Ú\ÙH‹\Ë˜›ÜÜÕ[Y\L\Ë˜›ÜÜÐÞXÛ\ÏL\Ë˜›ÜÜÑ\ÚOL\Ëœ™\[“Ü[HLK\Ë[›ØÚÙYXÚ[™]ÈÙ]\Ëœ^PÛÝ[Ý[L\ËÚ[ÛÝ[Ý[L\Ë˜XÚ^ÝØ[ÎŒ\ÝŒX^ÚZ[ŽŒ]ZÙ[ŽˆLK›ÜÜÒÚ[YˆL_K\Ë˜XÚ•[Y\MK\Ëœ[™[Øš™XÝÏV×K\Ë›Û”™\Ú^™OJ
OO\Ë›^[Ý]

_XÜ™X]J
^ÙJ\ÊK\Ë[YKœ]\ÙYHLK\Ëœ\ÚXÜËÛÜ›œ™\Ý[YJ
NØÛÛœÝÏ]\Ëœ™YÚ\ÝžK™Ù]
œÝYÙHŠ_˜™XXÛÛˆŽÝ\ËœÝYÙOPYJÊK\Ë˜™X][Y\ÏQYK›X\
OŠÝ’‹
Š\ËœÝYÙK™\˜][Û‹ÌÍŒ
K^’‹^JJK\Ë™[\ÙYL\ËšÚ[ÏL\Ë›]™[LK\ËžL\Ëž™^MË\ËœÜ]Û•[Y\]\ËœÝYÙKœÜ]Û‹š[\˜[Ý\\Ë˜\œÝ[Y\L\Ë››Ý˜U[Y\L\Ë˜\˜Õ[Y\L\ËœÚ\™[Y\L\ËÙ[[Y\L\ËZÙ[^ßK\Ë˜™X][™^L\Ë™[™YHLK\Ëœ]\ÙYHLK\Ëœ]\ÙSÜ[HLK\Ëœ[™[™Ó]™[ÏL\Ë˜[]Ù[L\Ë˜›YP[™ÛOL\Ë˜›Y\Ë™›Ü‘XXÚ
O’‹™\Ý›ÞJ
JK\Ë˜›Y\ÏV×K\Ëœ[™[Øš™XÝÏV×K\Ë˜\˜ÜÏV×K\ËÙ[ÏV×K\Ë›™]Ô™XÛÜ™HLK\Ë›YYÚ[˜ÙOKŒ‹\Ë˜›ÜÜÏ[[\Ë˜›ÜÜÔÜ]Û™YHLK\Ë˜›ÜÜÔ\ÙOH˜Ú\ÙH‹\Ë˜›ÜÜÕ[Y\L\Ë˜›ÜÜÐÞXÛ\ÏL\Ëœ™\[“Ü[HLK\Ë˜XÚ^ÝØ[ÎŒ\ÝŒX^ÚZ[ŽŒ]ZÙ[ŽˆLK›ÜÜÒÚ[YˆL_K\Ë˜XÚ•[Y\MK\Ë[›ØÚÙYXÚ[™]ÈÙ]
™J
JK\Ëœ^PÛÝ[Ý[RYJ
K\ËÚ[ÛÝ[Ý[SØš™XÝ˜[Y\Ê]

JKœ™YXÙJ
‹
OO’ŠÜÚ[œË
NØÛÛœÝO]\Ë˜Ø[Y\˜\Ë›XZ[ŽÝ\Ëœ\ÚXÜËÛÜ›œÙ]›Ý[™ÊÝÝ
KKœÙ]›Ý[™ÊÝÝ
K\Ë˜Y[TÜš]JÝÌ‹ÝÌ‹ÝÝ™ÜšYŠKœÙ]\
LL
KœÙ][
\ËœÝYÙK˜XØÙ[
K\Ë˜Yœ™XÝ[™ÛJÝÌ‹ÝÌ‹Ý
ÌLÝ
ÌL
KœÙ]Ý›ÚÙTÝ[J\ËœÝYÙK˜XØÙ[JKœÙ]\
MJK\Ë˜Yœ\XÛ\Ê™ÛÝÈ‹ÞžÛZ[ŽŒX^”ÝKNžÛZ[ŽŒX^”ÝKY™\Ü[ŽÙLËÜYYNžÛZ[Ž‹LMX^‹MKÜYYžÛZ[Ž‹LËX^ŒßKØØ[NžÜÝ\‹ŒŒ‹[™ŒK[NžÜÝ\‹ŒŒ‹[™ŒK›[™[ÙNˆQ‹[–Ý\ËœÝYÙK˜XØÙ[›™[Û”\œWKœ™\]Y[˜ÞN•ÝÍŒŒMJKœÙ]\
N
K\Ëœ^Y\[™]ÈÙJ\ËÝÌ‹ÝÌŠK\Ëœš[™Ï]\Ë˜Yš[XYÙJ\Ëœ^Y\‹ž\Ëœ^Y\‹žKœš[™ÔÙYÈŠKœÙ][
\ËœÝYÙK˜XØÙ[
KœÙ][JJKœÙ]\
NJKKœÝ\›ÛÝÊ\Ëœ^Y\‹LŒMKŒMJK\Ë˜Yœ\XÛ\Ê™ÛÝÈ‹Ù›ÛÝÎ\Ëœ^Y\‹Y™\Ü[ŽŒÎÜYYŒMØØ[NžÜÝ\‹ŒË[™ŒK[NžÜÝ\‹ŒŽ[™ŒK›[™[ÙNˆQ‹[\ËœÝYÙK˜XØÙ[œ™\]Y[˜ÞN•ÝÌLL_JKœÙ]\
LJK\Ë™[™[ZY\Ï]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ØÛ\ÜÕ\N–™KX^Ú^™N_JK\Ë˜[]Ï]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ØÛ\ÜÕ\N›Ý”\ÚXÜË\˜ØYK”Üš]KX^Ú^™NŒŒŒJK\ËœÚ\™Ï]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ØÛ\ÜÕ\N›Ý”\ÚXÜË\˜ØYK”Üš]KX^Ú^™NŒJK\Ë™Ù[\Ï]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ÛX^Ú^™NŒMJK\Ë›YYÏ]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ÛX^Ú^™NŽJK\Ë›Ü˜œÏ]\Ëœ\ÚXÜË˜Y™Ü›Ý\
ØÛ\ÜÕ\N›Ý”\ÚXÜË\˜ØYK”Üš]KX^Ú^™NJK\Ëœ\ÚXÜË˜Y›Ý™\›\
\Ë˜[]Ë\Ë™[™[ZY\Ë
‹
OO\Ë›Û[]]
‹
JK\Ëœ\ÚXÜË˜Y›Ý™\›\
\ËœÚ\™Ë\Ë™[™[ZY\Ë
‹
OO\Ë›Û[]]
‹
JK\Ëœ\ÚXÜË˜Y›Ý™\›\
\Ëœ^Y\‹\Ë™[™[ZY\Ë
‹
OO\Ë™[XYÙT^Y\Š™YÊJK\Ëœ\ÚXÜË˜Y›Ý™\›\
\Ëœ^Y\‹\Ë™Ù[\Ë
‹
OO\Ë˜ÛÛXÝÙ[J
JK\Ëœ\ÚXÜË˜Y›Ý™\›\
\Ëœ^Y\‹\Ë›YYË
‹
OO\Ë˜ÛÛXÝYY

JK\Ëœ\ÚXÜË˜Y›Ý™\›\
\Ëœ^Y\‹\Ë›Ü˜œË
‹
OOžØÛÛœÝÏ\ÔË˜XÝ]™I‰ŠË™\ØX›P›ÙJLL
K\Ë™[XYÙT^Y\ŠMJJ_JK\Ë˜\˜ÑÙž]\Ë˜Y™Ü˜\XÜÊ
KœÙ]\
MÊK\Ë™YÓ[\Ï[™]ÈÙJ\ÊK\ËØ\Ý[™]ÈYJ\ÊK\ËšYÛ™]O]\Ë˜Yš[XYÙJKÚYÌ‹KšZYÚÌ‹šYÛ™]HŠKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
ŠKœÙ][J
K\Ë˜Ý\œÛÜœÏ]\Ëš[œ]šÙ^X›Ø\™˜Ü™X]PÝ\œÛÜ’Ù^\Ê
K\ËØ\Ù]\Ëš[œ]šÙ^X›Ø\™˜YÙ^\Ê•ËKËŠK\Ëš›Þ\ÝXÚÏ[™]È™J\ÊK\Ëš[œ]šÙ^X›Ø\™›ÛŠšÙ^YÝÛ‹SH‹

OOžØÛÛœÝYYJ
NÝ\ËœÚÝÓY\ÜØYÙJÈˆ:gìù¥b9mì¹alúeëHŽˆˆ:gìù¥b9mì¹o 9d+È‹KŠ_JK\Ëš[œ]šÙ^X›Ø\™›ÛŠšÙ^YÝÛ‹QTÐÈ‹

OO\ËÙÙÛT]\ÙJ
JK\Ëš[œ]šÙ^X›Ø\™›ÛŠšÙ^YÝÛ‹T‹

OO\ËÙÙÛT]\ÙJ
JK\ËšY]\Ë˜Y˜ÛÛZ[™\Š
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\

NØÛÛœÝ]\Ë˜Yœ™XÝ[™ÛJL‹LÍÍ‹ËNM
KœÙ]ÜšYÚ[ŠJKœÙ]Ý›ÚÙTÝ[JKŒLÍKJKœÙ]ØÜ›Û˜XÝÜŠ
NÝ\Ëžš[]\Ë˜Yœ™XÝ[™ÛJLËLÍÍ\ËœÝYÙK˜XØÙ[
KœÙ]ÜšYÚ[ŠJKœÙ]ØØ[JJKœÙ]ØÜ›Û˜XÝÜŠ
NØÛÛœÝÏ]\Ë˜Yœ™XÝ[™ÛJL‹‹ŒLNM
KœÙ]ÜšYÚ[ŠJKœÙ]Ý›ÚÙTÝ[JKŒLÍKJKœÙ]ØÜ›Û˜XÝÜŠ
NÝ\Ëšš[]\Ë˜Yœ™XÝ[™ÛJLË‹Œ‹ËšÜ™Y[ŠKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
K\Ëš^]\Ë˜Y^
Œ‹‹ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
K\Ë›]™[^]\Ë˜Y^
L‹Î“‹ŒH‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
K\ËšÚ[^]\Ë˜Y^
Î‹¹aîù§`‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒLÜ‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠKJKœÙ]ØÜ›Û˜XÝÜŠ
K\ËšY˜Y
Ö‹\Ëžš[Ë\Ëšš[\Ëš^\Ë›]™[^\ËšÚ[^JK\Ë[YU^]\Ë˜Y^
ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\

KœÙ]ÚYÝÊˆÌ™™H‹LLL
K\Ë›Y\ÜØYÙO]\Ë˜Y^
ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒM\‹ÛÛÜŽˆˆØÙ™M™™ˆ‹[YÛŽˆ˜Ù[\ˆ‹ÛÜ™Ü˜\žÝÚYŒK[™TÜXÚ[™Î_JKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
JKœÙ][J
K\Ë›]]R[]\Ë˜Y^
“H:gfzgìÈ0­ÈTÐÈ9¦ ¹`g‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠKJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\

K\Ëœ]\ÙP]\Ë˜Y^
¸ %ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒŒœ‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\

K\Ëœ]\ÙP‹œÙ][\˜XÝ]™J™]ÈÝ‘Ù[ÛK”™XÝ[™ÛJLMKLLË
KÝ‘Ù[ÛK”™XÝ[™ÛKÛÛZ[œÊK\Ëœ]\ÙP‹›ÛŠœÚ[\›Ý™\ˆ‹

OO\Ëœ]\ÙP‹œÙ]ÛÛÜŠˆÙ™™™™™ˆŠJK\Ëœ]\ÙP‹›ÛŠœÚ[\›Ý]‹

OO\Ëœ]\ÙP‹œÙ]ÛÛÜŠ^[JJK\Ëœ]\ÙP‹›ÛŠœÚ[\™ÝÛˆ‹

OO\ËÙÙÛT]\ÙJ
JK\Ë˜›ÜÜÐ˜\“˜[YO]\Ë˜Y^
ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽšœ™YJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
ŠKœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\™Ï]\Ë˜Yœ™XÝ[™ÛJÌNM
KœÙ]ÜšYÚ[ŠJKœÙ]Ý›ÚÙTÝ[JKMMÎLÌMKJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
ŠKœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\‘š[]\Ë˜Yœ™XÝ[™ÛJÌK›™[Û”™Y
KœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
ÊKœÙ]š\ÚX›JLJK\ËœØØ[]\Ë˜Y[TÜš]JKÚYKšZYÚœØØ[ˆŠKœÙ]ÜšYÚ[Š
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
LŒ
KœÙ][J
K\ËœØØ[K›ÛŠœ™\Ú^™H‹\Ë›Û”™\Ú^™JK\Ë™]™[Ë›ÛŠÝ”ØÙ[™\Ë‘]™[Ë”ÒUÕÓ‹

OO\ËœØØ[K›Ù™Šœ™\Ú^™H‹\Ë›Û”™\Ú^™JJK\Ë›^[Ý]

K\ËœÝYÙKš[›Ë™›Ü‘XXÚ

‹
OOžÝ\Ë[YK™[^YYØ[

Ü
ŒŒ

OO\ËœÚÝÓY\ÜØYÙJ‹‹
J_JK\Ë›X^X™SÜ[”™\[”[™[

K™J

OO\Ë™[™YËŒN›Ý“X]Û[\
\Ë™[\ÙYÝ\ËœÝYÙK™\˜][Û‹JJ_]\]JËJ^ÚYŠ\Ëœ]\ÙY\Ë™[™Y
\™]\›ŽØÛÛœÝSX]›Z[ŠKL
KÌYLÎÝ\Ë™[\ÙY
ÏVŽØÛÛœÝÏ]\Ëœ^Y\ŽÒËš[[SX]›X^
Ëš[[‹VŠKËœÙ][JËš[[ŒËMNŒJK\Ëœš[™ËœÙ]ÜÚ][ÛŠËžËžJK\Ëœš[™Ëœ›Ý][ÛŠÏVŠ‹ŽNØÛÛœÝ[™]ÈÝ“X]•™XÝÜŒŠ
NÊ\Ë˜Ý\œÛÜœË›Yš\ÑÝÛŸ\ËØ\ÙKš\ÑÝÛŠI‰Š‹žOLJK
\Ë˜Ý\œÛÜœËœšYÚš\ÑÝÛŸ\ËØ\Ù‘š\ÑÝÛŠI‰Š‹ž
ÏLJK
\Ë˜Ý\œÛÜœË\š\ÑÝÛŸ\ËØ\Ù•Ëš\ÑÝÛŠI‰Š‹žKOLJK
\Ë˜Ý\œÛÜœË™ÝÛ‹š\ÑÝÛŸ\ËØ\Ù”Ëš\ÑÝÛŠI‰Š‹žJÏLJK\Ëš›Þ\ÝXÚË™XË›[™ÝÜJ
O‹ŒI‰’‹˜ÛÜJ\Ëš›Þ\ÝXÚË™XÊK‹›[™ÝÜJ
OŒYKMÊ‹››Ü›X[^™J
KœØØ[JËœÜYY
KËœÙ]™[ØÚ]J‹ž‹žJKËœÙ]›Ý][ÛŠ‹˜[™ÛJ
JÓX]”KÌŠK\Ë˜XÚ‹™\Ý
ÏRËœÜYY
–ŠN’ËœÙ]™[ØÚ]J
NØÛÛœÝ]\Ë›™X\™\Ý[™[^JËžËžKMŒ
NÚYŠË™š\™PÛÛÛÝÛ‹OV‹	‰’Ë™š\™PÛÛÛÝÛL
^ÒË™š\™PÛÛÛÝÛRË™š\™R[\˜[ÒËœ˜]S][ØÛÛœÝ[Ý“X][™ÛK™]ÙY[ŠËžËžKžžJKÏLJÒË™^˜T›ÚŽÙ›ÜŠ]LÚÎÚ
ÊÊ]\Ë™š\™P[]
ËžËžK
ÊJËLJKÌŠJ‹ŒM
NÕ
™š\™HŠ_]\Ë\]P›Y\Ê
K\Ë\]PÚZ[\˜ÊŠK\Ë\]TÚ\™ÊŠK\Ë\]TÚ\™[Ý[ÛŠŠK\Ë\]UÙ[ÊŠK\Ë™˜]Ð\˜ÜÊŠKË››Ý˜S]™[Œ	‰Š\Ë››Ý˜U[Y\‹OV‹\Ë››Ý˜U[Y\L	‰Š\Ë››Ý˜U[Y\RË››Ý˜R[\˜[\Ë™š\™S›Ý˜J
JJK\Ë\]Q[™[ZY\ÊŠK\Ë\]TÜ]Û™\ŠŠK\Ë\]QÙ[\Ê
K\Ë\]P›ÜÜÊŠK\Ëžš[œÙ]ØØ[JÝ“X]Û[\
\ËžÝ\Ëž™^JKJNØÛÛœÝÏ[Ý“X]Û[\
ËšÒË›X^JNÝ\Ëšš[œÙ]ØØ[JËJK\Ëšš[™š[ÛÛÜTÏŒÏÜ›™[Û”™YœšÜ™Y[‹\Ëš^œÙ]^
	ÓX]˜ÙZ[
X]›X^
Ëš
J_KÉÒË›X^X
K\Ë[YU^œÙ]^
\Ë™›]
\ËœÝYÙK™\˜][Û‹]\Ë™[\ÙY
JK\ËšÚ[^œÙ]^
9aîù§`	Ý\ËšÚ[ßX
K\Ë›]™[^œÙ]^
‹‰Ý\Ë›]™[X
NØÛÛœÝTÏŒ	‰”ÏŒÎÙ›ÜŠ\ËšYÛ™]KœÙ][JËMJË
“X]œÚ[Š\Ë™[\ÙY
ÊN“X]›X^
\ËšYÛ™]K˜[KVŠŒŠJK]\Ë˜›ÜÜÔÜ]Û™Y	‰\Ë™[\ÙY]\ËœÝYÙK™\˜][Û‹MÍI‰\ËœÜ]Û›ÜÜÊ
NÝ\Ë˜™X][™^\Ë˜™X][Y\Ë›[™Ý	‰\Ë™[\ÙY]\Ë˜™X][Y\ÖÝ\Ë˜™X][™^KÊ]\ËœÚÝÓY\ÜØYÙJ\Ë˜™X][Y\ÖÝ\Ë˜™X][™^K^
K\Ë˜™X][™^
ÊÎÝ\Ë˜XÚ•[Y\‹OV‹\Ë˜XÚ•[Y\L	‰Š\Ë˜XÚ•[Y\MK\Ë˜ÚXÚÐXÚŠLJJK\Ë™[\ÙY]\ËœÝYÙK™\˜][Û‰‰\Ë™[™Ø[YJL
_[™X\™\Ý[™[^JËKŠ^Û]Ï[[VŽÙ›ÜŠÛÛœÝÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝÏ\ÚYŠTË˜XÝ]™JXÛÛ[YNØÛÛœÝ[Ý“X]‘\Ý[˜ÙK™]ÙY[ŠËKËžËžJNÝ‰‰Š]ÏTÊ_\™]\›ˆß[™X\™\Ý[™[^Q^Ù\
ËK‹Ê^Û][[VŽÙ›ÜŠÛÛœÝÈÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝTÎÚYŠ]˜XÝ]™_Ëš[˜ÛY\Ê
JXÛÛ[YNØÛÛœÝ[Ý“X]‘\Ý[˜ÙK™]ÙY[ŠËKžžJNÙ	‰ŠY]
_\™]\›ˆŸYš\™P[]
ËKŠ^ØÛÛœÝÏ]\Ë˜[]Ë™Ù]
ËK˜[]ŠNÚYŠRÊ\™]\›ŽÝ\Ë˜[]Ù[ŠÊÎØÛÛœÝ]\Ë˜[]Ù[ŽÒËœÙ]^\™J˜[]ŠKË™[˜X›P›ÙJLËKLL
KËœÙ][
›™[ÛÞX[ŠKœÙ]\
LŠKœÙ]ØØ[JJKËœÙ]]JœY\˜ÙH‹\Ëœ^Y\‹œY\˜ÙJKËœÙ]]J™YÈ‹ÙJ\Ëœ^Y\‹™[XYÙS][
KËœÙ]]Jš]È‹™]ÈÙ]
KËœÙ]]J™Ù[ˆ‹ŠKËœÙ]™[ØÚ]JX]˜ÛÜÊŠJ\Ëœ^Y\‹œ›Ú”ÜYYX]œÚ[ŠŠJ\Ëœ^Y\‹œ›Ú”ÜYY
K\Ë[YK™[^YYØ[
LL

OOžÒË˜XÝ]™I‰’Ë™Ù]]J™Ù[ˆŠOOOR‰‰’Ë™\ØX›P›ÙJLL
_J_[Û[]]
ËJ^ÚYŠUË˜XÝ]™_VK˜XÝ]™_UË˜›ÙJ\™]\›ŽØÛÛœÝUË™Ù]]Jš]ÈŠNÚYŠ‹š\ÊJJ\™]\›ŽÖ‹˜Y
JNØÛÛœÝÏUË˜›ÙK™[ØÚ]KSX]š\Ý
ËžËžJ_NÝ\Ëš\[™[^JKË™Ù]]J™YÈŠKËžÒŠŒLÌËžKÒŠŒLÌ
NØÛÛœÝUË™Ù]]JœY\˜ÙHŠOÏÌÜLÕË™\ØX›P›ÙJLL
N•ËœÙ]]JœY\˜ÙH‹LJ_Z\[™[^JËKLÏL
^ÚYŠUË˜XÝ]™J\™]\›ŽÛ]VKHLNÝ\Ëœ^Y\‹˜Üš]Ú[˜ÙOŒ	‰“X]œ˜[™ÛJ
O\Ëœ^Y\‹˜Üš]Ú[˜ÙI‰ŠŠL‹KHL
KËšORŽØÛÛœÝÏUËšÚ[™OOHØ[ËŒÎ•ËšÚ[™OOH˜›ÜÜÈËŒLŽŒNÕËšØ–
ÏVŠ”ËËšØ–JÏRÊ”Ë\Ë™YÓ[\ËœÚÝÊËžËžKLL‹X]›X^
KX]œ›Ý[™
ŠJK
KËš]›\Ú

K
š]ŠKËšL	‰\ËšÚ[[™[^JÊ_ZÚ[[™[^JÊ^Ý\ËšÚ[ÊÊËËšÚ[™OOHØ[‰‰\Ë˜XÚ‹Ø[ÊÊËËšÚ[™OOH˜›ÜÜÈÝ\Ë›Û›ÜÜÒÚ[Y
ÊNŠ\ËœÜ]Û‘Ù[JËžËžKËž
K
X]œ˜[™ÛJ
O\Ë›YYÚ[˜Ù_Ë™[]I‰“X]œ˜[™ÛJ
OŒJI‰\ËœÜ]Û“YY
ËžËžJK\Ë˜\œÝ
ËžËžK]ÕËšÚ[™K[Ë™[]OÌMŽ
K
šÚ[ŠKË™\ØX›P›ÙJLL
JK\Ë˜ÚXÚÐXÚŠLJ_[Û›ÜÜÒÚ[Y
Ê^Ý\Ë˜›ÜÜÏ[[\Ë˜›ÜÜÐ˜\“˜[YKœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\™ËœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\‘š[œÙ]š\ÚX›JLJNÙ›ÜŠ]OLÖOÖJÊÊ^ØÛÛœÝVKÎ
“X]”JŒŽÝ\ËœÜ]Û‘Ù[JËž
ÓX]˜ÛÜÊŠJËžJÓX]œÚ[ŠŠJJ_]\ËœÜ]Û“YY
ËžLŒËžJK\ËœÜ]Û“YY
Ëž
ÌŒËžJK\Ë˜\œÝ
ËžËžK›™[Û”™YÌ
K\Ë˜Ø[Y\˜\Ë›XZ[‹œÚZÙJÌŒ
K\Ë˜Ø[Y\˜\Ë›XZ[‹™›\Ú
ÌMKL
K\ËœÚÝÓY\ÜØYÙJˆ9ç"ùk¢: !yccú+«¹m*y® øà ¹d.9¥-¹k ùæ¡9«¢ù/fy¥l9£k¸à ˆ‹ÊK
šÚ[ŠKË™\ØX›P›ÙJLL
K\Ë˜XÚ‹˜›ÜÜÒÚ[YHLYš\™S›Ý˜J
^ØÛÛœÝÏ]\Ëœ^Y\‹O]\Ë˜Yš[XYÙJËžËžKœš[™ÈŠKœÙ][
›™[Û“XYÙ[JKœÙ]\
MŠKœÙ]ØØ[JŒMJKœÙ][JŽJNÝ\ËÙY[œË˜Y
Ý\™Ù]Î–KØØ[N•Ë››Ý˜T˜Y]\ËÌLŒ[NŒ\˜][ÛŽŒÎX\ÙNˆÝXšXË“Ý]‹ÛÛÛ\]NŠ
OO–K™\Ý›ÞJ
_JNÙ›ÜŠÛÛœÝˆÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝÏVŽÚYŠË˜XÝ]™I‰›Ý“X]‘\Ý[˜ÙK™]ÙY[ŠËžËžKËžËžJOË››Ý˜T˜Y]\Ê^ØÛÛœÝSX]˜][ŒŠËžKUËžKËžUËž
NÝ\Ëš\[™[^JËË››Ý˜QYÊ•Ë™[XYÙS][X]˜ÛÜÊŠJŒMLX]œÚ[ŠŠJŒML
__U
››Ý˜HŠK\Ë˜Ø[Y\˜\Ë›XZ[‹œÚZÙJLŒŒ
_\Þ[˜ÓÜ˜š]›Y\Ê
^ØÛÛœÝÏ]\Ëœ^Y\‹›Ü˜š]›Y\ÎÙ›ÜŠÝ\Ë˜›Y\Ë›[™Ý•ÎÊ]\Ë˜›Y\ËœÜ

OË™\Ý›ÞJ
NÙ›ÜŠÝ\Ë˜›Y\Ë›[™ÝÎÊ]\Ë˜›Y\Ëœ\Ú
\Ë˜Yš[XYÙJ\Ëœ^Y\‹ž\Ëœ^Y\‹žK˜›YHŠKœÙ][
›™[ÛÞX[ŠKœÙ]\
N
J_]\]P›Y\Ê
^ØÛÛœÝÏ]\Ë˜›Y\Ë›[™ÝÚYŠÏOOL
\™]\›ŽØÛÛœÝO]\Ëœ^Y\ŽÝ\Ë˜›YP[™ÛJÏSX]›Z[Š\Ë™Ø[YK›ÛÜ™[KL
KÌYLÊ–K›Ü˜š]ÜYY\Ë˜›Y\Ë™›Ü‘XXÚ

‹ÊOOžØÛÛœÝ]\Ë˜›YP[™ÛJÒËÕÊ“X]”JŒŽÖ‹œÙ]ÜÚ][ÛŠKž
ÓX]˜ÛÜÊŠJ–K›Ü˜š]˜Y]\ËKžJÓX]œÚ[ŠŠJ–K›Ü˜š]˜Y]\ÊK‹œÙ]›Ý][ÛŠŠÓX]”KÌŠ_JNÙ›ÜŠÛÛœÝˆÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝÏVŽÚYŠRË˜XÝ]™_\Ë™[\ÙYË›Ü˜š]XÚÊXÛÛ[YNØÛÛœÝ[Ý“X]‘\Ý[˜ÙK™]ÙY[ŠËžËžKKžKžJNÚYŠX]˜XœÊ‹VK›Ü˜š]˜Y]\ÊO
^ÒË›Ü˜š]XÚÏ]\Ë™[\ÙY
ËØÛÛœÝSX]˜][ŒŠËžKVKžKËžVKž
NÝ\Ëš\[™[^JËK›Ü˜š]YÊ–K™[XYÙS][X]˜ÛÜÊ
JŒLLX]œÚ[Š
JŒLL
___]\]PÚZ[\˜ÊÊ^ØÛÛœÝO]\Ëœ^Y\ŽÚYŠK˜\˜Ó]™[L
\Ë˜\˜Õ[Y\‹OUË\Ë˜\˜Õ[Y\Œ
J\™]\›ŽÝ\Ë˜\˜Õ[Y\SX]›X^
ŽK‹ŒËVK˜\˜Ó]™[
‹ŒŽ
NØÛÛœÝ]\Ë›™X\™\Ý[™[^JKžKžK
NÚYŠVŠ\™]\›ŽØÛÛœÝÏLŠÖK˜\˜Ó]™[VÖ—NÛ]VŽÙ›ÜŠÒ‹›[™ÝÎÊ^ØÛÛœÝ]\Ë›™X\™\Ý[™[^Q^Ù\
žžKNŠNÚYŠY
Xœ™XZÎÒ‹œ\Ú

KY]\Ë˜\˜ÜËœ\Ú
ÜÎ–Û™]ÈÝ“X]•™XÝÜŒŠKžKžJK‹‹’‹›X\
O›™]ÈÝ“X]•™XÝÜŒŠžžJJWK‹ŒŒŸJK‹›[™Ý\Ë˜XÚ‹›X^ÚZ[‰‰Š\Ë˜XÚ‹›X^ÚZ[R‹›[™Ý
NØÛÛœÝÏLM
–K˜\˜Ó]™[
–K™[XYÙS][Û][™]ÈÝ“X]•™XÝÜŒŠKžKžJNÙ›ÜŠÛÛœÝÙˆŠ^ØÛÛœÝÏSX]˜][ŒŠžK]žKž]ž
NÝ\Ëš\[™[^JËX]˜ÛÜÊÊJŽLX]œÚ[ŠÊJŽL
K\Ë˜\œÝ
žžKMÍŽLÍMË
K[™]ÈÝ“X]•™XÝÜŒŠžžJ_U
ž˜\ŠK\Ë˜ÚXÚÐXÚŠLJ_Y˜]Ð\˜ÜÊÊ^ÚYŠ\Ë˜\˜ÜË›[™ÝOOL
^Ý\Ë˜\˜ÑÙž˜ÛÛ[X[™Y™™\‹›[™ÝŒ	‰\Ë˜\˜ÑÙž˜ÛX\Š
NÜ™]\›ŸXÛÛœÝO]\Ë˜\˜ÑÙžÖK˜ÛX\Š
NÙ›ÜŠÛÛœÝˆÙˆ\Ë˜\˜ÜÊ^Ö‹OUÎØÛÛœÝÏSX]›X^
‹ËŒŒŠNÖK›[™TÝ[J‹LÎNÌKÊ‹ŒŒŠK\ËœÝ›ÚÙRš]\™Y
K‹œËJKK›[™TÝ[J‹MLŽŒËÊK\ËœÝ›ÚÙRš]\™Y
K‹œËJ_]\Ë˜\˜ÜÏ]\Ë˜\˜ÜË™š[\ŠO–‹Œ
_\Ý›ÚÙRš]\™Y
ËKŠ^Ù›ÜŠ]ÏLÒÏK›[™ÝLNÒÊÊÊ^ØÛÛœÝVVÒ×KVVÒÊÌWNÕË˜™YÚ[”]

KË›[Ý™UÊ‹ž‹žJNÙ›ÜŠ]ÏLNÔÏLÎÔÊÊÊ^ØÛÛœÝTËÍTÏÏÛÝ“X]™]ÙY[ŠV‹ŠNŒÏTÏÏÛÝ“X]™]ÙY[ŠV‹ŠNŒÕË›[™UÊ‹ž
ÊžR‹ž
J
Ù‹žJÊžKR‹žJJ
ØÊ_UË›[™UÊžžJKËœÝ›ÚÙT]

__]\]TÚ\™ÊÊ^ØÛÛœÝO]\Ëœ^Y\ŽÚYŠKœÚ\™]™[L
\ËœÚ\™[Y\‹OUË\ËœÚ\™[Y\Œ
_]\Ë›™X\™\Ý[™[^JKžKžKŒŒ
J\™]\›ŽÝ\ËœÚ\™[Y\SX]›X^
ËKËVKœÚ\™]™[
‹ŒŠNØÛÛœÝLJÓX]™›ÛÜŠKœÚ\™]™[ÌŠNÙ›ÜŠ]ÏLÒÏŽÒÊÊÊ]\Ë™š\™TÚ\™

NÕ
œÚ\™Š_Yš\™TÚ\™

^ØÛÛœÝÏ]\Ëœ^Y\‹O]\ËœÚ\™Ë™Ù]
ËžËžKœÚ\™ŠNÚYŠVJ\™]\›ŽÝ\Ë˜[]Ù[ŠÊÎØÛÛœÝ]\Ë˜[]Ù[ŽÖKœÙ]^\™JœÚ\™ŠKK™[˜X›P›ÙJLËžËžKLL
KKœÙ][
›™[Û“XYÙ[JKœÙ]\
LÊNØÛÛœÝÏ]\Ë›™X\™\Ý[™[^JËžËžKŒŒ
KRÏÛÝ“X][™ÛK™]ÙY[ŠËžËžKËžËžJN“X]œ˜[™ÛJ
J“X]”JŒŽÖKœÙ]]J™Ù[ˆ‹ŠKKœÙ]]J\™Ù]‹ÊKKœÙ]]J™YÈ‹
LJÍJ•ËœÚ\™]™[
J•Ë™[XYÙS][
KKœÙ]]JœY\˜ÙH‹
KKœÙ]]Jš]È‹™]ÈÙ]
KKœÙ]›Ý][ÛŠŠKKœÙ]™[ØÚ]JX]˜ÛÜÊŠJŒÍX]œÚ[ŠŠJŒÍ
K\Ë[YK™[^YYØ[
Œ

OOžÖK˜XÝ]™I‰–K™Ù]]J™Ù[ˆŠOOOV‰‰–K™\ØX›P›ÙJLL
_J_]\]TÚ\™[Ý[ÛŠÊ^Ù›ÜŠÛÛœÝHÙˆ\ËœÚ\™Ë™Ù]Ú[™[Š
J^ØÛÛœÝVNÚYŠV‹˜XÝ]™_V‹˜›ÙJXÛÛ[YNÛ]ÏV‹™Ù]]J\™Ù]ŠNÚYŠ
RßRË˜XÝ]™JI‰ŠÏ]\Ë›™X\™\Ý[™[^J‹ž‹žKLŒ
K‹œÙ]]J\™Ù]‹ÊJKÊ^ØÛÛœÝ[Ý“X][™ÛK™]ÙY[Š‹ž‹žKËžËžJKSX]˜][ŒŠ‹˜›ÙK™[ØÚ]KžK‹˜›ÙK™[ØÚ]Kž
KÏ[Ý“X][™ÛK”›Ý]UÊ‹KJ•ÊNÖ‹œÙ]™[ØÚ]JX]˜ÛÜÊÊJŒÍX]œÚ[ŠÊJŒÍ
K‹œÙ]›Ý][ÛŠÊ___]\]UÙ[ÊÊ^ØÛÛœÝO]\Ëœ^Y\ŽÙ›ÜŠ]Ï]\ËÙ[Ë›[™ÝLNØÏLØËKJ^ØÛÛœÝ]\ËÙ[ÖØ×NÚYŠ\Ë™[\ÙY[[
XÛÛ[YNØÛÛœÝ]\Ë˜Yš[XYÙJžžKœš[™ÈŠKœÙ][
›™[Û”\œJKœÙ]\
MŠKœÙ]ØØ[Jœ‹ÌLŒ
‹Ž
KœÙ][JŽJNÝ\ËÙY[œË˜Y
Ý\™Ù]Îœ‹ØØ[Nšœ‹ÌLŒ
ŒKŒK[NŒ\˜][ÛŽŒŒÛÛÛ\]NŠ
OOœ‹™\Ý›ÞJ
_JNÙ›ÜŠÛÛœÝˆÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝO[ŽÚYŠK˜XÝ]™I‰›Ý“X]‘\Ý[˜ÙK™]ÙY[ŠKžKžKžžJOœŠÌÌ
^ØÛÛœÝÏSX]˜][ŒŠKžKZžKKžZž
NÝ\Ëš\[™[^JK
Ì
ÌŒŠš›]™[
J–K™[XYÙS][X]˜ÛÜÊÊJŒMÌX]œÚ[ŠÊJŒMÌ
__]\Ë˜Ø[Y\˜\Ë›XZ[‹œÚZÙJLLŒ
K™Ùž™\Ý›ÞJ
K\ËÙ[ËœÜXÙJËJ_ZYŠKÙ[]™[L
\ËÙ[[Y\‹OUË\ËÙ[[Y\Œ
J\™]\›ŽÝ\ËÙ[[Y\SX]›X^
ËKËKVKÙ[]™[
‹ÊNØÛÛœÝV×NÙ›ÜŠÛÛœÝÈÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝXÎÚ˜XÝ]™I‰›Ý“X]‘\Ý[˜ÙK™]ÙY[ŠžžKKžKžJOLŒ	‰–‹œ\Ú

_ZYŠ‹›[™ÝÊ\™]\›ŽÛ]ÏLLÙ›ÜŠÛÛœÝÈÙˆŠRÊÏXËžŠÏXËžNØÛÛœÝRËÖ‹›[™ÝÏR‹Ö‹›[™ÝLML]\Ë˜Yš[XYÙJËœš[™ÈŠKœÙ][
›™[Û”\œJKœÙ]\
M
KœÙ]ØØ[JÌLŒ
KœÙ][J
NÝ\ËÙY[œË˜Y
Ý\™Ù]Î™ØØ[NžÙœ›ÛNÌLŒ
‹ŽKÎÌLŒ
ŒKŒ_K\˜][ÛŽL[Þ[ÎˆL™\X]‹L_JK\ËÙ[Ëœ\Ú
ÞœN”ËŽ[[\Ë™[\ÙY
ÌKŽ]™[–KÙ[]™[Ùž™JK
Ù[Š_]\]Q[™[ZY\ÊÊ^ØÛÛœÝO]\Ëœ^Y\‹SX]™^
N
•ÊNÙ›ÜŠÛÛœÝÈÙˆ\Ë™[™[ZY\Ë™Ù]Ú[™[Š
J^ØÛÛœÝRÎÚYŠR‹˜XÝ]™_‹šÚ[™OOH˜›ÜÜÈŠXÛÛ[YNØÛÛœÝ[Ý“X][™ÛK™]ÙY[Š‹ž‹žKKžKžJKÏ\
ÓX]œÚ[Š\Ë™[\ÙY
Œ‹ŒŠÒ‹ÛØ˜›JJ‹ŒÎÛ]SX]˜ÛÜÊÊJ’‹œÜYY
Ò‹šØ–SX]œÚ[ŠÊJ’‹œÜYY
Ò‹šØ–NÙ›ÜŠÛÛœÝÈÙˆ\ËÙ[Ê^ØÛÛœÝ[Ý“X]‘\Ý[˜ÙK™]ÙY[Š‹ž‹žKËžËžJNÚYŠËœ‰‰š
^ØÛÛœÝLMŒ
ŠKZØËœŠJÍŒÝ
ÏJËžR‹ž
KÚ
œ‹
ÏJËžKR‹žJKÚ
œŸ_ZYŠ‹œÙ]™[ØÚ]J
K‹šØ–
V‹‹šØ–JV‹‹œÙ]›Ý][ÛŠ
ÓX]”KÌŠK‹™[]I‰’‹œÙ][JÊËŒÊ“X]œÚ[Š\Ë™[\ÙY
ŠÒ‹ÛØ˜›JJKÝ“X]‘\Ý[˜ÙK™]ÙY[Š‹ž‹žKKžKžJOŒML
^ØÛÛœÝÏ]\ËœÜ]Û”ÜÊ
NÒ‹œÙ]ÜÚ][ÛŠËžËžJ___]\]TÜ]Û™\ŠÊ^ÚYŠ\ËœÜ]Û•[Y\‹OUË\ËœÜ]Û•[Y\L
^ØÛÛœÝO]\ËœÝYÙKœÜ]ÛŽÝ\ËœÜ]Û•[Y\[Ý“X]Û[\
Kš[\˜[Ý\]\Ë™[\ÙYÖKœ˜[\[YJŠKš[\˜[Ý\VKš[\˜[Z[ŠKKš[\˜[Z[‹Kš[\˜[Ý\
NØÛÛœÝLJÓX]™›ÛÜŠ\Ë™[\ÙYÌML
NÙ›ÜŠ]ÏLÒÏŽÒÊÊÊ]\ËœÜ]Û‘[™[^J
_]\Ë˜\œÝ[Y\ŠÏUË\Ë˜\œÝ[Y\]\ËœÝYÙKœÜ]Û‹˜\œÝ]™\žI‰Š\Ë˜\œÝ[Y\L\Ë˜\œÝØ]™J
J_\XÚÒÚ[™

^ØÛÛœÝÏSX]œ˜[™ÛJ
NÜ™]\›ˆ\Ë™[\ÙY\ËœÝYÙKØ[˜Y\‰‰•ÏŒK]\ËœÝYÙKØ[ÏÈØ[Ž\Ë™[\ÙY\ËœÝYÙK™˜\Ý˜Y\‰‰•Ï\ËœÝYÙK™˜\ÝÏÈ™˜\ÝŽˆ˜Ú\Ù\ˆŸ\Ü]Û”ÜÊ
^ØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[‹O]\Ëœ^Y\‹SX]›X^
ËÚYËšZYÚ
J‹ŒŠÍÌÛ]Ï^Þ–KžN–Kž_NÙ›ÜŠ]LÒÒŠÊÊ^ØÛÛœÝSX]œ˜[™ÛJ
J“X]”JŒ‹Ï[Ý“X]Û[\
Kž
ÓX]˜ÛÜÊ
J–‹ÌÝLÌ
K[Ý“X]Û[\
KžJÓX]œÚ[Š
J–‹ÌÝLÌ
NÚYŠÏ^Þ”ËNKJX]˜XœÊËUË›ZYÚ[ž
OËÚYÌŠÍ	‰“X]˜XœÊUË›ZYÚ[žJOËšZYÚÌŠÍ
J\™]\›ˆß\™]\›ˆßYY™šXÝ[R

^Ü™]\›ˆJÝ\Ë™[\ÙY
\ËœÝYÙKš\”ÙXßYY™šXÝ[TÜYY

^Ü™]\›ˆX]›Z[Š\ËœÝYÙKœÜYYX^JÝ\Ë™[\ÙYÍŒ
‹ŒMJ_\Ü]Û‘[™[^J
^ØÛÛœÝÏ]\Ë™[™[ZY\Ë™Ù]

NÚYŠUÊ\™]\›ŽØÛÛœÝO]\ËœÜ]Û”ÜÊ
K]\Ë™[\ÙYŒLŒ	‰“X]œ˜[™ÛJ
OŒÕËœÜ]ÛŠ\ËœXÚÒÚ[™

KKžKžK\Ë™Y™šXÝ[R

K\Ë™Y™šXÝ[TÜYY

KŠ_X\œÝØ]™J
^ØÛÛœÝÏ]\Ëœ^Y\‹OLNSX]›X^
\Ë˜Ø[Y\˜\Ë›XZ[‹ÚY\Ë˜Ø[Y\˜\Ë›XZ[‹šZYÚ
J‹ŒŠÍÌÙ›ÜŠ]ÏLÒÏNÒÊÊÊ^ØÛÛœÝ]\Ë™[™[ZY\Ë™Ù]

NÚYŠRŠXœ™XZÎØÛÛœÝRËÖJ“X]”JŒ‹Ï]\Ë™[\ÙY\ËœÝYÙK™˜\Ý˜Y\ŠÍŒ	‰’ÉLÏOOLÈ™˜\ÝŽˆ˜Ú\Ù\ˆ‹]\Ë™[\ÙYŽL	‰ŠÏOOLÏOONJNÒ‹œÜ]ÛŠËÝ“X]Û[\
Ëž
ÓX]˜ÛÜÊ
J–‹ÌÝLÌ
KÝ“X]Û[\
ËžJÓX]œÚ[Š
J–‹ÌÝLÌ
K\Ë™Y™šXÝ[R

K\Ë™Y™šXÝ[TÜYY

K
_]\ËœÚÝÓY\ÜØYÙJˆ:+i¹db»ï&¹¨à9­bùb,PÑH9c!yfí9ïdxà ˆ‹‹J_\Ü]Û‘Ù[JËKŠ^ØÛÛœÝÏ]\Ë™Ù[\Ë™Ù]
ËK™Ù[HŠNÚYŠÊ^ÒË™[˜X›P›ÙJLËKLL
KËœÙ][
\ËœÝYÙK˜XØÙ[
KœÙ]\
JKœÙ]ØØ[JJKËœÙ]]J˜[‹ŠKËœÙ]™[ØÚ]J
NÜ™]\›Ÿ[][[LKÌÙ›ÜŠÛÛœÝÈÙˆ\Ë™Ù[\Ë™Ù]Ú[™[Š
J^ØÛÛœÝTÎÚYŠ]˜XÝ]™JXÛÛ[YNØÛÛœÝ[Ý“X]‘\Ý[˜ÙK™]ÙY[ŠžžKËJNÙ	‰ŠY]
_R‰‰’‹œÙ]]J˜[‹‹™Ù]]J˜[ŠJÖŠ_\Ü]Û“YY
ËJ^ØÛÛœÝ]\Ë›YYË™Ù]
ËK›YYŠNÖ‰‰Š‹™[˜X›P›ÙJLËKLL
K‹œÙ][
šÜ™Y[ŠKœÙ]\
JK‹œÙ]™[ØÚ]J
J_]\]QÙ[\Ê
^ØÛÛœÝÏ]\Ëœ^Y\ŽÙ›ÜŠÛÛœÝHÙˆ\Ë™Ù[\Ë™Ù]Ú[™[Š
J^ØÛÛœÝVNÚYŠV‹˜XÝ]™JXÛÛ[YNÚYŠÝ“X]‘\Ý[˜ÙK™]ÙY[Š‹ž‹žKËžËžJOËœXÚÝ\˜[™ÙJ^ØÛÛœÝSX]˜][ŒŠËžKV‹žKËžV‹ž
NÖ‹œÙ]™[ØÚ]JX]˜ÛÜÊŠJŒÍX]œÚ[ŠŠJŒÍ
_Y[ÙH‹˜›ÙI‰–‹œÙ]™[ØÚ]J‹˜›ÙK™[ØÚ]Kž
‹ŽK‹˜›ÙK™[ØÚ]KžJ‹ŽJ__XÛÛXÝÙ[JÊ^ÚYŠË˜XÝ]™J^Ù›ÜŠ\Ëž
ÏUË™Ù]]J˜[ŠOÏÌKË™\ØX›P›ÙJLL
K
œXÚÝ\ŠNÝ\Ëž]\Ëž™^Ê]\ËžO]\Ëž™^\Ë›]™[
ÊË\Ëž™^SX]™›ÛÜŠÊÊ\Ë›]™[LJJŒËJK\Ëœ[™[™Ó]™[ÊÊÎÝ\Ëœ[™[™Ó]™[ÏŒ	‰ˆ]\Ëœ]\ÙY	‰ˆ]\Ë™[™Y	‰\Ë[YK™[^YYØ[


OO\Ë›Ü[“]™[\

J__XÛÛXÝYY
Ê^ÕË˜XÝ]™I‰ŠË™\ØX›P›ÙJLL
K\Ëœ^Y\‹šSX]›Z[Š\Ëœ^Y\‹›X^\Ëœ^Y\‹š
ÌÌ
K\Ë˜\œÝ
\Ëœ^Y\‹ž\Ëœ^Y\‹žKšÜ™Y[‹ŠK
œXÚÝ\ŠJ_Y[XYÙT^Y\ŠÊ^ØÛÛœÝO]\Ëœ^Y\ŽÝ\Ë™[™YKš[[Œ
KšOUËKš[[KMK\Ë˜XÚ‹š]ZÙ[HL
š\ŠK\Ë˜Ø[Y\˜\Ë›XZ[‹œÚZÙJLŒŠKKšL	‰\Ë™[™Ø[YJLJJ_\›Û\Ü˜Y\Ê
^ØÛÛœÝÏR™K™š[\ŠOŠ\ËZÙ[–Ö‹šYOÏÌ
O‹›X^
KOV×NÙ›ÜŠÖK›[™ÝÉ‰•Ë›[™ÝŒÊ^ØÛÛœÝUËœ™YXÙJ
ÊOOœ
ÔËÙZYÚ
NÛ]ÏSX]œ˜[™ÛJ
J–‹LÙ›ÜŠ]LÜË›[™ÝÜ
ÊÊZYŠËOUÖÜKÙZYÚÏL
^Ò\Øœ™XZßVKœ\Ú
ËœÜXÙJ‹JVÌJ_\™]\›ˆ_\]\ÙT[Š
^Ý\Ëœ]\ÙYHL\Ëœ\ÚXÜËÛÜ›œ]\ÙJ
K\Ë[YKœ]\ÙYHL\™\Ý[YT[Š
^Ý\Ëœ]\ÙYHLK\Ëœ\ÚXÜËÛÜ›œ™\Ý[YJ
K\Ë[YKœ]\ÙYHL_[Ü[“]™[\

^Ý\Ëœ]\ÙT[Š
K\Ëš›Þ\ÝXÚÏËšYJ
K
›]™[\ŠNØÛÛœÝÏ]\Ëœ›Û\Ü˜Y\Ê
NÚYŠË›[™ÝOOL
^Ý\Ëœ^Y\‹šSX]›Z[Š\Ëœ^Y\‹›X^\Ëœ^Y\‹š
Í
K\Ëœ™\Ý[YT[Š
NÜ™]\›ŸXÛÛœÝO]\Ë˜Ø[Y\˜\Ë›XZ[‹VKÚYÌ‹ÏVKšZYÚÌŽÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Yœ™XÝ[™ÛJ‹ËKÚY
Ì‹KšZYÚ
Ì‹LÌNLÎ
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
JK\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
‹ËLMÌ‹ËÈ9¬¢yçhz !{ï&º`"y¢êy. :hnyo.¹c%ˆ‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒŒ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ]ÚYÝÊˆÌ™™H‹L‹LL
JNØÛÛœÝSX]›Z[ŠÍKÚYM
NÕË™›Ü‘XXÚ

ÊOOžØÛÛœÝ]\ËZÙ[–ÜšYOÏÌRËN
ÔÊŒLÏ]\Ë˜Yœ™XÝ[™ÛJ‹‹Lœ[™[ŽMŠKœÙ]Ý›ÚÙTÝ[JK\ËœÝYÙK˜XØÙ[JKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJK]\Ë˜Y^
‹R‹ÌŠÌM‹LÌ›˜[YKÙ›Û˜[Z[N]›ÛÚ^™NˆŒMÜ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJK]\Ë˜Y^
ŠÒ‹Ì‹LMLÌˆ	ÝH8¡¤ˆ	Ý
Ì_KÉÜ›X^XÙ›Û˜[Z[N]›ÛÚ^™NˆŒL\‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJK]\Ë˜Y^
‹R‹ÌŠÌM‹
Ì‹™\ØËÙ›Û˜[Z[N]›ÛÚ^™NˆŒLÜ‹ÛÛÜŽš^ÛÜ™Ü˜\žÝÚY’‹LÌŸ_JKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJNÝ\Ëœ[™[Øš™XÝËœ\Ú
Ë‹ŠKË›ÛŠœÚ[\›Ý™\ˆ‹

OO˜ËœÙ]Ý›ÚÙTÝ[J‹\ËœÝYÙK˜XØÙ[JJKË›ÛŠœÚ[\›Ý]‹

OO˜ËœÙ]Ý›ÚÙTÝ[JK\ËœÝYÙK˜XØÙ[JJKË›ÛŠœÚ[\™ÝÛˆ‹

OO\ËœXÚÕ\Ü˜YJ
J_J_\XÚÕ\Ü˜YJÊ^Ý\ËZÙ[–ÕËšYOJ\ËZÙ[–ÕËšYOÏÌ
JÌKË˜\J\Ë\Ëœ^Y\ŠK
ZHŠK\Ë˜ÛX\”[™[

K\Ëœ™\Ý[YT[Š
K\Ëœ[™[™Ó]™[ËKK\Ëœ[™[™Ó]™[ÏŒ	‰\Ë›Ü[“]™[\

K\Ë˜ÚXÚÐXÚŠLJ_XÛX\”[™[

^Ý\Ëœ[™[Øš™XÝË™›Ü‘XXÚ
ÏO•Ë™\Ý›ÞJ
JK\Ëœ[™[Øš™XÝÏV×_]ÙÙÛT]\ÙJ
^Ý\Ë™[™Y\Ëœ™\[“Ü[Ÿ
\Ëœ]\ÙSÜ[Ê\Ëœ]\ÙSÜ[HLK\Ë˜ÛX\”[™[

K\Ëœ™\Ý[YT[Š
JN\Ëœ]\ÙY\Ë›Ü[”]\ÙJ
J_[Ü[”]\ÙJ
^Ý\Ëœ]\ÙSÜ[HL\Ëœ]\ÙT[Š
K\Ëš›Þ\ÝXÚÏËšYJ
K
ZHŠNØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[‹OUËÚYÌ‹UËšZYÚÌŽÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Yœ™XÝ[™ÛJK‹ËÚY
Ì‹ËšZYÚ
Ì‹LÌNLÎ
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
JK\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
K‹LMLˆ:dïº-ëù£ º-mÈËÈ9mì¹¦ ¹`g‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒŒœ‹ÛÛÜŽ\ËœÝYÙK˜XØÙ[OO\›™[ÛÞX[Ú˜ÞX[ŽˆˆÙ™™™™™ˆŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJJNØÛÛœÝÏ]\Ë˜Y^
K‹MŒ–È9îéùîëHH‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒŒ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJK]\Ë˜Y^
K‹MKÈ:gìù¥b;ï&‰Þ™J
OÈ¹alÈŽˆ¹o ŸHXÙ›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJK]\Ë˜Y^
KŠÍL–È:aãy¥¬9£©yaiHH‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJKÏ]\Ë˜Y^
KŠÌLK–È:/å9fç¹¨!úh¦H‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽš^JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJKJÊOO™œÙ]ÛÛÜŠÏÈˆÙ™™™™™ˆŽš^
NÙ›ÜŠÛÛœÝÙ–Ò‹×JY›ÛŠœÚ[\›Ý™\ˆ‹

OO
L
JK›ÛŠœÚ[\›Ý]‹

OO
LJJNÒË›ÛŠœÚ[\›Ý™\ˆ‹

OO’ËœÙ]ÛÛÜŠˆÙ™™™™™ˆŠJKË›ÛŠœÚ[\›Ý]‹

OO’ËœÙ]ÛÛÜŠ˜ÞX[ŠJKË›ÛŠœÚ[\™ÝÛˆ‹

OO\ËÙÙÛT]\ÙJ
JK‹›ÛŠœÚ[\™ÝÛˆ‹

OOžØÛÛœÝYYJ
NÒ‹œÙ]^
È:gìù¥b;ï&‰ÙÈ¹alÈŽˆ¹o ŸHX
_JK›ÛŠœÚ[\™ÝÛˆ‹

OO\ËœØÙ[™Kœ™\Ý\

JKË›ÛŠœÚ[\™ÝÛˆ‹

OO\ËœØÙ[™KœÝ\
•]HŠJK\Ëœ[™[Øš™XÝËœ\Ú
Ë‹Ê_\Ü]Û›ÜÜÊ
^ØÛÛœÝÏ]\Ë™[™[ZY\Ë™Ù]

NÚYŠUÊ\™]\›ŽÝ\Ë˜›ÜÜÔÜ]Û™YHLØÛÛœÝO]\ËœÜ]Û”ÜÊ
NÕËœÜ]ÛŠ˜›ÜÜÈ‹KžKžKKJK\Ë˜›ÜÜÏUË\Ë˜›ÜÜÔ\ÙOH˜Ú\ÙH‹\Ë˜›ÜÜÕ[Y\L‹\Ë˜›ÜÜÐÞXÛ\ÏLØÛÛœÝ]\Ë˜Ø[Y\˜\Ë›XZ[ŽÝ\Ë˜›ÜÜÐ˜\“˜[YKœÙ]^
¹ç"ùk¢: !HËÈŠÝ\ËœÝYÙK›˜[YJKœÙ]ÜÚ][ÛŠ‹ÚYÌ‹
KœÙ]š\ÚX›JL
K\Ë˜›ÜÜÐ˜\™ËœÙ]ÜÚ][ÛŠ‹ÚYÌ‹MÊKœÙ]š\ÚX›JL
K\Ë˜›ÜÜÐ˜\‘š[œÙ]ÜÚ][ÛŠ‹ÚYÌ‹LMLMÊKœÙ]ÜšYÚ[ŠJKœÙ]š\ÚX›JL
K\ËœÚÝÓY\ÜØYÙJˆ:+i¹db»ï&¹ç"ùk¢: !z"ãúa¤¸à ¹k úioù.¡¹o¢9.axà ˆ‹ËJK
˜›ÜÜÈŠK\Ë˜Ø[Y\˜\Ë›XZ[‹œÚZÙJLŒJ_]\]P›ÜÜÊÊ^ØÛÛœÝO]\Ë˜›ÜÜÎÚYŠV_VK˜XÝ]™J\™]\›ŽÝ\Ë˜›ÜÜÕ[Y\‹OUÎØÛÛœÝ]\Ëœ^Y\‹Ï]\Ë˜Ø[Y\˜\Ë›XZ[ŽÚYŠ\Ë˜›ÜÜÐ˜\“˜[YKœÙ]ÜÚ][ÛŠËÚYÌ‹
K\Ë˜›ÜÜÐ˜\™ËœÙ]ÜÚ][ÛŠËÚYÌ‹MÊK\Ë˜›ÜÜÐ˜\‘š[œÙ]ÜÚ][ÛŠËÚYÌ‹LMLMÊK\Ë˜›ÜÜÐ˜\‘š[œÙ]ØØ[JÝ“X]Û[\
KšÖK›X^JKJK\Ë˜›ÜÜÔ\ÙOOOH˜Ú\ÙHŠ^ØÛÛœÝ[Ý“X][™ÛK™]ÙY[ŠKžKžK‹ž‹žJKU]˜›ÜÜËœÜYY
\Ë™Y™šXÝ[TÜYY

NÖKœÙ]™[ØÚ]JX]˜ÛÜÊŠJœX]œÚ[ŠŠJœ
K\Ë˜›ÜÜÕ[Y\L	‰Š\Ë˜›ÜÜÐÞXÛ\ÊÊË\Ë˜›ÜÜÐÞXÛ\ÉLOOL	‰\Ë˜›ÜÜÔ˜YX[Ü˜œÊJK\Ë˜›ÜÜÐÞXÛ\ÉLÏOOL	‰\Ë˜›ÜÜÔÝ[[[ÛŠJK\Ë˜›ÜÜÔ\ÙOH[H‹\Ë˜›ÜÜÕ[Y\K‹KœÙ][š[
MÍÍÌŒMJJ_Y[ÙH\Ë˜›ÜÜÔ\ÙOOOH[HÊKœÙ]™[ØÚ]J
K\Ë˜›ÜÜÑ\ÚO[Ý“X][™ÛK™]ÙY[ŠKžKžK‹ž‹žJK\Ë˜›ÜÜÕ[Y\L	‰ŠKœÙ][
]˜›ÜÜË[
K\Ë˜›ÜÜÔ\ÙOH™\Ú‹\Ë˜›ÜÜÕ[Y\K‹
›Ü˜ˆŠJJNŠKœÙ]™[ØÚ]JX]˜ÛÜÊ\Ë˜›ÜÜÑ\ÚJJLŒX]œÚ[Š\Ë˜›ÜÜÑ\ÚJJLŒ
K\Ë˜›ÜÜÕ[Y\L	‰Š\Ë˜›ÜÜÔ\ÙOH˜Ú\ÙH‹\Ë˜›ÜÜÕ[Y\L‹ŒŠJ_X›ÜÜÔ˜YX[Ü˜œÊÊ^ØÛÛœÝOSX]œ˜[™ÛJ
J“X]”NÙ›ÜŠ]LÖLÖŠÊÊ^ØÛÛœÝÏ]\Ë›Ü˜œË™Ù]
ËžËžK˜[]ŠNÚYŠRÊXœ™XZÎØÛÛœÝVJÖ‹ÌL
“X]”JŒŽÒË™[˜X›P›ÙJLËžËžKLL
KËœÙ][
MÌÌŒMŠKœÙ]\
LÊKœÙ]ØØ[JK
KËœÙ]™[ØÚ]JX]˜ÛÜÊŠJŒMX]œÚ[ŠŠJŒM
K\Ë[YK™[^YYØ[
YLË

OOžÒË˜XÝ]™I‰’Ë™\ØX›P›ÙJLL
_J_U
›Ü˜ˆŠ_X›ÜÜÔÝ[[[ÛŠÊ^Ù›ÜŠ]OLÖOÖJÊÊ^ØÛÛœÝ]\Ë™[™[ZY\Ë™Ù]

NÚYŠVŠXœ™XZÎØÛÛœÝÏSX]œ˜[™ÛJ
J“X]”JŒŽÖ‹œÜ]ÛŠ˜Ú\Ù\ˆ‹Ëž
ÓX]˜ÛÜÊÊJÌËžJÓX]œÚ[ŠÊJÌ\Ë™Y™šXÝ[R

K\Ë™Y™šXÝ[TÜYY

J_]\ËœÚÝÓY\ÜØYÙJˆ9ç"ùk¢: !y«hùg*9kmyc%¹¢©9cjú/æùê"øà ˆ‹Š_[X^X™SÜ[”™\[”[™[

^ØÛÛœÝÏV

NÚYŠÏ	J\™]\›ŽØÛÛœÝOTYJÊNÚYŠK›[™ÝOOL
\™]\›ŽÝ\Ëœ]\ÙT[Š
K\Ëœ™\[“Ü[HLØÛÛœÝ]\Ë˜Ø[Y\˜\Ë›XZ[‹ÏV‹ÚYÌ‹V‹šZYÚÌŽÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Yœ™XÝ[™ÛJË‹‹ÚY
Ì‹‹šZYÚ
Ì‹LÌNLŽŠKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
JK\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
Ë‹LMŽ‹ËÈ9£©yaiyaá¹i!ûï&¹­¢: %ùaîù§`9`ª9i!È‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒN\‹ÛÛÜŽˆˆÙ™™LMŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJJNØÛÛœÝ]\Ë˜Y^
Ë‹LLÌ‹9aîù§`9`ª9i!È	ÕßXÙ›Û˜[Z[N]›ÛÚ^™NˆŒLÜ‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJNÝ\Ëœ[™[Øš™XÝËœ\Ú

NØÛÛœÝÏSX]›Z[ŠÍŒ‹ÚYM
NÖK™›Ü‘XXÚ

ÊOOžØÛÛœÝR‹MÎ
ØÊŽUÏY˜ÛÜÝ]\Ë˜Yœ™XÝ[™ÛJËËÍœ[™[ËŽMŽ‹MJKœÙ]Ý›ÚÙTÝ[JKÜ›™[Û–Y[ÝÎÌÎLËŽ‹ŒÊKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJKO]\Ë˜Y^
ËTËÌŠÌM‹L›˜[YKÙ›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽœÈˆÙ™™LMŽš^[_JKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKÏ]\Ë˜Y^
ÊÔËÌ‹LML	Ù˜ÛÜÝH9aîù§`Ù›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽœÚ™Ü™Y[Žšœ™YJKœÙ]ÜšYÚ[ŠK
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKÏ]\Ë˜Y^
ËTËÌŠÌM‹
Ì™\ØËÙ›Û˜[Z[N]›ÛÚ^™NˆŒLœ‹ÛÛÜŽœÚ^š^[KÛÜ™Ü˜\žÝÚY”ËLÌŸ_JKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJNÝ\Ëœ[™[Øš™XÝËœ\Ú
‹KËÊK‰‰Š‹›ÛŠœÚ[\›Ý™\ˆ‹

OO›‹œÙ]Ý›ÚÙTÝ[J‹›™[Û–Y[ÝËJJK‹›ÛŠœÚ[\›Ý]‹

OO›‹œÙ]Ý›ÚÙTÝ[JK›™[Û–Y[ÝËŠJK‹›ÛŠœÚ[\™ÝÛˆ‹

OO\ËœXÚÔ™\[Y™Š
JJ_JNØÛÛœÝ]\Ë˜Y^
ËŠÌŒ–È9.#yå*9.¡»ï#9æí9£©y£©yaiHH‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒM\‹ÛÛÜŽš^[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJNÝ›ÛŠœÚ[\›Ý™\ˆ‹

OOœÙ]ÛÛÜŠˆÙ™™™™™ˆŠJK›ÛŠœÚ[\›Ý]‹

OOœÙ]ÛÛÜŠ^[JJK›ÛŠœÚ[\™ÝÛˆ‹

OO\Ë˜ÛÜÙT™\[”[™[

JK\Ëœ[™[Øš™XÝËœ\Ú

_\XÚÔ™\[Y™ŠÊ^ØÛÛœÝOV

NÖOË˜ÛÜÝ
]
KUË˜ÛÜÝ
KYJÝ

JÌJK\Ë˜\T™\[Y™ŠÊK
›]™[\ŠK\Ë˜ÛÜÙT™\[”[™[

J_XÛÜÙT™\[”[™[

^Ý\Ëœ™\[“Ü[HLK\Ë˜ÛX\”[™[

K\Ëœ™\Ý[YT[Š
_X\T™\[Y™ŠÊ^ØÛÛœÝO]\Ëœ^Y\ŽÜÝÚ]Ú
ËšY
^ØØ\ÙH˜[ÈŽ–K›X^
ÏMŒKšSX]›Z[ŠK›X^Kš
ÍŒ
NØœ™XZÎØØ\ÙHœÜYYŽ–KœÜYY
LKŒMNØœ™XZÎØØ\ÙH›XYÛ™]Ž–KœXÚÝ\˜[™ÙJLK‹\Ë›YYÚ[˜ÙOKŒØœ™XZÎØØ\ÙH™YÈŽ–K™[XYÙS][
ÏKŒNØœ™XZÎØØ\ÙH›Ü˜š]HŽ–K›Ü˜š]›Y\ÊÏLK\ËœÞ[˜ÓÜ˜š]›Y\Ê
NØœ™XZÎØØ\ÙH›]™[ÈŽ\Ëœ[™[™Ó]™[ÊÏLË\Ë›Ü[“]™[\

NØœ™XZß_Y[™Ø[YJÊ^ÚYŠ\Ë™[™Y
\™]\›ŽÝ\Ë™[™YHL\Ë˜ÛX\”[™[

K\Ëœ]\ÙT[Š
K\Ëš›Þ\ÝXÚÏËšYJ
KYJ
K\Ë˜›ÜÜÐ˜\“˜[YKœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\™ËœÙ]š\ÚX›JLJK\Ë˜›ÜÜÐ˜\‘š[œÙ]š\ÚX›JLJK
ÏÈÚ[ˆŽˆ›ÜÙHŠK\Ë˜Ø[Y\˜\Ë›XZ[‹™›\Ú
ÏÌŒMKÏÌMNŒÏÌŒŽ
Kß\Ë˜\œÝ
\Ëœ^Y\‹ž\Ëœ^Y\‹žK›™[ÛÞX[‹
K]


JÝ\ËšÚ[ÊNØÛÛœÝOT]

KVVÝ\ËœÝYÙKšYOÏÞÝÚ[œÎŒ™\ÝÚ[ÎŒ™\Ý[]™NŒNÝ\Ë›™]Ô™XÛÜ™]\ËšÚ[Ï–‹˜™\ÝÚ[Ë‹Ú[œÊÏUÏÌNŒ‹˜™\ÝÚ[ÏSX]›X^
‹˜™\ÝÚ[Ë\ËšÚ[ÊK‹˜™\Ý[]™OSX]›X^
‹˜™\Ý[]™KX]™›ÛÜŠ\Ë™[\ÙY
JKVÝ\ËœÝYÙKšYOV‹™JJK\ËÚ[ÛÝ[Ý[
ÏUÏÌNŒ\Ëœ^PÛÝ[Ý[
ÊËÙJ\Ëœ^PÛÝ[Ý[
K\Ë˜ÚXÚÐXÚŠÊNØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[‹RËÚYÌ‹RËšZYÚÌŽÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Yœ™XÝ[™ÛJ‹ËÚY
Ì‹ËšZYÚ
Ì‹LÌNLŽ
KœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
L
JNØÛÛœÝÏUÏØˆ9."¹/(9k£9¢$0­È	Ý\ËœÝYÙK›˜[Y_X˜ˆ:/ç¹£©ymì¹¥«yo 0­È	Ý\ËœÝYÙK›˜[Y_XÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
‹LNLËÙ›Û˜[Z[N]›ÛÚ^™NˆŒœ‹ÛÛÜŽ•ÏÚ˜ÞX[Žšœ™YJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ]ÚYÝÊÏÈˆÌ™™HŽˆˆÙ™ŒÎŒ‹M‹LL
JNØÛÛœÝUÏØ	Ý\ËœÝYÙKÚ[“[™_B‰ÔVÌ—_X›Ý•][Ë\œ˜^K‘Ù]˜[™ÛJYJNÝ\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
‹LLL‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒM\‹ÛÛÜŽš^[YÛŽˆ˜Ù[\ˆ‹ÛÜ™Ü˜\žÝÚY“X]›Z[ŠLŒËÚYMŒ
_K[™TÜXÚ[™ÎŽJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJJK\Ëœ[™[Øš™XÝËœ\Ú
\Ë˜Y^
‹LŒ‹9kf9­.È	Ý\Ë™›]
\Ë™[\ÙY
_H9aîù§`	Ý\ËšÚ[ßH9ëbyî©È‹‰Ý\Ë›]™[IÝ\Ë›™]Ô™XÛÜ™Èˆ8¦!H9aîù§`9¥¬9îª¹oeHŽˆˆŸXÙ›Û˜[Z[N]›ÛÚ^™NˆŒMœ‹ÛÛÜŽ\Ë›™]Ô™XÛÜ™ÈˆÙ™™LMŽš›XYÙ[_JKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJJK\Ë˜Y^]ÛŠ‹
Í‹–È9a£y«(y£©yaiHH‹

OO\ËœØÙ[™Kœ™\Ý\

JK\Ë˜Y^]ÛŠ‹
ÌL‹–È:/å9fç¹¨!úh¦H‹

OO\ËœØÙ[™KœÝ\
•]HŠJ_XY^]ÛŠËK‹Ê^ØÛÛœÝ]\Ë˜Y^
ËK‹Ù›Û˜[Z[N]›ÛÚ^™NˆŒŒ‹ÛÛÜŽš˜ÞX[ŸJKœÙ]ÜšYÚ[ŠJKœÙ]ØÜ›Û˜XÝÜŠ
KœÙ]\
MJKœÙ][\˜XÝ]™JÝ\ÙR[™Ý\œÛÜŽˆLJNÒ‹›ÛŠœÚ[\›Ý™\ˆ‹

OO’‹œÙ]ÛÛÜŠˆÙ™™™™™ˆŠJK‹›ÛŠœÚ[\›Ý]‹

OO’‹œÙ]ÛÛÜŠ˜ÞX[ŠJK‹›ÛŠœÚ[\™ÝÛˆ‹ÊK\Ëœ[™[Øš™XÝËœ\Ú
Š_XÚXÚÐXÚŠÊ^ØÛÛœÝO]\Ëœ^Y\‹^ÚÚ[Î\ËšÚ[ËØ[Î\Ë˜XÚ‹Ø[Ë]™[\Ë›]™[\Ý\Ë˜XÚ‹™\ÝX^ÚZ[Ž\Ë˜XÚ‹›X^ÚZ[‹^PÛÝ[\Ëœ^PÛÝ[Ý[Ú[ÛÝ[\ËÚ[ÛÝ[Ý[Ü˜š]Ž–K›Ü˜š]›Y\Ë›Ý˜SŽ–K››Ý˜S]™[\˜ÓŽ–K˜\˜Ó]™[Ú\™Ž–KœÚ\™]™[Ù[Ž–KÙ[]™[Ú[Ž•ËÝ]Ú[Ž–KšÖK›X^]ZÙ[Ž\Ë˜XÚ‹š]ZÙ[‹›ÜÜÒÚ[Y\Ë˜XÚ‹˜›ÜÜÒÚ[YY™”\˜Ú\Ù\Î—Ý

_NÙ›ÜŠÛÛœÝÈÙˆYJ]\Ë[›ØÚÙYXÚ‹š\ÊËšY
_Ë\Ý
ŠI‰Š\Ë[›ØÚÙYXÚ‹˜Y
ËšY
KÙJË‹‹\Ë[›ØÚÙYXÚ—JK\ËØ\Ýœ\Ú
ÊJ_[^[Ý]

^ØÛÛœÝÏ]\Ë˜Ø[Y\˜\Ë›XZ[ŽÚYŠUß]\ËšY]\ËœØØ[Ÿ]\ËšYœØÙ[™J\™]\›ŽØÛÛœÝO[™J
K[Ý“X]Û[\
ËÚYÍLŒÌ‹JNÝ\ËšYœÙ]ØØ[JŠNØÛÛœÝÏUËÚYÝ\Ë[YU^œÙ]›ÛÚ^™JÏÈŒNŽˆŒŠK\Ë[YU^œÙ]ÜÚ][ÛŠËÚYÌ‹
ÏÍŽŒŠJÖKÜ
K\Ë›Y\ÜØYÙKœÙ]ÜÚ][ÛŠËÚYÌ‹
ÏÍÎŒŠJÖKÜ
K\Ë›Y\ÜØYÙKœÙ]ÛÜ™Ü˜\ÚY
ËÚYMŒ
K\Ë›]]R[œÙ]ÜÚ][ÛŠËÚYLÍVKœšYÚËšZYÚNVK˜›ÝÛJK\Ëœ]\ÙP‹œÙ]ÜÚ][ÛŠËÚYLM‹VKœšYÚ
ÖKÜ
K\ËšYÛ™]KœÙ]ÜÚ][ÛŠËÚYÌ‹ËšZYÚÌŠK\ËšYÛ™]KœÙ]\Ü^TÚ^™JËÚY
ŒKŒKËšZYÚ
ŒKŒJK\Ë˜›ÜÜÐ˜\“˜[YKœÙ]ÜÚ][ÛŠËÚYÌ‹
ÖKÜ
K\Ë˜›ÜÜÐ˜\™ËœÙ]ÜÚ][ÛŠËÚYÌ‹MÊÖKÜ
K\Ë˜›ÜÜÐ˜\‘š[œÙ]ÜÚ][ÛŠËÚYÌ‹LMLMÊÖKÜ
K\ËœØØ[‹œÙ]Ú^™JËÚYËšZYÚ
_\ÚÝÓY\ÜØYÙJËOLËŠ^Ý\Ë›Y\ÜØYÙKœÙ]^
ÊK\Ë›Y\ÜØYÙUÙY[ËœÝÜ

K\Ë›Y\ÜØYÙUÙY[Ëœ™[[Ý™J
K\Ë›Y\ÜØYÙKœÙ][J
K\Ë›Y\ÜØYÙUÙY[]\ËÙY[œË˜Y
Ý\™Ù]Î\Ë›Y\ÜØYÙK[NžÙœ›ÛNŒÎŒ_K\˜][ÛŽŒL[Þ[ÎˆLÛ–JŒYLËÛÛÛ\]NŠ
OO\Ë›Y\ÜØYÙKœÙ][J
_J_X\œÝ
ËK‹Ê^ØÛÛœÝ]\Ë˜Yœ\XÛ\ÊËK™ÛÝÈ‹ÜÜYYžÛZ[ŽX^ŒMÌKY™\Ü[ŽŒØØ[NžÜÝ\‹ŒÌ‹[™ŒK[NžÜÝ\‹ŽK[™ŒK›[™[ÙNˆQ‹[–‹[Z][™ÎˆL_JKœÙ]\
MŠNÒ‹™^ÙJÝÓX]˜ÙZ[
Ê‹ŠN’ÊK\Ë[YK™[^YYØ[
Œ

OO’‹™\Ý›ÞJ
J_Y›]
Ê^ØÛÛœÝOSX]›X^
X]™›ÛÜŠÊJNÜ™]\›˜	ÔÝš[™ÊX]™›ÛÜŠKÍŒ
JKœYÝ\
‹ŒŠ_N‰ÔÝš[™ÊIMŒ
KœYÝ\
‹ŒŠ_X_Y[˜Ý[ÛˆZJ
^ØÛÛœÝÏHHYÛØ˜[\ËÞÜ™]\›ˆ™]ÈÝ‘Ø[YJÝ\N›ÝUUË\™[šÏÝ›ÚYˆ˜\‹˜XÚÙÜ›Ý[™ÛÛÜŽˆˆÌLŒH‹ØØ[NžÛ[ÙN›Ý”ØØ[K”‘TÒV‘K]]ÐÙ[\Ž›Ý”ØØ[KÑS•T—Ð“ÕÚYÚ[™ÝËš[›™\•ÚYZYÚÚ[™ÝËš[›™\’ZYÚK\ÚXÜÎžÙY˜][ˆ˜\˜ØYH‹\˜ØYNžÙXYÎˆL__KØÙ[™N–ÒKZW_J_XÛÛœÝÚOZZJ
NÝÚ[™ÝË—×Ð’T^ÙØ[YNœÚ_NÂ