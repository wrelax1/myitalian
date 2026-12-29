import test from 'node:test';import assert from 'node:assert/strict';import worker from '../server/worker.mjs';
const env={ALLOWED_ORIGIN:'https://example.github.io',APP_TOKEN:'test-token',OPENAI_API_KEY:'fake'};
const req=(origin,token,body)=>new Request('https://api.example.com',{method:'POST',headers:{Origin:origin,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
test('rejette mauvaise origine et mauvais code avant appel externe',async()=>{assert.equal((await worker.fetch(req('https://evil.example','test-token',{action:'status'}),env)).status,403);assert.equal((await worker.fetch(req('https://example.github.io','bad',{action:'status'}),env)).status,401)});
test('test local de configuration sans appel OpenAI',async()=>{let r=await worker.fetch(req('https://example.github.io','test-token',{action:'status'}),env);assert.equal(r.status,200);assert.equal((await r.json()).ok,true)});
test('rejette la requête invalide avant API',async()=>{let r=await worker.fetch(req('https://example.github.io','test-token',{action:'generate',words:[]}),env);assert.equal(r.status,400)});
test('analyse la réponse structurée et contrôle les mots cibles',async()=>{
 const original=globalThis.fetch;
 try{
  globalThis.fetch=async(url,opts)=>{
   assert.equal(url,'https://api.openai.com/v1/responses');const b=JSON.parse(opts.body);
   assert.equal(b.store,false);assert.equal(b.text.format.type,'json_schema');
   const out=b.text.format.name==='myitalian_phrase'?{fr:'Je bois un café.',it:'Bevo un caffè.',targets:['bere','il caffè'],theme:'Alimentation',difficulty:'simple'}:{verdict:'correct',corrected:'Bevo un caffè.',explanation:'Correct.',errors:[]};
   return Response.json({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(out)}]}]})
  };
  let r=await worker.fetch(req('https://example.github.io','test-token',{action:'generate',words:[{it:'bere',fr:'boire'},{it:'il caffè',fr:'café'},{it:'il tè',fr:'thé'},{it:'la mela',fr:'pomme'}],grammar:[],theme:'all',difficulty:'simple',recent:[]}),env);
  assert.equal(r.status,200);assert.equal((await r.json()).it,'Bevo un caffè.');
  r=await worker.fetch(req('https://example.github.io','test-token',{action:'correct',fr:'Je bois un café.',reference:'Bevo un caffè.',answer:'Io bevo un caffè.',targets:['bere','il caffè']}),env);
  assert.equal(r.status,200);assert.equal((await r.json()).verdict,'correct');
 }finally{globalThis.fetch=original}
});
