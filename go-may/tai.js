// Tải mô hình: song song, nhớ sẵn trong máy (Cache), phần xa làng tải sau bằng hình giữ chỗ; nhớ luôn tranh nền đất đã vẽ
import * as THREE from 'three/webgpu';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {themKhop} from './khop_phu.js';
const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
const han=(p,ms,v)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(v),ms))]);
/* kho trong máy: chỉ dùng khi tệp có gắn số bản; máy không cho thì tải như thường */
let kho_;const kho=V=>kho_??=(async()=>{try{if(!V||!self.caches)return null;const ten='gomay-tep'+V,c=await han(caches.open(ten),900,null);if(c)setTimeout(async()=>{for(const k of await caches.keys())if(k.startsWith('gomay-tep')&&k!==ten)caches.delete(k)},15000);return c}catch{return null}})();
async function lay(ten,V){const c=await kho(V),u=new URL(ten+V,import.meta.url).href;if(c)try{const r=await han(c.match(u),1500,null);if(r)return await r.arrayBuffer()}catch{}
 for(let i=0;;i++)try{const r=await fetch(u);if(!r.ok)throw Error('Không tải được '+ten);const b=await r.arrayBuffer();if(c)c.put(u,new Response(b.slice(0))).catch(()=>{});return b}catch(e){if(i>2)throw e;await new Promise(r=>setTimeout(r,500*(i+1)))}}
/* nhân vật chính giữ nguyên xương, các con khác thêm khớp phụ */
const RIENG=/^(nguoi|kiem_dt|vk_dt)$/;export const taiGlb=async(k,V)=>{const G=await L.parseAsync(await lay(k+'.glb',V),'');return RIENG.test(k)?G:themKhop(G)};
/* ---- phần tải sau: tên hình tĩnh và tên quái trong từng tệp ---- */
export const SAU={tl:['bay_gai','bep_trai','bia_da','cay_kho1','cay_kho2','cong_da','khuc_go','ruong','ruong_nap'],tl2:['cot_da','cot_vo','den_da','den_nho','dong_rom','ngoc_suong','pha_le'],thu:[],lv:['da_nem'],nui:['co_gio','cot_gio','cua_nui','do_hang','hang_da','hang_trong'],quai_vk:['cau_te_te','mui_ten'],quai_ba:[],dam:['cau_van','co_lac','coc_den','den_kinh','luoi','re_duoc','sung','sung_hoa','thuyen'],nam_con:['lua_xanh','co_bay']};
export function dungCho(geo){const M=new Map();for(const k in SAU)for(const n of SAU[k]){const g=new THREE.BufferGeometry();for(const a of['position','normal','color'])g.setAttribute(a,new THREE.Float32BufferAttribute([0,-50,0,0,-50,.001,.001,-50,0],3));g.setIndex([0,1,2]);g.userData.cho=n;geo[n]=g;M.set(g,n)}return M}
/* thay hình giữ chỗ bằng hình thật trên mọi vật đã dựng */
export function thayCho(sc,M,geo){sc.traverse(o=>{const n=o.isMesh&&M.get(o.geometry);if(n){o.geometry=geo[n];if(o.isInstancedMesh){o.boundingSphere=null;o.computeBoundingSphere()}}});for(const g of M.keys())g.dispose();M.clear()}
/* ---- tranh nền đất: lần đầu tính, lần sau đọc lại ---- */
export async function nhoNen(V,dt){const c=await kho(V),u=new URL('nen-'+(dt?'dt':'mt')+V,import.meta.url).href,moi={};let cu=null;
 if(c)try{const r=await han(c.match(u),1500,null);if(r){const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));cu={};let o=4+n;for(const k in h){cu[k]={so:h[k].so,d:{}};for(const[t,l]of h[k].d){cu[k].d[t]=new Uint8Array(b.slice(o,o+l));o+=l}}}}catch{cu=null}
 const api={lay(k,A){const q=cu?.[k];if(!q||A.some((a,i)=>q.d[i]?.length!==a.length))return false;A.forEach((a,i)=>a.set(q.d[i]));return true},giu(k,A){moi[k]={so:{},d:A.map((a,i)=>[i,a])}},
  qua(k,f){const q=cu?.[k];if(q)return{...q.so,...q.d};const r=f(),so={},d=[];for(const t in r)r[t] instanceof Uint8Array?d.push([t,r[t]]):so[t]=r[t];moi[k]={so,d};return r},
  /* ghi xuống máy khi đã vào chơi, lúc rảnh */
  ghi(){if(!c||cu||!Object.keys(moi).length)return;const h={},P=[];for(const k in moi){h[k]={so:moi[k].so,d:moi[k].d.map(([t,a])=>[t,a.length])};for(const[,a]of moi[k].d)P.push(a)}const j=new TextEncoder().encode(JSON.stringify(h)),n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,j.length,true);return c.put(u,new Response(new Blob([n,j,...P]))).catch(()=>{})}};return api}
