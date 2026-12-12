const DG_URL='https://xnrzsboglxkdtnkcppss.supabase.co', DG_PUBLIC_KEY='sb_publishable_85dE4wR_J1krv9QOMmlRDg_XI2z_mUH';
async function loadDgCatalog(){
 try{
 const response=await fetch(DG_URL+'/rest/v1/rpc/dg_public_catalog',{method:'POST',headers:{apikey:DG_PUBLIC_KEY,'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(8000)});
 if(!response.ok)throw Error();
 const catalog=await response.json();
 if(!Array.isArray(catalog?.produtos))throw Error();
 return catalog;
 }catch{ return window.CATALOGO }
}
function dgImage(path,prefix=''){
 if(typeof path==='string' && /^storage\/[a-f0-9-]+\.(webp|png)$/.test(path))return DG_URL+'/storage/v1/object/public/produtos/'+path.slice(8);
 return prefix+(/^(assets\/[a-zA-Z0-9_./-]+)$/.test(path)&&!path.includes('..')?path:'assets/favicon.svg');
}