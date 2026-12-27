/*! @qbm5/homr-ts 0.2.1 | AGPL-3.0-only with the homr app permission (LICENSE_EXCEPTION.md) | source: https://github.com/qbm5/homr-ts | derived from homr (https://github.com/liebharc/homr) | third-party notices: NOTICE.md */
var fo=Object.defineProperty,Vb=Object.getOwnPropertyDescriptor,jb=Object.getOwnPropertyNames,Hb=Object.prototype.hasOwnProperty,Kb=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),J=(e,t)=>()=>(e&&(t=e(e=0)),t),ir=(e,t)=>{for(var n in t)fo(e,n,{get:t[n],enumerable:!0})},Xb=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of jb(t))!Hb.call(e,i)&&i!==n&&fo(e,i,{get:()=>t[i],enumerable:!(r=Vb(t,i))||r.enumerable});return e},Br=e=>Xb(fo({},"__esModule",{value:!0}),e),ur,Xt,$n,Ll,yp,bp=J(()=>{ur=new Map,Xt=[],$n=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let r=ur.get(e);if(r===void 0)ur.set(e,{backend:t,priority:n});else{if(r.priority>n)return;if(r.priority===n&&r.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let i=Xt.indexOf(e);i!==-1&&Xt.splice(i,1);for(let a=0;a<Xt.length;a++)if(ur.get(Xt[a]).priority<=n){Xt.splice(a,0,e);return}Xt.push(e)}return}throw new TypeError("not a valid backend")},Ll=async e=>{let t=ur.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(r){return n||(t.error=`${r}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},yp=async e=>{let t=e.executionProviders||[],n=t.map(l=>typeof l=="string"?l:l.name),r=n.length===0?Xt:n,i,a=[],s=new Set;for(let l of r){let u=await Ll(l);typeof u=="string"?a.push({name:l,err:u}):(i||(i=u),i===u&&s.add(l))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:u}of a)n.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${u}`);let o=t.filter(l=>s.has(typeof l=="string"?l:l.name));return[i,new Proxy(e,{get:(l,u)=>u==="executionProviders"?o:Reflect.get(l,u)})]}}),Yb=J(()=>{bp()}),wp,Zb=J(()=>{wp="1.27.0"}),ws,Ge,_p=J(()=>{Zb(),ws="warning",Ge={wasm:{},webgl:{},webgpu:{},versions:{common:wp},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);ws=e}},get logLevel(){return ws}},Object.defineProperty(Ge,"logLevel",{enumerable:!0})}),Me,Qb=J(()=>{_p(),Me=Ge}),$p,vp,Jb=J(()=>{$p=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let r=n.getContext("2d");if(r!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",o=t?.norm,l,u;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?u=[0,0,0,0]:typeof o.bias=="number"?u=[o.bias,o.bias,o.bias,o.bias]:(u=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(u[3]=o.bias[3]));let c=a*i,d=0,f=c,p=c*2,h=-1;s==="RGBA"?(d=0,f=c,p=c*2,h=c*3):s==="RGB"?(d=0,f=c,p=c*2):s==="RBG"&&(d=0,p=c,f=c*2);for(let m=0;m<a;m++)for(let y=0;y<i;y++){let b=(e.data[d++]-u[0])*l[0],$=(e.data[f++]-u[1])*l[1],_=(e.data[p++]-u[2])*l[2],v=h===-1?255:(e.data[h++]-u[3])*l[3];r.fillStyle="rgba("+b+","+$+","+_+","+v+")",r.fillRect(y,m,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},vp=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),r;if(n!=null){let i,a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t?.norm,u,c;l===void 0||l.mean===void 0?u=[255,255,255,255]:typeof l.mean=="number"?u=[l.mean,l.mean,l.mean,l.mean]:(u=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(u[3]=l.mean[3])),l===void 0||l.bias===void 0?c=[0,0,0,0]:typeof l.bias=="number"?c=[l.bias,l.bias,l.bias,l.bias]:(c=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(c[3]=l.bias[3]));let d=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let f=4,p=0,h=1,m=2,y=3,b=0,$=d,_=d*2,v=-1;o==="RGBA"?(b=0,$=d,_=d*2,v=d*3):o==="RGB"?(b=0,$=d,_=d*2):o==="RBG"&&(b=0,_=d,$=d*2),r=n.createImageData(i,a);for(let S=0;S<a*i;p+=f,h+=f,m+=f,y+=f,S++)r.data[p]=(e.data[b++]-c[0])*u[0],r.data[h]=(e.data[$++]-c[1])*u[1],r.data[m]=(e.data[_++]-c[2])*u[2],r.data[y]=v===-1?255:(e.data[v++]-c[3])*u[3]}else throw new Error("Can not access image data");return r}}),si,xp,Sp,kp,Tp,Ep,e2=J(()=>{ho(),si=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:r}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",u=n*r,c=l==="RGBA"?new Float32Array(u*4):new Float32Array(u*3),d=4,f=0,p=1,h=2,m=3,y=0,b=u,$=u*2,_=-1;o==="RGB"&&(d=3,f=0,p=1,h=2,m=-1),l==="RGBA"?_=u*3:l==="RBG"?(y=0,$=u,b=u*2):l==="BGR"&&($=0,b=u,y=u*2);for(let v=0;v<u;v++,f+=d,h+=d,p+=d,m+=d)c[y++]=(e[f]+s[0])/a[0],c[b++]=(e[p]+s[1])/a[1],c[$++]=(e[h]+s[2])/a[2],_!==-1&&m!==-1&&(c[_++]=(e[m]+s[3])/a[3]);return l==="RGBA"?new et("float32",c,[1,4,n,r]):new et("float32",c,[1,3,n,r])},xp=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,r=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},u=c=>typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||c instanceof OffscreenCanvas?c.getContext("2d"):null;if(n){let c=l();c.width=e.width,c.height=e.height;let d=u(c);if(d!=null){let f=e.height,p=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(f=t.resizedHeight,p=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=f,o.width=p}else o.tensorFormat="RGBA",o.height=f,o.width=p;d.drawImage(e,0,0),s=d.getImageData(0,0,p,f).data}else throw new Error("Can not access image data")}else if(r){let c,d;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(c=t.resizedHeight,d=t.resizedWidth):(c=e.height,d=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=c,o.width=d,t!==void 0){let f=l();f.width=d,f.height=c;let p=u(f);if(p!=null)p.putImageData(e,0,0),s=p.getImageData(0,0,d,c).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let c=l();c.width=e.width,c.height=e.height;let d=u(c);if(d!=null){let f=e.height,p=e.width;return d.drawImage(e,0,0,p,f),s=d.getImageData(0,0,p,f).data,o.height=f,o.width=p,si(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((c,d)=>{let f=l(),p=u(f);if(!e||!p)return d();let h=new Image;h.crossOrigin="Anonymous",h.src=e,h.onload=()=>{f.width=h.width,f.height=h.height,p.drawImage(h,0,0,f.width,f.height);let m=p.getImageData(0,0,f.width,f.height);o.height=f.height,o.width=f.width,c(si(m.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return si(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Sp=(e,t)=>{let{width:n,height:r,download:i,dispose:a}=t,s=[1,r,n,4];return new et({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},kp=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new et({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:r,download:i,dispose:a})},Tp=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new et({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:r,download:i,dispose:a})},Ep=(e,t,n)=>new et({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),bn,xr,_s,Ip,t2=J(()=>{bn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),xr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),_s=!1,Ip=()=>{if(!_s){_s=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,r=typeof n<"u"&&n.from;e&&(bn.set("int64",BigInt64Array),xr.set(BigInt64Array,"int64")),t&&(bn.set("uint64",BigUint64Array),xr.set(BigUint64Array,"uint64")),r?(bn.set("float16",n),xr.set(n,"float16")):bn.set("float16",Uint16Array)}}}),Mp,zp,n2=J(()=>{ho(),Mp=e=>{let t=1;for(let n=0;n<e.length;n++){let r=e[n];if(typeof r!="number"||!Number.isSafeInteger(r))throw new TypeError(`dims[${n}] must be an integer, got: ${r}`);if(r<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${r}`);t*=r}return t},zp=(e,t)=>{switch(e.location){case"cpu":return new et(e.type,e.data,t);case"cpu-pinned":return new et({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new et({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new et({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new et({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),et,ho=J(()=>{Jb(),e2(),t2(),n2(),et=class{constructor(e,t,n){Ip();let r,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,r=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=bn.get(r);if(!s)throw new TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(r!=="float32")throw new TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint64"&&r!=="int8"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(r=e,o=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let l=bn.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?s=l.from(t,BigInt):s=l.from(t)}else if(t instanceof l)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${r} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")r="string",s=e;else if(l==="boolean")r="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)r="uint8",s=Uint8Array.from(e);else{let l=xr.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=l,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=Mp(i);if(this.cpuData&&a!==this.cpuData.length&&!((r==="uint4"||r==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=i,this.size=a}static async fromImage(e,t){return xp(e,t)}static fromTexture(e,t){return Sp(e,t)}static fromGpuBuffer(e,t){return kp(e,t)}static fromMLTensor(e,t){return Tp(e,t)}static fromPinnedBuffer(e,t,n){return Ep(e,t,n)}toDataURL(e){return $p(this,e)}toImageData(e){return vp(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return zp(this,e)}}}),_t,Ap=J(()=>{ho(),_t=et}),Dr,$s,vt,ot,en,tn,Cp=J(()=>{_p(),Dr=(e,t)=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||console.timeStamp(`${e}::ORT::${t}`)},$s=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let i=0;i<n.length;i++){if(r&&!n[i].includes("TRACE_FUNC")){let a=`FUNC_${e}::${n[i].trim().split(" ")[1]}`;t&&(a+=`::${t}`),Dr("CPU",a);return}n[i].includes("TRACE_FUNC")&&(r=!0)}},vt=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||$s("BEGIN",e)},ot=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||$s("END",e)},en=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||console.time(`ORT::${e}`)},tn=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||console.timeEnd(`ORT::${e}`)}}),Op,r2=J(()=>{bp(),Ap(),Cp(),Op=class Rp{constructor(t){this.handler=t}async run(t,n,r){vt(),en("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof _t||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof _t)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let u of n){if(typeof u!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(u)===-1)throw new RangeError(`'fetches' contains invalid output name: ${u}.`);i[u]=null}if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else{let u=!1,c=Object.getOwnPropertyNames(n);for(let d of this.outputNames)if(c.indexOf(d)!==-1){let f=n[d];(f===null||f instanceof _t)&&(u=!0,s=!1,i[d]=f)}if(u){if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else a=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let u of this.inputNames)if(typeof t[u]>"u")throw new Error(`input '${u}' is missing in 'feeds'.`);if(s)for(let u of this.outputNames)i[u]=null;let o=await this.handler.run(t,i,a),l={};for(let u in o)if(Object.hasOwnProperty.call(o,u)){let c=o[u];c instanceof _t?l[u]=c:l[u]=new _t(c.type,c.data,c.dims)}return tn("InferenceSession.run"),ot(),l}async release(){return this.handler.dispose()}static async create(t,n,r,i){vt(),en("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof n=="object"&&n!==null)s=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let c=t,d=0,f=t.byteLength;if(typeof n=="object"&&n!==null)s=n;else if(typeof n=="number"){if(d=n,!Number.isSafeInteger(d))throw new RangeError("'byteOffset' must be an integer.");if(d<0||d>=c.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${c.byteLength}).`);if(f=t.byteLength-d,typeof r=="number"){if(f=r,!Number.isSafeInteger(f))throw new RangeError("'byteLength' must be an integer.");if(f<=0||d+f>c.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${c.byteLength-d}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof r<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(c,d,f)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await yp(s),u=await o.createInferenceSessionHandler(a,l);return tn("InferenceSession.create"),ot(),new Rp(u)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Pr,i2=J(()=>{r2(),Pr=Op}),s2=J(()=>{}),a2=J(()=>{}),o2=J(()=>{}),u2=J(()=>{}),Np={};ir(Np,{InferenceSession:()=>Pr,TRACE:()=>Dr,TRACE_EVENT_BEGIN:()=>en,TRACE_EVENT_END:()=>tn,TRACE_FUNC_BEGIN:()=>vt,TRACE_FUNC_END:()=>ot,Tensor:()=>_t,env:()=>Me,registerBackend:()=>$n});var ct=J(()=>{Yb(),Qb(),i2(),Ap(),s2(),a2(),Cp(),o2(),u2()}),po=J(()=>{}),Bp={};ir(Bp,{default:()=>Dp});var vs,xs,Dp,l2=J(()=>{Fg(),An(),mo(),vs="ort-wasm-proxy-worker",xs=globalThis.self?.name===vs,xs&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":go(n.wasm).then(()=>{Oo(n).then(()=>{postMessage({type:t})},r=>{postMessage({type:t,err:r})})},r=>{postMessage({type:t,err:r})});break;case"init-ep":{let{epName:r,env:i}=n;Ro(i,r).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})});break}case"copy-from":{let{buffer:r}=n,i=Fi(r);postMessage({type:t,out:i});break}case"create":{let{model:r,options:i}=n;No(r,i).then(a=>{postMessage({type:t,out:a})},a=>{postMessage({type:t,err:a})});break}case"release":Bo(n),postMessage({type:t});break;case"run":{let{sessionId:r,inputIndices:i,inputs:a,outputIndices:s,options:o}=n;Do(r,i,a,s,new Array(s.length).fill(null),o).then(l=>{l.some(u=>u[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:l},Uo([...a,...l]))},l=>{postMessage({type:t,err:l})});break}case"end-profiling":Po(n),postMessage({type:t});break;default:}}catch(r){postMessage({type:t,err:r})}}),Dp=xs?null:e=>new Worker(e??Je,{type:"module",name:vs})}),Pp={};ir(Pp,{default:()=>Up});async function ql(e={}){var t=e,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,i=r&&self.name?.startsWith("em-pthread");t.mountExternalData=(g,w)=>{g.startsWith("./")&&(g=g.substring(2)),(t.Xc||(t.Xc=new Map)).set(g,w)},t.unmountExternalData=()=>{delete t.Xc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=g=>async(...w)=>{try{if(t.Yc)throw Error("Session already started");let T=t.Yc={Kd:w[0],errors:[]},k=await g(...w);if(t.Yc!==T)throw Error("Session mismatch");t.dd?.flush();let I=T.errors;if(0<I.length){let C=await Promise.all(I);if(C=C.filter(B=>B),0<C.length)throw Error(C.join(`
`))}return k}finally{t.Yc=null}};t.jsepInit=(g,w)=>{if(g==="webgpu"){[t.dd,t.Ad,t.Ed,t.ed,t.Dd,t.$b,t.Fd,t.Hd,t.Bd,t.Cd,t.Gd]=w;let T=t.dd;t.jsepRegisterBuffer=(k,I,C,B)=>T.registerBuffer(k,I,C,B),t.jsepGetBuffer=k=>T.getBuffer(k),t.jsepCreateDownloader=(k,I,C)=>T.createDownloader(k,I,C),t.jsepOnCreateSession=k=>{T.onCreateSession(k)},t.jsepOnReleaseSession=k=>{T.onReleaseSession(k)},t.jsepOnRunStart=k=>T.onRunStart(k),t.Id=(k,I)=>{T.upload(k,I)}}else if(g==="webnn"){let T=w[0];[t.Sd,t.sd,t.webnnEnsureTensor,t.td,t.webnnDownloadTensor,t.Rd,t.webnnEnableTraceEvent]=w.slice(1),t.webnnReleaseTensorId=t.sd,t.webnnUploadTensor=t.td,t.webnnRegisterMLContext=t.Rd,t.webnnOnRunStart=k=>T.onRunStart(k),t.webnnOnRunEnd=T.onRunEnd.bind(T),t.webnnOnReleaseSession=k=>{T.onReleaseSession(k)},t.webnnCreateMLTensorDownloader=(k,I)=>T.createMLTensorDownloader(k,I),t.webnnRegisterMLTensor=(k,I,C,B)=>T.registerMLTensor(k,I,C,B),t.webnnCreateMLContext=k=>T.createMLContext(k),t.webnnRegisterMLConstant=(k,I,C,B,K,re)=>T.registerMLConstant(k,I,C,B,K,t.Xc,re),t.webnnRegisterGraphInput=T.registerGraphInput.bind(T),t.webnnIsGraphInput=T.isGraphInput.bind(T),t.webnnRegisterGraphOutput=T.registerGraphOutput.bind(T),t.webnnIsGraphOutput=T.isGraphOutput.bind(T),t.webnnCreateTemporaryTensor=T.createTemporaryTensor.bind(T),t.webnnIsGraphInputOutputTypeSupported=T.isGraphInputOutputTypeSupported.bind(T)}};let s=()=>{let g=w=>(...T)=>{let k=Et;return T=w(...T),Et!=k?new Promise((I,C)=>{as={resolve:I,reject:C}}):T};(()=>{for(let w of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])t[w]=g(t[w])})(),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s?.()};var o,l,u=(g,w)=>{throw w},c=import.meta.url,d="";if(n||r){try{d=new URL(".",c).href}catch{}r&&(l=g=>{var w=new XMLHttpRequest;return w.open("GET",g,!1),w.responseType="arraybuffer",w.send(null),new Uint8Array(w.response)}),o=async g=>{if(E(g))return new Promise((T,k)=>{var I=new XMLHttpRequest;I.open("GET",g,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?T(I.response):k(I.status)},I.onerror=k,I.send(null)});var w=await fetch(g,{credentials:"same-origin"});if(w.ok)return w.arrayBuffer();throw Error(w.status+" : "+w.url)}}var f,p,h,m,y,b,$=console.log.bind(console),_=console.error.bind(console),v=$,S=_,M=!1,E=g=>g.startsWith("file://");function x(){Vt.buffer!=A.buffer&&ee()}if(i){let g=function(w){try{var T=w.data,k=T.Sc;if(k==="load"){let I=[];self.onmessage=C=>I.push(C),b=()=>{postMessage({Sc:"loaded"});for(let C of I)g(C);self.onmessage=g};for(let C of T.xd)t[C]&&!t[C].proxy||(t[C]=(...B)=>{postMessage({Sc:"callHandler",wd:C,args:B})},C=="print"&&(v=t[C]),C=="printErr"&&(S=t[C]));Vt=T.Od,ee(),p=T.Pd,te(),ii()}else if(k==="run"){(function(I){var C=(x(),D)[I+52>>>2>>>0];I=(x(),D)[I+56>>>2>>>0],Yu(C,C-I),ye(C)})(T.Rc),ds(T.Rc,0,0,1,0,0),Rn(),rs(T.Rc),z||(Gu(),z=!0);try{D1(T.Md,T.bd)}catch(I){if(I!="unwind")throw I}}else T.target!=="setimmediate"&&(k==="checkMailbox"?z&&Zr():k&&(S(`worker: received unknown command ${k}`),S(T)))}catch(I){throw Vu(),I}};var z=!1;self.onunhandledrejection=w=>{throw w.reason||w},self.onmessage=g}var A,N,R,P,O,D,V,Q,L,G,U,q=!1;function ee(){var g=Vt.buffer;t.HEAP8=A=new Int8Array(g),R=new Int16Array(g),t.HEAPU8=N=new Uint8Array(g),P=new Uint16Array(g),t.HEAP32=O=new Int32Array(g),t.HEAPU32=D=new Uint32Array(g),V=new Float32Array(g),Q=new Float64Array(g),L=new BigInt64Array(g),G=new BigUint64Array(g)}function W(){q=!0,i?b():Rt.sb()}function j(g){throw S(g="Aborted("+g+")"),M=!0,g=new WebAssembly.RuntimeError(g+". Build with -sASSERTIONS for more info."),y?.(g),g}function Y(){return{a:{ma:ab,gb:sb,g:P1,J:U1,f:L1,o:q1,h:F1,ha:W1,b:G1,T:V1,Ha:ru,n:j1,$:ou,Xa:uu,Da:lu,Fa:cu,Ya:du,Va:fu,Oa:hu,Ua:pu,ka:mu,Ea:gu,Ba:yu,Wa:bu,Ca:wu,bb:H1,ea:K1,wa:X1,ua:Z1,da:J1,O:ey,H:ty,va:ny,_:ly,xa:cy,Ra:dy,za:hy,Ia:py,sa:my,fa:gy,Qa:rs,_a:yy,R:$y,r:Ty,c:ts,hb:Ey,y:Iy,M:My,D:zy,l:Ay,s:Eu,ib:Cy,I:Oy,S:Ry,j:Ny,u:By,q:Dy,k:Py,La:Uy,Ma:Ly,Na:qy,Ja:Au,Ka:Cu,ta:Ou,db:Wy,ab:Vy,v:jy,aa:Hy,ga:Ky,$a:Gy,W:Xy,Za:Yy,Aa:Zy,F:Fy,U:Qy,la:ni,ya:eb,fb:Jy,eb:tb,Sa:Du,Ta:Pu,Ga:Gt,V:Uu,ja:Lu,Pa:qu,ia:Fu,kb:Fb,na:Db,lb:qb,oa:Bb,G:Eb,e:cb,t:ub,w:ob,B:_b,mb:Ob,K:Sb,x:hb,pa:Rb,Y:Pb,ba:Cb,nb:Ab,ob:zb,P:$b,qa:Mb,pb:Ib,N:kb,Z:Nb,d:lb,A:fb,m:db,jb:Wb,p:mb,z:gb,C:pb,E:yb,L:vb,qb:Tb,Q:Ub,ca:xb,X:Lb,rb:wb,ra:bb,i:rb,a:Vt,cb:kt}}}async function te(){function g(k,I){var C=Rt=k.exports;k={};for(let[B,K]of Object.entries(C))typeof K=="function"?(C=by(K),k[B]=C):k[B]=K;return Rt=k,Rt=(function(){var B=Rt,K=oe=>ge=>oe(ge)>>>0,re=oe=>()=>oe()>>>0;return(B=Object.assign({},B)).tb=K(B.tb),B.Xb=re(B.Xb),B.Zb=K(B.Zb),B.lc=K(B.lc),B.mc=re(B.mc),B.qc=K(B.qc),B})(),On.push(Rt._b),Wu=(k=Rt).tb,Gu=k.ub,t._OrtInit=k.vb,t._OrtGetLastError=k.wb,t._OrtCreateSessionOptions=k.xb,t._OrtAppendExecutionProvider=k.yb,t._OrtAddFreeDimensionOverride=k.zb,t._OrtAddSessionConfigEntry=k.Ab,t._OrtReleaseSessionOptions=k.Bb,t._OrtCreateSession=k.Cb,t._OrtReleaseSession=k.Db,t._OrtGetInputOutputCount=k.Eb,t._OrtGetInputOutputMetadata=k.Fb,t._OrtFree=k.Gb,t._OrtCreateTensor=k.Hb,t._OrtGetTensorData=k.Ib,t._OrtReleaseTensor=k.Jb,t._OrtCreateRunOptions=k.Kb,t._OrtAddRunConfigEntry=k.Lb,t._OrtReleaseRunOptions=k.Mb,t._OrtCreateBinding=k.Nb,t._OrtBindInput=k.Ob,t._OrtBindOutput=k.Pb,t._OrtClearBoundOutputs=k.Qb,t._OrtReleaseBinding=k.Rb,t._OrtRunWithBinding=k.Sb,t._OrtRun=k.Tb,t._OrtEndProfiling=k.Ub,t._JsepOutput=k.Vb,t._JsepGetNodeName=k.Wb,ri=k.Xb,It=t._free=k.Yb,ar=t._malloc=k.Zb,ds=k.ac,Vu=k.bc,ju=k.cc,Hu=k.dc,fs=k.ec,Ku=k.fc,Xu=k.gc,we=k.hc,or=k.ic,Yu=k.jc,ye=k.kc,hs=k.lc,be=k.mc,Zu=k.nc,ps=k.oc,Qu=k.pc,Ju=k.qc,el=k.rc,ms=k.sc,tl=k.tc,nl=k.uc,rl=k.vc,il=k.wc,sl=k.xc,al=k.yc,ol=k.zc,ul=k.Ac,ll=k.Bc,cl=k.Cc,dl=k.Dc,fl=k.Ec,hl=k.Fc,pl=k.Gc,ml=k.Hc,gl=k.Ic,yl=k.Jc,bl=k.Kc,wl=k.Lc,_l=k.Mc,$l=k.Nc,vl=k.Pc,xl=k.Qc,Sl=k.$c,kl=k.ad,Tl=k.fd,El=k.jd,Il=k.kd,Ml=k.ld,zl=k.md,Al=k.nd,Cl=k.od,Ol=k.pd,Rl=k.qd,Nl=k.vd,Bl=k.Td,Dl=k.Ud,Pl=k.Vd,Ul=k.Wd,p=I,Rt}var w,T=Y();return t.instantiateWasm?new Promise(k=>{t.instantiateWasm(T,(I,C)=>{k(g(I,C))})}):i?g(new WebAssembly.Instance(p,Y()),p):(U??=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",d):d+"ort-wasm-simd-threaded.jsep.wasm":new URL("/assets/ort-wasm-simd-threaded.jsep-DC5y_g6C.wasm",import.meta.url).href,w=await(async function(k){var I=U;if(!f&&!E(I))try{var C=fetch(I,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(C,k)}catch(B){S(`wasm streaming compile failed: ${B}`),S("falling back to ArrayBuffer instantiation")}return(async function(B,K){try{var re=await(async function(oe){if(!f)try{var ge=await o(oe);return new Uint8Array(ge)}catch{}if(oe==U&&f)oe=new Uint8Array(f);else{if(!l)throw"both async and sync fetching of the wasm failed";oe=l(oe)}return oe})(B);return await WebAssembly.instantiate(re,K)}catch(oe){S(`failed to asynchronously prepare wasm: ${oe}`),j(oe)}})(I,k)})(T),g(w.instance,w.module))}class ne{name="ExitStatus";constructor(w){this.message=`Program terminated with exit(${w})`,this.status=w}}var se=g=>{g.terminate(),g.onmessage=()=>{}},Z=[],ae=0,_e=null,Ne=g=>{Ye.length==0&&(Jo(),Qo(Ye[0]));var w=Ye.pop();if(!w)return 6;Ae.push(w),Ze[g.Rc]=w,w.Rc=g.Rc;var T={Sc:"run",Md:g.Ld,bd:g.bd,Rc:g.Rc};return w.postMessage(T,g.rd),0},Oe=0,ve=(g,w,...T)=>{var k,I=16*T.length,C=be(),B=hs(I),K=B>>>3;for(k of T)typeof k=="bigint"?((x(),L)[K++>>>0]=1n,(x(),L)[K++>>>0]=k):((x(),L)[K++>>>0]=0n,(x(),Q)[K++>>>0]=k);return g=ju(g,0,I,B,w),ye(C),g};function kt(g){if(i)return ve(0,1,g);if(h=g,!(0<Oe)){for(var w of Ae)se(w);for(w of Ye)se(w);Ye=[],Ae=[],Ze={},M=!0}u(0,new ne(g))}function an(g){if(i)return ve(1,0,g);Gt(g)}var Gt=g=>{if(h=g,i)throw an(g),"unwind";kt(g)},Ye=[],Ae=[],On=[],Ze={},on=g=>{var w=g.Rc;delete Ze[w],Ye.push(g),Ae.splice(Ae.indexOf(g),1),g.Rc=0,Hu(w)};function Rn(){On.forEach(g=>g())}var Qo=g=>new Promise(w=>{g.onmessage=I=>{var C=I.data;if(I=C.Sc,C.Zc&&C.Zc!=ri()){var B=Ze[C.Zc];B?B.postMessage(C,C.rd):S(`Internal error! Worker sent a message "${I}" to target pthread ${C.Zc}, but that thread no longer exists!`)}else I==="checkMailbox"?Zr():I==="spawnThread"?Ne(C):I==="cleanupThread"?Yr(()=>{on(Ze[C.Nd])}):I==="loaded"?(g.loaded=!0,w(g)):C.target==="setimmediate"?g.postMessage(C):I==="uncaughtException"?g.onerror(C.error):I==="callHandler"?t[C.wd](...C.args):I&&S(`worker sent an unknown command ${I}`)},g.onerror=I=>{throw S(`worker sent an error! ${I.filename}:${I.lineno}: ${I.message}`),I};var T,k=[];for(T of[])t.propertyIsEnumerable(T)&&k.push(T);g.postMessage({Sc:"load",xd:k,Od:Vt,Pd:p})});function Jo(){var g=new Worker((()=>{let w=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new w("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});Ye.push(g)}var Vt,D1=(g,w)=>{Oe=0,g=ms(g,w),0<Oe?h=g:fs(g)},Hr=[],Kr=0;function P1(g){var w=new Zi(g>>>=0);return(x(),A)[w.Tc+12>>>0]==0&&(eu(w,!0),Kr--),tu(w,!1),Hr.push(w),Ju(g)}var Nn=0,U1=()=>{we(0,0);var g=Hr.pop();Zu(g.cd),Nn=0};function eu(g,w){w=w?1:0,(x(),A)[g.Tc+12>>>0]=w}function tu(g,w){w=w?1:0,(x(),A)[g.Tc+13>>>0]=w}class Zi{constructor(w){this.cd=w,this.Tc=w-24}}var Qi=g=>{var w=Nn;if(!w)return or(0),0;var T=new Zi(w);(x(),D)[T.Tc+16>>>2>>>0]=w;var k=(x(),D)[T.Tc+4>>>2>>>0];if(!k)return or(0),w;for(var I of g){if(I===0||I===k)break;if(Qu(I,k,T.Tc+16))return or(I),w}return or(k),w};function L1(){return Qi([])}function q1(g){return Qi([g>>>0])}function F1(g,w,T,k){return Qi([g>>>0,w>>>0,T>>>0,k>>>0])}var W1=()=>{var g=Hr.pop();g||j("no exception to throw");var w=g.cd;throw(x(),A)[g.Tc+13>>>0]==0&&(Hr.push(g),tu(g,!0),eu(g,!1),Kr++),ps(w),Nn=w};function G1(g,w,T){var k=new Zi(g>>>=0);throw w>>>=0,T>>>=0,(x(),D)[k.Tc+16>>>2>>>0]=0,(x(),D)[k.Tc+4>>>2>>>0]=w,(x(),D)[k.Tc+8>>>2>>>0]=T,ps(g),Kr++,Nn=g}var V1=()=>Kr;function nu(g,w,T,k){return i?ve(2,1,g,w,T,k):ru(g,w,T,k)}function ru(g,w,T,k){if(g>>>=0,w>>>=0,T>>>=0,k>>>=0,!globalThis.SharedArrayBuffer)return 6;var I=[];return i&&I.length===0?nu(g,w,T,k):(g={Ld:T,Rc:g,bd:k,rd:I},i?(g.Sc="spawnThread",postMessage(g,I),0):Ne(g))}function j1(g){throw Nn||=g>>>0,Nn}var iu=globalThis.TextDecoder&&new TextDecoder,su=(g,w,T,k)=>{if(T=w+T,k)return T;for(;g[w]&&!(w>=T);)++w;return w},au=(g,w=0,T,k)=>{if(16<(T=su(g,w>>>=0,T,k))-w&&g.buffer&&iu)return iu.decode(g.buffer instanceof ArrayBuffer?g.subarray(w,T):g.slice(w,T));for(k="";w<T;){var I=g[w++];if(128&I){var C=63&g[w++];if((224&I)==192)k+=String.fromCharCode((31&I)<<6|C);else{var B=63&g[w++];65536>(I=(240&I)==224?(15&I)<<12|C<<6|B:(7&I)<<18|C<<12|B<<6|63&g[w++])?k+=String.fromCharCode(I):(I-=65536,k+=String.fromCharCode(55296|I>>10,56320|1023&I))}}else k+=String.fromCharCode(I)}return k},Le=(g,w,T)=>(g>>>=0)?au((x(),N),g,w,T):"";function ou(g,w,T){return i?ve(3,1,g,w,T):0}function uu(g,w){if(i)return ve(4,1,g,w)}function lu(g,w){if(i)return ve(5,1,g,w)}function cu(g,w,T){if(i)return ve(6,1,g,w,T)}function du(g,w,T){return i?ve(7,1,g,w,T):0}function fu(g,w){if(i)return ve(8,1,g,w)}function hu(g,w,T){if(i)return ve(9,1,g,w,T)}function pu(g,w,T,k){if(i)return ve(10,1,g,w,T,k)}function mu(g,w,T,k){if(i)return ve(11,1,g,w,T,k)}function gu(g,w,T,k){if(i)return ve(12,1,g,w,T,k)}function yu(g){if(i)return ve(13,1,g)}function bu(g,w){if(i)return ve(14,1,g,w)}function wu(g,w,T){if(i)return ve(15,1,g,w,T)}var H1=()=>j(""),Tt=g=>{g>>>=0;for(var w="";;){var T=(x(),N)[g++>>>0];if(!T)return w;w+=String.fromCharCode(T)}},Ji={},es={},Bn=class extends Error{constructor(g){super(g),this.name="BindingError"}};function Ot(g,w,T={}){return(function(k,I,C={}){var B=I.name;if(!k)throw new Bn(`type "${B}" must have a positive integer typeid pointer`);if(es.hasOwnProperty(k)){if(C.yd)return;throw new Bn(`Cannot register type '${B}' twice`)}es[k]=I,Ji.hasOwnProperty(k)&&(I=Ji[k],delete Ji[k],I.forEach(K=>K()))})(g,w,T)}var _u=(g,w,T)=>{switch(w){case 1:return T?k=>(x(),A)[k>>>0]:k=>(x(),N)[k>>>0];case 2:return T?k=>(x(),R)[k>>>1>>>0]:k=>(x(),P)[k>>>1>>>0];case 4:return T?k=>(x(),O)[k>>>2>>>0]:k=>(x(),D)[k>>>2>>>0];case 8:return T?k=>(x(),L)[k>>>3>>>0]:k=>(x(),G)[k>>>3>>>0];default:throw new TypeError(`invalid integer width (${w}): ${g}`)}};function K1(g,w,T,k,I){g>>>=0,T>>>=0,w=Tt(w>>>0);let C=B=>B;if(k=k===0n){let B=8*T;C=K=>BigInt.asUintN(B,K),I=C(I)}Ot(g,{name:w,Oc:C,Vc:(B,K)=>(typeof K=="number"&&(K=BigInt(K)),K),Uc:_u(w,T,!k),Wc:null})}function X1(g,w,T,k){Ot(g>>>=0,{name:w=Tt(w>>>0),Oc:function(I){return!!I},Vc:function(I,C){return C?T:k},Uc:function(I){return this.Oc((x(),N)[I>>>0])},Wc:null})}var $u=[],un=[0,1,,1,null,1,!0,1,!1,1];function ts(g){9<(g>>>=0)&&--un[g+1]===0&&(un[g]=void 0,$u.push(g))}var it=g=>{if(!g)throw new Bn(`Cannot use deleted val. handle = ${g}`);return un[g]},dt=g=>{switch(g){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let w=$u.pop()||un.length;return un[w]=g,un[w+1]=1,w}};function ns(g){return this.Oc((x(),D)[g>>>2>>>0])}var Y1={name:"emscripten::val",Oc:g=>{var w=it(g);return ts(g),w},Vc:(g,w)=>dt(w),Uc:ns,Wc:null};function Z1(g){return Ot(g>>>0,Y1)}var Q1=(g,w)=>{switch(w){case 4:return function(T){return this.Oc((x(),V)[T>>>2>>>0])};case 8:return function(T){return this.Oc((x(),Q)[T>>>3>>>0])};default:throw new TypeError(`invalid float width (${w}): ${g}`)}};function J1(g,w,T){T>>>=0,Ot(g>>>=0,{name:w=Tt(w>>>0),Oc:k=>k,Vc:(k,I)=>I,Uc:Q1(w,T),Wc:null})}function ey(g,w,T,k,I){g>>>=0,T>>>=0,w=Tt(w>>>0);let C=K=>K;if(k===0){var B=32-8*T;C=K=>K<<B>>>B,I=C(I)}Ot(g,{name:w,Oc:C,Vc:(K,re)=>re,Uc:_u(w,T,k!==0),Wc:null})}function ty(g,w,T){function k(C){var B=(x(),D)[C>>>2>>>0];return C=(x(),D)[C+4>>>2>>>0],new I((x(),A).buffer,C,B)}var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][w];Ot(g>>>=0,{name:T=Tt(T>>>0),Oc:k,Uc:k},{yd:!0})}var jt=(g,w,T)=>{var k=(x(),N);if(w>>>=0,0<T){var I=w;T=w+T-1;for(var C=0;C<g.length;++C){var B=g.codePointAt(C);if(127>=B){if(w>=T)break;k[w++>>>0]=B}else if(2047>=B){if(w+1>=T)break;k[w++>>>0]=192|B>>6,k[w++>>>0]=128|63&B}else if(65535>=B){if(w+2>=T)break;k[w++>>>0]=224|B>>12,k[w++>>>0]=128|B>>6&63,k[w++>>>0]=128|63&B}else{if(w+3>=T)break;k[w++>>>0]=240|B>>18,k[w++>>>0]=128|B>>12&63,k[w++>>>0]=128|B>>6&63,k[w++>>>0]=128|63&B,C++}}k[w>>>0]=0,g=w-I}else g=0;return g},Xr=g=>{for(var w=0,T=0;T<g.length;++T){var k=g.charCodeAt(T);127>=k?w++:2047>=k?w+=2:55296<=k&&57343>=k?(w+=4,++T):w+=3}return w};function ny(g,w){Ot(g>>>=0,{name:w=Tt(w>>>0),Oc(T){var k=(x(),D)[T>>>2>>>0];return k=Le(T+4,k,!0),It(T),k},Vc(T,k){k instanceof ArrayBuffer&&(k=new Uint8Array(k));var I=typeof k=="string";if(!(I||ArrayBuffer.isView(k)&&k.BYTES_PER_ELEMENT==1))throw new Bn("Cannot pass non-string to std::string");var C=I?Xr(k):k.length,B=ar(4+C+1),K=B+4;return(x(),D)[B>>>2>>>0]=C,I?jt(k,K,C+1):(x(),N).set(k,K>>>0),T!==null&&T.push(It,B),B},Uc:ns,Wc(T){It(T)}})}var vu=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ry=(g,w,T)=>{if(g>>>=1,16<(w=su((x(),P),g,w/2,T))-g&&vu)return vu.decode((x(),P).slice(g,w));for(T="";g<w;++g){var k=(x(),P)[g>>>0];T+=String.fromCharCode(k)}return T},iy=(g,w,T)=>{if(T??=2147483647,2>T)return 0;var k=w;T=(T-=2)<2*g.length?T/2:g.length;for(var I=0;I<T;++I){var C=g.charCodeAt(I);(x(),R)[w>>>1>>>0]=C,w+=2}return(x(),R)[w>>>1>>>0]=0,w-k},sy=g=>2*g.length,ay=(g,w,T)=>{var k="";g>>>=2;for(var I=0;!(I>=w/4);I++){var C=(x(),D)[g+I>>>0];if(!C&&!T)break;k+=String.fromCodePoint(C)}return k},oy=(g,w,T)=>{if(w>>>=0,T??=2147483647,4>T)return 0;var k=w;T=k+T-4;for(var I=0;I<g.length;++I){var C=g.codePointAt(I);if(65535<C&&I++,(x(),O)[w>>>2>>>0]=C,(w+=4)+4>T)break}return(x(),O)[w>>>2>>>0]=0,w-k},uy=g=>{for(var w=0,T=0;T<g.length;++T)65535<g.codePointAt(T)&&T++,w+=4;return w};function ly(g,w,T){if(g>>>=0,w>>>=0,T=Tt(T>>>=0),w===2)var k=ry,I=iy,C=sy;else k=ay,I=oy,C=uy;Ot(g,{name:T,Oc:B=>{var K=(x(),D)[B>>>2>>>0];return K=k(B+4,K*w,!0),It(B),K},Vc:(B,K)=>{if(typeof K!="string")throw new Bn(`Cannot pass non-string to C++ string type ${T}`);var re=C(K),oe=ar(4+re+w);return(x(),D)[oe>>>2>>>0]=re/w,I(K,oe+4,re+w),B!==null&&B.push(It,oe),oe},Uc:ns,Wc(B){It(B)}})}function cy(g,w){Ot(g>>>=0,{zd:!0,name:w=Tt(w>>>0),Oc:()=>{},Vc:()=>{}})}function dy(g){ds(g>>>0,!r,1,!n,131072,!1),Rn()}var Yr=g=>{if(!M)try{if(g(),!(0<Oe))try{i?ri()&&fs(h):Gt(h)}catch(w){w instanceof ne||w=="unwind"||u(0,w)}}catch(w){w instanceof ne||w=="unwind"||u(0,w)}},fy=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function rs(g){g>>>=0,fy||(Atomics.waitAsync((x(),O),g>>>2,g).value.then(Zr),g+=128,Atomics.store((x(),O),g>>>2,1))}var Zr=()=>Yr(()=>{var g=ri();g&&(rs(g),Xu())});function hy(g,w){(g>>>=0)==w>>>0?setTimeout(Zr):i?postMessage({Zc:g,Sc:"checkMailbox"}):(g=Ze[g])&&g.postMessage({Sc:"checkMailbox"})}var is=[];function py(g,w,T,k,I){for(w>>>=0,I>>>=0,is.length=0,T=I>>>3,k=I+k>>>3;T<k;){var C;C=(x(),L)[T++>>>0]?(x(),L)[T++>>>0]:(x(),Q)[T++>>>0],is.push(C)}return(w?gs[w]:ib[g])(...is)}var my=()=>{Oe=0};function gy(g){g>>>=0,i?postMessage({Sc:"cleanupThread",Nd:g}):on(Ze[g])}function yy(g){}var Qr=g=>{try{g()}catch(w){j(w)}};function by(g){var w=(...T)=>{Jr.push(g);try{return g(...T)}finally{M||(Jr.pop(),Et&&Ht===1&&Jr.length===0&&(Ht=0,Oe+=1,Qr(Dl),typeof Fibers<"u"&&Fibers.Zd()))}};return ku.set(g,w),w}var Ht=0,Et=null,xu=0,Jr=[],ss=new Map,Su=new Map,ku=new Map,wy=0,as=null,_y=[],Tu=g=>(function(w){if(!M){if(Ht===0){var T=!1,k=!1;w((I=0)=>{if(!M&&(xu=I,T=!0,k)){Ht=2,Qr(()=>Pl(Et)),typeof MainLoop<"u"&&MainLoop.ud&&MainLoop.resume(),I=!1;try{var C=(function(){var re=(x(),O)[Et+8>>>2>>>0];return re=Su.get(re),re=ku.get(re),--Oe,re()})()}catch(re){C=re,I=!0}var B=!1;if(!Et){var K=as;K&&(as=null,(I?K.reject:K.resolve)(C),B=!0)}if(I&&!B)throw C}}),k=!0,T||(Ht=1,Et=(function(){var I=ar(65548),C=I+12;if((x(),D)[I>>>2>>>0]=C,(x(),D)[I+4>>>2>>>0]=C+65536,C=Jr[0],!ss.has(C)){var B=wy++;ss.set(C,B),Su.set(B,C)}return C=ss.get(C),(x(),O)[I+8>>>2>>>0]=C,I})(),typeof MainLoop<"u"&&MainLoop.ud&&MainLoop.pause(),Qr(()=>Bl(Et)))}else Ht===2?(Ht=0,Qr(Ul),It(Et),Et=null,_y.forEach(Yr)):j(`invalid state: ${Ht}`);return xu}})(w=>{g().then(w)});function $y(g){return g>>>=0,Tu(async()=>{var w=await it(g);return dt(w)})}var os=[],vy=g=>{var w=os.length;return os.push(g),w},xy=(g,w)=>{for(var T=Array(g),k=0;k<g;++k){var I=k,C=(x(),D)[w+4*k>>>2>>>0],B=es[C];if(B===void 0)throw g=`parameter ${k}`,C=Wu(C),w=Tt(C),It(C),new Bn(`${g} has unknown type ${w}`);T[I]=B}return T},Sy=(g,w,T)=>{var k=[];return g=g(k,T),k.length&&((x(),D)[w>>>2>>>0]=dt(k)),g},ky={},ei=g=>{var w=ky[g];return w===void 0?Tt(g):w};function Ty(g,w,T){var[k,...I]=xy(g,w>>>0);w=k.Vc.bind(k);var C=I.map(re=>re.Uc.bind(re));g--;var B={toValue:it};switch(g=C.map((re,oe)=>{var ge=`argFromPtr${oe}`;return B[ge]=re,`${ge}(args${oe?"+"+8*oe:""})`}),T){case 0:var K="toValue(handle)";break;case 2:K="new (toValue(handle))";break;case 3:K="";break;case 1:B.getStringOrSymbol=ei,K="toValue(handle)[getStringOrSymbol(methodName)]"}return K+=`(${g})`,k.zd||(B.toReturnWire=w,B.emval_returnValue=Sy,K=`return emval_returnValue(toReturnWire, destructorsRef, ${K})`),K=`return function (handle, methodName, destructorsRef, args) {
  ${K}
  }`,T=new Function(Object.keys(B),K)(...Object.values(B)),K=`methodCaller<(${I.map(re=>re.name)}) => ${k.name}>`,vy(Object.defineProperty(T,"name",{value:K}))}function Ey(g,w){return w>>>=0,(g=it(g>>>0))==it(w)}function Iy(g){return(g>>>=0)?(g=ei(g),dt(globalThis[g])):dt(globalThis)}function My(g){return g=ei(g>>>0),dt(t[g])}function zy(g,w){return w>>>=0,g=it(g>>>0),w=it(w),dt(g[w])}function Ay(g){9<(g>>>=0)&&(un[g+1]+=1)}function Eu(g,w,T,k,I){return os[g>>>0](w>>>0,T>>>0,k>>>0,I>>>0)}function Cy(g,w,T,k,I){return Eu(g>>>0,w>>>0,T>>>0,k>>>0,I>>>0)}function Oy(){return dt([])}function Ry(g){g=it(g>>>0);for(var w=Array(g.length),T=0;T<g.length;T++)w[T]=g[T];return dt(w)}function Ny(g){return dt(ei(g>>>0))}function By(){return dt({})}function Dy(g){for(var w=it(g>>>=0);w.length;){var T=w.pop();w.pop()(T)}ts(g)}function Py(g,w,T){w>>>=0,T>>>=0,g=it(g>>>0),w=it(w),T=it(T),g[w]=T}function Uy(g,w){g=-9007199254740992>g||9007199254740992<g?NaN:Number(g),w>>>=0,g=new Date(1e3*g),(x(),O)[w>>>2>>>0]=g.getUTCSeconds(),(x(),O)[w+4>>>2>>>0]=g.getUTCMinutes(),(x(),O)[w+8>>>2>>>0]=g.getUTCHours(),(x(),O)[w+12>>>2>>>0]=g.getUTCDate(),(x(),O)[w+16>>>2>>>0]=g.getUTCMonth(),(x(),O)[w+20>>>2>>>0]=g.getUTCFullYear()-1900,(x(),O)[w+24>>>2>>>0]=g.getUTCDay(),g=(g.getTime()-Date.UTC(g.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(x(),O)[w+28>>>2>>>0]=g}var Iu=g=>g%4==0&&(g%100!=0||g%400==0),Mu=[0,31,60,91,121,152,182,213,244,274,305,335],zu=[0,31,59,90,120,151,181,212,243,273,304,334];function Ly(g,w){g=-9007199254740992>g||9007199254740992<g?NaN:Number(g),w>>>=0,g=new Date(1e3*g),(x(),O)[w>>>2>>>0]=g.getSeconds(),(x(),O)[w+4>>>2>>>0]=g.getMinutes(),(x(),O)[w+8>>>2>>>0]=g.getHours(),(x(),O)[w+12>>>2>>>0]=g.getDate(),(x(),O)[w+16>>>2>>>0]=g.getMonth(),(x(),O)[w+20>>>2>>>0]=g.getFullYear()-1900,(x(),O)[w+24>>>2>>>0]=g.getDay();var T=(Iu(g.getFullYear())?Mu:zu)[g.getMonth()]+g.getDate()-1|0;(x(),O)[w+28>>>2>>>0]=T,(x(),O)[w+36>>>2>>>0]=-60*g.getTimezoneOffset(),T=new Date(g.getFullYear(),6,1).getTimezoneOffset();var k=new Date(g.getFullYear(),0,1).getTimezoneOffset();g=0|(T!=k&&g.getTimezoneOffset()==Math.min(k,T)),(x(),O)[w+32>>>2>>>0]=g}function qy(g){g>>>=0;var w=new Date((x(),O)[g+20>>>2>>>0]+1900,(x(),O)[g+16>>>2>>>0],(x(),O)[g+12>>>2>>>0],(x(),O)[g+8>>>2>>>0],(x(),O)[g+4>>>2>>>0],(x(),O)[g>>>2>>>0],0),T=(x(),O)[g+32>>>2>>>0],k=w.getTimezoneOffset(),I=new Date(w.getFullYear(),6,1).getTimezoneOffset(),C=new Date(w.getFullYear(),0,1).getTimezoneOffset(),B=Math.min(C,I);return 0>T?(x(),O)[g+32>>>2>>>0]=+(I!=C&&B==k):0<T!=(B==k)&&(I=Math.max(C,I),w.setTime(w.getTime()+6e4*((0<T?B:I)-k))),(x(),O)[g+24>>>2>>>0]=w.getDay(),T=(Iu(w.getFullYear())?Mu:zu)[w.getMonth()]+w.getDate()-1|0,(x(),O)[g+28>>>2>>>0]=T,(x(),O)[g>>>2>>>0]=w.getSeconds(),(x(),O)[g+4>>>2>>>0]=w.getMinutes(),(x(),O)[g+8>>>2>>>0]=w.getHours(),(x(),O)[g+12>>>2>>>0]=w.getDate(),(x(),O)[g+16>>>2>>>0]=w.getMonth(),(x(),O)[g+20>>>2>>>0]=w.getYear(),g=w.getTime(),BigInt(isNaN(g)?-1:g/1e3)}function Au(g,w,T,k,I,C,B){return i?ve(16,1,g,w,T,k,I,C,B):-52}function Cu(g,w,T,k,I,C){if(i)return ve(17,1,g,w,T,k,I,C)}var sr={},Fy=()=>performance.timeOrigin+performance.now();function Ou(g,w){if(i)return ve(18,1,g,w);if(sr[g]&&(clearTimeout(sr[g].id),delete sr[g]),!w)return 0;var T=setTimeout(()=>{delete sr[g],Yr(()=>Ku(g,performance.timeOrigin+performance.now()))},w);return sr[g]={id:T,Yd:w},0}function Wy(g,w,T,k){g>>>=0,w>>>=0,T>>>=0,k>>>=0;var I=new Date().getFullYear(),C=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset();var B=Math.max(C,I);(x(),D)[g>>>2>>>0]=60*B,(x(),O)[w>>>2>>>0]=+(C!=I),g=(w=K=>{var re=Math.abs(K);return`UTC${0<=K?"-":"+"}${String(Math.floor(re/60)).padStart(2,"0")}${String(re%60).padStart(2,"0")}`})(C),w=w(I),I<C?(jt(g,T,17),jt(w,k,17)):(jt(g,k,17),jt(w,T,17))}var Gy=()=>Date.now();function Vy(g,w,T){return T>>>=0,0<=g&&3>=g?(g===0?g=Date.now():g=performance.timeOrigin+performance.now(),g=Math.round(1e6*g),(x(),L)[T>>>3>>>0]=BigInt(g),0):28}var us=[],Ru=(g,w)=>{us.length=0;for(var T;T=(x(),N)[g++>>>0];){var k=T!=105;w+=(k&=T!=112)&&w%8?4:0,us.push(T==112?(x(),D)[w>>>2>>>0]:T==106?(x(),L)[w>>>3>>>0]:T==105?(x(),O)[w>>>2>>>0]:(x(),Q)[w>>>3>>>0]),w+=k?8:4}return us};function jy(g,w,T){return g>>>=0,w=Ru(w>>>0,T>>>0),gs[g](...w)}function Hy(g,w,T){return g>>>=0,w=Ru(w>>>0,T>>>0),gs[g](...w)}var Ky=()=>{};function Xy(g,w){return S(Le(g>>>0,w>>>0))}var Yy=()=>{throw Oe+=1,"unwind"};function Zy(){return 4294901760}var Qy=()=>navigator.hardwareConcurrency,ln={},ti=g=>{var w;return(w=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(g))?+w[1]:(w=/:(\d+):\d+(?:\)|$)/.exec(g))?2147483648|+w[1]:0},Nu=g=>{for(var w of g)(g=ti(w))&&(ln[g]=w)};function Jy(){var g=Error().stack.toString().split(`
`);return g[0]=="Error"&&g.shift(),Nu(g),ln.gd=ti(g[3]),ln.Jd=g,ln.gd}function ni(g){if(!(g=ln[g>>>0]))return 0;var w;if(w=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(g))g=w[1];else if(w=/^\s+at (.*) \(.*\)$/.exec(g))g=w[1];else{if(!(w=/^(.+?)@/.exec(g)))return 0;g=w[1]}It(ni.hd??0),w=Xr(g)+1;var T=ar(w);return T&&jt(g,T,w),ni.hd=T,ni.hd}function eb(g){g>>>=0;var w=(x(),N).length;if(g<=w||4294901760<g)return!1;for(var T=1;4>=T;T*=2){var k=w*(1+.2/T);k=Math.min(k,g+100663296);e:{k=(Math.min(4294901760,65536*Math.ceil(Math.max(g,k)/65536))-Vt.buffer.byteLength+65535)/65536|0;try{Vt.grow(k),ee();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1}function tb(g,w,T){if(g>>>=0,w>>>=0,ln.gd==g)var k=ln.Jd;else(k=Error().stack.toString().split(`
`))[0]=="Error"&&k.shift(),Nu(k);for(var I=3;k[I]&&ti(k[I])!=g;)++I;for(g=0;g<T&&k[g+I];++g)(x(),O)[w+4*g>>>2>>>0]=ti(k[g+I]);return g}var ls,cs={},Bu=()=>{if(!ls){var g,w={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(g in cs)cs[g]===void 0?delete w[g]:w[g]=cs[g];var T=[];for(g in w)T.push(`${g}=${w[g]}`);ls=T}return ls};function Du(g,w){if(i)return ve(19,1,g,w);g>>>=0,w>>>=0;var T,k=0,I=0;for(T of Bu()){var C=w+k;(x(),D)[g+I>>>2>>>0]=C,k+=jt(T,C,1/0)+1,I+=4}return 0}function Pu(g,w){if(i)return ve(20,1,g,w);g>>>=0,w>>>=0;var T=Bu();for(var k of((x(),D)[g>>>2>>>0]=T.length,g=0,T))g+=Xr(k)+1;return(x(),D)[w>>>2>>>0]=g,0}function Uu(g){return i?ve(21,1,g):52}function Lu(g,w,T,k){return i?ve(22,1,g,w,T,k):52}function qu(g,w,T,k){return i?ve(23,1,g,w,T,k):70}var nb=[null,[],[]];function Fu(g,w,T,k){if(i)return ve(24,1,g,w,T,k);w>>>=0,T>>>=0,k>>>=0;for(var I=0,C=0;C<T;C++){var B=(x(),D)[w>>>2>>>0],K=(x(),D)[w+4>>>2>>>0];w+=8;for(var re=0;re<K;re++){var oe=g,ge=(x(),N)[B+re>>>0],xe=nb[oe];ge===0||ge===10?((oe===1?v:S)(au(xe)),xe.length=0):xe.push(ge)}I+=K}return(x(),D)[k>>>2>>>0]=I,0}function rb(g){return g>>>0}i||(function(){for(var g=t.numThreads-1;g--;)Jo();Z.push(async()=>{var w=(async function(){if(!i)return Promise.all(Ye.map(Qo))})();ae++,await w,--ae==0&&_e&&(w=_e,_e=null,w())})})(),i||(Vt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ee()),t.wasmBinary&&(f=t.wasmBinary),t.stackSave=()=>be(),t.stackRestore=g=>ye(g),t.stackAlloc=g=>hs(g),t.setValue=function(g,w,T="i8"){switch(T.endsWith("*")&&(T="*"),T){case"i1":case"i8":(x(),A)[g>>>0]=w;break;case"i16":(x(),R)[g>>>1>>>0]=w;break;case"i32":(x(),O)[g>>>2>>>0]=w;break;case"i64":(x(),L)[g>>>3>>>0]=BigInt(w);break;case"float":(x(),V)[g>>>2>>>0]=w;break;case"double":(x(),Q)[g>>>3>>>0]=w;break;case"*":(x(),D)[g>>>2>>>0]=w;break;default:j(`invalid type for setValue: ${T}`)}},t.getValue=function(g,w="i8"){switch(w.endsWith("*")&&(w="*"),w){case"i1":case"i8":return(x(),A)[g>>>0];case"i16":return(x(),R)[g>>>1>>>0];case"i32":return(x(),O)[g>>>2>>>0];case"i64":return(x(),L)[g>>>3>>>0];case"float":return(x(),V)[g>>>2>>>0];case"double":return(x(),Q)[g>>>3>>>0];case"*":return(x(),D)[g>>>2>>>0];default:j(`invalid type for getValue: ${w}`)}},t.UTF8ToString=Le,t.stringToUTF8=jt,t.lengthBytesUTF8=Xr;var Wu,Gu,ri,It,ar,ds,Vu,ju,Hu,fs,Ku,Xu,we,or,Yu,ye,hs,be,Zu,ps,Qu,Ju,el,ms,tl,nl,rl,il,sl,al,ol,ul,ll,cl,dl,fl,hl,pl,ml,gl,yl,bl,wl,_l,$l,vl,xl,Sl,kl,Tl,El,Il,Ml,zl,Al,Cl,Ol,Rl,Nl,Bl,Dl,Pl,Ul,Rt,ib=[kt,an,nu,ou,uu,lu,cu,du,fu,hu,pu,mu,gu,yu,bu,wu,Au,Cu,Ou,Du,Pu,Uu,Lu,qu,Fu],gs={1003524:(g,w,T,k,I)=>{if(t===void 0||!t.Xc)return 1;if((g=Le(Number(g>>>0))).startsWith("./")&&(g=g.substring(2)),!(g=t.Xc.get(g)))return 2;if(w=Number(w>>>0),T=Number(T>>>0),k=Number(k>>>0),w+T>g.byteLength)return 3;try{let C=g.subarray(w,w+T);switch(I){case 0:(x(),N).set(C,k>>>0);break;case 1:t.Qd?t.Qd(k,C):t.Id(k,C);break;default:return 4}return 0}catch{return 4}},1004348:(g,w,T)=>{t.td(g,(x(),N).subarray(w>>>0,w+T>>>0))},1004412:()=>t.Sd(),1004454:g=>{t.sd(g)},1004491:()=>{t.Bd()},1004522:()=>{t.Cd()},1004551:()=>{t.Gd()},1004576:g=>t.Ad(g),1004609:g=>t.Ed(g),1004641:(g,w,T)=>{t.ed(Number(g),Number(w),Number(T),!0)},1004704:(g,w,T)=>{t.ed(Number(g),Number(w),Number(T))},1004761:()=>typeof wasmOffsetConverter<"u",1004818:g=>{t.$b("Abs",g,void 0)},1004869:g=>{t.$b("Neg",g,void 0)},1004920:g=>{t.$b("Floor",g,void 0)},1004973:g=>{t.$b("Ceil",g,void 0)},1005025:g=>{t.$b("Reciprocal",g,void 0)},1005083:g=>{t.$b("Sqrt",g,void 0)},1005135:g=>{t.$b("Exp",g,void 0)},1005186:g=>{t.$b("Erf",g,void 0)},1005237:g=>{t.$b("Sigmoid",g,void 0)},1005292:(g,w,T)=>{t.$b("HardSigmoid",g,{alpha:w,beta:T})},1005371:g=>{t.$b("Log",g,void 0)},1005422:g=>{t.$b("Sin",g,void 0)},1005473:g=>{t.$b("Cos",g,void 0)},1005524:g=>{t.$b("Tan",g,void 0)},1005575:g=>{t.$b("Asin",g,void 0)},1005627:g=>{t.$b("Acos",g,void 0)},1005679:g=>{t.$b("Atan",g,void 0)},1005731:g=>{t.$b("Sinh",g,void 0)},1005783:g=>{t.$b("Cosh",g,void 0)},1005835:g=>{t.$b("Asinh",g,void 0)},1005888:g=>{t.$b("Acosh",g,void 0)},1005941:g=>{t.$b("Atanh",g,void 0)},1005994:g=>{t.$b("Tanh",g,void 0)},1006046:g=>{t.$b("Not",g,void 0)},1006097:(g,w,T)=>{t.$b("Clip",g,{min:w,max:T})},1006166:g=>{t.$b("Clip",g,void 0)},1006218:(g,w)=>{t.$b("Elu",g,{alpha:w})},1006276:g=>{t.$b("Gelu",g,void 0)},1006328:g=>{t.$b("Relu",g,void 0)},1006380:(g,w)=>{t.$b("LeakyRelu",g,{alpha:w})},1006444:(g,w)=>{t.$b("ThresholdedRelu",g,{alpha:w})},1006514:(g,w)=>{t.$b("Cast",g,{to:w})},1006572:g=>{t.$b("Add",g,void 0)},1006623:g=>{t.$b("Sub",g,void 0)},1006674:g=>{t.$b("Mul",g,void 0)},1006725:g=>{t.$b("Div",g,void 0)},1006776:g=>{t.$b("Pow",g,void 0)},1006827:g=>{t.$b("Equal",g,void 0)},1006880:g=>{t.$b("Greater",g,void 0)},1006935:g=>{t.$b("GreaterOrEqual",g,void 0)},1006997:g=>{t.$b("Less",g,void 0)},1007049:g=>{t.$b("LessOrEqual",g,void 0)},1007108:(g,w,T,k,I)=>{t.$b("ReduceMean",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1007283:(g,w,T,k,I)=>{t.$b("ReduceMax",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1007457:(g,w,T,k,I)=>{t.$b("ReduceMin",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1007631:(g,w,T,k,I)=>{t.$b("ReduceProd",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1007806:(g,w,T,k,I)=>{t.$b("ReduceSum",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1007980:(g,w,T,k,I)=>{t.$b("ReduceL1",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1008153:(g,w,T,k,I)=>{t.$b("ReduceL2",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1008326:(g,w,T,k,I)=>{t.$b("ReduceLogSum",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1008503:(g,w,T,k,I)=>{t.$b("ReduceSumSquare",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1008683:(g,w,T,k,I)=>{t.$b("ReduceLogSumExp",g,{keepDims:!!w,noopWithEmptyAxes:!!T,axes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1008863:g=>{t.$b("Where",g,void 0)},1008916:(g,w,T)=>{t.$b("Transpose",g,{perm:w?Array.from((x(),O).subarray(Number(w)>>>0,Number(T)>>>0)):[]})},1009040:(g,w,T,k)=>{t.$b("DepthToSpace",g,{blocksize:w,mode:Le(T),format:k?"NHWC":"NCHW"})},1009173:(g,w,T,k)=>{t.$b("DepthToSpace",g,{blocksize:w,mode:Le(T),format:k?"NHWC":"NCHW"})},1009306:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re,Kt)=>{t.$b("ConvTranspose",g,{format:re?"NHWC":"NCHW",autoPad:w,dilations:[T],group:k,kernelShape:[I],pads:[C,B],strides:[K],wIsConst:()=>!!(x(),A)[oe>>>0],outputPadding:ge?Array.from((x(),O).subarray(Number(ge)>>>0,Number(xe)>>>0)):[],outputShape:Ie?Array.from((x(),O).subarray(Number(Ie)>>>0,Number(Re)>>>0)):[],activation:Le(Kt)})},1009739:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("ConvTranspose",g,{format:K?"NHWC":"NCHW",autoPad:w,dilations:Array.from((x(),O).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),group:k,kernelShape:Array.from((x(),O).subarray(Number(I)>>>0,(Number(I)>>>0)+2>>>0)),pads:Array.from((x(),O).subarray(Number(C)>>>0,(Number(C)>>>0)+4>>>0)),strides:Array.from((x(),O).subarray(Number(B)>>>0,(Number(B)>>>0)+2>>>0)),wIsConst:()=>!!(x(),A)[re>>>0],outputPadding:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],outputShape:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[],activation:Le(Re)})},1010400:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re,Kt)=>{t.$b("ConvTranspose",g,{format:re?"NHWC":"NCHW",autoPad:w,dilations:[T],group:k,kernelShape:[I],pads:[C,B],strides:[K],wIsConst:()=>!!(x(),A)[oe>>>0],outputPadding:ge?Array.from((x(),O).subarray(Number(ge)>>>0,Number(xe)>>>0)):[],outputShape:Ie?Array.from((x(),O).subarray(Number(Ie)>>>0,Number(Re)>>>0)):[],activation:Le(Kt)})},1010833:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("ConvTranspose",g,{format:K?"NHWC":"NCHW",autoPad:w,dilations:Array.from((x(),O).subarray(Number(T)>>>0,(Number(T)>>>0)+2>>>0)),group:k,kernelShape:Array.from((x(),O).subarray(Number(I)>>>0,(Number(I)>>>0)+2>>>0)),pads:Array.from((x(),O).subarray(Number(C)>>>0,(Number(C)>>>0)+4>>>0)),strides:Array.from((x(),O).subarray(Number(B)>>>0,(Number(B)>>>0)+2>>>0)),wIsConst:()=>!!(x(),A)[re>>>0],outputPadding:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],outputShape:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[],activation:Le(Re)})},1011494:(g,w)=>{t.$b("GlobalAveragePool",g,{format:w?"NHWC":"NCHW"})},1011585:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("AveragePool",g,{format:Re?"NHWC":"NCHW",auto_pad:w,ceil_mode:T,count_include_pad:k,storage_order:I,dilations:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[],kernel_shape:K?Array.from((x(),O).subarray(Number(K)>>>0,Number(re)>>>0)):[],pads:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],strides:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[]})},1012064:(g,w)=>{t.$b("GlobalAveragePool",g,{format:w?"NHWC":"NCHW"})},1012155:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("AveragePool",g,{format:Re?"NHWC":"NCHW",auto_pad:w,ceil_mode:T,count_include_pad:k,storage_order:I,dilations:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[],kernel_shape:K?Array.from((x(),O).subarray(Number(K)>>>0,Number(re)>>>0)):[],pads:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],strides:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[]})},1012634:(g,w)=>{t.$b("GlobalMaxPool",g,{format:w?"NHWC":"NCHW"})},1012721:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("MaxPool",g,{format:Re?"NHWC":"NCHW",auto_pad:w,ceil_mode:T,count_include_pad:k,storage_order:I,dilations:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[],kernel_shape:K?Array.from((x(),O).subarray(Number(K)>>>0,Number(re)>>>0)):[],pads:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],strides:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[]})},1013196:(g,w)=>{t.$b("GlobalMaxPool",g,{format:w?"NHWC":"NCHW"})},1013283:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re)=>{t.$b("MaxPool",g,{format:Re?"NHWC":"NCHW",auto_pad:w,ceil_mode:T,count_include_pad:k,storage_order:I,dilations:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[],kernel_shape:K?Array.from((x(),O).subarray(Number(K)>>>0,Number(re)>>>0)):[],pads:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],strides:xe?Array.from((x(),O).subarray(Number(xe)>>>0,Number(Ie)>>>0)):[]})},1013758:(g,w,T,k,I)=>{t.$b("Gemm",g,{alpha:w,beta:T,transA:k,transB:I})},1013862:g=>{t.$b("MatMul",g,void 0)},1013916:(g,w,T,k)=>{t.$b("ArgMax",g,{keepDims:!!w,selectLastIndex:!!T,axis:k})},1014024:(g,w,T,k)=>{t.$b("ArgMin",g,{keepDims:!!w,selectLastIndex:!!T,axis:k})},1014132:(g,w)=>{t.$b("Softmax",g,{axis:w})},1014195:(g,w)=>{t.$b("Concat",g,{axis:w})},1014255:(g,w,T,k,I)=>{t.$b("Split",g,{axis:w,numOutputs:T,splitSizes:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1014411:g=>{t.$b("Expand",g,void 0)},1014465:(g,w)=>{t.$b("Gather",g,{axis:Number(w)})},1014536:(g,w)=>{t.$b("GatherElements",g,{axis:Number(w)})},1014615:(g,w)=>{t.$b("GatherND",g,{batch_dims:Number(w)})},1014694:(g,w,T,k,I,C,B,K,re,oe,ge)=>{t.$b("Resize",g,{antialias:w,axes:T?Array.from((x(),O).subarray(Number(T)>>>0,Number(k)>>>0)):[],coordinateTransformMode:Le(I),cubicCoeffA:C,excludeOutside:B,extrapolationValue:K,keepAspectRatioPolicy:Le(re),mode:Le(oe),nearestMode:Le(ge)})},1015056:(g,w,T,k,I,C,B)=>{t.$b("Slice",g,{starts:w?Array.from((x(),O).subarray(Number(w)>>>0,Number(T)>>>0)):[],ends:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[],axes:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[]})},1015320:g=>{t.$b("Tile",g,void 0)},1015372:(g,w,T)=>{t.$b("InstanceNormalization",g,{epsilon:w,format:T?"NHWC":"NCHW"})},1015486:(g,w,T)=>{t.$b("InstanceNormalization",g,{epsilon:w,format:T?"NHWC":"NCHW"})},1015600:g=>{t.$b("Range",g,void 0)},1015653:(g,w)=>{t.$b("Einsum",g,{equation:Le(w)})},1015734:(g,w,T,k,I)=>{t.$b("Pad",g,{mode:w,value:T,pads:k?Array.from((x(),O).subarray(Number(k)>>>0,Number(I)>>>0)):[]})},1015877:(g,w,T,k,I,C)=>{t.$b("BatchNormalization",g,{epsilon:w,momentum:T,spatial:!!I,trainingMode:!!k,format:C?"NHWC":"NCHW"})},1016046:(g,w,T,k,I,C)=>{t.$b("BatchNormalization",g,{epsilon:w,momentum:T,spatial:!!I,trainingMode:!!k,format:C?"NHWC":"NCHW"})},1016215:(g,w,T)=>{t.$b("CumSum",g,{exclusive:Number(w),reverse:Number(T)})},1016312:(g,w,T)=>{t.$b("DequantizeLinear",g,{axis:w,blockSize:T})},1016402:(g,w,T,k,I)=>{t.$b("GridSample",g,{align_corners:w,mode:Le(T),padding_mode:Le(k),format:I?"NHWC":"NCHW"})},1016572:(g,w,T,k,I)=>{t.$b("GridSample",g,{align_corners:w,mode:Le(T),padding_mode:Le(k),format:I?"NHWC":"NCHW"})},1016742:(g,w)=>{t.$b("ScatterND",g,{reduction:Le(w)})},1016827:(g,w,T,k,I,C,B,K,re)=>{t.$b("Attention",g,{numHeads:w,isUnidirectional:T,maskFilterValue:k,scale:I,doRotary:C,qkvHiddenSizes:B?Array.from((x(),O).subarray(Number(K)>>>0,Number(K)+B>>>0)):[],pastPresentShareBuffer:!!re})},1017099:g=>{t.$b("BiasAdd",g,void 0)},1017154:g=>{t.$b("BiasSplitGelu",g,void 0)},1017215:g=>{t.$b("FastGelu",g,void 0)},1017271:(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re,Kt,ys)=>{t.$b("Conv",g,{format:xe?"NHWC":"NCHW",auto_pad:w,dilations:T?Array.from((x(),O).subarray(Number(T)>>>0,Number(k)>>>0)):[],group:I,kernel_shape:C?Array.from((x(),O).subarray(Number(C)>>>0,Number(B)>>>0)):[],pads:K?Array.from((x(),O).subarray(Number(K)>>>0,Number(re)>>>0)):[],strides:oe?Array.from((x(),O).subarray(Number(oe)>>>0,Number(ge)>>>0)):[],w_is_const:()=>!!(x(),A)[Number(Ie)>>>0],activation:Le(Re),activation_params:Kt?Array.from((x(),V).subarray(Number(Kt)>>>0,Number(ys)>>>0)):[]})},1017855:g=>{t.$b("Gelu",g,void 0)},1017907:(g,w,T,k,I,C,B,K,re)=>{t.$b("GroupQueryAttention",g,{numHeads:w,kvNumHeads:T,scale:k,softcap:I,doRotary:C,rotaryInterleaved:B,smoothSoftmax:K,localWindowSize:re})},1018124:(g,w,T,k)=>{t.$b("LayerNormalization",g,{axis:w,epsilon:T,simplified:!!k})},1018235:(g,w,T,k)=>{t.$b("LayerNormalization",g,{axis:w,epsilon:T,simplified:!!k})},1018346:(g,w,T,k,I,C)=>{t.$b("MatMulNBits",g,{k:w,n:T,accuracyLevel:k,bits:I,blockSize:C})},1018473:(g,w,T,k,I,C)=>{t.$b("MultiHeadAttention",g,{numHeads:w,isUnidirectional:T,maskFilterValue:k,scale:I,doRotary:C})},1018632:(g,w)=>{t.$b("QuickGelu",g,{alpha:w})},1018696:(g,w,T,k,I)=>{t.$b("RotaryEmbedding",g,{interleaved:!!w,numHeads:T,rotaryEmbeddingDim:k,scale:I})},1018835:(g,w,T)=>{t.$b("SkipLayerNormalization",g,{epsilon:w,simplified:!!T})},1018937:(g,w,T)=>{t.$b("SkipLayerNormalization",g,{epsilon:w,simplified:!!T})},1019039:(g,w,T,k)=>{t.$b("GatherBlockQuantized",g,{gatherAxis:w,quantizeAxis:T,blockSize:k})},1019160:g=>{t.Fd(g)},1019194:(g,w)=>t.Hd(Number(g),Number(w),t.Yc.Kd,t.Yc.errors)};function sb(g,w,T){return Tu(async()=>{await t.Dd(Number(g),Number(w),Number(T))})}function ab(){return typeof wasmOffsetConverter<"u"}function ob(g,w,T,k){var I=be();try{return ul(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function ub(g,w,T){var k=be();try{return il(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;we(1,0)}}function lb(g){var w=be();try{tl(g)}catch(T){if(ye(w),T!==T+0)throw T;we(1,0)}}function cb(g,w){var T=be();try{return ms(g,w)}catch(k){if(ye(T),k!==k+0)throw k;we(1,0)}}function db(g,w,T){var k=be();try{el(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;we(1,0)}}function fb(g,w){var T=be();try{ll(g,w)}catch(k){if(ye(T),k!==k+0)throw k;we(1,0)}}function hb(g,w,T,k,I,C,B){var K=be();try{return al(g,w,T,k,I,C,B)}catch(re){if(ye(K),re!==re+0)throw re;we(1,0)}}function pb(g,w,T,k,I,C){var B=be();try{nl(g,w,T,k,I,C)}catch(K){if(ye(B),K!==K+0)throw K;we(1,0)}}function mb(g,w,T,k){var I=be();try{ol(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function gb(g,w,T,k,I){var C=be();try{rl(g,w,T,k,I)}catch(B){if(ye(C),B!==B+0)throw B;we(1,0)}}function yb(g,w,T,k,I,C,B){var K=be();try{dl(g,w,T,k,I,C,B)}catch(re){if(ye(K),re!==re+0)throw re;we(1,0)}}function bb(g,w,T,k,I,C,B){var K=be();try{fl(g,w,T,k,I,C,B)}catch(re){if(ye(K),re!==re+0)throw re;we(1,0)}}function wb(g,w,T,k,I,C,B,K){var re=be();try{gl(g,w,T,k,I,C,B,K)}catch(oe){if(ye(re),oe!==oe+0)throw oe;we(1,0)}}function _b(g,w,T,k,I){var C=be();try{return cl(g,w,T,k,I)}catch(B){if(ye(C),B!==B+0)throw B;we(1,0)}}function $b(g,w,T){var k=be();try{return yl(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;we(1,0)}}function vb(g,w,T,k,I,C,B,K){var re=be();try{bl(g,w,T,k,I,C,B,K)}catch(oe){if(ye(re),oe!==oe+0)throw oe;we(1,0)}}function xb(g,w,T,k,I,C,B,K,re,oe,ge,xe){var Ie=be();try{hl(g,w,T,k,I,C,B,K,re,oe,ge,xe)}catch(Re){if(ye(Ie),Re!==Re+0)throw Re;we(1,0)}}function Sb(g,w,T,k,I,C){var B=be();try{return pl(g,w,T,k,I,C)}catch(K){if(ye(B),K!==K+0)throw K;we(1,0)}}function kb(g,w,T){var k=be();try{return wl(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;return we(1,0),0n}}function Tb(g,w,T,k,I,C,B,K,re){var oe=be();try{sl(g,w,T,k,I,C,B,K,re)}catch(ge){if(ye(oe),ge!==ge+0)throw ge;we(1,0)}}function Eb(g){var w=be();try{return _l(g)}catch(T){if(ye(w),T!==T+0)throw T;we(1,0)}}function Ib(g,w){var T=be();try{return Nl(g,w)}catch(k){if(ye(T),k!==k+0)throw k;return we(1,0),0n}}function Mb(g){var w=be();try{return $l(g)}catch(T){if(ye(w),T!==T+0)throw T;return we(1,0),0n}}function zb(g,w,T,k){var I=be();try{return El(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function Ab(g,w,T,k,I){var C=be();try{return Il(g,w,T,k,I)}catch(B){if(ye(C),B!==B+0)throw B;we(1,0)}}function Cb(g,w,T,k,I,C){var B=be();try{return Ml(g,w,T,k,I,C)}catch(K){if(ye(B),K!==K+0)throw K;we(1,0)}}function Ob(g,w,T,k,I,C){var B=be();try{return zl(g,w,T,k,I,C)}catch(K){if(ye(B),K!==K+0)throw K;we(1,0)}}function Rb(g,w,T,k,I,C,B,K){var re=be();try{return ml(g,w,T,k,I,C,B,K)}catch(oe){if(ye(re),oe!==oe+0)throw oe;we(1,0)}}function Nb(g,w,T,k,I){var C=be();try{return Al(g,w,T,k,I)}catch(B){if(ye(C),B!==B+0)throw B;return we(1,0),0n}}function Bb(g,w,T,k){var I=be();try{return Cl(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function Db(g,w,T,k){var I=be();try{return Ol(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function Pb(g,w,T,k,I,C,B,K,re,oe,ge,xe){var Ie=be();try{return Rl(g,w,T,k,I,C,B,K,re,oe,ge,xe)}catch(Re){if(ye(Ie),Re!==Re+0)throw Re;we(1,0)}}function Ub(g,w,T,k,I,C,B,K,re,oe,ge){var xe=be();try{kl(g,w,T,k,I,C,B,K,re,oe,ge)}catch(Ie){if(ye(xe),Ie!==Ie+0)throw Ie;we(1,0)}}function Lb(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re,Kt,ys){var Gb=be();try{Tl(g,w,T,k,I,C,B,K,re,oe,ge,xe,Ie,Re,Kt,ys)}catch(bs){if(ye(Gb),bs!==bs+0)throw bs;we(1,0)}}function qb(g,w,T){var k=be();try{return vl(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;we(1,0)}}function Fb(g,w,T){var k=be();try{return xl(g,w,T)}catch(I){if(ye(k),I!==I+0)throw I;we(1,0)}}function Wb(g,w,T,k){var I=be();try{Sl(g,w,T,k)}catch(C){if(ye(I),C!==C+0)throw C;we(1,0)}}function ii(){if(0<ae)_e=ii;else if(i)m?.(t),W();else{for(var g=Z;0<g.length;)g.shift()(t);0<ae?_e=ii:(t.calledRun=!0,M||(W(),m?.(t)))}}return i||(Rt=await te(),ii()),t.PTR_SIZE=4,q?t:new Promise((g,w)=>{m=g,y=w})}var Up,Fl,c2=J(()=>{Up=ql,Fl=globalThis.self?.name?.startsWith("em-pthread"),Fl&&ql()}),Ss,Ia,Wl,Je,Lp,ai,Gl,Vl,ks,jl,Ts,qp,Es,Fp,mo=J(()=>{po(),Ss=typeof location>"u"?void 0:location.origin,Ia=import.meta.url>"file:"&&import.meta.url<"file;",Wl=()=>{{if(Ia){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Ss).href}return import.meta.url}},Je=Wl(),Lp=()=>{if(Je&&!Je.startsWith("blob:"))return Je.substring(0,Je.lastIndexOf("/")+1)},ai=(e,t)=>{try{let n=t??Je;return(n?new URL(e,n):new URL(e)).origin===Ss}catch{return!1}},Gl=(e,t)=>{let n=t??Je;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Vl=(e,t)=>`${t??"./"}${e}`,ks=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},jl=async e=>(await import(e)).default,Ts=(l2(),Br(Bp)).default,qp=async()=>{if(!Je)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(ai(Je))return[void 0,Ts()];let e=await ks(Je);return[e,Ts(e)]},Es=(c2(),Br(Pp)).default,Fp=async(e,t,n,r)=>{let i=Es&&!(e||t);if(i)if(Je)i=ai(Je)||r&&!n;else if(r&&!n)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Es];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??Gl(a,t),o=n&&s&&!ai(s,t),l=o?await ks(s):s??Vl(a,t);return[o?l:void 0,await jl(l)]}}}),Is,oi,lr,Ms,Hl,Kl,Xl,go,Ce,An=J(()=>{mo(),oi=!1,lr=!1,Ms=!1,Hl=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Kl=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Xl=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},go=async e=>{if(oi)return Promise.resolve();if(lr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ms)throw new Error("previous call to 'initializeWebAssembly()' failed.");lr=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Xl())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Kl())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let r=Hl();n>1&&!r&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i?.mjs,o=s?.href??s,l=i?.wasm,u=l?.href??l,c=e.wasmBinary,[d,f]=await Fp(o,a,n>1,!!c||!!u),p=!1,h=[];if(t>0&&h.push(new Promise(m=>{setTimeout(()=>{p=!0,m()},t)})),h.push(new Promise((m,y)=>{let b={numThreads:n};if(c)b.wasmBinary=c,b.locateFile=$=>$;else if(u||a)b.locateFile=$=>u??a+$;else if(o&&o.indexOf("blob:")!==0)b.locateFile=$=>new URL($,o).href;else if(d){let $=Lp();$&&(b.locateFile=_=>$+_)}f(b).then($=>{lr=!1,oi=!0,Is=$,m(),d&&URL.revokeObjectURL(d)},$=>{lr=!1,Ms=!0,y($)})})),await Promise.race(h),p)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Ce=()=>{if(oi&&Is)return Is;throw new Error("WebAssembly is not initialized yet.")}}),bt,Bi,Te,yo=J(()=>{An(),bt=(e,t)=>{let n=Ce(),r=n.lengthBytesUTF8(e)+1,i=n._malloc(r);return n.stringToUTF8(e,i,r),t.push(i),i},Bi=(e,t,n,r)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Bi(a,s+".",n,r);else if(typeof a=="string"||typeof a=="number")r(s,a.toString());else if(typeof a=="boolean")r(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},Te=e=>{let t=Ce(),n=t.stackSave();try{let r=t.PTR_SIZE,i=t.stackAlloc(2*r);t._OrtGetLastError(i,i+r);let a=Number(t.getValue(i,r===4?"i32":"i64")),s=t.getValue(i+r,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(n)}}}),Wp,d2=J(()=>{An(),yo(),Wp=e=>{let t=Ce(),n=0,r=[],i=e||{};try{if(e?.logSeverityLevel===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(i.terminate=!1);let a=0;return e?.tag!==void 0&&(a=bt(e.tag,r)),n=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,a),n===0&&Te("Can't create run options."),e?.extra!==void 0&&Bi(e.extra,"",new WeakSet,(s,o)=>{let l=bt(s,r),u=bt(o,r);t._OrtAddRunConfigEntry(n,l,u)!==0&&Te(`Can't set a run config entry: ${s} - ${o}.`)}),[n,r]}catch(a){throw n!==0&&t._OrtReleaseRunOptions(n),r.forEach(s=>t._free(s)),a}}}),Yl,Zl,Ql,cn,Jl,Gp,f2=J(()=>{An(),yo(),Yl=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Zl=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Ql=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},cn=(e,t,n,r)=>{let i=bt(t,r),a=bt(n,r);Ce()._OrtAddSessionConfigEntry(e,i,a)!==0&&Te(`Can't set a session config entry: ${t} - ${n}.`)},Jl=async(e,t,n)=>{let r=t.executionProviders;for(let i of r){let a=typeof i=="string"?i:i.name,s=[];switch(a){case"webnn":if(a="WEBNN",cn(e,"session.disable_quant_qdq","1",n),cn(e,"session.disable_qdq_constant_folding","1",n),typeof i!="string"){let d=i?.deviceType;d&&cn(e,"deviceType",d,n)}break;case"webgpu":if(a="JS",typeof i!="string"){let d=i;if(d?.preferredLayout){if(d.preferredLayout!=="NCHW"&&d.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${d.preferredLayout}`);cn(e,"preferredLayout",d.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=bt(a,n),l=s.length,u=0,c=0;if(l>0){u=Ce()._malloc(l*Ce().PTR_SIZE),n.push(u),c=Ce()._malloc(l*Ce().PTR_SIZE),n.push(c);for(let d=0;d<l;d++)Ce().setValue(u+d*Ce().PTR_SIZE,s[d][0],"*"),Ce().setValue(c+d*Ce().PTR_SIZE,s[d][1],"*")}await Ce()._OrtAppendExecutionProvider(e,o,u,c,l)!==0&&Te(`Can't append execution provider: ${a}.`)}},Gp=async e=>{let t=Ce(),n=0,r=[],i=e||{};Ql(i);try{let a=Yl(i.graphOptimizationLevel??"all"),s=Zl(i.executionMode??"sequential"),o=typeof i.logId=="string"?bt(i.logId,r):0,l=i.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log severity level is not valid: ${l}`);let u=i.logVerbosityLevel??0;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log verbosity level is not valid: ${u}`);let c=typeof i.optimizedModelFilePath=="string"?bt(i.optimizedModelFilePath,r):0;if(n=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,l,u,c),n===0&&Te("Can't create session options."),i.executionProviders&&await Jl(n,i,r),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);cn(n,"enableGraphCapture",i.enableGraphCapture.toString(),r)}if(i.freeDimensionOverrides)for(let[d,f]of Object.entries(i.freeDimensionOverrides)){if(typeof d!="string")throw new Error(`free dimension override name must be a string: ${d}`);if(typeof f!="number"||!Number.isInteger(f)||f<0)throw new Error(`free dimension override value must be a non-negative integer: ${f}`);let p=bt(d,r);t._OrtAddFreeDimensionOverride(n,p,f)!==0&&Te(`Can't set a free dimension override: ${d} - ${f}.`)}return i.extra!==void 0&&Bi(i.extra,"",new WeakSet,(d,f)=>{cn(n,d,f,r)}),[n,r]}catch(a){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&Te("Can't release session options."),r.forEach(s=>t._free(s)),a}}}),wn,Ut,_n,ji,Di,bo,wo,Ma,fe=J(()=>{wn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Ut=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},_n=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return n>0?Math.ceil(r*n):void 0},ji=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Di=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},bo=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",wo=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ma=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),_o,Vp=J(()=>{po(),_o=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),r=n?parseInt(n,10):0;if(r<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(r)}catch(o){if(o instanceof RangeError){let l=Math.ceil(r/65536);a=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let s=0;for(;;){let{done:o,value:l}=await i.read();if(o)break;let u=l.byteLength;new Uint8Array(a,s,u).set(l),s+=u}return new Uint8Array(a,0,r)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),ec,tc,nc,rc,$o,ic,$e,Wt=J(()=>{fe(),ec=["V","I","W","E","F"],tc=(e,t)=>{console.log(`[${ec[e]},${new Date().toISOString()}]${t}`)},$o=(e,t)=>{nc=e,rc=t},ic=(e,t)=>{let n=Di(e),r=Di(nc);n>=r&&tc(n,typeof t=="function"?t():t)},$e=(...e)=>{rc&&ic(...e)}}),sc,Xn,F,Pi,jp,Hp,Kp,pe=J(()=>{sc=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Xn=class{static calcShape(e,t,n=!1){let r=e.length,i=t.length;if(r===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(n){if(r<2||i<2)return;let o=sc.calcMatMulShape([e[r-2],e[r-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=n?3:1;o<=a;o++){let l=r-o<0?1:e[r-o],u=i-o<0?1:t[i-o];if(l!==u&&l>1&&u>1)return;let c=Math.max(l,u);if(l&&u)s[a-o]=Math.max(l,u);else{if(c>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let n=e.length,r=t.length;if(n>r)return!1;for(let i=1;i<=n;i++)if(e[n-i]!==1&&e[n-i]!==t[r-i])return!1;return!0}},F=class Ci{static size(t){return Ci.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let r=t.length;if(r===0)return[];let i=new Array(r),a=r-1;for(;a>=0;){if(t[a]%n===0){i[a]=t[a]/n;break}if(n%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,n/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Ci.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Ci.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,r){let i=1;for(let a=n;a<r;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let r=new Array(n);r[n-1]=1,r[n-2]=t[n-1];for(let i=n-3;i>=0;--i)r[i]=r[i+1]*t[i+1];return r}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(r=>this.normalizeAxis(r,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(r=>t[r]):t.slice().reverse()}static padShape(t,n){let r=t.length;return t.map((i,a)=>i+n[a]+n[a+r])}static areEqual(t,n){return t.length!==n.length?!1:t.every((r,i)=>r===n[i])}},Pi=class Sr{static adjustPoolAttributes(t,n,r,i,a,s){if(!t&&r.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<n.length-2;o++)o>=r.length?r.push(n[o+2]):r[o]=n[o+2];for(let o=0;o<r.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<r.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<r.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<r.length;o++){if(r[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=r[o]||s[o+r.length]>=r[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,r,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)Sr.adjustPadAndReturnShape(t[l+(s?1:2)],n[l],r[l],i[l],a,l,l+t.length-2,o)}}static computePoolOutputShape(t,n,r,i,a,s,o){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let l=[n[0],n[1]];return Sr.computeShapeHelper(t,n,l,r,i,a,s,o),l}static computeConvOutputShape(t,n,r,i,a,s,o){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],n[0]];return Sr.computeShapeHelper(!1,t,l,r,i,a,s,o),l}static computeShapeHelper(t,n,r,i,a,s,o,l){if(t)for(let u=0;u<n.length-2;u++)r.push(1);else for(let u=0;u<n.length-2;u++)r.push(Sr.adjustPadAndReturnShape(n[u+2],i[u],a[u],s[u],o,u,u+n.length-2,l))}static adjustPadAndReturnShape(t,n,r,i,a,s,o,l){let u=r*(i-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return a[s]=0,a[o]=0,Math.floor((t-u)/n+1);case"SAME_LOWER":case"SAME_UPPER":if(r!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let c=((t+n-1)/n-1)*n+i-t;return a[s]=Math.floor(l==="SAME_LOWER"?(c+1)/2:c/2),a[o]=c-a[s],Math.floor((t+c-i)/n+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+a[s]+a[o]-u)/n+1)}},jp=class{static getShapeOfGemmResult(e,t,n,r,i){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let l=-1;if(r?(o=n[0],l=1):(o=n[1],l=0),n[l]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!Xn.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},Hp=-34028234663852886e22,Kp=34028234663852886e22}),vo,Xp=J(()=>{fe(),vo=(e,t)=>new(ji(t))(e)}),zs,za,As,ac,Cs,oc,Os,Rs,Ns,uc,Yp,h2=J(()=>{fe(),Wt(),zs=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),za=(e,t)=>{if(t==="int32")return e;let n=zs.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let r=n/8;if(e.byteLength%r!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let i=e.byteLength/r,a=new(ji(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let l=a[o];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(l)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},As=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,r=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let i=BigInt64Array.from(r,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(r,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(r.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(r,Number);return new Uint8Array(i.buffer)}case"uint8":{if(r.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(r,Number)}case"uint32":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(r,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},ac=1,Cs=()=>ac++,oc=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Os=(e,t)=>{let n=zs.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((r,i)=>r*i)*n/8):0},Rs=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:r,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=r,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Os(this.dataType,this.tensorShape)}destroy(){$e("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=As(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((r,i)=>r===n[i])}setIsDataConverted(e){this.isDataConverted=e}},Ns=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,r){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!a?.input.dataTypes.includes(t)){if(s=oc.get(t),!s||a?.input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);$e("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,n))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==Os(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,o,!0,!0,s),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=za(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else $e("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?As(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},uc=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Cs();return this.tensorTrackersById.set(e,new Ns(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,r,i){$e("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${r}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,n,r,i)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){$e("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,r){let i=this.getMLContext(e),a=Cs(),s=new Rs({sessionId:e,context:i,tensor:t,dataType:n,shape:r});return this.tensorTrackersById.set(a,new Ns(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,n,r,i,a,s){let o=this.getMLContext(e);for(let[u,c]of this.freeTensors.entries())if(c.canReuseTensor(o,t,n)){$e("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${n}`);let d=this.freeTensors.splice(u,1)[0];return d.sessionId=e,d}$e("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${n}}`);let l=await o.createTensor({dataType:s??t,shape:n,dimensions:n,usage:r,writable:i,readable:a});return new Rs({sessionId:e,context:o,tensor:l,dataType:t,shape:n,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Yp=(...e)=>new uc(...e)}),cr,lc,Zp,p2=J(()=>{fe(),An(),Xp(),h2(),Wt(),cr=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),lc=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length===r.length&&n.every((i,a)=>i===r[a]&&e[i]===t[i])},Zp=class{constructor(e){this.tensorManager=Yp(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,$o(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){$e("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){$e("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)$e("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(r=>r.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:r}),r}}else if(e===void 0){let n=this.mlContextCache.findIndex(r=>r.options===void 0&&r.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let r=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:r}),r}}let t=this.mlContextCache.findIndex(n=>lc(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let r=this.mlContextCache.findIndex(i=>i.mlContext===t);r!==-1&&this.mlContextCache.splice(r,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){$e("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,r,i){let a=cr.get(n);if(!a)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,r,i)}async createTemporaryTensor(e,t,n){$e("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let r=cr.get(t);if(!r)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,r,n,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!Ce().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");$e("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return vo(n,t)}}registerMLTensor(e,t,n,r){let i=cr.get(n);if(!i)throw new Error(`Unsupported ONNX data type: ${n}`);let a=this.tensorManager.registerTensor(e,t,i,r);return $e("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerMLConstant(e,t,n,r,i,a,s=!1){if(!a)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=a.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+n>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let u=l.slice(t,t+n).buffer,c;switch(i.dataType){case"float32":c=new Float32Array(u);break;case"float16":c=typeof Float16Array<"u"?new Float16Array(u):new Uint16Array(u);break;case"int32":c=new Int32Array(u);break;case"uint32":c=new Uint32Array(u);break;case"int64":if(s){let d=za(new Uint8Array(u),"int64");c=new Int32Array(d.buffer),i.dataType="int32"}else c=new BigInt64Array(u);break;case"uint64":c=new BigUint64Array(u);break;case"int8":c=new Int8Array(u);break;case"int4":case"uint4":case"uint8":c=new Uint8Array(u);break;default:throw new Error(`Unsupported data type: ${i.dataType} in creating WebNN Constant from external data.`)}return $e("verbose",()=>`[WebNN] registerMLConstant {dataType: ${i.dataType}, shape: ${i.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),r.constant(i,c)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let r=cr.get(wn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof r>"u"?!1:n?!!i?.input.dataTypes.includes(r):!!i?.output.dataTypes.includes(r)}flush(){}}}),xo=J(()=>{}),Bs,ui,li,cc,dc,Ds,Aa,fc,Qp,m2=J(()=>{Wt(),xo(),Bs=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),ui=[],li=e=>Math.ceil(Number(e)/16)*16,cc=e=>{for(let t=0;t<ui.length;t++){let n=ui[t];if(e<=n)return n}return Math.ceil(e/16)*16},dc=1,Ds=()=>dc++,Aa=async(e,t,n,r)=>{let i=li(n),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(r){let l=r();return l.set(new Uint8Array(o,0,n)),l}else return new Uint8Array(o.slice(0,n))}finally{a.destroy()}},fc=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Bs)ui.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,r=t.byteOffset,i=t.byteLength,a=li(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:a,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=o.getMappedRange();new Uint8Array(l).set(new Uint8Array(n,r,i)),o.unmap();let u=this.backend.device.createCommandEncoder();u.copyBufferToBuffer(o,0,s.gpuData.buffer,0,a),this.backend.device.queue.submit([u.finish()]),o.destroy(),$e("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let r=this.storageCache.get(t);if(!r)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==r.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=li(n.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(n.gpuData.buffer,0,r.gpuData.buffer,0,i)}registerExternalBuffer(e,t,n){let r;if(n){if(r=n[0],e===n[1])return $e("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=Ds();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:e},originalSize:t}),$e("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${r}, registered.`),r}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),$e("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=cc(e),r,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(n);o?o.length>0?r=o.pop():r=this.backend.device.createBuffer({size:n,usage:t}):r=this.backend.device.createBuffer({size:n,usage:t})}else r=this.backend.device.createBuffer({size:n,usage:t});let s={id:Ds(),type:0,buffer:r};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),$e("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return $e("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await Aa(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Bs.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&($e("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Qp=(...e)=>new fc(...e)}),hc,ke,Pe=J(()=>{hc=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ke=e=>new hc(e)}),Yn,ci,We,He,ce,Be,Ca,Wn,rn,le,dr,X,ue,Jp,So,pc,em,me=J(()=>{fe(),pe(),Yn=64,ci=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},We=(e,t=1)=>{let n=ci(e,t);return typeof n=="string"?n:n[0]},He=(e,t=1)=>{let n=ci(e,t);return typeof n=="string"?n:n[1]},ce=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:F.computeStrides(n)})}),t},Be=e=>e%4===0?4:e%2===0?2:1,Ca=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,Wn=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,rn=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,le=(e,t,n,r)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?r==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:r==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,dr=(e,t,n,r,i)=>{let a=typeof n=="number",s=a?n:n.length,o=[...new Array(s).keys()],l=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,u=ci(t,i),c=typeof u=="string"?u:u[1],d=typeof u=="string"?u:u[0],f={indices:l,value:c,storage:d,tensor:t},p=q=>typeof q=="string"?q:`${q}u`,h={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},m=a?"uniforms.":"",y=`${m}${e}_shape`,b=`${m}${e}_strides`,$="";for(let q=0;q<s-1;q++)$+=`
    let dim${q} = current / ${le(b,q,s)};
    let rest${q} = current % ${le(b,q,s)};
    indices[${q}] = dim${q};
    current = rest${q};
    `;$+=`indices[${s-1}] = current;`;let _=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${f.indices} {
    var indices: ${f.indices};
    var current = offset;
    ${$}
    return indices;
  }`,v=q=>(h.offsetToIndices=!0,s<2?q:`o2i_${e}(${q})`),S=[];if(s>=2)for(let q=s-1;q>=0;q--)S.push(`${le(b,q,s)} * (indices[${q}])`);let M=s<2?"":`
  fn i2o_${e}(indices: ${f.indices}) -> u32 {
    return ${S.join("+")};
  }`,E=q=>(h.indicesToOffset=!0,s<2?q:`i2o_${e}(${q})`),x=(...q)=>s===0?"0u":`${f.indices}(${q.map(p).join(",")})`,z=(q,ee)=>s<2?`${q}`:`${le(q,ee,s)}`,A=(q,ee,W)=>s<2?`${q}=${W};`:`${le(q,ee,s)}=${W};`,N={},R=(q,ee)=>{h.broadcastedIndicesToOffset=!0;let W=`${ee.name}broadcastedIndicesTo${e}Offset`;if(W in N)return`${W}(${q})`;let j=[];for(let Y=s-1;Y>=0;Y--){let te=ee.indicesGet("outputIndices",Y+ee.rank-s);j.push(`${z(b,Y)} * (${te} % ${z(y,Y)})`)}return N[W]=`fn ${W}(outputIndices: ${ee.type.indices}) -> u32 {
             return ${j.length>0?j.join("+"):"0u"};
           }`,`${W}(${q})`},P=(q,ee)=>(()=>{if(f.storage===f.value)return`${e}[${q}]=${ee};`;if(f.storage==="vec2<u32>"&&f.value==="i32")return`${e}[${q}]=vec2<u32>(u32(${ee}), select(0u, 0xFFFFFFFFu, ${ee} < 0));`;if(f.storage==="vec2<u32>"&&f.value==="u32")return`${e}[${q}]=vec2<u32>(u32(${ee}), 0u);`;if(f.storage==="u32"&&f.value==="vec4<bool>")return`${e}[${q}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${ee}));`;throw new Error(`not supported combination of storage type ${f.storage} and value type ${f.value} yet`)})(),O=q=>(()=>{if(f.storage===f.value)return`${e}[${q}]`;if(f.storage==="vec2<u32>"&&f.value==="i32")return`i32(${e}[${q}].x)`;if(f.storage==="vec2<u32>"&&f.value==="u32")return`u32(${e}[${q}].x)`;if(f.storage==="u32"&&f.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${q}] & 0xFFu), bool(${e}[${q}] & 0xFF00u), bool(${e}[${q}] & 0xFF0000u), bool(${e}[${q}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${f.storage} and value type ${f.value} yet`)})(),D=s<2?"":`
  fn get_${e}ByIndices(indices: ${f.indices}) -> ${c} {
    return ${O(`i2o_${e}(indices)`)};
  }`,V=s<2?"":(()=>{let q=o.map(W=>`d${W}: u32`).join(", "),ee=o.map(W=>`d${W}`).join(", ");return`
  fn get_${e}(${q}) -> ${c} {
    return get_${e}ByIndices(${x(ee)});
  }`})(),Q=(...q)=>{if(q.length!==s)throw new Error(`indices length must be ${s}`);let ee=q.map(p).join(",");return s===0?O("0u"):s===1?O(ee[0]):(h.get=!0,h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}(${ee})`)},L=q=>s<2?O(q):(h.getByIndices=!0,h.indicesToOffset=!0,`get_${e}ByIndices(${q})`),G=s<2?"":`
  fn set_${e}ByIndices(indices: ${f.indices}, value: ${c}) {
    ${P(`i2o_${e}(indices)`,"value")}
  }`,U=s<2?"":(()=>{let q=o.map(W=>`d${W}: u32`).join(", "),ee=o.map(W=>`d${W}`).join(", ");return`
  fn set_${e}(${q}, value: ${c}) {
    set_${e}ByIndices(${x(ee)}, value);
  }`})();return{impl:()=>{let q=[],ee=!1;return h.offsetToIndices&&(q.push(_),ee=!0),h.indicesToOffset&&(q.push(M),ee=!0),h.broadcastedIndicesToOffset&&(Object.values(N).forEach(W=>q.push(W)),ee=!0),h.set&&(q.push(U),ee=!0),h.setByIndices&&(q.push(G),ee=!0),h.get&&(q.push(V),ee=!0),h.getByIndices&&(q.push(D),ee=!0),!a&&ee&&q.unshift(`const ${y} = ${f.indices}(${n.join(",")});`,`const ${b} = ${f.indices}(${F.computeStrides(n).join(",")});`),q.join(`
`)},type:f,offsetToIndices:v,indicesToOffset:E,broadcastedIndicesToOffset:R,indices:x,indicesGet:z,indicesSet:A,set:(...q)=>{if(q.length!==s+1)throw new Error(`indices length must be ${s}`);let ee=q[s];if(typeof ee!="string")throw new Error("value must be string");let W=q.slice(0,s).map(p).join(",");return s===0?P("0u",ee):s===1?P(W[0],ee):(h.set=!0,h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}(${W}, ${ee})`)},setByOffset:P,setByIndices:(q,ee)=>s<2?P(q,ee):(h.setByIndices=!0,h.indicesToOffset=!0,`set_${e}ByIndices(${q}, ${ee});`),get:Q,getByOffset:O,getByIndices:L,usage:r,name:e,strides:b,shape:y,rank:s}},X=(e,t,n,r=1)=>dr(e,t,n,"input",r),ue=(e,t,n,r=1)=>dr(e,t,n,"output",r),Jp=(e,t,n)=>dr(e,t,n,"atomicOutput",1),So=(e,t,n,r=1)=>dr(e,t,n,"internal",r),pc=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Yn){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],r=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*r>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*r}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${r})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",r=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${r}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:r}of this.uniforms)if(r&&r>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(r/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(r/4)}>`);else{let i=r==null||r===1?n:`vec${r}<${n}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},em=(e,t)=>new pc(e,t)}),mc,Ps,gc,yc,bc,wc,rt,tm,nm,sn=J(()=>{fe(),pe(),Pe(),me(),mc=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Ps=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),gc=(e,t)=>F.sortBasedOnPerm(e,Ps(e.length,t)),yc=(e,t,n,r)=>{let i=`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},bc=(e,t)=>{let n=[],r=[];for(let i=0;i<e.length;++i)e[i]!==1&&n.push(e[i]),e[t[i]]!==1&&r.push(t[i]);return{newShape:n,newPerm:r}},wc=(e,t)=>{let n=0;for(let r=0;r<e.length;++r)if(t[e[r]]!==1){if(e[r]<n)return!1;n=e[r]}return!0},rt=(e,t)=>{let n=e.dataType,r=e.dims.length,i=Ps(r,t),a=gc(e.dims,i),s=e.dims,o=a,l=r<2||wc(i,e.dims),u;if(l)return u=h=>{let m=X("input",n,s,4),y=ue("output",n,o,4);return`
  ${h.registerUniform("output_size","u32").declareVariables(m,y)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let h=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(h/4)}]}},getShaderSource:u};let{newShape:c,newPerm:d}=bc(e.dims,i),f=F.areEqual(d,[2,3,1]),p=F.areEqual(d,[3,1,2]);if(c.length===2||f||p){s=f?[c[0],c[1]*c[2]]:p?[c[0]*c[1],c[2]]:c,o=[s[1],s[0]];let h=16;return u=m=>{let y=X("a",n,s.length),b=ue("output",n,o.length);return`
  ${m.registerUniform("output_size","u32").declareVariables(y,b)}
  var<workgroup> tile : array<array<${b.type.value}, ${h+1}>, ${h}>;
  ${m.mainStart([h,h,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${h} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${h}u + local_id.x;
    let input_row = workgroup_id_x * ${h}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${y.getByIndices(`${y.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${h}u + local_id.x;
    let output_row = workgroup_id_y * ${h}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${b.setByIndices(`${b.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let m=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/h),y:Math.ceil(o[0]/h)},programUniforms:[{type:12,data:m},...ce(s,o)]}},getShaderSource:u}}return u=h=>{let m=X("a",n,s.length),y=ue("output",n,o.length);return`
  ${h.registerUniform("output_size","u32").declareVariables(m,y)}

  ${yc(i,r,m,y)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${y.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${y.setByOffset("global_idx",m.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let h=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...ce(s,o)]}},getShaderSource:u}},tm=(e,t)=>{mc(e.inputs,t.perm),e.compute(rt(e.inputs[0],t.perm))},nm=e=>ke({perm:e.perm})}),_c,$c,vc,xc,Sc,kc,Tc,Ec,Ic,Mc,ft,rm,im,sm,am,om,um,lm,cm,dm,fm,g2=J(()=>{fe(),pe(),me(),ko(),sn(),_c={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},$c={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},vc={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},xc={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Sc=(e,t)=>{let n=[];for(let r=t-e;r<t;++r)n.push(r);return n},kc=(e,t)=>{let n=[],r=e.length;for(let a=0;a<r;a++)t.indexOf(a)===-1&&n.push(e[a]);let i=t.map(a=>e[a]);return[n,i]},Tc=(e,t)=>{let n=e.length+t.length,r=[],i=0;for(let a=0;a<n;a++)t.indexOf(a)===-1?r.push(e[i++]):r.push(1);return r},Ec=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},Ic=(e,t)=>{let n=[];if(!Ec(e,t)){for(let r=0;r<t;++r)e.indexOf(r)===-1&&n.push(r);e.forEach(r=>n.push(r))}return n},Mc=(e,t,n,r,i,a,s)=>{let o=n[0].dims,l=F.size(a),u=F.size(s),c=X("_A",n[0].dataType,o),d=ue("output",i,a),f=64;l===1&&(f=256);let p=`
          var<workgroup> aBestValues : array<f32, ${f}>;
       `,h=m=>`
        ${m.registerUniform("reduceSize","u32").declareVariables(c,d)}
        ${p}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${m.mainStart(f)}

          let outputIndex = global_idx / ${f};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${vc[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${f}) {
           let candidate = f32(${c.getByOffset("offset + k")});
           bestValue = ${_c[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${f}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${$c[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${d.setByOffset("outputIndex",`${r==="mean"?`${d.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${d.type.storage}(${xc[r]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${f}`,inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:l},programUniforms:[{type:12,data:u}]})}},ft=(e,t,n,r)=>{let i=e.inputs.length===1?n:Oa(e.inputs,n),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((p,h)=>h));let s=F.normalizeAxes(a,e.inputs[0].dims.length),o=s,l=e.inputs[0],u=Ic(o,e.inputs[0].dims.length);u.length>0&&(l=e.compute(rt(e.inputs[0],u),{inputs:[0],outputs:[-1]})[0],o=Sc(o.length,l.dims.length));let[c,d]=kc(l.dims,o),f=c;i.keepDims&&(f=Tc(c,s)),e.compute(Mc(t,i.cacheKey,[l],r,e.inputs[0].dataType,f,d),{inputs:[l]})},rm=(e,t)=>{ft(e,"ReduceMeanShared",t,"mean")},im=(e,t)=>{ft(e,"ReduceL1Shared",t,"l1")},sm=(e,t)=>{ft(e,"ReduceL2Shared",t,"l2")},am=(e,t)=>{ft(e,"ReduceLogSumExpShared",t,"logSumExp")},om=(e,t)=>{ft(e,"ReduceMaxShared",t,"max")},um=(e,t)=>{ft(e,"ReduceMinShared",t,"min")},lm=(e,t)=>{ft(e,"ReduceProdShared",t,"prod")},cm=(e,t)=>{ft(e,"ReduceSumShared",t,"sum")},dm=(e,t)=>{ft(e,"ReduceSumSquareShared",t,"sumSquare")},fm=(e,t)=>{ft(e,"ReduceLogSumShared",t,"logSum")}}),ht,zc,Ui,Oa,pt,Ac,Cc,Oc,Rc,Nc,Bc,Dc,Pc,Uc,Lc,mt,hm,pm,mm,gm,ym,bm,wm,_m,$m,vm,ko=J(()=>{fe(),pe(),Pe(),me(),g2(),ht=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},zc=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Ui=(e,t,n,r,i,a,s=!1,o=!1)=>{let l=[],u=n[0].dims,c=u.length,d=F.normalizeAxes(i,c),f=!o&&d.length===0;u.forEach((m,y)=>{f||d.indexOf(y)>=0?s&&l.push(1):l.push(m)});let p=l.length,h=F.size(l);return{name:e,shaderCache:t,getShaderSource:m=>{let y=[],b=X("_A",n[0].dataType,c),$=ue("output",a,p),_=r(b,$,d),v=_[2];for(let S=0,M=0;S<c;S++)f||d.indexOf(S)>=0?(s&&M++,v=`for(var j${S}: u32 = 0; j${S} < ${u[S]}; j${S}++) {
                  ${_[2].includes("last_index")?`let last_index = j${S};`:""}
                  ${b.indicesSet("input_indices",S,`j${S}`)}
                  ${v}
                }`):(y.push(`${b.indicesSet("input_indices",S,$.indicesGet("output_indices",M))};`),M++);return`

        ${m.registerUniform("output_size","u32").declareVariables(b,$)}

        ${m.mainStart()}
          ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${$.offsetToIndices("global_idx")};

          ${y.join(`
`)}
          ${_[0]}       // init ops for reduce max/min
          ${_[1]}
          ${v}
          ${_[3]}
          ${_.length===4?$.setByOffset("global_idx","value"):_.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:a}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...ce(u,l)]})}},Oa=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(r=>n.push(Number(r))),ke({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},pt=(e,t,n,r)=>{let i=e.inputs,a=i.length===1?n:Oa(i,n);e.compute(Ui(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?zc:r,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},Ac=(e,t)=>{ht(e.inputs),pt(e,"ReduceLogSum",t,(n,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},Cc=(e,t)=>{ht(e.inputs),pt(e,"ReduceL1",t,(n,r)=>[`var value = ${r.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},Oc=(e,t)=>{ht(e.inputs),pt(e,"ReduceL2",t,(n,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Rc=(e,t)=>{ht(e.inputs),pt(e,"ReduceLogSumExp",t,(n,r)=>[`var value = ${r.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Nc=(e,t)=>{ht(e.inputs),pt(e,"ReduceMax",t,(n,r,i)=>{let a=[];for(let s=0;s<n.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(n.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},Bc=(e,t)=>{ht(e.inputs),pt(e,"ReduceMean",t,(n,r,i)=>{let a=1;for(let s=0;s<n.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${r.type.value}(sum / ${a});`]})},Dc=(e,t)=>{ht(e.inputs),pt(e,"ReduceMin",t,(n,r,i)=>{let a=[];for(let s=0;s<n.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Pc=(e,t)=>{ht(e.inputs),pt(e,"ReduceProd",t,(n,r)=>[`var value = ${r.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},Uc=(e,t)=>{ht(e.inputs),pt(e,"ReduceSum",t,(n,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},Lc=(e,t)=>{ht(e.inputs),pt(e,"ReduceSumSquare",t,(n,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},mt=(e,t,n)=>{if(t.length===0)return n;let r=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?r*=e[a]:i*=e[a];return i<32&&r>1024},hm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bc(e,t):rm(e,t)},pm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Cc(e,t):im(e,t)},mm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Oc(e,t):sm(e,t)},gm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Rc(e,t):am(e,t)},ym=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nc(e,t):om(e,t)},bm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Dc(e,t):um(e,t)},wm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Pc(e,t):lm(e,t)},_m=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uc(e,t):cm(e,t)},$m=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Lc(e,t):dm(e,t)},vm=(e,t)=>{mt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ac(e,t):fm(e,t)}}),Us,xm,Sm,Ra,y2=J(()=>{fe(),Pe(),ko(),Us=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},xm=(e,t)=>{Us(e.inputs);let n=(r,i,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Ui("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Sm=(e,t)=>{Us(e.inputs);let n=(r,i,a)=>{let s=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Ui("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Ra=e=>ke(e)}),qc,di,Fc,Wc,Gc,Ur,Vc,km,To=J(()=>{fe(),pe(),xo(),me(),qc=(e,t)=>{let n=e[0],r=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=n.dims[0],u=n.dims[1],c=n.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(r.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(r.dims[0]!==c)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==r.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let d=i.dims[0]/3,f=d,p=f;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let _ of t.qkvHiddenSizes)if(_%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");d=t.qkvHiddenSizes[0],f=t.qkvHiddenSizes[1],p=t.qkvHiddenSizes[2]}let h=u;if(d!==f)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==d+f+p)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let m=0;if(s){if(f!==p)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==f/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(m=s.dims[3])}let y=h+m,b=-1,$=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==l||o.dims[1]!==t.numHeads||o.dims[2]!==u||o.dims[3]!==y)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:u,pastSequenceLength:m,kvSequenceLength:h,totalSequenceLength:y,maxSequenceLength:b,inputHiddenSize:c,hiddenSize:d,vHiddenSize:p,headSize:Math.floor(d/t.numHeads),vHeadSize:Math.floor(p/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},di=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Fc=(e,t,n,r,i,a,s,o)=>{let l=Be(s?1:a),u=64,c=a/l;c<u&&(u=32);let d=Math.ceil(a/l/u),f=[{type:12,data:t},{type:12,data:n},{type:12,data:r},{type:12,data:i},{type:12,data:c},{type:12,data:d}],p=We(e.dataType,l),h=He(1,l),m=["type"];s&&m.push("type"),o&&m.push("type");let y=b=>{let $=ue("x",e.dataType,e.dims,l),_=[$],v=s?X("seq_lens",s.dataType,s.dims):void 0;v&&_.push(v);let S=o?X("total_sequence_length_input",o.dataType,o.dims):void 0;S&&_.push(S);let M=He(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${u}>;
  var<workgroup> thread_sum: array<f32, ${u}>;
  ${b.registerUniforms(E).declareVariables(..._)}
  ${b.mainStart([u,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${di(v,S,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${u}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${h}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${h}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${u}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${h}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${h}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${u}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${$.type.value}(${M}(1.0) / ${M}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${h}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${$.type.value}(${M}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${u};${p};${l}`,inputDependencies:m},getShaderSource:y,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*n},programUniforms:f})}},Wc=(e,t,n,r,i,a,s,o,l)=>{let u=s+a.kvSequenceLength,c=[a.batchSize,a.numHeads,a.sequenceLength,u],d=e>1&&r,f=a.kvNumHeads?a.kvNumHeads:a.numHeads,p=d?[a.batchSize,f,u,a.headSize]:void 0,h=a.nReps?a.nReps:1,m=a.scale===0?1/Math.sqrt(a.headSize):a.scale,y=Be(a.headSize),b=a.headSize/y,$=12,_={x:Math.ceil(u/$),y:Math.ceil(a.sequenceLength/$),z:a.batchSize*a.numHeads},v=[{type:12,data:a.sequenceLength},{type:12,data:b},{type:12,data:u},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:m},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:h}],S=d&&r&&F.size(r.dims)>0,M=["type","type"];S&&M.push("type"),i&&M.push("type"),o&&M.push("type"),l&&M.push("type");let E=[{dims:c,dataType:t.dataType,gpuDataType:0}];d&&E.push({dims:p,dataType:t.dataType,gpuDataType:0});let x=z=>{let A=X("q",t.dataType,t.dims,y),N=X("key",n.dataType,n.dims,y),R=[A,N];if(S){let G=X("past_key",r.dataType,r.dims,y);R.push(G)}i&&R.push(X("attention_bias",i.dataType,i.dims));let P=o?X("seq_lens",o.dataType,o.dims):void 0;P&&R.push(P);let O=l?X("total_sequence_length_input",l.dataType,l.dims):void 0;O&&R.push(O);let D=ue("output",t.dataType,c),V=[D];d&&V.push(ue("present_key",t.dataType,p,y));let Q=He(1,y),L=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;

  var<workgroup> tileQ: array<${A.type.storage}, ${$*$}>;
  var<workgroup> tileK: array<${A.type.storage}, ${$*$}>;
  ${z.registerUniforms(L).declareVariables(...R,...V)}
  ${z.mainStart([$,$,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${h===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${h===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${di(P,O,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${S&&d?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${d?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${Q}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${S&&d?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${d?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${Q}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(y){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${y}`)}})()};
        output[outputIdx] = ${D.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${y};${i!==void 0};${r!==void 0};${e}`,inputDependencies:M},getRunData:()=>({outputs:E,dispatchGroup:_,programUniforms:v}),getShaderSource:x}},Gc=(e,t,n,r,i,a,s=void 0,o=void 0)=>{let l=a+i.kvSequenceLength,u=i.nReps?i.nReps:1,c=i.vHiddenSize*u,d=e>1&&r,f=i.kvNumHeads?i.kvNumHeads:i.numHeads,p=d?[i.batchSize,f,l,i.headSize]:void 0,h=[i.batchSize,i.sequenceLength,c],m=12,y={x:Math.ceil(i.vHeadSize/m),y:Math.ceil(i.sequenceLength/m),z:i.batchSize*i.numHeads},b=[{type:12,data:i.sequenceLength},{type:12,data:l},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:c},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:u}],$=d&&r&&F.size(r.dims)>0,_=["type","type"];$&&_.push("type"),s&&_.push("type"),o&&_.push("type");let v=[{dims:h,dataType:t.dataType,gpuDataType:0}];d&&v.push({dims:p,dataType:t.dataType,gpuDataType:0});let S=M=>{let E=X("probs",t.dataType,t.dims),x=X("v",n.dataType,n.dims),z=[E,x];$&&z.push(X("past_value",r.dataType,r.dims));let A=s?X("seq_lens",s.dataType,s.dims):void 0;s&&z.push(A);let N=o?X("total_sequence_length_input",o.dataType,o.dims):void 0;o&&z.push(N);let R=[ue("output",t.dataType,h)];d&&R.push(ue("present_value",t.dataType,p));let P=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;
  var<workgroup> tileQ: array<${E.type.value}, ${m*m}>;
  var<workgroup> tileV: array<${E.type.value}, ${m*m}>;
  ${M.registerUniforms(P).declareVariables(...z,...R)}
  ${M.mainStart([m,m,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${u===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${u===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${di(A,N,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${$&&d?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${d?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${$&&d?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${d?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${r!==void 0};${e}`,inputDependencies:_},getRunData:()=>({outputs:v,dispatchGroup:y,programUniforms:b}),getShaderSource:S}},Ur=(e,t,n,r,i,a,s,o,l,u,c=void 0,d=void 0)=>{let f=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),p=f>1?s:void 0,h=f>1?o:void 0,m=f>1?u.pastSequenceLength:0,y=m+u.kvSequenceLength,b=l&&F.size(l.dims)>0?l:void 0,$=[t,n];p&&F.size(p.dims)>0&&$.push(p),b&&$.push(b),c&&$.push(c),d&&$.push(d);let _=e.compute(Wc(f,t,n,p,b,u,m,c,d),{inputs:$,outputs:f>1?[-1,1]:[-1]})[0];e.compute(Fc(_,u.batchSize,u.numHeads,m,u.sequenceLength,y,c,d),{inputs:c&&d?[_,c,d]:[_],outputs:[]});let v=[_,r];h&&F.size(h.dims)>0&&v.push(h),c&&v.push(c),d&&v.push(d),e.compute(Gc(f,_,r,h,u,m,c,d),{inputs:v,outputs:f>1?[0,2]:[0]})},Vc=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],r=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],u=[{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],c=d=>{let f=ue("output_q",l[0].dataType,n),p=ue("output_k",l[0].dataType,n),h=ue("output_v",l[0].dataType,n),m=X("input",l[0].dataType,l[0].dims),y=X("weight",l[1].dataType,l[1].dims),b=X("bias",l[2].dataType,l[2].dims),$=m.type.storage,_=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${$}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${$}, ${s*s}>;
  var<workgroup> tileWeightK: array<${$}, ${s*s}>;
  var<workgroup> tileWeightV: array<${$}, ${s*s}>;
  ${d.registerUniforms(_).declareVariables(m,y,b,f,p,h)}
  ${d.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${$}(0);
    var valueK = ${$}(0);
    var valueV = ${$}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:u}),getShaderSource:c},{inputs:l,outputs:[-1,-1,-1]})},km=(e,t)=>{let n=qc(e.inputs,t),[r,i,a]=Vc(e,n);return Ur(e,r,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),jc,Hc,Kc,Tm,b2=J(()=>{ct(),fe(),pe(),Pe(),me(),jc=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(r,i,a)=>{let s=i.length;if(s!==r.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,l)=>{if(o!==r[l])throw new Error(`${a}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let r=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,r,"Invalid input scale"),n(e[2].dims,r,"Invalid input B"),n(e[3].dims,r,"Invalid input mean"),n(e[4].dims,r,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},Hc=(e,t)=>{let{epsilon:n,spatial:r,format:i}=t,a=e[0].dims,s=r?Be(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,l=F.size(a)/s,u=r,c=u?a.length:a,d=X("x",e[0].dataType,e[0].dims,s),f=X("scale",e[1].dataType,e[1].dims,o),p=X("bias",e[2].dataType,e[2].dims,o),h=X("inputMean",e[3].dataType,e[3].dims,o),m=X("inputVar",e[4].dataType,e[4].dims,o),y=ue("y",e[0].dataType,c,s),b=()=>{let _="";if(r)_=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")_=`
            ${y.indicesSet("outputIndices","0","0")}
            let cOffset = ${y.indicesToOffset("outputIndices")};`;else{_=`var cIndices = ${f.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let v=1;v<f.rank;v++)_+=`cIndices[${v}] = outputIndices[${v}];`;_+=`let cOffset = ${f.indicesToOffset("cIndices")};`}return _},$=_=>`
  const epsilon = ${n};
  ${_.registerUniform("outputSize","u32").declareVariables(d,f,p,h,m,y)}
  ${_.mainStart()}
  ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${y.offsetToIndices(`global_idx * ${s}`)};
    ${b()}
    let scale = ${f.getByOffset("cOffset")};
    let bias = ${p.getByOffset("cOffset")};
    let inputMean = ${h.getByOffset("cOffset")};
    let inputVar = ${m.getByOffset("cOffset")};
    let x = ${d.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${y.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${r}_${s}`,inputDependencies:u?["rank","type","type","type","type"]:void 0},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u?[{type:12,data:l},...ce(a)]:[{type:12,data:l}]})}},Kc=e=>ke(e),Tm=(e,t)=>{let{inputs:n,outputCount:r}=e,i=Kc({...t,outputCount:r});if(Me.webgpu.validateInputContent&&jc(n,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Hc(n,i))}}),Xc,Yc,Em,w2=J(()=>{pe(),me(),Xc=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Yc=e=>{let t=e[0].dims,n=e[0].dims[2],r=F.size(t)/4,i=e[0].dataType,a=X("input",i,t,4),s=X("bias",i,[n],4),o=X("residual",i,t,4),l=ue("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:u=>`
  const channels = ${n}u / 4;
  ${u.declareVariables(a,s,o,l)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},Em=e=>{Xc(e.inputs),e.compute(Yc(e.inputs))}}),Zc,Se,Im,Mm,zm,Am,Cm,Om,Rm,Nm,Bm,Qc,Dm,Pm,Um,Lm,kr,qm,Oi,Fm,Wm,Gm,Vm,jm,Hm,Km,Xm,Ym,Zm,Qm,Jm,e0,t0,n0,r0,Ls,i0,Na,Ba,s0,a0,o0,Jc,ed,u0,Eo=J(()=>{fe(),pe(),Pe(),me(),Zc=(e,t,n,r,i,a,s)=>{let o=Math.ceil(t/4),l="";typeof i=="string"?l=`${i}(a)`:l=i("a");let u=X("inputData",n,[o],4),c=ue("outputData",r,[o],4),d=[{name:"vec_size",type:"u32"}];return s&&d.push(...s),`
      ${e.registerUniforms(d).declareVariables(u,c)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${u.getByOffset("global_idx")};
    ${c.setByOffset("global_idx",l)}
  }`},Se=(e,t,n,r,i,a=e.dataType,s,o)=>{let l=[{type:12,data:Math.ceil(F.size(e.dims)/4)}];return s&&l.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:u=>Zc(u,F.size(e.dims),e.dataType,a,n,r,o),getRunData:u=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(F.size(u[0].dims)/64/4)},programUniforms:l})}},Im=e=>{e.compute(Se(e.inputs[0],"Abs","abs"))},Mm=e=>{e.compute(Se(e.inputs[0],"Acos","acos"))},zm=e=>{e.compute(Se(e.inputs[0],"Acosh","acosh"))},Am=e=>{e.compute(Se(e.inputs[0],"Asin","asin"))},Cm=e=>{e.compute(Se(e.inputs[0],"Asinh","asinh"))},Om=e=>{e.compute(Se(e.inputs[0],"Atan","atan"))},Rm=e=>{e.compute(Se(e.inputs[0],"Atanh","atanh"))},Nm=e=>ke(e),Bm=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Se(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},Qc=e=>{let t,n,r=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=r?e[1].getFloat32Array()[0]:-34028234663852886e22,n=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=r?e[1].getUint16Array()[0]:64511,n=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ke({min:t,max:n})},Dm=(e,t)=>{let n=t||Qc(e.inputs),r=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:r},{name:"max",type:r}]),{inputs:[0]})},Pm=e=>{e.compute(Se(e.inputs[0],"Ceil","ceil"))},Um=e=>{e.compute(Se(e.inputs[0],"Cos","cos"))},Lm=e=>{e.compute(Se(e.inputs[0],"Cosh","cosh"))},kr=e=>ke(e),qm=(e,t)=>{let n=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Elu",r=>`elu_vf32(${r})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Oi=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Fm=e=>{let t=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,Oi(t)))},Wm=e=>{e.compute(Se(e.inputs[0],"Exp","exp"))},Gm=e=>{e.compute(Se(e.inputs[0],"Floor","floor"))},Vm=e=>{let t=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,Oi(t)))},jm=(e,t)=>{let n=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"LeakyRelu",r=>`select(leaky_relu_alpha_ * ${r}, ${r}, ${r} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},Hm=e=>{e.compute(Se(e.inputs[0],"Not",t=>`!${t}`))},Km=e=>{e.compute(Se(e.inputs[0],"Neg",t=>`-${t}`))},Xm=e=>{e.compute(Se(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Ym=e=>{let t=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},Zm=e=>{e.compute(Se(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Qm=e=>ke(e),Jm=(e,t)=>{let n=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"HardSigmoid",r=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${r} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},e0=e=>{e.compute(Se(e.inputs[0],"Sin","sin"))},t0=e=>{e.compute(Se(e.inputs[0],"Sinh","sinh"))},n0=e=>{e.compute(Se(e.inputs[0],"Sqrt","sqrt"))},r0=e=>{e.compute(Se(e.inputs[0],"Tan","tan"))},Ls=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,i0=e=>{e.compute(Se(e.inputs[0],"Tanh",Ls))},Na=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Ls("v")};
}
`,Ba=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,s0=e=>{let t=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"FastGelu",Ba,Na(t),void 0,e.inputs[0].dataType))},a0=(e,t)=>{let n=He(e.inputs[0].dataType);return e.compute(Se(e.inputs[0],"ThresholdedRelu",r=>`select(vec4<${n}>(0.0), ${r}, ${r} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},o0=e=>{e.compute(Se(e.inputs[0],"Log","log"))},Jc=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,ed=e=>`quick_gelu_impl(${e})`,u0=(e,t)=>{let n=He(e.inputs[0].dataType);e.compute(Se(e.inputs[0],"QuickGelu",ed,Jc(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),td,nd,l0,_2=J(()=>{pe(),me(),Eo(),td=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},nd=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=X("input",e[0].dataType,e[0].dims,4),r=X("bias",e[0].dataType,[e[0].dims[2]],4),i=ue("output",e[0].dataType,t,4),a=F.size(t)/4,s=We(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(n,r,i)}

  ${Oi(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},l0=e=>{td(e.inputs),e.compute(nd(e.inputs))}}),rd,id,gt,c0,d0,f0,h0,p0,m0,g0,y0,b0,w0,$2=J(()=>{fe(),pe(),me(),rd=(e,t,n,r,i,a,s,o,l,u,c,d)=>{let f,p;typeof o=="string"?f=p=($,_)=>`${o}((${$}),(${_}))`:typeof o=="function"?f=p=o:(f=o.scalar,p=o.vector);let h=ue("outputData",c,r.length,4),m=X("aData",l,t.length,4),y=X("bData",u,n.length,4),b;if(i)if(a){let $=F.size(t)===1,_=F.size(n)===1,v=t.length>0&&t[t.length-1]%4===0,S=n.length>0&&n[n.length-1]%4===0;$||_?b=h.setByOffset("global_idx",p($?`${m.type.value}(${m.getByOffset("0")}.x)`:m.getByOffset("global_idx"),_?`${y.type.value}(${y.getByOffset("0")}.x)`:y.getByOffset("global_idx"))):b=`
            let outputIndices = ${h.offsetToIndices("global_idx * 4u")};
            let offsetA = ${m.broadcastedIndicesToOffset("outputIndices",h)};
            let offsetB = ${y.broadcastedIndicesToOffset("outputIndices",h)};
            ${h.setByOffset("global_idx",p(s||v?m.getByOffset("offsetA / 4u"):`${m.type.value}(${m.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||S?y.getByOffset("offsetB / 4u"):`${y.type.value}(${y.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=h.setByOffset("global_idx",p(m.getByOffset("global_idx"),y.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let $=(_,v,S="")=>{let M=`aData[indexA${v}][componentA${v}]`,E=`bData[indexB${v}][componentB${v}]`;return`
            let outputIndices${v} = ${h.offsetToIndices(`global_idx * 4u + ${v}u`)};
            let offsetA${v} = ${m.broadcastedIndicesToOffset(`outputIndices${v}`,h)};
            let offsetB${v} = ${y.broadcastedIndicesToOffset(`outputIndices${v}`,h)};
            let indexA${v} = offsetA${v} / 4u;
            let indexB${v} = offsetB${v} / 4u;
            let componentA${v} = offsetA${v} % 4u;
            let componentB${v} = offsetB${v} % 4u;
            ${_}[${v}] = ${S}(${f(M,E)});
          `};c===9?b=`
            var data = vec4<u32>(0);
            ${$("data",0,"u32")}
            ${$("data",1,"u32")}
            ${$("data",2,"u32")}
            ${$("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${$("outputData[global_idx]",0)}
            ${$("outputData[global_idx]",1)}
            ${$("outputData[global_idx]",2)}
            ${$("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(m,y,h)}

        ${d??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},id=(e,t,n,r,i,a,s=n.dataType)=>{let o=n.dims.map(Number),l=r.dims.map(Number),u=!F.areEqual(o,l),c=o,d=F.size(o),f=!1,p=!1,h=[u];if(u){let m=Xn.calcShape(o,l,!1);if(!m)throw new Error("Can't perform binary op on the given tensors");c=m.slice(),d=F.size(c);let y=F.size(o)===1,b=F.size(l)===1,$=o.length>0&&o[o.length-1]%4===0,_=l.length>0&&l[l.length-1]%4===0;h.push(y),h.push(b),h.push($),h.push(_);let v=1;for(let S=1;S<c.length;S++){let M=o[o.length-S],E=l[l.length-S];if(M===E)v*=M;else break}v%4===0?(p=!0,f=!0):(y||b||$||_)&&(f=!0)}else f=!0;return h.push(f),{name:e,shaderCache:{hint:t+h.map(m=>m.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:m=>rd(m,o,l,c,f,u,p,i,n.dataType,r.dataType,s,a),getRunData:()=>({outputs:[{dims:c,dataType:s}],dispatchGroup:{x:Math.ceil(d/64/4)},programUniforms:[{type:12,data:Math.ceil(F.size(c)/4)},...ce(o,l,c)]})}},gt=(e,t,n,r,i,a)=>{e.compute(id(t,i??"",e.inputs[0],e.inputs[1],n,r,a))},c0=e=>{gt(e,"Add",(t,n)=>`${t}+${n}`)},d0=e=>{gt(e,"Div",(t,n)=>`${t}/${n}`)},f0=e=>{gt(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},h0=e=>{gt(e,"Mul",(t,n)=>`${t}*${n}`)},p0=e=>{let t=X("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;gt(e,"Pow",{scalar:(n,r)=>`pow_custom(${n},${r})`,vector:(n,r)=>`pow_vector_custom(${n},${r})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},m0=e=>{gt(e,"Sub",(t,n)=>`${t}-${n}`)},g0=e=>{gt(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},y0=e=>{gt(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},b0=e=>{gt(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},w0=e=>{gt(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),sd,ad,od,ud,_0,$0,v2=J(()=>{fe(),pe(),Pe(),me(),sd=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,r=e[n],i=r.dataType,a=r.dims.length;e.forEach((s,o)=>{if(o!==n){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((l,u)=>{if(u!==t&&l!==r.dims[u])throw new Error("non concat dimensions must match")})}})},ad=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,od=(e,t)=>{let n=e.length,r=[];for(let i=0;i<n;++i){let a=t.setByOffset("global_idx",e[i].getByIndices("indices"));n===1?r.push(a):i===0?r.push(`if (inputIndex == ${i}u) { ${a} }`):i===n-1?r.push(`else { ${a} }`):r.push(`else if (inputIndex == ${i}) { ${a} }`)}return r.join(`
`)},ud=(e,t,n,r)=>{let i=F.size(n),a=new Array(e.length),s=new Array(e.length),o=0,l=[],u=[],c=[{type:12,data:i}];for(let m=0;m<e.length;++m)o+=e[m].dims[t],a[m]=o,u.push(e[m].dims.length),s[m]=X(`input${m}`,r,u[m]),l.push("rank"),c.push({type:12,data:a[m]});for(let m=0;m<e.length;++m)c.push(...ce(e[m].dims));c.push(...ce(n));let d=ue("output",r,n.length),f=d.indicesGet("indices",t),p=Array.from(Array(a.length).keys()).map(m=>`uniforms.sizeInConcatAxis${m}`).join(","),h=m=>`

  ${(()=>{m.registerUniform("outputSize","u32");for(let y=0;y<e.length;y++)m.registerUniform(`sizeInConcatAxis${y}`,"u32");return m.declareVariables(...s,d)})()}

  ${ad(a.length,p)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${d.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${f});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${a.length}u>(${p});
      ${f} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${od(s,d)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:n,dataType:r}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:c}),getShaderSource:h}},_0=(e,t)=>{let n=e.inputs,r=n[0].dims,i=F.normalizeAxis(t.axis,r.length);sd(n,i);let a=r.slice();a[i]=n.reduce((o,l)=>o+(l.dims.length>i?l.dims[i]:0),0);let s=n.filter(o=>F.size(o.dims)>0);e.compute(ud(s,i,a,n[0].dataType),{inputs:s})},$0=e=>ke({axis:e.axis})}),In,Mn,zn,Io,Cn=J(()=>{fe(),pe(),In=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Mn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},zn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Io=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,r]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:r}}else if(t==="Clip"){let[n,r]=e?.activation_params||[Hp,Kp];return{activation:t,clipMax:r,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Ve,v0,Mo=J(()=>{Ve=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},v0=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),x0,x2=J(()=>{x0=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Cr,zo,Ao=J(()=>{fe(),pe(),me(),Cn(),Cr=(e,t,n,r,i)=>{let a=r-n;return`
      ${Array.from({length:n}).map((s,o)=>`
      if (${le(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,le(i,o+a,r))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},zo=(e,t,n,r,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,l=s[s.length-2],u=o[o.length-1],c=s[s.length-1],d=Be(u),f=Be(c),p=Be(l),h=F.size(n)/d/p,m=e.length>2,y=r?r.slice(0,-2):n.slice(0,-2),b=[F.size(y),l,u],$=[{type:12,data:h},{type:12,data:l},{type:12,data:u},{type:12,data:c}];Mn(t,$),$.push(...ce(y,s,o)),m&&$.push(...ce(e[2].dims)),$.push(...ce(b));let _=v=>{let S=So("batch_dims",e[0].dataType,y.length),M=X("a",e[0].dataType,s.length,f),E=X("b",e[1].dataType,o.length,d),x=ue("output",e[0].dataType,b.length,d),z=We(x.type.tensor),A=In(t,x.type.value,z),N=[M,E],R="";if(m){let D=i?d:1;N.push(X("bias",e[2].dataType,e[2].dims.length,D)),R=`${i?`value += bias[col / ${D}];`:`value += ${x.type.value}(bias[row + i]);`}`}let P=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];zn(t,P);let O=()=>{let D=`var a_data: ${M.type.value};`;for(let V=0;V<f;V++)D+=`
              let b_data${V} = b[(b_offset + (k + ${V}) * uniforms.N + col) / ${d}];`;for(let V=0;V<p;V++){D+=`a_data = a[(a_offset + (row + ${V}) * uniforms.K + k) / ${f}];`;for(let Q=0;Q<f;Q++)D+=`
            values[${V}] = fma(${E.type.value}(a_data${f===1?"":`[${Q}]`}), b_data${Q}, values[${V}]);
`}return D};return`
  ${v.registerUniforms(P).registerInternalVariables(S).declareVariables(...N,x)}
  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${d})) * ${d};
    var index1 = global_idx / (uniforms.N / ${d});
    let stride1 = uniforms.M / ${p};
    let row = (index1 % stride1) * ${p};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${S.offsetToIndices("batch")};`}

    var a_indices: ${M.type.indices};
    ${Cr("a_indices",M,M.rank-2,S.rank,"batch_indices")}
    ${M.indicesSet("a_indices",M.rank-2,0)}
    ${M.indicesSet("a_indices",M.rank-1,0)}
    let a_offset = ${M.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${Cr("b_indices",E,E.rank-2,S.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${x.type.value}, ${p}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${f}) {
      ${O()}
    }
    for (var i = 0u; i < ${p}u; i++) {
      var value = values[i];
      ${R}
      ${A}
      let cur_indices = ${x.type.indices}(batch, row + i, col);
      let offset = ${x.indicesToOffset("cur_indices")};
      ${x.setByOffset(`offset / ${d}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${d};${f};${p};${i}`,inputDependencies:m?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:$}),getShaderSource:_}}}),ld,cd,Da,qs,dd,Pa,fd,Li,Co=J(()=>{fe(),pe(),me(),Cn(),Ao(),Mo(),ld=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,cd=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Da=(e,t,n="f32",r,i=!1,a=32,s=!1,o=32)=>{let l=t[1]*e[1],u=t[0]*e[0],c=i?l:a,d=i?a:l,f=c/t[0],p=a/t[1];if(!((i&&f===4&&e[1]===4||!i&&(f===3||f===4))&&c%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${f} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${f} must be 3 or 4.
  tileAWidth ${c} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${f}<${n}>, ${c/f}>, ${d}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${u/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${f};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${p};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${ld(i,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${f===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${cd(i,f)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},qs=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,dd=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Pa=(e,t,n="f32",r,i=!1,a=32,s=!1,o=32,l=!1)=>{let u=e[1]*t[1],c=e[0]*t[0],d=i?u:a,f=i?a:u;if(!(f%t[1]===0&&d%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${f} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${d} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let p=f/t[1],h=d/t[0],m=a/t[1],y=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${u};
    let globalColStart = i32(workgroupId.x) * ${c};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${f}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${d}; inputCol = inputCol + ${t[0]}) {
          ${qs(i,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${c}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${u};

let tileRowA = i32(localId.y) * ${p};
let tileColA = i32(localId.x) * ${h};
let tileRowB = i32(localId.y) * ${m};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${p}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${h}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${qs(i,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${m}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${dd(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${d}>, ${f}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${c}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${y}
  }
`},fd=(e,t,n,r,i=!1)=>{let[a,s,o,l]=r,u=We(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ve(e,u)} {
      var value = ${Ve(e,u)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${Cr("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ve(e,u)} {
      var value = ${Ve(e,u)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Cr("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ve(e,u)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${Ve(e,u)}(bias[row])`};`:""}
        ${n}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Li=(e,t,n,r,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,l=s.slice(0,-2),u=o.slice(0,-2),c=r?r.slice(0,-2):n.slice(0,-2),d=F.size(c),f=s[s.length-2],p=s[s.length-1],h=o[o.length-1],m=p%4===0&&h%4===0,y=f<=8?[4,1,1]:[4,4,1],b=[8,8,1],$=[Math.ceil(h/b[0]/y[0]),Math.ceil(f/b[1]/y[1]),Math.ceil(d/b[2]/y[2])],_=m?4:1,v=[...l,f,p/_],S=v.length,M=[...u,p,h/_],E=M.length,x=[d,f,h/_],z=[{type:6,data:f},{type:6,data:h},{type:6,data:p}];Mn(t,z),z.push(...ce(c,v,M));let A=["rank","rank"],N=e.length>2;N&&(z.push(...ce(e[2].dims)),A.push("rank")),z.push(...ce(x));let R=P=>{let O=c.length,D=So("batchDims",e[0].dataType,O,1),V=We(e[0].dataType),Q=X("a",e[0].dataType,S,_),L=X("b",e[1].dataType,E,_),G=ue("result",e[0].dataType,x.length,_),U=[Q,L];if(N){let Y=i?_:1;U.push(X("bias",e[2].dataType,e[2].dims.length,Y))}let q=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];zn(t,q);let ee=We(G.type.tensor),W=In(t,G.type.value,ee),j=fd(_,N,W,[D,Q,L,G],i);return`
  ${P.registerUniforms(q).registerInternalVariables(D).declareVariables(...U,G)}
  ${j}
  ${m?Da(y,b,V,D):Pa(y,b,V,D)}
                   `};return{name:"MatMul",shaderCache:{hint:`${y};${t.activation};${m};${i}`,inputDependencies:A},getRunData:()=>({outputs:[{dims:a?a(n):n,dataType:e[0].dataType}],dispatchGroup:{x:$[0],y:$[1],z:$[2]},programUniforms:z}),getShaderSource:R}}}),hd,S0,S2=J(()=>{fe(),Wt(),me(),Cn(),Mo(),x2(),Co(),hd=(e,t,n,r,i=!1,a,s=4,o=4,l=4,u="f32")=>{let c=z=>{switch(z){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${u}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${z} is not supported.`)}},d=z=>{switch(z){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${z} is not supported.`)}},f=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,p=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,h=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",m=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",y=e?"row":"col",b=e?"col":"row",$=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${y} / outWidth;
    let outCol = ${y} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${Ve(s,u)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${h} && xCol >= 0 && xCol < ${m}) {
      ${f}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${c(s)}
    }
    return resData;`,_=e?t&&r?`
    let col = colIn * ${s};
    ${$}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${$}
    }
    return ${Ve(s,u)}(0.0);`:r&&n?`
    let col = colIn * ${s};
    ${$}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${$}
    }
    return ${Ve(s,u)}(0.0);`,v=e?r&&n?d(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${d(o)}
    }
    return ${Ve(o,u)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${d(o)}
    }
    return ${Ve(o,u)}(0.0);`,S=Ve(l,u),M=Ve(e?s:o,u),E=Ve(e?o:s,u),x=In(a,S,u);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${M} {
      ${e?_:v}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?v:_}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${S}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${p}
      ${v0(i)}
      ${x}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},S0=(e,t,n,r,i,a,s,o,l)=>{let u=t.format==="NHWC",c=u?e[0].dims[3]:e[0].dims[1],d=n[0],f=u?n[2]:n[3],p=u?n[1]:n[2],h=u?n[3]:n[1],m=u&&(c%4===0||c%3===0)&&h%4===0,y=u?h:f*p,b=u?f*p:h,$=[8,8,1],_=r<=8?[4,1,1]:[4,4,1],v=[Math.ceil(y/$[0]/_[0]),Math.ceil(b/$[1]/_[1]),Math.ceil(d/$[2]/_[2])];$e("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${v}`);let S=m?u&&c%4!==0?3:4:1,M=$[1]*_[1],E=$[0]*_[0],x=Math.max($[0]*S,$[1]),z=r%M===0,A=i%E===0,N=a%x===0,R=m?[S,4,4]:[1,1,1],P=[{type:6,data:r},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Mn(t,P),P.push(...ce(e[0].dims,e[1].dims));let O=["rank","rank"];s&&(P.push(...ce(e[2].dims)),O.push("rank")),P.push(...ce(n));let D=V=>{let Q=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];zn(t,Q);let L=m?4:1,G=We(e[0].dataType),U=`
      fn setOutputAtIndex(flatIndex : i32, value : ${m?`vec4<${G}>`:G}) {
        result[flatIndex] = ${m?`vec4<${G}>`:G}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${m?`vec4<${G}>`:G}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${m?"/ 4":""}, value);
      }`,q=X("x",e[0].dataType,e[0].dims.length,S===3?1:S),ee=X("w",e[1].dataType,e[1].dims.length,L),W=[q,ee],j=ue("result",e[0].dataType,n.length,L);if(s){let Y=X("bias",e[2].dataType,e[2].dims.length,L);W.push(Y),U+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${m?`vec4<${G}>`:G} {
          return bias[coords.${u?"w":"y"}${m?"/ 4":""}];
        }`}return`
        ${x0("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${V.registerUniforms(Q).declareVariables(...W,j)}
        ${U}
        ${hd(u,z,A,N,s,t,R[0],R[1],R[2],G)}
        ${m?Da(_,$,G,void 0,!u,x):Pa(_,$,G,void 0,!u,x,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${S};${m};${z};${A};${N};${M};${E};${x}`,inputDependencies:O},getRunData:()=>({outputs:[{dims:l?l(n):n,dataType:e[0].dataType}],dispatchGroup:{x:v[0],y:v[1],z:v[2]},programUniforms:P}),getShaderSource:D}}}),pd,Fs,fr,md,Ws,gd,k0,T0,k2=J(()=>{fe(),Wt(),pe(),me(),Cn(),Mo(),pd=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},Fs=e=>typeof e=="number"?[e,e,e]:e,fr=(e,t)=>t<=1?e:e+(e-1)*(t-1),md=(e,t,n,r=1)=>{let i=fr(t,r);return Math.floor((e[0]*(n-1)-n+i)/2)},Ws=(e,t,n,r,i)=>{i==null&&(i=md(e,t[0],r[0]));let a=[0,0,0,n];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/r[s]+1));return a},gd=(e,t,n,r,i,a,s,o,l,u)=>{let c,d,f,p;if(e==="VALID"&&(e=0),typeof e=="number"){c={top:e,bottom:e,left:e,right:e,front:e,back:e};let h=Ws([t,n,r,1],[o,l,u],1,[i,a,s],e);d=h[0],f=h[1],p=h[2]}else if(Array.isArray(e)){if(!e.every((m,y,b)=>m===b[0]))throw Error(`Unsupported padding parameter: ${e}`);c={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let h=Ws([t,n,r,1],[o,l,u],1,[i,a,s],e[0]);d=h[0],f=h[1],p=h[2]}else if(e==="SAME_UPPER"){d=Math.ceil(t/i),f=Math.ceil(n/a),p=Math.ceil(r/s);let h=(d-1)*i+o-t,m=(f-1)*a+l-n,y=(p-1)*s+u-r,b=Math.floor(h/2),$=h-b,_=Math.floor(m/2),v=m-_,S=Math.floor(y/2),M=y-S;c={top:_,bottom:v,left:S,right:M,front:b,back:$}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:c,outDepth:d,outHeight:f,outWidth:p}},k0=(e,t,n,r,i,a=!1,s="channelsLast")=>{let o,l,u,c,d;if(s==="channelsLast")[o,l,u,c,d]=e;else if(s==="channelsFirst")[o,d,l,u,c]=e;else throw new Error(`Unknown dataFormat ${s}`);let[f,,p,h,m]=t,[y,b,$]=Fs(n),[_,v,S]=Fs(r),M=fr(p,_),E=fr(h,v),x=fr(m,S),{padInfo:z,outDepth:A,outHeight:N,outWidth:R}=gd(i,l,u,c,y,b,$,M,E,x),P=a?f*d:f,O=[0,0,0,0,0];return s==="channelsFirst"?O=[o,P,A,N,R]:s==="channelsLast"&&(O=[o,A,N,R,P]),{batchSize:o,dataFormat:s,inDepth:l,inHeight:u,inWidth:c,inChannels:d,outDepth:A,outHeight:N,outWidth:R,outChannels:P,padInfo:z,strideDepth:y,strideHeight:b,strideWidth:$,filterDepth:p,filterHeight:h,filterWidth:m,effectiveFilterDepth:M,effectiveFilterHeight:E,effectiveFilterWidth:x,dilationDepth:_,dilationHeight:v,dilationWidth:S,inShape:e,outShape:O,filterShape:t}},T0=(e,t,n,r,i,a)=>{let s=a==="channelsLast";s?e[0].dims[3]:e[0].dims[1];let o=[64,1,1],l={x:n.map((y,b)=>b)},u=[Math.ceil(pd(l.x.map(y=>n[y]))/o[0]),1,1];$e("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${u}`);let c=1,d=F.size(n),f=[{type:12,data:d},{type:12,data:r},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];Mn(t,f),f.push(...ce(e[0].dims,e[1].dims));let p=["rank","rank"],h=e.length===3;h&&(f.push(...ce(e[2].dims)),p.push("rank")),f.push(...ce(n));let m=y=>{let b=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:r.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];zn(t,b);let $=1,_=We(e[0].dataType),v=X("x",e[0].dataType,e[0].dims.length,c),S=X("W",e[1].dataType,e[1].dims.length,$),M=[v,S],E=ue("result",e[0].dataType,n.length,$),x="";if(h){let N=X("bias",e[2].dataType,e[2].dims.length,$);M.push(N),x+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${_} {
          return bias[${s?le("coords",4,5):le("coords",1,5)}];
        }`}let z=Ve(c,_),A=In(t,z,_);return`
            ${x}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${v.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
          ${y.registerUniforms(b).declareVariables(...M,E)}
          ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${le("coords",0,v.rank)};
              let d2 = ${s?le("coords",v.rank-1,v.rank):le("coords",1,v.rank)};
              let xFRCCorner = vec3<u32>(${s?le("coords",1,v.rank):le("coords",2,v.rank)},
              ${s?le("coords",2,v.rank):le("coords",3,v.rank)},
              ${s?le("coords",3,v.rank):le("coords",4,v.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?le("uniforms.x_shape",1,v.rank):le("uniforms.x_shape",2,v.rank)};
              let xShapeZ = ${s?le("uniforms.x_shape",2,v.rank):le("uniforms.x_shape",3,v.rank)};
              let xShapeW = ${s?le("uniforms.x_shape",3,v.rank):le("uniforms.x_shape",4,v.rank)};
              let xShapeU = ${s?le("uniforms.x_shape",4,v.rank):le("uniforms.x_shape",1,v.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${h?"value = value + getBiasByOutputCoords(coords)":""};
              ${A}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${c};${h}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:u[0],y:u[1],z:u[2]},programUniforms:f}),getShaderSource:m}}}),E0,I0,T2=J(()=>{fe(),pe(),me(),Cn(),E0=(e,t,n,r)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,l=t.format==="NHWC",u=l?n[3]:n[1],c=u/t.group,d=l&&c>=4?Be(u):1,f=F.size(n)/d,p=[{type:12,data:f},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:c}];Mn(t,p),p.push(...ce(s,[o[0],o[1],o[2],o[3]/d]));let h=i?["rank","rank","rank"]:["rank","rank"];p.push(...ce([n[0],n[1],n[2],n[3]/d]));let m=y=>{let b=ue("output",e[0].dataType,n.length,d),$=We(b.type.tensor),_=In(t,b.type.value,$),v=X("x",e[0].dataType,s.length),S=X("w",e[1].dataType,o.length,d),M=[v,S];i&&M.push(X("b",e[2].dataType,e[2].dims,d));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];zn(t,E);let x=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${v.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${S.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${v.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${S.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${y.registerUniforms(E).declareVariables(...M,b)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${d} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${x}
    ${a}
    ${_}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${d}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:p}),getShaderSource:m}},I0=(e,t,n,r)=>{let i=e.length>2,a=Be(n[3]),s=Be(n[2]),o=F.size(n)/a/s,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],u=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],c=[n[0],n[1],n[2],n[3]/a],d=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Mn(t,d),d.push(...ce(l,u,c));let f=(s-1)*t.strides[1]+u[1],p=h=>{let m=ue("output",e[0].dataType,c.length,a),y=We(m.type.tensor),b=In(t,m.type.value,y),$=X("x",e[0].dataType,l.length,a),_=X("w",e[1].dataType,u.length,a),v=[$,_];i&&v.push(X("b",e[2].dataType,e[2].dims,a));let S=i?"value += b[output_channel];":"",M=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return zn(t,M),`
  ${h.registerUniforms(M).declareVariables(...v,m)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${$.type.value}, ${f}>;
    var values: array<${m.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${u[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${f}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${$.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${$.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${u[1]}; w_width++) {
          let w_val = ${_.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${S}
      ${b}
      ${m.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${f};${u[0]};${u[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:r?r(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:d}),getShaderSource:p}}}),yd,fi,bd,hi,Ua,Gs,wd,_d,La,E2=J(()=>{pe(),S2(),k2(),Co(),T2(),Cn(),Ao(),sn(),yd=(e,t,n,r,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),l=o.length,u=t[0],c=t.slice(2).map((f,p)=>f+(f-1)*(n[p]-1)),d=o.map((f,p)=>f+r[p]+r[p+l]).map((f,p)=>Math.floor((f-c[p]+i[p])/i[p]));return d.splice(0,0,s),d.splice(a?3:1,0,u),d},fi=[2,3,1,0],bd=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[1]*t.group;if(n!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},hi=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let a=2;a<t[1].dims.length;++a)n[a-2]===0&&(n[a-2]=t[1].dims[a]);let r=e.pads.slice();Pi.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,r,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:r}),i},Ua=e=>{let t=Io(e),n=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,l=e.strides,u=e.w_is_const();return{autoPad:r,format:n,dilations:i,group:a,kernelShape:s,pads:o,strides:l,wIsConst:u,...t,cacheKey:`${e.format};${t.activation};`}},Gs=(e,t,n,r)=>{let i=n.format==="NHWC",a=yd(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,i);if(n.group!==1){let M=[t[0]];if(i){let E=e.kernelCustomData.wT??e.compute(rt(t[1],fi),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),M.push(E)}else M.push(t[1]);t.length===3&&M.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(I0(M,n,a,r),{inputs:M}):e.compute(E0(M,n,a,r),{inputs:M});return}let s=t.length===3,o=t[0].dims[i?1:2],l=t[0].dims[i?2:3],u=t[0].dims[i?3:1],c=t[1].dims[2],d=t[1].dims[3],f=a[i?1:2],p=a[i?2:3],h=a[i?3:1],m=i&&c===o&&d===l&&n.pads[0]===0&&n.pads[1]===0;if(m||c===1&&d===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let M=a[0],E,x,z,A=[];if(i){let P=e.kernelCustomData.wT??e.compute(rt(t[1],fi),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=P),m){let O=o*l*u;E=t[0].reshape([1,M,O]),x=P.reshape([1,O,h]),z=[1,M,h]}else E=t[0].reshape([M,o*l,u]),x=P.reshape([1,u,h]),z=[M,f*p,h];A.push(E),A.push(x)}else E=t[0].reshape([M,u,o*l]),x=t[1].reshape([1,h,u]),z=[M,h,f*p],A.push(x),A.push(E);s&&A.push(t[2]);let N=z[2],R=A[0].dims[A[0].dims.length-1];N<8&&R<8?e.compute(zo(A,n,a,z,i,r),{inputs:A}):e.compute(Li(A,n,a,z,i,r),{inputs:A});return}let y=!0,b=e.kernelCustomData.wT??e.compute(rt(t[1],fi),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let $=[t[0],b];s&&$.push(t[2]);let _=i?f*p:h,v=i?h:f*p,S=c*d*u;e.compute(S0($,n,a,_,v,S,s,y,r),{inputs:$})},wd=(e,t)=>{let n=t.format==="NHWC",r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),l=hi({...t,pads:i,strides:a,dilations:s,kernelShape:o},r);Gs(e,r,l,u=>n?[u[0],u[2],u[3]]:[u[0],u[1],u[3]])},_d=(e,t,n)=>{let r=n.format==="NHWC"?"channelsLast":"channelsFirst",i=hi(n,t),a=n.autoPad==="NOTSET"?n.pads:n.autoPad,s=k0(t[0].dims,t[1].dims,n.strides,n.dilations,a,!1,r);e.compute(T0(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],r))},La=(e,t)=>{if(bd(e.inputs,t),e.inputs[0].dims.length===3)wd(e,t);else if(e.inputs[0].dims.length===5)_d(e,e.inputs,t);else{let n=hi(t,e.inputs);Gs(e,e.inputs,n)}}}),M0,I2=J(()=>{fe(),Wt(),pe(),me(),M0=(e,t,n)=>{let r=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,l=o[2]/s,u=o[3],c=a?Be(l):1,d=a&&u===1&&l>=4,f=d?Math.floor(l/4)*4:Math.floor(l/c)*c,p=l-f,h=a?Be(u):1,m=a?u===1?c:h:1,y=F.size(i)/h,b=[Math.ceil(y/64),1,1];$e("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${b}`);let $=["rank","rank"],_=[t.strides[0],t.strides[1]],v=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],S=[t.dilations[0],t.dilations[1]],M=[v[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),v[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],E=[M[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),M[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],x=[{type:12,data:y},{type:12,data:_},{type:12,data:v},{type:12,data:S},{type:12,data:M},{type:6,data:E},{type:12,data:f},{type:12,data:l},{type:12,data:u},...ce(e[0].dims,e[1].dims)];r&&(x.push(...ce(e[2].dims)),$.push("rank")),x.push(...ce(i));let z=A=>{let N=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:_.length},{name:"filter_dims",type:"u32",length:v.length},{name:"dilations",type:"u32",length:v.length},{name:"effective_filter_dims",type:"u32",length:M.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],R=We(e[0].dataType),P=a?1:2,O=a?2:3,D=a?3:1,V=X("W",e[1].dataType,e[1].dims.length,m),Q=X("Dy",e[0].dataType,e[0].dims.length,c),L=[Q,V];r&&L.push(X("bias",e[2].dataType,[i[D]].length,h));let G=ue("result",e[0].dataType,i.length,h),U=()=>{let W="";if(d)c===4?W+=`
        let xValue = ${Q.getByOffset("x_offset")};
        let wValue = ${V.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:c===2?W+=`
          dotProd = dotProd + dot(vec4<${R}>(${Q.getByOffset("x_offset")}, ${Q.getByOffset("x_offset + 1u")}), vec4<${R}>(${V.getByOffset("w_offset")}, ${V.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:c===1&&(W+=`
          dotProd = dotProd + dot(vec4<${R}>(${Q.getByOffset("x_offset")}, ${Q.getByOffset("x_offset + 1u")}, ${Q.getByOffset("x_offset + 2u")}, ${Q.getByOffset("x_offset + 3u")}), vec4<${R}>(${V.getByOffset("w_offset")}, ${V.getByOffset("w_offset + 1u")}, ${V.getByOffset("w_offset + 2u")}, ${V.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(W+=`
                  let xValue = ${a?Q.getByOffset(`${Q.indicesToOffset(`${Q.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c}`):Q.get("batch","inputChannel","idyR","idyC")};
        `,c===1)W+=`
          let w_offset = ${V.indicesToOffset(`${V.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${V.getByOffset(`w_offset / ${m}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let j=0;j<c;j++)W+=`
            let wValue${j} = ${V.getByOffset(`${V.indicesToOffset(`${V.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${j}, wOutChannel)`)} / ${m}`)};
            dotProd = dotProd + xValue[${j}] * wValue${j};`;return W},q=()=>{if(p===0)return"";if(!d)throw new Error(`packInputAs4 ${d} is not true.`);let W="";if(c===1){W+="dotProd = dotProd";for(let j=0;j<p;j++)W+=`
            + ${Q.getByOffset(`x_offset + ${j}`)} * ${V.getByOffset(`w_offset + ${j}`)}`;W+=";"}else if(c===2){if(p!==2)throw new Error(`Invalid inputChannelsRemainder ${p}.`);W+=`
          let xValue = ${Q.getByOffset("x_offset")};
          let wValue = ${V.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return W},ee=`
            let outputIndices = ${G.offsetToIndices(`global_idx * ${h}`)};
            let batch = ${G.indicesGet("outputIndices",0)};
            let d1 = ${G.indicesGet("outputIndices",D)};
            let r = ${G.indicesGet("outputIndices",P)};
            let c = ${G.indicesGet("outputIndices",O)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${G.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${R}(dyRCorner) + ${R}(wR)) / ${R}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${R}(uniforms.Dy_shape[${P}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${R}(dyCCorner) + ${R}(wC)) / ${R}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${R}(uniforms.Dy_shape[${O}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${d?`
                var x_offset = ${Q.indicesToOffset(`${Q.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c};
                var w_offset = ${V.indicesToOffset(`${V.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${m};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${d?4:c}) {
                  ${U()}
                  inputChannel = inputChannel + ${d?4:c};
                }
                ${q()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${h}]`:""};
            ${G.setByOffset("global_idx","value")};
          `;return`
    ${A.registerUniforms(N).declareVariables(...L,G)}
      ${A.mainStart()}
      ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${ee}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${c}${m}${h}${d}${p}`,inputDependencies:$},getRunData:()=>({dispatchGroup:{x:b[0],y:b[1],z:b[2]},outputs:[{dims:n?n(i):i,dataType:e[0].dataType}],programUniforms:x}),getShaderSource:z}}}),$d,vd,xd,Vs,z0,Sd,js,kd,A0,M2=J(()=>{I2(),Cn(),sn(),$d=(e,t,n,r,i,a)=>(e-1)*t+n+(r-1)*i+1-a,vd=(e,t,n,r,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(n[r]=a,n[i]=e-a):t==="SAME_LOWER"&&(n[r]=e-a,n[i]=a)},xd=(e,t,n,r,i,a,s,o,l,u)=>{let c=e.length-2,d=u.length===0;l.length<c&&l.push(...Array(c-l.length).fill(0));let f=e[0],p=t[o?3:1]*i;for(let h=0,m=e.length-c-(o?1:0);h<c;++h,++m){let y=e[m],b=d?y*s[h]:u[h],$=$d(y,s[h],a[h],t[m],n[h],b);vd($,r,a,h,h+c),d&&u.push(s[h]*(y-1)+l[h]+(t[m]-1)*n[h]+1-a[h]-a[h+c])}u.splice(0,0,f),u.splice(o?3:1,0,p)},Vs=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((d,f)=>d*f,1)===0){n.length=0;for(let d=2;d<t[1].dims.length;++d)n.push(t[1].dims[d])}let r=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(r?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,l=e.dilations.slice();if(l.reduce((d,f)=>d+f,0)===0){let d=t[0].dims.length-2;l=new Array(d).fill(1)}let u=e.strides.slice();if(u.reduce((d,f)=>d+f,0)===0){let d=t[0].dims.length-2;u=new Array(d).fill(1)}xd(o,n,l,e.autoPad,e.group,i,u,r,s,a);let c=Object.assign({},e);return Object.assign(c,{kernelShape:n,pads:i,outputPadding:s,outputShape:a,dilations:l,strides:u}),c},z0=e=>{let t=Io(e),n=e.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,l=e.strides,u=e.wIsConst(),c=e.outputPadding,d=e.outputShape;return{autoPad:r,format:n,dilations:i,group:a,kernelShape:s,outputPadding:c,outputShape:d,pads:o,strides:l,wIsConst:u,...t,cacheKey:`${e.format};${t.activation};`}},Sd=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],r=e[1].dims[0];if(n!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},js=(e,t,n,r)=>{let i=e.kernelCustomData.wT??e.compute(rt(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(M0(a,n,r),{inputs:a})},kd=(e,t)=>{let n=t.format==="NHWC",r=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&r.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let l=t.outputPadding;l=[0].concat(l);let u=Vs({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:l},r);js(e,r,u,c=>n?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},A0=(e,t)=>{if(Sd(e.inputs,t),e.inputs[0].dims.length===3)kd(e,t);else{let n=Vs(t,e.inputs);js(e,e.inputs,n)}}}),Td,C0,O0,z2=J(()=>{fe(),pe(),Pe(),me(),Td=(e,t,n,r)=>{let i=F.size(t),a=t.length,s=X("input",e,a),o=ue("output",e,a),l=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),u=F.normalizeAxis(l,a),c=d=>{let f=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,p=le("uniforms.input_shape","uniforms.axis",a),h=r.reverse?f+(r.exclusive?" + 1":""):"0",m=r.reverse?p:f+(r.exclusive?"":" + 1");return`
                ${d.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${d.mainStart()}
                  ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${h};
                  let last : i32 = ${m};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:r.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:u},...ce(t,t)]}),getShaderSource:c}},C0=(e,t)=>{let n=e.inputs[0].dims,r=e.inputs[0].dataType,i=e.inputs[1];e.compute(Td(r,n,i,t),{inputs:[0]})},O0=e=>{let t=e.exclusive===1,n=e.reverse===1;return ke({exclusive:t,reverse:n})}}),Ed,Id,Md,R0,N0,A2=J(()=>{fe(),pe(),Pe(),me(),Ed=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Id=(e,t,n,r)=>{let i=[];i.push(`fn perm(i: ${r.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let a=0;a<t;++a)i.push(n.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},Md=(e,t)=>{let n,r,i,a,s,o,l=t.format==="NHWC",u=t.blocksize,c=t.mode==="DCR";l?([n,r,i,a]=e.dims,s=c?[n,r,i,u,u,a/u**2]:[n,r,i,a/u**2,u,u],o=c?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,r,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=c?[n,u,u,a/u**2,r,i]:[n,a/u**2,u,u,r,i],o=c?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let d=e.reshape(s),f=d.dims.length,p=e.dataType,h=X("a",p,f),m=ue("output",p,f),y=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(h,m)}

  ${Id(o,f,h,m)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${m.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${m.setByOffset("global_idx",h.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let $=l?[n,r*u,i*u,a/u**2]:[n,a/u**2,r*u,i*u],_=F.size($),v=d.dims,S=F.sortBasedOnPerm(v,o);return{outputs:[{dims:$,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ce(v,S)]}},getShaderSource:y}},R0=(e,t)=>{Ed(e.inputs),e.compute(Md(e.inputs[0],t))},N0=e=>ke({blocksize:e.blocksize,mode:e.mode,format:e.format})}),pi,hr,Hs,zd,Ad,Cd,Od,Ks,Rd,B0,D0,C2=J(()=>{fe(),pe(),Pe(),me(),pi="[a-zA-Z]|\\.\\.\\.",hr="("+pi+")+",Hs="^"+hr+"$",zd="("+hr+",)*"+hr,Ad="^"+zd+"$",Cd=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},Od=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,r]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(Ad)))throw new Error("Invalid LHS term");if(n.split(",").forEach((i,a)=>{let s=e[a].dims.slice();if(!i.match(RegExp(Hs)))throw new Error("Invalid LHS term");let o=this.processTerm(i,!0,s,a);this.lhs.push(o)}),r==="")r+=[...this.symbolToInfo.entries()].filter(([i,a])=>a.count===1||i==="...").map(([i])=>i).join("");else if(!r.match(RegExp(hr)))throw new Error("Invalid RHS");r.match(RegExp(pi,"g"))?.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(i);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(e,t,n){let r=this.symbolToInfo.get(e);if(r!==void 0){if(r.dimValue!==t&&r.count!==1)throw new Error("Dimension mismatch");r.count++,r.inputIndices.push(n)}else r={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,r)}processTerm(e,t,n,r=-1){let i=n.length,a=!1,s=[],o=0;if(!e.match(RegExp(Hs))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(pi,"g")),u=new Cd(r);return l?.forEach((c,d)=>{if(c==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let f=i-l.length+1;if(f<0)throw new Error("Ellipsis out of bounds");if(s=n.slice(o,o+f),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let p=0;p<s.length;p++){let h=String.fromCharCode(48+p);u.addSymbol(h,d+p),this.addSymbol(h,n[o++],r)}}else u.addSymbol(c,d+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(c,n[o++],r)}),u}},Ks=e=>e+"_max",Rd=(e,t,n,r)=>{let i=e.map(u=>u.length).map((u,c)=>X(`input${c}`,t,u)),a=F.size(r),s=ue("output",t,r.length),o=[...n.symbolToInfo.keys()].filter(u=>!n.rhs.symbolToIndices.has(u)),l=u=>{let c=[],d="var prod = 1.0;",f="var sum = 0.0;",p="sum += prod;",h=[],m=[],y=[],b=[],$=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((v,S)=>{if(n.rhs.symbolToIndices.has(S)){let M=n.rhs.symbolToIndices.get(S)?.[0];M!==void 0&&n.lhs.forEach((E,x)=>{if(v.inputIndices.includes(x)){let z=E.symbolToIndices.get(S);if(z===void 0)throw new Error("Invalid symbol error");z.forEach(A=>{c.push(`${i[x].indicesSet(`input${x}Indices`,A,s.indicesGet("outputIndices",M))}`)})}})}else n.lhs.forEach((M,E)=>{if(v.inputIndices.includes(E)){let x=M.symbolToIndices.get(S);if(x===void 0)throw new Error("Invalid symbol error");x.forEach(z=>{h.push(`${i[E].indicesSet(`input${E}Indices`,z,`${S}`)}`)}),b.push(`prod *= ${i[E].getByIndices(`input${E}Indices`)};`)}}),m.push(`for(var ${S}: u32 = 0; ${S} < uniforms.${Ks(S)}; ${S}++) {`),y.push("}")});let _=$?[...c,`let sum = ${i.map((v,S)=>v.getByIndices(`input${S}Indices`)).join(" * ")};`]:[...c,f,...m,...h,d,...b,p,...y];return`
            ${u.registerUniforms(o.map(v=>({name:`${Ks(v)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${u.mainStart()}
            ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((v,S)=>`var input${S}Indices: ${i[S].type.indices};`).join(`
`)}
            ${_.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let u=o.filter(d=>n.symbolToInfo.has(d)).map(d=>({type:12,data:n.symbolToInfo.get(d)?.dimValue||0}));u.push({type:12,data:a});let c=e.map((d,f)=>[...ce(d)]).reduce((d,f)=>d.concat(f),u);return c.push(...ce(r)),{outputs:[{dims:r,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}},getShaderSource:l}},B0=(e,t)=>{let n=new Od(e.inputs,t.equation),r=n.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(Rd(i,e.inputs[0].dataType,n,r))},D0=e=>{let t=e.equation.replace(/\s+/g,"");return ke({equation:t})}}),Nd,Xs,Bd,Dd,P0,O2=J(()=>{fe(),pe(),me(),Nd=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=n.length<t.length?0:n.length-t.length,i=t.length<n.length?0:t.length-n.length;for(;r<n.length&&i<t.length;++r,++i)if(n[r]!==t[i]&&n[r]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Xs=(e,t)=>{let n=e.length-t.length,r=[];for(let i=0;i<n;++i)r.push(e[i]);for(let i=0;i<t.length;++i)r.push(t[i]===1?e[i+n]:t[i]);return r},Bd=(e,t)=>e.length>t.length?Xs(e,t):Xs(t,e),Dd=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),r=Bd(t,n),i=e[0].dataType,a=i===9||F.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||r.length>0&&r[r.length-1]%4===0?4:1,l=Math.ceil(F.size(r)/o),u=d=>{let f=X("input",i,t.length,s),p=ue("output",i,r.length,o),h;if(i===9){let m=(y,b,$="")=>`
          let outputIndices${b} = ${p.offsetToIndices(`outputOffset + ${b}u`)};
          let offset${b} = ${f.broadcastedIndicesToOffset(`outputIndices${b}`,p)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${y}[${b}] = ${$}(${f.getByOffset(`index${b}`)}[component${b}]);
        `;h=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${m("data",0,"u32")}
        ${m("data",1,"u32")}
        ${m("data",2,"u32")}
        ${m("data",3,"u32")}
        ${p.setByOffset("global_idx","data")}
      }`}else h=`
        let outputIndices = ${p.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${f.broadcastedIndicesToOffset("outputIndices",p)};
        let data = ${p.type.value}(${f.getByOffset(`inputOffset / ${s}`)});
        ${p.setByOffset("global_idx","data")}
      }`;return`
    ${d.registerUniform("vec_size","u32").declareVariables(f,p)}
    ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${h}`},c=[{type:12,data:l},...ce(t,r)];return{name:"Expand",shaderCache:{hint:`${r.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:u,getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c})}},P0=e=>{Nd(e.inputs),e.compute(Dd(e.inputs),{inputs:[0]})}}),Pd,U0,R2=J(()=>{fe(),pe(),me(),Eo(),Pd=e=>{let t=e[0].dataType,n=F.size(e[0].dims),r=F.size(e[1].dims),i=r%4===0,a=s=>{let o=X("x",t,[1],4),l=X("bias",t,[1],4),u=ue("y",t,[1],4),c=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],d=p=>`
      let bias${p}_offset: u32 = (global_idx * 4 + ${p}) % uniforms.bias_size;
      let bias${p} = ${l.getByOffset(`bias${p}_offset / 4`)}[bias${p}_offset % 4];`,f=i?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${d(0)}${d(1)}${d(2)}${d(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(c).declareVariables(o,l,u)}

    ${Na(He(t))}

    ${s.mainStart(Yn)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${f}
      let x_in = x + bias;
      ${u.setByOffset("global_idx",Ba("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(n/Yn/4)}})}},U0=e=>{e.inputs.length<2||F.size(e.inputs[1].dims)===0?s0(e):e.compute(Pd(e.inputs))}}),Ud,Ld,L0,q0,N2=J(()=>{fe(),pe(),Pe(),me(),Ud=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Ld=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=F.normalizeAxis(t.axis,i),s=n.slice(0);s.splice(a,1,...r);let o=n[a],l=e[0].dataType===9?4:1,u=Math.ceil(F.size(s)/l),c=[{type:12,data:u},{type:6,data:o},{type:12,data:a},...ce(e[0].dims,e[1].dims,s)],d=f=>{let p=X("data",e[0].dataType,e[0].dims.length,l),h=X("inputIndices",e[1].dataType,e[1].dims.length),m=ue("output",e[0].dataType,s.length,l),y=$=>{let _=r.length,v=`var indicesIndices${$}  = ${h.type.indices}(0);`;for(let S=0;S<_;S++)v+=`${_>1?`indicesIndices${$}[${S}]`:`indicesIndices${$}`} = ${s.length>1?`outputIndices${$}[uniforms.axis + ${S}]`:`outputIndices${$}`};`;v+=`
          var idx${$} = ${h.getByIndices(`indicesIndices${$}`)};
          if (idx${$} < 0) {
            idx${$} = idx${$} + uniforms.axisDimLimit;
          }
          var dataIndices${$} : ${p.type.indices};
        `;for(let S=0,M=0;S<i;S++)S===a?(v+=`${i>1?`dataIndices${$}[${S}]`:`dataIndices${$}`} = u32(idx${$});`,M+=_):(v+=`${i>1?`dataIndices${$}[${S}]`:`dataIndices${$}`} = ${s.length>1?`outputIndices${$}[${M}]`:`outputIndices${$}`};`,M++);return v},b;if(e[0].dataType===9){let $=(_,v,S="")=>`
          let outputIndices${v} = ${m.offsetToIndices(`outputOffset + ${v}u`)};
          ${y(v)};
          let offset${v} = ${p.indicesToOffset(`dataIndices${v}`)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${_}[${v}] = ${S}(${p.getByOffset(`index${v}`)}[component${v}]);
        `;b=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${$("value",0,"u32")}
        ${$("value",1,"u32")}
        ${$("value",2,"u32")}
        ${$("value",3,"u32")}
        ${m.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${m.offsetToIndices("global_idx")};
      ${y("")};
      let value = ${p.getByIndices("dataIndices")};
      ${m.setByOffset("global_idx","value")};
      `;return`
      ${f.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(p,h,m)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:d}},L0=e=>ke({axis:e.axis}),q0=(e,t)=>{let n=e.inputs;Ud(n),e.compute(Ld(e.inputs,t))}}),qd,F0,W0,B2=J(()=>{fe(),pe(),me(),qd=(e,t,n,r,i,a,s,o,l)=>{let u=[{type:12,data:a},{type:12,data:r},{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:12,data:o},{type:12,data:l}],c=[a];u.push(...ce(t.dims,c));let d=f=>{let p=X("indices_data",t.dataType,t.dims.length),h=ue("input_slice_offsets_data",12,1,1),m=[p,h],y=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${f.registerUniforms(y).declareVariables(...m)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${n.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:u}),getShaderSource:d},{inputs:[t],outputs:[-1]})[0]},F0=(e,t)=>{let n=e.inputs,r=n[0].dims,i=n[0].dataType,a=n[1].dims,s=a[a.length-1],o=F.sizeToDimension(a,a.length-1),l=F.sizeFromDimension(r,t.batchDims+s),u=F.sizeToDimension(r,t.batchDims),c=F.sizeFromDimension(r,t.batchDims),d=o/u,f=new Array(s),p=l;for(let v=0;v<s;++v)f[s-1-v]=p,p*=r[t.batchDims+s-1-v];let h=qd(e,n[1],f,t.batchDims,r,o,d,c,s),m=t.batchDims+s;if(m>r.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let y=a.slice(0,-1).concat(r.slice(m)),b=F.size(y),$=[{type:12,data:b},{type:12,data:l},...ce(n[0].dims,h.dims,y)],_=v=>{let S=X("data",n[0].dataType,n[0].dims.length),M=X("slice_offsets",12,h.dims.length),E=ue("output",n[0].dataType,y.length);return`
          ${v.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(S,M,E)}
            ${v.mainStart()}
            ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:y,dataType:i}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:$}),getShaderSource:_},{inputs:[n[0],h]})},W0=e=>({batchDims:e.batch_dims,cacheKey:""})}),Fd,Wd,G0,V0,D2=J(()=>{fe(),pe(),Pe(),me(),Fd=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=F.normalizeAxis(t.quantizeAxis,e[0].dims.length),r=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,l)=>l===n?Math.ceil(o/r)===a.dims[l]:o===a.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,l)=>o===a.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Wd=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n.length,a=F.normalizeAxis(t.gatherAxis,i),s=F.normalizeAxis(t.quantizeAxis,i),o=n.slice(0);o.splice(a,1,...r);let l=F.size(o),u=e[2].dataType,c=e[0].dataType===22,d=[{type:12,data:l},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ce(...e.map((p,h)=>p.dims),o)],f=p=>{let h=X("data",e[0].dataType,e[0].dims.length),m=X("inputIndices",e[1].dataType,e[1].dims.length),y=X("scales",e[2].dataType,e[2].dims.length),b=e.length>3?X("zeroPoint",e[3].dataType,e[3].dims.length):void 0,$=ue("output",u,o.length),_=[h,m,y];b&&_.push(b);let v=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${p.registerUniforms(v).declareVariables(..._,$)}
        ${p.mainStart()}
        let output_indices = ${$.offsetToIndices("global_idx")};
        var indices_indices = ${m.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${$.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${m.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${$.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${h.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${$.indicesGet("output_indices","i")};
          ${h.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${m.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[a]};
        }
        ${h.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${$.indicesGet("output_indices",`i + ${r.length} - 1`)};
          ${h.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${h.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${h.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${y.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${y.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${y.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${He(u)}(quantized_data - zero_point) * scale;
        ${$.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((p,h)=>h!==1).map(p=>p.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(p,h)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:u}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:f}},G0=(e,t)=>{let n=e.inputs;Fd(n,t),e.compute(Wd(e.inputs,t))},V0=e=>ke({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Gd,Vd,j0,H0,P2=J(()=>{fe(),pe(),Pe(),me(),Gd=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Vd=(e,t)=>{let n=e[0].dims,r=e[0].dataType,i=n.length,a=e[1].dims,s=e[1].dataType,o=F.normalizeAxis(t.axis,i),l=n[o],u=a.slice(0),c=F.size(u),d=X("input",r,i),f=X("indicesInput",s,a.length),p=ue("output",r,u.length),h=[{type:12,data:c},{type:6,data:l},{type:12,data:o}];return h.push(...ce(n,a,u)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:m=>`
      ${m.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(d,f,p)}
      ${m.mainStart()}
      ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${p.offsetToIndices("global_idx")};

      var idx = ${f.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${d.type.indices}(outputIndices);
      ${d.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${d.getByIndices("inputIndices")};

      ${p.setByOffset("global_idx","value")};
  }`}},j0=e=>ke({axis:e.axis}),H0=(e,t)=>{let n=e.inputs;Gd(n),e.compute(Vd(e.inputs,t))}}),jd,Hd,K0,X0,U2=J(()=>{fe(),pe(),me(),jd=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Hd=(e,t)=>{let n=e[0].dims.slice(),r=e[1].dims.slice(),[i,a,s]=jp.getShapeOfGemmResult(n,t.transA,r,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let l=16,u=Math.ceil(a/l),c=Math.ceil(i/l),d=!0,f=F.size(o),p=[{type:12,data:d?u:f},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],h=["type","type"];e.length===3&&(p.push(...ce(e[2].dims)),h.push("rank")),p.push(...ce(o));let m=b=>{let $="";t.transA&&t.transB?$="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?$="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?$="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&($="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let _=t.alpha===1?"":"value *= uniforms.alpha;",v=X("a",e[0].dataType,e[0].dims),S=X("b",e[1].dataType,e[1].dims),M=v.type.value,E=null,x=[v,S];e.length===3&&(E=X("c",e[2].dataType,e[2].dims.length),x.push(E));let z=ue("output",e[0].dataType,o.length);x.push(z);let A=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${b.registerUniforms(A).declareVariables(...x)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${M}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${_}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",z)}; value += ${M}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},y=b=>{let $=X("a",e[0].dataType,e[0].dims),_=X("b",e[1].dataType,e[1].dims),v=null,S=[$,_];e.length===3&&(v=X("c",e[2].dataType,e[2].dims.length),S.push(v));let M=ue("output",e[0].dataType,o.length);S.push(M);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],x="",z="";t.transA&&t.transB?(z=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(z=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(z=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(z=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let A=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${b.registerUniforms(E).declareVariables(...S)}
  var<workgroup> tile_a: array<array<${$.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${_.type.storage}, ${l}>, ${l}>;
  ${b.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${M.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${z}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${x}
      }
      workgroupBarrier();
    }

    ${A}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${v!=null?`let cOffset = ${v.broadcastedIndicesToOffset("vec2(m, n)",M)}; value += ${M.type.value}(uniforms.beta) * ${v.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return d?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:u*c},programUniforms:p}),getShaderSource:y}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:p}),getShaderSource:m}},K0=e=>{let t=e.transA,n=e.transB,r=e.alpha,i=e.beta;return{transA:t,transB:n,alpha:r,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},X0=(e,t)=>{jd(e.inputs),e.compute(Hd(e.inputs,t))}}),Mt,Nt,dn,fn,Kd,Xd,Yd,Zd,Qd,Jd,ef,tf,Y0,Z0,L2=J(()=>{fe(),pe(),Pe(),me(),[Mt,Nt,dn,fn]=[0,1,2,3],Kd=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Xd=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Yd=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Zd=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Qd=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Jd=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${Mt}] = batch;
     indices[${Nt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${dn}] = u32(r);
            indices[${fn}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${dn}] = u32(clamp(r, 0, H - 1));
          indices[${fn}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${dn}] = gs_reflect(r, border[1], border[3]);
          indices[${fn}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,ef=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${Mt}], indices[${Nt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${Mt}], indices[${Nt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${Mt}], indices[${Nt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${Mt}], indices[${Nt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${Mt}], indices[${Nt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${Mt}], indices[${Nt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,tf=(e,t)=>{let n=X("x",e[0].dataType,e[0].dims.length),r=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=X("grid",e[1].dataType,r.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[Mt,Nt,dn,fn]=[0,3,1,2]);let s=ue("output",e[0].dataType,a.length),o=n.type.value,l=F.size(a),u=[{type:12,data:l},...ce(e[0].dims,r,a)],c=d=>`
  ${d.registerUniform("output_size","u32").declareVariables(n,i,s)}
  ${Xd}
  ${Yd(o)}
  ${Zd(t)}
  ${Qd(t)}
  ${Jd(n,o,t)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${dn}]);
      let W_in = i32(uniforms.x_shape[${fn}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${Mt}], indices[${dn}], indices[${fn}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${ef(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:d=>{let f=F.size(a);return{outputs:[{dims:a,dataType:d[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:u}},getShaderSource:c}},Y0=(e,t)=>{Kd(e.inputs),e.compute(tf(e.inputs,t))},Z0=e=>ke({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Ke,nf,Q0,Ys,rf,Tr,J0,eg=J(()=>{fe(),pe(),Pe(),xo(),To(),me(),sn(),Ke=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,nf=(e,t)=>{let n=e[0],r=Ke(e,1),i=Ke(e,2),a=Ke(e,3),s=Ke(e,4),o=Ke(e,5),l=Ke(e,6),u=Ke(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=n.dims[0],d=n.dims[1],f=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],p=d,h=0,m=0,y=Math.floor(f/t.numHeads);if(l&&u&&F.size(l.dims)&&F.size(u.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==c||l.dims[1]!==t.numHeads||l.dims[3]!==y)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[0]!==c||u.dims[1]!==t.numHeads||u.dims[3]!==y)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==u.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(u.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=l.dims[2],m=l.dims[2]}else if(l&&F.size(l.dims)||u&&F.size(u.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(r&&F.size(r.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(r.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,p=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,p=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,p=r.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(a&&F.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(r&&r.dims.length===5&&r.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let $=h+p,_=0;if(s&&F.size(s.dims)>0){_=8;let E=s.dims;throw E.length===1?E[0]===c?_=1:E[0]===3*c+2&&(_=3):E.length===2&&E[0]===c&&E[1]===$&&(_=5),_===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let v=!1,S=f;if(i&&F.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(p!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=i.dims[2]}else{if(p!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');S=i.dims[1]*i.dims[3],v=!0}}let M=!1;if(s&&F.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&F.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==c||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==$)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:c,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:p,totalSequenceLength:$,maxSequenceLength:m,inputHiddenSize:0,hiddenSize:f,vHiddenSize:S,headSize:y,vHeadSize:Math.floor(S/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:M,passPastInKv:v,qkvFormat:b}},Q0=e=>ke({...e}),Ys=ke({perm:[0,2,1,3]}),rf=(e,t,n,r,i,a,s)=>{let o=[r,i,a],l=F.size(o),u=[{type:12,data:l},{type:12,data:s},{type:12,data:a}],c=d=>{let f=ue("qkv_with_bias",t.dataType,o),p=X("qkv",t.dataType,o),h=X("bias",n.dataType,o),m=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${d.registerUniforms(m).declareVariables(p,h,f)}
  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:c},{inputs:[t,n],outputs:[-1]})[0]},Tr=(e,t,n,r,i,a,s,o)=>{let l=a;if(s&&F.size(s.dims)>0){if(r===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=rf(e,a,s,t,r,n*i,o),l=l.reshape([t,r,n,i]),n===1||r===1?l:e.compute(rt(l,Ys.perm),{inputs:[l],outputs:[-1]})[0]}else return a.dims.length===3&&(l=a.reshape([t,r,n,i])),n===1||r===1?l:e.compute(rt(l,Ys.perm),{inputs:[l],outputs:[-1]})[0]},J0=(e,t)=>{let n=nf(e.inputs,t),r=e.inputs[0],i=Ke(e.inputs,1),a=Ke(e.inputs,2),s=Ke(e.inputs,3),o=Ke(e.inputs,4),l=Ke(e.inputs,5),u=Ke(e.inputs,6),c=Ke(e.inputs,7);if(r.dims.length===5)throw new Error("Packed QKV is not implemented");if(i?.dims.length===5)throw new Error("Packed KV is not implemented");let d=i&&a&&i.dims.length===4&&a.dims.length===4,f=Tr(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,r,s,0);if(d)return Ur(e,f,i,a,o,void 0,u,c,l,n);if(!i||!a)throw new Error("key and value must be provided");let p=Tr(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,i,s,n.hiddenSize),h=Tr(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,a,s,2*n.hiddenSize);Ur(e,f,p,h,o,void 0,u,c,l,n)}}),sf,af,of,uf,qa,tg,ng,rg=J(()=>{fe(),pe(),Pe(),me(),sf=e=>{if(!e||e.length<1)throw new Error("too few inputs")},af=(e,t)=>{let n=[],r=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>n.push(Number(i))),r=n.length),ke({numOutputs:r,axis:t.axis,splitSizes:n})},of=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${le("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,uf=e=>{let t=e.length,n=[];for(let r=0;r<t;++r){let i=e[r].setByIndices("indices","input[global_idx]");t===1?n.push(i):r===0?n.push(`if (output_number == ${r}u) { ${i} }`):r===t-1?n.push(`else { ${i} }`):n.push(`else if (output_number == ${r}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},qa=(e,t)=>{let n=e[0].dims,r=F.size(n),i=e[0].dataType,a=F.normalizeAxis(t.axis,n.length),s=new Array(t.numOutputs),o=X("input",i,n.length),l=new Array(t.numOutputs),u=[],c=[],d=0,f=[{type:12,data:r}];for(let h=0;h<t.numOutputs;h++){d+=t.splitSizes[h],l[h]=d;let m=n.slice();m[a]=t.splitSizes[h],c.push(m),s[h]=ue(`output${h}`,i,m.length),u.push({dims:c[h],dataType:e[0].dataType})}f.push({type:12,data:l},...ce(n,...c));let p=h=>`
  ${h.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(o,...s)}
  ${of(l.length)}
  ${uf(s)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${le("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:u,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:f})}},tg=(e,t)=>{sf(e.inputs);let n=e.inputs.length===1?t:af(e.inputs,t);e.compute(qa(e.inputs,n),{inputs:[0]})},ng=e=>{let t=e.axis,n=e.splitSizes,r=e.numOutputs<0?n.length:e.numOutputs;if(r!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return ke({axis:t,numOutputs:r,splitSizes:n})}}),lf,qi,ig,sg=J(()=>{fe(),pe(),Pe(),me(),lf=(e,t)=>{let[n,r,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!F.areEqual(r.dims,[])&&!F.areEqual(r.dims,[1])&&r.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!F.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=n.dims[0],u=n.dims[n.dims.length-2],c=i.dims[0],d=F.sizeFromDimension(n.dims,1)/u,f=o===0?i.dims[1]*2:d/s;if(o>f)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(r.dims.length===2){if(l!==r.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(u!==r.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(u>c)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(f/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},qi=(e,t)=>{let{interleaved:n,numHeads:r,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=F.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],u=o/l,c=e[2].dims[1],d=i===0?c*2:u/r,f=new Array(s,l,u/d,d-c),p=F.computeStrides(f),h=[{type:1,data:a},{type:12,data:f},{type:12,data:p},...e[0].dims.length===3?new Array({type:12,data:[o,u,d,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,d,l*d,1]}):[],...ce(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],m=y=>{let b=X("input",e[0].dataType,e[0].dims.length),$=X("position_ids",e[1].dataType,e[1].dims.length),_=X("cos_cache",e[2].dataType,e[2].dims.length),v=X("sin_cache",e[3].dataType,e[3].dims.length),S=ue("output",e[0].dataType,e[0].dims.length);return y.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:f.length},{name:"global_strides",type:"u32",length:p.length},{name:"input_output_strides",type:"u32",length:p.length}]),`
        ${y.declareVariables(b,$,_,v,S)}

        ${y.mainStart(Yn)}
          let half_rotary_emb_dim = uniforms.${_.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${$.broadcastedIndicesToOffset("bsnh.xy",ue("",$.type.tensor,2))};
            let position_id =
                u32(${$.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${b.getByOffset("i")} * ${_.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${v.get("position_id","bsnh[3]")};
            ${S.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${v.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${_.get("position_id","bsnh[3]")};
            ${S.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${S.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ke({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(f)/Yn)},programUniforms:h})}},ig=(e,t)=>{lf(e.inputs,t),e.compute(qi(e.inputs,t))}}),cf,df,Zs,ff,ag,q2=J(()=>{Pe(),fe(),To(),eg(),rg(),sn(),sg(),me(),cf=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],r=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,l=n.dims[0],u=n.dims[1],c=n.dims.length===3?o?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],d=u,f=0,p=!r||r.dims.length===0,h=Math.floor(p?c/(t.numHeads+2*t.kvNumHeads):c/t.numHeads);p&&(c=h*t.numHeads);let m=a&&a.dims.length!==0,y=s&&s.dims.length!==0;if(m&&a.dims.length===4&&a.dims[0]===l&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===h)throw new Error("BSNH pastKey/pastValue is not supported");if(m&&y){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');f=a.dims[2]}else if(m||y)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b=1;if(r&&r.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(n.dims[2]%r.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');d=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==t.numHeads||r.dims[3]!==2||r.dims[4]!==h)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');d=r.dims[1]}else{if(r.dims[1]!==t.numHeads||r.dims[3]!==h)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');d=r.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}let $=0,_=!1,v=t.kvNumHeads?h*t.kvNumHeads:c;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(d!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');v=i.dims[2]}else{if(d!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');v=i.dims[1]*i.dims[3],_=!0}}let S=e.length>4?e[5]:void 0;if(S){if(S.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let M=S.dims.reduce((E,x)=>E*x,1);if(M!==l)throw new Error(`seqlens_k must have batch_size (${l}) elements, got ${M}.`);for(let E=0;E<S.dims.length;E++)if(S.dims[E]!==1&&S.dims[E]!==l)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${l}), got dims[${E}] = ${S.dims[E]}.`)}return{batchSize:l,sequenceLength:u,pastSequenceLength:f,kvSequenceLength:d,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:c,vHiddenSize:v,headSize:h,vHeadSize:Math.floor(v/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:$,scale:t.scale,broadcastResPosBias:!1,passPastInKv:_,qkvFormat:b}},df=ke({perm:[0,2,1,3]}),Zs=(e,t,n)=>{let r=t,i=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(r=t.reshape([n.batchSize,n.kvSequenceLength,i,n.headSize]),r=e.compute(rt(r,df.perm),{inputs:[r],outputs:[-1]})[0]),r},ff=(e,t,n,r)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,l=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],u=c=>{let d=X("seq_lens",n.dataType,n.dims),f=X("total_seq_lens",r.dataType,r.dims),p=ue("pos_ids",i,s),h=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${c.registerUniforms(h).declareVariables(d,f,p)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${f.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${d.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${p.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${p.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${p.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l}),getShaderSource:u}},ag=(e,t)=>{let n=cf(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let r=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,u=e.inputs.length>5?e.inputs[6]:void 0,c=n.kvNumHeads?n.kvNumHeads:n.numHeads,d=ke({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,c*n.headSize,c*n.headSize]}),[f,p,h]=!i&&!a?e.compute(qa([r],d),{inputs:[r],outputs:[-1,-1,-1]}):[r,i,a],m,y;if(t.doRotary){let v=e.compute(ff(n.batchSize,n.sequenceLength,l,u),{inputs:[l,u],outputs:[-1]})[0],S=e.inputs[7],M=e.inputs[8],E=ke({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),x=[f,v,S,M],z=[-1];m=e.compute(qi(x,E),{inputs:x,outputs:z})[0],x.splice(0,1,p);let A=ke({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});y=e.compute(qi(x,A),{inputs:x,outputs:z})[0]}let b=Tr(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?m:f,void 0,0),$=Zs(e,t.doRotary?y:p,n),_=Zs(e,h,n);Ur(e,b,$,_,void 0,void 0,s,o,void 0,n,l,u)}}),Qs,hf,pf,og,F2=J(()=>{fe(),pe(),sn(),me(),Qs=(e,t,n,r,i,a,s,o)=>{let l=Be(a),u=l===1?"f32":`vec${l}f`,c=l===1?"vec2f":`mat2x${l}f`,d=i*s,f=64;d===1&&(f=256);let p=[i,s,a/l],h=[i,s,2],m=["rank","type","type"],y=[];y.push(...ce(p,h));let b=$=>{let _=X("x",t.dataType,3,l),v=X("scale",n.dataType,n.dims),S=X("bias",r.dataType,r.dims),M=ue("output",1,3,2),E=[_,v,S,M];return`
  var<workgroup> workgroup_shared : array<${c}, ${f}>;
  const workgroup_size = ${f}u;
  ${$.declareVariables(...E)}
  ${$.mainStart(f)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${u}(0);
    var squared_sum = ${u}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${u}(${_.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${c}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${rn("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${rn("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${o};${f}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:h,dataType:1}],dispatchGroup:{x:d},programUniforms:y}),getShaderSource:b},{inputs:[t,n,r],outputs:[-1]})[0]},hf=(e,t,n)=>{let r=t[0].dims,i=r,a=2,s=r[0],o=r[1],l=F.sizeFromDimension(r,a),u=Be(l),c=F.size(i)/u,d=Qs(e,t[0],t[1],t[2],s,l,o,n.epsilon),f=[s,o,l/u],p=[s,o],h=["type","none"],m=y=>{let b=X("x",t[0].dataType,f.length,u),$=X("scale_shift",1,p.length,2),_=ue("output",t[0].dataType,f.length,u),v=[b,$,_];return`
  ${y.registerUniform("output_size","u32").declareVariables(...v)}
  ${y.mainStart()}
  ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${_.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${$.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${_.type.value}(scale_shift.x) + ${_.type.value}(scale_shift.y);
      ${_.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${u}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},...ce(f,p,f)]}),getShaderSource:m},{inputs:[t[0],d]})},pf=(e,t,n)=>{let r=t[0].dims,i=r,a=r[0],s=r[r.length-1],o=F.sizeFromDimension(r,1)/s,l=Be(s),u=F.size(i)/l,c=[{type:12,data:o},{type:12,data:Math.floor(s/l)}],d=["type","type"],f=!1,p=[0,r.length-1];for(let b=0;b<r.length-2;b++)f=f||r[b+1]!==1,p.push(b+1);f=f&&r[r.length-1]!==1;let h=f?e.compute(rt(e.inputs[0],p),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:r.length},(b,$)=>r[p[$]])),m=Qs(e,h,t[1],t[2],a,o,s,n.epsilon),y=b=>{let $=We(t[0].dataType),_=l===1?"vec2f":`mat${l}x2f`,v=E=>{let x=E===0?"x":"y",z=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${$}(${z}(scale.${x}))`;case 2:return`vec2<${$}>(${z}(scale[0].${x}, scale[1].${x}))`;case 4:return`vec4<${$}>(${z}(scale[0].${x}, scale[1].${x}, scale[2].${x}, scale[3].${x}))`;default:throw new Error(`Not supported compoents ${l}`)}},S=X("input",t[0].dataType,t[0].dims,l),M=ue("output",t[0].dataType,i,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${S.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${_}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${M.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${b.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${v(0)}, ${v(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:y},{inputs:[t[0],m]})},og=(e,t)=>{t.format==="NHWC"?pf(e,e.inputs,t):hf(e,e.inputs,t)}}),mf,gf,ug,W2=J(()=>{fe(),pe(),me(),mf=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},gf=(e,t,n)=>{let r=t.simplified,i=e[0].dims,a=e[1],s=!r&&e[2],o=i,l=F.normalizeAxis(t.axis,i.length),u=F.sizeToDimension(i,l),c=F.sizeFromDimension(i,l),d=F.size(a.dims),f=s?F.size(s.dims):0;if(d!==c||s&&f!==c)throw new Error(`Size of X.shape()[axis:] == ${c}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${d} and bias size of ${f}`);let p=[];for(let S=0;S<i.length;++S)S<l?p.push(i[S]):p.push(1);let h=Be(c),m=["type","type"],y=[{type:12,data:u},{type:1,data:c},{type:12,data:Math.floor(c/h)},{type:1,data:t.epsilon}];s&&m.push("type");let b=n>1,$=n>2,_=S=>{let M=We(e[0].dataType),E=[X("x",e[0].dataType,e[0].dims,h),X("scale",a.dataType,a.dims,h)];s&&E.push(X("bias",s.dataType,s.dims,h)),E.push(ue("output",e[0].dataType,o,h)),b&&E.push(ue("mean_data_output",1,p)),$&&E.push(ue("inv_std_output",1,p));let x=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${S.registerUniforms(x).declareVariables(...E)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ca("f32",h)};
    var mean_square_vector = ${Ca("f32",h)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Wn(M,h,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${rn("mean_vector",h)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${rn("mean_square_vector",h)} / uniforms.norm_size ${r?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Wn(M,h,"x[j + offset]")};
      let f32scale = ${Wn(M,h,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${r?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Wn(M,h,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${$?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},v=[{dims:o,dataType:e[0].dataType}];return b&&v.push({dims:p,dataType:1}),$&&v.push({dims:p,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${h};${n};${r}`,inputDependencies:m},getRunData:()=>({outputs:v,dispatchGroup:{x:Math.ceil(u/64)},programUniforms:y}),getShaderSource:_}},ug=(e,t)=>{mf(e.inputs),e.compute(gf(e.inputs,t,e.outputCount))}}),yf,lg,G2=J(()=>{pe(),Ao(),Co(),yf=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},lg=e=>{yf(e.inputs);let t=Xn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],r=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&r<8)e.compute(zo(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=F.size(e.inputs[0].dims.slice(0,-2)),s=F.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,r]),l=e.inputs[1].reshape([1,r,n]),u=[1,a,n],c=[o,l];e.compute(Li(c,{activation:""},t,u),{inputs:c})}else e.compute(Li(e.inputs,{activation:""},t))}}}),bf,wf,_f,cg,dg,V2=J(()=>{fe(),pe(),Pe(),me(),bf=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],r=n.dims.length;if(n.dims[r-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!F.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(F.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,u=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(F.size(l)!==u)throw new Error("zeroPoints input size error.")}},wf=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,s=t.n,o=n.slice(0,r-2),l=F.size(o),u=e[1].dims[2]/4,c=e[0].dataType,d=Be(t.k),f=Be(u),p=Be(s),h=o.concat([i,s]),m=i>1&&s/p%2===0?2:1,y=F.size(h)/p/m,b=64,$=[],_=[l,i,a/d],v=F.convertShape(e[1].dims).slice();v.splice(-1,1,u/f),$.push(...ce(_)),$.push(...ce(v)),$.push(...ce(e[2].dims)),e.length===4&&$.push(...ce(F.convertShape(e[3].dims)));let S=[l,i,s/p];$.push(...ce(S));let M=E=>{let x=_.length,z=X("a",e[0].dataType,x,d),A=X("b",12,v.length,f),N=X("scales",e[2].dataType,e[2].dims.length),R=[z,A,N],P=e.length===4?X("zero_points",12,e[3].dims.length):void 0;P&&R.push(P);let O=S.length,D=ue("output",e[0].dataType,O,p),V=We(e[0].dataType),Q=(()=>{switch(d){case 1:return`array<${V}, 8>`;case 2:return`mat4x2<${V}>`;case 4:return`mat2x4<${V}>`;default:throw new Error(`${d}-component is not supported.`)}})(),L=Math.floor(32/t.bits),G=Math.floor(L/8),U=()=>{let W="";for(let j=0;j<G;j++){let Y=j*t.bits*4,te=Y+t.bits;W+=`
          // reuse a data (pass ${j})
            var input_offset${j>0?j:""} = ${j===0?z.indicesToOffset(`${z.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${j>0?j:""}: ${Q};
            for (var j${j>0?j:""}: u32 = 0; j${j>0?j:""} < ${8/d}; j${j>0?j:""}++) {
              a_data${j>0?j:""}[j${j>0?j:""}] = ${z.getByOffset(`input_offset${j>0?j:""}`)};
              input_offset${j>0?j:""}++;
            }
          `;for(let ne=0;ne<p*m;ne++)W+=`
            b_value = ${f===1?`b${ne}_data`:`b${ne}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${j*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${Y}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${te}u) & b_mask);`}
            b_quantized_values = ${Q}(${Array.from({length:4},(se,Z)=>`${V}(b_value_lower[${Z}]), ${V}(b_value_upper[${Z}])`).join(", ")});
            b_dequantized_values = ${d===1?`${Q}(${Array.from({length:8},(se,Z)=>`(b_quantized_values[${Z}] - ${P?`zero_point${ne}`:"zero_point"}) * scale${ne}`).join(", ")});`:`(b_quantized_values - ${Q}(${Array(8).fill(`${P?`zero_point${ne}`:"zero_point"}`).join(",")})) * scale${ne};`};
            workgroup_shared[local_id.x * ${m} + ${Math.floor(ne/p)}]${p>1?`[${ne%p}]`:""} += ${Array.from({length:8/d},(se,Z)=>`${d===1?`a_data${j>0?j:""}[${Z}] * b_dequantized_values[${Z}]`:`dot(a_data${j>0?j:""}[${Z}], b_dequantized_values[${Z}])`}`).join(" + ")};
          `}return W},q=()=>{let W=`
            var col_index = col * ${p};
            ${P?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${V}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let j=0;j<p*m;j++)W+=`
            let scale${j} = ${N.getByOffset("col_index * nBlocksPerCol + block")};
            ${P?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${P.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${j} = ${V}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return W},ee=()=>{let W=`col_index = col * ${p};`;for(let j=0;j<p*m;j++)W+=`
            let b${j}_data = ${A.getByIndices(`${A.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return W+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${Q};
            var b_dequantized_values: ${Q};`,W};return`
        var<workgroup> workgroup_shared: array<${D.type.value}, ${m*b}>;
        ${E.declareVariables(...R,D)}
        ${E.mainStart([b,1,1])}
          let output_indices = ${D.offsetToIndices(`(global_idx / ${b}) * ${m}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/d};
            ${q()}
            for (var word: u32 = 0; word < ${u}; word += ${f}) {
              ${ee()}
              for (var i: u32 = 0; i < ${f}; i++) {
                ${U()}
                word_offset += ${L/d};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${m}) {
            var output_value: ${D.type.value} = ${D.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${m};
            }
            ${D.setByIndices(`${D.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${d};${f};${p};${m};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:c}],dispatchGroup:{x:y},programUniforms:$}),getShaderSource:M}},_f=(e,t)=>{let n=e[0].dims,r=n.length,i=n[r-2],a=t.k,s=t.n,o=n.slice(0,r-2),l=F.size(o),u=e[1].dims[2]/4,c=e[0].dataType,d=Be(t.k),f=Be(u),p=o.concat([i,s]),h=128,m=s%8===0?8:s%4===0?4:1,y=h/m,b=Math.floor(32/t.bits),$=y*f*b,_=$/d,v=$/t.blockSize,S=F.size(p)/m,M=[],E=[l,i,a/d],x=F.convertShape(e[1].dims).slice();x.splice(-1,1,u/f),M.push(...ce(E)),M.push(...ce(x)),M.push(...ce(e[2].dims)),e.length===4&&M.push(...ce(F.convertShape(e[3].dims)));let z=[l,i,s];M.push(...ce(z));let A=N=>{let R=E.length,P=X("a",e[0].dataType,R,d),O=X("b",12,x.length,f),D=X("scales",e[2].dataType,e[2].dims.length),V=[P,O,D],Q=e.length===4?X("zero_points",12,e[3].dims.length):void 0;Q&&V.push(Q);let L=z.length,G=ue("output",e[0].dataType,L),U=We(e[0].dataType),q=()=>{switch(d){case 1:return`
          let a_data0 = vec4<${U}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${U}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${U}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${U}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${d}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${P.type.value}, ${_}>;
        var<workgroup> inter_results: array<array<${G.type.value}, ${y}>, ${m}>;
        ${N.declareVariables(...V,G)}
        ${N.mainStart([y,m,1])}
          let output_indices = ${G.offsetToIndices(`workgroup_index * ${m}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${v} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${_};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${_}; a_offset += ${h})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${P.getByIndices(`${P.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${P.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${v} + local_id.x;
            ${Q?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${Q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${U}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${U}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${D.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${O.getByIndices(`${O.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/d};
            for (var i: u32 = 0; i < ${f}; i++) {
              let b_value = ${f===1?"b_data":"b_data[i]"};
              ${(()=>{let ee=Math.floor(b/8),W="";for(let j=0;j<ee;j++){let Y=j*t.bits*4,te=Y+t.bits;W+=`
              ${q()}
              {${t.bits===2?`
                let half_word = b_value >> ${j*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${Y}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${te}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${U}>(${Array.from({length:4},(ne,se)=>`${U}(b_value_lower[${se}]), ${U}(b_value_upper[${se}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${U}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ne,se)=>`${`dot(a_data${se}, b_dequantized_values[${se}])`}`).join(" + ")};
              }
              word_offset += ${8/d};`}return W})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${m}) {
            var output_value: ${G.type.value} = ${G.type.value}(0);
            for (var b = 0u; b < ${y}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${G.setByIndices(`${G.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${d};${f};${y};${m}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:p,dataType:c}],dispatchGroup:{x:S},programUniforms:M}),getShaderSource:A}},cg=(e,t)=>{bf(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(_f(e.inputs,t)):e.compute(wf(e.inputs,t))},dg=e=>ke(e)}),$f,vf,xf,Sf,kf,Tf,Ef,If,fg,j2=J(()=>{fe(),pe(),me(),$f=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},vf=(e,t,n)=>{let r="";for(let i=t-1;i>=0;--i)r+=`
            k = i32(${e.indicesGet("indices",i)}) - ${le("uniforms.pads",i,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${le("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${le("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},xf=(e,t,n)=>{let r="";for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet("indices",i)}) - ${le("uniforms.pads",i,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${le("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${le("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${le("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Sf=(e,t,n)=>{let r="";for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet("indices",i)}) - ${le("uniforms.pads",i,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${le("uniforms.x_shape",i,t)})) {
                  k = i32(${le("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${le("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},kf=(e,t,n)=>{let r="";for(let i=t-1;i>=0;--i)r+=`
                k = i32(${e.indicesGet("indices",i)}) - ${le("uniforms.pads",i,n)};
                if (k < 0)  {
                  k += i32(${le("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${le("uniforms.x_shape",i,t)})) {
                  k -= i32(${le("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${le("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},Tf=(e,t,n)=>{switch(n.mode){case 0:return vf(e,t,n.pads.length);case 1:return xf(e,t,n.pads.length);case 2:return Sf(e,t,n.pads.length);case 3:return kf(e,t,n.pads.length);default:throw new Error("Invalid mode")}},Ef=(e,t)=>{let n=F.padShape(e[0].dims.slice(),t.pads),r=e[0].dims,i=F.size(n),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ce(e[0].dims,n));let o=["rank"],l=u=>{let c=ue("output",e[0].dataType,n.length),d=X("x",e[0].dataType,r.length),f=d.type.value,p=Tf(c,r.length,t),h=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&h.push({name:"constant_value",type:s?f:"f32"}),`
            ${u.registerUniforms(h).declareVariables(d,c)}
            ${u.mainStart()}
            ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${c.offsetToIndices("global_idx")};

            var value = ${f}(0);
            ${p}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(n)/64)},programUniforms:a}),getShaderSource:l}},If=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),r=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let l=0;l<o.length;l++)a[Number(o[l])]=Number(n[l]),a[Number(o[l])+i]=Number(n[l+o.length])}else n.forEach((o,l)=>a[Number(l)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:r,pads:s}}else return t},fg=(e,t)=>{$f(e.inputs);let n=If(e.inputs,t);e.compute(Ef(e.inputs,n),{inputs:[0]})}}),pr,Js,ea,ta,na,Mf,zf,ra,ia,hg,pg,sa,mg,gg,aa,yg,bg,wg,_g,H2=J(()=>{ct(),fe(),pe(),me(),pr=e=>{if(Me.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Js=(e,t,n)=>{let r=t.format==="NHWC",i=e.dims.slice();r&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),l=a?t.dilations.slice():[],u=t.pads.slice();Pi.adjustPoolAttributes(n,i,s,o,l,u);let c=Pi.computePoolOutputShape(n,i,o,l,s,u,t.autoPad),d=Object.assign({},t);a?Object.assign(d,{kernelShape:s,strides:o,pads:u,dilations:l,cacheKey:t.cacheKey}):Object.assign(d,{kernelShape:s,strides:o,pads:u,cacheKey:t.cacheKey});let f=c.slice();return f.push(f.splice(1,1)[0]),[d,r?f:c]},ea=(e,t)=>{let n=t.format==="NHWC",r=F.size(e),i=F.size(t.kernelShape),a=[{type:12,data:r},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],u=t.pads[t.pads.length/2-1],c=t.pads[t.pads.length-1],d=!!(u+c);a.push({type:12,data:o},{type:12,data:l},{type:12,data:u},{type:12,data:c}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let f=!1;if(t.kernelShape.length===2){let p=t.kernelShape[t.kernelShape.length-2],h=t.strides[t.strides.length-2],m=t.pads[t.pads.length/2-2],y=t.pads[t.pads.length-2];f=!!(m+y),a.push({type:12,data:p},{type:12,data:h},{type:12,data:m},{type:12,data:y}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,d,f]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=F.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((u,c)=>u+c);return[a,s,!!l,!1,!1]}},ta=(e,t,n,r,i,a,s,o,l,u,c,d)=>{let f=i.format==="NHWC",p=t.type.value,h=ue("output",t.type.tensor,r);if(i.kernelShape.length<=2){let m="",y="",b="",$=n-(f?2:1);if(c?m=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${$}] < 0 || xIndices[${$}]
                      >= uniforms.x_shape[${$}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:m=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,i.kernelShape.length===2){let _=n-(f?3:2);d?y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${_}] < 0 || xIndices[${_}] >= uniforms.x_shape[${_}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var value = ${p}(${o});
              var pad = 0;
              ${y}
              ${m}
              ${b}
              ${s}

              output[global_idx] = value;
            }`}else{if(f)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let m=i.kernelShape.length,y=i.pads.length,b="";return u?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(l).declareVariables(t,h)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${h.offsetToIndices("global_idx")};
              var xIndices = ${h.offsetToIndices("global_idx")};

              var offsets: array<u32, ${m}>;

              var value = ${p}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${m-1}u; j++) {
                  offsets[j] = offset / ${le("uniforms.kernelStrides","j",m)};
                  offset -= offsets[j] * ${le("uniforms.kernelStrides","j",m)};
                }
                offsets[${m-1}] = offset;

                isPad = false;
                for (var j = ${n-m}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${le("uniforms.strides",`j - ${n-m}u`,m)}
                    + offsets[j - ${n-m}u] - ${le("uniforms.pads","j - 2u",y)};
                  ${b}
              }
              ${s}

              output[global_idx] = value;
            }`}},na=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Mf=e=>`${na(e)};${e.countIncludePad}`,zf=e=>`${na(e)};${e.storageOrder};${e.dilations}`,ra=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),ia=(e,t,n,r)=>{let[i,a]=Js(t,r,n),s=X("x",t.dataType,t.dims.length),o=s.type.value,l="value += x_val;",u="";i.countIncludePad?u+=`value /= ${o}(uniforms.kernelSize);`:u+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[c,d,f,p,h]=ea(a,i);c.push(...ce(t.dims,a));let m=["rank"];return{name:e,shaderCache:{hint:`${r.cacheKey};${f};${p};${h}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:c}),getShaderSource:y=>ta(y,s,t.dims.length,a.length,i,l,u,0,d,f,p,h)}},hg=e=>{let t=e.count_include_pad!==0,n=ra(e);if(n.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let r={countIncludePad:t,...n,cacheKey:""};return{...r,cacheKey:Mf(r)}},pg=(e,t)=>{pr(e.inputs),e.compute(ia("AveragePool",e.inputs[0],!1,t))},sa={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},mg=e=>{let t=e.format;return{format:t,...sa,cacheKey:t}},gg=(e,t)=>{pr(e.inputs),e.compute(ia("GlobalAveragePool",e.inputs[0],!0,t))},aa=(e,t,n,r)=>{let[i,a]=Js(t,r,n),s=`
      value = max(x_val, value);
    `,o="",l=X("x",t.dataType,t.dims.length),u=["rank"],[c,d,f,p,h]=ea(a,i);return c.push(...ce(t.dims,a)),{name:e,shaderCache:{hint:`${r.cacheKey};${f};${p};${h}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:c}),getShaderSource:m=>ta(m,l,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,d,f,p,h)}},yg=(e,t)=>{pr(e.inputs),e.compute(aa("MaxPool",e.inputs[0],!1,t))},bg=e=>{let t=e.storage_order,n=e.dilations,r=ra(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let i={storageOrder:t,dilations:n,...r,cacheKey:""};return{...i,cacheKey:zf(i)}},wg=e=>{let t=e.format;return{format:t,...sa,cacheKey:t}},_g=(e,t)=>{pr(e.inputs),e.compute(aa("GlobalMaxPool",e.inputs[0],!0,t))}}),Af,Cf,$g,vg,K2=J(()=>{fe(),pe(),Pe(),me(),Af=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,r)=>n===e[2].dims[r]).reduce((n,r)=>n&&r,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],r=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/r)||t.blockSize>Math.ceil(n/(r-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Cf=(e,t)=>{let n=F.normalizeAxis(t.axis,e[0].dims.length),r=e[0].dataType,i=r===3,a=e[0].dims,s=e[1].dataType,o=F.size(a),l=r===3||r===2,u=l?[Math.ceil(F.size(e[0].dims)/4)]:e[0].dims,c=e[1].dims,d=e.length>2?e[2]:void 0,f=d?l?[Math.ceil(F.size(d.dims)/4)]:d.dims:void 0,p=c.length===0||c.length===1&&c[0]===1,h=p===!1&&c.length===1,m=Be(o),y=p&&(!l||m===4),b=y?m:1,$=y&&!l?m:1,_=X("input",l?12:r,u.length,$),v=X("scale",s,c.length),S=d?X("zero_point",l?12:r,f.length):void 0,M=ue("output",s,a.length,b),E=[_,v];S&&E.push(S);let x=[u,c];d&&x.push(f);let z=[{type:12,data:o/b},{type:12,data:n},{type:12,data:t.blockSize},...ce(...x,a)],A=N=>{let R=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${N.registerUniforms(R).declareVariables(...E,M)}
      ${N.mainStart()}
          ${N.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${M.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${_.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${_.getByOffset("global_idx")};`};

          // Set scale input
          ${p?`let scale_value= ${v.getByOffset("0")}`:h?`
            let scale_index = ${M.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${v.getByOffset("scale_index")};`:`
            var scale_indices: ${v.type.indices} = output_indices;
            let index = ${v.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${v.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${v.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${S?p?l?`
                let zero_point_input = ${S.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${S.getByOffset("0")}`:h?l?`
                let zero_point_index = ${M.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${S.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${M.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${S.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${v.indicesToOffset("scale_indices")};
                let zero_point_input = ${S.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${S.getByIndices("scale_indices")};`:`let zero_point_value = ${l?i?"i32":"u32":_.type.value}(0);`};
      // Compute and write output
      ${M.setByOffset("global_idx",`${M.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:S?["rank","rank","rank"]:["rank","rank"]},getShaderSource:A,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/b/64),y:1,z:1},programUniforms:z})}},$g=(e,t)=>{Af(e.inputs,t),e.compute(Cf(e.inputs,t))},vg=e=>ke({axis:e.axis,blockSize:e.blockSize})}),Of,Rf,xg,X2=J(()=>{ct(),fe(),me(),Of=(e,t,n)=>{let r=e===t,i=e<t&&n<0,a=e>t&&n>0;if(r||i||a)throw new Error("Range these inputs' contents are invalid.")},Rf=(e,t,n,r)=>{let i=Math.abs(Math.ceil((t-e)/n)),a=[i],s=i,o=[{type:12,data:s},{type:r,data:e},{type:r,data:n},...ce(a)],l=u=>{let c=ue("output",r,a.length),d=c.type.value,f=[{name:"outputSize",type:"u32"},{name:"start",type:d},{name:"delta",type:d}];return`
        ${u.registerUniforms(f).declareVariables(c)}
        ${u.mainStart()}
        ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${d}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${r}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},xg=e=>{let t=0,n=0,r=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],r=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],r=e.inputs[2].getFloat32Array()[0]),Me.webgpu.validateInputContent&&Of(t,n,r),e.compute(Rf(t,n,r,e.inputs[0].dataType),{inputs:[]})}}),Nf,Bf,Sg,kg,Y2=J(()=>{fe(),pe(),Pe(),me(),Nf=(e,t,n,r)=>{if(e!=="none"&&r!=="i32"&&r!=="u32"&&r!=="f32")throw new Error(`Input ${r} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return r==="i32"||r==="u32"?`atomicAdd(&${t}, bitcast<${r}>(${n}));`:`
              ${i}bitcast<${r}>(oldValue) + (${n})${a}`;case"max":return r==="i32"||r==="u32"?`atomicMax(&${t}, bitcast<${r}>(${n}));`:`
                ${i}max(bitcast<f32>(oldValue), (${n}))${a}`;case"min":return r==="i32"||r==="u32"?`atomicMin(&${t}, bitcast<${r}>(${n}));`:`${i}min(bitcast<${r}>(oldValue), (${n}))${a}`;case"mul":return`${i}(bitcast<${r}>(oldValue) * (${n}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Bf=(e,t)=>{let n=e[0].dims,r=e[1].dims,i=n,a=1,s=Math.ceil(F.sizeToDimension(r,r.length-1)/a),o=r[r.length-1],l=F.sizeFromDimension(n,o),u=[{type:12,data:s},{type:12,data:o},{type:12,data:l},...ce(e[1].dims,e[2].dims,i)],c=d=>{let f=X("indices",e[1].dataType,e[1].dims.length),p=X("updates",e[2].dataType,e[2].dims.length,a),h=t.reduction!=="none"&&t.reduction!==""?Jp("output",e[0].dataType,i.length):ue("output",e[0].dataType,i.length,a);return`
      ${d.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(f,p,h)}
      ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Nf(t.reduction,"output[data_offset + i]","value",h.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:u}),getShaderSource:c}},Sg=e=>ke({reduction:e.reduction}),kg=(e,t)=>{e.compute(Bf(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Df,Pf,Uf,oa,Lf,qf,Ff,Wf,Gf,Vf,jf,Hf,ua,Kf,Xf,Yf,Zf,Qf,Tg,Eg,Z2=J(()=>{fe(),pe(),Pe(),me(),Df=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Pf=(e,t,n)=>{t.every(i=>i>=0&&i<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let r=new Array(n).fill(1);return t.forEach((i,a)=>r[i]=e[a]),r},Uf=(e,t,n,r,i,a)=>{let[s,o,l]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],u=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(c=>a.push(c));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(c=>r.push(c)),r.length!==0&&r.length!==u&&n>=18&&r.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Df(r,t),t.axes.length>0&&Pf(r,t.axes,u).forEach((c,d)=>r[d]=c)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(c=>i.push(Number(c))),i.length!==0&&i.length!==u&&n>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(r.length!==0&&r.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof r<"u"&&typeof i<"u"&&r.length>0&&i.length>u)throw new Error("Resize requires only of scales or sizes to be specified")},oa=(e,t,n,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${r}(big / (${n}));
  let fract = ${r}(big % (${n})) / ${r}(${n});
  return whole + fract;
`,Lf=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${oa("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${oa("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",qf=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Ff=(e,t,n)=>{let r=new Array(n).fill(0).concat(new Array(n).fill(1)),i=e.length===0?r:e.slice();return t.length>0?(t.forEach((a,s)=>{r[a]=i[s],r[s+n]=i[t.length+s]}),r):i},Wf=(e,t,n,r)=>{let i=[];if(n.length>0)if(r.length>0){if(e.forEach(a=>i.push(a)),Math.max(...r)>e.length)throw new Error("axes is out of bound");r.forEach((a,s)=>i[a]=n[s])}else n.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},Gf=(e,t,n)=>{let r=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return n.axes.length>0?(n.axes.forEach(a=>t[a]=r),n.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(r,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},Vf=(e,t,n,r,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${le("uniforms.scales","i",r)};
        var roi_low = ${le("uniforms.roi","i",i)};
        var roi_hi = ${le("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${le("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${le("uniforms.output_shape","i",n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,jf=(e,t,n,r,i,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${le("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${le("uniforms.roi","i",a)};
          var roi_hi = ${le("uniforms.roi",`i + ${n.length}`,a)};
          var input_shape_i = ${le("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${le("uniforms.output_shape","i",r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Hf=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${le("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,ua=(e,t,n,r)=>e.rank>r?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",Kf=(e,t,n,r,i)=>{let[a,s,o,l]=n.length===2?[-1,0,1,-1]:[0,2,3,1],u=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${u} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${n[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${n[o]} - 1))`)};
      ${ua(e,l,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${u} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${u} = originalIndices[${s}];
      var col:${u} = originalIndices[${o}];
      ${r?`if (row < 0 || row > (${n[s]} - 1) || col < 0 || col > (${n[o]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${n[s]} - 1));
      col = max(0, min(col, ${n[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${u} = getInputValue(batch, channel, row1, col1);
      var x12: ${u} = getInputValue(batch, channel, row1, col2);
      var x21: ${u} = getInputValue(batch, channel, row2, col1);
      var x22: ${u} = getInputValue(batch, channel, row2, col2);
      var dx1: ${u} = abs(row - ${u}(row1));
      var dx2: ${u} = abs(${u}(row2) - row);
      var dy1: ${u} = abs(col - ${u}(col1));
      var dy2: ${u} = abs(${u}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Xf=(e,t,n,r,i,a,s,o,l,u)=>{let c=n.length===2,[d,f]=c?[0,1]:[2,3],p=e.type.value,h=m=>{let y=m===d?"row":"col";return`
      fn ${y}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${p} {
        var output_index = ${t.indicesGet("output_indices",m)};
        var originalIdx: ${p} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[m]},
        ${r[m]}, ${n[m]}, ${a[m]}, ${a[m]} + ${n.length});
        var fractOriginalIdx: ${p} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${n[m]} - 1))) {
          return ${l};
        }
        var data: array<${p}, 4> = array<${p}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${y}: ${p} = originalIdx + ${p}(i);
          if (${y} < 0 || ${y} >= ${n[m]}) {
            ${u?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${l};`:`${y} = max(0, min(${y}, ${n[m]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",m,`u32(${y})`)};
          data[i + 1] = ${m===d?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${h(d)};
    ${h(f)};
  fn getCubicInterpolationCoefs(s: ${p}) -> array<${p}, 4> {
    var absS = abs(s);
    var coeffs: array<${p}, 4> = array<${p}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${p} = 1.0 - absS;
    var twoMinusAbsS: ${p} = 2.0 - absS;
    var onePlusAbsS: ${p} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${p}, 4>, coefs: array<${p}, 4>) -> ${p} {
    var coefsSum: ${p} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${p} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Yf=(e,t,n,r,i)=>{let[a,s,o,l,u]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${n[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${n[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${n[l]} - 1))`)};
      ${ua(e,u,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${c} = originalIndices[${s}];
      var height:${c} = originalIndices[${o}];
      var width:${c} = originalIndices[${l}];
      ${r?`if (depth < 0 || depth > (${n[s]} - 1) || height < 0 || height > (${n[o]} - 1) || width < 0 || (width > ${n[l]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${n[s]} - 1));
      height = max(0, min(height, ${n[o]} - 1));
      width = max(0, min(width, ${n[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${c} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${c} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${c} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${c} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${c} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${c} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${c} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${c} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${c} = abs(depth - ${c}(depth1));
      var dx2: ${c} = abs(${c}(depth2) - depth);
      var dy1: ${c} = abs(height - ${c}(height1));
      var dy2: ${c} = abs(${c}(height2) - height);
      var dz1: ${c} = abs(width - ${c}(width1));
      var dz2: ${c} = abs(${c}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Zf=(e,t,n,r,i,a)=>{let s=e.dims,o=Ff(a,t.axes,s.length),l=Wf(s,r,i,t.axes),u=r.slice();r.length===0&&(u=s.map(($,_)=>$===0?1:l[_]/$),t.keepAspectRatioPolicy!=="stretch"&&(l=Gf(s,u,t)));let c=ue("output",e.dataType,l.length),d=X("input",e.dataType,s.length),f=F.size(l),p=s.length===l.length&&s.every(($,_)=>$===l[_]),h=t.coordinateTransformMode==="tf_crop_and_resize",m=t.extrapolationValue,y=d.type.value,b=$=>`
      ${p?"":`
      ${Lf(t.coordinateTransformMode,y)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Hf(d,s)};
              ${qf(t.nearestMode,n,y)};
              ${jf(d,c,s,l,u.length,o.length,h)};
              `;case"linear":return`
              ${Vf(c,s,l,u.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${Kf(d,c,s,h,m)}`;if(s.length===3||s.length===5)return`${Yf(d,c,s,h,m)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${Xf(d,c,s,l,u,o,t.cubicCoeffA,h,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${$.registerUniform("output_size","u32").registerUniform("scales","f32",u.length).registerUniform("roi","f32",o.length).declareVariables(d,c)}
      ${$.mainStart()}
        ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${p?"output[global_idx] = input[global_idx];":`
        let output_indices = ${c.offsetToIndices("global_idx")};
        var input_indices: ${d.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${d.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${u.length>0?t.mode==="cubic"?u:u.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${p}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},{type:1,data:u},{type:1,data:o},...ce(s,l)]})}},Qf=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Tg=(e,t)=>{let n=[],r=[],i=[],a=Qf(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Uf(e.inputs,t,a,n,r,i),e.compute(Zf(e.inputs[0],t,a,n,r,i),{inputs:[0]})},Eg=e=>{let t=e.antialias,n=e.axes,r=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,l=e.mode,u=e.nearestMode===""?"simple":e.nearestMode;return ke({antialias:t,axes:n,coordinateTransformMode:r,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:l,nearestMode:u})}}),Jf,eh,Ig,Q2=J(()=>{fe(),pe(),me(),Jf=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],r=e[2];if(t.dataType!==n.dataType||t.dataType!==r.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(r.dims.length!==1)throw new Error("Gamma must be 1D");if(r.dims[r.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},eh=(e,t,n,r)=>{let i=t.simplified,a=e[0].dims,s=F.size(a),o=a,l=s,u=a.slice(-1)[0],c=r?a.slice(0,-1).concat(1):[],d=!i&&e.length>3,f=e.length>4,p=r&&n>1,h=r&&n>2,m=n>3,y=64,b=Be(u),$=[{type:12,data:l},{type:12,data:b},{type:12,data:u},{type:1,data:t.epsilon}],_=S=>{let M=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[X("x",e[0].dataType,e[0].dims,b),X("skip",e[1].dataType,e[1].dims,b),X("gamma",e[2].dataType,e[2].dims,b)];d&&E.push(X("beta",e[3].dataType,e[3].dims,b)),f&&E.push(X("bias",e[4].dataType,e[4].dims,b)),E.push(ue("output",e[0].dataType,o,b)),p&&E.push(ue("mean_output",1,c)),h&&E.push(ue("inv_std_output",1,c)),m&&E.push(ue("input_skip_bias_sum",e[0].dataType,o,b));let x=We(e[0].dataType),z=We(1,b);return`

      ${S.registerUniforms(M).declareVariables(...E)}
      var<workgroup> sum_shared : array<${z}, ${y}>;
      var<workgroup> sum_squared_shared : array<${z}, ${y}>;

      ${S.mainStart([y,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${y};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${y};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${y-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${f?"bias[offset1d + i]":x+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${m?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Wn(x,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${y};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${rn("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${rn("square_sum",b)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${p?"mean_output[global_idx] = mean;":""}
        ${h?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${x}(mean)`}) *
            ${x}(inv_std_dev) * gamma[offset1d + i]
            ${d?"+ beta[offset1d + i]":""};
        }
      }`},v=[{dims:o,dataType:e[0].dataType}];return n>1&&v.push({dims:c,dataType:1}),n>2&&v.push({dims:c,dataType:1}),n>3&&v.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${p};${h};${m}`,inputDependencies:e.map((S,M)=>"type")},getShaderSource:_,getRunData:()=>({outputs:v,dispatchGroup:{x:Math.ceil(l/u)},programUniforms:$})}},Ig=(e,t)=>{Jf(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(eh(e.inputs,t,e.outputCount,!1),{outputs:n})}}),th,mr,nh,la,rh,ih,Mg,zg,J2=J(()=>{fe(),pe(),Pe(),me(),th=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,r)=>{if(e[r+1].dataType!==6&&e[r+1].dataType!==7)throw new Error(`Input ${r} must be an array of int32 or int64`)})},mr=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(r=>n.push(Number(r)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(r=>n.push(Number(r)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},nh=(e,t)=>{if(e.length>1){let n=mr(e,1),r=mr(e,2),i=mr(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),ke({starts:n,ends:r,axes:i})}else return t},la=(e,t,n,r,i)=>{let a=e;return e<0&&(a+=n[r[t]]),i[t]<0?Math.max(0,Math.min(a,n[r[t]]-1)):Math.max(0,Math.min(a,n[r[t]]))},rh=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${le("uniforms.input_shape","i",n.length)};
            let steps_i = ${le("uniforms.steps","i",n.length)};
            let signs_i = ${le("uniforms.signs","i",n.length)};
            let starts_i = ${le("uniforms.starts","i",n.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,ih=(e,t)=>{let n=e[0].dims,r=F.size(n),i=t.axes.length>0?F.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],a=mr(e,4);a.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((b,$)=>la(b,$,n,i,a)),o=t.ends.map((b,$)=>la(b,$,n,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==n.length)for(let b=0;b<n.length;++b)i.includes(b)||(s.splice(b,0,0),o.splice(b,0,n[b]),a.splice(b,0,1));let l=a.map(b=>Math.sign(b));a.forEach((b,$,_)=>{if(b<0){let v=(o[$]-s[$])/b,S=s[$],M=S+v*a[$];s[$]=M,o[$]=S,_[$]=-b}});let u=n.slice(0);i.forEach((b,$)=>{u[b]=Math.ceil((o[b]-s[b])/a[b])});let c={dims:u,dataType:e[0].dataType},d=ue("output",e[0].dataType,u.length),f=X("input",e[0].dataType,e[0].dims.length),p=F.size(u),h=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:a.length}],m=[{type:12,data:p},{type:12,data:s},{type:6,data:l},{type:12,data:a},...ce(e[0].dims,u)],y=b=>`
      ${b.registerUniforms(h).declareVariables(f,d)}
        ${rh(f,d,n)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${d.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${d.setByOffset("global_idx",f.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:[c],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:m})}},Mg=(e,t)=>{th(e.inputs,t);let n=nh(e.inputs,t);e.compute(ih(e.inputs,n),{inputs:[0]})},zg=e=>{let t=e.starts,n=e.ends,r=e.axes;return ke({starts:t,ends:n,axes:r})}}),sh,ah,Ag,Cg,ew=J(()=>{fe(),pe(),Pe(),sn(),me(),sh=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},ah=(e,t)=>{let n=e.inputs[0],r=n.dims,i=F.size(r),a=r.length,s=F.normalizeAxis(t.axis,a),o=s<r.length-1,l,u=[];o?(u=Array.from({length:a},(E,x)=>x),u[s]=a-1,u[a-1]=s,l=e.compute(rt(n,u),{inputs:[n],outputs:[-1]})[0]):l=n;let c=l.dims,d=c[a-1],f=i/d,p=Be(d),h=d/p,m=64;f===1&&(m=256);let y=(E,x)=>x===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:x===2?`max(${E}.x, ${E}.y)`:x===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,b=X("x",l.dataType,l.dims,p),$=ue("result",l.dataType,l.dims,p),_=b.type.value,v=We(l.dataType)==="f32"?`var threadMax = ${_}(-3.4028234663852886e+38f);`:`var threadMax = ${_}(-65504.0h);`,S=E=>`
      var<workgroup> rowMaxShared : ${_};
      var<workgroup> rowSumShared : ${_};
      var<workgroup> threadShared : array<${_}, ${m}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${_} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${_}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables(b,$)}
      ${E.mainStart(m)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${m};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${v}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${_}(${y("threadShared[0]",p)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${_}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${_}(${rn("threadShared[0]",p)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${_}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,M=e.compute({name:"Softmax",shaderCache:{hint:`${p};${m}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:c,dataType:l.dataType}],dispatchGroup:{x:f},programUniforms:[{type:6,data:h}]}),getShaderSource:S},{inputs:[l],outputs:[o?-1:0]})[0];o&&e.compute(rt(M,u),{inputs:[M]})},Ag=(e,t)=>{sh(e.inputs),ah(e,t)},Cg=e=>ke({axis:e.axis})}),ca,oh,uh,lh,Og,tw=J(()=>{fe(),pe(),me(),ca=e=>Array.from(e.getBigInt64Array(),Number),oh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ca(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},uh=(e,t)=>{let n=[];for(let r=0;r<e.length;++r)n.push(e[r]*t[r]);return n},lh=(e,t)=>{let n=e[0].dims,r=t??ca(e[1]),i=uh(n,r),a=F.size(i),s=e[0].dataType,o=X("input",s,n.length),l=ue("output",s,i.length),u=c=>`
      const inputShape = ${o.indices(...n)};
      ${c.registerUniform("output_size","u32").declareVariables(o,l)}
      ${c.mainStart()}
      ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${r}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ce(e[0].dims,i)]}),getShaderSource:u}},Og=e=>{oh(e.inputs),e.compute(lh(e.inputs),{inputs:[0]})}}),ch,dh,Rg,nw=J(()=>{fe(),pe(),me(),ch=(e,t,n,r,i)=>{let a=ue("output_data",i,n.length,4),s=X("a_data",t[1].dataType,t[1].dims.length,4),o=X("b_data",t[2].dataType,t[2].dims.length,4),l=X("c_data",t[0].dataType,t[0].dims.length,4),u,c=(d,f,p)=>`select(${f}, ${d}, ${p})`;if(!r)u=a.setByOffset("global_idx",c(s.getByOffset("global_idx"),o.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let d=(f,p,h="")=>{let m=`a_data[index_a${p}][component_a${p}]`,y=`b_data[index_b${p}][component_b${p}]`,b=`bool(c_data[index_c${p}] & (0xffu << (component_c${p} * 8)))`;return`
            let output_indices${p} = ${a.offsetToIndices(`global_idx * 4u + ${p}u`)};
            let offset_a${p} = ${s.broadcastedIndicesToOffset(`output_indices${p}`,a)};
            let offset_b${p} = ${o.broadcastedIndicesToOffset(`output_indices${p}`,a)};
            let offset_c${p} = ${l.broadcastedIndicesToOffset(`output_indices${p}`,a)};
            let index_a${p} = offset_a${p} / 4u;
            let index_b${p} = offset_b${p} / 4u;
            let index_c${p} = offset_c${p} / 4u;
            let component_a${p} = offset_a${p} % 4u;
            let component_b${p} = offset_b${p} % 4u;
            let component_c${p} = offset_c${p} % 4u;
            ${f}[${p}] = ${h}(${c(m,y,b)});
          `};i===9?u=`
            var data = vec4<u32>(0);
            ${d("data",0,"u32")}
            ${d("data",1,"u32")}
            ${d("data",2,"u32")}
            ${d("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:u=`
            ${d("output_data[global_idx]",0)}
            ${d("output_data[global_idx]",1)}
            ${d("output_data[global_idx]",2)}
            ${d("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${u}
      }`},dh=e=>{let t=e[1].dims,n=e[2].dims,r=e[0].dims,i=e[1].dataType,a=!(F.areEqual(t,n)&&F.areEqual(n,r)),s=t,o=F.size(t);if(a){let u=Xn.calcShape(Xn.calcShape(t,n,!1),r,!1);if(!u)throw new Error("Can't perform where op on the given tensors");s=u,o=F.size(s)}let l=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:u=>ch(u,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:l},...ce(r,t,n,s)]})}},Rg=e=>{e.compute(dh(e.inputs))}}),Ng,rw=J(()=>{y2(),To(),b2(),w2(),_2(),$2(),v2(),E2(),M2(),z2(),A2(),C2(),O2(),R2(),N2(),B2(),D2(),P2(),U2(),L2(),q2(),F2(),W2(),G2(),V2(),eg(),j2(),H2(),K2(),X2(),Y2(),ko(),Z2(),sg(),Q2(),J2(),ew(),rg(),tw(),sn(),Eo(),nw(),Ng=new Map([["Abs",[Im]],["Acos",[Mm]],["Acosh",[zm]],["Add",[c0]],["ArgMax",[Sm,Ra]],["ArgMin",[xm,Ra]],["Asin",[Am]],["Asinh",[Cm]],["Atan",[Om]],["Atanh",[Rm]],["Attention",[km]],["AveragePool",[pg,hg]],["BatchNormalization",[Tm]],["BiasAdd",[Em]],["BiasSplitGelu",[l0]],["Cast",[Bm,Nm]],["Ceil",[Pm]],["Clip",[Dm]],["Concat",[_0,$0]],["Conv",[La,Ua]],["ConvTranspose",[A0,z0]],["Cos",[Um]],["Cosh",[Lm]],["CumSum",[C0,O0]],["DepthToSpace",[R0,N0]],["DequantizeLinear",[$g,vg]],["Div",[d0]],["Einsum",[B0,D0]],["Elu",[qm,kr]],["Equal",[f0]],["Erf",[Fm]],["Exp",[Wm]],["Expand",[P0]],["FastGelu",[U0]],["Floor",[Gm]],["FusedConv",[La,Ua]],["Gather",[q0,L0]],["GatherElements",[H0,j0]],["GatherBlockQuantized",[G0,V0]],["GatherND",[F0,W0]],["Gelu",[Vm]],["Gemm",[X0,K0]],["GlobalAveragePool",[gg,mg]],["GlobalMaxPool",[_g,wg]],["Greater",[g0]],["GreaterOrEqual",[b0]],["GridSample",[Y0,Z0]],["GroupQueryAttention",[ag]],["HardSigmoid",[Jm,Qm]],["InstanceNormalization",[og]],["LayerNormalization",[ug]],["LeakyRelu",[jm,kr]],["Less",[y0]],["LessOrEqual",[w0]],["Log",[o0]],["MatMul",[lg]],["MatMulNBits",[cg,dg]],["MaxPool",[yg,bg]],["Mul",[h0]],["MultiHeadAttention",[J0,Q0]],["Neg",[Km]],["Not",[Hm]],["Pad",[fg]],["Pow",[p0]],["QuickGelu",[u0,kr]],["Range",[xg]],["Reciprocal",[Xm]],["ReduceMin",[bm]],["ReduceMean",[hm]],["ReduceMax",[ym]],["ReduceSum",[_m]],["ReduceProd",[wm]],["ReduceL1",[pm]],["ReduceL2",[mm]],["ReduceLogSum",[vm]],["ReduceLogSumExp",[gm]],["ReduceSumSquare",[$m]],["Relu",[Ym]],["Resize",[Tg,Eg]],["RotaryEmbedding",[ig]],["ScatterND",[kg,Sg]],["Sigmoid",[Zm]],["Sin",[e0]],["Sinh",[t0]],["Slice",[Mg,zg]],["SkipLayerNormalization",[Ig]],["Split",[tg,ng]],["Sqrt",[n0]],["Softmax",[Ag,Cg]],["Sub",[m0]],["Tan",[r0]],["Tanh",[i0]],["ThresholdedRelu",[a0,kr]],["Tile",[Og]],["Transpose",[tm,nm]],["Where",[Rg]]])}),Bg,iw=J(()=>{ct(),Wt(),me(),Bg=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,r,i){vt(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let u of t)o.push({binding:o.length,resource:{buffer:u.buffer}});for(let u of n)o.push({binding:o.length,resource:{buffer:u.buffer}});i&&o.push({binding:o.length,resource:i});let l=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let u={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(u)}s.setPipeline(e.computePipeline),s.setBindGroup(0,l),s.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),ot(e.programInfo.name)}dispose(){}build(e,t){vt(e.name);let n=this.backend.device,r=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(u=>{n.features.has(u.feature)&&r.push(`enable ${u.extension};`)});let i=em(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${r.join(`
`)}
${i.additionalImplementations}
${a}`,o=n.createShaderModule({code:s,label:e.name});$e("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let l=n.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return ot(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,r=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&n<=i&&r<=i)return[t,n,r];let a=t*n*r,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),Dg={};ir(Dg,{WebGpuBackend:()=>Pg});var fh,hh,ph,Pg,sw=J(()=>{ct(),fe(),Wt(),Xp(),m2(),rw(),iw(),fh=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let r=0;r<e.length;++r){let i=e[r].dataType;switch(t[r]){case"none":{n.push("");break}case"type":{n.push(`${i}`);break}case"rank":{let a=e[r].dims.length;n.push(`${i};${a}`);break}case"dims":{let a=e[r].dims.join(",");n.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[r]}`)}}return n.join("|")},hh=(e,t,n)=>{let r=e.name;return e.shaderCache?.hint&&(r+="["+e.shaderCache.hint+"]"),r+=":"+n+`:${fh(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,r},ph=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Pg=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},i=o=>t.features.has(o)&&n.push(o)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(r);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new ph(s),this.gpuDataManager=Qp(this),this.programManager=new Bg(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,$o(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;vt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let r=0;r<t.length/2;r++){let i=n[r],a=i.kernelId,s=this.kernels.get(a),o=s.kernelType,l=s.kernelName,u=i.programName,c=i.inputTensorViews,d=i.outputTensorViews,f=t[r*2],p=t[r*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=f);let h=Number(f-this.queryTimeBase),m=Number(p-this.queryTimeBase);if(!Number.isSafeInteger(h)||!Number.isSafeInteger(m))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:c.map(y=>({dims:y.dims,dataType:Ut(y.dataType)})),outputsMetadata:d.map(y=>({dims:y.dims,dataType:Ut(y.dataType)})),kernelId:a,kernelType:o,kernelName:l,programName:u,startTime:h,endTime:m});else{let y="";c.forEach(($,_)=>{y+=`input[${_}]: [${$.dims}] | ${Ut($.dataType)}, `});let b="";d.forEach(($,_)=>{b+=`output[${_}]: [${$.dims}] | ${Ut($.dataType)}, `}),console.log(`[profiling] kernel "${a}|${o}|${l}|${u}" ${y}${b}start time: ${h} ns, execution time: ${m-h} ns`)}Dr("GPU",`${u}::${f}::${p}`)}e.unmap(),this.pendingQueries.delete(e)}),ot()}run(e,t,n,r,i,a){vt(e.name);let s=[];for(let $=0;$<t.length;++$){let _=t[$].data;if(_===0)continue;let v=this.gpuDataManager.get(_);if(!v)throw new Error(`no GPU data for input: ${_}`);s.push(v)}let{outputs:o,dispatchGroup:l,programUniforms:u}=e.getRunData(t),c=n.length===0?o.map(($,_)=>_):n;if(c.length!==o.length)throw new Error(`Output size ${c.length} must be equal to ${o.length}.`);let d=[],f=[];for(let $=0;$<o.length;++$){if(!Number.isInteger(c[$])||c[$]<-3||c[$]>=a)throw new Error(`Invalid output index: ${c[$]}`);if(c[$]===-3)continue;let _=c[$]===-1,v=c[$]===-2,S=_||v?i(o[$].dataType,o[$].dims):r(c[$],o[$].dataType,o[$].dims);if(d.push(S),S.data===0)continue;let M=this.gpuDataManager.get(S.data);if(!M)throw new Error(`no GPU data for output: ${S.data}`);if(_&&this.temporaryData.push(M),v){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(M)}f.push(M)}if(s.length!==t.length||f.length!==d.length){if(f.length===0)return ot(e.name),d;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let p;if(u){let $=0,_=[];u.forEach(E=>{let x=typeof E.data=="number"?[E.data]:E.data;if(x.length===0)return;let z=E.type===10?2:4,A,N;E.type===10?(N=x.length>4?16:x.length>2?8:x.length*z,A=x.length>4?16:z*x.length):(N=x.length<=2?x.length*z:16,A=16),$=Math.ceil($/N)*N,_.push($);let R=E.type===10?8:4;$+=x.length>4?Math.ceil(x.length/R)*A:x.length*z});let v=16;$=Math.ceil($/v)*v;let S=new ArrayBuffer($);u.forEach((E,x)=>{let z=_[x],A=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(S,z,A.length).set(A);else if(E.type===12)new Uint32Array(S,z,A.length).set(A);else if(E.type===10)new Uint16Array(S,z,A.length).set(A);else if(E.type===1)new Float32Array(S,z,A.length).set(A);else throw new Error(`Unsupported uniform type: ${Ut(E.type)}`)});let M=this.gpuDataManager.create($,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(M.buffer,0,S,0,$),this.gpuDataManager.release(M.id),p={offset:0,size:$,buffer:M.buffer}}let h=this.programManager.normalizeDispatchGroupSize(l),m=h[1]===1&&h[2]===1,y=hh(e,t,m),b=this.programManager.getArtifact(y);if(b||(b=this.programManager.build(e,h),this.programManager.setArtifact(y,b),$e("info",()=>`[artifact] key: ${y}, programName: ${e.name}`)),u&&b.uniformVariablesInfo){if(u.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${u.length} in program "${b.programInfo.name}".`);for(let $=0;$<u.length;$++){let _=u[$],v=_.type,S=typeof _.data=="number"?1:_.data.length,[M,E]=b.uniformVariablesInfo[$];if(v!==M||S!==E)throw new Error(`Uniform variable ${$} mismatch: expect type ${M} with size ${E}, got type ${v} with size ${S} in program "${b.programInfo.name}".`)}}if($e("info",()=>`[ProgramManager] run "${e.name}" (key=${y}) with ${h[0]}x${h[1]}x${h[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let $={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:d};this.pendingKernels.push($),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push($)}return this.programManager.run(b,s,f,h,p),ot(e.name),d}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,r){let i=Ng.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:r,kernelEntry:i[0],attributes:[i[1],n]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let r=this.kernels.get(e);if(!r)throw new Error(`kernel not created: ${e}`);let i=r.kernelType,a=r.kernelName,s=r.kernelEntry,o=r.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),$e("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(u){return n.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${u}`)),1}finally{l&&n.push(this.device.popErrorScope().then(u=>u?`GPU validation error for kernel "[${i}] ${a}": ${u.message}`:null));for(let u of this.temporaryData)this.gpuDataManager.release(u.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,r){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(n,r,a);return i.set(t,[s,n]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let r=await Aa(this,e,t);return vo(r.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){$e("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){$e("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){$e("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let r=0;r<n;r++){let i=this.getComputePassEncoder(),a=e[r];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Ug={};ir(Ug,{init:()=>Lg});var mi,mh,Lg,aw=J(()=>{fe(),Wt(),pe(),p2(),mi=class qg{constructor(t,n,r,i){this.module=t,this.dataType=n,this.data=r,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(F.size(t)!==F.size(this.dims))throw new Error("Invalid new shape");return new qg(this.module,this.dataType,this.data,t)}},mh=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let r=e.PTR_SIZE,i=n/e.PTR_SIZE,a=r===4?"i32":"i64";this.opKernelContext=Number(e.getValue(r*i++,a));let s=Number(e.getValue(r*i++,a));this.outputCount=Number(e.getValue(r*i++,a)),this.customDataOffset=Number(e.getValue(r*i++,"*")),this.customDataSize=Number(e.getValue(r*i++,a));let o=[];for(let l=0;l<s;l++){let u=Number(e.getValue(r*i++,a)),c=Number(e.getValue(r*i++,"*")),d=Number(e.getValue(r*i++,a)),f=[];for(let p=0;p<d;p++)f.push(Number(e.getValue(r*i++,a)));o.push(new mi(e,u,c,f))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,r=t?.outputs??[],i=(s,o,l)=>new mi(this.module,o,this.output(s,l),l),a=(s,o)=>{let l=_n(s,o);if(!l)throw new Error(`Unsupported data type: ${s}`);let u=l>0?this.backend.gpuDataManager.create(l).id:0;return new mi(this.module,s,u,o)};return this.backend.run(e,n,r,i,a,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let r=this.module.PTR_SIZE,i=r===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*r);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+r*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(r){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${r}`)}finally{this.module.stackRestore(n)}}},Lg=async(e,t,n,r)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(sw(),Br(Dg)).WebGpuBackend,s=new a;await s.initialize(n,r),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,l,u,c=!1)=>{if(c)$e("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(u)}`),s.memcpy(Number(o),Number(l));else{$e("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(u)}`);let d=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(u));s.upload(Number(l),d)}},async(o,l,u)=>{$e("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${u}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+u)>>>0))},(o,l,u)=>s.createKernel(o,Number(l),u,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>s.releaseKernel(o),(o,l,u,c)=>{$e("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${u}, kernel=${o}, contextDataOffset=${l}`);let d=new mh(t,s,Number(l));return s.computeKernel(Number(o),d,c)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new Zp(n);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,l,u,c)=>a.ensureTensor(s,o,l,u,c),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!n.trace])}}}),gh,Oo,Ro,Yt,yh,da,Fi,No,Bo,fa,Do,Po,Uo,Fg=J(()=>{ct(),d2(),f2(),fe(),An(),yo(),Vp(),gh=(e,t)=>{Ce()._OrtInit(e,t)!==0&&Te("Can't initialize onnxruntime.")},Oo=async e=>{gh(e.wasm.numThreads,Di(e.logLevel))},Ro=async(e,t)=>{Ce().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let r=e.webgpu.powerPreference;if(r!==void 0&&r!=="low-power"&&r!=="high-performance")throw new Error(`Invalid powerPreference setting: "${r}"`);let i=e.webgpu.forceFallbackAdapter;if(i!==void 0&&typeof i!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${i}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:r,forceFallbackAdapter:i}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let r=(aw(),Br(Ug)).init;t==="webgpu"&&await r("webgpu",Ce(),e,n),t==="webnn"&&await r("webnn",Ce(),e)}},Yt=new Map,yh=e=>{let t=Ce(),n=t.stackSave();try{let r=t.PTR_SIZE,i=t.stackAlloc(2*r);t._OrtGetInputOutputCount(e,i,i+r)!==0&&Te("Can't get session input/output count.");let a=r===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+r,a))]}finally{t.stackRestore(n)}},da=(e,t)=>{let n=Ce(),r=n.stackSave(),i=0;try{let a=n.PTR_SIZE,s=n.stackAlloc(2*a);n._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&Te("Can't get session input/output metadata.");let o=Number(n.getValue(s,"*"));i=Number(n.getValue(s+a,"*"));let l=n.HEAP32[i/4];if(l===0)return[o,0];let u=n.HEAPU32[i/4+1],c=[];for(let d=0;d<u;d++){let f=Number(n.getValue(i+8+d*a,"*"));c.push(f!==0?n.UTF8ToString(f):Number(n.getValue(i+8+(d+u)*a,"*")))}return[o,l,c]}finally{n.stackRestore(r),i!==0&&n._OrtFree(i)}},Fi=e=>{let t=Ce(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},No=async(e,t)=>{let n,r,i=Ce();Array.isArray(e)?[n,r]=e:e.buffer===i.HEAPU8.buffer?[n,r]=[e.byteOffset,e.byteLength]:[n,r]=Fi(e);let a=0,s=0,o=0,l=[],u=[],c=[];try{if([s,l]=await Gp(t),t?.externalData&&i.mountExternalData){let v=[];for(let S of t.externalData){let M=typeof S=="string"?S:S.path;v.push(_o(typeof S=="string"?S:S.data).then(E=>{i.mountExternalData(M,E)}))}await Promise.all(v)}for(let v of t?.executionProviders??[])if((typeof v=="string"?v:v.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof v!="string"){let S=v,M=S?.context,E=S?.gpuDevice,x=S?.deviceType,z=S?.powerPreference;M?i.currentContext=M:E?i.currentContext=await i.webnnCreateMLContext(E):i.currentContext=await i.webnnCreateMLContext({deviceType:x,powerPreference:z})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(n,r,s),i.webgpuOnCreateSession?.(a),a===0&&Te("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[d,f]=yh(a),p=!!t?.enableGraphCapture,h=[],m=[],y=[],b=[],$=[];for(let v=0;v<d;v++){let[S,M,E]=da(a,v);S===0&&Te("Can't get an input name."),u.push(S);let x=i.UTF8ToString(S);h.push(x),y.push(M===0?{name:x,isTensor:!1}:{name:x,isTensor:!0,type:Ut(M),shape:E})}for(let v=0;v<f;v++){let[S,M,E]=da(a,v+d);S===0&&Te("Can't get an output name."),c.push(S);let x=i.UTF8ToString(S);m.push(x),b.push(M===0?{name:x,isTensor:!1}:{name:x,isTensor:!0,type:Ut(M),shape:E});{if(p&&t?.preferredOutputLocation===void 0){$.push("gpu-buffer");continue}let z=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[x]??"cpu",A=i.webnnIsGraphOutput;if(z==="cpu"&&A&&A(a,x)){$.push("ml-tensor-cpu-output");continue}if(z!=="cpu"&&z!=="cpu-pinned"&&z!=="gpu-buffer"&&z!=="ml-tensor")throw new Error(`Not supported preferred output location: ${z}.`);if(p&&z!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${z}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);$.push(z)}}let _=null;return $.some(v=>v==="gpu-buffer"||v==="ml-tensor"||v==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&Te("Can't create IO binding."),_={handle:o,outputPreferredLocations:$,outputPreferredLocationsEncoded:$.map(v=>v==="ml-tensor-cpu-output"?"ml-tensor":v).map(v=>Ma(v))}),Yt.set(a,[a,u,c,_,p,!1]),[a,h,m,y,b]}catch(d){throw u.forEach(f=>i._OrtFree(f)),c.forEach(f=>i._OrtFree(f)),o!==0&&i._OrtReleaseBinding(o)!==0&&Te("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&Te("Can't release session."),d}finally{i._free(n),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&Te("Can't release session options."),l.forEach(d=>i._free(d)),i.unmountExternalData?.()}},Bo=e=>{let t=Ce(),n=Yt.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[r,i,a,s,o]=n;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&Te("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&Te("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(l=>t._OrtFree(l)),a.forEach(l=>t._OrtFree(l)),t._OrtReleaseSession(r)!==0&&Te("Can't release session."),Yt.delete(e)},fa=async(e,t,n,r,i,a,s=!1)=>{if(!e){t.push(0);return}let o=Ce(),l=o.PTR_SIZE,u=e[0],c=e[1],d=e[3],f=d,p,h;if(u==="string"&&(d==="gpu-buffer"||d==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&d!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(d==="gpu-buffer"){let b=e[2].gpuBuffer;h=_n(wn(u),c);{let $=o.jsepRegisterBuffer;if(!$)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');p=$(r,a,b,h)}}else if(d==="ml-tensor"){let b=e[2].mlTensor;h=_n(wn(u),c);let $=o.webnnRegisterMLTensor;if(!$)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');p=$(r,b,wn(u),c)}else{let b=e[2];if(Array.isArray(b)){h=l*b.length,p=o._malloc(h),n.push(p);for(let $=0;$<b.length;$++){if(typeof b[$]!="string")throw new TypeError(`tensor data at index ${$} is not a string`);o.setValue(p+$*l,bt(b[$],n),"*")}}else{let $=o.webnnIsGraphInput,_=o.webnnIsGraphOutput;if(u!=="string"&&$&&_){let v=o.UTF8ToString(i);if($(r,v)||_(r,v)){let S=wn(u);h=_n(S,c),f="ml-tensor";let M=o.webnnCreateTemporaryTensor,E=o.webnnUploadTensor;if(!M||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let x=await M(r,S,c);E(x,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),p=x}else h=b.byteLength,p=o._malloc(h),n.push(p),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,h),p)}else h=b.byteLength,p=o._malloc(h),n.push(p),o.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,h),p)}}let m=o.stackSave(),y=o.stackAlloc(4*c.length);try{c.forEach(($,_)=>o.setValue(y+_*l,$,l===4?"i32":"i64"));let b=o._OrtCreateTensor(wn(u),p,h,y,c.length,Ma(f));b===0&&Te(`Can't create tensor for input/output. session=${r}, index=${a}.`),t.push(b)}finally{o.stackRestore(m)}},Do=async(e,t,n,r,i,a)=>{let s=Ce(),o=s.PTR_SIZE,l=Yt.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let u=l[0],c=l[1],d=l[2],f=l[3],p=l[4],h=l[5],m=t.length,y=r.length,b=0,$=[],_=[],v=[],S=[],M=[],E=s.stackSave(),x=s.stackAlloc(m*o),z=s.stackAlloc(m*o),A=s.stackAlloc(y*o),N=s.stackAlloc(y*o);try{[b,$]=Wp(a),en("wasm prepareInputOutputTensor");for(let D=0;D<m;D++)await fa(n[D],_,S,e,c[t[D]],t[D],p);for(let D=0;D<y;D++)await fa(i[D],v,S,e,d[r[D]],m+r[D],p);tn("wasm prepareInputOutputTensor");for(let D=0;D<m;D++)s.setValue(x+D*o,_[D],"*"),s.setValue(z+D*o,c[t[D]],"*");for(let D=0;D<y;D++)s.setValue(A+D*o,v[D],"*"),s.setValue(N+D*o,d[r[D]],"*");if(f&&!h){let{handle:D,outputPreferredLocations:V,outputPreferredLocationsEncoded:Q}=f;if(c.length!==m)throw new Error(`input count from feeds (${m}) is expected to be always equal to model's input count (${c.length}).`);en("wasm bindInputsOutputs");for(let L=0;L<m;L++){let G=t[L];await s._OrtBindInput(D,c[G],_[L])!==0&&Te(`Can't bind input[${L}] for session=${e}.`)}for(let L=0;L<y;L++){let G=r[L];i[L]?.[3]?(M.push(v[L]),s._OrtBindOutput(D,d[G],v[L],0)!==0&&Te(`Can't bind pre-allocated output[${L}] for session=${e}.`)):s._OrtBindOutput(D,d[G],0,Q[G])!==0&&Te(`Can't bind output[${L}] to ${V[L]} for session=${e}.`)}tn("wasm bindInputsOutputs"),Yt.set(e,[u,c,d,f,p,!0])}s.jsepOnRunStart?.(u),s.webnnOnRunStart?.(u);let R;f?R=await s._OrtRunWithBinding(u,f.handle,y,A,b):R=await s._OrtRun(u,z,x,m,N,y,A,b),R!==0&&Te("failed to call OrtRun().");let P=[],O=[];en("wasm ProcessOutputTensor");for(let D=0;D<y;D++){let V=Number(s.getValue(A+D*o,"*"));if(V===v[D]||M.includes(v[D])){P.push(i[D]),V!==v[D]&&s._OrtReleaseTensor(V)!==0&&Te("Can't release tensor.");continue}let Q=s.stackSave(),L=s.stackAlloc(4*o),G=!1,U,q=0;try{s._OrtGetTensorData(V,L,L+o,L+2*o,L+3*o)!==0&&Te(`Can't access output tensor data on index ${D}.`);let ee=o===4?"i32":"i64",W=Number(s.getValue(L,ee));q=s.getValue(L+o,"*");let j=s.getValue(L+o*2,"*"),Y=Number(s.getValue(L+o*3,ee)),te=[];for(let Z=0;Z<Y;Z++)te.push(Number(s.getValue(j+Z*o,ee)));s._OrtFree(j)!==0&&Te("Can't free memory for tensor dims.");let ne=te.reduce((Z,ae)=>Z*ae,1);U=Ut(W);let se=f?.outputPreferredLocations[r[D]];if(U==="string"){if(se==="gpu-buffer"||se==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Z=[];for(let ae=0;ae<ne;ae++){let _e=s.getValue(q+ae*o,"*"),Ne=s.getValue(q+(ae+1)*o,"*"),Oe=ae===ne-1?void 0:Ne-_e;Z.push(s.UTF8ToString(_e,Oe))}P.push([U,te,Z,"cpu"])}else if(se==="gpu-buffer"&&ne>0){let Z=s.jsepGetBuffer;if(!Z)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ae=Z(q),_e=_n(W,ne);if(_e===void 0||!bo(U))throw new Error(`Unsupported data type: ${U}`);G=!0,P.push([U,te,{gpuBuffer:ae,download:s.jsepCreateDownloader(ae,_e,U),dispose:()=>{s._OrtReleaseTensor(V)!==0&&Te("Can't release tensor.")}},"gpu-buffer"])}else if(se==="ml-tensor"&&ne>0){let Z=s.webnnEnsureTensor,ae=s.webnnIsGraphInputOutputTypeSupported;if(!Z||!ae)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(_n(W,ne)===void 0||!wo(U))throw new Error(`Unsupported data type: ${U}`);if(!ae(e,U,!1))throw new Error(`preferredLocation "ml-tensor" for ${U} output is not supported by current WebNN Context.`);let _e=await Z(e,q,W,te,!1);G=!0,P.push([U,te,{mlTensor:_e,download:s.webnnCreateMLTensorDownloader(q,U),dispose:()=>{s.webnnReleaseTensorId(q),s._OrtReleaseTensor(V)}},"ml-tensor"])}else if(se==="ml-tensor-cpu-output"&&ne>0){let Z=s.webnnCreateMLTensorDownloader(q,U)(),ae=P.length;G=!0,O.push((async()=>{let _e=[ae,await Z];return s.webnnReleaseTensorId(q),s._OrtReleaseTensor(V),_e})()),P.push([U,te,[],"cpu"])}else{let Z=ji(U),ae=new Z(ne);new Uint8Array(ae.buffer,ae.byteOffset,ae.byteLength).set(s.HEAPU8.subarray(q,q+ae.byteLength)),P.push([U,te,ae,"cpu"])}}finally{s.stackRestore(Q),U==="string"&&q&&s._free(q),G||s._OrtReleaseTensor(V)}}f&&!p&&(s._OrtClearBoundOutputs(f.handle)!==0&&Te("Can't clear bound outputs."),Yt.set(e,[u,c,d,f,p,!1]));for(let[D,V]of await Promise.all(O))P[D][2]=V;return tn("wasm ProcessOutputTensor"),P}finally{s.webnnOnRunEnd?.(u),s.stackRestore(E),_.forEach(R=>s._OrtReleaseTensor(R)),v.forEach(R=>s._OrtReleaseTensor(R)),S.forEach(R=>s._free(R)),b!==0&&s._OrtReleaseRunOptions(b),$.forEach(R=>s._free(R))}},Po=e=>{let t=Ce(),n=Yt.get(e);if(!n)throw new Error("invalid session id");let r=n[0],i=t._OrtEndProfiling(r);i===0&&Te("Can't get an profile file name."),t._OrtFree(i)},Uo=e=>{let t=[];for(let n of e){let r=n[2];!Array.isArray(r)&&"buffer"in r&&t.push(r.buffer)}return t}}),Zt,st,Dn,gr,yr,gi,ha,yi,hn,pn,bh,Wg,Gg,Vg,jg,Hg,Kg,Xg,Yg=J(()=>{ct(),Fg(),An(),mo(),Zt=()=>!!Me.wasm.proxy&&typeof document<"u",Dn=!1,gr=!1,yr=!1,yi=new Map,hn=(e,t)=>{let n=yi.get(e);n?n.push(t):yi.set(e,[t])},pn=()=>{if(Dn||!gr||yr||!st)throw new Error("worker not ready")},bh=e=>{switch(e.data.type){case"init-wasm":Dn=!1,e.data.err?(yr=!0,ha[1](e.data.err)):(gr=!0,ha[0]()),gi&&(URL.revokeObjectURL(gi),gi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=yi.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Wg=async()=>{if(!gr){if(Dn)throw new Error("multiple calls to 'initWasm()' detected.");if(yr)throw new Error("previous call to 'initWasm()' failed.");if(Dn=!0,Zt())return new Promise((e,t)=>{st?.terminate(),qp().then(([n,r])=>{try{st=r,st.onerror=a=>t(a),st.onmessage=bh,ha=[e,t];let i={type:"init-wasm",in:Me};!i.in.wasm.wasmPaths&&(n||Ia)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.jsep-DC5y_g6C.wasm",import.meta.url).href}),st.postMessage(i),gi=n}catch(i){t(i)}},t)});try{await go(Me.wasm),await Oo(Me),gr=!0}catch(e){throw yr=!0,e}finally{Dn=!1}}},Gg=async e=>{if(Zt())return pn(),new Promise((t,n)=>{hn("init-ep",[t,n]);let r={type:"init-ep",in:{epName:e,env:Me}};st.postMessage(r)});await Ro(Me,e)},Vg=async e=>Zt()?(pn(),new Promise((t,n)=>{hn("copy-from",[t,n]);let r={type:"copy-from",in:{buffer:e}};st.postMessage(r,[e.buffer])})):Fi(e),jg=async(e,t)=>{if(Zt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return pn(),new Promise((n,r)=>{hn("create",[n,r]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),st.postMessage(i,a)})}else return No(e,t)},Hg=async e=>{if(Zt())return pn(),new Promise((t,n)=>{hn("release",[t,n]);let r={type:"release",in:e};st.postMessage(r)});Bo(e)},Kg=async(e,t,n,r,i,a)=>{if(Zt()){if(n.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return pn(),new Promise((s,o)=>{hn("run",[s,o]);let l=n,u={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:r,options:a}};st.postMessage(u,Uo(l))})}else return Do(e,t,n,r,i,a)},Xg=async e=>{if(Zt())return pn(),new Promise((t,n)=>{hn("end-profiling",[t,n]);let r={type:"end-profiling",in:e};st.postMessage(r)});Po(e)}}),pa,wh,Zg,ow=J(()=>{ct(),Yg(),fe(),po(),Vp(),pa=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},wh=e=>{switch(e[3]){case"cpu":return new _t(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!bo(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:r,dispose:i}=e[2];return _t.fromGpuBuffer(n,{dataType:t,dims:e[1],download:r,dispose:i})}case"ml-tensor":{let t=e[0];if(!wo(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:r,dispose:i}=e[2];return _t.fromMLTensor(n,{dataType:t,dims:e[1],download:r,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},Zg=class{async fetchModelAndCopyToWasmMemory(e){return Vg(await _o(e))}async loadModel(e,t){vt();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await jg(n,t),ot()}async dispose(){return Hg(this.sessionId)}async run(e,t,n){vt();let r=[],i=[];Object.entries(e).forEach(d=>{let f=d[0],p=d[1],h=this.inputNames.indexOf(f);if(h===-1)throw new Error(`invalid input '${f}'`);r.push(p),i.push(h)});let a=[],s=[];Object.entries(t).forEach(d=>{let f=d[0],p=d[1],h=this.outputNames.indexOf(f);if(h===-1)throw new Error(`invalid output '${f}'`);a.push(p),s.push(h)});let o=r.map((d,f)=>pa(d,()=>`input "${this.inputNames[i[f]]}"`)),l=a.map((d,f)=>d?pa(d,()=>`output "${this.outputNames[s[f]]}"`):null),u=await Kg(this.sessionId,i,o,s,l,n),c={};for(let d=0;d<u.length;d++)c[this.outputNames[s[d]]]=a[d]??wh(u[d]);return ot(),c}startProfiling(){}endProfiling(){Xg(this.sessionId)}}}),Qg={};ir(Qg,{OnnxruntimeWebAssemblyBackend:()=>Wa,initializeFlags:()=>Fa,wasmBackend:()=>Jg});var Fa,Wa,Jg,uw=J(()=>{ct(),Yg(),ow(),Fa=()=>{(typeof Me.wasm.initTimeout!="number"||Me.wasm.initTimeout<0)&&(Me.wasm.initTimeout=0);let e=Me.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Me.wasm.simd=!1),typeof Me.wasm.proxy!="boolean"&&(Me.wasm.proxy=!1),typeof Me.wasm.trace!="boolean"&&(Me.wasm.trace=!1),typeof Me.wasm.numThreads!="number"||!Number.isInteger(Me.wasm.numThreads)||Me.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Me.wasm.numThreads=1;else{let t=typeof navigator>"u"?Kb("node:os").cpus().length:navigator.hardwareConcurrency;Me.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Wa=class{async init(e){Fa(),await Wg(),await Gg(e)}async createInferenceSessionHandler(e,t){let n=new Zg;return await n.loadModel(e,t),n}},Jg=new Wa});ct();ct();ct();var lw="1.27.0",cw=Np;{let e=(uw(),Br(Qg)).wasmBackend;$n("webgpu",e,5),$n("webnn",e,5),$n("cpu",e,10),$n("wasm",e,10)}Object.defineProperty(Me.versions,"web",{value:lw,enumerable:!0});const dw=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return Pr},get TRACE(){return Dr},get TRACE_EVENT_BEGIN(){return en},get TRACE_EVENT_END(){return tn},get TRACE_FUNC_BEGIN(){return vt},get TRACE_FUNC_END(){return ot},get Tensor(){return _t},default:cw,get env(){return Me},get registerBackend(){return $n}},Symbol.toStringTag,{value:"Module"}));function fw(e){return{grid:e.grid.map(t=>({x:t.x,y:t.y.slice()})),minX:e.minX,maxX:e.maxX,minY:e.minY,maxY:e.maxY,averageUnitSize:e.averageUnitSize,isGrandstaff:e.isGrandstaff}}function hw(e){return e.map(t=>({staffs:t.staffs.map(fw)}))}const pw=128;function Ga(e,t,n){if(n<8){let i=-0;for(let a=0;a<n;a++)i+=e[t+a];return i}else if(n<=pw){let i=e[t],a=e[t+1],s=e[t+2],o=e[t+3],l=e[t+4],u=e[t+5],c=e[t+6],d=e[t+7],f=8;const p=n-n%8;for(;f<p;f+=8)i+=e[t+f],a+=e[t+f+1],s+=e[t+f+2],o+=e[t+f+3],l+=e[t+f+4],u+=e[t+f+5],c+=e[t+f+6],d+=e[t+f+7];let h=i+a+(s+o)+(l+u+(c+d));for(;f<n;f++)h+=e[t+f];return h}let r=Math.floor(n/2);return r-=r%8,Ga(e,t,r)+Ga(e,t+r,n-r)}function Va(e){return 0+Ga(e,0,e.length)}function xt(e){const t=e.length;return t===0?NaN:Va(e)/t}function e1(e){const t=e.length;if(t===0)return NaN;const n=Va(e)/t,r=new Float64Array(t);for(let i=0;i<t;i++){const a=e[i]-n;r[i]=a*a}return Math.sqrt(Va(r)/t)}function t1(e){const t=e.length;if(t===0)return NaN;const n=Float64Array.from(e);for(let i=0;i<t;i++)if(Number.isNaN(n[i]))return NaN;n.sort();const r=t>>1;return t%2===1?(0+(-0+n[r]))/1:(0+(-0+n[r-1]+n[r]))/2}function n1(e){const t=[];for(let n=1;n<e.length;n++)t.push(e[n]-e[n-1]);return t}const mw=Number.MAX_SAFE_INTEGER;function gw(){return{k:new Float64Array(4),v:new Float64Array(4)}}const jn=(e,t)=>e<t?e:t,Hn=(e,t)=>e>t?e:t;function yw(e,t,n,r){const i=e.k,a=e.v;for(let s=0;s<4;s++){const o=i[s],l=t[s],u=r>>s&1?Hn(l,o):jn(l,o);a[s]=u===o?a[s]:n[s],i[s]=u}}const ja=[1,0,3,2],bw=[2,3,0,1],ww=[3,2,1,0];function _h(e,t){return Float64Array.of(e[t[0]],e[t[1]],e[t[2]],e[t[3]])}function Or(e,t,n){yw(e,_h(e.k,t),_h(e.v,t),n)}function _w(e){Or(e,ja,10),Or(e,ww,12),Or(e,ja,10)}function $w(e){Or(e,bw,12),Or(e,ja,10)}function bi(e){e.k.reverse(),e.v.reverse()}function Ha(e,t){for(let n=0;n<4;n++){const r=e.k[n],i=t.k[n],a=jn(r,i),s=Hn(r,i),o=a===r,l=e.v[n],u=t.v[n];e.v[n]=o?l:u,t.v[n]=o?u:l,e.k[n]=a,t.k[n]=s}}function vw(e,t,n){for(let r=n>>1;r>=2;r>>=1)for(let i=0;i<n;i+=r)for(let a=0;a<r/2;a++)Ha(e[t+a+i],e[t+a+i+r/2])}function xw(e,t,n){if(n===2)bi(e[t+1]),Ha(e[t],e[t+1]),bi(e[t+1]);else if(n>2)for(let r=0;r<n/2;r++){const i=t+n-r-1;bi(e[i]),Ha(e[t+r],e[i]),bi(e[i])}vw(e,t,n);for(let r=0;r<n;r++)$w(e[t+r])}function Sw(e,t,n,r){let i=64;for(;i>1&&r*2<=i*4;)i>>=1;const a=[];for(let s=0;s<i;s++){const o=gw();for(let l=0;l<4;l++){const u=s*4+l;u<r?(o.v[l]=t[n+u],o.k[l]=e[o.v[l]]):(o.v[l]=mw,o.k[l]=1/0)}a.push(o)}for(let s=0;s<i;s++)_w(a[s]);for(let s=2;s<=i;s*=2)for(let o=0;o<i/s;o++)xw(a,o*s,s);for(let s=0;s<i;s++)for(let o=0;o<4;o++){const l=s*4+o;l<r&&(t[n+l]=a[s].v[o])}}function vn(e,t,n,r,i,a,s){let o=0;const l=[],u=[];for(let m=0;m<4;m++)i[m]>=a?(o++,u.push(r[m])):l.push(r[m]),s.min[m]=jn(i[m],s.min[m]),s.max[m]=Hn(i[m],s.max[m]);const c=new Float64Array(4);let d=0;for(const m of l)c[d++]=m;let f=3;for(const m of u)c[f--]=m;const p=t,h=n-4;for(let m=0;m<4;m++)e[p+m]=c[m];for(let m=0;m<4;m++)e[h+m]=c[m];return o}function r1(e){return jn(jn(e[0],e[1]),jn(e[2],e[3]))}function i1(e){return Hn(Hn(e[0],e[1]),Hn(e[2],e[3]))}function Lt(e,t){return Float64Array.of(e[t],e[t+1],e[t+2],e[t+3])}function qt(e,t){return Float64Array.of(e[t[0]],e[t[1]],e[t[2]],e[t[3]])}function kw(e,t,n,r,i,a){for(let m=(r-n)%4;m>0;--m){const y=e[t[n]];if(a.smallest=y<a.smallest?y:a.smallest,a.biggest=a.biggest<y?y:a.biggest,y<i)++n;else{--r;const b=t[n];t[n]=t[r],t[r]=b}}if(n===r)return n;const s={min:new Float64Array(4).fill(a.smallest),max:new Float64Array(4).fill(a.biggest)},o=()=>{a.smallest=r1(s.min),a.biggest=i1(s.max)};if(r-n===4){const m=Lt(t,n),y=qt(e,m),b=vn(t,n,n+4,m,y,i,s);return o(),n+(4-b)}const l=Lt(t,n),u=qt(e,l),c=Lt(t,r-4),d=qt(e,c);let f=r-4,p=n;for(n+=4,r-=4;r-n!==0;){let m,y;f+4-r<n-p?(r-=4,m=Lt(t,r),y=qt(e,m)):(m=Lt(t,n),y=qt(e,m),n+=4);const b=vn(t,p,f+4,m,y,i,s);f-=b,p+=4-b}let h=vn(t,p,f+4,l,u,i,s);return p+=4-h,h=vn(t,p,p+4,c,d,i,s),p+=4-h,o(),p}function Tw(e,t,n,r,i,a){if(r-n<=128)return kw(e,t,n,r,i,a);for(let h=(r-n)%16;h>0;--h){const m=e[t[n]];if(a.smallest=m<a.smallest?m:a.smallest,a.biggest=a.biggest<m?m:a.biggest,m<i)++n;else{--r;const y=t[n];t[n]=t[r],t[r]=y}}if(n===r)return n;const o={min:new Float64Array(4).fill(a.smallest),max:new Float64Array(4).fill(a.biggest)},l=[],u=[],c=[],d=[];for(let h=0;h<4;h++)u.push(Lt(t,n+4*h)),l.push(qt(e,u[h])),d.push(Lt(t,r-4*(4-h))),c.push(qt(e,d[h]));let f=r-4,p=n;for(n+=16,r-=16;r-n!==0;){const h=[],m=[];if(f+4-r<n-p){r-=16;for(let y=0;y<4;y++)h.push(Lt(t,r+y*4)),m.push(qt(e,h[y]))}else{for(let y=0;y<4;y++)h.push(Lt(t,n+y*4)),m.push(qt(e,h[y]));n+=16}for(let y=0;y<4;y++){const b=vn(t,p,f+4,h[y],m[y],i,o);p+=4-b,f-=b}}for(let h=0;h<4;h++){const m=vn(t,p,f+4,u[h],l[h],i,o);p+=4-m,f-=m}for(let h=0;h<4;h++){const m=vn(t,p,f+4,d[h],c[h],i,o);p+=4-m,f-=m}return a.smallest=r1(o.min),a.biggest=i1(o.max),p}function Ew(e,t,n,r){if(r-n>=4){const i=Math.floor((r-n)/4),a=[e[t[n+i]],e[t[n+2*i]],e[t[n+3*i]],e[t[n+4*i]]];return a.sort((s,o)=>s-o),a[2]}return e[t[r]]}function Iw(e,t,n,r){const i=(c,d)=>e[c]<e[d],a=(c,d)=>{const f=t[c];t[c]=t[d],t[d]=f},s=(c,d)=>{for(let f=c+1;f<d;f++){const p=t[f];if(i(p,t[c])){for(let h=f;h>c;h--)t[h]=t[h-1];t[c]=p}else{let h=f;for(let m=h-1;i(p,t[m]);m--)t[h]=t[m],h=m;t[h]=p}}},o=(c,d,f)=>{i(t[d],t[c])&&a(d,c),i(t[f],t[d])&&(a(f,d),i(t[d],t[c])&&a(d,c))},l=(c,d,f)=>{let p=d+1;for(;c<d&&!i(t[d-1],t[d])&&!i(t[d],t[d-1]);)--d;for(;p<f&&!i(t[p],t[d])&&!i(t[d],t[p]);)++p;let h=p,m=d;for(;;){for(;h<f;++h)if(!i(t[d],t[h])){if(i(t[h],t[d]))break;p!==h&&a(p,h),++p}for(;c<m;--m){const y=m-1;if(!i(t[y],t[d])){if(i(t[d],t[y]))break;--d!==y&&a(d,y)}}if(m===c&&h===f)return[d,p];m===c?(p!==h&&a(d,p),++p,a(d,h),++d,++h):h===f?(--m!==--d&&a(m,d),a(d,--p)):(a(h,--m),++h)}},u=(c,d,f)=>{for(;;){if(d-c<=32){s(c,d);return}if(f<=0){const $=Array.from(t.subarray(c,d));$.sort((_,v)=>e[_]<e[v]?-1:e[v]<e[_]?1:0);for(let _=0;_<$.length;_++)t[c+_]=$[_];return}const p=c+(d-c>>1),h=d-1,m=h-c;if(40<m){const $=m+1>>3,_=$<<1;o(c,c+$,c+_),o(p-$,p,p+$),o(h-_,h-$,h),o(c+$,p,h-$)}else o(c,p,h);const[y,b]=l(c,p,d);f=(f>>1)+(f>>2),y-c<d-b?(u(c,y,f),c=b):(u(b,d,f),d=y)}};u(n,r,r-n)}function Ka(e,t,n,r,i){if(i<=0){Iw(e,t,n,r+1);return}if(r+1-n<=256){Sw(e,t,n,r+1-n);return}const a=Ew(e,t,n,r),s={smallest:1/0,biggest:-1/0},o=Tw(e,t,n,r+1,a,s);a!==s.smallest&&Ka(e,t,n,o-1,i-1),a!==s.biggest&&Ka(e,t,o,r,i-1)}function Mw(e){const t=e.length,n=Float64Array.from(e),r=new Float64Array(t);for(let i=0;i<t;i++)r[i]=i;if(t>1){let i=!1;for(let s=0;s<t;s++)Number.isNaN(n[s])&&(i=!0);if(i){const s=Array.from(r);return s.sort((o,l)=>{const u=Number.isNaN(n[o]),c=Number.isNaN(n[l]);return u||c?u===c?0:u?1:-1:n[o]<n[l]?-1:n[l]<n[o]?1:0}),s}let a=!0;for(let s=1;s<t;s++)if(n[s]<n[s-1]){a=!1;break}a||Ka(n,r,0,t-1,2*Math.floor(Math.log2(t)))}return Array.from(r)}function Wi(e,t){if(t===0)throw new RangeError("float floor division by zero");let n=e%t,r=(e-n)/t;n!==0&&t<0!=n<0&&(n+=t,r-=1);let i;if(r!==0)i=Math.floor(r),r-i>.5&&(i+=1);else{const a=e/t;i=a<0||Object.is(a,-0)?-0:0}return i}function $h(e){const t=Math.trunc(e);return Math.abs(e-t)>=.5?t+(e<0?-1:1):t}function ut(e){if(!Number.isFinite(e))throw new RangeError("cannot convert float to integer");let t=$h(e);return Math.abs(e-t)===.5&&(t=2*$h(e/2)),t+0}const At=5,zw=4;function Aw(e){return e/3}function Xa(e){return 5*e}function Cw(e){return e/5}function s1(e){return 2*e}function Ow(e){return 2*e}function Rw(e){return 3*e}function Nw(e){return 4*e}function Bw(e){return ut(e*2)}function Dw(e){return 0}function Pw(e){return 2*e}function Uw(e){return 3*e}const Lw=10,qw=1,Fw=50,Ww=10,Gw=1.285714;function Vw(e){const t=Math.floor(e),n=e-t;return n>.5?t+1:n<.5||t%2===0?t:t+1}function vh(e,t){const n=new Uint8Array(e*t);if(e===1&&t===1)return n[0]=1,{data:n,width:e,height:t};const r=Math.trunc(t/2),i=Math.trunc(e/2),a=r?1/(r*r):0;for(let s=0;s<t;s++){let o=0,l=0;const u=s-r;if(Math.abs(u)<=r){const c=Vw(i*Math.sqrt((r*r-u*u)*a));o=Math.max(i-c,0),l=Math.min(i+c+1,e)}for(let c=o;c<l;c++)n[s*e+c]=1}return{data:n,width:e,height:t}}function jw(e,t){return{data:new Uint8Array(e*t).fill(1),width:e,height:t}}function Hw(e,t,n,r,i,a){if(i===1&&r===0)return e;const s=a?0:255,o=Math.max(i,Math.abs(r))+1,l=t+2*o;let u=1;for(;u*2<=i;)u*=2;let c=new Uint8Array(l),d=new Uint8Array(l);const f=new Uint8Array(t*n),p=r+i-u;for(let h=0;h<n;h++){c.fill(s);const m=h*t;for(let y=0;y<t;y++)c[o+y]=e[m+y];for(let y=1;y<u;y*=2){if(a)for(let $=0;$<l;$++){const _=c[$],v=$+y<l?c[$+y]:0;d[$]=_>v?_:v}else for(let $=0;$<l;$++){const _=c[$],v=$+y<l?c[$+y]:255;d[$]=_<v?_:v}const b=c;c=d,d=b}for(let y=0;y<t;y++){const b=c[o+y+r],$=c[o+y+p];f[m+y]=a?b>$?b:$:b<$?b:$}}return f}function a1(e,t,n){const{width:r,height:i}=e,a=t.width,s=t.height,o=a>>1,l=s>>1,u=n?0:255,c=new Uint8Array(r*i).fill(u);if(a*s===1&&t.data[0]===1)return{data:e.data.slice(),width:r,height:i};const d=new Map;for(let f=0;f<s;f++){let p=0;for(;p<a;)if(t.data[f*a+p]){let h=p;for(;h<a&&t.data[f*a+h];)h++;const m=`${p},${h-p}`;let y=d.get(m);y||d.set(m,y={start:p-o,len:h-p,ys:[]}),y.ys.push(f),p=h}else p++}for(const f of d.values()){const p=Hw(e.data,r,i,f.start,f.len,n),h=new Uint8Array(i);for(let m=0;m<i;m++){const y=m*r;let b=!0;for(let $=0;$<r;$++)if(p[y+$]!==u){b=!1;break}h[m]=b?1:0}for(const m of f.ys){const y=m-l,b=Math.max(0,-y),$=Math.min(i,i-y);for(let _=b;_<$;_++){const v=_+y;if(h[v])continue;const S=_*r,M=v*r;if(n)for(let E=0;E<r;E++){const x=p[M+E];x>c[S+E]&&(c[S+E]=x)}else for(let E=0;E<r;E++){const x=p[M+E];x<c[S+E]&&(c[S+E]=x)}}}}return{data:c,width:r,height:i}}function o1(e,t){return a1(e,t,!0)}function Kw(e,t){return a1(e,t,!1)}function Xw(e,t){const n=e.data.length,r=new Uint8Array(n);for(let i=0;i<n;i++){const a=e.data[i]-t.data[i];r[i]=a<0?0:a}return{data:r,width:e.width,height:e.height}}function Yw(e){return o1(e,jw(3,5))}function Zw(e,t){const n=[];for(const r of e)r.size[1]<Uw(t)||r.size[0]>Pw(t)||n.push(r);return n}const xh=[1,1,0,-1,-1,-1,0,1],Sh=[0,-1,-1,-1,0,1,1,1];function Lo(e){const t=e.width,n=e.height,r=t+2,i=n+2,a=new Int8Array(r*i),s=e.data;for(let Y=0;Y<n;Y++){const te=Y*t,ne=(Y+1)*r+1;for(let se=0;se<t;se++)s[te+se]!==0&&(a[ne+se]=1)}const o=new Int32Array(8);for(let Y=0;Y<8;Y++)o[Y]=xh[Y]+Sh[Y]*r;const l=[-1],u=[-1],c=[-1],d=[-1],f=[-1],p=[!0],h=[0],m=[0],y=[t+2],b=[i],$=[0],_=[0],v=[0],S=[0],M=new Int32Array(128).fill(-1);let E=new Int32Array(65536),x=0;const z=(Y,te)=>{if(x+2>E.length){const ne=new Int32Array(E.length*2);ne.set(E),E=ne}E[x++]=Y,E[x++]=te},A=(Y,te)=>{const ne=u[Y];ne!==-1&&(c[ne]=te,d[te]=ne),u[Y]=te,l[te]=Y,c[te]=-1},N=(Y,te,ne)=>{const se=Y,Z=ne?0:4;let ae=Z,_e=0;do ae=ae-1&7,_e=se+o[ae];while(a[_e]===0&&ae!==Z);let Ne=se,Oe=0;if(ae!==Z)for(;;){for(ae>15&&(ae=15);ae<15&&(++ae,Oe=Ne+o[ae&7],a[Oe]===0););if(Ne===te){if((a[Ne]&128)===0)return!0;let ve=ae;for(;;){ve=ve-1&7;const kt=Ne+o[ve];if(a[kt]!==0)break;if(ve===0)return!0}}if(Oe===se&&Ne===_e)break;Ne=Oe,ae=ae+4&7}else return Ne===te;return!1},R=(Y,te,ne,se,Z,ae)=>{const _e=te;let Ne=Z,Oe=ae,ve=Ne,kt=Oe,an=Ne,Gt=Oe,Ye=se?0:4,Ae=Ye,On=0;do Ae=Ae-1&7,On=_e+o[Ae];while(a[On]===0&&Ae!==Ye);if(v[Y]=x>>1,Ae===Ye)a[_e]=ne|128,z(Ne,Oe);else{let Ze=_e,on=0,Rn=Ae^4;for(;;){for(Ye=Ae,Ae>15&&(Ae=15);Ae<15&&(++Ae,on=Ze+o[Ae&7],a[on]===0););if(Ae&=7,Ae-1>=0&&Ae-1<Ye?a[Ze]=ne|128:a[Ze]===1&&(a[Ze]=ne),Ae!==Rn&&z(Ne,Oe),Ae!==Rn&&(Ne<ve?ve=Ne:Ne>an&&(an=Ne),Oe<kt?kt=Oe:Oe>Gt&&(Gt=Oe)),Rn=Ae,Ne+=xh[Ae],Oe+=Sh[Ae],on===_e&&Ze===On)break;Ze=on,Ae=Ae+4&7}}S[Y]=(x>>1)-v[Y],an-=ve-1,Gt-=kt-1,h[Y]=ve+1,m[Y]=kt+1,y[Y]=an,b[Y]=Gt},P=(Y,te,ne,se)=>{const Z=ne*r+Y;let ae=-1,_e=M[se];for(;_e!==-1;){if(Y-h[_e]<y[_e]&&te-m[_e]<b[_e]){if(ae!==-1&&N(_[ae]*r+$[ae],Z,p[ae]))break;ae=_e}_e=f[_e]}return ae};let O=2;const D=r-1,V=i-1;let Q=1,L=1,G=0,U=1,q=a[L*r+Q-1];for(;L<V;L++){let Y=0;const te=L*r;for(;Q<D;Q++){for(;Q<D&&(Y=a[te+Q])===q;Q++);if(Q>=D)break;let ne=!1,se=!0;if(q===0&&Y===1||(Y!==0||q<1?se=!1:((q&-2)!==0&&(G=Q-1),ne=!0)),se){let Z=-1;if(G<=0)Z=0;else{const Oe=a[U*r+G]&127;Z=P(G,U,L,Oe),p[Z]===ne&&(Z=l[Z]!==-1?l[Z]:0)}G=Q-(ne?1:0);const ae=l.length;l.push(-1),u.push(-1),c.push(-1),d.push(-1),p.push(ne);const _e=Q-(ne?1:0),Ne=O;O=O+1&127,O===0&&(O=3),$.push(_e),_.push(L),h.push(0),m.push(0),y.push(0),b.push(0),v.push(0),S.push(0),R(ae,L*r+_e,Ne,ne,_e-1,L-1),f.push(M[Ne]),M[Ne]=ae,A(Z,ae),q=a[te+Q];continue}q=Y,(q&-2)!==0&&(G=Q)}G=0,U=L+1,Q=1,q=0}if(l.length===1)return[];const ee=[],W=[0],j=[];for(;W.length>0;){const Y=W.pop();Y!==0&&ee.push(E.slice(v[Y]*2,(v[Y]+S[Y])*2)),j.length=0;let te=u[Y];for(;te!==-1;)j.push(te),te=d[te];for(let ne=j.length-1;ne>=0;ne--)W.push(j[ne])}return ee}const Hi=2220446049250313e-31,Wr=22250738585072014e-324*(1+2220446049250313e-31);function qe(e,t){const n=Math.abs(e);return t>=0?n:-n}function Qw(e,t){let n=1,r=e,i=t;if(i!==0){i<0&&(i=-i,r=1/r);let a=i>>>0;for(;(a&1)!==0&&(n*=r),a>>>=1,a!==0;)r*=r}return n}function kh(e,t,n,r){if(e<1||r<1)return 0;if(e===1)return Math.abs(t[n]);let i=0,a=1;const s=(e-1)*r+1;for(let o=1;o<=s;o+=r){const l=t[n+o-1];if(l!==0){const u=Math.abs(l);if(i<u){const c=i/u;a=a*(c*c)+1,i=u}else{const c=u/i;a+=c*c}}}return i*Math.sqrt(a)}function Th(e,t){const n=Number.isNaN(e),r=Number.isNaN(t);let i=0;if(n&&(i=e),r&&(i=t),!(n||r)){const a=Math.abs(e),s=Math.abs(t),o=Math.max(a,s),l=Math.min(a,s);if(l===0)i=o;else{const u=l/o;i=o*Math.sqrt(u*u+1)}}return i}function Gi(e,t,n,r,i){if(!(e<=0||i<=0))for(let a=0;a<e;a++)n[r+a*i]*=t}function Zn(e,t,n,r,i,a,s){for(let o=0;o<e;o++){const l=t[n+o*r];t[n+o*r]=i[a+o*s],i[a+o*s]=l}}function Eh(e,t,n,r,i,a,s,o,l){for(let u=0;u<e;u++){const c=n+u*r,d=a+u*s,f=o*t[c]+l*i[d];i[d]=o*i[d]-l*t[c],t[c]=f}}function Ih(e,t,n,r,i,a,s,o,l,u,c,d){if(t===0||n===0)return;const f=e==="N"?t:n;for(let p=0;p<f;p++)c[d+p]=0;if(e==="N"){let p=0;for(let h=0;h<n;h++){const m=r*o[l+p];for(let y=0;y<t;y++)c[d+y]+=m*i[a+y+h*s];p+=u}}else{let p=0;for(let h=0;h<n;h++){let m=0;for(let y=0;y<t;y++)m+=i[a+y+h*s]*o[l+y*u];c[d+p]+=r*m,p+=1}}}function Mh(e,t,n,r,i,a,s,o,l,u,c,d){if(e===0||t===0||n===0)return;let f=0;for(let p=0;p<t;p++){if(s[o+f]!==0){const h=n*s[o+f];for(let m=0;m<e;m++)u[c+m+p*d]+=r[i+m*a]*h}f+=l}}function Jw(e,t,n,r,i){if(t===0||n[r+(t-1)*i]!==0||n[r+(e-1)+(t-1)*i]!==0)return t;for(let a=t;a>=1;a--)for(let s=1;s<=e;s++)if(n[r+(s-1)+(a-1)*i]!==0)return a;return 0}function e_(e,t,n,r,i){if(e===0||n[r+(e-1)]!==0||n[r+(e-1)+(t-1)*i]!==0)return e;let a=0;for(let s=1;s<=t;s++){let o=e;for(;n[r+Math.max(o,1)-1+(s-1)*i]===0&&o>=1;)o--;a=Math.max(a,o)}return a}function Ya(e,t,n,r,i){if(e<=1)return 0;let a=kh(e-1,t,r,i);if(a===0)return 0;let s=t[n],o=-qe(Th(s,a),s);const l=Wr/Hi;let u=0;if(Math.abs(o)<l){const d=1/l;do u++,Gi(e-1,d,t,r,i),o*=d,s*=d;while(Math.abs(o)<l&&u<20);a=kh(e-1,t,r,i),o=-qe(Th(s,a),s)}const c=(o-s)/o;Gi(e-1,1/(s-o),t,r,i);for(let d=1;d<=u;d++)o*=l;return t[n]=o,c}function Qn(e,t,n,r,i,a,s,o,l,u,c){const d=e==="L";let f=0,p=0;if(s!==0){f=d?t:n;let h=a>0?(f-1)*a:0;for(;f>0&&r[i+h]===0;)f--,h-=a;p=d?Jw(f,n,o,l,u):e_(t,f,o,l,u)}d?f>0&&(Ih("T",f,p,1,o,l,u,r,i,a,c,0),Mh(f,p,-s,r,i,a,c,0,1,o,l,u)):f>0&&(Ih("N",p,f,1,o,l,u,r,i,a,c,0),Mh(p,f,-s,c,0,1,r,i,a,o,l,u))}function t_(e,t,n,r,i,a,s,o){const l=Math.min(e,t);for(let u=1;u<=l;u++){const c=r+(u-1)+(u-1)*i;if(a[s+u-1]=Ya(e-u+1,n,c,r+(Math.min(u+1,e)-1)+(u-1)*i,1),u<t){const d=n[c];n[c]=1,Qn("L",e-u+1,t-u,n,c,1,a[s+u-1],n,r+(u-1)+u*i,i,o),n[c]=d}}}function n_(e,t,n,r,i,a,s,o,l){if(!(t<=0)){for(let u=n+1;u<=t;u++){for(let c=1;c<=e;c++)r[i+(c-1)+(u-1)*a]=0;r[i+(u-1)+(u-1)*a]=1}for(let u=n;u>=1;u--){const c=i+(u-1)+(u-1)*a;u<t&&(r[c]=1,Qn("L",e-u+1,t-u,r,c,1,s[o+u-1],r,i+(u-1)+u*a,a,l)),u<e&&Gi(e-u,-s[o+u-1],r,c+1,1),r[c]=1-s[o+u-1];for(let d=1;d<=u-1;d++)r[i+(d-1)+(u-1)*a]=0}}}function r_(e,t,n,r,i,a,s,o,l,u){if(e<t)throw new Error("dgebd2: m < n not ported");for(let c=1;c<=t;c++){const d=r+(c-1)+(c-1)*i;if(o[c-1]=Ya(e-c+1,n,d,r+(Math.min(c+1,e)-1)+(c-1)*i,1),a[c-1]=n[d],n[d]=1,c<t&&Qn("L",e-c+1,t-c,n,d,1,o[c-1],n,r+(c-1)+c*i,i,u),n[d]=a[c-1],c<t){const f=r+(c-1)+c*i;l[c-1]=Ya(t-c,n,f,r+(c-1)+(Math.min(c+2,t)-1)*i,i),s[c-1]=n[f],n[f]=1,Qn("R",e-c,t-c,n,f,i,l[c-1],n,r+c+c*i,i,u),n[f]=s[c-1]}else l[c-1]=0}}function i_(e,t,n,r,i,a,s,o,l,u,c,d,f,p){if(n===0||r===0||i===0)return;let h,m,y;h=i,m=1,y=-1;let b=n,$=r,_=1,v=1;for(let S=h;y<0?S>=m:S<=m;S+=y){b=n-S+1,_=S;const M=s+(S-1)+(S-1)*o,E=a[M];a[M]=1,Qn(e,b,$,a,M,1,l[u+S-1],c,d+(_-1)+(v-1)*f,f,p),a[M]=E}}function s_(e,t,n,r,i,a,s,o,l,u,c,d,f,p){if(n===0||r===0||i===0)return;let h,m,y;h=i,m=1,y=-1;let b=n,$=r,_=1,v=1;for(let S=h;y<0?S>=m:S<=m;S+=y){$=r-S+1,v=S;const M=s+(S-1)+(S-1)*o,E=a[M];a[M]=1,Qn(e,b,$,a,M,o,l[u+S-1],c,d+(_-1)+(v-1)*f,f,p),a[M]=E}}function Qt(e,t){const i=Qw(2,Math.trunc(Math.log(Wr/Hi)/Math.log(2)/2)),a=1/i;if(t===0)return[1,0,e];if(e===0)return[0,1,t];let s=e,o=t,l=Math.max(Math.abs(s),Math.abs(o)),u,c,d;if(l>=a){let f=0;do f++,s*=i,o*=i,l=Math.max(Math.abs(s),Math.abs(o));while(l>=a);d=Math.sqrt(s*s+o*o),u=s/d,c=o/d;for(let p=1;p<=f;p++)d*=a}else if(l<=i){let f=0;do f++,s*=a,o*=a,l=Math.max(Math.abs(s),Math.abs(o));while(l<=i);d=Math.sqrt(s*s+o*o),u=s/d,c=o/d;for(let p=1;p<=f;p++)d*=i}else d=Math.sqrt(s*s+o*o),u=s/d,c=o/d;return Math.abs(e)>Math.abs(t)&&u<0&&(u=-u,c=-c,d=-d),[u,c,d]}function zh(e,t,n){const r=Math.abs(e),i=Math.abs(t),a=Math.abs(n),s=Math.min(r,a),o=Math.max(r,a);let l,u;if(s===0)if(l=0,o===0)u=i;else{const c=Math.min(o,i)/Math.max(o,i);u=Math.max(o,i)*Math.sqrt(c*c+1)}else if(i<o){const c=s/o+1,d=(o-s)/o,f=i/o,p=f*f,h=2/(Math.sqrt(c*c+p)+Math.sqrt(d*d+p));l=s*h,u=o/h}else{const c=o/i;if(c===0)l=s*o/i,u=i;else{const d=s/o+1,f=(o-s)/o,p=d*c,h=f*c,m=1/(Math.sqrt(p*p+1)+Math.sqrt(h*h+1));l=s*m*c,l+=l,u=i/(m+m)}}return[l,u]}function a_(e,t,n){let r=e,i=Math.abs(r),a=n,s=Math.abs(n),o=1;const l=s>i;if(l){o=3;let M=r;r=a,a=M,M=i,i=s,s=M}const u=t,c=Math.abs(u);let d,f,p,h,m,y;if(c===0)d=s,f=i,p=1,h=1,m=0,y=0;else{let M=!0;if(d=0,f=0,p=0,h=0,m=0,y=0,c>i&&(o=2,i/c<Hi&&(M=!1,f=c,s>1?d=i/(c/s):d=i/c*s,p=1,m=a/u,y=1,h=r/u)),M){const E=i-s;let x;E===i?x=1:x=E/i;const z=u/r;let A=2-x;const N=z*z,R=A*A,P=Math.sqrt(R+N);let O;x===0?O=Math.abs(z):O=Math.sqrt(x*x+N);const D=(P+O)*.5;d=s/D,f=i*D,N===0?x===0?A=qe(2,r)*qe(1,u):A=u/qe(E,r)+z/A:A=(z/(P+A)+z/(O+x))*(D+1),x=Math.sqrt(A*A+4),h=2/x,y=A/x,p=(h+y*z)/D,m=a/r*y/D}}let b,$,_,v;l?(b=y,$=h,_=m,v=p):(b=p,$=m,_=h,v=y);let S=1;return o===1&&(S=qe(1,_)*qe(1,b)*qe(1,e)),o===2&&(S=qe(1,v)*qe(1,b)*qe(1,t)),o===3&&(S=qe(1,v)*qe(1,$)*qe(1,n)),f=qe(f,S),d=qe(d,S*qe(1,e)*qe(1,n)),[d,f,v,_,$,b]}function Jt(e,t,n,r,i,a,s,o,l,u){if(n===0||r===0)return;const c=(d,f)=>l+(d-1)+(f-1)*u;if(e==="L"){const d=f=>{const p=i[a+f-1],h=i[s+f-1];if(p!==1||h!==0)for(let m=1;m<=r;m++){const y=o[c(f+1,m)];o[c(f+1,m)]=p*y-h*o[c(f,m)],o[c(f,m)]=h*y+p*o[c(f,m)]}};if(t==="F")for(let f=1;f<=n-1;f++)d(f);else for(let f=n-1;f>=1;f--)d(f)}else{const d=f=>{const p=i[a+f-1],h=i[s+f-1];if(p!==1||h!==0)for(let m=1;m<=n;m++){const y=o[c(m,f+1)];o[c(m,f+1)]=p*y-h*o[c(m,f)],o[c(m,f)]=h*y+p*o[c(m,f)]}};if(t==="F")for(let f=1;f<=r-1;f++)d(f);else for(let f=r-1;f>=1;f--)d(f)}}const o_=64*Math.SQRT2;function u_(e,t,n,r,i,a,s,o,l,u,c,d){if(e===0)return 0;const f=(G,U)=>i+(G-1)+(U-1)*a,p=(G,U)=>l+(G-1)+(U-1)*u,h=G=>t[G-1],m=G=>n[G-1];let y=0;const b=()=>{for(let G=1;G<=e;G++)t[G-1]<0&&(t[G-1]=-t[G-1],s>0&&Gi(s,-1,r,f(G,1),a));for(let G=1;G<=e-1;G++){let U=1,q=t[0];for(let ee=2;ee<=e+1-G;ee++)t[ee-1]<=q&&(U=ee,q=t[ee-1]);U!==e+1-G&&(t[U-1]=t[e-G],t[e-G]=q,s>0&&Zn(s,r,f(U,1),a,r,f(e+1-G,1),a),c>0&&Zn(c,o,p(1,U),1,o,p(1,e+1-G),1))}};if(e===1)return b(),0;const $=e-1,_=$+$,v=_+$;let S=0;const M=Hi,E=Wr,z=Math.max(10,Math.min(100,o_))*M;let A=0;for(let G=1;G<=e;G++)A=Math.max(A,Math.abs(h(G)));for(let G=1;G<=e-1;G++)A=Math.max(A,Math.abs(m(G)));let N=0,R;{let G=Math.abs(h(1));if(G!==0){let U=G;for(let q=2;q<=e&&(U=Math.abs(h(q))*(U/(U+Math.abs(m(q-1)))),G=Math.min(G,U),G!==0);q++);}G/=Math.sqrt(e),R=Math.max(z*G,e*(e*E)*6)}const P=e*6;let O=0,D=-1,V=-1,Q=-1,L=e;e:for(;!(L<=1);){if(D>=e&&(D-=e,O++,O>=P)){y=0;for(let W=1;W<=e-1;W++)n[W-1]!==0&&y++;return y}let G=Math.abs(h(L)),U=0,q=!1;for(let W=1;W<=L-1;W++){U=L-W;const j=Math.abs(h(U)),Y=Math.abs(m(U));if(Y<=R){q=!0;break}G=Math.max(Math.max(G,j),Y)}if(A=G,q){if(n[U-1]=0,U===L-1){L--;continue e}}else U=0;if(U++,U===L-1){const[W,j,Y,te,ne,se]=a_(h(L-1),m(L-1),h(L));t[L-2]=j,n[L-2]=0,t[L-1]=W,s>0&&Eh(s,r,f(L-1,1),a,r,f(L,1),a,te,Y),c>0&&Eh(c,o,p(1,L-1),1,o,p(1,L),1,se,ne),L-=2;continue e}if((U>Q||L<V)&&(Math.abs(h(U))>=Math.abs(h(L))?S=1:S=2),S===1){if(Math.abs(m(L-1))<=Math.abs(z)*Math.abs(h(L))){n[L-2]=0;continue e}let W=Math.abs(h(U));N=W;for(let j=U;j<=L-1;j++){if(Math.abs(m(j))<=z*W){n[j-1]=0;continue e}W=Math.abs(h(j+1))*(W/(W+Math.abs(m(j)))),N=Math.min(N,W)}}else{if(Math.abs(m(U))<=Math.abs(z)*Math.abs(h(U))){n[U-1]=0;continue e}let W=Math.abs(h(L));N=W;for(let j=L-1;j>=U;j--){if(Math.abs(m(j))<=z*W){n[j-1]=0;continue e}W=Math.abs(h(j))*(W/(W+Math.abs(m(j)))),N=Math.min(N,W)}}V=U,Q=L;let ee;if(e*z*(N/A)<=Math.max(M,z*.01))ee=0;else{let W;if(S===1?(W=Math.abs(h(U)),ee=zh(h(L-1),m(L-1),h(L))[0]):(W=Math.abs(h(L)),ee=zh(h(U),m(U),h(U+1))[0]),W>0){const j=ee/W;j*j<M&&(ee=0)}}if(D=D+L-U,ee===0)if(S===1){let W=1,j=1,Y=0,te=0;for(let se=U;se<=L-1;se++){let Z;[W,Y,Z]=Qt(h(se)*W,m(se)),se>U&&(n[se-2]=te*Z);let ae;[j,te,ae]=Qt(j*Z,h(se+1)*Y),t[se-1]=ae,d[se-U]=W,d[se-U+$]=Y,d[se-U+_]=j,d[se-U+v]=te}const ne=h(L)*W;t[L-1]=ne*j,n[L-2]=ne*te,s>0&&Jt("L","F",L-U+1,s,d,0,e-1,r,f(U,1),a),c>0&&Jt("R","F",c,L-U+1,d,_,v,o,p(1,U),u),Math.abs(m(L-1))<=R&&(n[L-2]=0)}else{let W=1,j=1,Y=0,te=0;for(let se=L;se>=U+1;se--){let Z;[W,Y,Z]=Qt(h(se)*W,m(se-1)),se<L&&(n[se-1]=te*Z);let ae;[j,te,ae]=Qt(j*Z,h(se-1)*Y),t[se-1]=ae,d[se-U-1]=W,d[se-U-1+$]=-Y,d[se-U-1+_]=j,d[se-U-1+v]=-te}const ne=h(U)*W;t[U-1]=ne*j,n[U-1]=ne*te,s>0&&Jt("L","B",L-U+1,s,d,_,v,r,f(U,1),a),c>0&&Jt("R","B",c,L-U+1,d,0,e-1,o,p(1,U),u),Math.abs(m(U))<=R&&(n[U-1]=0)}else if(S===1){let W=(Math.abs(h(U))-ee)*(qe(1,h(U))+ee/h(U)),j=m(U),Y=0,te=0,ne=0,se=0;for(let Z=U;Z<=L-1;Z++){let ae;[Y,te,ae]=Qt(W,j),Z>U&&(n[Z-2]=ae),W=Y*h(Z)+te*m(Z),n[Z-1]=Y*m(Z)-te*h(Z),j=te*h(Z+1),t[Z]=Y*h(Z+1),[ne,se,ae]=Qt(W,j),t[Z-1]=ae,W=ne*m(Z)+se*h(Z+1),t[Z]=ne*h(Z+1)-se*m(Z),Z<L-1&&(j=se*m(Z+1),n[Z]=ne*m(Z+1)),d[Z-U]=Y,d[Z-U+$]=te,d[Z-U+_]=ne,d[Z-U+v]=se}n[L-2]=W,s>0&&Jt("L","F",L-U+1,s,d,0,e-1,r,f(U,1),a),c>0&&Jt("R","F",c,L-U+1,d,_,v,o,p(1,U),u),Math.abs(m(L-1))<=R&&(n[L-2]=0)}else{let W=(Math.abs(h(L))-ee)*(qe(1,h(L))+ee/h(L)),j=m(L-1),Y=0,te=0,ne=0,se=0;for(let Z=L;Z>=U+1;Z--){let ae;[Y,te,ae]=Qt(W,j),Z<L&&(n[Z-1]=ae),W=Y*h(Z)+te*m(Z-1),n[Z-2]=Y*m(Z-1)-te*h(Z),j=te*h(Z-1),t[Z-2]=Y*h(Z-1),[ne,se,ae]=Qt(W,j),t[Z-1]=ae,W=ne*m(Z-1)+se*h(Z-1),t[Z-2]=ne*h(Z-1)-se*m(Z-1),Z>U+1&&(j=se*m(Z-2),n[Z-3]=ne*m(Z-2)),d[Z-U-1]=Y,d[Z-U-1+$]=-te,d[Z-U-1+_]=ne,d[Z-U-1+v]=-se}n[U-1]=W,Math.abs(m(U))<=R&&(n[U-1]=0),s>0&&Jt("L","B",L-U+1,s,d,_,v,r,f(U,1),a),c>0&&Jt("R","B",c,L-U+1,d,0,e-1,o,p(1,U),u)}}return b(),y}function l_(e,t,n,r,i,a,s,o,l,u){if(e===0)return 0;const c=u_(e,t,n,r,i,a,e,s,o,l,e,u);for(let d=1;d<=e;d++){let f=d,p=t[d-1];for(let h=d+1;h<=e;h++)t[h-1]<p&&(f=h,p=t[h-1]);f!==d&&(t[f-1]=t[d-1],t[d-1]=p,Zn(e,r,i+(f-1),a,r,i+(d-1),a),Zn(e,s,o+(f-1)*l,1,s,o+(d-1)*l,1))}return c}function Za(e,t,n,r,i,a,s,o){if(o==="L")for(let l=1;l<=Math.min(e,t);l++)for(let u=l+1;u<=e;u++)i[a+(u-1)+(l-1)*s]=n;else for(let l=1;l<=t;l++)for(let u=1;u<=e;u++)i[a+(u-1)+(l-1)*s]=n;for(let l=1;l<=Math.min(e,t);l++)i[a+(l-1)+(l-1)*s]=r}function c_(e,t,n,r,i,a,s,o,l){if(e===0)return 0;if(e===1)return r[i]=qe(1,t[0]),s[o]=1,t[0]=Math.abs(t[0]),0;if(e>25)throw new Error("dbdsdc: divide and conquer path (n > 25) not ported");Za(e,e,0,1,r,i,a,"A"),Za(e,e,0,1,s,o,l,"A");const u=new Float64Array(4*e+8),c=l_(e,t,n,s,o,l,r,i,a,u);for(let d=2;d<=e;d++){const f=d-1;let p=f,h=t[f-1];for(let m=d;m<=e;m++)t[m-1]>h&&(p=m,h=t[m-1]);p!==f&&(t[p-1]=t[f-1],t[f-1]=h,Zn(e,r,i+(f-1)*a,1,r,i+(p-1)*a,1),Zn(e,s,o+(f-1),l,s,o+(p-1),l))}return c}function d_(e,t,n,r,i,a,s,o,l,u,c,d){for(let f=0;f<t;f++){for(let p=0;p<e;p++)u[c+p+f*d]=0;for(let p=0;p<n;p++){const h=1*s[o+p+f*l];for(let m=0;m<e;m++)u[c+m+f*d]+=h*r[i+m+p*a]}}}function f_(e,t,n,r,i,a){if(Math.min(t,n)===0)return 0;let s=0;for(let o=0;o<n;o++)for(let l=0;l<t;l++){const u=Math.abs(r[i+l+o*a]);(s<u||Number.isNaN(u))&&(s=u)}return s}function wi(e,t,n,r,i,a,s){if(r===0||n===0)return;const o=Wr,l=1/o;let u=e,c=t;for(;;){const d=u*o;let f,p;if(d===u)f=c/u,p=!0;else{const h=c/l;h===c?(f=c,p=!0,u=1):Math.abs(d)>Math.abs(c)&&c!==0?(f=o,p=!1,u=d):Math.abs(h)>Math.abs(u)?(f=l,p=!1,c=h):(f=c/u,p=!0)}for(let h=0;h<r;h++)for(let m=0;m<n;m++)i[a+m+h*s]*=f;if(p)break}}function h_(e,t,n,r,i){const a=r,s=i,o=Math.min(r,i),l=Math.trunc(o*11/6);if(r<i||r<l||i>25)throw new Error("lapackSvdOverwrite: only dgesdd path 2 (m >= 11n/6, n <= 25) is ported");const c=Math.sqrt(Wr)/4440892098500626e-31,d=1/c,f=f_("M",r,i,e,0,a);let p=0;f>0&&f<c?(p=1,wi(f,c,r,i,e,0,a)):f>d&&(p=1,wi(f,d,r,i,e,0,a));const h=new Float64Array(i),m=new Float64Array(Math.max(r,i)*4+64),y=new Float64Array(i*i);t_(r,i,e,0,a,h,0,m);for(let E=0;E<i;E++)for(let x=0;x<=E;x++)y[x+E*i]=e[x+E*a];Za(i-1,i-1,0,0,y,1,i,"L"),n_(r,i,i,e,0,a,h,0,m);const b=new Float64Array(i),$=new Float64Array(i),_=new Float64Array(i);r_(i,i,y,0,i,t,b,$,_,m);const v=new Float64Array(i*i),S=new Float64Array(i*i);c_(i,t,b,v,0,i,S,0,s),i_("L","N",i,i,i,y,0,i,$,0,v,0,i,m),i>1&&s_("R","N",i,i-1,i-1,y,i,i,_,0,S,s,s,m);const M=new Float64Array(r*i);d_(r,i,i,e,0,a,v,0,i,M,0,r),e.set(M),p===1&&(f>d&&wi(d,f,o,1,t,0,o),f<c&&wi(c,f,o,1,t,0,o));for(let E=0;E<i;E++)for(let x=0;x<i;x++)n[E*i+x]=S[E+x*s]}const p_=4164903690n,Ah=0xffffffffn,Ch=0xffffffffffffffffn,Tn=11920928955078125e-23,Ki=2220446049250313e-31,m_=22250738585072014e-324,Er=3.141592653589793,g_=23283064365386963e-26,he=Math.fround;class Xi{state;constructor(t=0xffffffffn){this.state=t===0n?0xffffffffn:t&Ch}static fromSeed(t){return new Xi(BigInt.asUintN(64,BigInt(Math.trunc(t)|0)))}next(){const t=this.state;return this.state=(t&Ah)*p_+(t>>32n)&Ch,Number(this.state&Ah)}nextFloat(){return he(he(this.next())*he(g_))}uniform(t,n){const r=this.nextFloat();return he(he(r*he(n-t))+t)}}function y_(e,t){return Math.hypot(e,t)}function u1(e,t,n,r,i){if(r>=25){h_(e,t,n,r,i);return}const a=Ki*10,s=m_,o=i,l=new Float64Array(i),u=Math.max(r,30);let c,d,f;for(let h=0;h<i;h++){c=0;for(let m=0;m<r;m++){const y=e[h*r+m];c+=y*y}l[h]=c;for(let m=0;m<i;m++)n[h*i+m]=0;n[h*i+h]=1}for(let h=0;h<u;h++){let m=!1;for(let y=0;y<i-1;y++)for(let b=y+1;b<i;b++){const $=y*r,_=b*r;let v=l[y],S=0;const M=l[b];for(let R=0;R<r;R++)S+=e[$+R]*e[_+R];if(Math.abs(S)<=a*Math.sqrt(v*M))continue;S*=2;const E=v-M,x=y_(S,E);if(E<0){const R=(x-E)*.5;f=Math.sqrt(R/x),d=S/(x*f*2)}else d=Math.sqrt((x+E)/(x*2)),f=S/(x*d*2);v=0;let z=0;for(let R=0;R<r;R++){const P=e[$+R],O=e[_+R],D=d*P+f*O,V=-f*P+d*O;e[$+R]=D,e[_+R]=V,v+=D*D,z+=V*V}l[y]=v,l[b]=z,m=!0;const A=y*i,N=b*i;for(let R=0;R<i;R++){const P=n[A+R],O=n[N+R];n[A+R]=d*P+f*O,n[N+R]=-f*P+d*O}}if(!m)break}for(let h=0;h<i;h++){c=0;for(let m=0;m<r;m++){const y=e[h*r+m];c+=y*y}l[h]=Math.sqrt(c)}for(let h=0;h<i-1;h++){let m=h;for(let y=h+1;y<i;y++)l[m]<l[y]&&(m=y);if(h!==m){const y=l[h];l[h]=l[m],l[m]=y;for(let b=0;b<r;b++){const $=e[h*r+b];e[h*r+b]=e[m*r+b],e[m*r+b]=$}for(let b=0;b<i;b++){const $=n[h*i+b];n[h*i+b]=n[m*i+b],n[m*i+b]=$}}}for(let h=0;h<i;h++)t[h]=l[h];const p=new Xi(0x12345678n);for(let h=0;h<o;h++){c=h<i?l[h]:0;for(let m=0;m<100&&c<=s;m++){const y=1/r;for(let b=0;b<r;b++)e[h*r+b]=(p.next()&256)!==0?y:-y;for(let b=0;b<2;b++)for(let $=0;$<h;$++){c=0;for(let v=0;v<r;v++)c+=e[h*r+v]*e[$*r+v];let _=0;for(let v=0;v<r;v++){const S=e[h*r+v]-c*e[$*r+v];e[h*r+v]=S,_+=Math.abs(S)}_=_>a*100?1/_:0;for(let v=0;v<r;v++)e[h*r+v]*=_}c=0;for(let b=0;b<r;b++){const $=e[h*r+b];c+=$*$}c=Math.sqrt(c)}f=c>s?1/c:0;for(let m=0;m<r;m++)e[h*r+m]*=f}}function l1(e,t,n,r,i,a,s){const o=Ki*2,l=Math.min(e,t);let u=0;for(let c=0;c<t;c++)s[c]=0;for(let c=0;c<l;c++)u+=n[c];u*=o;for(let c=0;c<l;c++){let d=n[c];if(Math.abs(d)<=u)continue;d=1/d;let f=0;for(let p=0;p<e;p++)f+=r[c*e+p]*a[p];f*=d;for(let p=0;p<t;p++)s[p]=s[p]+f*i[c*t+p]}}function Oh(e,t,n,r){const i=new Float64Array(n*t);for(let l=0;l<t;l++)for(let u=0;u<n;u++)i[u*t+l]=e[l*n+u];const a=new Float64Array(n),s=new Float64Array(n*n);u1(i,a,s,t,n);const o=new Float64Array(n);return l1(t,n,a,i,s,r,o),o}function b_(e,t,n){const r=new Float64Array(n*n);for(let i=0;i<n;i++)for(let a=i;a<n;a++){let s=0;for(let o=0;o<t;o++)s+=e[o*n+i]*e[o*n+a];r[i*n+a]=s*1}for(let i=0;i<n;i++)for(let a=0;a<i;a++)r[i*n+a]=r[a*n+i];return r}function _i(e,t,n,r){if(Math.abs(n)>Math.abs(r)){const s=r/n,o=n+s*r;return[(e+s*t)/o,(t-s*e)/o]}const i=n/r,a=r+i*n;return[(i*e+t)/a,(i*t-e)/a]}function w_(e,t,n,r){const a=e-1;for(let s=1;s<a;s++){let o=0;for(let l=s;l<=a;l++)o=o+Math.abs(t[l][s-1]);if(o!==0){let l=0;for(let c=a;c>=s;c--)r[c]=t[c][s-1]/o,l+=r[c]*r[c];let u=Math.sqrt(l);r[s]>0&&(u=-u),l=l-r[s]*u,r[s]=r[s]-u;for(let c=s;c<e;c++){let d=0;for(let f=a;f>=s;f--)d+=r[f]*t[f][c];d=d/l;for(let f=s;f<=a;f++)t[f][c]-=d*r[f]}for(let c=0;c<=a;c++){let d=0;for(let f=a;f>=s;f--)d+=r[f]*t[c][f];d=d/l;for(let f=s;f<=a;f++)t[c][f]-=d*r[f]}r[s]=o*r[s],t[s][s-1]=o*u}}for(let s=0;s<e;s++)for(let o=0;o<e;o++)n[s][o]=s===o?1:0;for(let s=a-1;s>0;s--)if(t[s][s-1]!==0){for(let o=s+1;o<=a;o++)r[o]=t[o][s-1];for(let o=s;o<=a;o++){let l=0;for(let u=s;u<=a;u++)l+=r[u]*n[u][o];l=l/r[s]/t[s][s-1];for(let u=s;u<=a;u++)n[u][o]+=l*r[u]}}}function __(e,t,n,r,i){const a=1e3*e;let s=e-1;const o=0,l=e-1,u=Ki;let c=0,d=0;for(let p=0;p<e;p++)for(let h=Math.max(p-1,0);h<e;h++)d+=Math.abs(t[p][h]);let f=0;for(;s>=o;){let p=s;for(;p>o&&!(d<Tn);){let h=Math.abs(t[p-1][p-1])+Math.abs(t[p][p]);if(h===0&&(h=d),Math.abs(t[p][p-1])<u*h)break;p--}if(p===s)t[s][s]=t[s][s]+c,r[s]=t[s][s],i[s]=0,s--,f=0;else if(p===s-1){let h=t[s][s-1]*t[s-1][s],m=(t[s-1][s-1]-t[s][s])*.5,y=m*m+h,b=Math.sqrt(Math.abs(y));t[s][s]=t[s][s]+c,t[s-1][s-1]=t[s-1][s-1]+c;let $=t[s][s];if(y>=0){m>=0?b=m+b:b=m-b,r[s-1]=$+b,r[s]=r[s-1],b!==0&&(r[s]=$-h/b),i[s-1]=0,i[s]=0,$=t[s][s-1];const _=Math.abs($)+Math.abs(b);m=$/_,y=b/_;const v=Math.sqrt(m*m+y*y);m=m/v,y=y/v;for(let S=s-1;S<e;S++)b=t[s-1][S],t[s-1][S]=y*b+m*t[s][S],t[s][S]=y*t[s][S]-m*b;for(let S=0;S<=s;S++)b=t[S][s-1],t[S][s-1]=y*b+m*t[S][s],t[S][s]=y*t[S][s]-m*b;for(let S=o;S<=l;S++)b=n[S][s-1],n[S][s-1]=y*b+m*n[S][s],n[S][s]=y*n[S][s]-m*b}else r[s-1]=$+m,r[s]=$+m,i[s-1]=b,i[s]=-b;s=s-2,f=0}else{let h=t[s][s],m=0,y=0;if(p<s&&(m=t[s-1][s-1],y=t[s][s-1]*t[s-1][s]),f===10){c+=h;for(let M=o;M<=s;M++)t[M][M]-=h;const S=Math.abs(t[s][s-1])+Math.abs(t[s-1][s-2]);h=m=.75*S,y=-.4375*S*S}if(f===30){let S=(m-h)*.5;if(S=S*S+y,S>0){S=Math.sqrt(S),m<h&&(S=-S),S=h-y/((m-h)*.5+S);for(let M=o;M<=s;M++)t[M][M]-=S;c+=S,h=m=y=.964}}if(f=f+1,f>a)throw new Error("eigenNonSymmetric: algorithm does not converge (complex eigen values?)");let b=NaN,$=NaN,_=NaN,v=s-2;for(;v>=p;){const S=t[v][v];_=h-S;let M=m-S;if(b=(_*M-y)/t[v+1][v]+t[v][v+1],$=t[v+1][v+1]-S-_-M,_=t[v+2][v+1],M=Math.abs(b)+Math.abs($)+Math.abs(_),b=b/M,$=$/M,_=_/M,v===p||Math.abs(t[v][v-1])*(Math.abs($)+Math.abs(_))<u*(Math.abs(b)*(Math.abs(t[v-1][v-1])+Math.abs(S)+Math.abs(t[v+1][v+1]))))break;v--}for(let S=v+2;S<=s;S++)t[S][S-2]=0,S>v+2&&(t[S][S-3]=0);for(let S=v;S<s;S++){const M=S!==s-1;if(S!==v&&(b=t[S][S-1],$=t[S+1][S-1],_=M?t[S+2][S-1]:0,h=Math.abs(b)+Math.abs($)+Math.abs(_),h!==0&&(b=b/h,$=$/h,_=_/h)),h===0)break;let E=Math.sqrt(b*b+$*$+_*_);if(b<0&&(E=-E),E!==0){S!==v?t[S][S-1]=-E*h:p!==v&&(t[S][S-1]=-t[S][S-1]),b=b+E,h=b/E,m=$/E;const x=_/E;$=$/b,_=_/b;for(let z=S;z<e;z++)b=t[S][z]+$*t[S+1][z],M&&(b=b+_*t[S+2][z],t[S+2][z]=t[S+2][z]-b*x),t[S][z]-=b*h,t[S+1][z]-=b*m;for(let z=0;z<=Math.min(s,S+3);z++)b=h*t[z][S]+m*t[z][S+1],M&&(b=b+x*t[z][S+2],t[z][S+2]=t[z][S+2]-b*_),t[z][S]-=b,t[z][S+1]-=b*$;for(let z=o;z<=l;z++)b=h*n[z][S]+m*n[z][S+1],M&&(b=b+x*n[z][S+2],n[z][S+2]=n[z][S+2]-b*_),n[z][S]=n[z][S]-b,n[z][S+1]=n[z][S+1]-b*$}}}}if(!(d<Tn)){for(s=e-1;s>=0;s--){const p=r[s];let h=i[s];if(h===0){let m=NaN,y=NaN,b=s;t[s][s]=1;for(let $=s-1;$>=0;$--){const _=t[$][$]-p;let v=0;for(let S=b;S<=s;S++)v=v+t[$][S]*t[S][s];if(i[$]<0)m=_,y=v;else{if(b=$,i[$]===0)_!==0?t[$][s]=-v/_:t[$][s]=-v/(u*d);else{const M=t[$][$+1],E=t[$+1][$];h=(r[$]-p)*(r[$]-p)+i[$]*i[$];const x=(M*y-m*v)/h;t[$][s]=x,Math.abs(M)>Math.abs(m)?t[$+1][s]=(-v-_*x)/M:t[$+1][s]=(-y-E*x)/m}const S=Math.abs(t[$][s]);if(u*S*S>1){const M=1/S;for(let E=$;E<=s;E++)t[E][s]*=M}}}}else if(h<0){let m=NaN,y=NaN,b=NaN,$=s-1;if(Math.abs(t[s][s-1])>Math.abs(t[s-1][s]))t[s-1][s-1]=h/t[s][s-1],t[s-1][s]=-(t[s][s]-p)/t[s][s-1];else{const[_,v]=_i(0,-t[s-1][s],t[s-1][s-1]-p,h);t[s-1][s-1]=_,t[s-1][s]=v}t[s][s-1]=0,t[s][s]=1;for(let _=s-2;_>=0;_--){let v=0,S=0;for(let E=$;E<=s;E++)v=v+t[_][E]*t[E][s-1],S=S+t[_][E]*t[E][s];const M=t[_][_]-p;if(i[_]<0)m=M,y=v,b=S;else{if($=_,i[_]===0){const[x,z]=_i(-v,-S,M,h);t[_][s-1]=x,t[_][s]=z}else{const x=t[_][_+1],z=t[_+1][_];let A=(r[_]-p)*(r[_]-p)+i[_]*i[_]-h*h;const N=(r[_]-p)*2*h;A===0&&N===0&&(A=u*d*(Math.abs(M)+Math.abs(h)+Math.abs(x)+Math.abs(z)+Math.abs(m)));const[R,P]=_i(x*y-m*v+h*S,x*b-m*S-h*v,A,N);if(t[_][s-1]=R,t[_][s]=P,Math.abs(x)>Math.abs(m)+Math.abs(h))t[_+1][s-1]=(-v-M*t[_][s-1]+h*t[_][s])/x,t[_+1][s]=(-S-M*t[_][s]-h*t[_][s-1])/x;else{const[O,D]=_i(-y-z*t[_][s-1],-b-z*t[_][s],m,h);t[_+1][s-1]=O,t[_+1][s]=D}}const E=Math.max(Math.abs(t[_][s-1]),Math.abs(t[_][s]));if(u*E*E>1)for(let x=_;x<=s;x++)t[x][s-1]=t[x][s-1]/E,t[x][s]=t[x][s]/E}}}}for(let p=e-1;p>=o;p--)for(let h=o;h<=l;h++){let m=0;for(let y=o;y<=Math.min(p,l);y++)m+=n[h][y]*t[y][p];n[h][p]=m}}}function $_(e,t){const n=[],r=[];for(let c=0;c<t;c++)n.push(Float64Array.from(e.subarray(c*t,c*t+t))),r.push(new Float64Array(t));const i=new Float64Array(t),a=new Float64Array(t),s=new Float64Array(t);w_(t,n,r,s),__(t,n,r,i,a);const o=[];for(let c=0;c<t;c++)o.push(c);for(let c=1;c<t;c++){const d=o[c];let f=c;for(;f>0&&i[d]<i[o[f-1]];)o[f]=o[f-1],f--;o[f]=d}o.reverse();const l=new Float64Array(t),u=new Float64Array(t*t);for(let c=0;c<t;c++){l[c]=i[o[c]];for(let d=0;d<t;d++)u[c*t+d]=r[d][o[c]]}return{values:l,vectors:u}}function c1(e,t){const n=e.uniform(-t,t);return[e.uniform(-t,t),n]}const Ir=200n,gn=1n<<Ir;let ma=null;function v_(e){if(e<2n)return e;let t=1n<<BigInt(e.toString(2).length+1>>1);for(;;){const n=t+e/t>>1n;if(n>=t)return t;t=n}}function Rh(e){const t=e*e;let n=gn/e,r=n,i=1n,a=-1n;for(;n!==0n;)n/=t,i+=2n,r+=a*n/i,a=-a;return r}function x_(){return ma===null&&(ma=4n*(4n*Rh(5n)-Rh(239n))),ma}function Nh(e){const t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);const n=t.getUint32(0),r=t.getUint32(4),i=n>>>20&2047;let a=BigInt(n&1048575)<<32n|BigInt(r),s;return i===0?s=-1074:(a|=1n<<52n,s=i-1075),[a,s]}function d1(e,t){if(!Number.isFinite(t)||!Number.isFinite(e)||t===0||e===0)return Math.atan2(e,t);const n=Math.abs(e),r=Math.abs(t),i=n/r;if(!(i>2**-60&&i<2**60))return Math.atan2(e,t);const[a,s]=Nh(n),[o,l]=Nh(r),u=Number(Ir)+s-l,c=u>=0?(a<<BigInt(u))/o:a/(o<<BigInt(-u)),d=c>gn;let f=d?gn*gn/c:c;for(let v=0;v<3;v++)f=(f<<Ir)/(gn+v_(gn*gn+f*f));const p=f*f>>Ir;let h=f,m=f,y=1n,b=-1n;for(;h!==0n;)h=h*p>>Ir,y+=2n,m+=b*h/y,b=-b;let $=m<<3n;const _=x_();return d&&($=_/2n-$),t<0&&($=_-$),e<0&&($=-$),Number($)/2**200}function f1(e,t){const n=e.length>>1;if(n<5)throw new Error("There should be at least 5 points to fit the ellipse");const r=1e-8,i=new Float64Array(n),a=new Float64Array(n),s=new Float64Array(n*5),o=new Float64Array(n);let l=0,u=0;for(let A=0;A<n;A++){const N=he(e[2*A]),R=he(e[2*A+1]);i[A]=N,a[A]=R,l=he(l+N),u=he(u+R)}l=he(l/n),u=he(u/n);let c=0;for(let A=0;A<n;A++){const N=he(i[A]-l),R=he(a[A]-u);c+=he(Math.abs(N)+Math.abs(R))}const d=100/(c>Tn?c:Tn),f=()=>{for(let A=0;A<n;A++){const N=he(i[A]-l),R=he(a[A]-u),P=N*d,O=R*d;o[A]=1e4,s[A*5]=-P*P,s[A*5+1]=-O*O,s[A*5+2]=-P*O,s[A*5+3]=P,s[A*5+4]=O}},p=()=>{const A=new Float64Array(5*n);for(let P=0;P<n;P++)for(let O=0;O<5;O++)A[O*n+P]=s[P*5+O];const N=new Float64Array(5),R=new Float64Array(25);return u1(A,N,R,n,5),{w:N,at:A,vt:R}};f();let h=p();if(h.w[0]*Tn>h.w[4]){const A=he(c/(n*2)*.001);for(let N=0;N<n;N++){const[R,P]=c1(t,A);i[N]=he(i[N]+R),a[N]=he(a[N]+P)}f(),h=p()}const m=new Float64Array(5);l1(n,5,h.w,h.at,h.vt,o,m);const y=new Float64Array(5);{const A=new Float64Array([2*m[0],m[2],m[2],2*m[1]]),N=new Float64Array([m[3],m[4]]),R=Oh(A,2,2,N);y[0]=R[0],y[1]=R[1]}const b=new Float64Array(n*3),$=new Float64Array(n);for(let A=0;A<n;A++){const N=he(i[A]-l)*d,R=he(a[A]-u)*d;$[A]=1,b[A*3]=(N-y[0])*(N-y[0]),b[A*3+1]=(R-y[1])*(R-y[1]),b[A*3+2]=(N-y[0])*(R-y[1])}const _=Oh(b,n,3,$);m[0]=_[0],m[1]=_[1],m[2]=_[2],y[4]=-.5*d1(m[2],m[1]-m[0]);let v;Math.abs(m[2])>r?v=m[2]/Math.sin(-2*y[4]):v=m[1]-m[0],y[2]=Math.abs(m[0]+m[1]-v),y[2]>r&&(y[2]=Math.sqrt(2/y[2])),y[3]=Math.abs(m[0]+m[1]+v),y[3]>r&&(y[3]=Math.sqrt(2/y[3]));const S=he(he(y[0]/d)+l),M=he(he(y[1]/d)+u);let E=he(y[2]*2/d),x=he(y[3]*2/d),z=0;if(E>x){const A=E;E=x,x=A,z=he(90+y[4]*180/Er)}return z<-180&&(z=he(z+360)),z>360&&(z=he(z-360)),[[S,M],[E,x],z]}function S_(e,t){const n=e.length>>1;if(n<5)throw new Error("There should be at least 5 points to fit the ellipse");let r=0,i=0,a=0;for(let _=0;_<n;_++)i+=he(e[2*_]),a+=he(e[2*_+1]);i/=n,a/=n;let s=0;for(let _=0;_<n;_++)s+=Math.abs(he(e[2*_])-i)+Math.abs(he(e[2*_+1])-a);const o=100/(s>Tn?s:Tn),l=new Float64Array(n*6);let u=new Float64Array(36);const c=new Float64Array(9),d=new Float64Array(9),f=new Float64Array(3),p=new Float64Array(3),h=new Float64Array(3);let m=0,y={vectors:new Float64Array(9)},b=0,$=0;for($=0;$<2;$++){for(let S=0;S<n;S++){const[M,E]=c1(t,r),x=(he(he(e[2*S])+M)-i)*o,z=(he(he(e[2*S+1])+E)-a)*o;l[S*6]=x*x,l[S*6+1]=x*z,l[S*6+2]=z*z,l[S*6+3]=x,l[S*6+4]=z,l[S*6+5]=1}u=b_(l,n,6);const _=1/n;for(let S=0;S<36;S++)u[S]=u[S]*_;if(c[0]=u[5]*u[23]*u[28]-u[5]*u[22]*u[29]-u[4]*u[23]*u[34]+u[3]*u[29]*u[34]+u[4]*u[22]*u[35]-u[3]*u[28]*u[35],c[1]=u[11]*u[23]*u[28]-u[11]*u[22]*u[29]-u[10]*u[23]*u[34]+u[9]*u[29]*u[34]+u[10]*u[22]*u[35]-u[9]*u[28]*u[35],c[2]=u[17]*u[23]*u[28]-u[17]*u[22]*u[29]-u[16]*u[23]*u[34]+u[15]*u[29]*u[34]+u[16]*u[22]*u[35]-u[15]*u[28]*u[35],c[3]=u[5]*u[21]*u[29]-u[5]*u[23]*u[27]+u[4]*u[23]*u[33]-u[3]*u[29]*u[33]-u[4]*u[21]*u[35]+u[3]*u[27]*u[35],c[4]=u[11]*u[21]*u[29]-u[11]*u[23]*u[27]+u[10]*u[23]*u[33]-u[9]*u[29]*u[33]-u[10]*u[21]*u[35]+u[9]*u[27]*u[35],c[5]=u[17]*u[21]*u[29]-u[17]*u[23]*u[27]+u[16]*u[23]*u[33]-u[15]*u[29]*u[33]-u[16]*u[21]*u[35]+u[15]*u[27]*u[35],c[6]=u[5]*u[22]*u[27]-u[5]*u[21]*u[28]-u[4]*u[22]*u[33]+u[3]*u[28]*u[33]+u[4]*u[21]*u[34]-u[3]*u[27]*u[34],c[7]=u[11]*u[22]*u[27]-u[11]*u[21]*u[28]-u[10]*u[22]*u[33]+u[9]*u[28]*u[33]+u[10]*u[21]*u[34]-u[9]*u[27]*u[34],c[8]=u[17]*u[22]*u[27]-u[17]*u[21]*u[28]-u[16]*u[22]*u[33]+u[15]*u[28]*u[33]+u[16]*u[21]*u[34]-u[15]*u[27]*u[34],m=-(u[23]*u[28]*u[33])+u[22]*u[29]*u[33]+u[23]*u[27]*u[34]-u[21]*u[29]*u[34]-u[22]*u[27]*u[35]+u[21]*u[28]*u[35],Math.abs(m)<Ki){r=he(s/(n*2)*.01);continue}d[0]=(u[12]+(u[15]*c[0]+u[16]*c[3]+u[17]*c[6])/m)/2,d[1]=(u[13]+(u[15]*c[1]+u[16]*c[4]+u[17]*c[7])/m)/2,d[2]=(u[14]+(u[15]*c[2]+u[16]*c[5]+u[17]*c[8])/m)/2,d[3]=-u[6]-(u[9]*c[0]+u[10]*c[3]+u[11]*c[6])/m,d[4]=-u[7]-(u[9]*c[1]+u[10]*c[4]+u[11]*c[7])/m,d[5]=-u[8]-(u[9]*c[2]+u[10]*c[5]+u[11]*c[8])/m,d[6]=(u[0]+(u[3]*c[0]+u[4]*c[3]+u[5]*c[6])/m)/2,d[7]=(u[1]+(u[3]*c[1]+u[4]*c[4]+u[5]*c[7])/m)/2,d[8]=(u[2]+(u[3]*c[2]+u[4]*c[5]+u[5]*c[8])/m)/2,y=$_(d,3);const v=y.vectors;h[0]=4*v[0]*v[2]-v[1]*v[1],h[1]=4*v[3]*v[5]-v[4]*v[4],h[2]=4*v[6]*v[8]-v[7]*v[7],h[0]<h[1]?b=h[1]<h[2]?2:1:b=h[0]<h[2]?2:0;{const S=v[b*3],M=v[b*3+1],E=v[b*3+2],x=S*S+M*M+E*E;if(h[b]>1e-6*x)break}r=he(s/(n*2)*.01)}if($<2){const _=y.vectors;let v=Math.sqrt(_[b*3]*_[b*3]+_[b*3+1]*_[b*3+1]+_[b*3+2]*_[b*3+2]);(_[b*3]<0?-1:1)*(_[b*3+1]<0?-1:1)*(_[b*3+2]<0?-1:1)<=0&&(v=-1*v),p[0]=_[b*3]/v,p[1]=_[b*3+1]/v,p[2]=_[b*3+2]/v,f[0]=(c[0]*p[0]+c[1]*p[1]+c[2]*p[2])/m,f[1]=(c[3]*p[0]+c[4]*p[1]+c[5]*p[2])/m,f[2]=(c[6]*p[0]+c[7]*p[1]+c[8]*p[2])/m;const S=p[2]*f[0]*f[0]-p[1]*f[0]*f[1]+p[0]*f[1]*f[1]+p[1]*p[1]*f[2],M=p[0]*p[2]*f[2],E=Math.sqrt(p[1]*p[1]+(p[0]-p[2])*(p[0]-p[2])),x=p[0]+p[2],z=p[1]*p[1]-4*p[0]*p[2],A=2*p[2]*f[0]-p[1]*f[1],N=2*p[0]*f[1]-p[1]*f[0],R=A/z/o+i,P=N/z/o+a,O=Math.sqrt(2)*Math.sqrt((S-4*M)/((E-x)*z))/o,D=Math.sqrt(2)*Math.sqrt(-1*((S-4*M)/((E+x)*z)))/o;let V;p[1]===0?p[0]<p[2]?V=0:V=Er/2:V=Er/2+.5*d1(p[1],p[0]-p[2]);let Q=he(2*O),L=he(2*D),G;if(Q>L){const U=Q;Q=L,L=U,G=he((90+V*180/Er)%180)}else G=he(V*180/Er%180);return[[he(R),he(P)],[Q,L],G]}return f1(e,t)}function k_(e,t){return e.length>>1===5?S_(e,t):f1(e,t)}const $i=new Float32Array([0,.0174524,.0348995,.052336,.0697565,.0871557,.1045285,.1218693,.1391731,.1564345,.1736482,.190809,.2079117,.2249511,.2419219,.258819,.2756374,.2923717,.309017,.3255682,.3420201,.3583679,.3746066,.3907311,.4067366,.4226183,.4383711,.4539905,.4694716,.4848096,.5,.5150381,.5299193,.544639,.5591929,.5735764,.5877853,.601815,.6156615,.6293204,.6427876,.656059,.6691306,.6819984,.6946584,.7071068,.7193398,.7313537,.7431448,.7547096,.7660444,.777146,.7880108,.7986355,.809017,.819152,.8290376,.8386706,.8480481,.8571673,.8660254,.8746197,.8829476,.8910065,.898794,.9063078,.9135455,.9205049,.9271839,.9335804,.9396926,.9455186,.9510565,.9563048,.9612617,.9659258,.9702957,.9743701,.9781476,.9816272,.9848078,.9876883,.9902681,.9925462,.9945219,.9961947,.9975641,.9986295,.9993908,.9998477,1,.9998477,.9993908,.9986295,.9975641,.9961947,.9945219,.9925462,.9902681,.9876883,.9848078,.9816272,.9781476,.9743701,.9702957,.9659258,.9612617,.9563048,.9510565,.9455186,.9396926,.9335804,.9271839,.9205049,.9135455,.9063078,.898794,.8910065,.8829476,.8746197,.8660254,.8571673,.8480481,.8386706,.8290376,.819152,.809017,.7986355,.7880108,.777146,.7660444,.7547096,.7431448,.7313537,.7193398,.7071068,.6946584,.6819984,.6691306,.656059,.6427876,.6293204,.6156615,.601815,.5877853,.5735764,.5591929,.544639,.5299193,.5150381,.5,.4848096,.4694716,.4539905,.4383711,.4226183,.4067366,.3907311,.3746066,.3583679,.3420201,.3255682,.309017,.2923717,.2756374,.258819,.2419219,.2249511,.2079117,.190809,.1736482,.1564345,.1391731,.1218693,.1045285,.0871557,.0697565,.052336,.0348995,.0174524,0,-.0174524,-.0348995,-.052336,-.0697565,-.0871557,-.1045285,-.1218693,-.1391731,-.1564345,-.1736482,-.190809,-.2079117,-.2249511,-.2419219,-.258819,-.2756374,-.2923717,-.309017,-.3255682,-.3420201,-.3583679,-.3746066,-.3907311,-.4067366,-.4226183,-.4383711,-.4539905,-.4694716,-.4848096,-.5,-.5150381,-.5299193,-.544639,-.5591929,-.5735764,-.5877853,-.601815,-.6156615,-.6293204,-.6427876,-.656059,-.6691306,-.6819984,-.6946584,-.7071068,-.7193398,-.7313537,-.7431448,-.7547096,-.7660444,-.777146,-.7880108,-.7986355,-.809017,-.819152,-.8290376,-.8386706,-.8480481,-.8571673,-.8660254,-.8746197,-.8829476,-.8910065,-.898794,-.9063078,-.9135455,-.9205049,-.9271839,-.9335804,-.9396926,-.9455186,-.9510565,-.9563048,-.9612617,-.9659258,-.9702957,-.9743701,-.9781476,-.9816272,-.9848078,-.9876883,-.9902681,-.9925462,-.9945219,-.9961947,-.9975641,-.9986295,-.9993908,-.9998477,-1,-.9998477,-.9993908,-.9986295,-.9975641,-.9961947,-.9945219,-.9925462,-.9902681,-.9876883,-.9848078,-.9816272,-.9781476,-.9743701,-.9702957,-.9659258,-.9612617,-.9563048,-.9510565,-.9455186,-.9396926,-.9335804,-.9271839,-.9205049,-.9135455,-.9063078,-.898794,-.8910065,-.8829476,-.8746197,-.8660254,-.8571673,-.8480481,-.8386706,-.8290376,-.819152,-.809017,-.7986355,-.7880108,-.777146,-.7660444,-.7547096,-.7431448,-.7313537,-.7193398,-.7071068,-.6946584,-.6819984,-.6691306,-.656059,-.6427876,-.6293204,-.6156615,-.601815,-.5877853,-.5735764,-.5591929,-.544639,-.5299193,-.5150381,-.5,-.4848096,-.4694716,-.4539905,-.4383711,-.4226183,-.4067366,-.3907311,-.3746066,-.3583679,-.3420201,-.3255682,-.309017,-.2923717,-.2756374,-.258819,-.2419219,-.2249511,-.2079117,-.190809,-.1736482,-.1564345,-.1391731,-.1218693,-.1045285,-.0871557,-.0697565,-.052336,-.0348995,-.0174524,-0,.0174524,.0348995,.052336,.0697565,.0871557,.1045285,.1218693,.1391731,.1564345,.1736482,.190809,.2079117,.2249511,.2419219,.258819,.2756374,.2923717,.309017,.3255682,.3420201,.3583679,.3746066,.3907311,.4067366,.4226183,.4383711,.4539905,.4694716,.4848096,.5,.5150381,.5299193,.544639,.5591929,.5735764,.5877853,.601815,.6156615,.6293204,.6427876,.656059,.6691306,.6819984,.6946584,.7071068,.7193398,.7313537,.7431448,.7547096,.7660444,.777146,.7880108,.7986355,.809017,.819152,.8290376,.8386706,.8480481,.8571673,.8660254,.8746197,.8829476,.8910065,.898794,.9063078,.9135455,.9205049,.9271839,.9335804,.9396926,.9455186,.9510565,.9563048,.9612617,.9659258,.9702957,.9743701,.9781476,.9816272,.9848078,.9876883,.9902681,.9925462,.9945219,.9961947,.9975641,.9986295,.9993908,.9998477,1]);function Bh(e){const t=Math.round(e);return Math.abs(e-Math.trunc(e))===.5&&t%2!==0?t-1:t}function T_(e,t,n,r,i,a,s,o){for(;i<0;)i+=360;for(;i>360;)i-=360;if(a>s){const y=a;a=s,s=y}for(;a<0;)a+=360,s+=360;for(;s>360;)s-=360,a-=360;s-a>360&&(a=0,s=360);const l=i+(i<0?360:0),u=$i[l],c=$i[450-l],d=[],f=[];for(let y=a;y<s+o;y+=o){let b=y;b>s&&(b=s),b<0&&(b+=360);const $=n*$i[450-b],_=r*$i[b];d.push(e+$*c-_*u),f.push(t+$*u+_*c)}d.length===1&&(d.push(e),f.push(t));const p=[];let h=-2147483648,m=-2147483648;for(let y=0;y<d.length;y++){const b=Bh(d[y]),$=Bh(f[y]);(b!==h||$!==m)&&(p.push(b,$),h=b,m=$)}return p.length===2&&p.push(e,t),Int32Array.from(p)}const H=Math.fround,Qa=Math.PI,E_=34028234663852886e22;function Dh(e){return e>0?1:e<0?-1:0}function vi(e,t,n,r,i,a,s,o){const l=r>n?1:-1;let u=n,c=u+l,d=c+l,f=3;if(n===r||e[n]===e[r]&&t[n]===t[r])return i[a]=n,1;for(i[a]=u,i[a+1]=c,i[a+2]=d,r+=l;d!==r;){const p=t[c],m=t[d]-p;if(Dh(m)!==s){const y=e[c]-e[u],b=p-t[u],$=e[d]-e[c],_=m,v=b*$-y*_;Dh(v)===o&&(y!==0||b!==0)?(u=c,c=d,d+=l,i[a+f]=d,f++):u===n?(c=d,i[a+1]=c,d+=l,i[a+2]=d):(i[a+f-2]=d,c=u,u=i[a+f-4],f--)}else d+=l,i[a+f-1]=d}return--f}function I_(e){const t=e.length>>1;if(t===0)return[];const n=new Array(t);for(let _=0;_<t;_++)n[_]=_;n.sort((_,v)=>{const S=e[2*_],M=e[2*v];if(S!==M)return S<M?-1:1;const E=e[2*_+1],x=e[2*v+1];return E!==x?E<x?-1:1:_-v});const r=new Int32Array(t),i=new Int32Array(t);for(let _=0;_<t;_++)r[_]=e[2*n[_]],i[_]=e[2*n[_]+1];let a=0,s=0;for(let _=1;_<t;_++){const v=i[_];i[a]>v&&(a=_),i[s]<v&&(s=_)}const o=new Int32Array(t+2),l=new Int32Array(t);let u=0;if(r[0]===r[t-1]&&i[0]===i[t-1])return[0];let c=0,d=vi(r,i,0,s,o,c,-1,1),f=d,p=vi(r,i,t-1,s,o,f,-1,-1);[c,f]=[f,c],[d,p]=[p,d];for(let _=0;_<d-1;_++)l[u++]=o[c+_];for(let _=p-1;_>0;_--)l[u++]=o[f+_];const h=p>2?o[f+1]:d>2?o[c+d-2]:-1,m=0;let y=vi(r,i,0,a,o,m,1,-1);const b=y;let $=vi(r,i,t-1,a,o,b,1,1);if(h>=0){const _=y>2?o[m+1]:y+$>2?o[b+2-y]:-1;(_===h||_>=0&&r[_]===r[h]&&i[_]===i[h])&&(y=Math.min(y,2),$=Math.min($,2))}for(let _=0;_<y-1;_++)l[u++]=o[m+_];for(let _=$-1;_>0;_--)l[u++]=o[b+_];for(let _=0;_<u;_++)l[_]=n[l[_]];if(u>=3){let _=0,v=0,S=0;for(let E=1;E<u;E++){const x=l[E];if(S+=l[E-1]<x?1:0,S>1&&S<=E-2)break;x<l[_]&&(_=E),x>l[v]&&(v=E)}const M=Math.abs(v-_);if((M===1||M===u-1)&&(S<=1||S>=u-2)){const E=(v+1)%u===_?1:0,x=E?_:v;let z=x;if(x>0){let A=0;for(;A<u;A++){const N=o[A]=l[z],R=z+1<u?z+1:0,P=l[R];if(A<u-1&&E!==(N<P?1:0))break;z=R}if(A===u)for(let N=0;N<u;N++)l[N]=o[N]}}}return Array.from(l.subarray(0,u))}function M_(e,t){let n=E_;const r=new Float32Array(t),i=new Float32Array(t),a=new Float32Array(t);let s=0,o=0,l=0,u=0;const c=[-1,-1,-1,-1];let d,f=0,p=e[0],h=e[1],m=p,y=p,b=h,$=h;for(let V=0;V<t;V++){p<m&&(m=p,s=V),p>y&&(y=p,l=V),h>b&&(b=h,u=V),h<$&&($=h,o=V);const Q=V+1<t?V+1:0,L=e[2*Q],G=e[2*Q+1],U=L-p,q=G-h;i[V]=U,a[V]=q,r[V]=1/Math.sqrt(U*U+q*q),p=L,h=G}d=1,c[0]=o,c[1]=l,c[2]=u,c[3]=s;const _=[0,0,0,0],v=[0,0,0,0],S=[0,0,0,0,0,0,0],M=(V,Q,L,G)=>{const U=Q,q=-V;return H(H(U*L)+H(q*G))<0};for(let V=0;V<t;V++){let Q=0;_[0]=i[c[0]],v[0]=a[c[0]],_[1]=a[c[1]],v[1]=-i[c[1]],_[2]=-i[c[2]],v[2]=-a[c[2]],_[3]=-a[c[3]],v[3]=i[c[3]];for(let W=1;W<4;W++)M(_[W],v[W],_[Q],v[Q])&&(Q=W);{const W=c[Q],j=H(i[W]*r[W]),Y=H(a[W]*r[W]);switch(Q){case 0:d=j,f=Y;break;case 1:d=Y,f=-j;break;case 2:d=-j,f=-Y;break;default:d=-Y,f=j;break}}c[Q]+=1,c[Q]=c[Q]===t?0:c[Q];let L=H(e[2*c[1]]-e[2*c[3]]),G=H(e[2*c[1]+1]-e[2*c[3]+1]);const U=H(H(L*d)+H(G*f));L=H(e[2*c[2]]-e[2*c[0]]),G=H(e[2*c[2]+1]-e[2*c[0]+1]);const q=H(H(-L*f)+H(G*d)),ee=H(U*q);ee<=n&&(n=ee,S[0]=c[3],S[1]=d,S[2]=U,S[3]=f,S[4]=q,S[5]=c[0],S[6]=ee)}const E=S[1],x=S[3],z=-S[3],A=S[1],N=H(H(E*e[2*S[0]])+H(e[2*S[0]+1]*x)),R=H(H(z*e[2*S[5]])+H(e[2*S[5]+1]*A)),P=H(1/H(H(E*A)-H(z*x))),O=H(H(H(N*A)-H(R*x))*P),D=H(H(H(E*R)-H(z*N))*P);return[O,D,H(E*S[2]),H(x*S[2]),H(z*S[4]),H(A*S[4])]}function Gr(e){const t=I_(e),n=t.length,r=new Float32Array(2*n);for(let u=0;u<n;u++)r[2*u]=e[2*t[u]],r[2*u+1]=e[2*t[u]+1];let i=-Qa/2,a=0,s=0,o=0,l=0;if(n>2){const u=M_(r,n),[c,d,f,p,h,m]=u;if(a=H(c+H(H(f+h)*.5)),s=H(d+H(H(p+m)*.5)),o=H(Math.sqrt(h*h+m*m)),l=H(Math.sqrt(f*f+p*p)),f===0&&p>0){const y=o;o=l,l=y}else i=-Math.atan2(f,p)}else if(n===2){a=H(H(r[0]+r[2])*.5),s=H(H(r[1]+r[3])*.5);const u=r[0]-r[2],c=r[1]-r[3];if(o=0,l=H(Math.sqrt(u*u+c*c)),u===0){const d=o;o=l,l=d}else if(c<0){i=Math.atan2(c,u);const d=o;o=l,l=d}else c>0&&(i=-Math.atan2(u,c))}else n===1&&(a=r[0],s=r[1]);return[[a,s],[o,l],H(i*180/Qa)]}function Ja(e,t,n,r,i){const a=i*Qa/180,s=H(H(Math.cos(a))*.5),o=H(H(Math.sin(a))*.5),l=H(o*r),u=H(o*n),c=H(s*r),d=H(s*n),f=new Float32Array(8);return f[0]=H(H(e-l)-d),f[1]=H(H(t+c)-u),f[2]=H(H(e+l)-d),f[3]=H(H(t-c)-u),f[4]=H(H(e+l)+d),f[5]=H(H(t-c)+u),f[6]=H(H(e-l)+d),f[7]=H(H(t+c)+u),f}function z_(e){return Ja(H(e[0][0]),H(e[0][1]),H(e[1][0]),H(e[1][1]),H(e[2]))}function h1(e){const t=z_(e),n=new Int32Array(8);for(let r=0;r<8;r++)n[r]=Math.trunc(t[r]);return n}function Ph(e){const t=Math.round(e);return Math.abs(e%1)===.5?2*Math.round(e/2):t}function Uh(e,t,n){const r=e.length>>1;if(r===0)return-1;const i=H(t),a=H(n),s=Ph(i),o=Ph(a);let l=0;if(s===i&&o===a){let d,f,p=e[2*(r-1)],h=e[2*(r-1)+1];for(let m=0;m<r;m++){if(d=p,f=h,p=e[2*m],h=e[2*m+1],f<=o&&h<=o||f>o&&h>o||d<s&&p<s){if(o===h&&(s===p||o===f&&(d<=s&&s<=p||p<=s&&s<=d)))return 0;continue}let y=(o-f)*(p-d)-(s-d)*(h-f);if(y===0)return 0;h<f&&(y=-y),l+=y>0?1:0}return l%2===0?-1:1}let u=H(e[2*(r-1)]),c=H(e[2*(r-1)+1]);for(let d=0;d<r;d++){const f=u,p=c;if(u=H(e[2*d]),c=H(e[2*d+1]),p<=a&&c<=a||p>a&&c>a||f<i&&u<i){if(a===c&&(i===u||a===p&&(f<=i&&i<=u||u<=i&&i<=f)))return 0;continue}let h=H(a-p)*H(u-f)-H(i-f)*H(c-p);if(h===0)return 0;c<p&&(h=-h),l+=h>0?1:0}return l%2===0?-1:1}function A_(e,t,n,r,i,a){return H(t*H(n-i))>=H(e*H(r-a))}function C_(e,t){const n=H(e[0][0]),r=H(e[0][1]),i=H(e[1][0]),a=H(e[1][1]),s=H(e[2]),o=H(t[0][0]),l=H(t[0][1]),u=H(t[1][0]),c=H(t[1][1]),d=H(t[2]);if(i<=0||a<=0||u<=0||c<=0)return 0;const f=H(H(n+o)/2),p=H(H(r+l)/2),h=Ja(H(n-f),H(r-p),i,a,s),m=Ja(H(o-f),H(l-p),u,c,d),y=H(H(1e-6)*H(Math.max(H(i*a),H(u*c))));let b=!0;for(let E=0;E<4;E++)if(Math.abs(H(h[2*E]-m[2*E]))>y||Math.abs(H(h[2*E+1]-m[2*E+1]))>y){b=!1;break}if(b)return 2;const $=new Float32Array(8),_=new Float32Array(8);for(let E=0;E<4;E++){const x=(E+1)%4;$[2*E]=h[2*x]-h[2*E],$[2*E+1]=h[2*x+1]-h[2*E+1],_[2*E]=m[2*x]-m[2*E],_[2*E+1]=m[2*x+1]-m[2*E+1]}let v=2,S=0;for(let E=0;E<4;E++)for(let x=0;x<4;x++){const z=H(m[2*x]-h[2*E]),A=H(m[2*x+1]-h[2*E+1]),N=$[2*E],R=$[2*E+1],P=_[2*x],O=_[2*x+1],D=H(H(P*R)-H(N*O));if(Math.abs(D)<1e-12)continue;const V=H(1/D),Q=H(H(H(P*A)-H(O*z))*V),L=H(H(H(N*A)-H(R*z))*V);!Number.isFinite(Q)||!Number.isFinite(L)||Q>=0&&Q<=1&&L>=0&&L<=1&&S++}S>0&&(v=1);const M=(E,x,z)=>{for(let A=0;A<4;A++){let N=0,R=0;for(let P=0;P<4;P++)A_(z[2*P],z[2*P+1],x[2*P],x[2*P+1],E[2*A],E[2*A+1])?N++:R++;if(N===4||R===4)return!0}return!1};return S>0||M(h,m,_)||M(m,h,$)?v:0}const O_=0;function Ft(e){return Math.trunc(e)+0}function p1(e,t){if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!p1(e[n],t[n]))return!1;return!0}return e===t}function R_(e){const t=[],n=r=>{if(Array.isArray(r)){t.push("[");for(const i of r)n(i);t.push("]")}else t.push(String(r+0)),t.push(",")};return n(e),t.join("")}function N_(e){const t=e[1][0]/2,n=e[1][1]/2,r=e[0],i=[r[0]-t,r[1]-n],a=[r[0]+-t,r[1]+n],s=[r[0]+t,r[1]+-n],o=[r[0]+t,r[1]+n];return[i,a,s,o]}function B_(e,t){for(let n=0;n+1<e.length;n+=2)if(Uh(t,e[n],e[n+1])>=0)return!0;for(let n=0;n+1<t.length;n+=2)if(Uh(e,t[n],t[n+1])>=0)return!0;return!1}class m1{polygon;constructor(t){this.polygon=t}}class Jn extends m1{debugId;contours;box;center;size;rotatedBox;constructor(t,n,r=0,i){const a=[(t[0]+t[2])/2,(t[1]+t[3])/2],s=[t[2]-t[0],t[3]-t[1]],o=[a,s,0];super(i??h1(o)),this.debugId=r,this.contours=n,this.box=t,this.center=a,this.size=s,this.rotatedBox=o}static fromParts(t){return new Jn(t.box,t.contours??new Int32Array(0),t.debugId??0,t.polygon)}increaseSizeInEachDimension(t,n){return new Jn([Math.max(this.box[0]-t,0),Math.max(this.box[1]-t,0),Math.min(this.box[2]+t,n[1]),Math.min(this.box[3]+t,n[0])],this.contours,this.debugId)}}class Lr extends m1{debugId;contours;box;center;size;angle;topLeft;bottomLeft;topRight;bottomRight;constructor(t,n,r,i=0){super(r),this.debugId=i,this.contours=n;let a=t[2];a>135?(a=a-180,this.box=[[t[0][0],t[0][1]],[t[1][0],t[1][1]],a]):a<-135?(a=a+180,this.box=[[t[0][0],t[0][1]],[t[1][0],t[1][1]],a]):a>45?(a=a-90,this.box=[[t[0][0],t[0][1]],[t[1][1],t[1][0]],a]):a<-45?(a=a+90,this.box=[[t[0][0],t[0][1]],[t[1][1],t[1][0]],a]):this.box=[[t[0][0],t[0][1]],[t[1][0],t[1][1]],a],this.center=this.box[0],this.size=this.box[1],this.angle=this.box[2],[this.topLeft,this.bottomLeft,this.topRight,this.bottomRight]=N_(this.box)}isOverlapping(t){return this.canShapesPossiblyTouch(t)?B_(this.polygon,t.polygon):!1}isOverlappingWithAny(t){for(const n of t)if(this.isOverlapping(n))return!0;return!1}canShapesPossiblyTouch(t){const[n,r]=this.box;let i,a;if(t instanceof Jn)[i,a]=t.rotatedBox;else if(t instanceof Lr)[i,a]=t.box;else throw new Error(`Unknown type ${t.constructor?.name}`);const s=Math.max(r[0],r[1]),o=Math.max(a[0],a[1]),l=n[0]-i[0],u=n[1]-i[1];return!(Math.sqrt(l*l+u*u)>s+o)}equals(t){return t instanceof Lr?p1(this.box,t.box):!1}hashKey(){return R_(this.box)}toString(){return`${JSON.stringify(this.box)}`}}class tt extends Lr{constructor(t,n,r=0,i){super(t,n,i??h1(t),r)}static fromParts(t){return new tt(t.box,t.contours??new Int32Array(0),t.debugId??0,t.polygon)}isIntersecting(t){return this.canShapesPossiblyTouch(t)?C_(this.box,t.box)!==O_:!1}ensureMinDimension(t,n){return new tt([[this.box[0][0],this.box[0][1]],[Math.max(this.box[1][0],t),Math.max(this.box[1][1],n)],this.box[2]],this.contours,this.debugId)}makeBoxThicker(t){return t<=0?this:new tt([[this.box[0][0],this.box[0][1]],[this.box[1][0]+t,this.box[1][1]+t],this.box[2]],this.contours,this.debugId)}moveToXHorizontalBy(t){const n=this.center[0]+t;return new tt([[n,this.center[1]],this.box[1],this.box[2]],this.contours,this.debugId)}makeBoxTaller(t){return new tt([[this.box[0][0],this.box[0][1]],[this.box[1][0],this.box[1][1]+t],this.box[2]],this.contours,this.debugId)}makeBoxTallerKeepCenter(t){return new tt([[this.box[0][0],this.box[0][1]-Math.floor(t/2)],[this.box[1][0],this.box[1][1]+t],this.box[2]],this.contours,this.debugId)}getCenterExtrapolated(t){return(t-this.box[0][0])*Math.tan(this.box[2]/180*Math.PI)+this.box[0][1]}isOverlappingExtrapolated(t,n){let r,i;this.box[0][0]>t.box[0][0]?(r=t,i=this):(r=this,i=t);const a=(r.center[0]+i.center[0])*.5,s=Aw(n),o=Xa(n);if(a-r.center[0]-Wi(r.size[0],2)>o||i.center[0]-a-Wi(i.size[0],2)>o)return!1;const l=Math.tan(r.box[2]*Math.PI/180),u=Math.tan(i.box[2]*Math.PI/180),c=(a-r.box[0][0])*l+r.box[0][1],d=(a-i.box[0][0])*u+i.box[0][1];return Math.abs(c-d)<=s}toBoundingBox(){return new Jn([Ft(this.topLeft[0]),Ft(this.topLeft[1]),Ft(this.bottomRight[0]),Ft(this.bottomRight[1])],this.contours,this.debugId)}}class er extends Lr{constructor(t,n,r=0,i){super(t,n,i??T_(Ft(t[0][0]),Ft(t[0][1]),Ft(t[1][0]/2),Ft(t[1][1]/2),Ft(t[2]),0,360,1),r)}static fromParts(t){return new er(t.box,t.contours??new Int32Array(0),t.debugId??0,t.polygon)}makeBoxThicker(t){return new er([[this.box[0][0],this.box[0][1]],[this.box[1][0]+t,this.box[1][1]+t],this.box[2]],this.contours,this.debugId)}makeBoxTaller(t){return new tt([[this.box[0][0],this.box[0][1]],[this.box[1][0],this.box[1][1]+t],this.box[2]],this.contours,this.debugId)}}function g1(e){return!Number.isNaN(e[1][0])&&!Number.isNaN(e[1][1])&&e[1][0]>0&&e[1][1]>0}function Mr(e,t={}){const n=t.skipMerging??!1,r=t.minSize??null,i=t.maxSize??null,a=t.thickenBoxes??null,s=Lo(e);let o=[];for(let l=0;l<s.length;l++){const u=s[l],c=Gr(u);if(!g1(c))continue;const d=new tt(c,u,l);r!==null&&(d.size[0]<r[0]||d.size[1]<r[1])||i!==null&&(i[0]>0&&d.size[0]>i[0]||i[1]>0&&d.size[1]>i[1])||o.push(d)}return n?o:(a!==null&&(o=o.map(l=>l.makeBoxThicker(a))),U_(w1(o)))}function Lh(e,t){const n=Gr(e);return new tt(n,e,t)}function D_(e,t,n){const r=t.skipMerging??!1,i=t.minSize??null,a=t.maxSize??null,s=Lo(e),o=[];for(let l=0;l<s.length;l++){const u=s[l];if(u.length/2<5)continue;const d=k_(u,n);if(!g1(d))continue;const f=new er(d,u,l);i!==null&&(f.size[0]<i[0]||f.size[1]<i[1])||a!==null&&(f.size[0]>a[0]||f.size[1]>a[1])||o.push(f)}return r?o:P_(w1(o))}function y1(e,t){for(const n of e)for(const r of t)if(n.isOverlapping(r))return!0;return!1}function b1(e){let t=0;for(const i of e)t+=i.contours.length;const n=new Int32Array(t);let r=0;for(const i of e)n.set(i.contours,r),r+=i.contours.length;return n}function P_(e){const t=[];for(const n of e){const r=b1(n),i=Gr(r);t.push(new er(i,r))}return t}function U_(e){const t=[];for(const n of e){const r=b1(n),i=Gr(r);t.push(new tt(i,r))}return t}class L_{parent;rank;constructor(t){this.parent=Array.from({length:t},(n,r)=>r),this.rank=new Array(t).fill(0)}find(t){return this.parent[t]!==t&&(this.parent[t]=this.find(this.parent[t])),this.parent[t]}union(t,n){const r=this.find(t),i=this.find(n);r!==i&&(this.rank[r]>this.rank[i]?this.parent[i]=r:this.rank[r]<this.rank[i]?this.parent[r]=i:(this.parent[i]=r,this.rank[r]+=1))}}function q_(e,t=y1){const n=e.length,r=new L_(n);for(let a=0;a<n;a++)for(let s=a+1;s<n;s++)t(e[a],e[s])&&r.union(a,s);const i=new Map;for(let a=0;a<n;a++){const s=r.find(a);let o=i.get(s);o===void 0&&(o=[],i.set(s,o));for(const l of e[a])o.push(l)}return Array.from(i.values())}function w1(e,t=y1){const n=[];for(const r of e)n.push([r]);return q_(n,t)}class qo{center;constructor(t){this.center=t}transformCoordinates(t){const n=this.copy();return n.center=t(this.center),n}}const qh={UP:1,DOWN:2};class En extends qo{box;position;hasDot=!1;stem;circleOfFifth=0;stemDirection;beams=[];flags=[];constructor(t,n,r,i){super(t.center),this.box=t,this.position=n,this.stem=r,this.stemDirection=i}static fromParts(t){const n=new En(t.box,t.position,t.stem,t.stemDirection);return t.hasDot!==void 0&&(n.hasDot=t.hasDot),t.center!==void 0&&(n.center=t.center),n}toString(){return"Note("+String(this.center)+", "+String(this.position)+")"}copy(){return new En(this.box,this.position,this.stem,this.stemDirection)}}class Fo extends qo{box;constructor(t){super(t.center),this.box=t}toString(){return"BarLine("+String(this.center)+")"}copy(){return new Fo(this.box)}}class Wo extends qo{box;constructor(t){super(t.center),this.box=t}toString(){return"Clef("+String(this.center)+")"}copy(){return new Wo(this.box)}}class nn{x;y;angle;averageUnitSize;constructor(t,n,r){if(n.length%At!==0)throw new Error("A staff must consist of 5, 10, ... lines");this.x=t,this.y=n,this.angle=r,this.averageUnitSize=xt(n1(n))}static fromParts(t){const n=new nn(t.x,t.y,t.angle);return t.averageUnitSize!==void 0&&(n.averageUnitSize=t.averageUnitSize),n}merge(t){if(Math.abs(this.x-t.x)>.001)throw new Error("Can't merge points at different positions");const n=[];n.push(...this.y),n.push(...t.y);const r=(this.angle+t.angle)/2;return new nn(this.x,n.sort((i,a)=>i<a?-1:i>a?1:0),r)}findPositionInUnitSizes(t){const n=t.center;let r=0,i=Math.abs(this.y[0]-n[1]);for(let l=1;l<this.y.length;l++){const u=Math.abs(this.y[l]-n[1]);u<i&&(i=u,r=l)}const a=this.y[r]-n[1],s=ut(2*a/this.averageUnitSize);return 2*(this.y.length-r)+s-1}transformCoordinates(t){const n=this.y.map(i=>t([this.x,i])),r=xt(n.map(([i])=>i));return new nn(r,n.map(([,i])=>i),this.angle)}toBoundingBox(){return new Jn([Math.trunc(this.x)+0,Math.trunc(this.y[0])+0,Math.trunc(this.x)+0,Math.trunc(this.y[this.y.length-1])+0],new Int32Array(0),-2)}toString(){return"P("+String(this.x)+","+String(this.y[2])+")"}}class Gn{grid;minX;maxX;minY;maxY;averageUnitSize;symbols=[];isGrandstaff=!1;yTolerance;constructor(t){this.grid=t,this.minX=t[0].x,this.maxX=t[t.length-1].x;let n=1/0,r=-1/0,i=!0;for(const a of t)for(const s of a.y)(i||s<n)&&(n=s),(i||s>r)&&(r=s),i=!1;this.minY=n,this.maxY=r,this.averageUnitSize=t1(t.map(a=>a.averageUnitSize)),this.yTolerance=zw*this.averageUnitSize}isOnStaffZone(t){const n=this.getAt(t.center[0]);return!(n===null||t.center[1]>n.y[n.y.length-1]+this.yTolerance||t.center[1]<n.y[0]-this.yTolerance)}merge(t){const n=new Map;for(const o of this.grid)n.set(ut(o.x),o);const r=new Map;for(const o of t.grid)r.set(ut(o.x),o);const i=[];for(const o of n.keys())r.has(o)&&i.push(o);i.sort((o,l)=>o-l);const a=i.map(o=>n.get(o).merge(r.get(o))),s=new Gn(a);return s.symbols.push(...this.symbols),s.symbols.push(...t.symbols),s.isGrandstaff=!0,s}addSymbol(t){this.symbols.push(t)}getAt(t){let n=this.grid[0],r=Math.abs(n.x-t);for(let i=1;i<this.grid.length;i++){const a=Math.abs(this.grid[i].x-t);a<r&&(r=a,n=this.grid[i])}return Math.abs(n.x-t)>Fw?null:n}yDistanceTo(t){const n=this.getAt(t[0]);if(n===null)return 1e10;let r=1/0;for(const i of n.y){const a=Math.abs(i-t[1]);a<r&&(r=a)}return r}getBarLines(){return this.symbols.filter(t=>t instanceof Fo)}getClefs(){return this.symbols.filter(t=>t instanceof Wo)}getNotes(){return this.symbols.filter(t=>t instanceof En)}extendToXRange(t,n){const r=this.grid.slice();return t>=0&&t<r[0].x&&r.unshift(new nn(t,r[0].y,r[0].angle)),n>=0&&n>r[r.length-1].x&&r.push(new nn(n,r[r.length-1].y,r[r.length-1].angle)),new Gn(r)}getNumberOfNotes(){let t=0;for(const n of this.symbols)n instanceof En&&(t+=1);return t}getAllExceptNotes(){return this.symbols.filter(t=>!(t instanceof En))}toString(){return"Staff("+this.symbols.map(t=>t.toString()).join(", ")+")"}copy(){return new Gn(this.grid)}transformCoordinates(t){const n=new Gn(this.grid.map(r=>r.transformCoordinates(t)));return n.symbols=this.symbols.map(r=>r.transformCoordinates(t)),n.isGrandstaff=this.isGrandstaff,n}}class Kn{staffs;connections;constructor(t,n){this.staffs=t.slice().sort((r,i)=>r.minY<i.minY?-1:r.minY>i.minY?1:0),this.connections=n}merge(t){const n=[],r=[];for(const i of this.staffs.concat(t.staffs))n.includes(i)||n.push(i);for(const i of this.connections.concat(t.connections))r.some(a=>a===i||a.equals(i))||r.push(i);return new Kn(n,r)}createGrandstaffs(){const t=this.staffs.length;if(t===0)return this;const n=[];let r=0;for(t%2===1&&(n.push(this.staffs[0]),r=1);r+1<t;)n.push(this.staffs[r].merge(this.staffs[r+1])),r+=2;return r<t&&n.push(this.staffs[r]),new Kn(n,this.connections)}breakApart(){return this.staffs.map(t=>new Kn([t],[]))}}function F_(e,t){const n=Xw(e,t),r=Kw(n,vh(1,5));return o1(r,vh(5,35))}function W_(e,t){const n=t[0].averageUnitSize,r=e.filter(a=>a.size[1]>Ow(n)&&a.size[0]<Rw(n)),i=[];for(const a of r){let s=t[0],o=s.yDistanceTo(a.center);for(let u=1;u<t.length;u++){const c=t[u].yDistanceTo(a.center);c<o&&(o=c,s=t[u])}const l=s.averageUnitSize;a.size[1]>Nw(l)&&i.push(a)}return i}function G_(e,t,n){const r=e.getBarLines(),i=t.getBarLines(),a=[];for(const s of n){const o=s.makeBoxThicker(30),l=r.filter(c=>o.isOverlapping(c.box)),u=i.filter(c=>o.isOverlapping(c.box));l.length>=1&&u.length>=1&&a.push(s)}return a}function V_(e,t,n){const r=e.getClefs(),i=t.getClefs(),a=[];for(const s of n){const o=s.makeBoxThicker(Dw(e.averageUnitSize)),l=r.filter(c=>o.isOverlapping(c.box)),u=i.filter(c=>o.isOverlapping(c.box));l.length>=1&&u.length>=1&&a.push(s)}return a}function j_(e,t,n){const r=[];for(const i of n){const a=i.makeBoxThicker(Bw(e.averageUnitSize)),s=e.getAt(i.center[0]),o=t.getAt(i.center[0]);s===null||o===null||a.isOverlapping(s.toBoundingBox())&&a.isOverlapping(o.toBoundingBox())&&r.push(i)}return r}function H_(e,t,n){const r=[];return r.push(...G_(e,t,n)),r.push(...V_(e,t,n)),r.push(...j_(e,t,n)),r}function K_(e){const t=[];for(const n of e){let r=!1;for(const i of t)if(n.staffs.some(s=>i.staffs.includes(s))){t.splice(t.indexOf(i),1),t.push(i.merge(n)),r=!0;break}r||t.push(n)}return t}function X_(e){return e.length===0?e:e.map(t=>t.createGrandstaffs())}function Y_(e,t,n){const r=W_(t,e);n?.("brace_dot_tall",r);const i=[];for(let s=0;s<e.length;s++){const o=e[s],l=[];s>0&&l.push(e[s-1]),s<e.length-1&&l.push(e[s+1]);let u=!1;for(const c of l){const d=H_(o,c,r);d.length>=qw&&(i.push(new Kn([o,c],d)),u=!0)}u||i.push(new Kn([o],[]))}const a=K_(i);return n?.("multi_staffs_merged",a),X_(a)}class qr{notehead;stem;stemDirection;constructor(t,n,r=null){this.notehead=t,this.stem=n,this.stemDirection=r}static fromParts(t){return new qr(t.notehead,t.stem,t.stemDirection)}}function Fh(e,t,n){const r=i=>i<0?(i+=n,i<0?0:i):i>n?n:i;return[r(e),r(t)]}function Wh(e,t){const[n,r]=Fh(e[1],e[3],t.height),[i,a]=Fh(e[0],e[2],t.width);let s=1/0,o=-1/0;for(let c=n;c<r;c++){const d=c*t.width;for(let f=i;f<a;f++)if(t.data[d+f]>0){const p=c-n;p<s&&(s=p),p>o&&(o=p);break}}if(s===1/0)return e;const l=s+e[1]-1,u=o+e[1]+1;return[e[0],l,e[2],u]}function _1(e){const t=ut((e[1]+e[3])/2);return[ut((e[0]+e[2])/2),t]}function Ri(e,t,n){const r=e[2]-e[0],i=e[3]-e[1],[a]=_1(e),s=Gw*n,o=n;let l=[];if(Math.abs(r-s)>Math.abs(r-s*2)){let u=[e[0],e[1],a,e[3]],c=[a,e[1],e[2],e[3]];u=Wh(u,t),c=Wh(c,t),l.push(...Ri(u,t,n)),l.push(...Ri(c,t,n))}if(l.length>0){const u=[];for(const c of l)u.push(...Ri(c,t,n));l=u}else{const u=ut(i/o);if(u>0){const c=Math.floor(i/u);for(let d=0;d<u;d++)l.push([e[0],ut(e[1]+d*c),e[2],ut(e[1]+(d+1)*c)])}}return l}function Z_(e,t,n){const r=e.notehead,i=[Math.trunc(r.topLeft[0])+0,Math.trunc(r.topLeft[1])+0,Math.trunc(r.bottomRight[0])+0,Math.trunc(r.bottomRight[1])+0],a=Ri(i,t,n.averageUnitSize);if(a.length<=1)return[e];const s=[];for(const o of a){const l=_1(o),u=[o[2]-o[0],o[3]-o[1]];s.push(new qr(new er([l,u,0],r.contours,r.debugId),e.stem,e.stemDirection))}return s}function Q_(e,t){const n=[],r=e.slice().sort((i,a)=>i.box[0][1]<a.box[0][1]?-1:i.box[0][1]>a.box[0][1]?1:0);for(const i of r){const a=i.makeBoxThicker(15);let s=!1;for(const o of t)if(o.isOverlapping(a)){const u=o.center[1]<i.center[1]?qh.UP:qh.DOWN;n.push(new qr(i,o,u)),s=!0;break}s||n.push(new qr(i,null,null))}return n}function J_(e,t,n,r){const i=[];for(const a of e)for(const s of t){if(!a.isOnStaffZone(s.notehead))continue;const o=s.notehead.center;let l=a.getAt(o[0]);if(l!==null&&!(s.notehead.size[0]<.5*l.averageUnitSize||s.notehead.size[1]<.5*l.averageUnitSize))for(const u of Z_(s,r,a)){if(l=a.getAt(o[0]),l===null||u.notehead.size[0]<.5*l.averageUnitSize||u.notehead.size[0]>3*l.averageUnitSize||u.notehead.size[1]<.5*l.averageUnitSize||u.notehead.size[1]>2*l.averageUnitSize)continue;const c=l.findPositionInUnitSizes(u.notehead),d=new En(u.notehead,c,u.stem,u.stemDirection);i.push(d),a.addSymbol(d)}}return i}function e$(e,t={}){const{height:n,distance:r,prominence:i}=t,a=e.length;if(a<3)return[];let s=[],o=1;for(;o<a-1;)if(e[o]>e[o-1]){let l=o;for(;l<a-1&&e[l]===e[l+1];)l++;l<a-1&&e[l]>e[l+1]&&s.push(Math.floor((o+l)/2)),o=l+1}else if(e[o]===e[o-1]){let l=o;for(;l<a-1&&e[l]===e[l+1];)l++;l<a-1&&e[l]>e[l+1]&&s.push(Math.floor((o+l)/2)),o=l+1}else o++;if(s.length===0)return[];if(n!==void 0&&(s=s.filter(l=>e[l]>=n)),s.length===0)return[];if(i!==void 0){const l=[];for(const u of s){let c=e[u];for(let p=u-1;p>=0&&!(e[p]>e[u]);p--)c=e[p]<c?e[p]:c;let d=e[u];for(let p=u+1;p<a&&!(e[p]>e[u]);p++)d=e[p]<d?e[p]:d;e[u]-(d>c?d:c)>=i&&l.push(u)}s=l}if(s.length===0)return[];if(r!==void 0&&s.length>1){const l=Mw(s.map(c=>e[c])).reverse(),u=[];for(const c of l){const d=s[c];(u.length===0||u.every(f=>Math.abs(f-d)>=r))&&u.push(d)}s=u.sort((c,d)=>c-d)}return s}function $t(e){return Math.trunc(e)+0}function ga(e,t,n){const r=[];for(let i=e;i<t;i+=n)r.push(i);return r}class Rr{debugId;staffFragments;minX;maxX;minY;maxY;keySet=null;hash=null;constructor(t,n){this.debugId=t,this.staffFragments=n.slice().sort((l,u)=>St(l.box[0][0],u.box[0][0]));let r=1/0,i=-1/0,a=1/0,s=-1/0,o=!0;for(const l of n){const u=l.center[0]-l.size[0]/2,c=l.center[0]+l.size[0]/2,d=l.center[1]-l.size[1]/2,f=l.center[1]+l.size[1]/2;(o||u<r)&&(r=u),(o||c>i)&&(i=c),(o||d<a)&&(a=d),(o||f>s)&&(s=f),o=!1}if(o)throw new Error("ValueError: min() iterable argument is empty");this.minX=r,this.maxX=i,this.minY=a,this.maxY=s}static fromParts(t){const n=Object.create(Rr.prototype);return n.debugId=t.debugId,n.staffFragments=t.staffFragments,n.minX=t.minX,n.maxX=t.maxX,n.minY=t.minY,n.maxY=t.maxY,n.keySet=null,n.hash=null,n}fragmentKeys(){return this.keySet===null&&(this.keySet=new Set(this.staffFragments.map(t=>t.hashKey()))),this.keySet}merge(t){const n=this.staffFragments.slice(),r=new Set(n.map(i=>i.hashKey()));for(const i of t.staffFragments){const a=i.hashKey();r.has(a)||(n.push(i),r.add(a))}return new Rr(this.debugId,n)}getAt(t){const n=Lw;for(const r of this.staffFragments)if(t>=r.center[0]-r.size[0]/2-n&&t<=r.center[0]+r.size[0]/2+n)return r;return null}isOverlapping(t){for(const n of this.staffFragments)for(const r of t.staffFragments)if(n.isOverlapping(r))return!0;return!1}hashKey(){return this.hash===null&&(this.hash=Array.from(this.fragmentKeys()).sort().join("|")),this.hash}equals(t){return t instanceof Rr?this.hashKey()===t.hashKey():!1}}function St(e,t){return e<t?-1:e>t?1:0}class Go{staffLines;unitSizes;averageUnitSize;symbol;maxY;minY;yRange;zone;constructor(t,n){this.staffLines=t;const r=t.map(u=>u.staffFragments[0].getCenterExtrapolated(n.center[0])).sort(St),i=[];for(let u=1;u<r.length;u++)i.push(Math.abs(r[u]-r[u-1]));this.unitSizes=i,this.averageUnitSize=i.length===0?0:xt(i),this.symbol=n;let a=-1/0,s=1/0,o=!0;for(const u of t)(o||u.maxY>a)&&(a=u.maxY),(o||u.minY<s)&&(s=u.minY),o=!1;if(o)throw new Error("ValueError: max() iterable argument is empty");this.maxY=a,this.minY=s;const l=5;this.yRange={start:$t(Math.min(...r)),stop:$t(Math.max(...r))},this.zone={start:$t(this.minY-l*this.averageUnitSize),stop:$t(this.maxY+l*this.averageUnitSize)}}static fromParts(t){const n=Object.create(Go.prototype);return n.staffLines=t.staffLines,n.symbol=t.symbol,n.unitSizes=t.unitSizes,n.averageUnitSize=t.averageUnitSize,n.minY=t.minY,n.maxY=t.maxY,n.yRange=t.yRange,n.zone=t.zone,n}}function t$(e){let t=0;for(const i of e)for(const a of i.staffFragments)t+=a.contours.length;const n=new Int32Array(t);let r=0;for(const i of e)for(const a of i.staffFragments)n.set(a.contours,r),r+=a.contours.length;return n}class Fr extends tt{staffId;lines;anchors;minX;maxX;minY;maxY;constructor(t,n,r,i,a){const s=t$(n);super(a??Gr(s),s,t,i),this.staffId=t,this.lines=n,this.anchors=r,this.minX=this.center[0]-this.size[0]/2,this.maxX=this.center[0]+this.size[0]/2,this.minY=this.center[1]-this.size[1]/2,this.maxY=this.center[1]+this.size[1]/2}static fromParts(t){return new Fr(t.staffId,t.lines,t.anchors,t.polygon,t.box)}merge(t){const n=[];for(let r=0;r<this.lines.length;r++)n.push(t.lines[r].merge(this.lines[r]));return new Fr(this.staffId,n,this.anchors.concat(t.anchors))}}function $1(e,t){for(const n of e)if(!t.has(n))return!1;return!0}function n$(e,t){for(const n of t)for(let r=0;r<e.staffLines.length;r++){const i=e.staffLines[r].fragmentKeys();if($1(i,n.lines[r].fragmentKeys()))return n}return null}function r$(e,t){const n=[];let r=0;for(const i of e){const a=n$(i,n),s=t.filter(u=>u.center[1]>=i.zone.start&&u.center[1]<=i.zone.stop),o=v1(s,i.averageUnitSize),l=[];for(const u of i.staffLines){const c=u.fragmentKeys(),d=o.filter(f=>$1(c,f.fragmentKeys()));d.length===1?l.push(...d):l.push(u)}if(a!==null){const u=n.findIndex(c=>c===a||c.equals(a));if(u<0)throw new Error("ValueError: list.remove(x): x not in list");n.splice(u,1),n.push(a.merge(new Fr(r,l,[i])))}else n.push(new Fr(r,l,[i]));r+=1}return n}function i$(e){let t=[];for(const n of e){const r=t.filter(a=>n.isOverlapping(a));if(r.length===0){t.push(n);continue}if(!(r.length>=2)&&r[0].anchors.length<n.anchors.length){const a=r[0];t=t.filter(s=>!s.equals(a)),t.push(n)}}return t}function v1(e,t){const n=e.slice().sort((o,l)=>St(l.bottomLeft[0],o.bottomLeft[0])),r=[];let i=[],a=0;for(;n.length>0;){const o=n.pop(),l=o.bottomLeft[0];if(l-a>Xa(t)&&(i=i.filter(d=>l-d[d.length-1].bottomRight[0]<Xa(t)),a=l),o.box[1][0]<Cw(t))continue;let c=!1;for(const d of i)d[d.length-1].isOverlappingExtrapolated(o,t)&&(d.push(o),c=!0);if(!c){const d=[o];r.push(d),i.push(d)}}return r.slice().sort((o,l)=>St(o[0].box[0][1],l[0].box[0][1])).map((o,l)=>new Rr(l,o))}function s$(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++)if(e[t].isOverlapping(e[n]))return!0;return!1}function a$(e,t){const n=[],r=[];for(const a of e)for(const s of a.staffFragments)n.push(s.angle),r.push(s);if(n.length===0)return!1;const i=xt(n);for(const a of r)if(Math.abs(a.angle-i)>Ww&&a.size[0]>s1(t))return!1;return!0}function o$(e,t,n){for(const r of t){const i=r.getAt(e.center[0]);if(i===null)continue;const a=i.getCenterExtrapolated(e.center[0]);if(Math.abs(a-e.center[1])<n)return!0}return!1}function ya(e,t,n=!1){const r=[];for(const i of t){let a;n?a=[i.moveToXHorizontalBy(-10),i,i.moveToXHorizontalBy(10),i.moveToXHorizontalBy(30),i.moveToXHorizontalBy(60),i.moveToXHorizontalBy(80)]:a=[i.moveToXHorizontalBy(-10),i.moveToXHorizontalBy(-5),i,i.moveToXHorizontalBy(5),i.moveToXHorizontalBy(10)];for(const s of a){const o=ut(s.size[1]/(At-1)),l=s.makeBoxTaller(o),u=e.filter(d=>d.isIntersecting(l));let c=v1(u,o);c.length>At&&(c=c.filter(d=>d.maxX-d.minX>s1(o))),c.length===At&&a$(c,o)&&(s$(c)||!n&&!o$(s,c,o)||r.push(new Go(c,s)))}}return r}function*Gh(e,t,n){const r=e.symbol.center[0],i=e.staffLines.map(o=>o.staffFragments[0]),a=i.map(o=>o.getCenterExtrapolated(r));let s=new nn(r,a,xt(i.map(o=>o.angle)));for(const o of n){const l=t.lines.map(_=>_.getAt(o)),u=l.map(_=>_!==null?_.getCenterExtrapolated(o):null),c=u.filter(_=>_!==null);if(u.every(_=>_===null))continue;const p=n1(c).map(_=>_<.5*e.averageUnitSize);for(let _=0;_<p.length;_++)p[_]&&(u[_]=null,u[_+1]=null);for(let _=0;_<s.y.length;_++){const v=s.y[_],S=u[_];S!==null&&Math.abs(S-v)>.5*e.averageUnitSize&&(u[_]=null)}let h=-1;const m=u.length,y=[];for(let _=0;_<m;_++)y.push(_);for(let _=m-1;_>=0;_--)y.push(_);for(const _ of y)if(u[_]!==null)h=_;else if(h>=0){const v=u[h];v!==null&&(u[_]=v+e.averageUnitSize*(_-h))}if(u.some(_=>_===null))continue;const $=xt(l.filter(_=>_!==null).map(_=>_.angle));s=new nn(o,u.filter(_=>_!==null),$),yield s}}function u$(e){const t=e.anchors.slice().sort((l,u)=>St(l.symbol.center[0],u.symbol.center[0])),n=10,r=l=>ut(l/n)*n,i=Wi(e.minX,n)*n,a=(Wi(e.maxX,n)+1)*n,s=[];let o=i;for(let l=0;l<t.length;l++){const u=t[l],c=ga(r(o),r(u.symbol.center[0]),n);let d,f;l<t.length-1?(f=$t((u.symbol.center[0]+t[l+1].symbol.center[0])/2),d=ga($t(u.symbol.center[0]),f,n)):(f=r(a),d=ga(r(u.symbol.center[0]),f,n)),o=f;const p=Array.from(Gh(u,e,c.slice().reverse()));s.push(...p.reverse()),s.push(...Gh(u,e,d))}return new Gn(s)}function l$(e){return e.map(t=>u$(t))}function c$(e,t){const n=e.map(a=>a.maxX-a.minX),r=xt(n),i=[];for(const a of e){const s=a.maxY>=t[0],o=a.minY<0;if(s||o)continue;const u=a.maxX-a.minX<r/2,c=a.minX<.01*t[1],d=a.maxX>.99*t[1];(c||d)&&u||i.push(a)}return i}function d$(e){return e.slice().sort((t,n)=>St(t.minY,n.minY))}function f$(e){if(e.length===0)return e;const t=e.map(a=>a.averageUnitSize),n=xt(t),r=e1(t),i=[];for(const a of e)Math.abs(a.averageUnitSize-n)>3*r||i.push(a);return i}function h$(e,t){const n=(s,o)=>({start:Math.max($t(s),0),stop:Math.min($t(o),t[1])}),i=e.map(s=>n(s.symbol.bottomLeft[0],s.symbol.topRight[0]+10)).sort((s,o)=>St(s.start,o.start)),a=[];for(let s=0;s<i.length;s++){const o=i[s];s===0?a.push(o):o.start<a[a.length-1].stop?a[a.length-1]={start:a[a.length-1].start,stop:o.stop}:a.push(o)}return a}function p$(e,t,n=1.5){const r=e.map(()=>!0);for(let p=0;p<e.length;p++)t[e[p]]>15&&(r[p]=!1);const i=[];for(let p=1;p<e.length;p++)i.push(e[p]-e[p-1]);const a=Math.max(5,ut(e.length*.2)),o=xt(i.slice().sort(St).slice(0,a))*n;if(e.length===0)throw new Error("IndexError: index 0 is out of bounds for axis 0 with size 0");const l=[e[0]-o-1].concat(e),u=[];let c=-1;for(let p=1;p<l.length;p++)l[p]-l[p-1]>o&&(c+=1),u.push(c);u.push(u[u.length-1]+1);let d=u[0],f=1;for(let p=1;p<u.length;p++){const h=u[p];if(h===d){f+=1;continue}if(f<At)for(let m=p-f;m<p;m++)r[m]=!1;else if(f>At){const m=e.slice(p-f,p),y=m.slice(0,At),b=m.slice(-5);let $=0;for(const v of y)$+=t[v];let _=0;for(const v of b)_+=t[v];if($>_)for(let v=p-f+At;v<p;v++)r[v]=!1;else for(let v=p-f;v<p-At;v++)r[v]=!1}d=h,f=1}return[r,u.slice(0,u.length-1)]}function m$(e,t,n=0){const{width:r,height:i,data:a}=e,s=new Float64Array(i+2);for(let m=0;m<i;m++){let y=0;const b=m*r;for(let $=0;$<r;$++)a[b+$]>0&&y++;s[m+1]=y}const o=xt(s),l=e1(s),u=new Float64Array(s.length);for(let m=0;m<s.length;m++)u[m]=(s[m]-o)/l;const c=e$(u,{height:n,distance:t,prominence:1}).map(m=>m-1),d=u.subarray(1,u.length-1),[,f]=p$(c,d),p=new Map;for(let m=0;m<c.length;m++){const y=f[m];let b=p.get(y);b===void 0&&(b=[],p.set(y,b)),b.push(c[m])}const h=[];for(const m of p.values())m.length===At&&h.push(m.slice().sort(St));return h}function g$(e,t){const n=Math.max(0,t.stop-t.start),r=new Uint8Array(e.height*n);for(let i=0;i<e.height;i++){const a=i*e.width+t.start;for(let s=0;s<n;s++)r[i*n+s]=e.data[a+s]}return{data:r,width:n,height:e.height}}function y$(e,t){if(e.length===0)return[];const n=xt(e.map(s=>s.averageUnitSize)),r=e.map(s=>s.symbol),i=h$(e,[t.height,t.width]),a=[];for(const s of i){const o=g$(t,s),l=m$(o,n);for(const u of l){const c=Math.min(...u),d=Math.max(...u),f=(c+d)/2,p=s.start+(s.stop-s.start)/2,h=[[$t(p),$t(f)],[s.stop-s.start,$t(d-c)],0];a.push(new tt(h,new Int32Array(0),0))}}return a.filter(s=>!s.isOverlappingWithAny(r))}function b$(e,t=100){const n=[];for(const r of e){let i=r;for(;i.size[0]>t;){const a=i.contours,s=a.length>>1;let o=1/0;for(let d=0;d<s;d++)a[2*d]<o&&(o=a[2*d]);const l=[],u=[];for(let d=0;d<s;d++)(a[2*d]<o+t?l:u).push(d);if(l.sort((d,f)=>St(a[2*d],a[2*f])),u.sort((d,f)=>St(a[2*d],a[2*f])),l.length===0||u.length===0)break;l.push(u[0]),u.push(l[l.length-1]);const c=d=>{const f=new Int32Array(d.length*2);for(let p=0;p<d.length;p++)f[2*p]=a[2*d[p]],f[2*p+1]=a[2*d[p]+1];return f};n.push(Lh(c(l),i.debugId)),i=Lh(c(u),i.debugId)}n.push(i)}return n}function w$(e,t,n,r,i){const a=ya(t,n,!0);i?.("anchors_clefs",a);const s=y$(a,e);i?.("possible_other_clefs",s);const o=ya(t,s,!0);i?.("anchors_other_clefs",o);const l=ya(t,r,!1);i?.("anchors_bars",l);const u=f$(a.concat(o,l));i?.("anchors_filtered",u);const c=r$(u,t);i?.("raw_staffs_with_duplicates",c);const d=i$(c);i?.("raw_staffs",d);let f=l$(d);return i?.("resampled",f),f=c$(f,[e.height,e.width]),i?.("edge_filtered",f),f=d$(f),i?.("sorted",f),f}class eo extends Error{constructor(t){super(t),this.name="HomrDetectError"}}function Ln(e,t,n){e&&e("find_contours",{label:t,contours:Lo(n)})}function _$(e,t,n){Ln(n,"notehead",e.notehead);const r=D_(e.notehead,{minSize:[4,4]},t);Ln(n,"staff",e.staff);const i=Mr(e.staff,{skipMerging:!0,minSize:[5,1],maxSize:[1e4,100]});Ln(n,"clefs_keys",e.clefs_keys);const a=Mr(e.clefs_keys,{minSize:[20,40],maxSize:[1e3,1e3]});Ln(n,"stems_rest",e.stems_rest);const s=Mr(e.stems_rest),o=Yw(e.stems_rest);Ln(n,"bar_line_img",o);const l=Mr(o,{skipMerging:!0,minSize:[1,5]}),u={noteheads:r,staffFragments:i,clefsKeys:a,stemsRest:s,barLines:l};return n?.("predict_symbols",u),n?.("bar_line_img",o),u}function $$(e,t={}){const n=t.rng??new Xi,r=t.trace,i=_$(e,n,r);i.staffFragments=b$(i.staffFragments),r?.("staff_fragments_broken",i.staffFragments);const a=Q_(i.noteheads,i.stemsRest);if(r?.("noteheads_with_stems",a),a.length===0)throw new eo("No noteheads found");const s=t1(a.map(y=>y.notehead.size[1]));r?.("average_note_head_height",s);const o=a.map(y=>y.notehead),l=[];for(const y of a)y.stem!==null&&l.push(y.stem);const u=i.barLines.filter(y=>!y.isOverlappingWithAny(o)&&!y.isOverlappingWithAny(l));r?.("bar_lines_or_rests",u);const c=Zw(u,s);r?.("bar_line_boxes",c);const d=w$(e.staff,i.staffFragments,i.clefsKeys,c,r);if(d.length===0)throw new eo("No staffs found");const f=F_(e.symbols,e.staff);r?.("brace_dot_img",f),Ln(r,"brace_dot_img",f);const p=Mr(f,{skipMerging:!0,maxSize:[100,-1]});r?.("brace_dot",p);const h=J_(d,a,e.symbols,e.notehead);r?.("notes",h);const m=Y_(d,p,r);return r?.("multi_staffs",m),{multiStaffs:m,image:e.preprocessed,staffs:d,notes:h}}function v$(e){const{width:t,height:n,channels:r,data:i}=e,a=t*n;if(i.length<a*r)throw new Error("decodedToBgr: data too short");const s=new Uint8Array(a*3);for(let o=0,l=0,u=0;o<a;o++,l+=r,u+=3)s[u]=i[l+2],s[u+1]=i[l+1],s[u+2]=i[l];return{data:s,width:t,height:n}}function x1(e){const{width:t,height:n,data:r}=e,i=t*n,a=new Uint8Array(i);for(let s=0,o=0;s<i;s++,o+=3)a[s]=r[o]*3735+r[o+1]*19235+r[o+2]*9798+16384>>15;return{data:a,width:t,height:n}}function Ct(e){const t=Math.floor(e),n=e-t;return n>.5?t+1:n<.5||t%2===0?t:t+1}function x$(e,t){const n=e.width*e.height,r=new Uint8Array(n),i=Math.floor(t);if(i<0)r.fill(255);else if(i<255){const a=e.data;for(let s=0;s<n;s++)r[s]=a[s]>i?255:0}return{data:r,width:e.width,height:e.height}}function S1(e,t,n,r){const{width:i,height:a}=e,s=t>>1,o=n>>1,l=new Uint8Array(i*a),u=e.data;for(let d=0;d<a;d++){const f=d*i;for(let p=0;p<i;p++){const h=Math.max(0,p-s),m=Math.min(i-1,p-s+t-1);let y=u[f+h];if(r)for(let b=h+1;b<=m&&y!==255;b++)u[f+b]>y&&(y=u[f+b]);else for(let b=h+1;b<=m&&y!==0;b++)u[f+b]<y&&(y=u[f+b]);l[f+p]=y}}const c=new Uint8Array(i*a);for(let d=0;d<a;d++){const f=Math.max(0,d-o),p=Math.min(a-1,d-o+n-1),h=d*i;for(let m=0;m<i;m++){let y=l[f*i+m];if(r)for(let b=f+1;b<=p&&y!==255;b++)l[b*i+m]>y&&(y=l[b*i+m]);else for(let b=f+1;b<=p&&y!==0;b++)l[b*i+m]<y&&(y=l[b*i+m]);c[h+m]=y}}return{data:c,width:i,height:a}}function S$(e,t,n){return S1(e,t,n,!0)}function Vh(e,t,n){return S1(e,t,n,!1)}const qn=[1,1,0,-1,-1,-1,0,1],Fn=[0,1,1,1,0,-1,-1,-1];function k$(e){const{width:t,height:n}=e,r=e.data,i=t*n,a=new Uint8Array(i),s=new Int32Array(i+1),o=c=>{r[c]!==0||a[c]&1||(a[c]|=1,s[l++]=c)};let l=0;for(let c=0;c<t;c++)o(c),o((n-1)*t+c);for(let c=0;c<n;c++)o(c*t),o(c*t+t-1);for(;l>0;){const c=s[--l],d=c%t,f=(c-d)/t;d>0&&o(c-1),d<t-1&&o(c+1),f>0&&o(c-t),f<n-1&&o(c+t)}const u=[];for(let c=0;c<n;c++)for(let d=0;d<t;d++){const f=c*t+d;if(!(r[f]===0||a[f]&2)){for(a[f]|=2,l=0,s[l++]=f;l>0;){const p=s[--l],h=p%t,m=(p-h)/t;for(let y=0;y<8;y++){const b=h+qn[y],$=m+Fn[y];if(b<0||$<0||b>=t||$>=n)continue;const _=$*t+b;r[_]!==0&&!(a[_]&2)&&(a[_]|=2,s[l++]=_)}}d>0&&!(a[f-1]&1)||u.push(T$(r,t,n,d,c))}}return u.reverse()}function T$(e,t,n,r,i){const a=(E,x)=>E>=0&&x>=0&&E<t&&x<n&&e[x*t+E]!==0;let s=-1;for(let E=0;E<8;E++){const x=4+E&7;if(a(r+qn[x],i+Fn[x])){s=x;break}}if(s<0)return{area:0,rect:[r,i,1,1]};const o=r+qn[s],l=i+Fn[s];let u=r,c=r,d=i,f=i,p=0,h=r,m=i,y=o,b=l,$=r,_=i,v=!0,S=0,M=0;for(;;){const E=y-$,x=b-_;let z=0;for(let R=0;R<8;R++)qn[R]===E&&Fn[R]===x&&(z=R);let A=$,N=_;for(let R=1;R<=8;R++){const P=z-R&7;if(a($+qn[P],_+Fn[P])){A=$+qn[P],N=_+Fn[P];break}}if(v)S=A,M=N;else if($===r&&_===i&&A===S&&N===M)break;v||(p+=h*_-$*m),v=!1,h=$,m=_,$<u&&(u=$),$>c&&(c=$),_<d&&(d=_),_>f&&(f=_),y=$,b=_,$=A,_=N}return p+=h*i-r*m,{area:Math.abs(p)/2,rect:[u,d,c-u+1,f-d+1]}}function E$(e){const{width:t,height:n,data:r}=e,i=x1(e),a=new Int32Array(256);for(let b=0,$=t*n;b<$;b++)a[r[b*3]]++;let s=0;for(let b=1;b<256;b++)a[b]>a[s]&&(s=b);const o=x$(i,s-30);let l=Vh(S$(o,7,7),7,7);l=Vh(l,9,9);const u=k$(l);let c=null,d=0;for(const b of u)b.area>d&&(d=b.area,c=b);if(!c)return e;const[f,p,h,m]=c.rect;if(f<t*.25||p<n*.25)return e;const y=new Uint8Array(h*m*3);for(let b=0;b<m;b++){const $=((p+b)*t+f)*3;y.set(r.subarray($,$+h*3),b*h*3)}return{data:y,width:h,height:m}}const Ue=Math.fround;function jh(e,t){if(t===1)return 0;for(;;)if(e<0)e=-e;else if(e>=t)e=2*t-e-2;else return e}function Hh(e){return e<0?0:e>255?255:e}function I$(e,t=1,n=8,r=8){const{width:i,height:a}=e,s=256;let o=e.data,l=i,u=a;if(!(i%n===0&&a%r===0)){const x=r-a%r,z=n-i%n;l=i+z,u=a+x,o=new Uint8Array(l*u);const A=new Int32Array(l);for(let N=0;N<l;N++)A[N]=jh(N,i);for(let N=0;N<u;N++){const R=jh(N,a)*i,P=N*l;for(let O=0;O<l;O++)o[P+O]=e.data[R+A[O]]}}const c=l/n,d=u/r,f=c*d,p=Ue(255/f);let h=0;t>0&&(h=Math.trunc(t*f/s),h<1&&(h=1));const m=new Uint8Array(n*r*s),y=new Int32Array(s);for(let x=0;x<r;x++)for(let z=0;z<n;z++){y.fill(0);for(let R=0;R<d;R++){let P=(x*d+R)*l+z*c;for(let O=0;O<c;O++)y[o[P++]]++}if(h>0){let R=0;for(let D=0;D<s;D++)y[D]>h&&(R+=y[D]-h,y[D]=h);const P=Math.floor(R/s);let O=R-P*s;for(let D=0;D<s;D++)y[D]+=P;if(O!==0){const D=Math.max(Math.floor(s/O),1);for(let V=0;V<s&&O>0;V+=D,O--)y[V]++}}const A=(x*n+z)*s;let N=0;for(let R=0;R<s;R++)N+=y[R],m[A+R]=Hh(Ct(Ue(Ue(N)*p)))}const b=Ue(1/c),$=Ue(1/d),_=new Int32Array(i),v=new Int32Array(i),S=new Float32Array(i),M=new Float32Array(i);for(let x=0;x<i;x++){const z=Ue(Ue(x*b)-.5),A=Math.floor(z),N=Ue(z-A);_[x]=Math.max(A,0),v[x]=Math.min(A+1,n-1),S[x]=N,M[x]=Ue(1-N)}const E=new Uint8Array(i*a);for(let x=0;x<a;x++){const z=Ue(Ue(x*$)-.5),A=Math.floor(z),N=Ue(z-A),R=Ue(1-N),P=Math.max(A,0)*n,O=Math.min(A+1,r-1)*n,D=x*i;for(let V=0;V<i;V++){const Q=e.data[D+V],L=S[V],G=M[V],U=m[(P+_[V])*s+Q],q=m[(P+v[V])*s+Q],ee=m[(O+_[V])*s+Q],W=m[(O+v[V])*s+Q],j=Ue(Ue(Ue(Ue(U*G)+Ue(q*L))*R)+Ue(Ue(Ue(ee*G)+Ue(W*L))*N));E[D+V]=Hh(Ct(j))}}return{data:E,width:i,height:a}}function M$(e){return I$(x1(e),1,8,8)}const z$=50;function xi(e,t){return t===1?0:(e<0&&(e=-e),e>=t&&(e=2*(t-1)-e),e)}function A$(e,t,n){let r=0;const i=new Int32Array(n),a=new Int32Array(n);for(let s=0;s<n;s++)i[s]=xi(s-1,n),a[s]=xi(s+1,n);for(let s=0;s<t;s++){const o=xi(s-1,t)*n,l=s*n,u=xi(s+1,t)*n;for(let c=0;c<n;c++){const d=i[c],f=a[c],p=e[o+d]-2*e[o+c]+e[o+f]+-2*e[l+d]+4*e[l+c]-2*e[l+f]+e[u+d]-2*e[u+c]+e[u+f];r+=p<0?-p:p}}return r/(t*n)}function C$(e,t,n){const{width:r,height:i,data:a}=e,s=Math.ceil(i/t),o=Math.ceil(r/n),l=new Uint8Array(s*o);let u=new Uint8Array(t*n);for(let c=0,d=0;d<i;c++,d+=t){const f=Math.min(d+t,i)-d;for(let p=0,h=0;h<r;p++,h+=n){const m=Math.min(h+n,r)-h;u.length<f*m&&(u=new Uint8Array(f*m));for(let b=0;b<f;b++){const $=(d+b)*r+h;u.set(a.subarray($,$+m),b*m)}const y=A$(u,f,m);l[c*o+p]=(Math.trunc(y)%256+256)%256}}return{grid:l,rows:s,cols:o}}function O$(e,t,n,r,i){const{grid:a,rows:s,cols:o}=e,l=new Uint8Array(t*n);let u=0,c=0;const d=z$;for(let f=0,p=0;p<n;f++,p+=r){const h=Math.min(p+r,n);for(let m=0,y=0;y<t;m++,y+=i){const b=Math.min(y+i,t),$=a[f*o+m],_=f>0&&a[(f-1)*o+m]>d||m>0&&a[f*o+m-1]>d||f<s-1&&a[(f+1)*o+m]>d||m<o-1&&a[f*o+m+1]>d;if($>d&&_)u++;else for(let v=p;v<h;v++)l.fill(255,v*t+y,v*t+b);c++}}return{mask:l,filtered:u,total:c}}function R$(e,t,n){return e/t>.5?null:e>0?n:null}function N$(e){const t=Math.floor(e.height/20),n=Math.floor(e.width/20);if(t<1||n<1)return null;const r=C$(e,t,n),i=O$(r,e.width,e.height,t,n);return R$(i.filtered,i.total,i.mask)}function Pn(e,t){const n=new Uint8Array(e.data.length);for(let r=0;r<n.length;r++)n[r]=t[r]?e.data[r]:0;return{data:n,width:e.width,height:e.height}}function B$(e,t){const n=new Uint8Array(e.data.length);for(let r=0,i=0;r<t.length;r++,i+=3)t[r]&&(n[i]=e.data[i],n[i+1]=e.data[i+1],n[i+2]=e.data[i+2]);return{data:n,width:e.width,height:e.height}}function D$(e){const t=e.staff,n={data:new Uint8Array(t.data.length),width:t.width,height:t.height};for(let i=0;i<t.data.length;i++)n.data[i]=t.data[i]*255&255;const r=N$(n);return r===null?e:{width:e.width,height:e.height,original:B$(e.original,r),preprocessed:Pn(e.preprocessed,r),notehead:Pn(e.notehead,r),symbols:Pn(e.symbols,r),staff:Pn(e.staff,r),clefs_keys:Pn(e.clefs_keys,r),stems_rest:Pn(e.stems_rest,r)}}function P$(e){const{width:t,height:n,data:r}=e,i=new Uint8Array(t*n);for(let a=0;a<n;a++){const s=a*t;for(let o=0;o<t;o++){let l=r[s+o];a>0&&r[s-t+o]>l&&(l=r[s-t+o]),i[s+o]=l>0?1:0}}return{data:i,width:t,height:n}}const ba=1920,Vo=22,Kh=1<<Vo,Si=1<<Vo-1;function U$(e){return Ct(e)}function L$(e,t){if(e===ba)return[e,t];const n=ba/e;return[ba,U$(t*n)]}function q$(e){return e=Math.abs(e),e<1?((-.5+2)*e-(-.5+3))*e*e+1:e<2?(((e-5)*e+8)*e-4)*-.5:0}function Xh(e,t){const n=e/t,r=Math.max(n,1),i=2*r,a=1/r,s=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t),u=Math.ceil(i)*2+1,c=new Int32Array(t*u),d=new Float64Array(u);for(let f=0;f<t;f++){const p=(f+.5)*n;let h=Math.trunc(p-i+.5);h<0&&(h=0);let m=Math.trunc(p+i+.5);m>e&&(m=e);const y=m-h;let b=0;for(let _=0;_<y;_++){const v=q$((_+h-p+.5)*a);d[_]=v,b+=v}if(b!==0)for(let _=0;_<y;_++)d[_]=d[_]/b;const $=f*u;for(let _=0;_<y;_++){const v=d[_];c[$+_]=v<0?Math.trunc(-.5+v*Kh):Math.trunc(.5+v*Kh)}s[f]=h,o[f]=y,l[f]=$}return{xmin:s,n:o,off:l,fixed:c}}function ki(e){return e>=1073741824?255:e<=0?0:e>>Vo}function F$(e,t,n){const{width:r,height:i,data:a}=e;if(t===r&&n===i)return{data:a.slice(),width:r,height:i};let s=a,o=r;if(t!==r){const f=Xh(r,t),p=new Uint8Array(i*t*3);for(let h=0;h<i;h++){const m=h*r*3;let y=h*t*3;for(let b=0;b<t;b++){const $=f.n[b],_=f.off[b];let v=m+f.xmin[b]*3,S=Si,M=Si,E=Si;for(let x=0;x<$;x++,v+=3){const z=f.fixed[_+x];S+=a[v]*z,M+=a[v+1]*z,E+=a[v+2]*z}p[y++]=ki(S),p[y++]=ki(M),p[y++]=ki(E)}}s=p,o=t}if(n===i)return{data:s===a?a.slice():s,width:t,height:n};const l=Xh(i,n),u=new Uint8Array(n*o*3),c=o*3,d=new Float64Array(c);for(let f=0;f<n;f++){const p=l.n[f],h=l.off[f],m=l.xmin[f];d.fill(Si);for(let b=0;b<p;b++){const $=l.fixed[h+b];let _=(m+b)*c;for(let v=0;v<c;v++)d[v]+=s[_++]*$}const y=f*c;for(let b=0;b<c;b++)u[y+b]=ki(d[b])}return{data:u,width:o,height:n}}function W$(e){const[t,n]=L$(e.width,e.height);return t===e.width&&n===e.height?e:F$(e,t,n)}function k1(e,t,n=320,r=320){const i=[];for(let a=0;a<Math.max(e,n);a+=r){const s=Math.min(a,e-n);for(let o=0;o<Math.max(t,n);o+=r)i.push({y:s,x:Math.min(o,t-n)})}return i}function G$(e,t,n,r,i,a){const{width:s,height:o,data:l}=e,u=r*r;i.fill(255,a,a+3*u);const c=Math.max(t,0),d=Math.max(n,0),f=Math.min(t+r,o),p=Math.min(n+r,s),h=f-c,m=p-d;for(let y=0;y<h;y++){const b=(c+y)*s+d,$=a+y*r;for(let _=0;_<m;_++){const v=l[b+_];i[$+_]=v,i[$+u+_]=v,i[$+2*u+_]=v}}}async function V$(e,t,n,r={}){const i=r.batchSize??8,a=r.win??320,s=r.step??320,o=k1(n.height,n.width,a,s),l=o.length,u=t.inputNames[0],c=t.outputNames[0],d=3*a*a,f=new Map,p=[];for(let h=0;h<l;h+=i){const m=Math.min(i,l-h);let y=f.get(m);y||(y=new Float32Array(m*d),f.set(m,y));for(let x=0;x<m;x++){const z=o[h+x];G$(n,z.y,z.x,a,y,x*d)}const b=new e.Tensor("float32",y,[m,3,a,a]),_=(await t.run({[u]:b}))[c],v=_.data,M=_.dims[1],E=a*a;for(let x=0;x<m;x++){const z=x*M*E,A=new Uint8Array(E);for(let N=0;N<E;N++){let R=v[z+N],P=0;for(let O=1;O<M;O++){const D=v[z+O*E+N];D>R&&(R=D,P=O)}A[N]=P}p.push(A)}b.dispose?.(),_.dispose?.(),r.onProgress?.(h+m,l)}return p}function j$(e,t,n,r,i){const a=new Float32Array(t*n),s=new Uint8Array(t*n);let o=0;for(let u=0;u<t;u+=i){const c=Math.min(u,t-r),d=Math.max(c,0),f=Math.min(c+r,t);for(let p=0;p<n;p+=i){const h=Math.min(p,n-r),m=Math.max(h,0),y=Math.min(h+r,n),b=e[o];if(!b)throw new Error(`mergePatches: missing patch ${o}`);const $=y-m;for(let _=0;_<f-d;_++){const v=(d+_)*n+m,S=_*r;for(let M=0;M<$;M++)a[v+M]+=b[S+M],s[v+M]++}o++}}const l=new Uint8Array(t*n);for(let u=0;u<l.length;u++){const c=s[u]||1;l[u]=Math.fround(a[u]/c)}return l}function br(e,t,n,r){const i=new Uint8Array(e.length);for(let a=0;a<i.length;a++)i[a]=e[a]===t?1:0;return{data:i,width:n,height:r}}function H$(e,t,n){return{stems_rest:br(e,1,t,n),notehead:br(e,2,t,n),clefs_keys:br(e,3,t,n),staff:br(e,4,t,n),symbols:br(e,5,t,n)}}const Pt=320,to=320,K$=8,Ni=e=>[e.height,e.width,3],no=e=>[e.height,e.width],X$=["original","preprocessed","notehead","symbols","staff","clefs_keys","stems_rest"];function Yh(e,t,n){if(n)for(const r of X$){const i=t[r];n(`${e}_${r}`,{data:i.data,shape:r==="original"?Ni(i):no(i)})}}async function Y$(e,t){const n=t.onProgress??(()=>{}),r=t.onIntermediate;n("decode",0);const i="bgr"in e?e.bgr:v$(e);r?.("decoded",{data:i.data,shape:Ni(i)}),n("autocrop",.01);const a=E$(i);r?.("autocrop",{data:a.data,shape:Ni(a)}),n("resize",.02);const s=W$(a);r?.("resized",{data:s.data,shape:Ni(s)}),n("clahe",.04);const o=M$(s);r?.("clahe",{data:o.data,shape:no(o)});const{width:l,height:u}=o;n("segnet",.05);const c=await V$(t.ort,t.session,o,{batchSize:t.batchSize??K$,win:Pt,step:to,onProgress:(y,b)=>n("segnet",.05+.9*(y/b))});if(r){const y=new Uint8Array(c.length*Pt*Pt);c.forEach((b,$)=>y.set(b,$*Pt*Pt)),r("patches",{data:y,shape:[c.length,Pt,Pt]})}n("merge",.95);const d=j$(c,u,l,Pt,to);c.length=0,r?.("merged",{data:d,shape:[u,l]});const f=H$(d,l,u),p={width:l,height:u,original:{data:s.data.slice(),width:l,height:u},preprocessed:{data:o.data.slice(),width:l,height:u},...f};Yh("pred",p,r),n("noise filter",.97);const h=D$(p);Yh("filt",h,r),n("staff lines",.99);const m=P$(h.staff);return r?.("staff_strong",{data:m.data,shape:no(m)}),n("done",1),{...h,staff:m}}function Z$(e,t){for(e=Math.abs(e),t=Math.abs(t);t;){const n=e%t;e=t,t=n}return e}function Zh(e){if(!Number.isSafeInteger(e))throw new RangeError(`Fraction component not a safe integer: ${e}`);return e}class Ee{num;den;constructor(t,n=1){if(Zh(t),Zh(n),n===0)throw new RangeError("Fraction(_, 0)");n<0&&(t=-t,n=-n);const r=Z$(t,n)||1;this.num=t/r+0,this.den=n/r}static ZERO=new Ee(0);static from(t){return t instanceof Ee?t:new Ee(t)}add(t){const n=Ee.from(t);return new Ee(this.num*n.den+n.num*this.den,this.den*n.den)}sub(t){const n=Ee.from(t);return new Ee(this.num*n.den-n.num*this.den,this.den*n.den)}mul(t){const n=Ee.from(t);return new Ee(this.num*n.num,this.den*n.den)}div(t){const n=Ee.from(t);return new Ee(this.num*n.den,this.den*n.num)}cmp(t){const n=Ee.from(t),r=this.num*n.den,i=n.num*this.den;return r<i?-1:r>i?1:0}eq(t){return this.cmp(t)===0}lt(t){return this.cmp(t)<0}gt(t){return this.cmp(t)>0}isZero(){return this.num===0}trunc(){return Math.trunc(this.num/this.den)}toString(){return this.den===1?String(this.num):`${this.num}/${this.den}`}key(){return`${this.num}/${this.den}`}}const at=".",tr="_";function Vr(e){const t=new Map;let n=0;for(const r of e){if(t.has(r))throw new Error("Duplicated entry for "+r);if(!r.trim())throw new Error("Tokens must not be a whitespace, this makes parsing easier");if(r.trim()!==r)throw new Error("Tokens must not contain a whitespace, this makes parsing easier");if(r.includes("&"))throw new Error("& is reserved as alternatives for chords");t.set(r,n),n++}return t}function wr(e,t){const n=[];for(let r=e;r<t;r++)n.push(r);return n}function Q$(){const e=[];e.push("PAD","BOS","EOS"),e.push("chord"),e.push("barline","doublebarline","bolddoublebarline"),e.push("repeatStart","repeatEnd","repeatEndStart"),e.push("voltaStart","voltaStop","voltaDiscontinue"),e.push(...wr(3,6).map(s=>`clef_F${s}`)),e.push(...wr(1,6).map(s=>`clef_C${s}`)),e.push(...wr(1,3).map(s=>`clef_G${s}`)),e.push(...wr(-7,8).map(s=>`keySignature_${s}`)),e.push(...[1,2,3,4,6,8,12,16,32,48].map(s=>`timeSignature/${s}`)),e.push(...wr(2,11).map(s=>`rest_${s}m`));const t=[0,1,2,3,4,5,6,8,10,12,16,32,64,128],n=["",".",".."],r=["","G"],i=[];for(const s of t)for(const o of r)for(const l of n)i.push(`${s}${o}${l}`);const a=[7,11,13,18,20,21,22,24,26,28,30,34,36,40,48,56,96];return e.push(...i.map(s=>`note_${s}`)),e.push(...a.map(s=>`note_${s}`)),e.push(...i.map(s=>`rest_${s}`)),e.push(...a.map(s=>`rest_${s}`)),e.push("tieSlur"),Vr(e)}function J$(){return Vr([at,tr,"#","##","N","b","bb"])}function ev(){return Vr([at,"upper","lower"])}const tv=["accent","accent_arpeggiate","accent_arpeggiate_fermata","accent_arpeggiate_slurStart","accent_arpeggiate_slurStart_staccato","accent_arpeggiate_slurStop","accent_arpeggiate_slurStop_staccato","accent_arpeggiate_staccato","accent_breathMark","accent_breathMark_fermata","accent_breathMark_slurStart","accent_breathMark_slurStop","accent_fermata","accent_fermata_slurStart","accent_fermata_slurStart_trill","accent_fermata_slurStop","accent_slurStart","accent_slurStart_slurStop","accent_slurStart_slurStop_tenuto","accent_slurStart_slurStop_trill","accent_slurStart_staccato","accent_slurStart_tenuto","accent_slurStart_tieStart","accent_slurStart_tieStop","accent_slurStart_tremolo","accent_slurStart_trill","accent_slurStop","accent_slurStop_staccato","accent_slurStop_tenuto","accent_slurStop_tieStart","accent_slurStop_tremolo","accent_slurStop_trill","accent_staccatissimo","accent_staccato","accent_staccato_tenuto","accent_tenuto","accent_tieStart","accent_tieStart_trill","accent_tieStop","accent_tremolo","accent_trill","arpeggiate","arpeggiate_fermata","arpeggiate_fermata_slurStart","arpeggiate_fermata_slurStop","arpeggiate_slurStart","arpeggiate_slurStart_slurStop","arpeggiate_slurStart_staccatissimo","arpeggiate_slurStart_staccato","arpeggiate_slurStart_staccato_tenuto","arpeggiate_slurStart_tenuto","arpeggiate_slurStart_tremolo","arpeggiate_slurStop","arpeggiate_slurStop_staccatissimo","arpeggiate_slurStop_staccato","arpeggiate_slurStop_tenuto","arpeggiate_staccatissimo","arpeggiate_staccato","arpeggiate_tenuto","arpeggiate_tremolo","arpeggiate_trill","breathMark","breathMark_fermata","breathMark_fermata_slurStop","breathMark_fermata_tenuto","breathMark_slurStart","breathMark_slurStart_trill","breathMark_slurStop","breathMark_slurStop_staccato","breathMark_slurStop_trill","breathMark_staccato","breathMark_staccato_tenuto","breathMark_tenuto","breathMark_tremolo","fermata","fermata_slurStart","fermata_slurStart_slurStop","fermata_slurStart_trill","fermata_slurStop","fermata_slurStop_staccato","fermata_slurStop_tenuto","fermata_slurStop_tremolo","fermata_slurStop_trill","fermata_slurStop_turn","fermata_staccato","fermata_tenuto","fermata_tieStart_tieStop","fermata_tieStop","fermata_tremolo","fermata_trill","slurStart","slurStart_slurStop","slurStart_slurStop_staccato","slurStart_slurStop_staccato_tenuto","slurStart_slurStop_tenuto","slurStart_slurStop_tieStart_tieStop","slurStart_slurStop_tremolo","slurStart_slurStop_trill","slurStart_slurStop_turn","slurStart_staccatissimo","slurStart_staccato","slurStart_staccato_tenuto","slurStart_staccato_tieStop","slurStart_tenuto","slurStart_tenuto_tieStart","slurStart_tenuto_trill","slurStart_tieStart","slurStart_tieStart_tieStop","slurStart_tieStop","slurStart_tieStop_trill","slurStart_tremolo","slurStart_trill","slurStart_turn","slurStop","slurStop_staccatissimo","slurStop_staccato","slurStop_staccato_tenuto","slurStop_tenuto","slurStop_tieStart","slurStop_tieStart_tieStop","slurStop_tieStop","slurStop_tremolo","slurStop_trill","slurStop_turn","staccatissimo","staccato","staccato_tenuto","staccato_tieStart","staccato_tieStop","staccato_tremolo","staccato_trill","staccato_turn","tenuto","tieStart","tieStart_tieStop","tieStart_tieStop_trill","tieStart_trill","tieStop","tieStop_trill","tremolo","trill","turn"];function nv(){return Vr([at,tr,...tv])}function rv(){const e=["C","D","E","F","G","A","B"],t=[];for(let n=0;n<10;n++)for(const r of e)t.push(`${r}${n}`);return Vr([at,tr,...t.reverse()])}function iv(e){return e.startsWith("note")||e.startsWith("rest")||e.startsWith("clef")}class sv{rhythm=Q$();lift=J$();articulation=nv();pitch=rv();position=ev();byIndex(){const t=n=>{const r=new Array(n.size);for(const[i,a]of n)r[a]=i;return r};return{rhythm:t(this.rhythm),pitch:t(this.pitch),lift:t(this.lift),articulation:t(this.articulation),position:t(this.position)}}}let wa=null;function av(){return wa||(wa=new sv().byIndex()),wa}class zr{baseDuration;dots;actualNotes;normalNotes;fraction;kern;constructor(t,n,r,i,a){this.baseDuration=t,this.dots=n;const s=new Ee(r,i);this.actualNotes=s.num,this.normalNotes=s.den,this.fraction=this.toFraction(),this.kern=a}toFraction(){let t=this.baseDuration,n=t.div(2);for(let r=0;r<this.dots;r++)t=t.add(n),n=n.div(2);return this.actualNotes!==this.normalNotes&&(t=t.mul(new Ee(this.normalNotes,this.actualNotes))),t}}function ov(e){if(e<1)return 1;let t=1;for(;t*2<=e;)t*=2;return t}function uv(e){return e>="0"&&e<="9"}function lv(e){let t=0;for(;t<e.length&&uv(e[t]);)t++;const n=e.slice(0,t),r=e.slice(t),i=n?parseInt(n,10):4,a=r.split(".").length-1;if(e.includes("G"))return new zr(new Ee(0),a,1,1,i);if(i===0)return new zr(new Ee(1),a,1,1,i);if((i&i-1)===0)return new zr(new Ee(1,i),a,1,1,i);const s=ov(i);return new zr(new Ee(1,s),a,i,s,s)}const cv=/^(note|rest)_(\d+)(.*)/;class lt{rhythm;pitch;lift;articulation;position;durationCache=null;constructor(t,n=at,r=at,i=at,a=at){this.rhythm=t,this.pitch=n,this.lift=r,this.articulation=i,this.position=a}clone(){const t=new lt(this.rhythm,this.pitch,this.lift,this.articulation,this.position);return t.durationCache=this.durationCache,t}isControlSymbol(){return this.rhythm==="BOS"||this.rhythm==="EOS"||this.rhythm==="PAD"}isTuplet(){return this.removeTuplet().rhythm!==this.rhythm}removeTuplet(){const t=cv.exec(this.rhythm);if(!t)return this;let n=parseInt(t[2],10);if(n%3===0)n=Math.floor(n/3)*2;else if(n%5===0)n=Math.floor(n/5)*4;else if(n%7===0)n=Math.floor(n/7)*4;else return this;const r=this.clone();return r.rhythm=t[1]+"_"+String(n)+t[3],r.durationCache=null,r}changeLift(t){const n=this.clone();return n.lift=t,n}toUpperPosition(){if(this.position!=="lower")return this;const t=this.clone();return t.position="upper",t}isValid(){const t=iv(this.rhythm);return[this.lift,this.articulation,this.pitch,this.position].every(n=>n!==at===t)}addArticulations(t){const n=[...t,...this.articulation.split("_").filter(i=>i)],r=this.clone();return r.articulation=[...n].sort(jo).join("_"),r}stripArticulations(t,n=!1){const r=[],i=[];for(const s of this.articulation.split("_"))s&&(n||t.includes(s)?r.push(s):i.push(s));const a=this.clone();return a.articulation=i.length?i.join("_"):tr,[r,a]}getDuration(){if(this.durationCache!==null)return this.durationCache;const t=this.rhythm;if(!(t.startsWith("note")||t.startsWith("rest")))return new zr(new Ee(0),0,1,1,1);const n=t.split("_");if(n.length<2)throw new Error("IndexError: list index out of range");const r=lv(n[1]);return this.durationCache=r,r}toString(){return[this.rhythm,this.pitch,this.lift,this.articulation,this.position].join(" ")}equals(t){return t instanceof lt&&this.rhythm===t.rhythm&&this.pitch===t.pitch&&this.lift===t.lift&&this.articulation===t.articulation&&this.position===t.position}toJSON(){return{rhythm:this.rhythm,pitch:this.pitch,lift:this.lift,articulation:this.articulation,position:this.position}}static fromJSON(t){return new lt(t.rhythm,t.pitch,t.lift,t.articulation,t.position)}}function jo(e,t){return e<t?-1:e>t?1:0}function dv(e){return[...e].sort((t,n)=>jo(n.toString(),t.toString()))}function fv(e){let t="",n="",r="",i="";const a=[];for(const s of e){const o=[];for(const l of s)l.rhythm.startsWith("clef")?l.position==="upper"?l.rhythm!==t&&(t=l.rhythm,o.push(l)):l.rhythm!==n&&(n=l.rhythm,o.push(l)):l.rhythm.startsWith("keySignature")?l.rhythm!==r&&(r=l.rhythm,o.push(l)):l.rhythm.startsWith("timeSignature")?l.rhythm!==i&&(i=l.rhythm,o.push(l)):o.push(l);a.push(o)}return a}function T1(e){return e.startsWith("note")||e.startsWith("rest")}function hv(e){if(e.length<=1||!T1(e[0].rhythm))return e;const t=new Map,n=[];for(const r of e){const i=r.pitch+" "+r.position;t.has(i)?(r.getDuration(),t.get(i).getDuration()):(t.set(i,r),n.push(i))}return n.map(r=>t.get(r))}function pv(e){const t=[];let n=!1;for(const r of e)r.rhythm==="chord"?n=!0:n&&t.length>0?(t[t.length-1].push(r),n=!1):t.push([r]);return t}function mv(e){const t=[];for(const n of e){let r=!1;for(const i of n)r&&t.push(new lt("chord")),t.push(i),r=!0}return t}function gv(e){return e.length>0&&(e[0].rhythm.includes("barline")||e[0].rhythm.includes("repeat"))}function yv(e){const t=[];let n=[];for(const r of e)n.push(r),gv(r)&&(t.push(n),n=[]);return n.length>0&&t.push(n),t}function E1(e){let t=new Ee(0);for(const n of e){let r=new Ee(0);for(const i of n)if(T1(i.rhythm)){const a=i.getDuration().fraction;a.gt(0)&&(a.lt(r)||r.isZero())&&(r=a)}t=t.add(r)}return t}function bv(e){const t=e.map(E1);if(t.length===0)return new Ee(0);const n=[...t].sort((r,i)=>r.cmp(i));return n[Math.floor(n.length/2)]}function wv(e){const t=yv(e),n=bv(t),r=[];for(const i of t)E1(i).lt(n)?r.push(i.map(a=>a.map(s=>s.removeTuplet()))):r.push(i);return r.flat(1)}function _v(e){let t=!1;const n=[];return e.forEach((r,i)=>{const a=[];for(const s of r)t?a.push(s):i<5&&s.rhythm.startsWith("clef")&&s.position==="lower"?(t=!0,a.push(s)):a.push(s.toUpperPosition());n.push(a)}),n}function $v(e,t=!0){let n=pv(e);return t&&(n=wv(n),n=_v(n)),n=n.map(hv),n=fv(n),mv(n)}function vv(e,t=!1){const n=[];let r=!1;for(const i of e)i.rhythm==="chord"?r=!0:r&&n.length>0?(t&&n[n.length-1].push(new lt("chord")),n[n.length-1].push(i),r=!1):n.push([i]);return n.map(dv)}function je(e,t=""){return new Error(t?`${e}: ${t}`:e)}function nr(e){const t=e.includes("'")&&!e.includes('"')?'"':"'";let n=t;for(const r of e)r==="\\"?n+="\\\\":r===t?n+="\\"+t:r===`
`?n+="\\n":r==="\r"?n+="\\r":r==="	"?n+="\\t":n+=r;return n+t}function jr(e){const t=e.trim();if(!/^[+-]?\d+(_\d+)*$/.test(t))throw je("ValueError",`invalid literal for int() with base 10: ${nr(e)}`);return parseInt(t.replace(/_/g,""),10)}function I1(e){return je("KeyError",typeof e=="number"?String(e):nr(e))}function Ho(e,t,n,r){if(r?!(t>n):!(t>=n))throw je("ValueError",`${e} '${t}' must be greater than${r?"":" or equal to"} '${n}'`)}function ro(e){return Ho("XMLDuration.value",e,0,!0),e}function xv(e){return Ho("XMLDivisions.value",e,0,!0),e}function Sv(e){if(Ho("XMLOctave.value",e,0,!1),!(e<=9))throw je("ValueError",`XMLOctave.value '${e}' must be less than or equal to '9'`);return e}function kv(e){if(!(e>=1))throw je("ValueError",`XMLMultipleRest: XSDSimpleTypePositiveInteger.value '${e}' must be greater than or equal to '1'`);return e}function Tv(e){if(!(e>=0))throw je("ValueError",`XSDSimpleTypeNonNegativeDecimal.value '${e}' must be greater than or equal to '0'`);return e}const Qh=["A","B","C","D","E","F","G"];function Ev(e){if(!Qh.includes(e))throw je("ValueError",`XMLStep.value ${nr(e)} must be in [${Qh.map(nr).join(", ")}]`);return e}const Jh=["G","F","C","percussion","TAB","jianpu","none"];function Iv(e){if(!Jh.includes(e))throw je("ValueError",`XMLSign.value ${nr(e)} must be in [${Jh.map(nr).join(", ")}]`);return e}const Mv={"score-partwise":["work","movement-number","movement-title","identification","defaults","credit","part-list","part"],work:["work-number","work-title","opus"],"page-layout":["page-height","page-width","page-margins"],"score-part":["identification","part-name","part-name-display","part-abbreviation","part-abbreviation-display","group","score-instrument","player","midi-device","midi-instrument"],"score-instrument":["instrument-name","instrument-abbreviation","instrument-sound","solo","ensemble","virtual-instrument"],"midi-instrument":["midi-channel","midi-name","midi-bank","midi-program","midi-unpitched","volume","pan","elevation"],direction:["direction-type","offset","footnote","level","voice","staff","sound","listening"],attributes:["footnote","level","divisions","key","time","staves","part-symbol","instruments","clef","staff-details","transpose","for-part","directive","measure-style"],key:["cancel","fifths","mode"],time:["beats","beat-type"],clef:["sign","line","clef-octave-change"],pitch:["step","alter","octave"],backup:["duration","footnote","level"],barline:["bar-style","footnote","level","wavy-line","segno","coda","fermata","ending","repeat"],"time-modification":["actual-notes","normal-notes","normal-type","normal-dot"],note:["grace","cue","chord","pitch","unpitched","rest","duration","tie","instrument","footnote","level","voice","type","dot","accidental","time-modification","stem","notehead","notehead-text","staff","beam","notations","lyric","play"]},zv={note:["grace","chord","pitch","rest","duration","voice","type","accidental","time-modification","stem","notehead","staff","notations"],pitch:["step","alter","octave"],barline:["bar-style","ending","repeat"],attributes:["divisions","staves"],backup:["duration"],"time-modification":["actual-notes","normal-notes"],clef:["sign","line"],key:["fifths"],direction:["sound"],"measure-style":["multiple-rest"],work:["work-title"],defaults:["page-layout"],"page-layout":["page-height","page-width"],"score-part":["part-name","midi-instrument"],"score-instrument":["instrument-name","instrument-sound"],"midi-instrument":["midi-channel","midi-program","volume","pan"],metronome:["per-minute"]};class Av{constructor(t,n=[],r=null){this.name=t,this.attrs=n,this.text=r}name;attrs;text;children=[];add(t){const n=zv[this.name];if(n&&n.includes(t.name)&&this.children.some(r=>r.name===t.name))throw je("XMLChildContainerMaxOccursError",`${this.name}/${t.name}`);return this.children.push(t),t}ofType(t){return this.children.filter(n=>n.name===t)}attr(t){return this.attrs.find(n=>n[0]===t)?.[1]}orderedChildren(){const t=Mv[this.name];if(!t)return this.children;const n=r=>{const i=t.indexOf(r.name);return i<0?t.length:i};return this.children.map((r,i)=>[r,i]).sort((r,i)=>n(r[0])-n(i[0])||r[1]-i[1]).map(r=>r[0])}}function ie(e,t=[],n=null){return new Av(e,t,n)}function Cv(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ov(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/\r/g,"&#13;").replace(/\n/g,"&#10;").replace(/\t/g,"&#09;")}function M1(e,t,n){const r="  ".repeat(t);let i=r+"<"+e.name;for(const[s,o]of e.attrs)i+=` ${s}="${Ov(o)}"`;const a=e.orderedChildren();if(a.length>0){n.push(i+">");for(const s of a)M1(s,t+1,n);n.push(r+"</"+e.name+">")}else e.text?n.push(i+">"+Cv(e.text)+"</"+e.name+">"):n.push(i+" />")}function Rv(e){if(e.name==="score-partwise"&&e.ofType("part").length===0)throw je("XMLElementChildrenRequired","XMLScorePartwise requires at least following children: XMLPart");const t=[];return M1(e,0,t),t.join(`
`)+`
`}const Nv=16,Bv={largePage:null,metronome:null,tempo:null};class Dv{constructor(t,n){this.division=t,this.nominator=n}division;nominator;beats=4*Nv;tremoloState="stop";voltaNumber=1;lastVoltaMeasure=-10;startVolta(t){return t===this.lastVoltaMeasure+1?this.voltaNumber+=1:this.voltaNumber=1,this.voltaNumber}stopVolta(t){return this.lastVoltaMeasure=t,this.voltaNumber}toggleTremoloState(){return this.tremoloState=this.tremoloState==="start"?"stop":"start",this.tremoloState}}const Ko=e=>e.startsWith("note")||e.startsWith("rest");class Nr{constructor(t,n=""){this.symbols=t,this.tupletMark=n}symbols;tupletMark;toString(){return this.symbols.map(t=>t.toString()).join("&")}isBarline(){if(this.symbols.length===0)return!1;const t=this.symbols[0].rhythm;return t.includes("barline")||t.includes("repeat")}getDuration(){let t=null;for(const n of this.symbols){if(!Ko(n.rhythm))continue;const r=n.getDuration().fraction;(t===null||r.lt(t))&&(t=r)}return t??new Ee(0)}intoPositions(){const t=[],n=[];let r=!0;for(const a of this.symbols)a.position==="upper"?t.push(a):(n.push(a),r=r&&a.rhythm.startsWith("rest"));let i=[new Nr(t,this.tupletMark),new Nr(n,this.tupletMark)];return r&&(i=[i[1],i[0]]),i.filter(a=>a.symbols.length>0)}stripSlurTies(){const t=new Set,n=[];for(const r of this.symbols){const[i,a]=r.stripArticulations(["slurStart","slurStop","tieStart","tieStop"]);n.push(a);for(const s of i)t.add(s)}return[[...t].sort(jo),new Nr(n,this.tupletMark)]}}function Pv(e){return vv(e).map(t=>new Nr(t))}function Uv(e){let t=!1;for(const n of e){let r=!1;for(const i of n.symbols)if(Ko(i.rhythm)){const a=i.getDuration();r=r||a.normalNotes!==a.actualNotes}r!==t&&(n.tupletMark=t?"stop":"start",t=r)}return e}function Lv(e,t){for(e=Math.abs(e),t=Math.abs(t);t;)[e,t]=[t,e%t];return e}function ep(e){const t=e.filter(r=>r.gt(0)).map(r=>r.den);if(t.length===0)return 1;let n=t[0];for(const r of t.slice(1))n=Math.abs(n*r)/Lv(n,r);return n}function qv(e){const t=[...e].sort((r,i)=>r.cmp(i)),n=t.length;return n%2===1?t[(n-1)/2]:t[n/2-1].add(t[n/2]).div(2)}function Fv(e){const t=[new Ee(1,4)];let n=new Ee(0);const r=[];for(const i of e)if(i.isBarline()&&n.gt(0))r.push(n),n=new Ee(0);else{const a=i.getDuration();a.gt(0)&&(t.push(a),n=n.add(a))}return n.gt(0)&&r.push(n),r.length===0?[ep(t),new Ee(1)]:[ep(t),qv(r)]}function z1(e){return"P"+String(e+1)}function Wv(e){const t=ie("work");return t.add(ie("work-title",[],e)),t}function Gv(e){const t=ie("defaults");if(!e.largePage)return t;const n=ie("page-layout");return n.add(ie("page-height",[],"300")),n.add(ie("page-width",[],"110")),t.add(n),t}function Vv(e){const t=ie("part-list");for(let n=0;n<e;n++){const r=z1(n),i=ie("score-part",[["id",r]]);i.add(ie("part-name",[],""));const a=ie("score-instrument",[["id",r+"-I1"]]);a.add(ie("instrument-name",[],"Piano")),a.add(ie("instrument-sound",[],"keyboard.piano")),i.add(a);const s=ie("midi-instrument",[["id",r+"-I1"]]);s.add(ie("midi-channel",[],"1")),s.add(ie("midi-program",[],"1")),s.add(ie("volume",[],"100")),s.add(ie("pan",[],"0")),i.add(s),t.add(i)}return t}function _r(e,t,n=!1){if(t!==null&&!n)return t;const r=ie("attributes");return e.add(r),r}function mn(e,t){for(const r of e.ofType("barline"))if(r.attr("location")===t)return r;const n=ie("barline",[["location",t]]);return e.add(n),n}function Xo(e){if(e.length<2)throw je("IndexError","list index out of range");return e[1]}function jv(e,t){const n=ie("key"),r=Xo(e.rhythm.split("_")),i=ie("fifths",[],String(jr(r)));t.add(n),n.add(i)}function A1(e){return e.position==="lower"?2:1}function Hv(e,t){const r=[...Xo(e.rhythm.split("_"))];if(r.length<1)throw je("IndexError","string index out of range");const i=r[0];if(r.length<2)throw je("IndexError","string index out of range");const a=r[1],s=ie("clef",[["number",String(A1(e))]]);t.add(s),s.add(ie("sign",[],Iv(i))),s.add(ie("line",[],String(jr(a))))}function Kv(e,t,n){const r=e.rhythm.split("/");if(r.length<2)throw je("IndexError","list index out of range");const i=r[1],a=ie("time");t.add(a);const s=Math.max(n.nominator.mul(jr(i)).trunc(),1);a.add(ie("beats",[],String(s))),a.add(ie("beat-type",[],i)),n.beats=s}function Xv(e,t){t.add(ie("bar-style",[],e.rhythm==="bolddoublebarline"?"heavy-heavy":"light-light"))}function tp(e,t,n){let r;if(e.rhythm.startsWith("voltaStart"))r="start";else if(e.rhythm.startsWith("voltaStop"))r="stop";else if(e.rhythm.startsWith("voltaDiscontinue"))r="discontinue";else throw je("ValueError","Unknown ending "+e.toString());t.add(ie("ending",[["type",r],["number",String(n)]]))}function Ti(e,t){t.ofType("repeat").length>0||t.add(ie("repeat",[["direction",e.rhythm==="repeatStart"?"forward":"backward"]]))}const Yv=new Map([["N",0],["#",1],["##",2],["b",-1],["bb",-2]]),Zv=new Map([[0,"breve"],[1,"whole"],[2,"half"],[4,"quarter"],[8,"eighth"],[16,"16th"],[32,"32nd"],[64,"64th"],[128,"128th"]]);function _a(e){const t=Zv.get(e);if(t===void 0)throw I1(e);return t}function np(e,t,n,r){const i=ie("notations");e.add(i);const a=[],s=[];for(const o of t.split("_"))if(!(o===""||o===at))if(o==="fermata")i.add(ie("fermata"));else if(o==="arpeggiate")i.add(ie("arpeggiate"));else if(o==="accent")a.push(ie("accent"));else if(o==="staccato")a.push(ie("staccato"));else if(o==="staccatissimo")a.push(ie("staccatissimo"));else if(o==="tenuto")a.push(ie("tenuto"));else if(o==="tremolo")s.push(ie("tremolo",[["type",r.toggleTremoloState()]],"3"));else if(o==="trill")s.push(ie("trill-mark"));else if(o==="breathMark")a.push(ie("breath-mark"));else if(o==="turn")s.push(ie("inverted-turn"));else if(o==="caesura")a.push(ie("caesura"));else if(o==="doit")a.push(ie("doit"));else if(o==="slurStart")i.add(ie("slur",[["type","start"]]));else if(o==="slurStop")i.add(ie("slur",[["type","stop"]]));else if(o==="tieStart")i.add(ie("tied",[["type","start"]]));else if(o==="tieStop")i.add(ie("tied",[["type","stop"]]));else throw je("ValueError","Unsupported articulation "+o);if(n!==""&&i.add(ie("tuplet",[["type",n]])),a.length>0){const o=ie("articulations");for(const l of a)o.add(l);i.add(o)}if(s.length>0){const o=ie("ornaments");for(const l of s)o.add(l);i.add(o)}}function rp(e,t){const n=[...e];if(t>=n.length)throw je("IndexError","string index out of range");return n[t]}function Qv(e,t,n,r,i){const a=ie("note");n&&a.add(ie("chord"));const s=e.pitch,o=e.getDuration();if(s===tr)o.fraction.num===0?a.add(ie("rest",[["measure","yes"]])):a.add(ie("rest"));else if(s===at)a.add(ie("rest"));else{const l=ie("pitch");if(l.add(ie("step",[],Ev(rp(s,0)))),l.add(ie("octave",[],String(Sv(jr(rp(s,1)))))),e.lift!==at){if(e.lift!==tr){const u=Yv.get(e.lift);if(u===void 0)throw I1(e.lift);l.add(ie("alter",[],String(u)))}}a.add(l)}if(e.rhythm.includes("G"))a.add(ie("grace")),a.add(ie("type",[],_a(o.kern)));else if(o.fraction.num>0){const l=o.kern===0?1:o.kern;a.add(ie("type",[],_a(l))),a.add(ie("duration",[],String(ro(o.fraction.mul(r.division).trunc()))))}else a.add(ie("type",[],_a(0))),a.add(ie("duration",[],String(ro(r.beats))));a.add(ie("staff",[],String(A1(e)))),a.add(ie("voice",[],String(t+1)));for(let l=0;l<o.dots;l++)a.add(ie("dot"));if(o.actualNotes!==o.normalNotes){const l=ie("time-modification");l.add(ie("actual-notes",[],String(o.actualNotes))),l.add(ie("normal-notes",[],String(o.normalNotes))),a.add(l),np(a,e.articulation,i,r)}else np(a,e.articulation,"",r);return a}function Jv(e,t){if(t.ofType("measure-style").length>0)return;const n=jr(Xo(e.rhythm.split("_")).replace(/m/g,"")),r=ie("measure-style");r.add(ie("multiple-rest",[],String(kv(n)))),t.add(r)}function ex(e){const t=new Map;if(e.length===0)throw je("ValueError","max() arg is an empty sequence");let n=e[0].getDuration().fraction;for(const r of e){const i=r.getDuration().fraction;i.gt(n)&&(n=i)}for(const r of e){const i=r.getDuration();let a;r.rhythm.includes("G")?a=new Ee(0):i.fraction.num===0?a=n:a=i.fraction;const s=a.key();let o=t.get(s);o||t.set(s,o={fraction:a,notes:[]}),o.notes.push(r)}return t}function ip(e){const t=ie("backup");return t.add(ie("duration",[],String(ro(e)))),t}function tx(e,t,n,r=!1){const i=r?e:e.stripSlurTies()[1],a=ex(i.symbols),s=[];let o=new Ee(0);return[...a.values()].sort((u,c)=>u.fraction.cmp(c.fraction)).forEach((u,c)=>{let d=!0;for(const f of u.notes)s.push(Qv(f,c,!d,t,i.tupletMark)),d=!1;c!==a.size-1&&u.fraction.gt(0)&&s.push(ip(u.fraction.mul(t.division).trunc())),o=u.fraction}),n.lt(o)&&s.push(ip(o.sub(n).mul(t.division).trunc())),s}function nx(e){if(!e.metronome)return null;const t=ie("direction"),n=ie("direction-type");t.add(n);const r=ie("metronome");return n.add(r),r.add(ie("beat-unit",[],"quarter")),r.add(ie("per-minute",[],String(e.metronome))),t.add(ie("sound",[["tempo",String(Tv(e.tempo?e.tempo:e.metronome))]])),t}function rx(e,t,n){let r=1;const i=Uv(Pv(t)),[a,s]=Fv(i),o=new Dv(a,s),l=[],u=()=>ie("measure",[["number",String(r)]]);let c=u();const d=_r(c,null);if(d.add(ie("divisions",[],String(xv(Math.floor(a/4))))),n){const p=nx(e);p&&c.add(p)}let f=d;return i.forEach((p,h)=>{const m=p.symbols[0],y=m.rhythm,b=f;if(f=null,Ko(y)){if(p.symbols.length===1&&y.endsWith("m"))f=_r(c,b),Jv(m,f);else{const $=p.intoPositions();$.forEach((_,v)=>{const S=v===$.length-1?p.getDuration():new Ee(0);for(const M of tx(_,o,S,e.keepSlursAndTies===!0))c.add(M)})}return}if(y==="newline")h!==i.length-1&&c.add(ie("print",[["new-system","yes"]]));else if(y.startsWith("clef")){f=_r(c,b,!0);for(const $ of p.symbols)$.rhythm.startsWith("clef")&&Hv($,f)}else if(y.startsWith("keySignature"))f=_r(c,b),jv(m,f);else if(y.startsWith("timeSignature"))f=_r(c,b),Kv(m,f,o);else if(y.includes("barline"))y!=="barline"&&Xv(m,mn(c,"right")),l.push(c),r+=1,c=u();else if(y==="repeatStart")l.push(c),r+=1,c=u(),Ti(m,mn(c,"right"));else if(y==="repeatEnd")Ti(m,mn(c,"right")),l.push(c),r+=1,c=u();else if(y==="repeatEndStart")Ti(new lt("repeatEnd"),mn(c,"right")),l.push(c),r+=1,c=u(),Ti(new lt("repeatStart"),mn(c,"right"));else if(y.startsWith("voltaStart")){const $=o.startVolta(r);tp(m,mn(c,"left"),$)}else if(y.startsWith("voltaStop")||y.startsWith("voltaDiscontinue")){const $=o.stopVolta(r);tp(m,mn(c,"right"),$)}}),c.children.length>0&&l.push(c),l}function ix(e,t,n){const r=ie("part",[["id",z1(n)]]);for(const i of rx(e,t,n===0))r.add(i);return r}function sx(e,t,n){const r=ie("score-partwise");return r.add(Wv(n)),r.add(Gv(e)),r.add(Vv(t.length)),t.forEach((i,a)=>r.add(ix(e,i,a))),r}function ax(e,t,n){return Rv(sx(e,t,n))}function ox(e,t,n,r=`
`){const i=`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
`+ax(e,t,n);return r===`
`?i:i.replace(/\n/g,r)}function ux(e){if(e instanceof lt)return e;if(Array.isArray(e)){const t=av(),[n,r,i,a,s]=e,o=(l,u,c)=>{const d=u===void 0?void 0:l[u];if(d===void 0)throw new RangeError(`token index ${u} out of range for ${c}`);return d};return new lt(o(t.rhythm,n,"rhythm"),o(t.pitch,r,"pitch"),o(t.lift,i,"lift"),o(t.articulation,a,"articulation"),o(t.position,s,"position"))}return lt.fromJSON(e)}function lx(e){const t=e.symbols.map(ux);return e.isGrandstaff?t:t.filter(n=>n.position!=="lower")}function cx(e){const t=[];for(const n of e.voices){const r=[];for(const i of n){const a=lx(i);a.length!==0&&(a.push(new lt("newline")),r.push(...a))}t.push($v(r))}return t}function dx(e,t={}){const n=cx(e),r=t.args??Bv,i=t.keepSlursAndTies===void 0?r:{...r,keepSlursAndTies:t.keepSlursAndTies};return ox(i,n,t.title??"",t.eol??`
`)}const fx=11,$r=1<<fx,zt=Math.fround;function Ei(e){const t=Ct(e);return t<-32768?-32768:t>32767?32767:t}function C1(e,t,n){const r=e.width,i=e.height;if(!(r>0&&i>0&&t>0&&n>0))throw new Error("cvResizeLinear: empty size");if(r===t&&i===n)return{data:e.data.slice(0,r*i),width:r,height:i};const a=t/r,s=n/i,o=1/a,l=1/s,u=Ct(o),c=Ct(l),d=Math.abs(o-u)<Number.EPSILON&&Math.abs(l-c)<Number.EPSILON,f=new Uint8Array(t*n),p=e.data;if(d&&u===2&&c===2){for(let E=0;E<n;E++){const x=E*2*r,z=x+r,A=E*t;for(let N=0;N<t;N++){const R=N*2;f[A+N]=p[x+R]+p[x+R+1]+p[z+R]+p[z+R+1]+2>>2}}return{data:f,width:t,height:n}}let h=t;const m=new Int32Array(t),y=new Int16Array(t*2);for(let E=0;E<t;E++){let x=zt((E+.5)*o-.5),z=Math.floor(x);x=zt(x-z),z<0&&(x=0,z=0),z+1>=r&&(h=Math.min(h,E),z>=r-1&&(x=0,z=r-1)),m[E]=z,y[E*2]=Ei(zt(zt(1-x)*$r)),y[E*2+1]=Ei(zt(x*$r))}const b=new Int32Array(n),$=new Int16Array(n*2);for(let E=0;E<n;E++){let x=zt((E+.5)*l-.5);const z=Math.floor(x);x=zt(x-z),b[E]=z,$[E*2]=Ei(zt(zt(1-x)*$r)),$[E*2+1]=Ei(zt(x*$r))}const _=new Map,v=E=>{let x=_.get(E);if(x)return x;x=new Int32Array(t);const z=E*r;for(let A=0;A<h;A++){const N=z+m[A];x[A]=p[N]*y[A*2]+p[N+1]*y[A*2+1]}for(let A=h;A<t;A++)x[A]=p[z+m[A]]*$r;return _.set(E,x),_.size>4&&_.delete(_.keys().next().value),x},S=t-t%16,M=S+(t-S>=8?8:0);for(let E=0;E<n;E++){const x=b[E],z=v(Math.min(Math.max(x,0),i-1)),A=v(Math.min(Math.max(x+1,0),i-1)),N=$[E*2],R=$[E*2+1],P=E*t;for(let O=0;O<t;O++){const D=(N*(z[O]>>4)>>16)+(R*(A[O]>>4)>>16)+2>>2;f[P+O]=O<M?D<0?0:D>255?255:D:D&255}}return{data:f,width:t,height:n}}const Ii=11920928955078125e-23,De=Math.fround,vr=19,Bt=17,hx=51,px=32,$a=-2,mx=-1,Mi=0,va=1,sp=2;class gx{qNext=[];qPt=[];vx=[];vy=[];vFirst=[];vType=[];freeQEdge=0;freePoint=0;recentEdge=0;tlx=0;tly=0;brx=0;bry=0;nextEdge(t){return this.qNext[(t>>2)*4+(t&3)]}rotateEdge(t,n){return(t&-4)+(t+n&3)}symEdge(t){return t^2}getEdge(t,n){return t=this.qNext[(t>>2)*4+(t+n&3)],(t&-4)+(t+(n>>4)&3)}edgeOrg(t){return this.qPt[(t>>2)*4+(t&3)]}edgeDst(t){return this.qPt[(t>>2)*4+(t+2&3)]}splice(t,n){const r=(t>>2)*4+(t&3),i=(n>>2)*4+(n&3),a=this.rotateEdge(this.qNext[r],1),s=this.rotateEdge(this.qNext[i],1),o=(a>>2)*4+(a&3),l=(s>>2)*4+(s&3),u=this.qNext;let c=u[r];u[r]=u[i],u[i]=c,c=u[o],u[o]=u[l],u[l]=c}setEdgePoints(t,n,r){this.qPt[(t>>2)*4+(t&3)]=n,this.qPt[(t>>2)*4+(t+2&3)]=r,this.vFirst[n]=t,this.vFirst[r]=t^2}pushQEdge(){this.qNext.push(0,0,0,0),this.qPt.push(0,0,0,0)}newEdge(){this.freeQEdge<=0&&(this.pushQEdge(),this.freeQEdge=this.qNext.length/4-1);const t=this.freeQEdge*4;this.freeQEdge=this.qNext[(t>>2)*4+1];const n=(t>>2)*4;return this.qNext[n]=t,this.qNext[n+1]=t+3,this.qNext[n+2]=t+2,this.qNext[n+3]=t+1,this.qPt[n]=this.qPt[n+1]=this.qPt[n+2]=this.qPt[n+3]=0,t}deleteEdge(t){this.splice(t,this.getEdge(t,Bt));const n=this.symEdge(t);this.splice(n,this.getEdge(n,Bt)),t>>=2,this.qNext[t*4]=0,this.qNext[t*4+1]=this.freeQEdge,this.freeQEdge=t}newPoint(t,n,r,i=0){this.freePoint===0&&(this.vx.push(0),this.vy.push(0),this.vFirst.push(0),this.vType.push(-1),this.freePoint=this.vx.length-1);const a=this.freePoint;return this.freePoint=this.vFirst[a],this.vx[a]=De(t),this.vy[a]=De(n),this.vFirst[a]=i,this.vType[a]=r?1:0,a}area(t,n,r,i,a,s){return(r-t)*(s-n)-(i-n)*(a-t)}isRightOf(t,n,r){const i=this.edgeOrg(r),a=this.edgeDst(r),s=this.area(t,n,this.vx[a],this.vy[a],this.vx[i],this.vy[i]);return(s>0?1:0)-(s<0?1:0)}initDelaunay(t){const n=De(6*Math.max(t.width,t.height)),r=De(t.x),i=De(t.y);this.vx=[],this.vy=[],this.vFirst=[],this.vType=[],this.qNext=[],this.qPt=[],this.recentEdge=0,this.tlx=r,this.tly=i,this.brx=De(r+t.width),this.bry=De(i+t.height),this.vx.push(0),this.vy.push(0),this.vFirst.push(0),this.vType.push(-1),this.pushQEdge(),this.freeQEdge=0,this.freePoint=0;const a=this.newPoint(De(r+n),i,!1),s=this.newPoint(r,De(i+n),!1),o=this.newPoint(De(r-n),De(i-n),!1),l=this.newEdge(),u=this.newEdge(),c=this.newEdge();this.setEdgePoints(l,a,s),this.setEdgePoints(u,s,o),this.setEdgePoints(c,o,a),this.splice(l,this.symEdge(c)),this.splice(u,this.symEdge(l)),this.splice(c,this.symEdge(u)),this.recentEdge=l}connectEdges(t,n){const r=this.newEdge();return this.splice(r,this.getEdge(t,vr)),this.splice(this.symEdge(r),n),this.setEdgePoints(r,this.edgeDst(t),this.edgeOrg(n)),r}swapEdges(t){const n=this.symEdge(t),r=this.getEdge(t,Bt),i=this.getEdge(n,Bt);this.splice(t,r),this.splice(n,i),this.setEdgePoints(t,this.edgeDst(r),this.edgeDst(i)),this.splice(t,this.getEdge(r,vr)),this.splice(n,this.getEdge(i,vr))}locate(t,n){let r=0;const i=this.qNext.length/4*4;if(this.qNext.length/4<4)throw new Error("Subdivision is empty");if(t<this.tlx||n<this.tly||t>=this.brx||n>=this.bry)throw new Error("Subdiv2D: point out of range");let a=this.recentEdge;if(!(a>0))throw new Error("Subdiv2D: recentEdge <= 0");let s=$a,o=this.isRightOf(t,n,a);o>0&&(a=this.symEdge(a),o=-o);for(let l=0;l<i;l++){const u=this.nextEdge(a),c=this.getEdge(a,hx),d=this.isRightOf(t,n,u),f=this.isRightOf(t,n,c);if(f>0)if(d>0||d===0&&o===0){s=Mi;break}else o=d,a=u;else if(d>0)if(f===0&&o===0){s=Mi;break}else o=f,a=c;else o===0&&(()=>{const p=this.edgeDst(u);return this.isRightOf(this.vx[p],this.vy[p],a)>=0})()?a=this.symEdge(a):(o=d,a=u)}if(this.recentEdge=a,s===Mi){const l=this.edgeOrg(a),u=this.edgeDst(a),c=this.vx[l],d=this.vy[l],f=this.vx[u],p=this.vy[u];let h=Math.abs(De(t-c));h+=Math.abs(De(n-d));let m=Math.abs(De(t-f));m+=Math.abs(De(n-p));let y=Math.abs(De(c-f));y+=Math.abs(De(d-p)),h<Ii?(s=va,r=l,a=0):m<Ii?(s=va,r=u,a=0):(h<y||m<y)&&Math.abs(this.area(t,n,c,d,f,p))<Ii&&(s=sp,r=0)}return s===$a&&(a=0,r=0),[s,a,r]}isPtInCircle3(t,n,r,i){const a=Ii*.125,{vx:s,vy:o}=this,l=s[t],u=o[t],c=s[n],d=o[n],f=s[r],p=o[r],h=s[i],m=o[i];let y=(c*c+d*d)*this.area(f,p,h,m,l,u);return y-=(f*f+p*p)*this.area(c,d,h,m,l,u),y+=(h*h+m*m)*this.area(c,d,f,p,l,u),y-=(l*l+u*u)*this.area(c,d,f,p,h,m),y>a?1:y<-a?-1:0}insert(t,n){const r=De(t),i=De(n);let[a,s,o]=this.locate(r,i);if(a===$a)throw new Error("Subdiv2D.insert: bad size");if(a===mx)throw new Error("Subdiv2D.insert: out of range");if(a===va)return o;if(a===sp){const d=s;s=this.getEdge(s,Bt),this.recentEdge=s,this.deleteEdge(d)}else if(a!==Mi)throw new Error("Subdiv2D::locate returned invalid location");if(s===0)throw new Error("Subdiv2D.insert: curr_edge == 0");o=this.newPoint(r,i,!1);let l=this.newEdge();const u=this.edgeOrg(s);this.setEdgePoints(l,u,o),this.splice(l,s);do l=this.connectEdges(s,this.symEdge(l)),s=this.getEdge(l,Bt);while(this.edgeDst(s)!==u);s=this.getEdge(l,Bt);const c=this.qNext.length/4*4;for(let d=0;d<c;d++){const f=this.getEdge(s,Bt),p=this.edgeDst(f),h=this.edgeOrg(s),m=this.edgeDst(s);if(this.isRightOf(this.vx[p],this.vy[p],s)>0&&this.isPtInCircle3(h,p,m,o)<0)this.swapEdges(s),s=this.getEdge(s,Bt);else{if(h===u)break;s=this.getEdge(this.nextEdge(s),px)}}return o}getTriangleList(){const t=this.qNext.length/4*4,n=new Uint8Array(t),r=this.tlx,i=this.tly,a=De(r+De(this.brx-this.tlx)),s=De(i+De(this.bry-this.tly)),o=u=>r<=this.vx[u]&&this.vx[u]<a&&i<=this.vy[u]&&this.vy[u]<s,l=[];for(let u=4;u<t;u+=2){if(n[u])continue;const c=this.edgeOrg(u);if(!o(c))continue;const d=this.getEdge(u,vr),f=this.edgeOrg(d);if(!o(f))continue;const p=this.getEdge(d,vr),h=this.edgeOrg(p);o(h)&&(n[u]=1,n[d]=1,n[p]=1,l.push(this.vx[c],this.vy[c],this.vx[f],this.vy[f],this.vx[h],this.vy[h]))}return Float32Array.from(l)}}function yx(e,t){const n=new gx;n.initDelaunay(e);for(let r=0;r+1<t.length;r+=2)n.insert(t[r],t[r+1]);return n.getTriangleList()}const bx=16,yn=1<<bx,Ar=Math.trunc;function wx(e,t,n){const r=e-1,i=t-1;if(e<=0||t<=0)return!1;let[a,s,o,l]=n,u=(a<0?1:0)+(a>r?2:0)+(s<0?4:0)+(s>i?8:0),c=(o<0?1:0)+(o>r?2:0)+(l<0?4:0)+(l>i?8:0);if((u&c)===0&&(u|c)!==0){let d;u&12&&(d=u<8?0:i,a+=Ar((d-s)*(o-a)/(l-s)),s=d,u=(a<0?1:0)+(a>r?2:0)),c&12&&(d=c<8?0:i,o+=Ar((d-l)*(o-a)/(l-s)),l=d,c=(o<0?1:0)+(o>r?2:0)),(u&c)===0&&(u|c)!==0&&(u&&(d=u===1?0:r,s+=Ar((d-a)*(l-s)/(o-a)),a=d,u=0),c&&(d=c===1?0:r,l+=Ar((d-o)*(l-s)/(o-a)),o=d,c=0))}return n[0]=a,n[1]=s,n[2]=o,n[3]=l,(u|c)===0}function _x(e,t,n,r,i,a){const s=e.width,o=e.height,l=[t,n,r,i];if((t>=s||r>=s||n>=o||i>=o||t<0||r<0||n<0||i<0)&&!wx(s,o,l))return;let[u,c,d,f]=l,p=d-u,h=f-c,m=1,y=1;p<0&&(p=-p,h=-h,u=d,c=f),h<0&&(h=-h,y=-1);const b=h>p;if(b){let R=p;p=h,h=R,R=m,m=y,y=R}let $=p-(h+h);const _=p+p,v=-(h+h);let S=m,M=0,E=0,x=y;const z=p+1;if(b){let R=x;x=M,M=R,R=E,E=S,S=R}let A=u,N=c;for(let R=0;R<z;R++){e.data[N*s+A]=a;const P=$<0;$+=v+(P?_:0),A+=S+(P?M:0),N+=E+(P?x:0)}}const ap=e=>Math.floor(e/yn);function $x(e,t,n){const r=t.length>>1;if(r<=0)return;const i=new Array(r),a=new Array(r);for(let A=0;A<r;A++)i[A]=t[2*A],a[A]=t[2*A+1];const s=n&255,o=e.width,l=e.height,u=0,c=yn>>1,d=yn>>1;let f=0,p=r,h=i[r-1],m=a[r-1],y=i[0],b=i[0],$=a[0],_=a[0];for(let A=0;A<r;A++){const N=i[A],R=a[A];R<$&&($=R,f=A),R>_&&(_=R),N>b&&(b=N),N<y&&(y=N),_x(e,h,m,N,R,s),h=N,m=R}if(y+=u,b+=u,$+=u,_+=u,r<3||b<0||_<0||y>=o||$>=l)return;_=Math.min(_,l-1);const v=[f,f],S=[1,r-1],M=[-yn,-yn],E=[0,0];let x=$;const z=[x,x];do{if(x<_||x===$){for(let A=0;A<2;A++)if(x>=z[A]){let N=v[A];const R=S[A];let P=N+R;for(P>=r&&(P-=r);p-- >0;){const O=a[P]+u;if(O>x){const D=i[N]*yn,V=i[P]*yn;z[A]=O,E[A]=Ar(((V-D)*2+(O-x))/(2*(O-x))),M[A]=D,v[A]=P;break}N=P,P+=R,P>=r&&(P-=r)}}}if(p<0)break;if(x>=0){let A=0,N=1;M[0]>M[1]&&(A=1,N=0);let R=ap(M[A]+c),P=ap(M[N]+d);P>=0&&R<o&&(R<0&&(R=0),P>=o&&(P=o-1),P>=R&&e.data.fill(s,x*o+R,x*o+P+1))}M[0]+=E[0],M[1]+=E[1]}while(++x<=_)}const de=Math.fround,io=new Float64Array(1),yt=new Uint32Array(io.buffer);function Qe(e,t,n){const r=e*t,i=r+n,a=i-r,s=r-(i-a)+(n-a);return s===0||!Number.isFinite(i)?de(i):(io[0]=i,(yt[0]&1)===0?(s>0==i>0?(yt[0]=yt[0]+1>>>0,yt[0]===0&&(yt[1]=yt[1]+1>>>0)):(yt[0]===0&&(yt[1]=yt[1]-1>>>0),yt[0]=yt[0]-1>>>0),de(io[0])):de(i))}const vx=2220446049250313e-31;function O1(e,t){const n=new Float64Array(36),r=new Float64Array(6);for(let i=0;i<3;i++){const a=i*12,s=i*12+6,o=de(e[2*i]),l=de(e[2*i+1]);n[a]=n[s+3]=o,n[a+1]=n[s+4]=l,n[a+2]=n[s+5]=1,n[a+3]=n[a+4]=n[a+5]=0,n[s]=n[s+1]=n[s+2]=0,r[i*2]=de(t[2*i]),r[i*2+1]=de(t[2*i+1])}return xx(n,r)||r.fill(0),r}function xx(e,t){const r=vx*100;for(let i=0;i<6;i++){let a=i;for(let o=i+1;o<6;o++)Math.abs(e[o*6+i])>Math.abs(e[a*6+i])&&(a=o);if(Math.abs(e[a*6+i])<r)return!1;if(a!==i){for(let l=i;l<6;l++){const u=e[i*6+l];e[i*6+l]=e[a*6+l],e[a*6+l]=u}const o=t[i];t[i]=t[a],t[a]=o}const s=-1/e[i*6+i];for(let o=i+1;o<6;o++){const l=e[o*6+i]*s;for(let u=i+1;u<6;u++)e[o*6+u]+=l*e[i*6+u];t[o]+=l*t[i]}}for(let i=5;i>=0;i--){let a=t[i];for(let s=i+1;s<6;s++)a-=e[i*6+s]*t[s];t[i]=a/e[i*6+i]}return!0}const Sx={tailCoord:0,vecSetupFma:!1,tailInterpFma:!1,vecFma:!0},op=-2147483648;function zi(e){const t=Math.floor(e);return t>=2147483648||t<op||t!==t?op:t}function kx(e,t,n,r,i,a=Sx){const s=new Uint8Array(n*r),o=e.data,l=e.width,u=e.height,c=l,d=[t[0],t[1],t[2],t[3],t[4],t[5]];let f=d[0]*d[4]-d[1]*d[3];f=f!==0?1/f:0;const p=d[4]*f,h=d[0]*f;d[0]=p,d[1]*=-f,d[3]*=-f,d[4]=h;const m=-d[0]*d[2]-d[1]*d[5],y=-d[3]*d[2]-d[4]*d[5];d[2]=m,d[5]=y;const b=de(d[0]),$=de(d[1]),_=de(d[2]),v=de(d[3]),S=de(d[4]),M=de(d[5]),E=Ct(i),x=E<0?0:E>255?255:E,z=16,A=a.vecFma,N=(R,P)=>R>>>0<l>>>0&&P>>>0<u>>>0?o[P*c+R]:x;for(let R=0;R<r;R++){const P=R*n;let O=0;if(n>=z){const D=a.vecSetupFma?Qe(R,$,_):de(de(R*$)+_),V=a.vecSetupFma?Qe(R,S,M):de(de(R*S)+M);for(;O<=n-z;O+=z)for(let Q=0;Q<z;Q++){const L=O+Q;let G,U;A?(G=Qe(b,L,D),U=Qe(v,L,V)):(G=de(de(b*L)+D),U=de(de(v*L)+V));const q=zi(G),ee=zi(U),W=de(G-de(q)),j=de(U-de(ee)),Y=N(q,ee),te=N(q+1,ee),ne=N(q,ee+1),se=N(q+1,ee+1);let Z,ae;A?(Z=Qe(W,te-Y,Y),ae=Qe(W,se-ne,ne),Z=Qe(j,de(ae-Z),Z)):(Z=de(Y+de(W*(te-Y))),ae=de(ne+de(W*(se-ne))),Z=de(Z+de(j*de(ae-Z)))),s[P+L]=up(Z)}}for(;O<n;O++){let D,V;const Q=a.tailCoord;Q===0?(D=de(de(de(O*b)+de(R*$))+_),V=de(de(de(O*v)+de(R*S))+M)):Q===1?(D=de(Qe(O,b,de(R*$))+_),V=de(Qe(O,v,de(R*S))+M)):(D=de(Qe(R,$,de(O*b))+_),V=de(Qe(R,S,de(O*v))+M));const L=zi(D),G=zi(V),U=de(D-de(L)),q=de(V-de(G));if(L+1>>>0>=l+1>>>0||G+1>>>0>=u+1>>>0){s[P+O]=x;continue}const ee=N(L,G),W=N(L+1,G),j=N(L,G+1),Y=N(L+1,G+1);let te,ne;a.tailInterpFma?(te=Qe(U,W-ee,ee),ne=Qe(U,Y-j,j),te=Qe(q,de(ne-te),te)):(te=de(ee+de(U*(W-ee))),ne=de(j+de(U*(Y-j))),te=de(te+de(q*de(ne-te)))),s[P+O]=up(te)}}return{data:s,width:n,height:r}}function up(e){const t=Ct(e);return t<0?0:t>255?255:t}function so(e,t,n){if(n<8){let i=-0;for(let a=0;a<n;a++)i+=e[t+a];return i}if(n<=128){let i=e[t],a=e[t+1],s=e[t+2],o=e[t+3],l=e[t+4],u=e[t+5],c=e[t+6],d=e[t+7],f=8;const p=n-n%8;for(;f<p;f+=8)i+=e[t+f],a+=e[t+f+1],s+=e[t+f+2],o+=e[t+f+3],l+=e[t+f+4],u+=e[t+f+5],c+=e[t+f+6],d+=e[t+f+7];let h=i+a+(s+o)+(l+u+(c+d));for(;f<n;f++)h+=e[t+f];return h}let r=Math.floor(n/2);return r-=r%8,so(e,t,r)+so(e,t+r,n-r)}function Tx(e){return 0+so(e,0,e.length)}function Yo(e){return Tx(e)/e.length}function Ex(e){const t=[];for(let n=1;n<e.length;n++)t.push(e[n]-e[n-1]);return t}function Ix(e){const t=e.length,n=Array.from(e).sort((i,a)=>i-a),r=t>>1;return t%2===1?n[r]:Yo([n[r-1],n[r]])}const Mx=50;function zx(e){return Yo(Ex(e))}function Ax(e,t){let n=1/0,r=-1/0;for(const i of e)for(const a of i.y)a<n&&(n=a),a>r&&(r=a);return{grid:e,minX:e[0].x,maxX:e[e.length-1].x,minY:n,maxY:r,averageUnitSize:Ix(e.map(i=>zx(i.y))),isGrandstaff:t}}function Cx(e,t){let n=null,r=1/0;for(const i of e.grid){const a=Math.abs(i.x-t);(n===null||a<r)&&(n=i,r=a)}if(n===null)throw new Error("getAt: empty grid");return Math.abs(n.x-t)>Mx?null:n}function Ox(e,t,n){const r=e.grid.map(i=>{const a=[],s=[];for(const o of i.y)a.push((i.x-t[0])*n),s.push((o-t[1])*n);return{x:Yo(a),y:s}});return Ax(r,e.isGrandstaff)}const Fe=Math.fround;function Rx(e,t,n,r){return!(e<10||e>n-10||t<10||t>r-10)}function Nx(e,t,n){const r=[],i=[];let a=null;const s=Math.trunc(n/6);if(s===0)return{span:r,optimal:i};for(let o=2;o<n-2;o+=s){const l=[];for(let u=2;u<t;u+=80){const c=Cx(e,u);if(c!==null){const d=c.y[2];let f;a===null||a===0?(a=d,f=0):f=Math.trunc(d-a);const p=o+f;Rx(u,p,t,n)&&l.push([u,p])}}if(l.length>2){let u=0;for(const d of l)u+=d[1];const c=u/l.length;r.push(l),i.push(l.map(d=>[d[0],Math.trunc(c)]))}}return{span:r,optimal:i}}function ao(e){const t=e.length/2;let n=Math.floor(e[0]),r=n,i=Math.floor(e[1]),a=i;for(let s=1;s<t;s++){const o=Math.floor(e[2*s]),l=Math.floor(e[2*s+1]);o<n&&(n=o),o>r&&(r=o),l<i&&(i=l),l>a&&(a=l)}return{x:n,y:i,width:r-n+1,height:a-i+1}}function Vn(e){const t=Fe(e[2]-e[0]),n=Fe(e[3]-e[1]),r=Fe(e[4]-e[0]),i=Fe(e[5]-e[1]);return Fe(Math.abs(Fe(Fe(t*i)-Fe(n*r)))/2)<Fe(1e-6)}function Vi(e,t){return new Float32Array([e[2*t[0]],e[2*t[0]+1],e[2*t[1]],e[2*t[1]+1],e[2*t[2]],e[2*t[2]+1]])}function xa(e,t,n){const r=n.length/2;let i=-1,a=1/0;for(let s=0;s<r;s++){const o=Fe(n[2*s]-e),l=Fe(n[2*s+1]-t),u=Fe(Math.sqrt(Fe(Fe(o*o)+Fe(l*l))));(i<0||u<a)&&(i=s,a=u)}return i>=0&&a<Fe(.001)?i:null}function Bx(e,t,n,r){const i=m=>{const y=m.map(b=>b.map($=>[$[0],$[1]]));for(const b of y)b.unshift([0,b[0][1]]),b.push([e,b[b.length-1][1]]);return y.unshift([[0,0],[e,0]]),y.push([[0,t],[e,t]]),y.flat()},a=i(n),s=i(r),o=new Float32Array(a.length*2),l=new Float32Array(s.length*2);if(a.forEach((m,y)=>{o[2*y]=m[0],o[2*y+1]=m[1]}),s.forEach((m,y)=>{l[2*y]=m[0],l[2*y+1]=m[1]}),a.length<3)throw new Error("Need at least 3 points for triangulation");const c=ao(o),d={x:c.x-10,y:c.y-10,width:c.width+20,height:c.height+20},f=yx(d,o),p=[];for(let m=0;m+5<f.length;m+=6){const y=xa(f[m],f[m+1],o),b=xa(f[m+2],f[m+3],o),$=xa(f[m+4],f[m+5],o);y!==null&&b!==null&&$!==null&&p.push([y,b,$])}const h=[];for(const m of p){const y=Vi(o,m),b=Vi(l,m);if(Vn(y)||Vn(b)){h.push(null);continue}try{h.push(O1(y,b))}catch{h.push(null)}}return{src:o,dst:l,rect:d,triangleList:f,simplices:p,affine:h}}function lp(e,t,n){const r=s=>s<0?(s+=n,s<0?0:s):s>n?n:s,i=r(e),a=r(t);return[i,Math.max(i,a)]}function Dx(e,t,n=1,r){const{width:i,height:a}=t,s=new Uint8Array(i*a).fill(n),o=l=>{r&&r.push(l)};for(let l=0;l<e.simplices.length;l++){const u=e.simplices[l];if(e.affine[l]===null){o({skip:"noMatrix",srcRect:[],dstRect:[],warpMat:null});continue}const d=Vi(e.src,u),f=Vi(e.dst,u);if(Vn(d)||Vn(f)){o({skip:"degenerate",srcRect:[],dstRect:[],warpMat:null});continue}const p=ao(d),h=ao(f),m=[p.x,p.y,p.width,p.height],y=[h.x,h.y,h.width,h.height];if(p.width<=0||p.height<=0||h.width<=0||h.height<=0){o({skip:"emptyRect",srcRect:m,dstRect:y,warpMat:null});continue}const b=new Float32Array(6),$=new Float32Array(6);for(let Y=0;Y<3;Y++)b[2*Y]=Fe(d[2*Y]-p.x),b[2*Y+1]=Fe(d[2*Y+1]-p.y),$[2*Y]=Fe(f[2*Y]-h.x),$[2*Y+1]=Fe(f[2*Y+1]-h.y);if(Vn(b)||Vn($)){o({skip:"croppedDegenerate",srcRect:m,dstRect:y,warpMat:null});continue}let _;try{_=O1(b,$)}catch{o({skip:"croppedDegenerate",srcRect:m,dstRect:y,warpMat:null});continue}const v=Array.from(_),[S,M]=lp(p.y,p.y+p.height,a),[E,x]=lp(p.x,p.x+p.width,i),z=x-E,A=M-S;if(z<=0||A<=0){o({skip:"emptySrc",srcRect:m,dstRect:y,warpMat:v});continue}const N=new Uint8Array(z*A);for(let Y=0;Y<A;Y++){const te=(S+Y)*i+E;N.set(t.data.subarray(te,te+z),Y*z)}const R=kx({data:N,width:z,height:A},_,h.width,h.height,n),P={data:new Uint8Array(h.width*h.height),width:h.width,height:h.height},O=new Int32Array(6);for(let Y=0;Y<6;Y++)O[Y]=Math.trunc($[Y]);$x(P,O,255);const D=h.y,V=h.y+h.height,Q=h.x,L=h.x+h.width,G=Math.max(0,D),U=Math.min(a,V),q=Math.max(0,Q),ee=Math.min(i,L);if(U<=G||ee<=q){o({skip:"clipped",srcRect:m,dstRect:y,warpMat:v});continue}const W=G-D,j=q-Q;for(let Y=G;Y<U;Y++)for(let te=q;te<ee;te++){const ne=(W+Y-G)*h.width+j+te-q;P.data[ne]>0&&(s[Y*i+te]=R.data[ne])}o({skip:null,srcRect:m,dstRect:y,warpMat:v})}return{data:s,width:i,height:a}}function Px(e,t){let n=[],r=[];try{const i=Nx(t,e.width,e.height);return n=i.span,r=i.optimal,{pa:Bx(e.width,e.height,n,r),span:n,optimal:r,error:null}}catch(i){return{pa:null,span:n,optimal:r,error:i instanceof Error?i.message:String(i)}}}function Ux(e){const{width:t,height:n,data:r}=e,i=t*n,a=new Uint8Array(i),s=new Int32Array(i>0?i:1),o=[],l=(c,d,f)=>{let p=0;s[p++]=c,a[c]=1;let h=t,m=n,y=-1,b=-1;for(;p>0;){const $=s[--p],_=$/t|0,v=$-_*t;v<h&&(h=v),v>y&&(y=v),_<m&&(m=_),_>b&&(b=_);const S=f?_>0?_-1:0:_,M=f?_<n-1?_+1:n-1:_,E=f?v>0?v-1:0:v,x=f?v<t-1?v+1:t-1:v;if(f)for(let z=S;z<=M;z++){const A=z*t;for(let N=E;N<=x;N++){const R=A+N;!a[R]&&r[R]!==0===d&&(a[R]=1,s[p++]=R)}}else{if(v>0){const z=$-1;!a[z]&&r[z]!==0===d&&(a[z]=1,s[p++]=z)}if(v<t-1){const z=$+1;!a[z]&&r[z]!==0===d&&(a[z]=1,s[p++]=z)}if(_>0){const z=$-t;!a[z]&&r[z]!==0===d&&(a[z]=1,s[p++]=z)}if(_<n-1){const z=$+t;!a[z]&&r[z]!==0===d&&(a[z]=1,s[p++]=z)}}}return{minX:h,minY:m,maxX:y,maxY:b}};for(let c=0;c<i;c++)if(r[c]!==0&&!a[c]){const d=l(c,!0,!0);o.push({x:d.minX,y:d.minY,width:d.maxX-d.minX+1,height:d.maxY-d.minY+1})}const u=a;for(let c=0;c<t;c++){r[c]===0&&!u[c]&&l(c,!1,!1);const d=(n-1)*t+c;r[d]===0&&!u[d]&&l(d,!1,!1)}for(let c=0;c<n;c++){const d=c*t;r[d]===0&&!u[d]&&l(d,!1,!1);const f=d+t-1;r[f]===0&&!u[f]&&l(f,!1,!1)}for(let c=0;c<i;c++)if(r[c]===0&&!a[c]){const d=l(c,!1,!1);o.push({x:d.minX-1,y:d.minY-1,width:d.maxX-d.minX+3,height:d.maxY-d.minY+3})}return o.sort((c,d)=>c.y-d.y||c.x-d.x||c.width-d.width||c.height-d.height),o}const xn=256,Sn=1280;function Ai(e,t){return Math.max(0,Math.min(t-1,Ct(e)))}function cp(e,t,n,r,i){const a=Ai(Math.min(t,r),e.width),s=Ai(Math.min(n,i),e.height),o=Ai(Math.max(t,r),e.width),l=Ai(Math.max(n,i),e.height),u=Math.max(0,o-a),c=Math.max(0,l-s),d=new Uint8Array(u*c);if(u>0&&c>0)for(let f=0;f<c;f++){const p=(s+f)*e.width+a;d.set(e.data.subarray(p,p+u),f*u)}return{image:{data:d,width:u,height:c},topLeft:[a,s]}}function Lx(e,t){const n=xn/Sn;if(t===0)throw new Error("ZeroDivisionError: division by zero");return e/t>n?[Math.trunc(t/e*xn),xn]:[Sn,Math.trunc(e/t*Sn)]}function qx(e,t){const n=C1(e,t[0],t[1]),r=new Uint8Array(Sn*xn).fill(255),i=Math.floor((xn-n.height)/2);if(i<0||i+n.height>xn||n.width>Sn)throw new Error("centerImageOnCanvas: resized image does not fit the canvas");for(let a=0;a<n.height;a++)r.set(n.data.subarray(a*n.width,(a+1)*n.width),(i+a)*Sn);return{data:r,width:Sn,height:xn}}function Fx(e,t,n){const{width:r,height:i}=e,a=new Uint8Array(e.data),s=new Uint8Array(r*i);for(let u=0;u<s.length;u++)s[u]=e.data[u]>97?0:255;const o=Ux({data:s,width:r,height:i}),l=2*t;n&&(n.threshold=l);for(const u of o){const{x:c,y:d,width:f,height:p}=u;let h="cleared";if(f<l||p<l)h="small";else if(!(c===0||d===0||c+f===r||d+p===i))h="notEdge";else{let m=0;for(let y=d;y<d+p;y++){const b=y*r;for(let $=c;$<c+f;$++)m+=s[b+$]}m/(f*p)<127&&(h="dark")}if(n?.rects&&n.rects.push([c,d,f,p,h]),h==="cleared")for(let m=d;m<d+p;m++)a.fill(255,m*r+c,m*r+c+f)}return{data:a,width:r,height:i}}function Sa(e){for(const t of e)if(t.staffs.length!==e[0].staffs.length)return!1;return!0}function dp(e,t){let r=1/0;for(const i of e.staffs)r=Math.min(r,Math.min(i.minX,t-i.maxX));return r<50}function Wx(e,t){if(Sa(e))return{multiStaffs:e,branch:"same"};if(e.length>2){if(dp(e[0],t)&&Sa(e.slice(1)))return{multiStaffs:e.slice(1),branch:"dropFirst"};if(dp(e[e.length-1],t)&&Sa(e.slice(0,-1)))return{multiStaffs:e.slice(0,-1),branch:"dropLast"}}const n=[];for(const r of e)for(const i of r.staffs)n.push({staffs:[i]});return n.sort((r,i)=>r.staffs[0].minY-i.staffs[0].minY),{multiStaffs:n,branch:"breakApart"}}class Gx{centers;constructor(t){this.centers=[];for(const n of t)for(const r of n.staffs)this.centers.push([r.minY,r.maxY])}getStartOfClosestStaffAbove(t){let n=null;for(const r of this.centers)r[0]<t&&(n===null||r[1]>n)&&(n=r[1]);return n===null?0:n}getStartOfClosestStaffBelow(t){let n=null;for(const r of this.centers)r[1]>t&&(n===null||r[0]<n)&&(n=r[0]);return n===null?1e12:n}}function Vx(e,t){const n=e.averageUnitSize,r=e.minX-2*n,i=e.maxX+2*n,a=Math.max(e.minY-4*n,t.getStartOfClosestStaffAbove(e.minY)),s=Math.min(e.maxY+4*n,t.getStartOfClosestStaffBelow(e.maxY));return[Math.trunc(r),Math.trunc(a),Math.trunc(i),Math.trunc(s)]}function jx(e,t,n,r){const i=Vx(e,n),a=Lx(Math.trunc(i[3]-i[1]),Math.trunc(i[2]-i[0])),s=a[1]/(i[3]-i[1]),o=C1(t,Math.trunc(t.width*s),Math.trunc(t.height*s)),l=i.map(M=>Ct(M*s)),u=[l[0]-10,l[1]-50,l[2]+10,l[3]+50],c=cp(o,u[0],u[1],u[2],u[3]),d=c.topLeft,f=[l[0]-d[0],l[1]-d[1],l[2]-d[0],l[3]-d[1]],p=[d[0]/s,d[1]/s],h=Ox(e,p,s),m=Px(c.image,h),y=[],b=m.pa?Dx(m.pa,c.image,1,y):c.image,$=cp(b,f[0],f[1],f[2],f[3]),_={rects:[]},v=Fx($.image,h.averageUnitSize,_);return{image:qx(v,a),staff:h,dewarped:m.pa!==null,staffImageWidth:$.image.width,staffImageHeight:$.image.height}}const fp=()=>typeof performance<"u"?performance.now():Date.now();async function Hx(e,t,n){const{image:r}=e,i=e.selectedStaff??-1,a=Wx(e.multiStaffs,r.height).multiStaffs;if(a.length===0)return{page:{voices:[]},staffs:[]};const s=a[0].staffs.length,o=new Gx(a);let l=0;for(let p=0;p<s;p++)for(let h=0;h<a.length;h++)i>=0&&h!==i||l++;const u={voices:[]},c=[];let d=0,f=0;for(let p=0;p<s;p++){const h=[];for(let m=0;m<a.length;m++){if(i>=0&&m!==i){d++;continue}n?.onProgress?.({phase:"prepare",index:f,total:l});const y=fp(),b=jx(a[m].staffs[p],r,o),$=fp()-y;n?.onProgress?.({phase:"predict",index:f,total:l});const _=await t(b.image,{index:d,voice:p,system:m});h.push({isGrandstaff:b.staff.isGrandstaff,symbols:_.tokens}),c.push({index:d,voice:p,system:m,staffImageWidth:b.staffImageWidth,staffImageHeight:b.staffImageHeight,inputWidth:b.image.width,inputHeight:b.image.height,dewarped:b.dewarped,steps:_.steps,symbols:_.tokens.length,eos:_.eos,prepareMs:$,encoderMs:_.encoderMs,decoderMs:_.decoderMs}),d++,f++}u.voices.push(h)}return{page:u,staffs:c}}const ze={maxSeqLen:608,bos:1,eos:2,nonote:0,cacheTensors:32,heads:8,headDim:64},oo=["out_rhythms","out_pitchs","out_lifts","out_articulations","out_positions"],Kx=Array.from({length:ze.cacheTensors},(e,t)=>`cache_in${t}`),R1=Array.from({length:ze.cacheTensors},(e,t)=>`cache_out${t}`),Xx=[...oo,...R1];function Yx(e,t){const n=e.length-t;let r=0,i=e[n];if(Number.isNaN(i))return 0;for(let a=1;a<t;a++){const s=e[n+a];if(Number.isNaN(s))return a;s>i&&(i=s,r=a)}return r}function wt(e,t,n){return new e.Tensor("int64",BigInt64Array.from(t.map(r=>BigInt(r))),n)}function Zx(e){return e.inputNames?.includes("max_steps")??!1}function Qx(e,t,n,r={}){return Zx(t)?t3(e,t,n,r):n3(e,t,n,r)}const Jx=64,e3=Array.from({length:ze.cacheTensors},(e,t)=>`in_cache${t}`),hp=Array.from({length:ze.cacheTensors},(e,t)=>`final_cache${t}`);async function t3(e,t,n,r={}){const i=r.maxSeqLen??ze.maxSeqLen,a=Math.max(1,Math.floor(r.chunk??Jx)),[s,,o]=n.dims,l=new e.Tensor("float32",n.data.slice(0,s*o),[s,1,o]);let u=[];for(let h=0;h<ze.cacheTensors;h++)u.push(new e.Tensor("float32",new Float32Array(0),[1,ze.heads,0,ze.headDim]));let c=[ze.bos,ze.nonote,ze.nonote,ze.nonote,ze.nonote];const d=[];let f=!1,p=0;try{for(;p<i&&!f;){const h=Math.min(a,i-p),m=p+h>=i,y=[wt(e,[c[0]],[1,1]),wt(e,[c[1]],[1,1]),wt(e,[c[2]],[1,1]),wt(e,[c[3]],[1,1]),wt(e,[p],[1]),wt(e,[h],[])],b={in_rhythms:y[0],in_pitchs:y[1],in_lifts:y[2],in_articulations:y[3],in_context:p===0?n:l,start_step:y[4],max_steps:y[5]};for(let M=0;M<ze.cacheTensors;M++)b[e3[M]]=u[M];const $=m?["tokens"]:["tokens",...hp],_=await t.run(b,$),v=_.tokens.data,S=_.tokens.dims[0];for(let M=0;M<S;M++){const E=M*5,x=[Number(v[E]),Number(v[E+1]),Number(v[E+2]),Number(v[E+3]),Number(v[E+4])];if(p++,x[0]===ze.eos){f=!0;break}d.push(x),c=x}for(const M of y)M.dispose?.();_.tokens.dispose?.();for(const M of u)M.dispose?.();if(u=m?[]:hp.map(M=>_[M]).filter(M=>M!==void 0),!f&&S<h)throw new Error(`decoder loop stopped after ${S} of ${h} steps without EOS`);if(!f&&!m&&u.length!==ze.cacheTensors)throw new Error("decoder loop returned no KV cache");r.onStep?.(p,i)}}finally{for(const h of u)h.dispose?.();l.dispose?.()}return{tokens:d,eos:f,steps:p}}async function n3(e,t,n,r={}){const i=r.maxSeqLen??ze.maxSeqLen,a=r.fetchSubset??!0?Xx:void 0,[s,,o]=n.dims,l=new e.Tensor("float32",n.data.slice(0,s*o),[s,1,o]);let u=[];for(let h=0;h<ze.cacheTensors;h++)u.push(new e.Tensor("float32",new Float32Array(0),[1,ze.heads,0,ze.headDim]));let c=[ze.bos,ze.nonote,ze.nonote,ze.nonote,ze.nonote];const d=[];let f=!1,p=0;try{for(let h=0;h<i;h++){const m=[wt(e,[c[0]],[1,1]),wt(e,[c[1]],[1,1]),wt(e,[c[2]],[1,1]),wt(e,[c[3]],[1,1]),wt(e,[h],[1])],y={rhythms:m[0],pitchs:m[1],lifts:m[2],articulations:m[3],context:h===0?n:l,cache_len:m[4]};for(let _=0;_<ze.cacheTensors;_++)y[Kx[_]]=u[_];const b=a?await t.run(y,a):await t.run(y);p++;const $=oo.map(_=>{const v=b[_],S=v.dims;return Yx(v.data,S[S.length-1])});for(const _ of m)_.dispose?.();for(const _ of u)_.dispose?.();u=R1.map(_=>b[_]);for(const _ of oo)b[_].dispose?.();if(b.attention?.dispose?.(),r.onStep?.(h+1,i),$[0]===ze.eos){f=!0;break}d.push($),c=$}}finally{for(const h of u)h.dispose?.();l.dispose?.()}return{tokens:d,eos:f,steps:p}}function r3(e){const t=e.width*e.height,n=new Float32Array(t),r=e.data;for(let i=0;i<t;i++)n[i]=(r[i]/255-.7931)/.1738;return n}function i3(e,t){return new e.Tensor("float32",r3(t),[1,1,t.height,t.width])}async function s3(e,t,n){const r=i3(e,n);try{return(await t.run({input:r},["output"])).output}finally{r.dispose?.()}}function a3(e,t,n={}){const r=n.maxSeqLen??ze.maxSeqLen,i=n.fetchSubset??!0;return{async predict(a,s){const o=performance.now(),l=await s3(e,t.encoder,a),u=performance.now();try{const c=await Qx(e,t.decoder,l,{maxSeqLen:r,fetchSubset:i,chunk:n.loopChunk,onStep:s?(d,f)=>s({step:d,maxSteps:f}):void 0});return{tokens:c.tokens,eos:c.eos,steps:c.steps,encoderMs:u-o,decoderMs:performance.now()-u}}finally{l.dispose?.()}}}}class uo extends Error{code;constructor(t,n,r){super(n),this.name="HomrScanError",this.code=t,r&&"cause"in r&&(this.cause=r.cause)}}function o3(e){if(e instanceof eo){if(e.message==="No noteheads found")return new uo("no-noteheads",e.message,{cause:e});if(e.message==="No staffs found")return new uo("no-staffs",e.message,{cause:e})}return e}const Xe={segnetStart:.02,segnetEnd:.3,detectStart:.32,staffsStart:.36,staffsEnd:.99,staffPrepare:.05,staffEncode:.15},Dt=()=>typeof performance<"u"?performance.now():Date.now();function Un(e){if(e?.aborted){const t=e.reason;throw t instanceof Error?t:new DOMException("The scan was aborted","AbortError")}}function u3(e){return e==="segnet"?"segnet":e==="decode"||e==="autocrop"||e==="resize"||e==="clahe"?"preprocess":"postprocess"}async function l3(e,t){const{ort:n,sessions:r,signal:i}=t,a={preprocess:0,segnet:0,postprocess:0,detect:0,"staff-prepare":0,"staff-encode":0,"staff-decode":0,musicxml:0,total:0},s=Dt();let o=0;const l=(u,c)=>{c>o&&(o=Math.min(1,c)),t.onProgress?.({...u,fraction:o})};try{Un(i);let u="preprocess",c=Dt();l({phase:u},0);let d=await Y$(e,{ort:n,session:r.segnet,batchSize:t.segnetBatchSize,onProgress:(R,P)=>{const O=R==="done"?"postprocess":u3(R);if(O!==u){const V=Dt();a[u]+=V-c,c=V,u=O}let D;O==="preprocess"?D=Xe.segnetStart*Math.min(1,P/.05):O==="segnet"?D=Xe.segnetStart+(Xe.segnetEnd-Xe.segnetStart)*Math.min(1,Math.max(0,(P-.05)/.9)):D=Xe.segnetEnd+(Xe.detectStart-Xe.segnetEnd)*Math.min(1,Math.max(0,(P-.95)/.05)),l({phase:O},D)}});a[u]+=Dt()-c;const f=d.width,p=d.height,h=k1(p,f,Pt,to).length;Un(i),l({phase:"detect"},Xe.detectStart);let m=Dt();const y=$$(d);d=null,a.detect=Dt()-m;const b=hw(y.multiStaffs),$=y.image;Un(i);const _=a3(n,{encoder:r.encoder,decoder:r.decoder});let v=1,S=0;const M=Xe.staffsEnd-Xe.staffsStart,E=R=>Xe.staffsStart+M*(S+R)/v,z=await Hx({multiStaffs:b,image:$},async R=>{Un(i),l({phase:"staff-encode",staff:S,staffs:v},E(Xe.staffPrepare));const P=await _.predict(R,({step:O,maxSteps:D})=>{const V=Xe.staffEncode+(1-Xe.staffEncode)*(O/(D||ze.maxSeqLen));l({phase:"staff-decode",staff:S,staffs:v,step:O},E(Math.min(1,V)))});return Un(i),l({phase:"staff-decode",staff:S,staffs:v,step:P.steps},E(1)),P},{onProgress:({phase:R,index:P,total:O})=>{v=Math.max(1,O),S=P,R==="prepare"&&l({phase:"staff-prepare",staff:P,staffs:O},E(0))}});let A=0;for(const R of z.staffs)a["staff-prepare"]+=R.prepareMs,a["staff-encode"]+=R.encoderMs,a["staff-decode"]+=R.decoderMs,A+=R.steps;Un(i),l({phase:"musicxml"},Xe.staffsEnd),m=Dt();const N=dx(z.page,{title:t.title??"",eol:t.eol??`
`,keepSlursAndTies:t.keepSlursAndTies===!0});return a.musicxml=Dt()-m,a.total=Dt()-s,l({phase:"done"},1),{musicxml:N,diagnostics:{ms:a,pageWidth:f,pageHeight:p,segnetWindows:h,systems:b.length,staffCount:z.staffs.length,decoderSteps:A,staffs:z.staffs}}}catch(u){throw o3(u)}}async function c3(e){const t=performance.now(),n=await createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),r=n.width,i=n.height,a=new OffscreenCanvas(r,i).getContext("2d",{willReadFrequently:!0});if(!a)throw n.close(),new Error("OffscreenCanvas 2d context unavailable");a.drawImage(n,0,0);const s=a.getImageData(0,0,r,i);return n.close(),{image:{data:s.data,width:r,height:i,channels:4},width:r,height:i,ms:performance.now()-t}}const d3={"segnet.onnx":{size:57311361,sha256:"6ed36640db4ef5d223098b6d5efe4eda97c66b24a2c72faab8a018c749003a8d",stem:"segnet_308-3296ccd40960f90ca6ab9c035cca945675d30a0f",venvDir:"segmentation"},"encoder.onnx":{size:52861122,sha256:"de27b33554d89cc9aed2128188fc24c9ba69c1209cea7686cb9c344a72076c37",stem:"encoder_pytorch_model_331-e10346542968cc71fbcce0c0696f3ac963f11ae1",venvDir:"transformer"},"decoder.onnx":{size:47384924,sha256:"fb678135e00c5777071f04906e178019a80fb42bb3d4210b859604e3368f1739",stem:"decoder_pytorch_model_331-e10346542968cc71fbcce0c0696f3ac963f11ae1",venvDir:"transformer"},"decoder_loop.onnx":{size:47351573,sha256:"d69e1536c26baa6713429d0d4585bffcda35779fe243f8c56af9082fe7a37777"}},Yi=d3,N1="beatscribe-homr-models-",f3=["segnet.onnx","encoder.onnx","decoder.onnx","decoder_loop.onnx"];function Zo(e=Yi){const t=f3.map(n=>(e[n]?.sha256??"").slice(0,8).padEnd(8,"0")).join("-");return N1+t}Zo();const pp=["segnet","encoder","decoder"];class rr extends Error{code;pinMismatch;constructor(t,n,r=!1){super(n),this.name="HomrModelError",this.code=t,this.pinMismatch=r}}async function h3(e=Yi){const t=[];try{const n=Zo(e);for(const r of await caches.keys())if(!(!r.startsWith(N1)||r===n))try{await caches.delete(r)&&t.push(r)}catch{}console.info(t.length?`[homr-worker] deleted outdated model caches: ${t.join(", ")} (current ${n})`:`[homr-worker] no outdated model caches (current ${n})`)}catch{}return t}async function p3(e){const t=globalThis.crypto?.subtle;if(!t)return null;const n=new Uint8Array(await t.digest("SHA-256",e));let r="";for(const i of n)r+=i.toString(16).padStart(2,"0");return r}function mp(e,t){return new rr("load-failed",`homr model "${e}" does not match its pin (${t}) — re-run "npm run models:homr"`,!0)}function ka(e,t){return new rr("models-missing",`homr model "${e}" not found at ${t} — run "npm run models:homr"`)}function B1(e){return e.length>0&&e[0]===60}async function m3(e){try{return await caches.open(e)}catch{return null}}async function g3(e,t,n){if(!e)return null;try{const r=await e.match(t);if(!r)return null;const i=new Uint8Array(await r.arrayBuffer());return i.length===0||B1(i)||n&&i.length!==n.size?(console.warn(`[homr-worker] cached ${t} is invalid (${i.length} bytes); discarding`),await e.delete(t),null):i}catch{return null}}const Ta="decoder_loop.onnx";async function y3(e,t,n=Yi){try{return{bytes:await lo("decoder",e,t,Ta,n),kind:"loop"}}catch(r){if(!(r instanceof rr)||!(r.code==="models-missing"||r.pinMismatch))throw r;return console.warn(r.pinMismatch?`[homr-worker] ${Ta} failed verification (${r.message}); using decoder.onnx (slower decoder loop)`:`[homr-worker] ${Ta} not served; using decoder.onnx (slower decoder loop)`),{bytes:await lo("decoder",e,t,void 0,n),kind:"step"}}}async function lo(e,t,n,r=`${e}.onnx`,i=Yi){const a=`${t}${r}`,s=i[r],o=Zo(i),l=r.replace(/\.onnx$/,""),u=await m3(o),c=await g3(u,a,s);if(c)return console.info(`[homr-worker] model ${l}: cache hit (${o})`),n({type:"download",model:e,loaded:c.length,total:c.length,fromCache:!0}),c;let d;try{d=await fetch(a)}catch(S){throw new rr("load-failed",`homr model "${r}" download failed: ${S?.message??S}`)}if(!d.ok||(d.headers.get("content-type")??"").toLowerCase().includes("text/html"))throw ka(r,a);const f=d.headers.get("content-encoding")?null:d.headers.get("content-length"),p=f?Number(f):0,h=Number.isFinite(p)?p:0,m=[];let y=0,b=0;if(d.body){const S=d.body.getReader();for(;;){const{done:M,value:E}=await S.read();if(M)break;m.push(E),y+=E.length;const x=performance.now();x-b>=100&&(b=x,n({type:"download",model:e,loaded:y,total:h,fromCache:!1}))}}else{const S=new Uint8Array(await d.arrayBuffer());m.push(S),y=S.length}const $=new Uint8Array(y);let _=0;for(const S of m)$.set(S,_),_+=S.length;if(m.length=0,y===0||B1($))throw ka(r,a);if(h>0&&y!==h)throw new rr("load-failed",`homr model "${r}" truncated: got ${y} of ${h} bytes`);if(s&&y!==s.size)throw mp(r,`size ${y} != pinned ${s.size}`);let v="size ok";if(s){const S=await p3($);if(S!==null){if(S!==s.sha256)throw mp(r,`sha256 ${S.slice(0,12)}… != pinned ${s.sha256.slice(0,12)}…`);v="size + sha256 ok"}}if(n({type:"download",model:e,loaded:y,total:h||y,fromCache:!1}),console.info(`[homr-worker] model ${l}: downloaded + verified (${v}), caching in ${o}`),u)try{await u.put(a,new Response($.slice(),{headers:{"content-type":"application/octet-stream"}}))}catch(S){console.warn(`[homr-worker] could not cache ${r}`,S)}return $}const b3=1e3;async function w3(){try{const e=navigator.gpu;return!!e&&await e.requestAdapter()!==null}catch{return!1}}async function _3(e,t,n){const r=n&&e!=="decoder";let i=null;if(r)try{return{session:await Pr.create(t,{executionProviders:["webgpu"],graphOptimizationLevel:"all"}),provider:"webgpu"}}catch(a){i=a,console.warn(`[homr-worker] WebGPU session for ${e} failed, falling back to WASM`,a)}try{return{session:await Pr.create(t,{executionProviders:["wasm"],graphOptimizationLevel:"all"}),provider:"wasm"}}catch(a){throw $3(a,i)}}function $3(e,t){if(!t)return e;const n=i=>i instanceof Error?i.message:String(i),r=n(e);return r.includes("previous call to 'initWasm()' failed")?new Error(`${r} (first failure, on WebGPU: ${n(t)})`):e}function v3(e){if(e.segnet==="webgpu"&&e.encoder==="webgpu")return"homr (browser, WebGPU+WASM)";if(e.segnet==="wasm"&&e.encoder==="wasm"&&e.decoder==="wasm")return"homr (browser, WASM)";const t=n=>n==="webgpu"?"WebGPU":"WASM";return`homr (browser, segnet ${t(e.segnet)}, encoder ${t(e.encoder)}, decoder ${t(e.decoder)})`}const nt=e=>self.postMessage(e);setInterval(()=>nt({type:"alive"}),b3);let co=null,gp=!1,Ea=1,kn=null;async function x3(e){if(!gp){gp=!0;try{Me.wasm.wasmPaths=e.wasmPaths,Ea=self.crossOriginIsolated?e.numThreads:1,Me.wasm.numThreads=Ea,await h3();const t=performance.now(),n={};let r="step";for(const c of pp)if(c==="decoder"){const d=await y3(e.modelBaseUrl,nt);n[c]=d.bytes,r=d.kind}else n[c]=await lo(c,e.modelBaseUrl,nt);const i=performance.now()-t,a=!e.forceWasm&&await w3(),s=performance.now(),o={},l={};for(const c of pp){nt({type:"session",model:c});const d=await _3(c,n[c],a);l[c]=d.session,o[c]=d.provider,delete n[c]}const u=performance.now()-s;co=l,nt({type:"ready",backend:v3(o),providers:o,ms:{fetch:i,sessions:u},numThreads:Ea,decoderModel:r})}catch(t){t instanceof rr?nt({type:"init-error",code:t.code,message:t.message}):nt({type:"init-error",code:"load-failed",message:t?.message??String(t)})}}}async function S3(e){const{id:t}=e;if(kn||!co){nt({type:"scan-error",id:t,code:"failed",message:kn?"busy":"engine not ready"});return}const n=new AbortController;kn={id:t,ac:n};try{const r=await c3(e.blob);if(n.signal.aborted)throw new DOMException("The scan was aborted","AbortError");let i=null,a=0;const s=await l3(r.image,{ort:dw,sessions:co,title:e.title,eol:`
`,keepSlursAndTies:e.keepSlursAndTies===!0,signal:n.signal,onProgress:o=>{const l=performance.now();o.phase===i&&l-a<125||(i=o.phase,a=l,nt({type:"progress",id:t,...o}))}});nt({type:"result",id:t,musicxml:s.musicxml,diagnostics:s.diagnostics,decodeMs:r.ms,width:r.width,height:r.height})}catch(r){r instanceof uo?nt({type:"scan-error",id:t,code:r.code,message:r.message}):n.signal.aborted||r?.name==="AbortError"?nt({type:"scan-error",id:t,code:"aborted",message:"The scan was aborted"}):nt({type:"scan-error",id:t,code:"failed",message:r?.message??String(r)})}finally{kn=null}}self.addEventListener("message",e=>{const t=e.data;t.type==="init"?x3(t):t.type==="scan"?S3(t):t.type==="cancel"&&kn&&kn.id===t.id&&kn.ac.abort()});
