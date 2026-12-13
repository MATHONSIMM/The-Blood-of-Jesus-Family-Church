/* The Blood of Jesus Family Church: Church Operations Centre backend (by M-Tech Business Solutions), built 2026-12-13 from Vendor.gs, Security.gs, Core.gs, Church.gs, Banking.gs, Alerts.gs, Seed.gs, Files.gs.
   Paste this whole file into Code.gs in the Apps Script editor (replace everything), save, run setup and setupFolders,
   then Deploy > Manage deployments > Edit > New version. Steps: backend/SETUP.md. */

/* ======================= Vendor.gs ======================= */
/** Bundled crypto for the KCM backend: @noble/hashes (argon2id, hmac, sha1, sha256) and @noble/ciphers (aes-gcm).
 * MIT License, (c) Paul Miller (paulmillr.com). Audited libraries. Rebuild: see scripts/build_backend.py. Do not edit. */
(()=>{var gt=BigInt(4294967295),$t=BigInt(32);function Qt(e,t=!1){return t?{h:Number(e&gt),l:Number(e>>$t&gt)}:{h:Number(e>>$t&gt)|0,l:Number(e&gt)|0}}var J=(e,t,n)=>e>>>n|t<<32-n,$=(e,t,n)=>e<<32-n|t>>>n,yt=(e,t,n)=>e<<64-n|t>>>n-32,wt=(e,t,n)=>e>>>n-32|t<<64-n,At=(e,t)=>t,mt=(e,t)=>e;function vt(e,t,n,r){let s=(t>>>0)+(r>>>0);return{h:e+n+(s/2**32|0)|0,l:s|0}}var it=(e,t,n)=>(e>>>0)+(t>>>0)+(n>>>0),ct=(e,t,n,r)=>t+n+r+(e/2**32|0)|0;function Ee(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Q(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("positive integer expected, got "+e)}function _(e,...t){if(!Ee(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function te(e){if(typeof e!="function"||typeof e.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");Q(e.outputLen),Q(e.blockLen)}function G(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function Bt(e,t){_(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function tt(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function Z(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function A(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Ut(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function C(e,t){return e<<32-t|e>>>t}function Ht(e,t){return e<<t|e>>>32-t>>>0}var ee=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function ne(e){return e<<24&4278190080|e<<8&16711680|e>>>8&65280|e>>>24&255}var O=ee?e=>e:e=>ne(e);function Se(e){for(let t=0;t<e.length;t++)e[t]=ne(e[t]);return e}var Y=ee?e=>e:Se;function re(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function k(e){return typeof e=="string"&&(e=re(e)),_(e),e}function Lt(e){return typeof e=="string"&&(e=re(e)),_(e),e}var N=class{};function Et(e){let t=r=>e().update(k(r)).digest(),n=e();return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=()=>e(),t}function oe(e){let t=(r,s)=>e(s).update(k(r)).digest(),n=e({});return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=r=>e(r),t}var se=Uint8Array.from([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9,12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11,13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10,6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5,10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9]);function _e(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function St(e,t,n){return e&t^~e&n}function _t(e,t,n){return e&t^e&n^t&n}var et=class extends N{constructor(t,n,r,s){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=t,this.outputLen=n,this.padOffset=r,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Ut(this.buffer)}update(t){G(this),t=k(t),_(t);let{view:n,buffer:r,blockLen:s}=this,o=t.length;for(let i=0;i<o;){let c=Math.min(s-this.pos,o-i);if(c===s){let h=Ut(t);for(;s<=o-i;i+=s)this.process(h,i);continue}r.set(t.subarray(i,i+c),this.pos),this.pos+=c,i+=c,this.pos===s&&(this.process(n,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){G(this),Bt(t,this),this.finished=!0;let{buffer:n,view:r,blockLen:s,isLE:o}=this,{pos:i}=this;n[i++]=128,A(this.buffer.subarray(i)),this.padOffset>s-i&&(this.process(r,0),i=0);for(let l=i;l<s;l++)n[l]=0;_e(r,s-8,BigInt(this.length*8),o),this.process(r,0);let c=Ut(t),h=this.outputLen;if(h%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let f=h/4,a=this.get();if(f>a.length)throw new Error("_sha2: outputLen bigger than state");for(let l=0;l<f;l++)c.setUint32(4*l,a[l],o)}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){t||(t=new this.constructor),t.set(...this.get());let{blockLen:n,buffer:r,length:s,finished:o,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=o,t.length=s,t.pos=c,s%n&&t.buffer.set(r),t}clone(){return this._cloneInto()}},v=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var U=Uint32Array.from([4089235720,1779033703,2227873595,3144134277,4271175723,1013904242,1595750129,2773480762,2917565137,1359893119,725511199,2600822924,4215389547,528734635,327033209,1541459225]),u=new Uint32Array(32);function W(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:At(p,d),Dl:mt(p,d)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:J(l,a,24),Bl:$(l,a,24)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function j(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:J(p,d,16),Dl:$(p,d,16)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:yt(l,a,63),Bl:wt(l,a,63)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function Ie(e,t={},n,r,s){if(Q(n),e<0||e>n)throw new Error("outputLen bigger than keyLen");let{key:o,salt:i,personalization:c}=t;if(o!==void 0&&(o.length<1||o.length>n))throw new Error("key length must be undefined or 1.."+n);if(i!==void 0&&i.length!==r)throw new Error("salt must be undefined or "+r);if(c!==void 0&&c.length!==s)throw new Error("personalization must be undefined or "+s)}var Vt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,this.length=0,this.pos=0,Q(t),Q(n),this.blockLen=t,this.outputLen=n,this.buffer=new Uint8Array(t),this.buffer32=Z(this.buffer)}update(t){G(this),t=k(t),_(t);let{blockLen:n,buffer:r,buffer32:s}=this,o=t.length,i=t.byteOffset,c=t.buffer;for(let h=0;h<o;){this.pos===n&&(Y(s),this.compress(s,0,!1),Y(s),this.pos=0);let f=Math.min(n-this.pos,o-h),a=i+h;if(f===n&&!(a%4)&&h+f<o){let l=new Uint32Array(c,a,Math.floor((o-h)/4));Y(l);for(let x=0;h+n<o;x+=s.length,h+=n)this.length+=n,this.compress(l,x,!1);Y(l);continue}r.set(t.subarray(h,h+f),this.pos),this.pos+=f,this.length+=f,h+=f}return this}digestInto(t){G(this),Bt(t,this);let{pos:n,buffer32:r}=this;this.finished=!0,A(this.buffer.subarray(n)),Y(r),this.compress(r,0,!0),Y(r);let s=Z(t);this.get().forEach((o,i)=>s[i]=O(o))}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){let{buffer:n,length:r,finished:s,destroyed:o,outputLen:i,pos:c}=this;return t||(t=new this.constructor({dkLen:i})),t.set(...this.get()),t.buffer.set(n),t.destroyed=o,t.finished=s,t.length=r,t.pos=c,t.outputLen=i,t}clone(){return this._cloneInto()}},Nt=class extends Vt{constructor(t={}){let n=t.dkLen===void 0?64:t.dkLen;super(128,n),this.v0l=U[0]|0,this.v0h=U[1]|0,this.v1l=U[2]|0,this.v1h=U[3]|0,this.v2l=U[4]|0,this.v2h=U[5]|0,this.v3l=U[6]|0,this.v3h=U[7]|0,this.v4l=U[8]|0,this.v4h=U[9]|0,this.v5l=U[10]|0,this.v5h=U[11]|0,this.v6l=U[12]|0,this.v6h=U[13]|0,this.v7l=U[14]|0,this.v7h=U[15]|0,Ie(n,t,64,16,16);let{key:r,personalization:s,salt:o}=t,i=0;if(r!==void 0&&(r=k(r),i=r.length),this.v0l^=this.outputLen|i<<8|65536|1<<24,o!==void 0){o=k(o);let c=Z(o);this.v4l^=O(c[0]),this.v4h^=O(c[1]),this.v5l^=O(c[2]),this.v5h^=O(c[3])}if(s!==void 0){s=k(s);let c=Z(s);this.v6l^=O(c[0]),this.v6h^=O(c[1]),this.v7l^=O(c[2]),this.v7h^=O(c[3])}if(r!==void 0){let c=new Uint8Array(this.blockLen);c.set(r),this.update(c)}}get(){let{v0l:t,v0h:n,v1l:r,v1h:s,v2l:o,v2h:i,v3l:c,v3h:h,v4l:f,v4h:a,v5l:l,v5h:x,v6l:b,v6h:d,v7l:p,v7h:y}=this;return[t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y]}set(t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y){this.v0l=t|0,this.v0h=n|0,this.v1l=r|0,this.v1h=s|0,this.v2l=o|0,this.v2h=i|0,this.v3l=c|0,this.v3h=h|0,this.v4l=f|0,this.v4h=a|0,this.v5l=l|0,this.v5h=x|0,this.v6l=b|0,this.v6h=d|0,this.v7l=p|0,this.v7h=y|0}compress(t,n,r){this.get().forEach((h,f)=>u[f]=h),u.set(U,16);let{h:s,l:o}=Qt(BigInt(this.length));u[24]=U[8]^o,u[25]=U[9]^s,r&&(u[28]=~u[28],u[29]=~u[29]);let i=0,c=se;for(let h=0;h<12;h++)W(0,4,8,12,t,n+2*c[i++]),j(0,4,8,12,t,n+2*c[i++]),W(1,5,9,13,t,n+2*c[i++]),j(1,5,9,13,t,n+2*c[i++]),W(2,6,10,14,t,n+2*c[i++]),j(2,6,10,14,t,n+2*c[i++]),W(3,7,11,15,t,n+2*c[i++]),j(3,7,11,15,t,n+2*c[i++]),W(0,5,10,15,t,n+2*c[i++]),j(0,5,10,15,t,n+2*c[i++]),W(1,6,11,12,t,n+2*c[i++]),j(1,6,11,12,t,n+2*c[i++]),W(2,7,8,13,t,n+2*c[i++]),j(2,7,8,13,t,n+2*c[i++]),W(3,4,9,14,t,n+2*c[i++]),j(3,4,9,14,t,n+2*c[i++]);this.v0l^=u[0]^u[16],this.v0h^=u[1]^u[17],this.v1l^=u[2]^u[18],this.v1h^=u[3]^u[19],this.v2l^=u[4]^u[20],this.v2h^=u[5]^u[21],this.v3l^=u[6]^u[22],this.v3h^=u[7]^u[23],this.v4l^=u[8]^u[24],this.v4h^=u[9]^u[25],this.v5l^=u[10]^u[26],this.v5h^=u[11]^u[27],this.v6l^=u[12]^u[28],this.v6h^=u[13]^u[29],this.v7l^=u[14]^u[30],this.v7h^=u[15]^u[31],A(u)}destroy(){this.destroyed=!0,A(this.buffer32),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}},nt=oe(e=>new Nt(e));var Ct={Argond2d:0,Argon2i:1,Argon2id:2},ht=4,ie=e=>e===void 0?Uint8Array.of():Lt(e);function Wt(e,t){let n=e&65535,r=e>>>16,s=t&65535,o=t>>>16,i=Math.imul(n,s),c=Math.imul(r,s),h=Math.imul(n,o),f=Math.imul(r,o),a=(i>>>16)+(c&65535)+h,l=f+(c>>>16)+(a>>>16)|0,x=a<<16|i&65535;return{h:l,l:x}}function Ce(e,t){let{h:n,l:r}=Wt(e,t);return{h:(n<<1|r>>>31)&4294967295,l:r<<1&4294967295}}function It(e,t,n,r){let{h:s,l:o}=Ce(t,r),i=it(t,r,o);return{h:ct(i,e,n,s),l:i|0}}var m=new Uint32Array(256);function P(e,t,n,r){let s=m[2*e],o=m[2*e+1],i=m[2*t],c=m[2*t+1],h=m[2*n],f=m[2*n+1],a=m[2*r],l=m[2*r+1];({h:o,l:s}=It(o,s,c,i)),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:At(l,a),Dl:mt(l,a)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:J(c,i,24),Bl:$(c,i,24)},{h:o,l:s}=It(o,s,c,i),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:J(l,a,16),Dl:$(l,a,16)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:yt(c,i,63),Bl:wt(c,i,63)},m[2*e]=s,m[2*e+1]=o,m[2*t]=i,m[2*t+1]=c,m[2*n]=h,m[2*n+1]=f,m[2*r]=a,m[2*r+1]=l}function ce(e,t,n,r,s,o,i,c,h,f,a,l,x,b,d,p){P(e,s,h,x),P(t,o,f,b),P(n,i,a,d),P(r,c,l,p),P(e,o,a,p),P(t,i,l,x),P(n,c,h,b),P(r,s,f,d)}function ft(e,t,n,r,s){for(let o=0;o<256;o++)m[o]=e[t+o]^e[n+o];for(let o=0;o<128;o+=16)ce(o,o+1,o+2,o+3,o+4,o+5,o+6,o+7,o+8,o+9,o+10,o+11,o+12,o+13,o+14,o+15);for(let o=0;o<16;o+=2)ce(o,o+1,o+16,o+17,o+32,o+33,o+48,o+49,o+64,o+65,o+80,o+81,o+96,o+97,o+112,o+113);if(s)for(let o=0;o<256;o++)e[r+o]^=m[o]^e[t+o]^e[n+o];else for(let o=0;o<256;o++)e[r+o]=m[o]^e[t+o]^e[n+o];A(m)}function jt(e,t){let n=tt(e),r=new Uint32Array(1),s=tt(r);if(r[0]=t,t<=64)return nt.create({dkLen:t}).update(s).update(n).digest();let o=new Uint8Array(t),i=nt.create({}).update(s).update(n).digest(),c=0;for(o.set(i.subarray(0,32)),c+=32;t-c>64;c+=32){let h=nt.create({}).update(i);h.digestInto(i),h.destroy(),o.set(i.subarray(0,32),c)}return o.set(nt(i,{dkLen:t-c}),c),A(i,r),Z(o)}function ke(e,t,n,r,s,o,i=!1){let c;e===0?t===0?c=s-1:i?c=t*r+s-1:c=t*r+(s==0?-1:0):i?c=n-r+s-1:c=n-r+(s==0?-1:0);let h=e!==0&&t!==ht-1?(t+1)*r:0,f=c-1-Wt(c,Wt(o,o).h).h;return(h+f)%n}var he=Math.pow(2,32);function z(e){return Number.isSafeInteger(e)&&e>=0&&e<he}function Te(e){let t={version:19,dkLen:32,maxmem:he-1,asyncTick:10};for(let[h,f]of Object.entries(e))f!=null&&(t[h]=f);let{dkLen:n,p:r,m:s,t:o,version:i,onProgress:c}=t;if(!z(n)||n<4)throw new Error("dkLen should be at least 4 bytes");if(!z(r)||r<1||r>=Math.pow(2,24))throw new Error("p should be 1 <= p < 2^24");if(!z(s))throw new Error("m should be 0 <= m < 2^32");if(!z(o)||o<1)throw new Error("t (iterations) should be 1 <= t < 2^32");if(c!==void 0&&typeof c!="function")throw new Error("progressCb should be function");if(!z(s)||s<8*r)throw new Error("memory should be at least 8*p bytes");if(i!==16&&i!==19)throw new Error("unknown version="+i);return t}function De(e,t,n,r){if(e=Lt(e),t=Lt(t),_(e),_(t),!z(e.length))throw new Error("password should be less than 4 GB");if(!z(t.length)||t.length<8)throw new Error("salt should be at least 8 bytes and less than 4 GB");if(!Object.values(Ct).includes(n))throw new Error("invalid type");let{p:s,dkLen:o,m:i,t:c,version:h,key:f,personalization:a,maxmem:l,onProgress:x,asyncTick:b}=Te(r);f=ie(f),a=ie(a);let d=nt.create({}),p=new Uint32Array(1),y=tt(p);for(let S of[s,o,i,c,h,n])p[0]=S,d.update(y);for(let S of[e,t,f,a])p[0]=S.length,d.update(y).update(S);let w=new Uint32Array(18),g=tt(w);d.digestInto(g);let E=s,B=4*s*Math.floor(i/(ht*s)),L=Math.floor(B/s),K=Math.floor(L/ht),F=B*256;if(!z(l)||F>l)throw new Error("mem should be less than 2**32, got: maxmem="+l+", memused="+F);let st=new Uint32Array(F);for(let S=0;S<s;S++){let xt=256*L*S;w[17]=S,w[16]=0,st.set(jt(w,1024),xt),w[16]=1,st.set(jt(w,1024),xt+256)}let pt=()=>{};if(x){let S=c*ht*s*K,xt=Math.max(Math.floor(S/1e4),1),bt=0;pt=()=>{bt++,x&&(!(bt%xt)||bt===S)&&x(bt/S)}}return A(p,w),{type:n,mP:B,p:s,t:c,version:h,B:st,laneLen:L,lanes:E,segmentLen:K,dkLen:o,perBlock:pt,asyncTick:b}}function Oe(e,t,n,r){let s=new Uint32Array(256);for(let i=0;i<t;i++)for(let c=0;c<256;c++)s[c]^=e[256*(n*i+n-1)+c];let o=tt(jt(s,r));return A(s),o}function Me(e,t,n,r,s,o,i,c,h,f,a,l,x){f%i&&(a=f-1);let b,d;if(l){let g=o%128;g===0&&(t[268]++,ft(t,256,2*256,0,!1),ft(t,0,2*256,0,!1)),b=t[2*g],d=t[2*g+1]}else{let g=256*a;b=e[g],d=e[g+1]}let p=r===0&&s===0?n:d%h,y=ke(r,s,i,c,o,b,p==n),w=i*p+y;ft(e,256*a,256*w,f*256,x)}function Ke(e,t,n,r){let{mP:s,p:o,t:i,version:c,B:h,laneLen:f,lanes:a,segmentLen:l,dkLen:x,perBlock:b}=De(t,n,e,r),d=new Uint32Array(3*256);d[262]=s,d[264]=i,d[266]=e;for(let p=0;p<i;p++){let y=p!==0&&c===19;d[256]=p;for(let w=0;w<ht;w++){d[260]=w;let g=e==Ct.Argon2i||e==Ct.Argon2id&&p===0&&w<2;for(let E=0;E<o;E++){d[258]=E,d[268]=0;let B=0;p===0&&w===0&&(B=2,g&&(d[268]++,ft(d,256,2*256,0,!1),ft(d,0,2*256,0,!1)));let L=E*f+w*l+B,K=L%f?L-1:L+f-1;for(let F=B;F<l;F++,L++,K++)b(),Me(h,d,E,p,w,F,f,l,a,L,K,g,y)}}}return A(d),Oe(h,o,f,x)}var fe=(e,t,n)=>Ke(Ct.Argon2id,e,t,n);var kt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,te(t);let r=k(n);if(this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let s=this.blockLen,o=new Uint8Array(s);o.set(r.length>s?t.create().update(r).digest():r);for(let i=0;i<o.length;i++)o[i]^=54;this.iHash.update(o),this.oHash=t.create();for(let i=0;i<o.length;i++)o[i]^=106;this.oHash.update(o),A(o)}update(t){return G(this),this.iHash.update(t),this}digestInto(t){G(this),_(t,this.outputLen),this.finished=!0,this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){let t=new Uint8Array(this.oHash.outputLen);return this.digestInto(t),t}_cloneInto(t){t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:s,destroyed:o,blockLen:i,outputLen:c}=this;return t=t,t.finished=s,t.destroyed=o,t.blockLen=i,t.outputLen=c,t.oHash=n._cloneInto(t.oHash),t.iHash=r._cloneInto(t.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Pt=(e,t,n)=>new kt(e,t).update(n).digest();Pt.create=(e,t)=>new kt(e,t);var lt=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),R=new Uint32Array(80),Tt=class extends et{constructor(){super(64,20,8,!1),this.A=lt[0]|0,this.B=lt[1]|0,this.C=lt[2]|0,this.D=lt[3]|0,this.E=lt[4]|0}get(){let{A:t,B:n,C:r,D:s,E:o}=this;return[t,n,r,s,o]}set(t,n,r,s,o){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0}process(t,n){for(let h=0;h<16;h++,n+=4)R[h]=t.getUint32(n,!1);for(let h=16;h<80;h++)R[h]=Ht(R[h-3]^R[h-8]^R[h-14]^R[h-16],1);let{A:r,B:s,C:o,D:i,E:c}=this;for(let h=0;h<80;h++){let f,a;h<20?(f=St(s,o,i),a=1518500249):h<40?(f=s^o^i,a=1859775393):h<60?(f=_t(s,o,i),a=2400959708):(f=s^o^i,a=3395469782);let l=Ht(r,5)+f+c+a+R[h]|0;c=i,i=o,o=Ht(s,30),s=r,r=l}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,this.set(r,s,o,i,c)}roundClean(){A(R)}destroy(){this.set(0,0,0,0,0),A(this.buffer)}},le=Et(()=>new Tt);var ae=le;var Fe=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),X=new Uint32Array(64),Dt=class extends et{constructor(t=32){super(64,t,8,!1),this.A=v[0]|0,this.B=v[1]|0,this.C=v[2]|0,this.D=v[3]|0,this.E=v[4]|0,this.F=v[5]|0,this.G=v[6]|0,this.H=v[7]|0}get(){let{A:t,B:n,C:r,D:s,E:o,F:i,G:c,H:h}=this;return[t,n,r,s,o,i,c,h]}set(t,n,r,s,o,i,c,h){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0,this.F=i|0,this.G=c|0,this.H=h|0}process(t,n){for(let l=0;l<16;l++,n+=4)X[l]=t.getUint32(n,!1);for(let l=16;l<64;l++){let x=X[l-15],b=X[l-2],d=C(x,7)^C(x,18)^x>>>3,p=C(b,17)^C(b,19)^b>>>10;X[l]=p+X[l-7]+d+X[l-16]|0}let{A:r,B:s,C:o,D:i,E:c,F:h,G:f,H:a}=this;for(let l=0;l<64;l++){let x=C(c,6)^C(c,11)^C(c,25),b=a+x+St(c,h,f)+Fe[l]+X[l]|0,p=(C(r,2)^C(r,13)^C(r,22))+_t(r,s,o)|0;a=f,f=h,h=c,c=i+b|0,i=o,o=s,s=r,r=b+p|0}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,h=h+this.F|0,f=f+this.G|0,a=a+this.H|0,this.set(r,s,o,i,c,h,f,a)}roundClean(){A(X)}destroy(){this.set(0,0,0,0,0,0,0,0),A(this.buffer)}};var ue=Et(()=>new Dt);var de=ue;function pe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Ge(e){if(typeof e!="boolean")throw new Error(`boolean expected, not ${e}`)}function H(e,...t){if(!pe(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function at(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function zt(e,t){H(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function xe(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function T(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function D(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function rt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var ve=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Ve(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function ot(e){if(typeof e=="string")e=Ve(e);else if(pe(e))e=q(e);else throw new Error("Uint8Array expected, got "+typeof e);return e}function be(e,t){if(e.length!==t.length)return!1;let n=0;for(let r=0;r<e.length;r++)n|=e[r]^t[r];return n===0}var ge=(e,t)=>{function n(r,...s){if(H(r),!ve)throw new Error("Non little-endian hardware is not yet supported");if(e.nonceLength!==void 0){let a=s[0];if(!a)throw new Error("nonce / iv required");e.varSizeNonce?H(a):H(a,e.nonceLength)}let o=e.tagLength;o&&s[1]!==void 0&&H(s[1]);let i=t(r,...s),c=(a,l)=>{if(l!==void 0){if(a!==2)throw new Error("cipher output not supported");H(l)}},h=!1;return{encrypt(a,l){if(h)throw new Error("cannot encrypt() twice with same key + nonce");return h=!0,H(a),c(i.encrypt.length,l),i.encrypt(a,l)},decrypt(a,l){if(H(a),o&&a.length<o)throw new Error("invalid ciphertext length: smaller than tagLength="+o);return c(i.decrypt.length,l),i.decrypt(a,l)}}}return Object.assign(n,e),n};function ye(e,t,n=!0){if(t===void 0)return new Uint8Array(e);if(t.length!==e)throw new Error("invalid output length, expected "+e+", got: "+t.length);if(n&&!ut(t))throw new Error("invalid output, must be aligned");return t}function Ot(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function we(e,t,n){Ge(n);let r=new Uint8Array(16),s=rt(r);return Ot(s,0,BigInt(t),n),Ot(s,8,BigInt(e),n),r}function ut(e){return e.byteOffset%4===0}function q(e){return Uint8Array.from(e)}var V=16,Xt=new Uint8Array(16),M=T(Xt),Ne=225,We=(e,t,n,r)=>{let s=r&1;return{s3:n<<31|r>>>1,s2:t<<31|n>>>1,s1:e<<31|t>>>1,s0:e>>>1^Ne<<24&-(s&1)}},I=e=>(e>>>0&255)<<24|(e>>>8&255)<<16|(e>>>16&255)<<8|e>>>24&255|0;function je(e){e.reverse();let t=e[15]&1,n=0;for(let r=0;r<e.length;r++){let s=e[r];e[r]=s>>>1|n,n=(s&1)<<7}return e[0]^=-t&225,e}var Pe=e=>e>64*1024?8:e>1024?4:2,Mt=class{constructor(t,n){this.blockLen=V,this.outputLen=V,this.s0=0,this.s1=0,this.s2=0,this.s3=0,this.finished=!1,t=ot(t),H(t,16);let r=rt(t),s=r.getUint32(0,!1),o=r.getUint32(4,!1),i=r.getUint32(8,!1),c=r.getUint32(12,!1),h=[];for(let d=0;d<128;d++)h.push({s0:I(s),s1:I(o),s2:I(i),s3:I(c)}),{s0:s,s1:o,s2:i,s3:c}=We(s,o,i,c);let f=Pe(n||1024);if(![1,2,4,8].includes(f))throw new Error("ghash: invalid window size, expected 2, 4 or 8");this.W=f;let l=128/f,x=this.windowSize=2**f,b=[];for(let d=0;d<l;d++)for(let p=0;p<x;p++){let y=0,w=0,g=0,E=0;for(let B=0;B<f;B++){if(!(p>>>f-B-1&1))continue;let{s0:K,s1:F,s2:st,s3:pt}=h[f*d+B];y^=K,w^=F,g^=st,E^=pt}b.push({s0:y,s1:w,s2:g,s3:E})}this.t=b}_updateBlock(t,n,r,s){t^=this.s0,n^=this.s1,r^=this.s2,s^=this.s3;let{W:o,t:i,windowSize:c}=this,h=0,f=0,a=0,l=0,x=(1<<o)-1,b=0;for(let d of[t,n,r,s])for(let p=0;p<4;p++){let y=d>>>8*p&255;for(let w=8/o-1;w>=0;w--){let g=y>>>o*w&x,{s0:E,s1:B,s2:L,s3:K}=i[b*c+g];h^=E,f^=B,a^=L,l^=K,b+=1}}this.s0=h,this.s1=f,this.s2=a,this.s3=l}update(t){at(this),t=ot(t),H(t);let n=T(t),r=Math.floor(t.length/V),s=t.length%V;for(let o=0;o<r;o++)this._updateBlock(n[o*4+0],n[o*4+1],n[o*4+2],n[o*4+3]);return s&&(Xt.set(t.subarray(r*V)),this._updateBlock(M[0],M[1],M[2],M[3]),D(M)),this}destroy(){let{t}=this;for(let n of t)n.s0=0,n.s1=0,n.s2=0,n.s3=0}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t}digest(){let t=new Uint8Array(V);return this.digestInto(t),this.destroy(),t}},Rt=class extends Mt{constructor(t,n){t=ot(t),H(t);let r=je(q(t));super(r,n),D(r)}update(t){t=ot(t),at(this);let n=T(t),r=t.length%V,s=Math.floor(t.length/V);for(let o=0;o<s;o++)this._updateBlock(I(n[o*4+3]),I(n[o*4+2]),I(n[o*4+1]),I(n[o*4+0]));return r&&(Xt.set(t.subarray(s*V)),this._updateBlock(I(M[3]),I(M[2]),I(M[1]),I(M[0])),D(M)),this}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t.reverse()}};function Ae(e){let t=(r,s)=>e(s,r.length).update(ot(r)).digest(),n=e(new Uint8Array(16),0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=(r,s)=>e(r,s),t}var Zt=Ae((e,t)=>new Mt(e,t)),ze=Ae((e,t)=>new Rt(e,t));var qt=16,Re=4,Kt=new Uint8Array(qt),Xe=283;function Jt(e){return e<<1^Xe&-(e>>7)}function me(e,t){let n=0;for(;t>0;t>>=1)n^=e&-(t&1),e=Jt(e);return n}var Ze=(()=>{let e=new Uint8Array(256);for(let n=0,r=1;n<256;n++,r^=Jt(r))e[n]=r;let t=new Uint8Array(256);t[0]=99;for(let n=0;n<255;n++){let r=e[255-n];r|=r<<8,t[e[n]]=(r^r>>4^r>>5^r>>6^r>>7^99)&255}return D(e),t})();var Ye=e=>e<<24|e>>>8,Yt=e=>e<<8|e>>>24;function qe(e,t){if(e.length!==256)throw new Error("Wrong sbox length");let n=new Uint32Array(256).map((f,a)=>t(e[a])),r=n.map(Yt),s=r.map(Yt),o=s.map(Yt),i=new Uint32Array(256*256),c=new Uint32Array(256*256),h=new Uint16Array(256*256);for(let f=0;f<256;f++)for(let a=0;a<256;a++){let l=f*256+a;i[l]=n[f]^r[a],c[l]=s[f]^o[a],h[l]=e[f]<<8|e[a]}return{sbox:e,sbox2:h,T0:n,T1:r,T2:s,T3:o,T01:i,T23:c}}var Ue=qe(Ze,e=>me(e,3)<<24|e<<16|e<<8|me(e,2));var Je=(()=>{let e=new Uint8Array(16);for(let t=0,n=1;t<16;t++,n=Jt(n))e[t]=n;return e})();function $e(e){H(e);let t=e.length;if(![16,24,32].includes(t))throw new Error("aes: invalid key size, should be 16, 24 or 32, got "+t);let{sbox2:n}=Ue,r=[];ut(e)||r.push(e=q(e));let s=T(e),o=s.length,i=h=>dt(n,h,h,h,h),c=new Uint32Array(t+28);c.set(s);for(let h=o;h<c.length;h++){let f=c[h-1];h%o===0?f=i(Ye(f))^Je[h/o-1]:o>6&&h%o===4&&(f=i(f)),c[h]=c[h-o]^f}return D(...r),c}function Ft(e,t,n,r,s,o){return e[n<<8&65280|r>>>8&255]^t[s>>>8&65280|o>>>24&255]}function dt(e,t,n,r,s){return e[t&255|n&65280]|e[r>>>16&255|s>>>16&65280]<<16}function Be(e,t,n,r,s){let{sbox2:o,T01:i,T23:c}=Ue,h=0;t^=e[h++],n^=e[h++],r^=e[h++],s^=e[h++];let f=e.length/4-2;for(let d=0;d<f;d++){let p=e[h++]^Ft(i,c,t,n,r,s),y=e[h++]^Ft(i,c,n,r,s,t),w=e[h++]^Ft(i,c,r,s,t,n),g=e[h++]^Ft(i,c,s,t,n,r);t=p,n=y,r=w,s=g}let a=e[h++]^dt(o,t,n,r,s),l=e[h++]^dt(o,n,r,s,t),x=e[h++]^dt(o,r,s,t,n),b=e[h++]^dt(o,s,t,n,r);return{s0:a,s1:l,s2:x,s3:b}}function Gt(e,t,n,r,s){H(n,qt),H(r),s=ye(r.length,s);let o=n,i=T(o),c=rt(o),h=T(r),f=T(s),a=t?0:12,l=r.length,x=c.getUint32(a,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);for(let g=0;g+4<=h.length;g+=4)f[g+0]=h[g+0]^b,f[g+1]=h[g+1]^d,f[g+2]=h[g+2]^p,f[g+3]=h[g+3]^y,x=x+1>>>0,c.setUint32(a,x,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);let w=qt*Math.floor(h.length/Re);if(w<l){let g=new Uint32Array([b,d,p,y]),E=xe(g);for(let B=w,L=0;B<l;B++,L++)s[B]=r[B]^E[L];D(g)}return s}function Qe(e,t,n,r,s){let o=s?s.length:0,i=e.create(n,r.length+o);s&&i.update(s);let c=we(8*r.length,8*o,t);i.update(r),i.update(c);let h=i.digest();return D(c),h}var He=ge({blockSize:16,nonceLength:12,tagLength:16,varSizeNonce:!0},function(t,n,r){if(n.length<8)throw new Error("aes/gcm: invalid nonce length");let s=16;function o(c,h,f){let a=Qe(Zt,!1,c,f,r);for(let l=0;l<h.length;l++)a[l]^=h[l];return a}function i(){let c=$e(t),h=Kt.slice(),f=Kt.slice();if(Gt(c,!1,f,f,h),n.length===12)f.set(n);else{let l=Kt.slice(),x=rt(l);Ot(x,8,BigInt(n.length*8),!1);let b=Zt.create(h).update(n).update(l);b.digestInto(f),b.destroy()}let a=Gt(c,!1,f,Kt);return{xk:c,authKey:h,counter:f,tagMask:a}}return{encrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=new Uint8Array(c.length+s),b=[h,f,a,l];ut(c)||b.push(c=q(c)),Gt(h,!1,a,c,x.subarray(0,c.length));let d=o(f,l,x.subarray(0,x.length-s));return b.push(d),x.set(d,c.length),D(...b),x},decrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=[h,f,l,a];ut(c)||x.push(c=q(c));let b=c.subarray(0,-s),d=c.subarray(-s),p=o(f,l,b);if(x.push(p),!be(p,d))throw new Error("aes/gcm: invalid ghash tag");let y=Gt(h,!1,a,b);return D(...x),y}}});globalThis.KCMCrypto={argon2id:fe,hmac:Pt,sha1:ae,sha256:de,gcm:He};})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/esm/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/

/* ======================= Security.gs ======================= */
/**
 * M-Tech security layer: roles & permissions, Argon2id passwords, TOTP multi-factor authentication,
 * AES-256-GCM encryption for stored secrets, and session handling.
 *
 * Crypto primitives come from Vendor.gs (bundled @noble/hashes + @noble/ciphers, MIT licence, audited libraries),
 * verified against RFC 9106 (Argon2id), RFC 6238 (TOTP) and AES-GCM test vectors before shipping.
 * All secrets (password pepper, data-encryption keys) live in Script Properties, never in this code.
 */

/* =====================================================================
 * Roles and permissions (enforced on every protected action, server-side)
 * ===================================================================== */

const ROLE = { SUPER_ADMIN: 'SUPER_ADMIN', ADMIN: 'ADMIN', MANAGEMENT: 'MANAGEMENT', FINANCE: 'FINANCE', OPERATIONS: 'OPERATIONS', MEMBER: 'MEMBER' };
const ALL_ROLES = Object.keys(ROLE);
const STAFF_ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT', 'FINANCE', 'OPERATIONS'];
const LEGACY_ROLES = {};

/* ---------------------------------------------------------------------
 * Access profiles = church roles. A ROLE says what kind of account it is; what a person can SEE and DO
 * comes from the access profiles they hold (one or more): effective permissions = union of their profiles.
 * Ministry Leader / Assistant access is limited further to the ministries on their account (Users.Ministries).
 * Finance is never automatic: the System Administrator profile has no finance permissions.
 * --------------------------------------------------------------------- */

/** kind 'tab' = shows a menu item (read access); 'action' = something they can change. */
const PERM_CATALOG = [
  { id: 'dashboard.view', kind: 'tab', group: 'Overview', label: 'Church dashboard', help: 'Church-wide membership, ministries, events and (with finance access) money.' },
  { id: 'applications.view', kind: 'tab', group: 'Membership', label: 'Registrations', help: 'Membership applications from the website.' },
  { id: 'members.view', kind: 'tab', group: 'Membership', label: 'All members', help: 'The central member database (every ministry).' },
  { id: 'ministries.view', kind: 'tab', group: 'Ministries', label: 'All ministries', help: 'Every ministry workspace and dashboard.' },
  { id: 'ministry.lead', kind: 'tab', group: 'Ministries', label: 'My ministries', help: 'Dashboards, members and events of the ministries on their account only.' },
  { id: 'events.view', kind: 'tab', group: 'Events', label: 'Events and programmes', help: 'Church calendar, programmes and tasks.' },
  { id: 'documents.view', kind: 'tab', group: 'Documents', label: 'Documents', help: 'The document repository (not confidential files).' },
  { id: 'finance.view', kind: 'tab', group: 'Finance', label: 'Finance', help: 'Income, deposits, expenses, journal and finance reports.' },
  { id: 'banking.record', kind: 'action', group: 'Finance', label: 'Record bank deposits and payments', help: 'Capture a bank deposit or payment with a photo of the slip. Sees the slips they recorded.' },
  { id: 'ministry.finance', kind: 'action', group: 'Finance', label: 'See own ministry money', help: 'Fund balance and bank slips of the ministries this person leads (chairperson or ministry treasurer).' },
  { id: 'reports.view', kind: 'tab', group: 'Reports', label: 'Reports', help: 'Membership, ministry and event reports (finance reports need finance access).' },
  { id: 'audit.view', kind: 'tab', group: 'Administration', label: 'Activity log', help: 'Who did what, when.' },
  { id: 'users.view', kind: 'tab', group: 'Administration', label: 'Users and access', help: 'Accounts, roles and ministry access.' },
  { id: 'settings.view', kind: 'tab', group: 'Administration', label: 'Settings', help: 'Church profile, categories and rules.' },
  { id: 'applications.review', kind: 'action', group: 'Membership', label: 'Review registrations', help: 'Approve, link to an existing member or decline applications.' },
  { id: 'members.edit', kind: 'action', group: 'Membership', label: 'Add and update members', help: 'Create and edit member records and family links.' },
  { id: 'members.sensitive', kind: 'action', group: 'Membership', label: 'See sensitive details', help: 'Children\'s contact details and dates of birth, and pastoral notes.' },
  { id: 'ministries.manage', kind: 'action', group: 'Ministries', label: 'Set up ministries', help: 'Create ministries and appoint leaders.' },
  { id: 'ministry.members', kind: 'action', group: 'Ministries', label: 'Manage ministry members', help: 'Add and remove members in the ministries they can see.' },
  { id: 'events.edit', kind: 'action', group: 'Events', label: 'Manage church-wide events', help: 'Create and change any event; ministry leaders manage their own ministry\'s events.' },
  { id: 'documents.edit', kind: 'action', group: 'Documents', label: 'Upload documents', help: 'Upload and update documents they can see.' },
  { id: 'documents.confidential', kind: 'action', group: 'Documents', label: 'Confidential documents', help: 'Open and manage documents marked confidential.' },
  { id: 'income.record', kind: 'action', group: 'Finance', label: 'Record income', help: 'Capture offerings, tithes and other income.' },
  { id: 'deposits.record', kind: 'action', group: 'Finance', label: 'Record bank deposits', help: 'Deposits with proof, linked to collections.' },
  { id: 'expenses.request', kind: 'action', group: 'Finance', label: 'Request expenses', help: 'Submit expense requests with receipts (sees only their own unless they have finance access).' },
  { id: 'expenses.approve', kind: 'action', group: 'Finance', label: 'Approve expenses', help: 'Review, approve or reject expense requests (never their own).' },
  { id: 'expenses.pay', kind: 'action', group: 'Finance', label: 'Pay approved expenses', help: 'Mark approved expenses paid.' },
  { id: 'finance.reconcile', kind: 'action', group: 'Finance', label: 'Reconcile and adjust', help: 'Reconcile deposits against the bank statement, reverse entries, budgets and chart of accounts.' },
  { id: 'users.manage', kind: 'action', group: 'Administration', label: 'Manage users', help: 'Invite people, set roles and ministry access, suspend accounts.' },
  { id: 'profiles.manage', kind: 'action', group: 'Administration', label: 'Edit roles', help: 'Change what each role may do.' },
  { id: 'settings.manage', kind: 'action', group: 'Administration', label: 'Change settings', help: 'Church profile, categories, age groups, bank accounts.' },
  { id: 'data.erase', kind: 'action', group: 'Administration', label: 'Delete records', help: 'Delete records (POPIA requests, mistakes). Finance entries are reversed, not deleted.' },
];
const ALL_PERMS = PERM_CATALOG.map(p => p.id);
const FINANCE_PERMS = ['finance.view', 'income.record', 'deposits.record', 'expenses.approve', 'expenses.pay', 'finance.reconcile', 'banking.record', 'ministry.finance'];
/** Holding any of these means the account must use an authenticator app. */
const PRIVILEGED_PERMS = ['users.manage', 'profiles.manage', 'settings.manage', 'data.erase', 'finance.view', 'members.sensitive'];

const BUILTIN_PROFILES = [
  { id: 'administrator', name: 'System Administrator', description: 'Users, roles, settings and all church records. No finance unless a finance role is added too.',
    perms: ALL_PERMS.filter(p => FINANCE_PERMS.indexOf(p) === -1), locked: true },
  { id: 'pastor', name: 'Senior Pastor', description: 'Church-wide oversight: every ministry, member, event, report and the finance overview, with approvals.',
    perms: ['dashboard.view', 'applications.view', 'members.view', 'ministries.view', 'ministry.lead', 'events.view', 'documents.view', 'finance.view', 'reports.view', 'audit.view',
      'applications.review', 'members.edit', 'members.sensitive', 'ministries.manage', 'ministry.members', 'events.edit', 'documents.edit', 'documents.confidential', 'expenses.request', 'expenses.approve'] },
  { id: 'leadership', name: 'Church Leadership', description: 'Management information, members, ministries, events and reports. Approves expenses; finance figures read-only.',
    perms: ['dashboard.view', 'applications.view', 'members.view', 'ministries.view', 'events.view', 'documents.view', 'finance.view', 'reports.view',
      'members.edit', 'ministry.members', 'events.edit', 'documents.edit', 'expenses.request', 'expenses.approve'] },
  { id: 'treasurer', name: 'Treasurer', description: 'Finance dashboard, income, deposits, expenses, reconciliation and finance reports.',
    perms: ['dashboard.view', 'finance.view', 'reports.view', 'events.view', 'documents.view', 'income.record', 'deposits.record', 'banking.record', 'expenses.request', 'expenses.approve', 'expenses.pay', 'finance.reconcile', 'documents.edit'] },
  { id: 'finance_officer', name: 'Finance Officer', description: 'Captures income and deposits and processes payments. Cannot approve expenses.',
    perms: ['dashboard.view', 'finance.view', 'reports.view', 'income.record', 'deposits.record', 'banking.record', 'expenses.request', 'expenses.pay', 'documents.edit', 'documents.view'] },
  { id: 'ministry_leader', name: 'Ministry Leader / Chairperson', description: 'Dashboard, members, events and the money (fund balance and bank slips) of their own ministries only. Can request expenses.',
    perms: ['dashboard.view', 'ministry.lead', 'ministry.members', 'ministry.finance', 'events.view', 'documents.view', 'documents.edit', 'reports.view', 'expenses.request'] },
  { id: 'ministry_treasurer', name: 'Ministry Treasurer', description: 'Records bank deposits and payments with slips, and sees the fund balance and slips of their own ministries. Can request expenses (claims).',
    perms: ['dashboard.view', 'ministry.finance', 'banking.record', 'expenses.request', 'reports.view'] },
  { id: 'deposit_recorder', name: 'Offering Counter / Deposit Recorder', description: 'Records the bank deposits they make (date, amount, who deposited, slip photo). Sees only the slips they recorded.',
    perms: ['dashboard.view', 'banking.record'] },
  { id: 'ministry_assistant', name: 'Ministry Assistant', description: 'Views their ministries\' dashboard, members and events. No changes to membership.',
    perms: ['dashboard.view', 'ministry.lead', 'events.view', 'documents.view'] },
  { id: 'registrations', name: 'Registration Administrator', description: 'Reviews online membership applications and keeps member records up to date.',
    perms: ['dashboard.view', 'applications.view', 'members.view', 'applications.review', 'members.edit'] },
  { id: 'readonly', name: 'Read-only', description: 'Looks at members, ministries, events and reports. No finance, no changes.',
    perms: ['dashboard.view', 'members.view', 'ministries.view', 'events.view', 'documents.view', 'reports.view'] },
];
const ROLE_DEFAULT_PROFILE = { ADMIN: 'administrator', MANAGEMENT: 'leadership', FINANCE: 'treasurer', OPERATIONS: 'ministry_leader' };

let PROFILE_CACHE_ = null;
function profiles_() {
  if (PROFILE_CACHE_) return PROFILE_CACHE_;
  const stored = {};
  readTable_('AccessProfiles').forEach(r => { stored[r.ProfileID] = r; });
  const list = BUILTIN_PROFILES.map(b => {
    const r = stored[b.id];
    return { id: b.id, name: r && !b.locked ? r.Name : b.name, description: r && !b.locked ? r.Description : b.description,
      perms: r && !b.locked ? cleanPerms_(r.Permissions) : b.perms.slice(), builtIn: true, locked: !!b.locked };
  });
  Object.keys(stored).filter(id => !BUILTIN_PROFILES.some(b => b.id === id)).forEach(id => {
    const r = stored[id];
    list.push({ id, name: r.Name, description: r.Description, perms: cleanPerms_(r.Permissions), builtIn: false, locked: false });
  });
  PROFILE_CACHE_ = list;
  return list;
}
function cleanPerms_(v) { return (Array.isArray(v) ? v : String(v || '').split(',')).map(x => String(x).trim()).filter(x => ALL_PERMS.indexOf(x) !== -1); }
function profileIdsOf_(u) {
  const ids = String((u && u.Profiles) || '').split(',').map(s => s.trim()).filter(Boolean);
  if (ids.length) return ids;
  const d = ROLE_DEFAULT_PROFILE[roleOf_(u)];
  return d ? [d] : [];
}

function roleOf_(u) {
  const r = String((u && u.Role) || '');
  if (LEGACY_ROLES[r]) return LEGACY_ROLES[r];
  return ALL_ROLES.indexOf(r) !== -1 ? r : 'MEMBER';
}
function isStaff_(u) { return STAFF_ROLES.indexOf(roleOf_(u)) !== -1; }
/** Effective permissions: super admin has everything; clients never hold staff permissions. */
function permissionsOf_(u) {
  if (!u) return [];
  if (u.__perms) return u.__perms;
  let out = [];
  if (roleOf_(u) === 'SUPER_ADMIN') {
    // the technical owner gets everything except finance; finance comes only from a finance role on the account
    const ids = profileIdsOf_(u), seen = {};
    profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
    out = ALL_PERMS.filter(x => FINANCE_PERMS.indexOf(x) === -1 || seen[x]);
  } else if (isStaff_(u)) {
    const ids = profileIdsOf_(u), seen = {};
    profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
    out = ALL_PERMS.filter(x => seen[x]);
  }
  try { Object.defineProperty(u, '__perms', { value: out, enumerable: false, configurable: true }); } catch (e) { /* frozen object */ }
  return out;
}
/** Ministries a leader or assistant may see (from their account). Empty for everyone else. */
function ministriesOf_(u) { return String((u && u.Ministries) || '').split(',').map(x => x.trim()).filter(Boolean); }
function can_(u, perm) { return permissionsOf_(u).indexOf(perm) !== -1; }
function needsMfa_(u) { if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return false; return roleOf_(u) === 'SUPER_ADMIN' || permissionsOf_(u).some(p => PRIVILEGED_PERMS.indexOf(p) !== -1); }
/** Account tier stored in Users.Role for staff, derived from what their profiles allow (used for labels and older code paths). */
function tierFor_(perms) {
  if (perms.indexOf('users.manage') !== -1 && perms.indexOf('data.erase') !== -1) return 'ADMIN';
  if (perms.indexOf('users.manage') !== -1 || perms.indexOf('members.view') !== -1 && perms.indexOf('ministries.view') !== -1) return 'MANAGEMENT';
  if (perms.indexOf('finance.view') !== -1) return 'FINANCE';
  return 'OPERATIONS';
}
function permsOfProfiles_(ids) {
  const seen = {};
  profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
  return ALL_PERMS.filter(x => seen[x]);
}
/** Staff holding a permission (for notifications). */
function staffWith_(perm) { return readTable_('Users').filter(u => u.Status !== 'disabled' && isStaff_(u) && can_(u, perm)); }

/** Signed-in user holding a permission. Privileged sessions must have passed MFA. */
function requirePerm_(token, perm) {
  const user = requireUser_(token);
  if (!can_(user, perm)) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}
/** Back-compat for older call sites: any of the listed permissions. */
function requireAnyPerm_(token, perms) {
  const user = requireUser_(token);
  if (!perms.some(p => can_(user, p))) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}

/* =====================================================================
 * Byte helpers (Apps Script has no TextEncoder / crypto.getRandomValues)
 * ===================================================================== */

function utf8_(s) { const b = unescape(encodeURIComponent(String(s))); const out = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i); return out; }
function utf8Decode_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return decodeURIComponent(escape(s)); }
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64_(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < bytes.length ? B64[(n >> 6) & 63] : '=') + (i + 2 < bytes.length ? B64[n & 63] : '=');
  }
  return s;
}
function unb64_(s) {
  s = String(s).replace(/[^A-Za-z0-9+/]/g, '');
  const out = [];
  for (let i = 0; i < s.length; i += 4) {
    const n = (B64.indexOf(s[i]) << 18) | (B64.indexOf(s[i + 1]) << 12) | ((B64.indexOf(s[i + 2]) & 63) << 6) | (B64.indexOf(s[i + 3]) & 63);
    out.push((n >> 16) & 255); if (s[i + 2]) out.push((n >> 8) & 255); if (s[i + 3]) out.push(n & 255);
  }
  return new Uint8Array(out);
}
function hex_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += ('0' + (bytes[i] & 255).toString(16)).slice(-2); return s; }
/** Cryptographically secure random bytes: SHA-256 over server-generated random UUIDs (v4, SecureRandom-backed). */
function randomBytes_(n) {
  const out = new Uint8Array(n);
  let filled = 0;
  while (filled < n) {
    const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid() + filled);
    for (let i = 0; i < d.length && filled < n; i++) out[filled++] = d[i] & 255;
  }
  return out;
}
function randomToken_() { return hex_(randomBytes_(32)); }
/** Uniform random integer in [0, max) without modulo bias. */
function randomInt_(max) {
  const limit = Math.floor(4294967296 / max) * max;
  for (;;) { const b = randomBytes_(4); const v = ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3]; if (v < limit) return v % max; }
}
function constantTimeEqual_(a, b) {
  a = String(a); b = String(b);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

/* =====================================================================
 * Passwords: Argon2id (RFC 9106), OWASP minimum parameters m=19 MiB, t=2, p=1.
 * The private pepper (Script Properties) is passed as the Argon2 secret key.
 * Older iterated-SHA-256 hashes still verify and are upgraded on the next successful sign-in.
 * ===================================================================== */

const ARGON = { m: 19456, t: 2, p: 1, dkLen: 32 };

function argonHash_(password, saltBytes, usePepper) {
  const opts = { t: ARGON.t, m: ARGON.m, p: ARGON.p, dkLen: ARGON.dkLen };
  if (usePepper) opts.key = utf8_(pepper_());
  return KCMCrypto.argon2id(utf8_(password), saltBytes, opts);
}
/** Returns the PHC-format string stored in Users.PasswordHash; Users.PasswordSalt holds the scheme marker. */
function newPasswordHash_(password) {
  const salt = randomBytes_(16);
  return { hash: `$argon2id$v=19$m=${ARGON.m},t=${ARGON.t},p=${ARGON.p}$${b64_(salt).replace(/=+$/, '')}$${b64_(argonHash_(password, salt, true)).replace(/=+$/, '')}`, scheme: 'argon2id' };
}
/** true / false. Supports argon2id (peppered), argon2id-np (built-in test admin, no pepper) and the legacy scheme. */
function verifyPassword_(user, password) {
  const stored = String(user.PasswordHash || ''), scheme = String(user.PasswordSalt || '');
  if (!stored) return false;
  if (stored.indexOf('$argon2id$') === 0) {
    const parts = stored.split('$'); // ['', 'argon2id', 'v=19', 'm=..,t=..,p=..', salt, hash]
    const params = {}; parts[3].split(',').forEach(kv => { const [k, v] = kv.split('='); params[k] = Number(v); });
    const opts = { t: params.t, m: params.m, p: params.p, dkLen: 32 };
    if (scheme !== 'argon2id-np') opts.key = utf8_(pepper_());
    const out = KCMCrypto.argon2id(utf8_(password), unb64_(parts[4]), opts);
    return constantTimeEqual_(b64_(out).replace(/=+$/, ''), parts[5]);
  }
  return constantTimeEqual_(legacyHashPassword_(password, scheme), stored); // pre-1.4 scheme
}
function legacyHashPassword_(password, salt) {
  let h = salt + ':' + password + ':' + (String(salt).indexOf('np:') === 0 ? '' : pepper_());
  for (let i = 0; i < 1000; i++) h = hash_(h + ':' + salt);
  return h;
}

/* =====================================================================
 * Application-level encryption: AES-256-GCM with versioned keys (rotation-ready).
 * Format: "v<keyVersion>:<base64(iv[12] | ciphertext+tag)>". Keys: Script Properties DATA_KEY_V<n>.
 * ===================================================================== */

function dataKey_(version) {
  const props = PropertiesService.getScriptProperties();
  let v = version || Number(props.getProperty('DATA_KEY_VERSION') || 0);
  if (!v) { v = 1; props.setProperty('DATA_KEY_V1', b64_(randomBytes_(32))); props.setProperty('DATA_KEY_VERSION', '1'); }
  const k = props.getProperty('DATA_KEY_V' + v);
  if (!k) throw new Error('Missing data key v' + v);
  return { version: v, key: unb64_(k) };
}
function encrypt_(plain) {
  const { version, key } = dataKey_();
  const iv = randomBytes_(12);
  const ct = KCMCrypto.gcm(key, iv).encrypt(utf8_(plain));
  const buf = new Uint8Array(12 + ct.length); buf.set(iv, 0); buf.set(ct, 12);
  return 'v' + version + ':' + b64_(buf);
}
function decrypt_(blob) {
  const m = String(blob || '').match(/^v(\d+):(.+)$/);
  if (!m) throw new Error('Bad ciphertext');
  const { key } = dataKey_(Number(m[1]));
  const buf = unb64_(m[2]);
  return utf8Decode_(KCMCrypto.gcm(key, buf.slice(0, 12)).decrypt(buf.slice(12)));
}
/** Creates a new key version and re-encrypts stored secrets. Old key versions are kept so old backups stay readable. */
function rotateDataKey_() {
  const props = PropertiesService.getScriptProperties();
  const next = Number(props.getProperty('DATA_KEY_VERSION') || 1) + 1;
  props.setProperty('DATA_KEY_V' + next, b64_(randomBytes_(32)));
  const col = TABS.Users.indexOf('MfaSecret');
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const plain = rows.map((r, i) => (i > 0 && r[col] ? decrypt_(r[col]) : null)); // decrypt with old versions first
    props.setProperty('DATA_KEY_VERSION', String(next));
    plain.forEach((p, i) => { if (p) sh.getRange(i + 1, col + 1).setValue(encrypt_(p)); });
  });
  return next;
}

/* =====================================================================
 * TOTP multi-factor authentication (RFC 6238, 30 s, 6 digits, SHA-1 for authenticator-app compatibility)
 * ===================================================================== */

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32_(bytes) { let bits = '', s = ''; bytes.forEach(b => { bits += ('00000000' + b.toString(2)).slice(-8); }); for (let i = 0; i + 5 <= bits.length; i += 5) s += B32[parseInt(bits.substr(i, 5), 2)]; return s; }
function unbase32_(s) { let bits = ''; String(s).toUpperCase().replace(/[^A-Z2-7]/g, '').split('').forEach(c => { bits += ('00000' + B32.indexOf(c).toString(2)).slice(-5); }); const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.substr(i, 8), 2)); return new Uint8Array(out); }
function totpAt_(secretB32, step) {
  const msg = new Uint8Array(8);
  let x = step; for (let i = 7; i >= 0; i--) { msg[i] = x & 255; x = Math.floor(x / 256); }
  const h = KCMCrypto.hmac(KCMCrypto.sha1, unbase32_(secretB32), msg);
  const o = h[19] & 15;
  return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000).padStart(6, '0');
}
/** Accepts the current code ±1 step (clock drift) and refuses a code that was already used (replay). */
function verifyTotp_(email, secretB32, code) {
  code = String(code || '').replace(/\D/g, '');
  if (code.length !== 6) return false;
  const now = Math.floor(Date.now() / 30000);
  const cache = CacheService.getScriptCache();
  const last = Number(cache.get('totp-last:' + email) || 0);
  for (let d = -1; d <= 1; d++) {
    const step = now + d;
    if (step <= last) continue;
    if (constantTimeEqual_(totpAt_(secretB32, step), code)) { cache.put('totp-last:' + email, String(step), 300); return true; }
  }
  return false;
}

/* =====================================================================
 * Login completion: every sign-in method (password, email code, Google, password reset) ends here,
 * so the MFA requirement cannot be bypassed by choosing a different method.
 * ===================================================================== */

function finishLogin_(email, opts) {
  const user = upsertUser_(email, opts);
  if (!opts.registering) accessGate_(user);
  if (!needsMfa_(user)) return startSession_(email, Object.assign({}, opts, { mfa: false }));
  const challenge = randomToken_();
  const enrolled = !!user.MfaSecret;
  const state = { email, provider: opts.provider || '', stage: enrolled ? 'verify' : 'setup', attempts: 0 };
  let out = { mfa: state.stage, challenge };
  if (!enrolled) {
    state.secret = base32_(randomBytes_(20));
    const label = encodeURIComponent(APP.name + ':' + email);
    out = Object.assign(out, { secret: state.secret, otpauth: `otpauth://totp/${label}?secret=${state.secret}&issuer=${encodeURIComponent(APP.name)}&period=30&digits=6` });
  }
  CacheService.getScriptCache().put('mfa:' + hash_(challenge), JSON.stringify(state), 600);
  log_(email, 'mfa_challenge', email, state.stage);
  return out;
}

function mfaState_(challenge) {
  const key = 'mfa:' + hash_(String(challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This sign-in step has expired. Please sign in again.', 'auth');
  const st = JSON.parse(raw);
  st.attempts++;
  if (st.attempts > 5) { CacheService.getScriptCache().remove(key); throw userError_('Too many wrong codes. Please sign in again.', 'auth'); }
  CacheService.getScriptCache().put(key, JSON.stringify(st), 600);
  return { key, st };
}

/** Second step for enrolled users: 6-digit authenticator code or a one-time recovery code. */
function mfaVerify_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'verify') throw userError_('Please finish setting up your authenticator app.');
  const user = findUser_(st.email);
  if (!user || !user.MfaSecret) throw userError_('Please sign in again.', 'auth');
  let ok = false, usedRecovery = false;
  if (b.recoveryCode) {
    const codes = JSON.parse(user.RecoveryCodes || '[]');
    const h = hash_(String(b.recoveryCode).replace(/[^A-Za-z0-9]/g, '').toUpperCase() + ':' + st.email);
    const idx = codes.indexOf(h);
    if (idx !== -1) { codes.splice(idx, 1); setUserFields_(st.email, { RecoveryCodes: JSON.stringify(codes) }); ok = true; usedRecovery = true; }
  } else {
    ok = verifyTotp_(st.email, decrypt_(user.MfaSecret), b.code);
  }
  if (!ok) { log_(st.email, 'mfa_failed', st.email, ''); throw userError_('That code is not right. Check the time on your phone and try the newest code.'); }
  CacheService.getScriptCache().remove(key);
  if (usedRecovery) log_(st.email, 'mfa_recovery_code_used', st.email, '');
  return startSession_(st.email, { provider: st.provider, mfa: true });
}

/** First-time setup: the user scanned the QR code / typed the key and confirms with a current code. */
function mfaSetupConfirm_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'setup' || !st.secret) throw userError_('Please sign in again.', 'auth');
  if (!verifyTotp_(st.email, st.secret, b.code)) throw userError_('That code is not right. Make sure you added the key to your authenticator app and use the newest code.');
  const recovery = [], hashes = [];
  for (let i = 0; i < 8; i++) {
    let c = ''; for (let j = 0; j < 10; j++) c += 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt_(32)];
    recovery.push(c.slice(0, 5) + '-' + c.slice(5)); hashes.push(hash_(c + ':' + st.email));
  }
  setUserFields_(st.email, { MfaSecret: encrypt_(st.secret), MfaEnabledAt: new Date(), RecoveryCodes: JSON.stringify(hashes) });
  CacheService.getScriptCache().remove(key);
  log_(st.email, 'mfa_enabled', st.email, '');
  return Object.assign(startSession_(st.email, { provider: st.provider, mfa: true }), { recoveryCodes: recovery });
}

/** Admins can reset another person's authenticator (lost phone). Never their own, and admins cannot reset the super admin. */
function resetUserMfa_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  if (email === actor.Email) throw userError_('You cannot reset your own authenticator. Ask another administrator.');
  const target = findUser_(email);
  if (!target) throw userError_('User not found.');
  if (roleOf_(target) === 'SUPER_ADMIN') throw userError_('Only the super admin can reset this account.');
  setUserFields_(email, { MfaSecret: '', MfaEnabledAt: '', RecoveryCodes: '' });
  revokeSessions_(email);
  log_(actor.Email, 'mfa_reset', email, '');
  return { reset: true };
}

function revokeSessions_(email) {
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === email) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
}

/* ======================= Core.gs ======================= */
/**
 * M-Tech Business Solutions — Operations Centre backend (Google Apps Script + Google Sheets)
 * ------------------------------------------------------------------------------------------
 * The Google Sheet this script is attached to is the database (one tab per table, created by setup()).
 * Deploy as a Web app (Execute as: Me · Who has access: Anyone) and put the /exec URL in the website
 * setting Site:ApiUrl. Full steps: backend/SETUP.md.
 *
 * Files (paste dist/MTech-Backend.gs, which combines them in this order):
 *   Vendor.gs (audited crypto library) · Security.gs · Core.gs (this) · Church.gs (church modules) · Seed.gs · Files.gs
 *
 * Security
 *  - No secrets in these files. Keys, pepper and settings live in Script Properties / the Settings tab.
 *  - Passwords: Argon2id. Accounts that can manage users, verify payments, change settings or delete
 *    records must use an authenticator app (TOTP). Sessions: random token, only its SHA-256 hash is stored.
 *  - Every protected action checks a permission on the server (PERM_CATALOG in Security.gs).
 *  - Sheet text is sanitised against formula injection (safe_).
 */

const APP = {
  name: 'The Blood of Jesus Family Church',
  short: 'BJFC',
  version: '1.0.0',
  sessionDays: 7,
  privilegedSessionHours: 12,
  codeMinutes: 15,
};

/** Every tab and its columns. Columns may be appended in later versions, never reordered. */
const TABS = {
  Users: ['Email', 'Name', 'Role', 'Status', 'Provider', 'Picture', 'Created', 'LastLogin', 'InvitedBy', 'PasswordHash', 'PasswordSalt', 'MfaSecret', 'MfaEnabledAt', 'RecoveryCodes',
    'Username', 'JobTitle', 'Profiles', 'MustChangePassword', 'Ministries', 'MemberID'],
  AccessProfiles: ['ProfileID', 'Name', 'Description', 'Permissions', 'Updated', 'UpdatedBy'],
  Applications: ['AppID', 'Created', 'Status', 'FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'SpouseName',
    'Children', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'MinistryInterests', 'SupportInterests',
    'Consent', 'ConsentAt', 'Source', 'ReviewedBy', 'ReviewedAt', 'ReviewNote', 'MemberID', 'Updated', 'Demo'],
  Members: ['MemberID', 'Created', 'FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'Education', 'Qualification',
    'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'SupportInterests', 'Status', 'Joined', 'Notes', 'PastoralNotes', 'Consent', 'AppID', 'Updated', 'Demo'],
  FamilyLinks: ['LinkID', 'Created', 'MemberID', 'RelatedID', 'Relation', 'Notes', 'Demo'],
  Ministries: ['MinistryID', 'Created', 'Name', 'Description', 'Leader', 'MinAge', 'MaxAge', 'Status', 'Color', 'Updated', 'Demo'],
  MinistryMembers: ['LinkID', 'Created', 'MinistryID', 'MemberID', 'Role', 'Status', 'Joined', 'Left', 'Updated', 'Demo'],
  Income: ['IncomeID', 'Created', 'Date', 'Category', 'Amount', 'Method', 'Service', 'EventID', 'MemberID', 'Description', 'Status', 'DepositID', 'CapturedBy', 'Reverses', 'Updated', 'Demo'],
  BankTransactions: ['TxID', 'Created', 'Date', 'Direction', 'Type', 'MinistryID', 'Amount', 'Rejected', 'Counted', 'RejectNote', 'DepositedBy', 'Reference', 'Description', 'BankAccount', 'ProofFileID', 'ProofName', 'ProofUploadedAt', 'Status', 'RecordedBy', 'VerifiedBy', 'VerifiedAt', 'QueryNote', 'JournalID', 'Demo'],
  Deposits: ['DepositID', 'Created', 'Date', 'BankAccount', 'Amount', 'Reference', 'IncomeIDs', 'Status', 'ProofFileID', 'ProofName', 'StatementDate', 'StatementAmount',
    'ReconciledBy', 'ReconciledAt', 'Notes', 'RecordedBy', 'Updated', 'Demo'],
  Expenses: ['ExpenseID', 'Created', 'Date', 'Category', 'Description', 'Amount', 'Requester', 'MinistryID', 'EventID', 'BudgetRef', 'Status', 'SubmittedAt', 'ReviewedBy',
    'ApprovedBy', 'ApprovedAt', 'RejectReason', 'PaidBy', 'PaidAt', 'PayMethod', 'PayRef', 'ReceiptFileID', 'ReceiptName', 'Notes', 'Updated', 'Demo'],
  Journal: ['EntryID', 'Created', 'Date', 'Source', 'Description', 'Lines', 'Debit', 'Credit', 'Status', 'Reverses', 'ReversedBy', 'PostedBy', 'Demo'],
  Accounts: ['Code', 'Created', 'Name', 'Type', 'Category', 'Status', 'Demo'],
  Budgets: ['BudgetID', 'Created', 'Year', 'Category', 'MinistryID', 'Amount', 'Notes', 'Updated', 'Demo'],
  Events: ['EventID', 'Created', 'Title', 'Category', 'MinistryID', 'Coordinator', 'Start', 'End', 'Time', 'Venue', 'Status', 'Description', 'Budget', 'Updated', 'Demo'],
  Tasks: ['TaskID', 'Created', 'EventID', 'Title', 'Owner', 'Due', 'Priority', 'Status', 'Notes', 'Completed', 'CreatedBy', 'Demo'],
  Documents: ['DocID', 'Created', 'Title', 'Category', 'LinkType', 'LinkID', 'FileID', 'FileName', 'Mime', 'Size', 'Version', 'Confidential', 'Owner', 'UploadedBy', 'Notes', 'Updated', 'Demo'],
  Settings: ['Key', 'Value', 'Updated', 'UpdatedBy'],
  Counters: ['Prefix', 'Next'],
  Activity: ['Time', 'Actor', 'Action', 'Target', 'Details'],
  Sessions: ['TokenHash', 'Email', 'Created', 'Expires', 'MFA'],
  Codes: ['Email', 'CodeHash', 'Expires', 'Attempts'],
};

/* =====================================================================
 * Web entry points
 * ===================================================================== */

function doGet() {
  return json_({ ok: true, data: { name: APP.name, version: APP.version } });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Bad request' });
  }
  return json_(handle_(body));
}

/** Runs one action. Also used directly by the local test server and the browser demo. */
function handle_(body) {
  const action = String(body.action || '');
  const handler = ACTIONS[action];
  if (!handler) return { ok: false, error: 'Unknown action' };
  try {
    PROFILE_CACHE_ = null; TABLE_CACHE_ = {}; TV_ = null; TOUCHED_ = {}; NAMES_ = null; COLORS_ = null; if (typeof SETTINGS_CACHE_ !== "undefined") SETTINGS_CACHE_ = null;
    return { ok: true, data: handler(body) };
  } catch (err) {
    const msg = err && err.userMessage ? err.userMessage : 'Something went wrong. Please try again.';
    if (!(err && err.userMessage)) console.error(action, err && err.stack || err);
    return { ok: false, error: msg, code: err && err.code || 'error' };
  }
}

const ACTIONS = {
  // public
  ping: () => ({ name: APP.name, version: APP.version, demo: typeof BROWSER_DEMO_ !== 'undefined' && !!BROWSER_DEMO_ }),
  signIn: signIn_,
  requestCode: requestCode_,
  resetPassword: resetPassword_,
  setFirstPassword: setFirstPassword_,
  mfaVerify: mfaVerify_,
  mfaSetupConfirm: mfaSetupConfirm_,
  submitRegistration: b => submitRegistration_(b),
  publicLists: () => publicLists_(),
  // signed in
  me: b => meSummary_(requireUser_(b.token)),
  // one call when the app opens: who I am, the settings and the dashboard (saves two round trips)
  boot: b => ({ me: meSummary_(requireUser_(b.token)), settings: getSettings_(b), dashboard: dashboard_(b), version: APP.version }),
  signOut: signOut_,
  changeMyPassword: changeMyPassword_,
  // team & access
  listUsers: listUsers_,
  saveUser: saveUser_,
  listProfiles: listProfiles_,
  saveProfile: saveProfile_,
  deleteProfile: deleteProfile_,
  resetUserMfa: resetUserMfa_,
  activity: activity_,
};

/** What the signed-in person may see: who they are, their permissions, and the names of staff (for owner pickers). */
function meSummary_(u) {
  const staff = readTable_('Users').filter(x => isStaff_(x) && x.Status !== 'disabled').map(x => ({ email: x.Email, name: x.Name || x.Email }));
  return Object.assign(publicUser_(u), { staff });
}

/** What the browser may know about a user. Never includes hashes, secrets or recovery codes. */
function publicUser_(u) {
  return { email: u.Email, name: u.Name || '', username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), isStaff: isStaff_(u),
    permissions: permissionsOf_(u), profiles: isStaff_(u) ? profileIdsOf_(u) : [], ministries: ministriesOf_(u), mfaRequired: needsMfa_(u), mfaEnabled: !!u.MfaSecret };
}

/** Who may open a session. */
function accessGate_(user) {
  if (user.Status === 'disabled') throw userError_('This account has been disabled. Please contact your administrator.');
  if (!isStaff_(user) && roleOf_(user) !== 'MEMBER') throw userError_('This account cannot sign in.');
}

/** Creates the account row if needed (owner = super admin) and records the sign-in time. Never creates accounts for strangers. */
function upsertUser_(email, opts) {
  opts = opts || {};
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let result = null;
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    const now = new Date();
    if (idx === -1) {
      if (email !== owner && !opts.allowCreate) throw userError_('There is no account for this email. Ask your administrator.');
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: safe_(opts.name || ''), 2: email === owner ? 'SUPER_ADMIN' : (opts.role || 'MEMBER'), 3: 'active', 4: opts.provider || '', 6: now, 7: now });
      sh.appendRow(row);
      result = rowToObj_(TABS.Users, row);
    } else {
      const r = rows[idx];
      if (email === owner && roleOf_({ Role: r[2] }) !== 'SUPER_ADMIN') { r[2] = 'SUPER_ADMIN'; sh.getRange(idx + 1, 3).setValue('SUPER_ADMIN'); }
      sh.getRange(idx + 1, 8).setValue(now);
      if (opts.provider && !r[4]) sh.getRange(idx + 1, 5).setValue(opts.provider);
      result = rowToObj_(TABS.Users, r);
    }
  });
  TABLE_CACHE_ = {};
  return result;
}

function sendMail_(to, subject, html, opts) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return true;
  opts = opts || {};
  try {
    const company = setting_('company_name') || APP.name;
    MailApp.sendEmail(Object.assign({
      to, subject, name: company,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">${html}
        ${opts.raw ? '' : `<hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0"><p style="font-size:12px;color:#64748b">${esc_(company)}${setting_('company_email') ? ' · ' + esc_(setting_('company_email')) : ''}</p>`}</div>`,
    }, opts.attachments ? { attachments: opts.attachments } : {}, opts.replyTo ? { replyTo: opts.replyTo } : {}));
    return true;
  } catch (e) { console.error('Mail failed', to, e); return false; }
}

function siteUrl_(path) { return String(prop_('SITE_URL') || 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church').replace(/\/$/, '') + (path || ''); }
function siteLink_(path, label) {
  return `<p><a href="${siteUrl_(path)}" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">${label}</a></p>`;
}
function day_(d) { if (!d) return 0; const t = new Date(d).getTime(); return isNaN(t) ? 0 : t; }
function ymd_(d) { const t = d ? new Date(d) : null; if (!t || isNaN(t.getTime())) return ''; return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }

/** Users.MustChangePassword and other per-field updates. */
function setUserFields_(email, fields) {
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx < 1) return;
    Object.keys(fields).forEach(k => { const c = TABS.Users.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(fields[k]); });
  });
  TABLE_CACHE_ = {};
}

function requestCode_(b) {
  const email = cleanEmail_(b.email);
  const cache = CacheService.getScriptCache();
  const key = 'code-rate:' + email;
  const count = Number(cache.get(key) || 0);
  if (count >= 5) throw userError_('Too many codes requested. Please wait 15 minutes and try again.');
  cache.put(key, String(count + 1), 15 * 60);

  const code = String(100000 + randomInt_(900000));
  withLock_(() => {
    const sh = sheet_('Codes');
    deleteRowsWhere_(sh, r => r[0] === email);
    sh.appendRow([email, hash_(code + ':' + email), new Date(Date.now() + APP.codeMinutes * 60000), 0]);
  });
  sendMail_(email, `Your ${APP.name} sign-in code: ${code}`,
    `<p>Hi,</p><p>Your sign-in code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p>
     <p>It expires in ${APP.codeMinutes} minutes. If you didn't ask for this code, you can ignore this email.</p>`);
  return { sent: true };
}

function verifyCodeOnly_(email, rawCode) {
  const code = String(rawCode || '').replace(/\D/g, '');
  let ok = false;
  withLock_(() => {
    const sh = sheet_('Codes');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (rows[i][0] !== email) continue;
      const expired = new Date(rows[i][2]).getTime() < Date.now();
      const attempts = Number(rows[i][3] || 0);
      if (expired || attempts >= 5) { sh.deleteRow(i + 1); break; }
      if (rows[i][1] === hash_(code + ':' + email)) { ok = true; sh.deleteRow(i + 1); }
      else sh.getRange(i + 1, 4).setValue(attempts + 1);
      break;
    }
  });
  if (!ok) throw userError_('That code is wrong or has expired. Please request a new one.');
}

/* ---------- passwords (hashing lives in Security.gs) ---------- */
function pepper_() {
  const props = PropertiesService.getScriptProperties();
  let p = props.getProperty('PASSWORD_PEPPER');
  if (!p) { p = randomToken_(); props.setProperty('PASSWORD_PEPPER', p); }
  return p;
}

function checkPassword_(password) {
  const pw = String(password || '');
  if (pw.length < 10 || pw.length > 128) throw userError_('Your password must be at least 10 characters.');
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw userError_('Use letters and at least one number in your password.');
  if (/^(password|kcm|admin|qwerty|123456)/i.test(pw)) throw userError_('Please choose a less common password.');
  return pw;
}

function setPassword_(email, password) {
  const h = newPasswordHash_(password);
  setUserFields_(email, { PasswordHash: h.hash, PasswordSalt: h.scheme });
}

function loginRateLimit_(email) {
  const cache = CacheService.getScriptCache();
  const key = 'login-rate:' + email;
  const n = Number(cache.get(key) || 0);
  if (n >= 8) throw userError_('Too many sign-in attempts. Please wait 15 minutes, or reset your password.');
  cache.put(key, String(n + 1), 15 * 60);
  // global brake against password spraying across many accounts (Apps Script cannot see client IPs)
  const g = 'login-global:' + Math.floor(Date.now() / 60000);
  const gn = Number(cache.get(g) || 0);
  if (gn >= 60) throw userError_('Sign-in is busy. Please try again in a minute.');
  cache.put(g, String(gn + 1), 120);
}

/** Turns what the person typed (email or username) into the account email, or '' if there is no such account. */
function loginEmail_(id) {
  const v = String(id || '').trim().toLowerCase().slice(0, 254);
  if (!v) return '';
  if (v.indexOf('@') !== -1) return cleanEmail_(v);
  const u = readTable_('Users').find(x => String(x.Username || '').toLowerCase() === v);
  return u ? u.Email : '';
}

function tempPasswordExpired_(u) { const t = day_(u.MustChangePassword); return !!t && t < Date.now(); }

/** Email-or-username + password sign-in. */
function signIn_(b) {
  const typed = String(b.email || b.login || '').trim().toLowerCase();
  if (!typed) throw userError_('Enter your email or username.');
  loginRateLimit_(typed);
  const email = loginEmail_(typed);
  const user = email ? findUser_(email) : null;
  const wrong = userError_('That email, username or password is incorrect. First time signing in? Use the temporary password your manager gave you, or "Forgot or set password".');
  const password = String(b.password || '').slice(0, 128);
  if (!user || !user.PasswordHash) { if (!user) argonHash_(password, randomBytes_(16), false); throw wrong; } // same work either way (timing)
  if (!verifyPassword_(user, password)) { log_(email, 'sign_in_failed', email, ''); throw wrong; }
  CacheService.getScriptCache().remove('login-rate:' + typed);
  if (String(user.PasswordHash).indexOf('$argon2id$') !== 0) { setPassword_(email, password); log_(email, 'password_rehashed', email, 'argon2id'); }
  if (user.MustChangePassword) {
    if (user.Status === 'disabled') accessGate_(user);
    if (tempPasswordExpired_(user)) throw userError_('Your temporary password has expired. Ask your manager to set a new one.');
    const challenge = randomToken_();
    CacheService.getScriptCache().put('pwchg:' + hash_(challenge), JSON.stringify({ email, attempts: 0 }), 600);
    return { mustChangePassword: true, challenge, name: String(user.Name || '').split(' ')[0] };
  }
  return finishLogin_(email, { provider: 'password' });
}

/** First sign-in with a temporary password: the person chooses their own password, then continues (authenticator if required). */
function setFirstPassword_(b) {
  const key = 'pwchg:' + hash_(String(b.challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This step has expired. Please sign in again with your temporary password.', 'auth');
  const st = JSON.parse(raw);
  const password = checkPassword_(b.password);
  const user = findUser_(st.email);
  if (!user || !user.MustChangePassword) throw userError_('Please sign in again.', 'auth');
  if (verifyPassword_(user, password)) throw userError_('Choose a new password, not the temporary one.');
  CacheService.getScriptCache().remove(key);
  setPassword_(st.email, password);
  setUserFields_(st.email, { MustChangePassword: '' });
  log_(st.email, 'password_changed', st.email, 'first sign-in');
  return finishLogin_(st.email, { provider: 'password' });
}

/** Signed in: change my own password. Needs the current one; other devices are signed out. */
function changeMyPassword_(b) {
  const user = requireUser_(b.token);
  if (!user.PasswordHash || !verifyPassword_(user, String(b.current || '').slice(0, 128))) {
    log_(user.Email, 'password_change_failed', user.Email, '');
    throw userError_('Your current password is not right.');
  }
  const password = checkPassword_(b.password);
  if (password === String(b.current)) throw userError_('Your new password must be different from the current one.');
  setPassword_(user.Email, password);
  setUserFields_(user.Email, { MustChangePassword: '' });
  const keep = hash_(String(b.token));
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === user.Email && rows[i][0] !== keep) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
  log_(user.Email, 'password_changed', user.Email, 'self-service');
  return { changed: true };
}

/** Forgot / first-time password: verify the emailed code, then save the new password and sign in. */
function resetPassword_(b) {
  const email = cleanEmail_(b.email);
  const password = checkPassword_(b.password);
  verifyCodeOnly_(email, b.code);
  if (!findUser_(email)) throw userError_('We couldn\'t find an account for that email. Ask your administrator to create one.');
  setPassword_(email, password);
  setUserFields_(email, { MustChangePassword: '' });
  revokeSessions_(email); // a password reset signs out every other device
  log_(email, 'password_set', email, '');
  return finishLogin_(email, { provider: 'password' });
}

/** Only called after every required factor has been checked (finishLogin_ in Security.gs, or registration). */
function startSession_(email, opts) {
  const user = findUser_(email) || upsertUser_(email, opts);
  const token = randomToken_();
  const ms = needsMfa_(user) ? APP.privilegedSessionHours * 3600000 : APP.sessionDays * 86400000;
  withLock_(() => {
    const sh = sheet_('Sessions');
    deleteRowsWhere_(sh, r => new Date(r[3]).getTime() < Date.now()); // tidy expired sessions
    sh.appendRow([hash_(token), email, new Date(), new Date(Date.now() + ms), opts.mfa ? 'yes' : '']);
  });
  log_(email, 'sign_in', email, (opts.provider || '') + (opts.mfa ? ' + MFA' : ''));
  return { token, user: publicUser_(user) };
}

function signOut_(b) {
  const h = hash_(String(b.token || ''));
  withLock_(() => deleteRowsWhere_(sheet_('Sessions'), r => r[0] === h));
  CacheService.getScriptCache().remove('sess:' + h);
  return { signedOut: true };
}

/** Signed-in user for a session token (throws if missing or expired). */
function requireUser_(token, allowPending) {
  if (!token) throw userError_('Please sign in.', 'auth');
  const h = hash_(String(token));
  const cache = CacheService.getScriptCache();
  let sess = cache.get('sess:' + h);
  if (!sess) {
    const rows = sheet_('Sessions').getDataRange().getValues();
    const row = rows.find((r, i) => i > 0 && r[0] === h && new Date(r[3]).getTime() > Date.now());
    if (!row) throw userError_('Your session has expired. Please sign in again.', 'auth');
    sess = row[1] + '|' + (row[4] === 'yes' ? 'mfa' : '') + '|' + new Date(row[3]).getTime();
    cache.put('sess:' + h, sess, 300);
  }
  const [email, mfa, expires] = sess.split('|');
  if (Number(expires) < Date.now()) throw userError_('Your session has expired. Please sign in again.', 'auth');
  const user = findUser_(email);
  if (!user || user.Status === 'disabled') throw userError_('Please sign in.', 'auth');
  // a session opened before the user became privileged (or without MFA) cannot use a privileged role
  if (needsMfa_(user) && mfa !== 'mfa') throw userError_('Please sign in again with your authenticator app.', 'auth');
  if (user.Status === 'pending' && !allowPending) accessGate_(user);
  return user;
}

function findUser_(email) {
  return readTable_('Users').find(u => u.Email === email) || null;
}

function listUsers_(b) {
  requirePerm_(b.token, 'users.view');
  return readTable_('Users').map(u => ({ email: u.Email, name: u.Name, username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), status: u.Status,
    provider: u.Provider, created: iso_(u.Created), lastLogin: iso_(u.LastLogin), invitedBy: u.InvitedBy, mfa: !!u.MfaSecret, mfaRequired: needsMfa_(u),
    profiles: isStaff_(u) ? profileIdsOf_(u) : [], ministries: ministriesOf_(u), mustChangePassword: !!u.MustChangePassword, tempExpired: tempPasswordExpired_(u) }));
}

const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;

/**
 * Create a account or change one. Admins and managers (users.manage) have the same powers here, except:
 * nobody changes their own access, the super admin can't be created or changed, and nobody can give a profile
 * that allows more than they are allowed themselves (no privilege escalation).
 * A temporary password works once: at first sign-in the employee must choose their own (expires after 7 days).
 * Client accounts can only be enabled or disabled here.
 */
function saveUser_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  const status = String(b.status || 'active');
  if (['active', 'disabled'].indexOf(status) === -1) throw userError_('Invalid status.');
  if (email === actor.Email) throw userError_('You cannot change your own access. Ask another administrator or manager.');
  if (String(b.role || '').toUpperCase() === 'SUPER_ADMIN') throw userError_('The super admin role cannot be assigned here.');
  const target = findUser_(email);
  if (target && roleOf_(target) === 'SUPER_ADMIN') throw userError_('The super admin account cannot be changed.');

  // client accounts: status only
  if (target && !isStaff_(target) || String(b.role || '').toUpperCase() === 'MEMBER') {
    if (!target) throw userError_('Client accounts are created from the client record.');
    setUserFields_(email, { Status: status });
    if (status === 'disabled') revokeSessions_(email);
    log_(actor.Email, 'user_updated', email, roleOf_(target) + ' / ' + status);
    return { saved: true };
  }

  // which profiles: explicit list, or (older callers) the default profile for a role
  let ids = Array.isArray(b.profiles) ? b.profiles.map(String) : null;
  if (!ids && b.role) { const d = ROLE_DEFAULT_PROFILE[LEGACY_ROLES[String(b.role)] || String(b.role).toUpperCase()]; if (!d) throw userError_('Invalid role.'); ids = [d]; }
  if (!ids && target) ids = profileIdsOf_(target);
  const known = profiles_().map(p => p.id);
  ids = ids.filter((x, i) => known.indexOf(x) !== -1 && ids.indexOf(x) === i);
  if (!ids.length) throw userError_('Give at least one access profile.');
  const perms = permsOfProfiles_(ids);
  const mine = permissionsOf_(actor);
  // The system owner sets up the treasurer and finance team without seeing the money themselves:
  // finance permissions may be handed out by the owner (logged and emailed to the finance team), never self-granted.
  const ownerGrant = actor.Role === ROLE.SUPER_ADMIN;
  const over = perms.filter(p => mine.indexOf(p) === -1 && !(ownerGrant && FINANCE_PERMS.indexOf(p) !== -1));
  if (over.length) throw userError_('You cannot give access you do not have yourself (' + over.map(x => (PERM_CATALOG.find(c => c.id === x) || {}).label || x).join(', ') + ').', 'forbidden');
  if (target && roleOf_(target) === 'ADMIN' && mine.indexOf('data.erase') === -1) throw userError_('Only an administrator can change an administrator.', 'forbidden');

  const name = safe_(String(b.name || (target && target.Name) || '').replace(/\s+/g, ' ').trim(), 80);
  if (!target && name.split(' ').filter(Boolean).length < 2 && Array.isArray(b.profiles)) throw userError_('Enter the employee\'s name and surname.');
  let username = String(b.username !== undefined ? b.username : (target && target.Username) || '').trim().toLowerCase();
  if (username) {
    if (!USERNAME_RE.test(username)) throw userError_('Usernames are 3 to 30 characters: letters, numbers, dots, dashes or underscores.');
    if (readTable_('Users').some(u => u.Email !== email && String(u.Username || '').toLowerCase() === username)) throw userError_('That username is taken. Try another.');
  }
  const jobTitle = safe_(String(b.jobTitle !== undefined ? b.jobTitle : (target && target.JobTitle) || '').trim(), 60);
  let ministries = Array.isArray(b.ministries) ? b.ministries.map(String) : (target ? ministriesOf_(target) : []);
  const knownMin = readTable_('Ministries').map(m => m.MinistryID);
  ministries = ministries.filter((x, i) => knownMin.indexOf(x) !== -1 && ministries.indexOf(x) === i);
  if ((perms.indexOf('ministry.lead') !== -1 && perms.indexOf('ministries.view') === -1 || perms.indexOf('ministry.finance') !== -1 && perms.indexOf('finance.view') === -1) && !ministries.length) throw userError_('Choose the ministries this person leads or assists.');
  const temp = b.tempPassword ? checkPassword_(b.tempPassword) : '';
  if (!target && Array.isArray(b.profiles) && !temp) throw userError_('Set a temporary password for the new employee.');
  const tier = tierFor_(perms);

  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx === -1) {
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: name, 2: tier, 3: status, 4: 'invited', 6: new Date(), 8: actor.Email });
      sh.appendRow(row);
    }
  });
  const fields = { Name: name, Role: tier, Status: status, Username: username, JobTitle: jobTitle, Profiles: ids.join(','), Ministries: ministries.join(',') };
  setUserFields_(email, fields);
  if (temp) { setPassword_(email, temp); setUserFields_(email, { MustChangePassword: new Date(Date.now() + 7 * 86400000).toISOString() }); }
  const before = target ? profileIdsOf_(target).join(',') : '', beforeMin = target ? ministriesOf_(target).join(',') : '';
  if (target && (before !== ids.join(',') || beforeMin !== ministries.join(',') || status === 'disabled' || temp)) revokeSessions_(email); // changes apply immediately
  log_(actor.Email, target ? 'user_updated' : 'user_created', email, (target ? before + ' → ' : '') + ids.join(',') + (ministries.length ? ' / ministries ' + ministries.join(',') : '') + ' / ' + status + (temp ? ' / temporary password set' : ''));
  const hadFinance = target ? permsOfProfiles_(profileIdsOf_(target)).some(p => FINANCE_PERMS.indexOf(p) !== -1) : false;
  if (perms.some(p => FINANCE_PERMS.indexOf(p) !== -1) && !hadFinance) {
    log_(actor.Email, 'finance_access_granted', email, ids.join(','));
    try {
      const to = readTable_('Users').filter(u => u.Email !== email && u.Status !== 'disabled' && can_(u, 'finance.view')).map(u => u.Email);
      if (to.length) sendMail_(to.join(','), 'Finance access given to ' + name, `<p>${esc_(actor.Name || actor.Email)} gave ${esc_(name)} (${esc_(email)}) access to the church finances (${esc_(ids.join(', '))}). If you did not expect this, speak to the pastor.</p>`);
    } catch (x) { /* logged either way */ }
  }
  if (!target) {
    const how = temp ? `Your manager will give you a <strong>temporary password</strong>. Sign in with ${username ? `your username <strong>${esc_(username)}</strong> or ` : ''}this email address, then choose your own password.`
      : `Open the Operations Centre sign-in page, then choose <strong>Forgot or set password</strong> to create your password with this email address (${esc_(email)}).`;
    sendMail_(email, `Your ${APP.name} account`,
      `<p>Hi${name ? ' ' + esc_(name.split(' ')[0]) : ''},</p><p>${esc_(actor.Name || actor.Email)} has created your account for the ${APP.name} Operations Centre${jobTitle ? ' (' + esc_(jobTitle) + ')' : ''}.</p>
       <p>${how}${needsMfa_({ Role: tier, Profiles: ids.join(',') }) ? ' You\'ll also be asked to set up an authenticator app (such as Google Authenticator or Microsoft Authenticator) on your phone.' : ''}</p>${siteLink_('/portal/', 'Open the Operations Centre')}`);
  }
  return { saved: true };
}

/* ---------- access profiles ---------- */

function listProfiles_(b) {
  requirePerm_(b.token, 'users.view');
  const users = readTable_('Users').filter(u => isStaff_(u) && roleOf_(u) !== 'SUPER_ADMIN');
  return { catalog: PERM_CATALOG, profiles: profiles_().map(p => Object.assign({}, p, { users: users.filter(u => profileIdsOf_(u).indexOf(p.id) !== -1 && u.Status !== 'disabled').length })) };
}

function saveProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const d = b.profile || {};
  const name = safe_(String(d.name || '').trim(), 50);
  if (name.length < 3) throw userError_('Give the profile a name.');
  const perms = cleanPerms_(d.permissions);
  if (!perms.length) throw userError_('Tick at least one tab or action.');
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot build a profile with access you do not have yourself.', 'forbidden');
  let id = String(d.id || '').trim();
  const existing = id ? profiles_().find(p => p.id === id) : null;
  if (id && !existing) throw userError_('Profile not found.', 'notfound');
  if (existing && existing.locked) throw userError_('The Administrator profile cannot be changed.');
  if (profiles_().some(p => p.id !== id && p.name.toLowerCase() === name.toLowerCase())) throw userError_('There is already a profile with that name.');
  if (!id) id = 'p-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + randomCode_(4).toLowerCase();
  const row = { ProfileID: id, Name: name, Description: safe_(d.description || '', 200), Permissions: perms.join(','), Updated: new Date(), UpdatedBy: actor.Email };
  withLock_(() => {
    const sh = sheet_('AccessProfiles');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    const vals = TABS.AccessProfiles.map(h => row[h]);
    if (idx > 0) sh.getRange(idx + 1, 1, 1, vals.length).setValues([vals]); else sh.appendRow(vals);
  });
  PROFILE_CACHE_ = null;
  log_(actor.Email, existing ? 'profile_updated' : 'profile_created', id, name + ': ' + perms.join(', '));
  return { id };
}

function deleteProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const id = String(b.id || '');
  const p = profiles_().find(x => x.id === id);
  if (!p) throw userError_('Profile not found.', 'notfound');
  if (p.builtIn) throw userError_('Built-in profiles cannot be deleted. You can edit them instead.');
  const inUse = readTable_('Users').filter(u => isStaff_(u) && profileIdsOf_(u).indexOf(id) !== -1);
  if (inUse.length) throw userError_('Remove this profile from ' + inUse.length + ' person(s) first.');
  withLock_(() => deleteRowsWhere_(sheet_('AccessProfiles'), r => r[0] === id));
  PROFILE_CACHE_ = null;
  log_(actor.Email, 'profile_deleted', id, p.name);
  return { deleted: true };
}

function activity_(b) {
  requirePerm_(b.token, 'audit.view');
  return readTable_('Activity').slice(-300).reverse().map(a => ({ time: iso_(a.Time), actor: a.Actor, action: a.Action, target: a.Target, details: a.Details }));
}

function publicRateLimit_() {
  if (typeof DEMO_MODE_ !== 'undefined' && DEMO_MODE_) return;
  const cache = CacheService.getScriptCache();
  const key = 'public-rate:' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0);
  if (n >= 30) throw userError_('We are receiving a lot of requests. Please try again in a minute.');
  cache.put(key, String(n + 1), 120);
}

let SS_ = null, SHEETS_ = {};
function sheet_(name) {
  if (LOCK_DEPTH > 0) TOUCHED_[name] = 1; // anything used inside a write lock counts as changed
  if (SHEETS_[name]) return SHEETS_[name];
  const ss = SS_ || (SS_ = SpreadsheetApp.getActiveSpreadsheet());
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (TABS[name] && !headersChecked_(name)) {
    // columns added in a later version: write the missing header cells once (existing rows keep their data)
    const have = sh.getLastColumn();
    if (have < TABS[name].length) sh.getRange(1, have + 1, 1, TABS[name].length - have).setValues([TABS[name].slice(have)]).setFontWeight('bold');
    markHeadersChecked_(name);
  }
  return (SHEETS_[name] = sh);
}

/* Header check once per backend version (remembered for 6 hours), instead of on every request. */
let HDR_OK_ = null;
function headersChecked_(name) {
  if (HDR_OK_ === null) { try { HDR_OK_ = JSON.parse(CacheService.getScriptCache().get('hdr:' + APP.version) || '{}'); } catch (e) { HDR_OK_ = {}; } }
  return !!HDR_OK_[name];
}
function markHeadersChecked_(name) {
  HDR_OK_[name] = 1;
  try { CacheService.getScriptCache().put('hdr:' + APP.version, JSON.stringify(HDR_OK_), 21600); } catch (e) { /* cache is optional */ }
}

/* Shared table cache between requests (Google's script cache). Any write bumps the data version, so a
   request never mixes old and new data from different versions. Sign-in tables are never cached. */
const NO_SHARED_CACHE_ = { Users: 1, Sessions: 1, Codes: 1, Activity: 1, Counters: 1 };
let TV_ = null, TOUCHED_ = {};
/** Version of each table in the shared cache (one cache call per request). */
function tableVersion_(name) {
  if (!TV_) { try { TV_ = CacheService.getScriptCache().getAll(Object.keys(TABS).map(t => 'tv:' + t)); } catch (e) { TV_ = {}; } }
  return TV_['tv:' + name] || '0';
}
/** Someone edited the Google Sheet by hand: that tab's cached copy is dropped straight away (simple trigger). */
function onEdit(e) {
  try { const name = e && e.range && e.range.getSheet().getName(); if (name && TABS[name]) CacheService.getScriptCache().put('tv:' + name, String(Date.now()), 21600); } catch (x) { /* cache is optional */ }
}
/** Called when a write lock is released: the tables touched get a new version, so old copies are ignored. */
function dataChanged_() {
  const names = Object.keys(TOUCHED_); TOUCHED_ = {};
  if (!names.length) return;
  const v = String(Date.now()) + Math.floor(Math.random() * 1000), put = {};
  names.forEach(n => { put['tv:' + n] = v; if (TV_) TV_['tv:' + n] = v; });
  try { CacheService.getScriptCache().putAll(put, 21600); } catch (e) { /* cache is optional */ }
}
const DATE_TAG_ = '\u0000d';
function sharedGet_(name) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return null;
  try {
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), n = Number(c.get(base));
    if (!n) return null;
    const keys = []; for (let i = 0; i < n; i++) keys.push(base + ':' + i);
    const got = c.getAll(keys); if (Object.keys(got).length !== n) return null;
    return JSON.parse(keys.map(k => got[k]).join(''), (k, v) => (typeof v === 'string' && v.indexOf(DATE_TAG_) === 0 ? new Date(Number(v.slice(DATE_TAG_.length))) : v));
  } catch (e) { return null; }
}
function sharedPut_(name, values) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return;
  try {
    const json = JSON.stringify(values, function (k, v) { const raw = this[k]; return raw instanceof Date ? DATE_TAG_ + raw.getTime() : v; });
    if (json.length > 900000) return; // very large tables are read directly
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), size = 90000, put = {};
    let n = 0; for (let i = 0; i < json.length; i += size) put[base + ':' + n++] = json.slice(i, i + size);
    put[base] = String(n);
    c.putAll(put, 1800); // 30 minutes at most, as a safety net for changes made outside the app
  } catch (e) { /* cache is optional */ }
}

let TABLE_CACHE_ = {};
function readTable_(name) {
  if (TABLE_CACHE_[name]) return TABLE_CACHE_[name];
  let values = sharedGet_(name);
  if (!values) { values = sheet_(name).getDataRange().getValues(); sharedPut_(name, values); }
  const headers = TABS[name];
  return (TABLE_CACHE_[name] = values.slice(1).filter(r => r[0] !== '').map(r => rowToObj_(headers, r)));
}

function rowToObj_(headers, row) {
  const o = {};
  headers.forEach((h, i) => { o[h] = row[i] === undefined ? '' : row[i]; });
  return o;
}

function deleteRowsWhere_(sh, pred) {
  const rows = sh.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) if (pred(rows[i])) sh.deleteRow(i + 1);
}

/** One script-wide lock serialises every write (Sheets has no transactions). Re-entrant within one request. */
let LOCK_DEPTH = 0;

function withLock_(fn) {
  if (LOCK_DEPTH > 0) { LOCK_DEPTH++; try { return fn(); } finally { LOCK_DEPTH--; } }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  LOCK_DEPTH = 1;
  try { return fn(); } finally { LOCK_DEPTH = 0; lock.releaseLock(); TABLE_CACHE_ = {}; dataChanged_(); }
}

/** Append-only audit trail. There is no API to edit or delete Activity rows. */
function log_(actor, action, target, details) {
  try { sheet_('Activity').appendRow([new Date(), safe_(actor), action, safe_(target), safe_(details, 2000)]); } catch (e) { console.error(e); }
  delete TABLE_CACHE_.Activity;
}

/** The last n rows of a table (the activity log grows forever; the dashboard only needs the latest). */
function readTail_(name, n) {
  const sh = sheet_(name), last = sh.getLastRow();
  if (last < 2) return [];
  const from = Math.max(2, last - n + 1);
  return sh.getRange(from, 1, last - from + 1, TABS[name].length).getValues().filter(r => r[0] !== '').map(r => rowToObj_(TABS[name], r));
}

function prop_(key) { return PropertiesService.getScriptProperties().getProperty(key); }

function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function hash_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }

function randomCode_(n) { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < n; i++) s += c[randomInt_(c.length)]; return s; }

function iso_(v) { if (!v) return ''; const d = v instanceof Date ? v : new Date(v); return isNaN(d.getTime()) ? '' : d.toISOString(); }

function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }

function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function userError_(message, code) { const e = new Error(message); e.userMessage = message; e.code = code || 'user'; return e; }

function cleanEmail_(v) {
  const email = String(v || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) throw userError_('Please enter a valid email address.');
  return email;
}

/** Cleans text for the sheet: trims, limits length and stops spreadsheet formula injection. */
/** 12 345 or 6 727.50 (no currency sign): one format for emails, alerts and messages. */
function zar_(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100, parts = Math.abs(v).toFixed(2).split('.');
  return (v < 0 ? '-' : '') + 'R' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (parts[1] !== '00' ? '.' + parts[1] : '');
}

function safe_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

/* ======================= Church.gs ======================= */
/**
 * Church Operations Centre: The Blood of Jesus Family Church.
 * One generic record engine (list / get / save / delete with validation, permissions AND scope) for every table,
 * plus the church workflows: online registration → review → central member record; ministry workspaces with
 * scoped dashboards; finance (income, deposits with proof, expense approvals, double-entry journal, reconciliation);
 * events and programmes; dashboard, reports and search.
 *
 * Scope rule (enforced here, never only in the browser): a record outside what the person may see answers
 * "That record no longer exists" exactly like a missing one, so IDs cannot be probed.
 */

/* =====================================================================
 * Lists of values (most can be extended in Settings)
 * ===================================================================== */

const GENDERS = ['Female', 'Male'];
const MARITAL = ['Single', 'Married', 'Engaged', 'Divorced', 'Widowed', 'Separated'];
const EDUCATION = ['Primary school', 'High school (no matric)', 'Matric', 'Certificate', 'Diploma', 'Degree', 'Honours', 'Masters', 'Doctorate', 'Still at school', 'Prefer not to say'];
const EMPLOYMENT = ['Employed', 'Self-employed', 'Unemployed', 'Student', 'Retired', 'Prefer not to say'];
const SUPPORT_INTERESTS = ['Career guidance', 'Job opportunities', 'Education support', 'Mentorship', 'Business support', 'Counselling', 'Bursaries'];
const MEMBER_STATUSES = ['Active', 'Inactive', 'Transferred', 'Deceased'];
const APP_STATUSES = ['Pending', 'Approved', 'Linked', 'Declined'];
const RELATIONS = ['Spouse', 'Parent', 'Child', 'Guardian', 'Sibling'];
const RELATION_BACK = { Spouse: 'Spouse', Parent: 'Child', Child: 'Parent', Guardian: 'Child', Sibling: 'Sibling' };
const MINISTRY_STATUSES = ['Active', 'Paused'];
const MINISTRY_ROLES = ['Member', 'Leader', 'Assistant', 'Coordinator', 'Secretary'];
const LINK_STATUSES = ['Active', 'Left'];
const INCOME_CATEGORIES = ['Tithes', 'Offerings', 'Donations', 'Thanksgiving', 'Special contributions', 'Fundraising', 'Building fund', 'Other income'];
const PAY_METHODS = ['Cash', 'EFT', 'Card', 'SnapScan / QR', 'Cheque', 'Other'];
const CASH_METHODS = ['Cash', 'Cheque'];
const INCOME_STATUSES = ['Recorded', 'Deposited', 'Banked', 'Reversed'];
const DEPOSIT_STATUSES = ['Recorded', 'Reconciled', 'Difference'];
const EXPENSE_CATEGORIES = ['Ministry activities', 'Events and conferences', 'Building and maintenance', 'Utilities', 'Equipment', 'Outreach and welfare', 'Transport', 'Catering', 'Stationery and printing', 'Salaries and honoraria', 'Bank charges', 'Other expenses'];
const EXPENSE_STATUSES = ['Draft', 'Submitted', 'Under review', 'Approved', 'Rejected', 'Paid'];
const JOURNAL_STATUSES = ['Posted', 'Reversed'];
const ACCOUNT_TYPES = ['Asset', 'Liability', 'Equity', 'Income', 'Expense'];
const EVENT_CATEGORIES = ['Service', 'Conference', 'Seminar', 'Youth programme', 'Outreach', 'Fundraiser', 'Meeting', 'Training', 'Celebration', 'Other'];
const EVENT_STATUSES = ['Planned', 'Confirmed', 'Completed', 'Cancelled'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const DOC_CATEGORIES = ['Church administration', 'Leadership', 'Ministries', 'Finance', 'Events', 'Policies', 'Meeting minutes', 'Reports', 'Members', 'Other'];
const DOC_LINKS = ['', 'members', 'ministries', 'events', 'expenses', 'deposits'];

/** The chart of accounts created at setup (the Treasurer can add more). Income/expense categories post to these. */
const DEFAULT_ACCOUNTS = [
  ['1000', 'Cash on hand (collections)', 'Asset', ''], ['1010', 'Bank: main account', 'Asset', ''], ['2000', 'Payables', 'Liability', ''], ['3000', 'Accumulated funds', 'Equity', ''],
  ['4000', 'Tithes', 'Income', 'Tithes'], ['4010', 'Offerings', 'Income', 'Offerings'], ['4020', 'Donations', 'Income', 'Donations'], ['4030', 'Thanksgiving', 'Income', 'Thanksgiving'],
  ['4040', 'Special contributions', 'Income', 'Special contributions'], ['4050', 'Fundraising', 'Income', 'Fundraising'], ['4060', 'Building fund', 'Income', 'Building fund'], ['4090', 'Other income', 'Income', 'Other income'],
  ['5000', 'Ministry activities', 'Expense', 'Ministry activities'], ['5010', 'Events and conferences', 'Expense', 'Events and conferences'], ['5020', 'Building and maintenance', 'Expense', 'Building and maintenance'],
  ['5030', 'Utilities', 'Expense', 'Utilities'], ['5040', 'Equipment', 'Expense', 'Equipment'], ['5050', 'Outreach and welfare', 'Expense', 'Outreach and welfare'], ['5060', 'Transport', 'Expense', 'Transport'],
  ['5070', 'Catering', 'Expense', 'Catering'], ['5080', 'Stationery and printing', 'Expense', 'Stationery and printing'], ['5090', 'Salaries and honoraria', 'Expense', 'Salaries and honoraria'],
  ['5100', 'Bank charges', 'Expense', 'Bank charges'], ['5900', 'Other expenses', 'Expense', 'Other expenses']];
const ACC_CASH = '1000', ACC_BANK = '1010';

/* =====================================================================
 * Record engine
 * ===================================================================== */

/** f(type, options): text | long | email | phone | url | num | money | pct | date | enum | multi | ref | staff | color | json
 *  view: one permission or a list (any of them). scope(user) → null (everything) or a row predicate. */
const ENTITIES = {
  applications: { tab: 'Applications', id: 'AppID', prefix: 'REG-', view: 'applications.view', edit: 'applications.review', title: r => r.FirstName + ' ' + r.Surname,
    fields: { FirstName: ['text', { req: 1, max: 60 }], Surname: ['text', { req: 1, max: 60 }], PreferredName: ['text', { max: 60 }], DOB: ['date'], Gender: ['enum', { opts: GENDERS }],
      Phone: ['phone'], Email: ['email'], Address: ['long', { max: 300 }], MaritalStatus: ['enum', { opts: MARITAL }], SpouseName: ['text', { max: 80 }], Children: ['json'],
      Education: ['enum', { opts: EDUCATION }], Qualification: ['text', { max: 120 }], Institution: ['text', { max: 120 }], Employment: ['enum', { opts: EMPLOYMENT }],
      Occupation: ['text', { max: 120 }], JobSeeking: ['enum', { opts: ['Yes', 'No'] }], Skills: ['long', { max: 500 }], MinistryInterests: ['multi', { ref: 'ministries' }],
      SupportInterests: ['multi', { opts: SUPPORT_INTERESTS }], ReviewNote: ['long', { max: 1000 }] } },
  members: { tab: 'Members', id: 'MemberID', prefix: 'M-', view: ['members.view', 'ministry.lead'], edit: 'members.edit', title: r => fullName_(r),
    scope: u => can_(u, 'members.view') ? null : (ids => r => ids[r.MemberID])(scopeMemberIds_(u)),
    fields: { FirstName: ['text', { req: 1, max: 60 }], Surname: ['text', { req: 1, max: 60 }], PreferredName: ['text', { max: 60 }], DOB: ['date'], Gender: ['enum', { opts: GENDERS }],
      Phone: ['phone'], Email: ['email'], Address: ['long', { max: 300 }], MaritalStatus: ['enum', { opts: MARITAL }], Education: ['enum', { opts: EDUCATION }],
      Qualification: ['text', { max: 120 }], Institution: ['text', { max: 120 }], Employment: ['enum', { opts: EMPLOYMENT }], Occupation: ['text', { max: 120 }],
      JobSeeking: ['enum', { opts: ['Yes', 'No'] }], Skills: ['long', { max: 500 }], SupportInterests: ['multi', { opts: SUPPORT_INTERESTS }],
      Status: ['enum', { opts: MEMBER_STATUSES, def: 'Active' }], Joined: ['date'], Notes: ['long', { max: 2000 }], PastoralNotes: ['long', { max: 4000, sensitive: 1 }] } },
  familyLinks: { tab: 'FamilyLinks', id: 'LinkID', prefix: 'FL-', view: ['members.view', 'ministry.lead'], edit: 'members.edit', title: r => r.Relation,
    scope: u => can_(u, 'members.view') ? null : (ids => r => ids[r.MemberID] && ids[r.RelatedID])(scopeMemberIds_(u)),
    fields: { MemberID: ['ref', { to: 'members', req: 1 }], RelatedID: ['ref', { to: 'members', req: 1 }], Relation: ['enum', { opts: RELATIONS, req: 1 }], Notes: ['text', { max: 200 }] } },
  ministries: { tab: 'Ministries', id: 'MinistryID', prefix: 'MIN-', view: ['ministries.view', 'ministry.lead'], edit: 'ministries.manage', title: r => r.Name,
    scope: u => can_(u, 'ministries.view') ? null : (m => r => m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { Name: ['text', { req: 1, max: 80 }], Description: ['long', { max: 1000 }], Leader: ['staff'], MinAge: ['num'], MaxAge: ['num'],
      Status: ['enum', { opts: MINISTRY_STATUSES, def: 'Active' }], Color: ['color'] } },
  ministryMembers: { tab: 'MinistryMembers', id: 'LinkID', prefix: 'MM-', view: ['ministries.view', 'ministry.lead', 'members.view'], edit: 'ministry.members', title: r => r.Role,
    scope: u => can_(u, 'ministries.view') || can_(u, 'members.view') ? null : (m => r => m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { MinistryID: ['ref', { to: 'ministries', req: 1, scoped: 1 }], MemberID: ['ref', { to: 'members', req: 1, any: 1 }], Role: ['enum', { opts: MINISTRY_ROLES, def: 'Member' }],
      Status: ['enum', { opts: LINK_STATUSES, def: 'Active' }], Joined: ['date'], Left: ['date'] } },
  income: { tab: 'Income', id: 'IncomeID', prefix: 'INC-', view: 'finance.view', edit: 'income.record', title: r => r.Category + ' ' + zar_(r.Amount),
    fields: { Date: ['date', { req: 1, lock: 1 }], Category: ['enum', { opts: INCOME_CATEGORIES, req: 1, lock: 1 }], Amount: ['money', { req: 1, lock: 1 }], Method: ['enum', { opts: PAY_METHODS, def: 'Cash', lock: 1 }],
      Service: ['text', { max: 120 }], EventID: ['ref', { to: 'events' }], MemberID: ['ref', { to: 'members', any: 1 }], Description: ['long', { max: 500 }] } },
  deposits: { tab: 'Deposits', id: 'DepositID', prefix: 'DEP-', view: 'finance.view', edit: 'deposits.record', title: r => r.DepositID + ' ' + zar_(r.Amount),
    fields: { Date: ['date', { req: 1, lock: 1 }], BankAccount: ['text', { max: 80, lock: 1 }], Amount: ['money', { req: 1, lock: 1 }], Reference: ['text', { max: 80 }],
      IncomeIDs: ['multi', { ref: 'income', lock: 1 }], Notes: ['long', { max: 1000 }] } },
  expenses: { tab: 'Expenses', id: 'ExpenseID', prefix: 'EXP-', view: ['finance.view', 'expenses.request'], edit: 'expenses.request', title: r => r.Description,
    scope: u => can_(u, 'finance.view') ? null : r => String(r.Requester).toLowerCase() === u.Email,
    fields: { Date: ['date', { req: 1 }], Category: ['enum', { opts: EXPENSE_CATEGORIES, req: 1 }], Description: ['text', { req: 1, max: 200 }], Amount: ['money', { req: 1 }],
      MinistryID: ['ref', { to: 'ministries' }], EventID: ['ref', { to: 'events' }], BudgetRef: ['ref', { to: 'budgets' }], Notes: ['long', { max: 1000 }] } },
  journal: { tab: 'Journal', id: 'EntryID', prefix: 'JE-', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Description, fields: {} },
  accounts: { tab: 'Accounts', id: 'Code', prefix: '', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Code + ' ' + r.Name,
    fields: { Code: ['text', { req: 1, max: 10 }], Name: ['text', { req: 1, max: 80 }], Type: ['enum', { opts: ACCOUNT_TYPES, req: 1 }], Category: ['text', { max: 80 }], Status: ['enum', { opts: ['Active', 'Closed'], def: 'Active' }] } },
  budgets: { tab: 'Budgets', id: 'BudgetID', prefix: 'BUD-', view: 'finance.view', edit: 'finance.reconcile', title: r => r.Year + ' ' + r.Category,
    fields: { Year: ['num', { req: 1 }], Category: ['enum', { opts: EXPENSE_CATEGORIES.concat(INCOME_CATEGORIES), req: 1 }], MinistryID: ['ref', { to: 'ministries' }], Amount: ['money', { req: 1 }], Notes: ['text', { max: 200 }] } },
  events: { tab: 'Events', id: 'EventID', prefix: 'EV-', view: ['events.view', 'ministry.lead'], edit: 'events.edit', title: r => r.Title,
    scope: u => can_(u, 'events.edit') || can_(u, 'ministries.view') ? null : (m => r => !r.MinistryID || m.indexOf(r.MinistryID) !== -1)(ministriesOf_(u)),
    fields: { Title: ['text', { req: 1, max: 140 }], Category: ['enum', { opts: EVENT_CATEGORIES, def: 'Service' }], MinistryID: ['ref', { to: 'ministries', scoped: 1 }], Coordinator: ['staff'],
      Start: ['date', { req: 1 }], End: ['date'], Time: ['text', { max: 40 }], Venue: ['text', { max: 120 }], Status: ['enum', { opts: EVENT_STATUSES, def: 'Planned' }],
      Description: ['long', { max: 3000 }], Budget: ['money'] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'T-', view: ['events.view', 'ministry.lead'], edit: 'events.edit', title: r => r.Title,
    scope: u => { if (can_(u, 'events.edit') || can_(u, 'ministries.view')) return null; const ev = scopedIds_('events', u); return r => (r.EventID && ev[r.EventID]) || String(r.Owner).toLowerCase() === u.Email; },
    fields: { EventID: ['ref', { to: 'events', scoped: 1 }], Title: ['text', { req: 1, max: 160 }], Owner: ['staff'], Due: ['date'], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }],
      Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }], Notes: ['long', { max: 2000 }] } },
  documents: { tab: 'Documents', id: 'DocID', prefix: 'DOC-', view: 'documents.view', edit: 'documents.edit', title: r => r.Title,
    scope: u => { const conf = can_(u, 'documents.confidential'), allMin = can_(u, 'ministries.view'), m = ministriesOf_(u), fin = can_(u, 'finance.view');
      return r => (conf || r.Confidential !== 'yes') && (fin || ['expenses', 'deposits'].indexOf(r.LinkType) === -1 && r.Category !== 'Finance') && (allMin || r.LinkType !== 'ministries' || m.indexOf(r.LinkID) !== -1); },
    fields: { Title: ['text', { req: 1, max: 140 }], Category: ['enum', { opts: DOC_CATEGORIES, def: 'Other' }], LinkType: ['enum', { opts: DOC_LINKS }], LinkID: ['text', { max: 20 }],
      Confidential: ['enum', { opts: ['yes', 'no'], def: 'no' }], Owner: ['staff'], Notes: ['long', { max: 1000 }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}
function canView_(user, e) { return [].concat(e.view).some(p => can_(user, p)); }
function requireView_(token, e) { const u = requireUser_(token); if (!canView_(u, e)) throw userError_('You do not have access to this.', 'forbidden'); return u; }
/** Row predicate for what this person may see in a table (null = everything). */
function scopeFn_(user, e) { return e.scope ? e.scope(user) : null; }
function inScope_(user, e, row) { const f = scopeFn_(user, e); return !f || !!f(row); }
/** IDs of a table that the person may see, as a lookup object. */
function scopedIds_(name, user) { const e = entity_(name), f = scopeFn_(user, e), m = {}; readTable_(e.tab).forEach(r => { if (!f || f(r)) m[r[e.id]] = 1; }); return m; }
/** Members a ministry leader/assistant may see: active members of their ministries. */
function scopeMemberIds_(u) {
  const mins = ministriesOf_(u), m = {};
  if (!can_(u, 'ministry.lead') || !mins.length) return m;
  readTable_('MinistryMembers').forEach(l => { if (l.Status === 'Active' && mins.indexOf(l.MinistryID) !== -1) m[l.MemberID] = 1; });
  return m;
}
function fullName_(r) { return (String(r.PreferredName || r.FirstName || '').replace(/^'/, '') + ' ' + String(r.Surname || '').replace(/^'/, '')).trim(); }

/** Next readable ID per prefix (M-1001, INC-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => String(r[e.id]) === String(id)) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }
/** Find a record the person may see; outside their scope it looks exactly like a missing record. */
function mustFindScoped_(user, e, id) { const r = mustFind_(e, id); if (!inScope_(user, e, r)) throw userError_('That record no longer exists.', 'notfound'); return r; }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v, user) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if ((v === '' || (Array.isArray(v) && !v.length)) && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '' || (Array.isArray(v) && !v.length)) return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'email': return cleanEmail_(v);
    case 'phone': { const s = String(v).replace(/[^\d+ ()-]/g, '').slice(0, 25); if (s.replace(/\D/g, '').length < 9) throw userError_(fieldLabel_(name) + ' does not look like a phone number.'); return "'" + s; }
    case 'url': { const s = String(v).slice(0, 300); if (!/^https?:\/\/[^\s]+$/i.test(s)) throw userError_(fieldLabel_(name) + ' must be a web address starting with https://'); return s; }
    case 'num': case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return type === 'money' ? Math.round(n * 100) / 100 : n; }
    case 'pct': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 0 || n > 100) throw userError_(fieldLabel_(name) + ' is a percentage from 0 to 100.'); return n; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'multi': {
      const arr = (Array.isArray(v) ? v : String(v).split(',')).map(x => String(x).trim()).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 40);
      if (opt.opts) arr.forEach(x => { if (opt.opts.indexOf(x) === -1) throw userError_(fieldLabel_(name) + ': choose from the options.'); });
      if (opt.ref) { const t = entity_(opt.ref); arr.forEach(x => { if (!findRow_(t, x)) throw userError_(fieldLabel_(name) + ': ' + x + ' was not found.'); }); }
      return arr.join(',');
    }
    case 'staff': { const email = String(v).toLowerCase(); const u = findUser_(email); if (!u || !isStaff_(u)) throw userError_('Choose a person with an Operations Centre account.'); return email; }
    case 'ref': {
      const t = entity_(opt.to), r = findRow_(t, String(v));
      if (!r) throw userError_(fieldLabel_(name) + ' was not found.');
      if (opt.scoped && user && !inScope_(user, t, r)) throw userError_(fieldLabel_(name) + ' was not found.');
      return String(v);
    }
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
    case 'json': {
      let arr = v; if (typeof v === 'string') { try { arr = JSON.parse(v || '[]'); } catch (e) { arr = []; } }
      if (!Array.isArray(arr)) arr = [];
      return JSON.stringify(arr.slice(0, 12).map(c => ({ name: safe_(String(c.name || ''), 80).replace(/^'/, ''), dob: /^\d{4}-\d{2}-\d{2}$/.test(String(c.dob || '')) ? String(c.dob) : '' })).filter(c => c.name));
    }
  }
  return safe_(v);
}
function fieldLabel_(n) { return { DOB: 'Date of birth', MinAge: 'Minimum age', MaxAge: 'Maximum age' }[n] || String(n).replace(/ID$/, '').replace(/IDs$/, ' records').replace(/([a-z])([A-Z])/g, '$1 $2'); }

/* ---------- age groups (from date of birth, never stored) ---------- */
function ageOf_(dob) {
  const d = dob ? new Date(dob) : null; if (!d || isNaN(d.getTime())) return null;
  const t = new Date(); let a = t.getFullYear() - d.getFullYear();
  if (t.getMonth() < d.getMonth() || (t.getMonth() === d.getMonth() && t.getDate() < d.getDate())) a--;
  return a;
}
/** "Children:0-12, Teenagers:13-17, Youth:18-35, Adults:36-59, Seniors:60-130" from Settings. */
function ageGroups_() {
  return String(setting_('age_groups')).split(',').map(x => { const m = /^\s*([^:]+):\s*(\d+)\s*-\s*(\d+)\s*$/.exec(x); return m ? { name: m[1].trim(), min: +m[2], max: +m[3] } : null; }).filter(Boolean);
}
function ageGroup_(dob) { const a = ageOf_(dob); if (a === null) return 'Unknown'; const g = ageGroups_().find(x => a >= x.min && a <= x.max); return g ? g.name : 'Unknown'; }

/** Plain object for the browser: dates as yyyy-mm-dd, phone without the text marker, plus derived fields.
 *  Sensitive details (children's contact details and birth dates, pastoral notes) need members.sensitive. */
function view_(name, r, user) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || /At$/.test(h) ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = String(r[e.id]);
  const sens = !user || can_(user, 'members.sensitive');
  if (name === 'members' || name === 'applications') {
    o.Age = ageOf_(r.DOB); o.AgeGroup = ageGroup_(r.DOB); o.Minor = o.Age !== null && o.Age < 18; o.Name = fullName_(r);
    if (!sens) { if (o.Minor) { o.DOB = ''; o.Phone = ''; o.Email = ''; o.Address = ''; o.Hidden = true; } if ('PastoralNotes' in o) o.PastoralNotes = ''; }
  }
  if (name === 'applications') { try { o.ChildrenList = JSON.parse(String(r.Children || '[]')); } catch (x) { o.ChildrenList = []; } if (!sens) o.ChildrenList = o.ChildrenList.map(c => ({ name: c.name })); }
  if (name === 'journal') { try { o.LinesList = JSON.parse(String(r.Lines || '[]')); } catch (x) { o.LinesList = []; } }
  if (name === 'deposits') Object.assign(o, depositMoney_(r));
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  if (name === 'expenses') o.Mine = !!user && String(r.Requester).toLowerCase() === user.Email;
  if (name === 'banking') { o.Mine = !!user && String(r.RecordedBy).toLowerCase() === user.Email; o.Fund = r.MinistryID ? '' : GENERAL_FUND; o.HasProof = !!r.ProofFileID; }
  return o;
}
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

/** May this person change this record (or create one when row is null)? */
function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (row && !inScope_(user, e, row)) return false;
  if (name === 'events' || name === 'tasks') {
    if (can_(user, 'events.edit')) return true;
    if (!can_(user, 'ministry.members')) return name === 'tasks' && !!row && String(row.Owner).toLowerCase() === user.Email;
    if (!row) return true; // new: the ministry it belongs to is checked as a scoped reference
    const ev = name === 'events' ? row : (row.EventID ? findRow_(entity_('events'), row.EventID) : null);
    return ev ? !!ev.MinistryID && ministriesOf_(user).indexOf(ev.MinistryID) !== -1 : String(row.Owner).toLowerCase() === user.Email;
  }
  if (name === 'ministryMembers') return can_(user, 'ministries.manage') || can_(user, 'ministry.members');
  if (name === 'ministries' && row && can_(user, 'ministry.members') && ministriesOf_(user).indexOf(row.MinistryID) !== -1 && !can_(user, 'ministries.manage')) return false;
  if (name === 'expenses') {
    if (!can_(user, 'expenses.request')) return false;
    if (!row) return true;
    const mine = String(row.Requester).toLowerCase() === user.Email;
    return ['Draft', 'Rejected'].indexOf(row.Status) !== -1 && (mine || can_(user, 'finance.reconcile'));
  }
  return can_(user, e.edit);
}

/** List: everything the person may see in one table (newest first). */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const f = scopeFn_(user, e);
  let rows = readTable_(e.tab).filter(r => !f || f(r)).slice().reverse();
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => String(r[k]) === String(b.filter[k])); });
  if (name === 'members' && b.ministry) {
    const min = mustFindScoped_(user, entity_('ministries'), b.ministry), ids = {};
    readTable_('MinistryMembers').forEach(l => { if (l.MinistryID === min.MinistryID && l.Status === 'Active') ids[l.MemberID] = 1; });
    rows = rows.filter(r => ids[r.MemberID]);
  }
  let out = rows.map(r => view_(name, r, user));
  if (b.derived && typeof b.derived === 'object') Object.keys(b.derived).forEach(k => { if (['AgeGroup'].indexOf(k) !== -1) out = out.filter(r => String(r[k]) === String(b.derived[k])); });
  return { rows: out, canEdit: canEditRecord_(user, name, null), names: namesMap_(user), colors: colorsMap_() };
}

/** One record with what is linked to it (each linked table filtered by the person's own scope). */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const r = mustFindScoped_(user, e, b.id);
  const out = { record: view_(name, r, user), canEdit: canEditRecord_(user, name, r), names: namesMap_(user), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val) => { const t = entity_(ent); if (!canView_(user, t)) return; const f = scopeFn_(user, t); out.related[ent] = readTable_(t.tab).filter(x => String(x[key]) === String(val) && (!f || f(x))).reverse().map(x => view_(ent, x, user)); };
  if (name === 'members') {
    rel('ministryMembers', 'MemberID', r.MemberID);
    rel('familyLinks', 'MemberID', r.MemberID);
    if (can_(user, 'documents.view')) out.related.documents = readTable_('Documents').filter(d => d.LinkType === 'members' && d.LinkID === r.MemberID && inScope_(user, entity_('documents'), d)).map(d => view_('documents', d, user));
    if (can_(user, 'finance.view')) rel('income', 'MemberID', r.MemberID);
  }
  if (name === 'ministries') { rel('ministryMembers', 'MinistryID', r.MinistryID); rel('events', 'MinistryID', r.MinistryID); if (canView_(user, entity_('expenses'))) rel('expenses', 'MinistryID', r.MinistryID); }
  if (name === 'events') { rel('tasks', 'EventID', r.EventID); if (can_(user, 'finance.view')) rel('income', 'EventID', r.EventID); if (canView_(user, entity_('expenses'))) rel('expenses', 'EventID', r.EventID); }
  if (name === 'deposits') { const ids = String(r.IncomeIDs || '').split(',').filter(Boolean); out.related.income = readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1).map(i => view_('income', i, user)); }
  if (name === 'applications') out.duplicates = possibleDuplicates_(r).map(m => view_('members', m, user));
  if (name === 'income' || name === 'deposits' || name === 'expenses') out.related.journal = readTable_('Journal').filter(j => j.Source === r[e.id] || String(j.Description).indexOf(r[e.id]) !== -1).map(j => view_('journal', j, user));
  if (['events', 'ministries', 'expenses', 'deposits'].indexOf(name) !== -1 && can_(user, 'documents.view')) out.related.documents = readTable_('Documents').filter(d => d.LinkType === name && d.LinkID === r[e.id] && inScope_(user, entity_('documents'), d)).map(d => view_('documents', d, user));
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: out.names[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to change this.', 'forbidden');
  if (name === 'journal') throw userError_('Journal entries are posted by income, deposits and expenses, or as an adjustment. They are never edited.');
  const d = b.data || {};
  const id = String(d.id || (e.prefix ? d[e.id] : '') || '');
  if (name === 'banking' && !id) throw userError_('Record bank deposits and payments with the slip, using "Record a deposit or payment".');
  const existing = id ? mustFindScoped_(user, e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  const sens = can_(user, 'members.sensitive');
  Object.keys(e.fields).forEach(f => {
    const def = e.fields[f];
    if (!(f in d) && existing) return;
    if (existing && def[1] && def[1].lock) { if (f in d && String(cleanField_(f, def, d[f], user)) !== String(existing[f] instanceof Date ? ymd_(existing[f]) : existing[f])) throw userError_(fieldLabel_(f) + ' cannot be changed once recorded. Reverse the entry and record it again.'); return; }
    if (def[1] && def[1].sensitive && !sens) return;
    clean[f] = cleanField_(f, def, d[f], user);
  });
  if (name === 'members' && !sens && existing && ageOf_(existing.DOB) !== null && ageOf_(existing.DOB) < 18) ['DOB', 'Phone', 'Email', 'Address'].forEach(k => delete clean[k]);
  beforeSave_(name, clean, existing, user, d);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = e.prefix ? nextId_(e.prefix) : clean[e.id];
      if (!e.prefix && findRow_(e, recId)) throw userError_('That code is already in use.');
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  const shown = k => (k === 'PastoralNotes' ? '(updated)' : String(clean[k]).replace(/^'/, '').slice(0, 60));
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + shown(k)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  return { id: recId, record: view_(name, findRow_(e, recId), user) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user, d) {
  if (name === 'members' && !existing) { if (!c.Joined) c.Joined = ymd_(new Date()); }
  if (name === 'familyLinks' && c.MemberID === c.RelatedID) throw userError_('A person cannot be linked to themselves.');
  if (name === 'ministryMembers') {
    const min = c.MinistryID || (existing && existing.MinistryID), mem = c.MemberID || (existing && existing.MemberID);
    if (!existing && readTable_('MinistryMembers').some(l => l.MinistryID === min && l.MemberID === mem && l.Status === 'Active')) throw userError_('This person is already in that ministry.');
    if (!existing && !c.Joined) c.Joined = ymd_(new Date());
    if (c.Status === 'Left' && !c.Left) c.Left = ymd_(new Date());
    if ((c.Role === 'Leader' || c.Role === 'Assistant') && !can_(user, 'ministries.manage') && !(existing && existing.Role === c.Role)) throw userError_('Only someone who sets up ministries can appoint leaders and assistants.');
  }
  if (name === 'ministries' && c.MinAge !== '' && c.MaxAge !== '' && c.MinAge !== undefined && c.MaxAge !== undefined && Number(c.MaxAge) < Number(c.MinAge)) throw userError_('Maximum age must be more than the minimum age.');
  if (name === 'income' && !existing) {
    c.CapturedBy = user.Email;
    c.Status = CASH_METHODS.indexOf(c.Method) !== -1 ? 'Recorded' : 'Banked';
    if (day_(c.Date) > startOfToday_() + 864e5) throw userError_('Income cannot be dated in the future.');
  }
  if (name === 'deposits' && !existing) {
    c.RecordedBy = user.Email; c.Status = 'Recorded';
    const ids = String(c.IncomeIDs || '').split(',').filter(Boolean);
    if (!ids.length) throw userError_('Link the collections (cash income) this deposit is for.');
    const inc = readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1);
    inc.forEach(i => {
      if (CASH_METHODS.indexOf(i.Method) === -1) throw userError_(i.IncomeID + ' was not cash, so it is already in the bank.');
      if (i.Status !== 'Recorded') throw userError_(i.IncomeID + ' is already deposited or reversed.');
    });
    if (!c.BankAccount) c.BankAccount = String(setting_('bank_accounts')).split(',')[0].trim() || 'Main account';
  }
  if (name === 'expenses') {
    if (!existing) { c.Requester = user.Email; c.Status = 'Draft'; }
    if (existing && existing.Status === 'Rejected') { c.Status = 'Draft'; c.RejectReason = ''; }
  }
  if (name === 'events' && c.End && c.Start && c.End < c.Start) throw userError_('The end date is before the start date.');
  if (name === 'tasks') {
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
    if (!existing && !c.Owner) c.Owner = user.Email;
  }
  if (name === 'documents' && 'LinkType' in c && !c.LinkType) c.LinkID = '';
  if (name === 'documents' && c.Confidential === 'yes' && !can_(user, 'documents.confidential')) throw userError_('Only people with access to confidential documents can mark a document confidential.');
  if (name === 'accounts') { if (existing && 'Code' in c && c.Code !== existing.Code) throw userError_('Account codes cannot be changed.'); if (!/^\d{3,6}$/.test(String(c.Code || (existing && existing.Code)))) throw userError_('Account codes are 3 to 6 digits.'); }
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'income' && !existing) {
    const acc = accountFor_(c.Category, 'Income');
    postJournal_({ date: c.Date, source: id, description: c.Category + ' ' + id + (c.Service ? ' (' + String(c.Service).replace(/^'/, '') + ')' : ''),
      lines: [{ a: c.Status === 'Banked' ? ACC_BANK : ACC_CASH, dr: c.Amount, cr: 0 }, { a: acc, dr: 0, cr: c.Amount }] }, user);
  }
  if (name === 'deposits' && !existing) {
    const ids = String(c.IncomeIDs).split(',').filter(Boolean);
    ids.forEach(x => { writeCell_(entity_('income'), x, 'Status', 'Deposited'); writeCell_(entity_('income'), x, 'DepositID', id); });
    postJournal_({ date: c.Date, source: id, description: 'Bank deposit ' + id + (c.Reference ? ' ref ' + String(c.Reference).replace(/^'/, '') : ''), lines: [{ a: ACC_BANK, dr: c.Amount, cr: 0 }, { a: ACC_CASH, dr: 0, cr: c.Amount }] }, user);
  }
  if (name === 'ministries' && c.Leader && (!existing || String(existing.Leader) !== c.Leader)) giveMinistryAccess_(c.Leader, id, user);
}

/** Appointing a ministry leader adds that ministry to their account access. */
function giveMinistryAccess_(email, ministryId, actor) {
  const u = findUser_(email); if (!u) return;
  const mins = ministriesOf_(u); if (mins.indexOf(ministryId) !== -1) return;
  mins.push(ministryId);
  setUserFields_(email, { Ministries: mins.join(',') });
  revokeSessions_(email);
  log_(actor.Email, 'user_updated', email, 'ministry access added: ' + ministryId);
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to delete records.', 'forbidden');
  const r = mustFindScoped_(user, e, b.id);
  if (['income', 'deposits', 'journal', 'banking'].indexOf(name) !== -1) throw userError_('Finance records are never deleted. Reverse the entry instead, so the history stays complete.');
  if (name === 'expenses' && ['Approved', 'Paid'].indexOf(r.Status) !== -1) throw userError_('Approved and paid expenses stay on record.');
  const ownDraft = (name === 'expenses' && r.Status === 'Draft' && String(r.Requester).toLowerCase() === user.Email) || (name === 'tasks' && String(r.CreatedBy) === user.Email);
  const leaderLink = name === 'ministryMembers' && canEditRecord_(user, name, r);
  if (!can_(user, 'data.erase') && !ownDraft && !leaderLink) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'members' && readTable_('Income').some(i => i.MemberID === r.MemberID)) throw userError_('This member is linked to finance records. Set their status to Inactive instead.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => String(row[0]) === String(r[e.id])));
  if (name === 'members') withLock_(() => { deleteRowsWhere_(sheet_('MinistryMembers'), row => row[TABS.MinistryMembers.indexOf('MemberID')] === r.MemberID); deleteRowsWhere_(sheet_('FamilyLinks'), row => row[2] === r.MemberID || row[3] === r.MemberID); });
  log_(user.Email, name + '_deleted', r[e.id], name === 'members' ? 'member record removed' : e.title(r));
  return { deleted: true };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === String(id));
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}
function writeCells_(e, id, obj) { Object.keys(obj).forEach(k => writeCell_(e, id, k, obj[k])); }

/** ID → display name for what the UI links to. Member names only for members the person may see. */
let NAMES_ = null;
function namesMap_(user) {
  const key = user ? user.Email : '';
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_ && NAMES_.key === key) return NAMES_.m;
  const m = {};
  readTable_('Ministries').forEach(r => { m[r.MinistryID] = String(r.Name).replace(/^'/, ''); });
  readTable_('Events').forEach(r => { m[r.EventID] = String(r.Title).replace(/^'/, ''); });
  const memScope = user ? scopeFn_(user, entity_('members')) : null;
  readTable_('Members').forEach(r => { if (!memScope || memScope(r)) m[r.MemberID] = fullName_(r); });
  if (!user || can_(user, 'finance.view')) { readTable_('Budgets').forEach(r => { m[r.BudgetID] = r.Year + ' ' + r.Category; }); readTable_('Accounts').forEach(r => { m['acc:' + r.Code] = r.Code + ' ' + r.Name; }); }
  readTable_('Users').forEach(u => { m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_, key };
  return m;
}
/** Colour per ministry; events, tasks, expenses and ministry links show their ministry's colour. */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Ministries').forEach(r => { if (r.Color) m[r.MinistryID] = r.Color; });
  readTable_('Events').forEach(r => { if (m[r.MinistryID]) m[r.EventID] = m[r.MinistryID]; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}
/** Members the person may pick (e.g. a leader adding someone to their ministry): name search, minimal details. */
function memberLookup_(b) {
  const user = requireUser_(b.token);
  if (!can_(user, 'members.view') && !can_(user, 'ministry.members') && !can_(user, 'income.record')) throw userError_('You do not have access to this.', 'forbidden');
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 3) return { results: [] };
  return { results: readTable_('Members').filter(r => r.Status === 'Active' && (fullName_(r) + ' ' + r.FirstName + ' ' + r.MemberID).toLowerCase().indexOf(q) !== -1).slice(0, 12)
    .map(r => ({ id: r.MemberID, name: fullName_(r), group: ageGroup_(r.DOB) })) };
}

/* =====================================================================
 * Registration (public) and review
 * ===================================================================== */

/** Public: the "Become a member" form. Saves a pending application; never touches member records. */
function submitRegistration_(b) {
  if (b.website || b.hp) return { received: true, ref: 'REG-0000' }; // honeypot: pretend success
  publicRateLimit_();
  const d = b.data || {};
  if (d.Consent !== true && d.Consent !== 'yes') throw userError_('Please tick the consent box so we may keep your details.');
  if (!d.Phone && !d.Email) throw userError_('Give a phone number or an email address so we can contact you.');
  if (!d.DOB) throw userError_('Date of birth is required.');
  if (!d.Gender) throw userError_('Please choose your gender.');
  const e = entity_('applications'), clean = {};
  const active = readTable_('Ministries').filter(m => m.Status === 'Active').map(m => m.MinistryID);
  d.MinistryInterests = (Array.isArray(d.MinistryInterests) ? d.MinistryInterests : String(d.MinistryInterests || '').split(',')).map(String).filter(x => active.indexOf(x) !== -1);
  ['FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'SpouseName', 'Children', 'Education', 'Qualification', 'Institution',
    'Employment', 'Occupation', 'JobSeeking', 'Skills', 'MinistryInterests', 'SupportInterests'].forEach(f => { clean[f] = cleanField_(f, e.fields[f], d[f]); });
  if (ageOf_(clean.DOB) < 0 || ageOf_(clean.DOB) > 120) throw userError_('Please check the date of birth.');
  const id = nextId_(e.prefix), now = new Date();
  withLock_(() => sheet_(e.tab).appendRow(TABS[e.tab].map(h => h === 'AppID' ? id : h === 'Created' || h === 'Updated' ? now : h === 'Status' ? 'Pending' : h === 'Consent' ? 'yes'
    : h === 'ConsentAt' ? now : h === 'Source' ? 'Website' : (h in clean ? clean[h] : ''))));
  log_('website', 'registration_received', id, clean.FirstName.replace(/^'/, '') + ' ' + String(clean.Surname).replace(/^'/, ''));
  try {
    const to = readTable_('Users').filter(u => u.Status !== 'disabled' && can_(u, 'applications.review')).map(u => u.Email);
    if (to.length) sendMail_(to.join(','), 'New membership registration ' + id, '<p>A new membership application arrived from the website and is waiting for review.</p>' + siteLink_('/portal/#/applications/' + id, 'Review ' + id));
  } catch (x) { /* saved either way */ }
  return { received: true, ref: id };
}

/** Members who might be the same person (same email or phone, or same name and date of birth). */
function possibleDuplicates_(a) {
  const phone = String(a.Phone || '').replace(/\D/g, '').slice(-9), email = String(a.Email || '').toLowerCase(), nm = (String(a.FirstName) + String(a.Surname)).replace(/^'|'/g, '').toLowerCase().replace(/\s/g, '');
  return readTable_('Members').filter(m => (email && String(m.Email).toLowerCase() === email) || (phone.length === 9 && String(m.Phone).replace(/\D/g, '').slice(-9) === phone)
    || ((String(m.FirstName) + String(m.Surname)).replace(/'/g, '').toLowerCase().replace(/\s/g, '') === nm && ymd_(m.DOB) === ymd_(a.DOB))).slice(0, 5);
}

/** Approve (new member), link (existing member) or decline an application. */
function reviewApplication_(b) {
  const user = requirePerm_(b.token, 'applications.review');
  const e = entity_('applications'), a = mustFind_(e, b.id);
  if (a.Status !== 'Pending') throw userError_('This application has already been ' + String(a.Status).toLowerCase() + '.');
  const action = String(b.decision || ''), note = safe_(String(b.note || ''), 1000);
  if (action === 'decline') {
    if (!note) throw userError_('Add a short note why the application is declined.');
    writeCells_(e, a.AppID, { Status: 'Declined', ReviewedBy: user.Email, ReviewedAt: new Date(), ReviewNote: note });
    log_(user.Email, 'registration_declined', a.AppID, note.replace(/^'/, ''));
    return { status: 'Declined' };
  }
  const ministries = (Array.isArray(b.ministries) ? b.ministries : String(a.MinistryInterests || '').split(',')).map(String).filter(Boolean)
    .filter(x => findRow_(entity_('ministries'), x));
  let memberId;
  if (action === 'link') {
    const m = mustFind_(entity_('members'), b.memberId);
    memberId = m.MemberID;
    const upd = {}; ['Phone', 'Email', 'Address', 'MaritalStatus', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'SupportInterests']
      .forEach(k => { if (a[k] && b.update) upd[k] = a[k]; });
    upd.AppID = a.AppID; writeCells_(entity_('members'), memberId, upd);
  } else if (action === 'approve') {
    memberId = nextId_('M-');
    const now = new Date(), copy = ['FirstName', 'Surname', 'PreferredName', 'DOB', 'Gender', 'Phone', 'Email', 'Address', 'MaritalStatus', 'Education', 'Qualification', 'Institution', 'Employment', 'Occupation', 'JobSeeking', 'Skills', 'SupportInterests'];
    withLock_(() => sheet_('Members').appendRow(TABS.Members.map(h => h === 'MemberID' ? memberId : h === 'Created' || h === 'Updated' ? now : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now)
      : h === 'Consent' ? 'yes' : h === 'AppID' ? a.AppID : h === 'Demo' ? a.Demo : h === 'Notes' ? (a.SpouseName ? "'Spouse (from registration): " + String(a.SpouseName).replace(/^'/, '') : '') : copy.indexOf(h) !== -1 ? a[h] : '')));
    // children named on the form become their own member records, linked to the parent
    if (b.children !== false) {
      let kids = []; try { kids = JSON.parse(String(a.Children || '[]')); } catch (x) { kids = []; }
      kids.forEach(k => {
        const cid = nextId_('M-'), parts = String(k.name).trim().split(/\s+/), first = parts[0], sur = parts.length > 1 ? parts.slice(1).join(' ') : String(a.Surname).replace(/^'/, '');
        withLock_(() => sheet_('Members').appendRow(TABS.Members.map(h => h === 'MemberID' ? cid : h === 'Created' || h === 'Updated' ? now : h === 'FirstName' ? safe_(first, 60) : h === 'Surname' ? safe_(sur, 60)
          : h === 'DOB' ? k.dob : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now) : h === 'Consent' ? 'yes (parent)' : h === 'AppID' ? a.AppID : h === 'Demo' ? a.Demo : '')));
        linkFamily_(memberId, cid, 'Parent', a.Demo);
      });
    }
  } else throw userError_('Choose approve, link or decline.');
  ministries.forEach(mid => {
    if (readTable_('MinistryMembers').some(l => l.MinistryID === mid && l.MemberID === memberId && l.Status === 'Active')) return;
    const lid = nextId_('MM-'), now = new Date();
    withLock_(() => sheet_('MinistryMembers').appendRow(TABS.MinistryMembers.map(h => h === 'LinkID' ? lid : h === 'Created' || h === 'Updated' ? now : h === 'MinistryID' ? mid : h === 'MemberID' ? memberId
      : h === 'Role' ? 'Member' : h === 'Status' ? 'Active' : h === 'Joined' ? ymd_(now) : h === 'Demo' ? a.Demo : '')));
  });
  writeCells_(e, a.AppID, { Status: action === 'link' ? 'Linked' : 'Approved', ReviewedBy: user.Email, ReviewedAt: new Date(), ReviewNote: note, MemberID: memberId });
  log_(user.Email, action === 'link' ? 'registration_linked' : 'registration_approved', a.AppID, 'member ' + memberId + (ministries.length ? '; ministries ' + ministries.join(', ') : ''));
  return { status: action === 'link' ? 'Linked' : 'Approved', memberId };
}
function linkFamily_(a, b2, relation, demo) {
  [[a, b2, relation], [b2, a, RELATION_BACK[relation]]].forEach(x => {
    const id = nextId_('FL-');
    withLock_(() => sheet_('FamilyLinks').appendRow(TABS.FamilyLinks.map(h => h === 'LinkID' ? id : h === 'Created' ? new Date() : h === 'MemberID' ? x[0] : h === 'RelatedID' ? x[1] : h === 'Relation' ? x[2] : h === 'Demo' ? (demo || '') : '')));
  });
}
/** Staff: link two members (both directions). */
function familyLink_(b) {
  const user = requirePerm_(b.token, 'members.edit');
  const m = entity_('members'), a = mustFindScoped_(user, m, b.memberId), r = mustFindScoped_(user, m, b.relatedId);
  if (RELATIONS.indexOf(b.relation) === -1) throw userError_('Choose the relationship.');
  if (a.MemberID === r.MemberID) throw userError_('A person cannot be linked to themselves.');
  if (readTable_('FamilyLinks').some(l => l.MemberID === a.MemberID && l.RelatedID === r.MemberID)) throw userError_('These two are already linked.');
  linkFamily_(a.MemberID, r.MemberID, b.relation, '');
  log_(user.Email, 'family_linked', a.MemberID, b.relation + ' of ' + r.MemberID);
  return { linked: true };
}

/* =====================================================================
 * Ministry dashboards (statistics with drill-down; scope enforced)
 * ===================================================================== */

function ministryStats_(b) {
  const user = requireUser_(b.token);
  const e = entity_('ministries');
  if (!canView_(user, e)) throw userError_('You do not have access to this.', 'forbidden');
  const min = mustFindScoped_(user, e, b.id);
  const links = readTable_('MinistryMembers').filter(l => l.MinistryID === min.MinistryID);
  const active = links.filter(l => l.Status === 'Active'), ids = {}; active.forEach(l => { ids[l.MemberID] = l; });
  const members = readTable_('Members').filter(m => ids[m.MemberID] && m.Status === 'Active');
  const count = (field, opts) => { const o = {}; (opts || []).forEach(k => { o[k] = 0; }); members.forEach(m => { const v = String(m[field] || '').replace(/^'/, '') || 'Not given'; o[v] = (o[v] || 0) + 1; }); return o; };
  const ages = {}; ageGroups_().forEach(g => { ages[g.name] = 0; }); members.forEach(m => { const g = ageGroup_(m.DOB); ages[g] = (ages[g] || 0) + 1; });
  const support = {}; SUPPORT_INTERESTS.forEach(s => { support[s] = 0; }); members.forEach(m => String(m.SupportInterests || '').split(',').filter(Boolean).forEach(s => { support[s] = (support[s] || 0) + 1; }));
  const monthAgo = Date.now() - 30 * 864e5;
  const months = monthKeys_(6), growth = months.map(k => ({ k, label: monthLabel_(k), joined: links.filter(l => period_(l.Joined) === k).length, left: links.filter(l => l.Left && period_(l.Left) === k).length }));
  const upcoming = readTable_('Events').filter(ev => ev.MinistryID === min.MinistryID && day_(ev.Start) >= startOfToday_() && ev.Status !== 'Cancelled').sort((x, y) => day_(x.Start) - day_(y.Start)).slice(0, 5)
    .map(ev => ({ id: ev.EventID, title: String(ev.Title).replace(/^'/, ''), start: ymd_(ev.Start), venue: String(ev.Venue || '').replace(/^'/, '') }));
  return {
    ministry: view_('ministries', min, user), total: members.length, newThisMonth: active.filter(l => day_(l.Joined) >= monthAgo).length,
    leaders: active.filter(l => l.Role !== 'Member').map(l => ({ id: l.MemberID, role: l.Role, name: fullName_(members.find(m => m.MemberID === l.MemberID) || {}) })),
    gender: count('Gender', GENDERS), ageGroups: ages, marital: count('MaritalStatus', MARITAL), education: count('Education'), employment: count('Employment', EMPLOYMENT),
    jobSeeking: members.filter(m => m.JobSeeking === 'Yes').length, support, growth, upcoming,
    canManage: can_(user, 'ministry.members') || can_(user, 'ministries.manage'),
    fund: (() => {
      if (visibleFunds_(user).ids.indexOf(min.MinistryID) === -1) return null;
      const f = fundBalances_({ token: b.token }).funds.find(x => x.id === min.MinistryID);
      const recent = readTable_('BankTransactions').filter(t => t.MinistryID === min.MinistryID).sort((x, y) => day_(y.Date) - day_(x.Date)).slice(0, 8)
        .map(t => ({ id: t.TxID, date: ymd_(t.Date), dir: t.Direction, type: t.Type, amount: num_(t.Amount), ref: String(t.Reference).replace(/^'/, ''), by: String(t.DepositedBy).replace(/^'/, ''), status: t.Status }));
      return Object.assign({}, f, { recent });
    })(),
  };
}

/* =====================================================================
 * Finance: journal, deposits, expenses, reconciliation
 * ===================================================================== */

function accountFor_(category, type) {
  const acc = readTable_('Accounts').find(a => a.Type === type && String(a.Category) === String(category) && a.Status !== 'Closed');
  if (acc) return String(acc.Code);
  const d = DEFAULT_ACCOUNTS.find(a => a[2] === type && a[3] === category);
  return d ? d[0] : (type === 'Income' ? '4090' : '5900');
}
/** Writes one balanced journal entry (debits must equal credits). Returns the entry ID. */
function postJournal_(j, user) {
  const lines = (j.lines || []).map(l => ({ a: String(l.a), dr: Math.round(num_(l.dr) * 100) / 100, cr: Math.round(num_(l.cr) * 100) / 100 })).filter(l => l.dr || l.cr);
  const dr = Math.round(lines.reduce((s, l) => s + l.dr, 0) * 100) / 100, cr = Math.round(lines.reduce((s, l) => s + l.cr, 0) * 100) / 100;
  if (!lines.length || dr !== cr || dr <= 0) throw userError_('A journal entry must balance: debits ' + zar_(dr) + ' vs credits ' + zar_(cr) + '.');
  const known = readTable_('Accounts').map(a => String(a.Code));
  lines.forEach(l => { if (known.length && known.indexOf(l.a) === -1) throw userError_('Account ' + l.a + ' is not in the chart of accounts.'); });
  const id = nextId_('JE-'), now = new Date();
  withLock_(() => sheet_('Journal').appendRow(TABS.Journal.map(h => h === 'EntryID' ? id : h === 'Created' ? now : h === 'Date' ? (j.date || ymd_(now)) : h === 'Source' ? (j.source || '')
    : h === 'Description' ? safe_(j.description || '', 200) : h === 'Lines' ? JSON.stringify(lines) : h === 'Debit' ? dr : h === 'Credit' ? cr : h === 'Status' ? 'Posted'
    : h === 'Reverses' ? (j.reverses || '') : h === 'PostedBy' ? (user ? user.Email : 'system') : h === 'Demo' ? (j.demo || '') : '')));
  return id;
}
/** Reverse a posted entry with its mirror image; the original stays, marked Reversed. */
function reverseJournal_(entryId, reason, user) {
  const e = entity_('journal'), j = mustFind_(e, entryId);
  if (j.Status === 'Reversed') throw userError_('This entry has already been reversed.');
  if (j.Reverses) throw userError_('This entry is itself a reversal.');
  let lines = []; try { lines = JSON.parse(String(j.Lines)); } catch (x) { lines = []; }
  const rid = postJournal_({ date: ymd_(new Date()), source: j.Source, reverses: j.EntryID, description: 'Reversal of ' + j.EntryID + ': ' + String(reason).replace(/^'/, ''), lines: lines.map(l => ({ a: l.a, dr: l.cr, cr: l.dr })) }, user);
  writeCells_(e, j.EntryID, { Status: 'Reversed', ReversedBy: rid });
  return rid;
}
function reverseIncome_(b) {
  const user = requirePerm_(b.token, 'income.record');
  const reason = safe_(String(b.reason || ''), 200); if (!reason) throw userError_('Give a reason for the reversal.');
  const e = entity_('income'), i = mustFind_(e, b.id);
  if (i.Status === 'Reversed') throw userError_('Already reversed.');
  if (i.Status === 'Deposited') throw userError_('This collection is in deposit ' + i.DepositID + '. Correct the deposit first.');
  const je = readTable_('Journal').find(j => j.Source === i.IncomeID && j.Status === 'Posted' && !j.Reverses);
  if (je) reverseJournal_(je.EntryID, reason, user);
  writeCell_(e, i.IncomeID, 'Status', 'Reversed');
  log_(user.Email, 'income_reversed', i.IncomeID, reason.replace(/^'/, ''));
  return { status: 'Reversed' };
}
/** Collected (linked collections) vs deposited, and statement difference after reconciliation. */
function depositMoney_(dep) {
  const ids = String(dep.IncomeIDs || '').split(',').filter(Boolean);
  const linked = Math.round(readTable_('Income').filter(i => ids.indexOf(i.IncomeID) !== -1).reduce((s, i) => s + num_(i.Amount), 0) * 100) / 100;
  const amt = num_(dep.Amount);
  return { Linked: linked, Shortfall: Math.round((linked - amt) * 100) / 100, Kind: amt < linked ? 'Partial' : amt > linked ? 'Over' : 'Full',
    StatementDiff: dep.StatementAmount === '' || dep.StatementAmount === undefined ? null : Math.round((num_(dep.StatementAmount) - amt) * 100) / 100, HasProof: !!dep.ProofFileID };
}
function reconcileDeposit_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const e = entity_('deposits'), dep = mustFind_(e, b.id);
  const amt = Number(String(b.statementAmount).replace(/[\s,R]/g, ''));
  if (!isFinite(amt) || amt < 0) throw userError_('Enter the amount on the bank statement.');
  const date = cleanField_('StatementDate', ['date', { req: 1 }], b.statementDate);
  const status = Math.round(amt * 100) === Math.round(num_(dep.Amount) * 100) ? 'Reconciled' : 'Difference';
  writeCells_(e, dep.DepositID, { StatementDate: date, StatementAmount: Math.round(amt * 100) / 100, Status: status, ReconciledBy: user.Email, ReconciledAt: new Date() });
  log_(user.Email, 'deposit_' + status.toLowerCase(), dep.DepositID, 'statement ' + zar_(amt) + ' vs deposit ' + zar_(dep.Amount));
  return { status };
}

/** Expense workflow: Draft → Submitted → Under review → Approved / Rejected → Paid. Approver is never the requester. */
function expenseAction_(b) {
  const user = requireUser_(b.token);
  const e = entity_('expenses'), x = mustFindScoped_(user, e, b.id);
  const to = String(b.to || ''), mine = String(x.Requester).toLowerCase() === user.Email;
  const need = p => { if (!can_(user, p)) throw userError_('You do not have access to do this.', 'forbidden'); };
  const from = x.Status, upd = {};
  if (to === 'Submitted') { if (from !== 'Draft' && from !== 'Rejected') throw userError_('Only drafts and rejected requests can be submitted.'); if (!mine && !can_(user, 'finance.reconcile')) throw userError_('Only the person who asked can submit this.', 'forbidden'); upd.SubmittedAt = new Date(); }
  else if (to === 'Under review') { need('expenses.approve'); if (from !== 'Submitted') throw userError_('Only submitted requests can be put under review.'); upd.ReviewedBy = user.Email; }
  else if (to === 'Approved' || to === 'Rejected') {
    need('expenses.approve');
    if (['Submitted', 'Under review'].indexOf(from) === -1) throw userError_('Only submitted requests can be approved or rejected.');
    if (mine) throw userError_('Someone else must approve or reject your own request.', 'forbidden');
    const limit = num_(setting_('second_approval_above'));
    if (to === 'Approved' && limit && num_(x.Amount) > limit && !can_(user, 'finance.reconcile') && !can_(user, 'members.sensitive')) throw userError_('Expenses above ' + zar_(limit) + ' need the Senior Pastor or Treasurer to approve.', 'forbidden');
    if (to === 'Approved') { upd.ApprovedBy = user.Email; upd.ApprovedAt = new Date(); upd.RejectReason = ''; }
    else { const r = safe_(String(b.reason || ''), 300); if (!r) throw userError_('Give a reason for rejecting.'); upd.RejectReason = r; upd.ReviewedBy = user.Email; }
  } else if (to === 'Paid') {
    need('expenses.pay');
    if (from !== 'Approved') throw userError_('Only approved expenses can be paid.');
    upd.PaidBy = user.Email; upd.PaidAt = new Date(); upd.PayMethod = PAY_METHODS.indexOf(b.method) !== -1 ? b.method : 'EFT'; upd.PayRef = safe_(String(b.reference || ''), 80);
  } else throw userError_('Unknown step.');
  upd.Status = to;
  writeCells_(e, x.ExpenseID, upd);
  if (to === 'Paid') postJournal_({ date: ymd_(new Date()), source: x.ExpenseID, description: 'Expense ' + x.ExpenseID + ': ' + String(x.Description).replace(/^'/, ''),
    lines: [{ a: accountFor_(x.Category, 'Expense'), dr: x.Amount, cr: 0 }, { a: upd.PayMethod === 'Cash' ? ACC_CASH : ACC_BANK, dr: 0, cr: x.Amount }], demo: x.Demo }, user);
  log_(user.Email, 'expense_' + to.toLowerCase().replace(/\s/g, '_'), x.ExpenseID, from + ' → ' + to + (upd.RejectReason ? ': ' + String(upd.RejectReason).replace(/^'/, '') : '') + ' (' + zar_(x.Amount) + ')');
  if (to === 'Submitted') { try { const ap = readTable_('Users').filter(u => u.Status !== 'disabled' && u.Email !== user.Email && can_(u, 'expenses.approve')).map(u => u.Email); if (ap.length) sendMail_(ap.join(','), 'Expense request ' + x.ExpenseID + ' needs approval', '<p>' + esc_(user.Name || user.Email) + ' asked for ' + esc_(zar_(x.Amount)) + ': ' + esc_(String(x.Description).replace(/^'/, '')) + '.</p>' + siteLink_('/portal/#/expenses/' + x.ExpenseID, 'Review the request')); } catch (y) { /* noted in the app */ } }
  return { status: to };
}

/** Manual adjustment entry (balanced), for corrections the treasurer makes. */
function journalAdjust_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const desc = safe_(String(b.description || ''), 200); if (!desc) throw userError_('Describe the adjustment.');
  const id = postJournal_({ date: cleanField_('Date', ['date', { req: 1 }], b.date), source: 'ADJ', description: 'Adjustment: ' + desc.replace(/^'/, ''), lines: b.lines || [] }, user);
  log_(user.Email, 'journal_adjusted', id, desc.replace(/^'/, ''));
  return { id };
}
function journalReverse_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const reason = safe_(String(b.reason || ''), 200); if (!reason) throw userError_('Give a reason for the reversal.');
  const j = mustFind_(entity_('journal'), b.id);
  if (j.Source && j.Source !== 'ADJ') throw userError_('Reverse this from its ' + (String(j.Source).indexOf('INC-') === 0 ? 'income record' : 'source record') + ' so both stay in step.');
  const rid = reverseJournal_(j.EntryID, reason, user);
  log_(user.Email, 'journal_reversed', j.EntryID, reason.replace(/^'/, ''));
  return { id: rid };
}
/** Balances per account (trial balance). Debits always equal credits. */
function balances_(to) {
  const acc = {}; readTable_('Accounts').forEach(a => { acc[a.Code] = { code: String(a.Code), name: String(a.Name), type: a.Type, dr: 0, cr: 0 }; });
  readTable_('Journal').filter(j => !to || ymd_(j.Date) <= to).forEach(j => { let ls = []; try { ls = JSON.parse(String(j.Lines)); } catch (x) { ls = []; }
    ls.forEach(l => { const a = acc[l.a] = acc[l.a] || { code: l.a, name: l.a, type: '', dr: 0, cr: 0 }; a.dr += num_(l.dr); a.cr += num_(l.cr); }); });
  return Object.values(acc).map(a => Object.assign(a, { dr: Math.round(a.dr * 100) / 100, cr: Math.round(a.cr * 100) / 100 }));
}

/* =====================================================================
 * Settings
 * ===================================================================== */

const SETTING_KEYS = { company_name: 'Church name', church_address: 'Church address', company_email: 'Church email', company_phone: 'Church phone', church_whatsapp: 'WhatsApp number (with country code)',
  age_groups: 'Age groups (name:from-to, comma separated)', bank_accounts: 'Bank accounts (comma separated)', bank_name: 'Main bank', bank_account_no: 'Main account number',
  second_approval_above: 'Expenses above this need the Senior Pastor or Treasurer (rand, blank = none)', financial_year_start: 'Financial year starts (month 1–12)',
  retention_note: 'Data retention rule (shown to administrators)', privacy_officer: 'Information officer (POPIA)', notify_email: 'Who gets new registrations (emails, comma separated; blank = reviewers)' };
const SETTING_DEFAULTS = { company_name: 'The Blood of Jesus Family Church', age_groups: 'Children:0-12, Teenagers:13-17, Youth:18-35, Adults:36-59, Seniors:60-130',
  bank_accounts: 'Main account', financial_year_start: '1', second_approval_above: '' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const fin = can_(user, 'finance.view'), values = {};
  Object.keys(SETTING_KEYS).forEach(k => { if (['bank_name', 'bank_account_no'].indexOf(k) === -1 || fin || can_(user, 'settings.manage')) values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_(), ageGroups: ageGroups_() };
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  if ('age_groups' in v) { const ok = String(v.age_groups).split(',').every(x => /^\s*[^:]+:\s*\d+\s*-\s*\d+\s*$/.test(x)); if (!ok) throw userError_('Age groups look like: Children:0-12, Teenagers:13-17, Youth:18-35'); }
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      const val = safe_(v[k], 500);
      if (['second_approval_above', 'financial_year_start'].indexOf(k) !== -1 && val !== '' && !(Number(val) >= 0)) throw userError_(SETTING_KEYS[k] + ' must be a number.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS).join(', '));
  return { saved: true };
}
function lists_() {
  const ministries = readTable_('Ministries').filter(m => m.Status === 'Active').map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), color: m.Color || '' }));
  return { genders: GENDERS, marital: MARITAL, education: EDUCATION, employment: EMPLOYMENT, support: SUPPORT_INTERESTS, memberStatuses: MEMBER_STATUSES, appStatuses: APP_STATUSES,
    relations: RELATIONS, ministryStatuses: MINISTRY_STATUSES, ministryRoles: MINISTRY_ROLES, linkStatuses: LINK_STATUSES, incomeCategories: INCOME_CATEGORIES, payMethods: PAY_METHODS,
    incomeStatuses: INCOME_STATUSES, depositStatuses: DEPOSIT_STATUSES, expenseCategories: EXPENSE_CATEGORIES, expenseStatuses: EXPENSE_STATUSES, accountTypes: ACCOUNT_TYPES,
    eventCategories: EVENT_CATEGORIES, eventStatuses: EVENT_STATUSES, taskStatuses: TASK_STATUSES, priorities: PRIORITIES, docCategories: DOC_CATEGORIES, journalStatuses: JOURNAL_STATUSES,
    bankInTypes: BANK_IN_TYPES, bankOutTypes: BANK_OUT_TYPES, bankStatuses: BANK_STATUSES,
    bankAccounts: String(setting_('bank_accounts')).split(',').map(x => x.trim()).filter(Boolean), ministries };
}

/** For the public registration form: choices only. Ministry names and descriptions, never people or numbers. */
function publicLists_() {
  const ministries = readTable_('Ministries').filter(m => m.Status === 'Active')
    .map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), about: String(m.Description || '').replace(/^'/, '').slice(0, 160) }));
  return { church: setting_('company_name'), genders: GENDERS, marital: MARITAL, education: EDUCATION, employment: EMPLOYMENT, support: SUPPORT_INTERESTS, ministries };
}

/* =====================================================================
 * Dashboard, reports and search
 * ===================================================================== */

function period_(d) { const t = new Date(d); return isNaN(t.getTime()) ? '' : t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }
function monthKeys_(n) { const out = [], d = new Date(); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(period_(x)); } return out; }
function monthLabel_(k) { const [y, m] = k.split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + (m === 1 ? ' ' + String(y).slice(2) : ''); }

/** Leadership overview; each block only when the person may see it. Ministry leaders get their ministries. */
function dashboard_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), out = { kpis: {}, charts: {}, attention: [], activity: [] };
  const months = monthKeys_(6), today = startOfToday_(), monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  if (C('members.view') || C('dashboard.view')) {
    const mem = C('members.view') ? readTable_('Members') : [];
    const act = mem.filter(m => m.Status === 'Active');
    if (C('members.view')) {
      out.kpis.members = act.length; out.kpis.newMembers = act.filter(m => day_(m.Joined) >= monthStart).length;
      const g = {}; GENDERS.forEach(x => { g[x] = 0; }); act.forEach(m => { if (m.Gender) g[m.Gender] = (g[m.Gender] || 0) + 1; }); out.charts.gender = g;
      const a = {}; ageGroups_().forEach(x => { a[x.name] = 0; }); act.forEach(m => { const k = ageGroup_(m.DOB); a[k] = (a[k] || 0) + 1; }); out.charts.ages = a;
      out.charts.growth = months.map(k => ({ k, label: monthLabel_(k), joined: mem.filter(m => period_(m.Joined) === k).length }));
    }
  }
  if (C('applications.view')) { const p = readTable_('Applications').filter(x => x.Status === 'Pending'); out.kpis.pending = p.length; if (p.length) out.attention.push({ kind: 'applications', text: p.length + ' membership registration' + (p.length === 1 ? '' : 's') + ' waiting for review', href: '#/applications' }); }
  if (canView_(user, entity_('ministries'))) {
    const f = scopeFn_(user, entity_('ministries')), mins = readTable_('Ministries').filter(m => m.Status === 'Active' && (!f || f(m))), links = readTable_('MinistryMembers').filter(l => l.Status === 'Active');
    out.ministries = mins.map(m => ({ id: m.MinistryID, name: String(m.Name).replace(/^'/, ''), color: m.Color || '', members: links.filter(l => l.MinistryID === m.MinistryID).length }));
    out.kpis.ministries = mins.length;
  }
  if (canView_(user, entity_('events'))) {
    const f = scopeFn_(user, entity_('events'));
    out.upcoming = readTable_('Events').filter(ev => (!f || f(ev)) && ev.Status !== 'Cancelled' && day_(ev.End || ev.Start) >= today).sort((x, y) => day_(x.Start) - day_(y.Start)).slice(0, 6)
      .map(ev => ({ id: ev.EventID, title: String(ev.Title).replace(/^'/, ''), start: ymd_(ev.Start), venue: String(ev.Venue || '').replace(/^'/, ''), ministry: ev.MinistryID, color: colorsMap_()[ev.MinistryID] || '' }));
    out.kpis.upcomingEvents = out.upcoming.length;
    const tf = scopeFn_(user, entity_('tasks')), mine = readTable_('Tasks').filter(t => String(t.Owner).toLowerCase() === user.Email && t.Status !== 'Done' && (!tf || tf(t)));
    out.kpis.myTasks = mine.length;
    const late = mine.filter(t => t.Due && day_(t.Due) < today).length; if (late) out.attention.push({ kind: 'tasks', text: late + ' of your tasks ' + (late === 1 ? 'is' : 'are') + ' overdue', href: '#/tasks' });
  }
  if (C('finance.view')) {
    const inc = readTable_('Income').filter(i => i.Status !== 'Reversed'), exp = readTable_('Expenses');
    out.kpis.incomeMonth = Math.round(inc.filter(i => day_(i.Date) >= monthStart).reduce((s, i) => s + num_(i.Amount), 0) * 100) / 100;
    out.kpis.expensesMonth = Math.round(exp.filter(x => x.Status === 'Paid' && day_(x.PaidAt) >= monthStart).reduce((s, x) => s + num_(x.Amount), 0) * 100) / 100;
    const bal = balances_(); const bank = bal.filter(a => a.code === ACC_BANK).reduce((s, a) => s + a.dr - a.cr, 0), cash = bal.filter(a => a.code === ACC_CASH).reduce((s, a) => s + a.dr - a.cr, 0);
    out.kpis.bank = Math.round(bank * 100) / 100; out.kpis.cashNotDeposited = Math.round(cash * 100) / 100;
    out.charts.money = months.map(k => ({ k, label: monthLabel_(k), income: Math.round(inc.filter(i => period_(i.Date) === k).reduce((s, i) => s + num_(i.Amount), 0)), expenses: Math.round(exp.filter(x => x.Status === 'Paid' && period_(x.PaidAt) === k).reduce((s, x) => s + num_(x.Amount), 0)) }));
    const byCat = {}; exp.filter(x => x.Status === 'Paid' && day_(x.PaidAt) >= new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1).getTime()).forEach(x => { byCat[x.Category] = (byCat[x.Category] || 0) + num_(x.Amount); });
    out.charts.expenseCats = byCat;
    const waiting = exp.filter(x => ['Submitted', 'Under review'].indexOf(x.Status) !== -1); if (waiting.length && C('expenses.approve')) out.attention.push({ kind: 'expenses', text: waiting.length + ' expense request' + (waiting.length === 1 ? '' : 's') + ' to approve', href: '#/expenses' });
    const toPay = exp.filter(x => x.Status === 'Approved'); if (toPay.length && C('expenses.pay')) out.attention.push({ kind: 'expenses', text: toPay.length + ' approved expense' + (toPay.length === 1 ? '' : 's') + ' to pay', href: '#/expenses' });
    const undeposited = inc.filter(i => i.Status === 'Recorded' && day_(i.Date) < today - 3 * 864e5); if (undeposited.length) out.attention.push({ kind: 'deposits', text: undeposited.length + ' cash collection' + (undeposited.length === 1 ? '' : 's') + ' not yet deposited (older than 3 days)', href: '#/income' });
    const noProof = readTable_('Deposits').filter(d => !d.ProofFileID); if (noProof.length) out.attention.push({ kind: 'deposits', text: noProof.length + ' deposit' + (noProof.length === 1 ? '' : 's') + ' without proof attached', href: '#/deposits' });
    const diff = readTable_('Deposits').filter(d => d.Status === 'Difference'); if (diff.length) out.attention.push({ kind: 'deposits', text: diff.length + ' deposit' + (diff.length === 1 ? '' : 's') + ' differ from the bank statement', href: '#/deposits' });
  } else if (C('expenses.request')) {
    const mine = readTable_('Expenses').filter(x => String(x.Requester).toLowerCase() === user.Email);
    out.myExpenses = EXPENSE_STATUSES.map(s => ({ status: s, n: mine.filter(x => x.Status === s).length })).filter(x => x.n);
  }
  if (C('finance.view') || C('ministry.finance') || C('banking.record')) {
    const fb = fundBalances_({ token: b.token });
    if (fb.funds.length) { out.funds = fb.funds.map(f => ({ id: f.id, name: f.name, color: f.color, balance: f.balance, moneyIn: f.moneyIn, moneyOut: f.moneyOut, pending: f.pending, last: f.last })); out.fundTotal = fb.total; }
    const txs = readTable_('BankTransactions');
    if (C('finance.reconcile')) { const toCheck = txs.filter(t => t.Status === 'Submitted' && String(t.RecordedBy).toLowerCase() !== user.Email); if (toCheck.length) out.attention.push({ kind: 'banking', text: toCheck.length + ' bank slip' + (toCheck.length === 1 ? '' : 's') + ' to check against the bank statement', href: '#/banking' }); }
    const myQ = txs.filter(t => t.Status === 'Queried' && String(t.RecordedBy).toLowerCase() === user.Email); if (myQ.length) out.attention.push({ kind: 'banking', text: 'The treasurer has a question about ' + myQ.length + ' of your bank slips', href: '#/banking' });
    if (C('banking.record') && !C('finance.view')) out.kpis.mySlips = txs.filter(t => String(t.RecordedBy).toLowerCase() === user.Email && t.Status !== 'Reversed').length;
  }
  if (C('audit.view')) out.activity = readTail_('Activity', 12).reverse().map(a => ({ time: iso_(a.Time), actor: namesMap_(user)[a.Actor] || a.Actor, action: a.Action, target: a.Target, details: a.Details }));
  return out;
}

/** Reports: each section only for people who may see the records behind it. */
function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const from = String(b.from || ymd_(new Date(new Date().getFullYear(), 0, 1)));
  const to = String(b.to || ymd_(new Date()));
  const inRange = d => { const s = ymd_(d); return s && s >= from && s <= to; };
  const out = { from, to, generated: iso_(new Date()), sections: [] };
  const months = []; { let d = new Date(from); d.setDate(1); const end = new Date(to); while (d <= end && months.length < 36) { months.push(period_(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  const minFilter = String(b.ministry || '');
  if (C('members.view')) {
    const mem = readTable_('Members'), act = mem.filter(m => m.Status === 'Active');
    out.sections.push({ id: 'membership', title: 'Membership by status', columns: ['Status', 'Members'], rows: MEMBER_STATUSES.map(s => [s, mem.filter(m => m.Status === s).length]), totals: ['Total', mem.length] });
    out.sections.push({ id: 'growth', title: 'New members by month', columns: ['Month', 'Joined'], rows: months.map(k => [monthLabel_(k) + ' ' + k.slice(0, 4), mem.filter(m => period_(m.Joined) === k).length]) });
    const groups = ageGroups_().map(g => g.name).concat(['Unknown']);
    out.sections.push({ id: 'demographics', title: 'Active members by age group and gender', columns: ['Age group'].concat(GENDERS).concat(['Total']),
      rows: groups.map(g => { const x = act.filter(m => ageGroup_(m.DOB) === g); return [g].concat(GENDERS.map(s => x.filter(m => m.Gender === s).length)).concat([x.length]); }).filter(r => r[r.length - 1]) });
    out.sections.push({ id: 'marital', title: 'Active members by marital status', columns: ['Marital status', 'Members'], rows: MARITAL.map(s => [s, act.filter(m => m.MaritalStatus === s).length]).concat([['Not given', act.filter(m => !m.MaritalStatus).length]]) });
  }
  const minE = entity_('ministries');
  if (canView_(user, minE)) {
    const f = scopeFn_(user, minE), links = readTable_('MinistryMembers'), mem = readTable_('Members'), byId = {}; mem.forEach(m => { byId[m.MemberID] = m; });
    const mins = readTable_('Ministries').filter(m => (!f || f(m)) && (!minFilter || m.MinistryID === minFilter));
    out.sections.push({ id: 'ministries', title: 'Members per ministry', columns: ['Ministry', 'Active members', 'Female', 'Male', 'Joined in period', 'Left in period', 'Seeking work'],
      rows: mins.map(m => { const l = links.filter(x => x.MinistryID === m.MinistryID), a = l.filter(x => x.Status === 'Active').map(x => byId[x.MemberID]).filter(Boolean);
        return [String(m.Name).replace(/^'/, ''), a.length, a.filter(x => x.Gender === 'Female').length, a.filter(x => x.Gender === 'Male').length, l.filter(x => inRange(x.Joined)).length, l.filter(x => x.Left && inRange(x.Left)).length, a.filter(x => x.JobSeeking === 'Yes').length]; }) });
    const edu = {}, emp = {};
    mins.forEach(m => links.filter(x => x.MinistryID === m.MinistryID && x.Status === 'Active').forEach(x => { const p = byId[x.MemberID]; if (!p) return; const e1 = p.Education || 'Not given', e2 = p.Employment || 'Not given'; edu[e1] = (edu[e1] || 0) + 1; emp[e2] = (emp[e2] || 0) + 1; }));
    out.sections.push({ id: 'education', title: 'Education (members of these ministries)', columns: ['Education', 'Members'], rows: Object.keys(edu).map(k => [k, edu[k]]) });
    out.sections.push({ id: 'employment', title: 'Employment (members of these ministries)', columns: ['Employment', 'Members'], rows: Object.keys(emp).map(k => [k, emp[k]]) });
  }
  const evE = entity_('events');
  if (canView_(user, evE)) {
    const f = scopeFn_(user, evE), ev = readTable_('Events').filter(x => (!f || f(x)) && inRange(x.Start) && (!minFilter || x.MinistryID === minFilter));
    out.sections.push({ id: 'events', title: 'Events and programmes in period', columns: ['Status', 'Events', 'Budget'], money: [2], rows: EVENT_STATUSES.map(s => [s, ev.filter(x => x.Status === s).length, ev.filter(x => x.Status === s).reduce((t, x) => t + num_(x.Budget), 0)]) });
  }
  if (C('finance.view') || C('ministry.finance')) {
    const vis = visibleFunds_(user), ids = vis.ids.filter(id => !minFilter || id === minFilter);
    if (ids.length) {
      const tx = readTable_('BankTransactions').filter(t => t.Status !== 'Reversed' && inRange(t.Date) && ids.indexOf(String(t.MinistryID || '')) !== -1);
      const sum = (list, dir) => Math.round(list.filter(t => t.Direction === dir).reduce((s, t) => s + num_(t.Amount), 0) * 100) / 100;
      out.sections.push({ id: 'funds', title: 'Money per fund (bank slips)', columns: ['Fund', 'Money in', 'Money out', 'Net'], money: [1, 2, 3],
        rows: ids.map(id => { const x = tx.filter(t => String(t.MinistryID || '') === id); return [bankFundName_(id, vis.names), sum(x, 'In'), sum(x, 'Out'), Math.round((sum(x, 'In') - sum(x, 'Out')) * 100) / 100]; }),
        totals: ['Total', sum(tx, 'In'), sum(tx, 'Out'), Math.round((sum(tx, 'In') - sum(tx, 'Out')) * 100) / 100] });
      out.sections.push({ id: 'slips', title: 'Bank slips: money in and out by month', columns: ['Month', 'Money in', 'Money out', 'Net'], money: [1, 2, 3],
        rows: months.map(k => { const x = tx.filter(t => period_(t.Date) === k); return [monthLabel_(k) + ' ' + k.slice(0, 4), sum(x, 'In'), sum(x, 'Out'), Math.round((sum(x, 'In') - sum(x, 'Out')) * 100) / 100]; }) });
      const types = {}; tx.filter(t => t.Direction === 'In').forEach(t => { types[t.Type] = (types[t.Type] || 0) + num_(t.Amount); });
      out.sections.push({ id: 'slipTypes', title: 'Money in by type (bank slips)', columns: ['Type', 'Amount'], money: [1], rows: BANK_IN_TYPES.filter(t => types[t]).map(t => [t, Math.round(types[t] * 100) / 100]) });
    }
  }
  if (C('finance.view')) {
    const inc = readTable_('Income').filter(i => i.Status !== 'Reversed' && inRange(i.Date)), exp = readTable_('Expenses').filter(x => x.Status === 'Paid' && inRange(x.PaidAt)), dep = readTable_('Deposits').filter(d => inRange(d.Date));
    out.sections.push({ id: 'income', title: 'Income by category and month', columns: ['Month'].concat(INCOME_CATEGORIES).concat(['Total']), money: INCOME_CATEGORIES.map((x, i) => i + 1).concat([INCOME_CATEGORIES.length + 1]),
      rows: months.map(k => { const x = inc.filter(i => period_(i.Date) === k); const v = INCOME_CATEGORIES.map(c => x.filter(i => i.Category === c).reduce((s, i) => s + num_(i.Amount), 0)); return [monthLabel_(k) + ' ' + k.slice(0, 4)].concat(v).concat([v.reduce((s, n) => s + n, 0)]); }),
      totals: ['Total'].concat(INCOME_CATEGORIES.map(c => inc.filter(i => i.Category === c).reduce((s, i) => s + num_(i.Amount), 0))).concat([inc.reduce((s, i) => s + num_(i.Amount), 0)]) });
    out.sections.push({ id: 'cashflow', title: 'Income and expenses by month', columns: ['Month', 'Income', 'Expenses paid', 'Surplus'], money: [1, 2, 3],
      rows: months.map(k => { const i = inc.filter(x => period_(x.Date) === k).reduce((s, x) => s + num_(x.Amount), 0), e = exp.filter(x => period_(x.PaidAt) === k).reduce((s, x) => s + num_(x.Amount), 0); return [monthLabel_(k) + ' ' + k.slice(0, 4), i, e, Math.round((i - e) * 100) / 100]; }) });
    out.sections.push({ id: 'expenses', title: 'Expenses paid by category', columns: ['Category', 'Expenses', 'Amount'], money: [2], rows: EXPENSE_CATEGORIES.map(c => [c, exp.filter(x => x.Category === c).length, exp.filter(x => x.Category === c).reduce((s, x) => s + num_(x.Amount), 0)]).filter(r => r[1]),
      totals: ['Total', exp.length, exp.reduce((s, x) => s + num_(x.Amount), 0)] });
    const cashIn = inc.filter(i => CASH_METHODS.indexOf(i.Method) !== -1).reduce((s, i) => s + num_(i.Amount), 0), deposited = dep.reduce((s, d) => s + num_(d.Amount), 0);
    out.sections.push({ id: 'banking', title: 'Collected, deposited and reconciled', columns: ['Measure', 'Amount'], money: [1],
      rows: [['Cash and cheques collected', cashIn], ['Paid straight into the bank (EFT, card, QR)', inc.filter(i => CASH_METHODS.indexOf(i.Method) === -1).reduce((s, i) => s + num_(i.Amount), 0)], ['Deposited at the bank', deposited],
        ['Deposits reconciled to the statement', dep.filter(d => d.Status === 'Reconciled').reduce((s, d) => s + num_(d.Amount), 0)], ['Reconciliation differences', dep.filter(d => d.Status === 'Difference').reduce((s, d) => s + (num_(d.StatementAmount) - num_(d.Amount)), 0)]] });
    const yr = Number(String(to).slice(0, 4)), budgets = readTable_('Budgets').filter(x => Number(x.Year) === yr);
    if (budgets.length) out.sections.push({ id: 'budget', title: 'Budget versus actual (' + yr + ')', columns: ['Category', 'Budget', 'Actual', 'Difference'], money: [1, 2, 3],
      rows: budgets.map(bu => { const isInc = INCOME_CATEGORIES.indexOf(bu.Category) !== -1; const act = isInc ? readTable_('Income').filter(i => i.Status !== 'Reversed' && i.Category === bu.Category && String(ymd_(i.Date)).slice(0, 4) === String(yr)).reduce((s, i) => s + num_(i.Amount), 0)
        : readTable_('Expenses').filter(x => x.Status === 'Paid' && x.Category === bu.Category && (!bu.MinistryID || x.MinistryID === bu.MinistryID) && String(ymd_(x.PaidAt)).slice(0, 4) === String(yr)).reduce((s, x) => s + num_(x.Amount), 0);
        return [bu.Category + (bu.MinistryID ? ' (' + (namesMap_(user)[bu.MinistryID] || bu.MinistryID) + ')' : ''), num_(bu.Amount), act, num_(bu.Amount) - act]; }) });
    const tb = balances_(to);
    out.sections.push({ id: 'trial', title: 'Trial balance at ' + to, columns: ['Account', 'Debit', 'Credit'], money: [1, 2],
      rows: tb.filter(a => a.dr || a.cr).map(a => { const net = a.dr - a.cr; return [a.code + ' ' + a.name, net > 0 ? net : 0, net < 0 ? -net : 0]; }),
      totals: ['Total', tb.reduce((s, a) => s + Math.max(0, a.dr - a.cr), 0), tb.reduce((s, a) => s + Math.max(0, a.cr - a.dr), 0)] });
  }
  return out;
}

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  const add = (name, label, text) => {
    const e = entity_(name); if (!canView_(user, e)) return; const f = scopeFn_(user, e);
    readTable_(e.tab).forEach(r => { if (out.length >= 30 || (f && !f(r))) return; const t = text(r); if (t.toLowerCase().indexOf(q) !== -1) out.push({ entity: name, id: String(r[e.id]), label, title: e.title(r).replace(/^'/, '') }); });
  };
  add('members', 'Member', r => r.MemberID + ' ' + fullName_(r) + ' ' + r.FirstName + ' ' + (can_(user, 'members.view') ? r.Phone + ' ' + r.Email : ''));
  add('applications', 'Registration', r => r.AppID + ' ' + r.FirstName + ' ' + r.Surname + ' ' + r.Email);
  add('ministries', 'Ministry', r => r.MinistryID + ' ' + r.Name);
  add('events', 'Event', r => r.EventID + ' ' + r.Title + ' ' + r.Venue);
  add('expenses', 'Expense', r => r.ExpenseID + ' ' + r.Description);
  add('income', 'Income', r => r.IncomeID + ' ' + r.Category + ' ' + r.Service + ' ' + r.Description);
  add('deposits', 'Deposit', r => r.DepositID + ' ' + r.Reference);
  add('documents', 'Document', r => r.DocID + ' ' + r.Title + ' ' + r.FileName);
  return { results: out };
}

Object.assign(ACTIONS, {
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  memberLookup: memberLookup_,
  reviewApplication: reviewApplication_,
  familyLink: familyLink_,
  ministryStats: ministryStats_,
  reverseIncome: reverseIncome_,
  reconcileDeposit: reconcileDeposit_,
  expenseAction: expenseAction_,
  journalAdjust: journalAdjust_,
  journalReverse: journalReverse_,
  dashboard: dashboard_,
  report: report_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});

/** Creates tabs, the chart of accounts and default settings (called from setup()). */
function churchSetup_() {
  Object.keys(TABS).forEach(n => sheet_(n));
  if (!readTable_('Accounts').length) {
    const now = new Date();
    withLock_(() => { const sh = sheet_('Accounts'); DEFAULT_ACCOUNTS.forEach(a => sh.appendRow([a[0], now, a[1], a[2], a[3], 'Active', ''])); });
  }
}

/* ======================= Banking.gs ======================= */
/* =====================================================================
 * Bank deposits and payments with the slip (proof of payment)
 *
 * How the church works: after the service the offering is counted, someone takes it to the bank,
 * and comes back with a deposit slip. Notes the machine rejects stay behind as petty cash.
 * Every bank movement (money in or out) is recorded here by the person who made it:
 * date, who deposited/paid, fund (general church or a ministry), type, reference,
 * the amount typed twice exactly as on the slip, and a photo of the slip.
 * The photo goes to Drive: Church Operations Files/Finance/Bank slips/<Money in|Money out>/<yyyy-mm>.
 * Each fund (the church and each ministry) then has its own balance, and the chairperson and treasurer
 * of a ministry see their own fund and slips. The treasurer checks each slip against the bank statement.
 * ===================================================================== */

const BANK_IN_TYPES = ['Offering', 'Tithes', 'Fundraising', 'Donation', 'Thanksgiving', 'Special contribution', 'Building fund', 'Other money in'];
const BANK_OUT_TYPES = ['Payment', 'Ministry claim', 'Utilities', 'Transport', 'Catering', 'Equipment', 'Bank charges', 'Other money out'];
const BANK_STATUSES = ['Submitted', 'Verified', 'Queried', 'Reversed'];
const BANK_IN_CATEGORY = { 'Offering': 'Offerings', 'Tithes': 'Tithes', 'Fundraising': 'Fundraising', 'Donation': 'Donations', 'Thanksgiving': 'Thanksgiving',
  'Special contribution': 'Special contributions', 'Building fund': 'Building fund', 'Other money in': 'Other income' };
const BANK_OUT_CATEGORY = { 'Payment': 'Other expenses', 'Ministry claim': 'Ministry activities', 'Utilities': 'Utilities', 'Transport': 'Transport', 'Catering': 'Catering',
  'Equipment': 'Equipment', 'Bank charges': 'Bank charges', 'Other money out': 'Other expenses' };
const GENERAL_FUND = 'General church';

ENTITIES.banking = { tab: 'BankTransactions', id: 'TxID', prefix: 'TX-', view: ['finance.view', 'banking.record', 'ministry.finance'], edit: 'finance.reconcile',
  title: r => r.TxID + ' ' + (r.Direction === 'Out' ? 'out ' : 'in ') + zar_(r.Amount),
  scope: u => can_(u, 'finance.view') ? null : (mins => r => String(r.RecordedBy).toLowerCase() === u.Email || (can_(u, 'ministry.finance') && !!r.MinistryID && mins.indexOf(String(r.MinistryID)) !== -1))(ministriesOf_(u)),
  fields: { Date: ['date', { req: 1, lock: 1 }], Direction: ['enum', { opts: ['In', 'Out'], lock: 1 }], Type: ['text', { lock: 1 }], MinistryID: ['ref', { to: 'ministries', lock: 1 }],
    Amount: ['money', { req: 1, lock: 1 }], DepositedBy: ['text', { max: 80, lock: 1 }], Reference: ['text', { max: 80 }], Description: ['long', { max: 500 }] } };

function bankFundName_(ministryId, names) { return ministryId ? (names[ministryId] || ministryId) : GENERAL_FUND; }
function ministryNames_() { const m = {}; readTable_('Ministries').forEach(x => { m[x.MinistryID] = String(x.Name).replace(/^'/, ''); }); return m; }
function cents_(v) { return Math.round(Number(String(v === undefined || v === null ? '' : v).replace(/[\s,R]/g, '')) * 100); }

/** Record one bank deposit or payment, with the slip. b.tx = fields, b.name + b.data = the slip file. */
function recordBankTx_(b) {
  const user = requirePerm_(b.token, 'banking.record');
  const d = b.tx || {};
  const dir = d.Direction === 'Out' ? 'Out' : d.Direction === 'In' ? 'In' : '';
  if (!dir) throw userError_('Choose money in (a deposit) or money out (a payment).');
  const date = cleanField_('Date', ['date', { req: 1 }], d.Date);
  if (day_(date) > startOfToday_() + 86400000) throw userError_('The date cannot be in the future.');
  const types = dir === 'In' ? BANK_IN_TYPES : BANK_OUT_TYPES;
  if (types.indexOf(String(d.Type)) === -1) throw userError_('Choose what the money was for.');
  let ministry = String(d.MinistryID || '');
  if (ministry) { const m = readTable_('Ministries').find(x => x.MinistryID === ministry); if (!m) throw userError_('Choose the ministry from the list.'); }
  const amtC = cents_(d.Amount), confC = cents_(d.AmountConfirm);
  if (!(amtC > 0)) throw userError_('Enter the amount on the slip.');
  if (amtC !== confC) throw userError_('The two amounts do not match. Type the amount exactly as it appears on the slip, twice.');
  if (d.SlipMatches !== true && d.SlipMatches !== 'yes') throw userError_('Confirm that the amount matches the slip.');
  let rejC = 0, rejNote = '';
  if (dir === 'In' && d.Rejected !== '' && d.Rejected !== undefined && d.Rejected !== null) {
    rejC = cents_(d.Rejected);
    if (!(rejC >= 0)) throw userError_('Check the amount the machine rejected.');
    rejNote = safe_(String(d.RejectNote || ''), 300);
    if (rejC > 0 && !rejNote.replace(/^'/, '').trim()) throw userError_('Say what happened to the rejected notes (for example: kept as petty cash by the treasurer).');
  }
  const by = safe_(String(d.DepositedBy || '').trim(), 80);
  if (by.replace(/^'/, '').trim().split(/\s+/).length < 2) throw userError_('Write the full name (name and surname) of the person who ' + (dir === 'In' ? 'deposited' : 'paid') + ' the money.');
  const ref = safe_(String(d.Reference || '').trim(), 80);
  if (!ref.replace(/^'/, '')) throw userError_('Enter the reference used on the slip (for example: Offering 7 Dec, or Youth fundraising).');
  const up = checkUpload_(b, PROOF_EXT); // the slip is mandatory
  const amount = amtC / 100, rejected = rejC / 100;
  if (!b.confirmDuplicate) {
    const dup = readTable_('BankTransactions').find(t => t.Status !== 'Reversed' && ymd_(t.Date) === date && t.Direction === dir && cents_(t.Amount) === amtC && String(t.MinistryID || '') === ministry);
    if (dup) throw userError_('A slip for ' + zar_(amount) + ' on ' + date + ' is already recorded (' + dup.TxID + '). If this is a different slip, tick "This is a different slip" and save again.', 'duplicate');
  }
  const names = ministryNames_(), fund = bankFundName_(ministry, names);
  const id = nextId_('TX-'), now = new Date();
  // the slip, named so it can be found in Drive without the system
  const root = subfolder_(subfolder_(filesRoot_(), 'Finance'), 'Bank slips');
  const folder = subfolder_(subfolder_(root, dir === 'In' ? 'Money in' : 'Money out'), date.slice(0, 7));
  const fname = (date + ' ' + d.Type + ' ' + fund + ' R' + amount.toFixed(2) + ' ' + id + '.' + up.ext).replace(/[\\/:*?"<>|]+/g, ' ');
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), fname));
  f.setDescription('Bank slip ' + id + ' (' + (dir === 'In' ? 'money in' : 'money out') + ', ' + d.Type + ', ' + fund + ', ' + zar_(amount) + '), slip date ' + date + ', uploaded ' + iso_(now) + ' by ' + user.Email + '. Reference: ' + ref.replace(/^'/, ''));
  // the books: money in → bank (+ petty cash for rejected notes) / income; money out → expense / bank
  const lines = dir === 'In'
    ? [{ a: ACC_BANK, dr: amount, cr: 0 }].concat(rejected ? [{ a: ACC_CASH, dr: rejected, cr: 0 }] : []).concat([{ a: accountFor_(BANK_IN_CATEGORY[d.Type], 'Income'), dr: 0, cr: amount + rejected }])
    : [{ a: accountFor_(BANK_OUT_CATEGORY[d.Type], 'Expense'), dr: amount, cr: 0 }, { a: ACC_BANK, dr: 0, cr: amount }];
  const je = postJournal_({ date, source: id, description: (dir === 'In' ? 'Deposit: ' : 'Payment: ') + d.Type + ' (' + fund + '), ' + ref.replace(/^'/, ''), lines, demo: d.Demo === 'yes' && typeof BROWSER_DEMO_ !== 'undefined' ? 'yes' : '' }, user);
  const vals = { TxID: id, Created: now, Date: date, Direction: dir, Type: d.Type, MinistryID: ministry, Amount: amount, Rejected: rejected || '', Counted: dir === 'In' ? amount + rejected : '',
    RejectNote: rejNote, DepositedBy: by, Reference: ref, Description: safe_(String(d.Description || ''), 500), BankAccount: safe_(String(d.BankAccount || setting_('bank_name') || 'Main account'), 80),
    ProofFileID: f.getId(), ProofName: fname, ProofUploadedAt: now, Status: 'Submitted', RecordedBy: user.Email, JournalID: je };
  withLock_(() => sheet_('BankTransactions').appendRow(TABS.BankTransactions.map(h => h in vals ? vals[h] : '')));
  log_(user.Email, dir === 'In' ? 'bank_deposit_recorded' : 'bank_payment_recorded', id, zar_(amount) + ' ' + d.Type + ' ' + fund + (rejected ? ', rejected ' + zar_(rejected) : ''));
  try {
    const to = readTable_('Users').filter(u => u.Email !== user.Email && u.Status !== 'disabled' && can_(u, 'finance.reconcile')).map(u => u.Email);
    if (to.length) sendMail_(to.join(','), 'New bank slip to check: ' + zar_(amount) + ' ' + (dir === 'In' ? 'in' : 'out') + ' (' + fund + ')',
      `<p>${esc_(by.replace(/^'/, ''))} recorded ${dir === 'In' ? 'a deposit' : 'a payment'} of <b>${esc_(zar_(amount))}</b> on ${esc_(date)} for ${esc_(fund)} (${esc_(d.Type)}), reference "${esc_(ref.replace(/^'/, ''))}".${rejected ? ' The machine rejected ' + esc_(zar_(rejected)) + ' (petty cash).' : ''}</p><p>Open ${esc_(id)} in the Church Operations Centre to check the slip against the bank statement.</p>`);
  } catch (x) { /* recorded either way */ }
  return { id, journal: je, file: fname };
}

/** Treasurer checks a slip against the bank statement: Verified, or Queried with a note. The recorder can answer a query. */
function bankTxAction_(b) {
  const user = requireUser_(b.token);
  const e = entity_('banking'), t = mustFindScoped_(user, e, b.id);
  const to = String(b.to || ''), note = safe_(String(b.note || ''), 500);
  if (t.Status === 'Reversed') throw userError_('This slip was reversed.');
  if (to === 'Verified' || to === 'Queried') {
    if (!can_(user, 'finance.reconcile')) throw userError_('Only the treasurer checks slips against the bank statement.', 'forbidden');
    if (String(t.RecordedBy).toLowerCase() === user.Email) throw userError_('Someone else must check a slip you recorded.');
    if (to === 'Queried' && !note.replace(/^'/, '').trim()) throw userError_('Say what is wrong, so the person who recorded it can fix it.');
    writeCells_(e, t.TxID, { Status: to, VerifiedBy: user.Email, VerifiedAt: new Date(), QueryNote: to === 'Queried' ? note : t.QueryNote });
    log_(user.Email, to === 'Verified' ? 'bank_slip_verified' : 'bank_slip_queried', t.TxID, note.replace(/^'/, ''));
    if (to === 'Queried') { try { sendMail_(String(t.RecordedBy), 'Question about bank slip ' + t.TxID, `<p>The treasurer has a question about ${esc_(t.TxID)} (${esc_(zar_(t.Amount))} on ${esc_(ymd_(t.Date))}):</p><p>${esc_(note.replace(/^'/, ''))}</p>`); } catch (x) { /* logged */ } }
    return { status: to };
  }
  if (to === 'Submitted') {
    if (t.Status !== 'Queried') throw userError_('Only a queried slip can be sent back.');
    if (String(t.RecordedBy).toLowerCase() !== user.Email && !can_(user, 'finance.reconcile')) throw userError_('You do not have access to do this.', 'forbidden');
    if (!note.replace(/^'/, '').trim()) throw userError_('Answer the question before sending it back.');
    writeCells_(e, t.TxID, { Status: 'Submitted', QueryNote: String(t.QueryNote).replace(/^'/, '') + ' | Answer: ' + note.replace(/^'/, '') });
    log_(user.Email, 'bank_slip_answered', t.TxID, note.replace(/^'/, ''));
    return { status: 'Submitted' };
  }
  throw userError_('Unknown step.');
}

/** A slip recorded wrongly is reversed (never deleted): mirror journal entry, status Reversed. Then record it again correctly. */
function reverseBankTx_(b) {
  const user = requirePerm_(b.token, 'finance.reconcile');
  const reason = safe_(String(b.reason || ''), 200); if (!reason.replace(/^'/, '').trim()) throw userError_('Give a reason for the reversal.');
  const e = entity_('banking'), t = mustFind_(e, b.id);
  if (t.Status === 'Reversed') throw userError_('Already reversed.');
  if (t.JournalID) { const j = findRow_(entity_('journal'), t.JournalID); if (j && j.Status === 'Posted') reverseJournal_(t.JournalID, reason, user); }
  writeCells_(e, t.TxID, { Status: 'Reversed', QueryNote: 'Reversed: ' + reason.replace(/^'/, '') });
  log_(user.Email, 'bank_slip_reversed', t.TxID, reason.replace(/^'/, ''));
  return { status: 'Reversed' };
}

/** Which funds may this person see? finance.view: the church and every ministry; ministry.finance: their own ministries. */
function visibleFunds_(user) {
  const names = ministryNames_();
  if (can_(user, 'finance.view')) return { all: true, ids: [''].concat(readTable_('Ministries').filter(m => m.Status !== 'Paused').map(m => m.MinistryID)), names };
  if (can_(user, 'ministry.finance')) return { all: false, ids: ministriesOf_(user).filter(id => names[id]), names };
  return { all: false, ids: [], names };
}
/** Balance per fund from the bank slips: money in minus money out (reversed slips excluded). */
function fundBalances_(b) {
  const user = requireUser_(b.token);
  const vis = visibleFunds_(user);
  if (!vis.ids.length && !can_(user, 'banking.record')) throw userError_('You do not have access to this.', 'forbidden');
  const colors = {}; readTable_('Ministries').forEach(m => { colors[m.MinistryID] = m.Color; });
  const now = new Date(), months = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push({ key: ymd_(d).slice(0, 7), label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] }); }
  const funds = {};
  vis.ids.forEach(id => { funds[id] = { id, name: bankFundName_(id, vis.names), color: id ? colors[id] || '' : '#b91c1c', moneyIn: 0, moneyOut: 0, pettyCash: 0, pending: 0, queried: 0, count: 0, last: '', byType: {}, months: months.map(m => ({ label: m.label, key: m.key, moneyIn: 0, moneyOut: 0 })) }; });
  readTable_('BankTransactions').forEach(t => {
    if (t.Status === 'Reversed') return;
    const id = String(t.MinistryID || ''), f = funds[id]; if (!f) return;
    const amt = num_(t.Amount), date = ymd_(t.Date);
    if (t.Direction === 'Out') f.moneyOut += amt; else { f.moneyIn += amt; f.pettyCash += num_(t.Rejected); }
    if (t.Status === 'Submitted') f.pending += amt; if (t.Status === 'Queried') f.queried += 1;
    f.count++; if (date > f.last) f.last = date;
    const k = (t.Direction === 'Out' ? 'Out: ' : 'In: ') + t.Type; f.byType[k] = (f.byType[k] || 0) + amt;
    const mo = f.months.find(m => m.key === date.slice(0, 7)); if (mo) { if (t.Direction === 'Out') mo.moneyOut += amt; else mo.moneyIn += amt; }
  });
  const list = vis.ids.map(id => funds[id]).map(f => Object.assign(f, { balance: Math.round((f.moneyIn - f.moneyOut) * 100) / 100, moneyIn: Math.round(f.moneyIn * 100) / 100, moneyOut: Math.round(f.moneyOut * 100) / 100 }));
  const total = vis.all ? list.reduce((s, f) => s + f.balance, 0) : null;
  return { funds: list, total: total === null ? null : Math.round(total * 100) / 100, all: vis.all, inTypes: BANK_IN_TYPES, outTypes: BANK_OUT_TYPES };
}

Object.assign(ACTIONS, {
  recordBankTx: recordBankTx_,
  bankTxAction: bankTxAction_,
  reverseBankTx: reverseBankTx_,
  fundBalances: fundBalances_,
});

/* ======================= Alerts.gs ======================= */
/* =====================================================================
 * Alerts: what needs this person's attention right now, for the bell in the Operations Centre.
 * Only things this person is allowed to see and can act on. Each item has a stable key, so the
 * browser can tell new ones from ones already seen, and a link straight to the record.
 * ===================================================================== */

function alerts_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), me = user.Email, out = [], names = ministryNames_();
  const ago = days => Date.now() - days * 864e5;
  const t = v => { const d = v instanceof Date ? v : new Date(v); return isNaN(d) ? '' : iso_(d); };
  const push = (o) => out.push(Object.assign({ priority: 'normal' }, o));
  const fund = id => id ? (names[id] || id) : GENERAL_FUND;
  const clean = v => String(v === undefined || v === null ? '' : v).replace(/^'/, '');

  // membership registrations from the website
  if (C('applications.review')) {
    readTable_('Applications').filter(a => a.Status === 'Pending').forEach(a => push({ key: 'reg:' + a.AppID, kind: 'registration', icon: 'users', priority: 'high',
      title: 'New member registration', text: clean(a.FirstName) + ' ' + clean(a.Surname) + ' registered online. Review it: approve, link to an existing member, or decline.',
      time: t(a.Created), href: '#/applications/' + a.AppID, action: 'Review' }));
  }
  // bank slips
  const txs = readTable_('BankTransactions');
  if (C('finance.reconcile')) {
    txs.filter(x => x.Status === 'Submitted' && String(x.RecordedBy).toLowerCase() !== me).forEach(x => push({ key: 'slip:' + x.TxID + ':' + t(x.Created), kind: 'slip', icon: 'image', priority: 'high',
      title: (x.Direction === 'Out' ? 'Payment' : 'Deposit') + ' to check: ' + zar_(x.Amount), text: clean(x.DepositedBy) + (x.Direction === 'Out' ? ' paid ' : ' deposited ') + zar_(x.Amount) + ' (' + x.Type + ', ' + fund(x.MinistryID) + ') on ' + ymd_(x.Date) + '. Check the slip against the bank statement.' + (num_(x.Rejected) ? ' The machine rejected ' + zar_(x.Rejected) + '.' : ''),
      time: t(x.Created), href: '#/banking/' + x.TxID, action: 'Check the slip' }));
  }
  txs.filter(x => x.Status === 'Queried' && String(x.RecordedBy).toLowerCase() === me).forEach(x => push({ key: 'query:' + x.TxID + ':' + t(x.VerifiedAt), kind: 'query', icon: 'info', priority: 'high',
    title: 'The treasurer has a question', text: 'About your slip ' + x.TxID + ' (' + zar_(x.Amount) + ', ' + ymd_(x.Date) + '): ' + clean(x.QueryNote), time: t(x.VerifiedAt || x.Created), href: '#/banking/' + x.TxID, action: 'Answer' }));
  if (C('ministry.finance') && !C('finance.view')) {
    const mine = ministriesOf_(user);
    txs.filter(x => x.Status !== 'Reversed' && x.MinistryID && mine.indexOf(String(x.MinistryID)) !== -1 && String(x.RecordedBy).toLowerCase() !== me && day_(x.Created) >= ago(14) && day_(x.Date) >= ago(14))
      .forEach(x => push({ key: 'fund:' + x.TxID, kind: 'fund', icon: 'money', title: fund(x.MinistryID) + ': ' + (x.Direction === 'Out' ? 'money out ' : 'money in ') + zar_(x.Amount),
        text: clean(x.DepositedBy) + ' recorded ' + (x.Direction === 'Out' ? 'a payment' : 'a deposit') + ' for ' + fund(x.MinistryID) + ': ' + x.Type + ', "' + clean(x.Reference) + '".', time: t(x.Created), href: '#/banking/' + x.TxID, action: 'View the slip' }));
  }
  // expenses and claims
  const exps = readTable_('Expenses');
  if (C('expenses.approve')) exps.filter(x => (x.Status === 'Submitted' || x.Status === 'Under review') && String(x.Requester).toLowerCase() !== me).forEach(x => push({ key: 'exp:' + x.ExpenseID + ':' + x.Status, kind: 'expense', icon: 'receipt', priority: 'high',
    title: 'Expense to approve: ' + zar_(x.Amount), text: clean(x.Description) + (x.MinistryID ? ' (' + fund(x.MinistryID) + ')' : '') + ', requested by ' + (namesMap_(user)[String(x.Requester).toLowerCase()] || x.Requester) + '.',
    time: t(x.SubmittedAt || x.Created), href: '#/expenses/' + x.ExpenseID, action: 'Approve or reject' }));
  if (C('expenses.pay')) exps.filter(x => x.Status === 'Approved').forEach(x => push({ key: 'pay:' + x.ExpenseID, kind: 'expense', icon: 'receipt',
    title: 'Approved, ready to pay: ' + zar_(x.Amount), text: clean(x.Description) + '. Pay it and record the payment.', time: t(x.ApprovedAt || x.Created), href: '#/expenses/' + x.ExpenseID, action: 'Pay' }));
  exps.filter(x => String(x.Requester).toLowerCase() === me && ['Approved', 'Rejected', 'Paid'].indexOf(x.Status) !== -1 && day_(x.PaidAt || x.ApprovedAt || x.Updated || x.Created) >= ago(14))
    .forEach(x => push({ key: 'myexp:' + x.ExpenseID + ':' + x.Status, kind: 'expense', icon: x.Status === 'Rejected' ? 'info' : 'check', priority: x.Status === 'Rejected' ? 'high' : 'normal',
      title: 'Your request was ' + x.Status.toLowerCase(), text: clean(x.Description) + ' (' + zar_(x.Amount) + ')' + (x.Status === 'Rejected' ? ': ' + clean(x.RejectReason) : '.'), time: t(x.PaidAt || x.ApprovedAt || x.Updated), href: '#/expenses/' + x.ExpenseID, action: 'Open' }));
  // ministries: new members joining the ministries this person leads
  if (C('ministry.lead') && !C('ministries.view')) {
    const mine = ministriesOf_(user), mem = {}; readTable_('Members').forEach(m => { mem[m.MemberID] = m; });
    readTable_('MinistryMembers').filter(l => mine.indexOf(String(l.MinistryID)) !== -1 && l.Status === 'Active' && day_(l.Created) >= ago(14))
      .forEach(l => push({ key: 'join:' + l.LinkID, kind: 'member', icon: 'user', title: 'New member in ' + fund(l.MinistryID),
        text: (mem[l.MemberID] ? fullName_(mem[l.MemberID]) : l.MemberID) + ' joined ' + fund(l.MinistryID) + '. Welcome them.', time: t(l.Created), href: '#/members/' + l.MemberID, action: 'Open member' }));
  }
  // tasks overdue or due in the next 3 days
  readTable_('Tasks').filter(x => String(x.Owner).toLowerCase() === me && x.Status !== 'Done' && x.Due && day_(x.Due) <= Date.now() + 3 * 864e5)
    .forEach(x => { const late = day_(x.Due) < startOfToday_(); push({ key: 'task:' + x.TaskID + ':' + ymd_(x.Due), kind: 'task', icon: 'checksquare', priority: late ? 'high' : 'normal',
      title: late ? 'Task overdue' : 'Task due soon', text: clean(x.Title) + ' (due ' + ymd_(x.Due) + ').', time: t(x.Due), href: '#/tasks/' + x.TaskID, action: 'Open task' }); });

  out.sort((a, b2) => (a.priority === b2.priority ? 0 : a.priority === 'high' ? -1 : 1) || String(b2.time).localeCompare(String(a.time)));
  return { items: out.slice(0, 40), total: out.length, at: iso_(new Date()) };
}

Object.assign(ACTIONS, { alerts: alerts_ });

/* ======================= Seed.gs ======================= */
/**
 * Setup, the Sheet menu and SAMPLE data.
 *
 * loadDemo_(): invented sample members, ministries, finance and events for demonstrations and training. Every sample
 *   row has Demo = yes and the app labels it "Sample", so removeDemo_() deletes it all before real data is loaded.
 *   No sample record is a real person. Never load sample data into the live church system once real records exist.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#7f1d1d').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church');
  pepper_();
  dataKey_();
  churchSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  log_(me || 'setup', 'setup', 'Operations Centre', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner (system owner): ' + owner + '. Next: run setupFolders once, then open the Operations Centre sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Church Admin')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Create Drive folders', 'setupFolders')
    .addItem('Set website address', 'menuSiteUrl_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load sample data (training only)', 'menuLoadDemo_')
    .addItem('Remove sample data', 'menuRemoveDemo_')
    .addToUi();
}
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuLoadDemo_() {
  const ui = SpreadsheetApp.getUi();
  if (readTable_('Members').some(m => m.Demo !== 'yes')) { ui.alert('Real members are already loaded, so sample data is not added to this system.'); return; }
  ui.alert(loadDemo_());
}
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Website address', 'Used for links in emails, e.g. https://mathonsimm.github.io/The-Blood-of-Jesus-Family-Church', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}

/* ---------- helpers that write rows directly (no session needed) ---------- */

function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = e.prefix ? nextId_(e.prefix) : data[e.id];
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}

/* ---------- sample data (clearly marked, removable) ---------- */

const SAMPLE_FIRST_F = ['Nomsa', 'Thandeka', 'Lerato', 'Palesa', 'Zanele', 'Naledi', 'Busisiwe', 'Ayanda', 'Refilwe', 'Nokuthula', 'Kgomotso', 'Lindiwe', 'Mpho', 'Sibongile', 'Tshepiso', 'Grace', 'Faith', 'Precious', 'Hope', 'Mercy'];
const SAMPLE_FIRST_M = ['Thabo', 'Sipho', 'Mandla', 'Bongani', 'Tshepo', 'Kagiso', 'Lwazi', 'Sibusiso', 'Themba', 'Kabelo', 'Musa', 'Vusi', 'Lethabo', 'Siyabonga', 'Neo', 'Blessing', 'Gift', 'Joseph', 'Daniel', 'Samuel'];
const SAMPLE_SURNAMES = ['Mokoena', 'Dlamini', 'Nkosi', 'Mathebula', 'Khumalo', 'Ndlovu', 'Mahlangu', 'Mthembu', 'Molefe', 'Sithole', 'Zulu', 'Shabalala', 'Ngwenya', 'Baloyi', 'Maluleke', 'Mabaso', 'Radebe', 'Mazibuko'];

/** Deterministic pseudo-random numbers so the sample looks the same every time. */
function sampleRand_(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }

function loadDemo_(opts) {
  opts = opts || {};
  if (readTable_('Members').some(m => m.Demo === 'yes')) return 'Sample data is already loaded.';
  const R = sampleRand_(20261210), pick = a => a[Math.floor(R() * a.length)], today = new Date();
  const ymdDaysAgo = n => ymd_(new Date(today.getTime() - n * 864e5));
  const dobFor = (minAge, maxAge) => { const age = minAge + Math.floor(R() * (maxAge - minAge + 1)); return ymd_(new Date(today.getFullYear() - age, Math.floor(R() * 12), 1 + Math.floor(R() * 27))); };
  const staff = Object.assign({ pastor: '', treasurer: '', youth: '', counter: '' }, opts.staff || {});
  // ministries
  const M = {};
  [['Youth Ministry', 'Young people growing in faith, purpose and careers.', '#dc2626', 13, 35, staff.youth], ['Marriage Council', 'Building strong marriages and families.', '#d97706', 18, 99, ''],
    ['Singers / Choir', 'Worship in song at services and events.', '#7c3aed', 12, 99, ''], ['Sunday School', 'Children learning God\'s word.', '#16a34a', 3, 12, ''],
    ['Music Department', 'Musicians and sound for every service.', '#0891b2', 14, 99, ''], ['Media Department', 'Livestream, photos and social media.', '#db2777', 14, 99, '']]
    .forEach(m => { M[m[0]] = seedRow_('ministries', { Name: m[0], Description: m[1], Color: m[2], MinAge: m[3], MaxAge: m[4], Leader: m[5], Status: 'Active', Demo: 'yes' }); });
  // members: families with children, youth, adults and seniors
  const members = [];
  const addMember = (first, sur, gender, dob, extra) => {
    const age = ageOf_(dob), adult = age >= 18;
    const edu = age < 18 ? 'Still at school' : pick(['Matric', 'Matric', 'Certificate', 'Diploma', 'Degree', 'Honours', 'High school (no matric)', 'Masters']);
    const emp = age < 18 ? 'Student' : age >= 63 ? 'Retired' : age < 23 && R() < 0.5 ? 'Student' : pick(['Employed', 'Employed', 'Employed', 'Self-employed', 'Unemployed', 'Unemployed']);
    const id = seedRow_('members', Object.assign({ FirstName: first, Surname: sur, Gender: gender, DOB: dob, Status: 'Active', Joined: ymdDaysAgo(Math.floor(R() * 900)),
      Phone: adult ? "'07" + Math.floor(10000000 + R() * 89999999) : '', Email: adult && R() < 0.6 ? (first + '.' + sur).toLowerCase() + '@example.com' : '',
      MaritalStatus: age < 22 ? 'Single' : pick(['Single', 'Married', 'Married', 'Married', 'Widowed', 'Divorced']), Education: edu, Employment: emp,
      JobSeeking: emp === 'Unemployed' ? 'Yes' : age >= 18 && emp === 'Student' && R() < 0.4 ? 'Yes' : 'No', Occupation: emp === 'Employed' ? pick(['Teacher', 'Nurse', 'Accountant', 'Electrician', 'Sales consultant', 'Driver', 'Administrator', 'Engineer']) : '',
      SupportInterests: emp === 'Unemployed' ? 'Job opportunities,Career guidance' : age >= 16 && age <= 25 ? pick(['Bursaries,Mentorship', 'Career guidance', 'Education support', '']) : '',
      Consent: 'yes', Demo: 'yes' }, extra || {}));
    members.push({ id, age, gender });
    return id;
  };
  for (let f = 0; f < 14; f++) {
    const sur = pick(SAMPLE_SURNAMES);
    const dad = addMember(pick(SAMPLE_FIRST_M), sur, 'Male', dobFor(30, 58), { MaritalStatus: 'Married' });
    const mom = addMember(pick(SAMPLE_FIRST_F), sur, 'Female', dobFor(28, 55), { MaritalStatus: 'Married' });
    linkFamily_(dad, mom, 'Spouse', 'yes');
    const kids = 1 + Math.floor(R() * 3);
    for (let k = 0; k < kids; k++) { const g = R() < 0.5 ? 'Female' : 'Male'; const kid = addMember(pick(g === 'Female' ? SAMPLE_FIRST_F : SAMPLE_FIRST_M), sur, g, dobFor(3, 17)); linkFamily_(mom, kid, 'Parent', 'yes'); linkFamily_(dad, kid, 'Parent', 'yes'); }
  }
  for (let i = 0; i < 30; i++) { const g = R() < 0.55 ? 'Female' : 'Male'; addMember(pick(g === 'Female' ? SAMPLE_FIRST_F : SAMPLE_FIRST_M), pick(SAMPLE_SURNAMES), g, i < 16 ? dobFor(18, 34) : dobFor(36, 82)); }
  // ministry memberships by age and interest
  const link = (mid, mem, role, joinedDaysAgo) => seedRow_('ministryMembers', { MinistryID: mid, MemberID: mem, Role: role || 'Member', Status: 'Active', Joined: ymdDaysAgo(joinedDaysAgo === undefined ? Math.floor(R() * 600) : joinedDaysAgo), Demo: 'yes' });
  members.forEach(m => {
    if (m.age >= 3 && m.age <= 12) link(M['Sunday School'], m.id);
    if (m.age >= 13 && m.age <= 35 && R() < 0.85) link(M['Youth Ministry'], m.id, 'Member', R() < 0.2 ? Math.floor(R() * 25) : undefined);
    if (m.age >= 25 && R() < 0.35) link(M['Marriage Council'], m.id);
    if (m.age >= 12 && R() < 0.22) link(M['Singers / Choir'], m.id);
    if (m.age >= 15 && R() < 0.12) link(M['Music Department'], m.id);
    if (m.age >= 15 && m.age <= 40 && R() < 0.12) link(M['Media Department'], m.id);
  });
  const youth = members.filter(m => m.age >= 20 && m.age <= 34);
  if (youth[0]) { const l = readTable_('MinistryMembers').find(x => x.MinistryID === M['Youth Ministry'] && x.MemberID === youth[0].id); if (l) writeCell_(entity_('ministryMembers'), l.LinkID, 'Role', 'Leader'); else link(M['Youth Ministry'], youth[0].id, 'Leader'); }
  // pending registrations from the website
  [['Ntombi', 'Mahlangu', 'Female', dobFor(19, 24), 'Unemployed', 'Yes'], ['Karabo', 'Molefe', 'Male', dobFor(25, 33), 'Employed', 'No'], ['Zodwa', 'Sithole', 'Female', dobFor(40, 50), 'Self-employed', 'No']]
    .forEach((a, i) => seedRow_('applications', { Status: 'Pending', FirstName: a[0], Surname: a[1], Gender: a[2], DOB: a[3], Phone: "'08" + (2345670 + i) + '12', Email: (a[0] + '.' + a[1]).toLowerCase() + '@example.com',
      MaritalStatus: i === 2 ? 'Married' : 'Single', Education: i === 0 ? 'Matric' : 'Diploma', Employment: a[4], JobSeeking: a[5], MinistryInterests: i === 0 ? M['Youth Ministry'] + ',' + M['Singers / Choir'] : M['Marriage Council'],
      SupportInterests: i === 0 ? 'Job opportunities,Career guidance' : '', Children: i === 2 ? JSON.stringify([{ name: 'Ayabonga Sithole', dob: dobFor(6, 9) }]) : '[]', Consent: 'yes', ConsentAt: new Date(), Source: 'Website', Demo: 'yes' }));
  // events this month and next
  const evts = [['Family Sunday Service', 'Service', '', 3, '09:00–11:30', 'Main sanctuary', 'Confirmed', 0], ['Youth Conference: Arise and Shine', 'Conference', M['Youth Ministry'], 12, '09:00–17:00', 'Church auditorium', 'Confirmed', 8500],
    ['Marriage Enrichment Seminar', 'Seminar', M['Marriage Council'], 19, '09:00–13:00', 'Fellowship hall', 'Planned', 3000], ['Choir rehearsal', 'Meeting', M['Singers / Choir'], 5, '18:00–20:00', 'Main sanctuary', 'Confirmed', 0],
    ['Sunday School end-of-year concert', 'Celebration', M['Sunday School'], 26, '10:00–12:00', 'Fellowship hall', 'Planned', 1500], ['Community food drive', 'Outreach', '', 33, '08:00–13:00', 'Church grounds', 'Planned', 4000],
    ['Leadership meeting', 'Meeting', '', -6, '18:30–20:30', 'Boardroom', 'Completed', 0]];
  const EV = {};
  evts.forEach(e => { EV[e[0]] = seedRow_('events', { Title: e[0], Category: e[1], MinistryID: e[2], Start: ymdDaysAgo(-e[3]), Time: e[4], Venue: e[5], Status: e[6], Budget: e[7], Coordinator: e[2] === M['Youth Ministry'] ? staff.youth : staff.pastor, Description: '', Demo: 'yes' }); });
  [['Book the sound system', EV['Youth Conference: Arise and Shine'], 4, 'In progress'], ['Confirm guest speaker', EV['Youth Conference: Arise and Shine'], 6, 'Done'], ['Print programmes', EV['Youth Conference: Arise and Shine'], 10, 'To do'],
    ['Arrange catering', EV['Marriage Enrichment Seminar'], 14, 'To do'], ['Collect food donations', EV['Community food drive'], 28, 'To do']]
    .forEach(t => seedRow_('tasks', { Title: t[0], EventID: t[1], Due: ymdDaysAgo(-t[2]), Status: t[3], Priority: 'Normal', Owner: t[1] === EV['Youth Conference: Arise and Shine'] ? staff.youth : staff.pastor, Demo: 'yes' }));
  // finance: six months of Sunday collections, deposits, expenses and budgets
  const incomeIds = [];
  for (let w = 26; w >= 0; w--) {
    const date = ymd_(new Date(today.getTime() - w * 7 * 864e5 - ((today.getDay()) * 864e5)));
    const rows = [['Tithes', 'Cash', 4200 + Math.round(R() * 2600)], ['Offerings', 'Cash', 1500 + Math.round(R() * 900)], ['Tithes', 'EFT', 3000 + Math.round(R() * 4000)]];
    if (w % 4 === 0) rows.push(['Building fund', 'EFT', 1200 + Math.round(R() * 1800)]);
    if (w % 6 === 2) rows.push(['Thanksgiving', 'Cash', 600 + Math.round(R() * 800)]);
    rows.forEach(x => {
      const id = seedRow_('income', { Date: date, Category: x[0], Method: x[1], Amount: x[2], Service: 'Sunday service', Status: CASH_METHODS.indexOf(x[1]) !== -1 ? 'Recorded' : 'Banked', CapturedBy: staff.treasurer, Demo: 'yes' });
      postJournal_({ date, source: id, description: x[0] + ' ' + id + ' (Sunday service)', lines: [{ a: CASH_METHODS.indexOf(x[1]) !== -1 ? ACC_CASH : ACC_BANK, dr: x[2], cr: 0 }, { a: accountFor_(x[0], 'Income'), dr: 0, cr: x[2] }], demo: 'yes' }, null);
      if (CASH_METHODS.indexOf(x[1]) !== -1) incomeIds.push({ id, date, amt: x[2], w });
    });
  }
  const weeks = {}; incomeIds.forEach(i => { (weeks[i.w] = weeks[i.w] || []).push(i); });
  Object.keys(weeks).map(Number).filter(w => w >= 1).forEach(w => {
    const list = weeks[w], total = list.reduce((s, i) => s + i.amt, 0), date = ymd_(new Date(new Date(list[0].date).getTime() + 1 * 864e5));
    const amt = w === 5 ? total - 200 : total; // one partial deposit to show the difference
    const id = seedRow_('deposits', { Date: date, BankAccount: 'Main account', Amount: amt, Reference: 'BJFC ' + date, IncomeIDs: list.map(i => i.id).join(','), Status: w > 3 ? 'Reconciled' : 'Recorded',
      StatementDate: w > 3 ? date : '', StatementAmount: w > 3 ? amt : '', ReconciledBy: w > 3 ? staff.treasurer : '', ReconciledAt: w > 3 ? new Date() : '', RecordedBy: staff.treasurer, Demo: 'yes' });
    list.forEach(i => { writeCell_(entity_('income'), i.id, 'Status', 'Deposited'); writeCell_(entity_('income'), i.id, 'DepositID', id); });
    postJournal_({ date, source: id, description: 'Bank deposit ' + id, lines: [{ a: ACC_BANK, dr: amt, cr: 0 }, { a: ACC_CASH, dr: 0, cr: amt }], demo: 'yes' }, null);
  });
  const exps = [['Utilities', 'Electricity: church building', 2150, 'Paid', '', 40], ['Events and conferences', 'Youth Conference venue deposit', 3500, 'Paid', M['Youth Ministry'], 20], ['Catering', 'Seminar refreshments', 1800, 'Approved', M['Marriage Council'], 6],
    ['Equipment', 'Two wireless microphones', 4600, 'Submitted', M['Music Department'], 3], ['Stationery and printing', 'Sunday School workbooks', 950, 'Under review', M['Sunday School'], 4], ['Transport', 'Bus hire for outreach', 2800, 'Draft', '', 1],
    ['Building and maintenance', 'Roof gutter repairs', 6200, 'Paid', '', 75], ['Outreach and welfare', 'Food parcels for families', 3200, 'Paid', '', 110], ['Utilities', 'Water and rates', 1450, 'Paid', '', 70], ['Bank charges', 'Monthly bank fees', 385, 'Paid', '', 33]];
  exps.forEach(x => {
    const id = seedRow_('expenses', { Date: ymdDaysAgo(x[5]), Category: x[0], Description: x[1], Amount: x[2], Status: x[3], MinistryID: x[4], Requester: x[4] === M['Youth Ministry'] ? staff.youth : staff.pastor,
      SubmittedAt: x[3] !== 'Draft' ? new Date(today.getTime() - x[5] * 864e5) : '', ApprovedBy: ['Approved', 'Paid'].indexOf(x[3]) !== -1 ? staff.treasurer : '', ApprovedAt: ['Approved', 'Paid'].indexOf(x[3]) !== -1 ? new Date(today.getTime() - (x[5] - 1) * 864e5) : '',
      PaidBy: x[3] === 'Paid' ? staff.treasurer : '', PaidAt: x[3] === 'Paid' ? new Date(today.getTime() - (x[5] - 2) * 864e5) : '', PayMethod: x[3] === 'Paid' ? 'EFT' : '', Demo: 'yes' });
    if (x[3] === 'Paid') postJournal_({ date: ymdDaysAgo(x[5] - 2), source: id, description: 'Expense ' + id + ': ' + x[1], lines: [{ a: accountFor_(x[0], 'Expense'), dr: x[2], cr: 0 }, { a: ACC_BANK, dr: 0, cr: x[2] }], demo: 'yes' }, null);
  });
  // bank slips: the Monday deposit of Sunday's offering, ministry money and payments (sample, no slip photos)
  const counters = ['Sipho Mokoena', 'Lerato Dlamini', 'Themba Nkosi'], bankTx = (t) => {
    const id = seedRow_('banking', Object.assign({ BankAccount: 'Main account', ProofName: '', Demo: 'yes', RecordedBy: (t.MinistryID ? staff.treasurer : staff.counter) || staff.treasurer || 'sample@church.demo' }, t));
    const rej = num_(t.Rejected), lines = t.Direction === 'In'
      ? [{ a: ACC_BANK, dr: t.Amount, cr: 0 }].concat(rej ? [{ a: ACC_CASH, dr: rej, cr: 0 }] : []).concat([{ a: accountFor_(BANK_IN_CATEGORY[t.Type], 'Income'), dr: 0, cr: t.Amount + rej }])
      : [{ a: accountFor_(BANK_OUT_CATEGORY[t.Type], 'Expense'), dr: t.Amount, cr: 0 }, { a: ACC_BANK, dr: 0, cr: t.Amount }];
    writeCell_(entity_('banking'), id, 'JournalID', postJournal_({ date: t.Date, source: id, description: (t.Direction === 'In' ? 'Deposit: ' : 'Payment: ') + t.Type + ', ' + t.Reference, lines, demo: 'yes' }, null));
  };
  for (let w = 20; w >= 0; w--) {
    const sun = new Date(today.getTime() - w * 7 * 864e5 - today.getDay() * 864e5), mon = ymd_(new Date(sun.getTime() + 864e5));
    if (day_(mon) > today.getTime()) continue;
    const amt = 1400 + Math.round(R() * 12) * 50, rej = w % 5 === 1 ? 50 : w % 7 === 3 ? 100 : 0;
    bankTx({ Date: mon, Direction: 'In', Type: 'Offering', MinistryID: '', Amount: amt, Rejected: rej || '', Counted: amt + rej, RejectNote: rej ? 'Machine rejected a damaged note; kept by the treasurer as petty cash.' : '',
      DepositedBy: counters[w % 3], Reference: 'Offering ' + ymd_(sun), Status: w > 2 ? 'Verified' : w === 1 ? 'Queried' : 'Submitted', QueryNote: w === 1 ? 'The slip photo is blurry. Please upload a clearer picture.' : '', VerifiedBy: w > 2 ? staff.treasurer : '' });
    if (w % 4 === 2) bankTx({ Date: mon, Direction: 'In', Type: 'Tithes', MinistryID: '', Amount: 2500 + Math.round(R() * 20) * 100, DepositedBy: counters[(w + 1) % 3], Reference: 'Tithes ' + ymd_(sun), Status: w > 2 ? 'Verified' : 'Submitted', VerifiedBy: w > 2 ? staff.treasurer : '' });
  }
  [[90, 'In', 'Fundraising', 'Youth Ministry', 1850, 'Youth fundraising: car wash'], [60, 'In', 'Fundraising', 'Youth Ministry', 2400, 'Youth fundraising: fun day'], [45, 'Out', 'Ministry claim', 'Youth Ministry', 1200, 'Youth camp transport claim'],
    [25, 'In', 'Fundraising', 'Youth Ministry', 1300, 'Youth fundraising: bake sale'], [8, 'Out', 'Catering', 'Youth Ministry', 650, 'Youth night snacks'],
    [70, 'In', 'Special contribution', 'Singers / Choir', 3200, 'Choir uniform contributions'], [30, 'Out', 'Payment', 'Singers / Choir', 2750, 'Choir uniforms (tailor)'],
    [50, 'In', 'Donation', 'Sunday School', 900, 'Sunday School donation'], [12, 'Out', 'Payment', 'Sunday School', 480, 'Sunday School crayons and books'],
    [40, 'In', 'Fundraising', 'Marriage Council', 1600, 'Couples dinner tickets'], [55, 'Out', 'Utilities', '', 2150, 'Electricity: church building'], [20, 'Out', 'Bank charges', '', 385, 'Monthly bank fees']]
    .forEach((x, i) => bankTx({ Date: ymdDaysAgo(x[0]), Direction: x[1], Type: x[2], MinistryID: x[3] ? M[x[3]] : '', Amount: x[4], Reference: x[5], DepositedBy: x[3] === 'Youth Ministry' ? 'Kabelo Mathebula' : counters[i % 3],
      Description: x[1] === 'In' ? 'Collected by the ministry and deposited into the church account.' : 'Paid from the church account.', Status: x[0] > 10 ? 'Verified' : 'Submitted', VerifiedBy: x[0] > 10 ? staff.treasurer : '' }));
  const yr = today.getFullYear();
  [['Utilities', 24000], ['Events and conferences', 30000], ['Building and maintenance', 40000], ['Outreach and welfare', 20000], ['Tithes', 380000], ['Offerings', 110000]]
    .forEach(b2 => seedRow_('budgets', { Year: yr, Category: b2[0], Amount: b2[1], Demo: 'yes' }));
  [['Church constitution', 'Church administration', 'no'], ['Leadership meeting minutes', 'Meeting minutes', 'no'], ['Child protection policy', 'Policies', 'no'], ['Annual financial statements', 'Finance', 'yes']]
    .forEach(d => seedRow_('documents', { Title: d[0], Category: d[1], Confidential: d[2], Version: 1, Demo: 'yes' }));
  log_('system', 'demo_loaded', 'Sample data', members.length + ' sample members');
  return 'Sample data loaded: ' + members.length + ' members, 6 ministries, events, six months of finance. Every row is marked Demo = yes.';
}

function removeDemo_() {
  let n = 0;
  ['Applications', 'Members', 'FamilyLinks', 'Ministries', 'MinistryMembers', 'Income', 'Deposits', 'BankTransactions', 'Expenses', 'Journal', 'Budgets', 'Events', 'Tasks', 'Documents'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo'); if (col === -1) return;
    withLock_(() => { n += deleteRowsWhere_(sheet_(tab), r => r[col] === 'yes') || 0; });
  });
  log_('system', 'demo_removed', 'Sample data', String(n));
  return 'Sample data removed.';
}

/* ======================= Files.gs ======================= */
/**
 * Private file storage in Google Drive, next to the Church Sheet:
 *   "Church Operations Files" / Documents / <category>   — the document repository
 *   "Church Operations Files" / Finance / Deposits       — proof of deposit (finance only)
 *   "Church Operations Files" / Finance / Expenses       — invoices and receipts for expenses
 * Files are never shared or made public. The app sends file contents to signed-in people who may see the
 * record they belong to; Drive links are not handed out. Every view and upload is in the activity log.
 */
const FILES_ROOT_NAME = 'Church Operations Files';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const UPLOAD_EXT = /\.(png|jpe?g|gif|webp|heic|pdf|docx?|xlsx?|pptx?|csv|txt|rtf|odt|ods|odp|md|zip|mp3|mp4)$/i;
const PROOF_EXT = /\.(png|jpe?g|webp|heic|pdf)$/i;
/** First bytes each kind of file must start with (a renamed program is refused). */
const MAGIC = { pdf: [[0x25, 0x50, 0x44, 0x46]], png: [[0x89, 0x50, 0x4E, 0x47]], jpg: [[0xFF, 0xD8, 0xFF]], jpeg: [[0xFF, 0xD8, 0xFF]], gif: [[0x47, 0x49, 0x46]],
  webp: [[0x52, 0x49, 0x46, 0x46]], zip: [[0x50, 0x4B]], docx: [[0x50, 0x4B]], xlsx: [[0x50, 0x4B]], pptx: [[0x50, 0x4B]], odt: [[0x50, 0x4B]], ods: [[0x50, 0x4B]], odp: [[0x50, 0x4B]],
  doc: [[0xD0, 0xCF, 0x11, 0xE0]], xls: [[0xD0, 0xCF, 0x11, 0xE0]], ppt: [[0xD0, 0xCF, 0x11, 0xE0]] };

Object.assign(ACTIONS, {
  uploadDocument: b => uploadDocument_(b),
  openDocument: b => openDocument_(b),
  attachProof: b => attachProof_(b),
  openProof: b => openProof_(b),
});

function filesRoot_() {
  const props = PropertiesService.getScriptProperties();
  const known = props.getProperty('FILES_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed()) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const it = parent.getFoldersByName(FILES_ROOT_NAME);
  const root = it.hasNext() ? it.next() : parent.createFolder(FILES_ROOT_NAME);
  props.setProperty('FILES_ROOT_ID', root.getId());
  return root;
}
function subfolder_(folder, name) { const it = folder.getFoldersByName(name); return it.hasNext() ? it.next() : folder.createFolder(name); }
/** Run once in the Apps Script editor after pasting: grants Drive access and creates the folders. */
function setupFolders() {
  const root = filesRoot_();
  DOC_CATEGORIES.forEach(c => subfolder_(subfolder_(root, 'Documents'), c));
  ['Deposits', 'Expenses', 'Bank slips'].forEach(c => subfolder_(subfolder_(root, 'Finance'), c));
  Logger.log('Folders ready in ' + root.getName());
}

/** Checks name, size and content of an upload; returns { bytes, name, ext }. */
function checkUpload_(b, allowed) {
  const name = String(b.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').trim().slice(0, 150);
  if (!name || !allowed.test(name)) throw userError_('That file type is not allowed here.');
  const data = String(b.data || '').replace(/\s/g, '');
  if (!data || !/^[A-Za-z0-9+/=]+$/.test(data)) throw userError_('The file could not be read. Please try again.');
  if (Math.floor(data.length * 3 / 4) > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const bytes = Utilities.base64Decode(data);
  if (bytes.length > MAX_UPLOAD_BYTES) throw userError_('Files can be up to 10 MB each.');
  const ext = name.split('.').pop().toLowerCase(), sigs = MAGIC[ext];
  if (sigs && !sigs.some(sig => sig.every((v, i) => (bytes[i] & 255) === v))) throw userError_('That file is not really a ' + ext.toUpperCase() + ' file.');
  return { bytes, name, ext };
}
function mimeOf_(ext) {
  return { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', heic: 'image/heic', txt: 'text/plain', csv: 'text/csv',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', zip: 'application/zip' }[ext] || 'application/octet-stream';
}
function fileData_(fileId) {
  let f; try { f = DriveApp.getFileById(String(fileId)); } catch (x) { throw userError_('The file is no longer in Drive.', 'notfound'); }
  if (f.isTrashed()) throw userError_('The file is in the Drive trash.', 'notfound');
  if (f.getSize() > MAX_UPLOAD_BYTES) throw userError_('That file is too large to open here.');
  return { name: f.getName(), mime: f.getMimeType(), data: Utilities.base64Encode(f.getBlob().getBytes()) };
}

/** Upload a document (new, or a new version of an existing one). Scope and confidentiality are checked. */
function uploadDocument_(b) {
  const user = requirePerm_(b.token, 'documents.edit');
  const e = entity_('documents');
  const up = checkUpload_(b, UPLOAD_EXT);
  const meta = b.meta || {};
  let existing = meta.id ? mustFindScoped_(user, e, meta.id) : null;
  if (existing && !canEditRecord_(user, 'documents', existing)) throw userError_('You do not have access to change this.', 'forbidden');
  if (!existing) {
    const linkType = String(meta.LinkType || ''), linkId = String(meta.LinkID || '');
    if (linkType) {
      if (DOC_LINKS.indexOf(linkType) === -1) throw userError_('Unknown link.');
      mustFindScoped_(user, entity_(linkType), linkId); // must be a record they may see
      if (['expenses', 'deposits'].indexOf(linkType) !== -1 && !can_(user, 'finance.view') && !(linkType === 'expenses' && can_(user, 'expenses.request'))) throw userError_('You do not have access to this.', 'forbidden');
    }
  }
  const saved = existing ? null : saveRecord_({ token: b.token, entity: 'documents', data: { Title: meta.Title || up.name.replace(/\.[^.]+$/, ''), Category: meta.Category || 'Other', LinkType: meta.LinkType || '', LinkID: meta.LinkID || '',
    Confidential: meta.Confidential === 'yes' ? 'yes' : 'no', Owner: '', Notes: meta.Notes || '', Demo: meta.Demo } });
  const id = existing ? existing.DocID : saved.id, row = findRow_(e, id);
  const folder = subfolder_(subfolder_(filesRoot_(), 'Documents'), String(row.Category || 'Other'));
  const version = existing ? (num_(existing.Version) || 1) + 1 : 1;
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), id + ' v' + version + ' - ' + up.name));
  f.setDescription('Church Operations Centre ' + id + ' version ' + version + ', uploaded by ' + user.Email);
  writeCells_(e, id, { FileID: f.getId(), FileName: up.name, Mime: mimeOf_(up.ext), Size: up.bytes.length, Version: version, UploadedBy: user.Email });
  log_(user.Email, existing ? 'document_new_version' : 'document_uploaded', id, up.name + ' (v' + version + ')');
  return { id, version, record: view_('documents', findRow_(e, id), user) };
}
function openDocument_(b) {
  const user = requirePerm_(b.token, 'documents.view');
  const d = mustFindScoped_(user, entity_('documents'), b.id);
  if (!d.FileID) throw userError_('No file has been uploaded for this document yet.');
  log_(user.Email, 'document_opened', d.DocID, String(d.FileName || ''));
  return fileData_(d.FileID);
}

/** Proof of deposit (finance) or an invoice/receipt for an expense (requester or finance). */
function attachProof_(b) {
  const user = requireUser_(b.token);
  const kind = String(b.kind), up = checkUpload_(b, PROOF_EXT);
  let e, rec, cols, folderName;
  if (kind === 'deposits') { if (!can_(user, 'deposits.record')) throw userError_('You do not have access to do this.', 'forbidden'); e = entity_('deposits'); rec = mustFind_(e, b.id); cols = ['ProofFileID', 'ProofName']; folderName = 'Deposits';
    if (rec.Status !== 'Recorded' && rec.ProofFileID) throw userError_('This deposit is reconciled; its proof can no longer be replaced.'); }
  else if (kind === 'banking') { e = entity_('banking'); rec = mustFindScoped_(user, e, b.id); cols = ['ProofFileID', 'ProofName']; folderName = 'Bank slips';
    const mine = String(rec.RecordedBy).toLowerCase() === user.Email;
    if (!((mine && rec.Status === 'Queried') || (can_(user, 'finance.reconcile') && rec.Status !== 'Verified' && rec.Status !== 'Reversed'))) throw userError_('A new slip can only be attached while the treasurer has a question about it.', 'forbidden'); }
  else if (kind === 'expenses') { e = entity_('expenses'); rec = mustFindScoped_(user, e, b.id); cols = ['ReceiptFileID', 'ReceiptName']; folderName = 'Expenses';
    const mine = String(rec.Requester).toLowerCase() === user.Email;
    if (!(mine && ['Draft', 'Rejected', 'Submitted'].indexOf(rec.Status) !== -1) && !can_(user, 'expenses.pay')) throw userError_('You do not have access to do this.', 'forbidden'); }
  else throw userError_('Unknown record type.');
  const id = rec[e.id], folder = subfolder_(subfolder_(filesRoot_(), 'Finance'), folderName);
  const f = folder.createFile(Utilities.newBlob(up.bytes, mimeOf_(up.ext), id + ' - ' + up.name));
  f.setDescription('Church Operations Centre ' + id + ', uploaded by ' + user.Email);
  if (rec[cols[0]]) { try { DriveApp.getFileById(String(rec[cols[0]])).setTrashed(true); } catch (x) { /* already gone */ } }
  writeCells_(e, id, { [cols[0]]: f.getId(), [cols[1]]: up.name });
  log_(user.Email, kind === 'deposits' ? 'deposit_proof_attached' : kind === 'banking' ? 'bank_slip_replaced' : 'expense_receipt_attached', id, up.name);
  if (kind === 'banking') writeCell_(e, id, 'ProofUploadedAt', new Date());
  return { attached: true, name: up.name };
}
function openProof_(b) {
  const user = requireUser_(b.token);
  const kind = String(b.kind);
  let rec, fid;
  if (kind === 'deposits') { if (!can_(user, 'finance.view')) throw userError_('You do not have access to this.', 'forbidden'); rec = mustFind_(entity_('deposits'), b.id); fid = rec.ProofFileID; }
  else if (kind === 'expenses') { rec = mustFindScoped_(user, entity_('expenses'), b.id); fid = rec.ReceiptFileID; }
  else if (kind === 'banking') { rec = mustFindScoped_(user, entity_('banking'), b.id); fid = rec.ProofFileID; }
  else throw userError_('Unknown record type.');
  if (!fid) throw userError_('No file is attached yet.');
  log_(user.Email, 'proof_opened', kind === 'deposits' ? rec.DepositID : rec.ExpenseID, '');
  return fileData_(fid);
}
