const API_URL='https://script.google.com/macros/s/AKfycbyNt7kLnCJSP395c_cxWWrn-jINltSROnwz85dlII-u0dkD7slIeztVSPeMut6QmVRu/exec';
const REGION='030000000'; // Region III (Central Luzon)
async function api(action,body={}){
  const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({action,...body})});
  const j=await r.json(); if(!j.ok)throw Error(j.error); return j.data;
}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
