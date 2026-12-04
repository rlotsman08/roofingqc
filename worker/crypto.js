const enc=new TextEncoder();
export const ITERATIONS=100000;
export const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
export const random=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n)));
export const hash=async v=>hex(await crypto.subtle.digest('SHA-256',enc.encode(v)));
export async function digest(password,salt,iterations=ITERATIONS,pepper=null){if(pepper!==null){if(typeof pepper!=='string'||pepper.length<32)throw Error('Password pepper is not configured');const pk=await crypto.subtle.importKey('raw',enc.encode(pepper),{name:'HMAC',hash:'SHA-256'},false,['sign']);password=hex(await crypto.subtle.sign('HMAC',pk,enc.encode(password)))}const k=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations},k,256));}
export function equal(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
