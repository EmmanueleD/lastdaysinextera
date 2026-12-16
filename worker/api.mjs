import page from "../dist/index.html";
async function designFor(id) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id));
  const hash = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
  return designs.get(hash);
}

const designs = new Map(Object.entries({
  "3144c0e3d6a4cad3e411b41b2449449cd8c69efbc20af3268529f8802a0c34aa": "kiss",
  "7496d0fc0c167202e3796a893087ccd1c963b8c238e3d3c71d0623f5f6f6f602": "masks",
  "68e635f9d152757f4ff530ed487eceb656f3f007c2055f0dcacc31fb1a66902f": "award",
  "380cc87d4c570ef39cc91c73a1394f3e3f331dfb9d6468b2461dff9649402837": "fabric",
  "24ae4528079dfc83359d5e0fc1af9e3d87cd24c53ebf9d607496d952246bbeb5": "stone",
  "60981dfeab25add5ec0bff4b0382241e683f70312a7bfab55237ece571ce1747": "chess",
  "d3b83c4dc83d309b574ea8a586afe767ea0918b9d08bbc32368045900e5f0b60": "luck",
  "b6e46ed3b31c8b0a69152a7413ac7df682756c7608778aa2cc7f003dbd09316c": "mate",
  "b7e768e4c5d3d997d4fc41e73027138eb5e4eb3e71af22988ef9fdd1c7c2c164": "argentina",
  "3cdfa2d04aadeaba11bbe1de245cafa16987e72ab1c5284b39ddc0c014806487": "terminal",
  "2dd74b1c047b77196a6d418a8706c5c39fe8144ff3a8162f8f332b3ab58df749": "diploma",
  "371a3f4f42bc2dae80fc3663ba345abbbd054798f5237a78e8b669ee90c112af": "ticket",
  "a1c36ce426a49c31349386600579b71f70f14012b52072977c5760354f073f56": "passport",
  "36cf0f24f3219a0bc669e9ec032cefda52dbe6c0563261ded7db09d5137b7baa": "horn",
  "bffbd279fb1537d5708f5459b1463180d0948f11d2a38b08305f395915e87bbd": "leather",
  "e25e28569f47059ff5cdd348aaed9e129b100a564f3f78ec488eb8bfb40a9b12": "advent",
  "909086541a8a6795172f571232de6d3dd00cab091b7570ac66c57008294a55a7": "binary"
}));
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(url.pathname==='/') return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8'}});
 if(url.pathname!='/api/saluti')return new Response(null,{status:404});
 const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 if(req.method==='GET'){
 const rows=await env.DB.prepare('SELECT id,name,message FROM greetings ORDER BY rowid DESC').all();
 return reply(await Promise.all(rows.results.map(async ({id,name,message})=>({name,message,design:await designFor(id)}))));
 }
 if(req.method!=='POST')return reply({},405);
 if(req.headers.get('origin')!==url.origin || !req.headers.get('content-type')?.startsWith('application/json'))return reply({},403);
 let data;try{data=await req.json()}catch{return reply({},400)}
 const {name,message,id}=data||{};
 if(typeof name!=='string'||name.length>60||typeof message!=='string'||!message.trim()||message.length>600||typeof id!=='string'||!/^[-a-f0-9]{36}$/.test(id))return reply({},400);
 await env.DB.prepare('INSERT INTO greetings(id,name,message) VALUES(?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,name.trim(),message.trim()).run();
 return reply({},201);
}};
