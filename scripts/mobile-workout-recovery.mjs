import { createServer } from 'node:http';
import { webkit, devices } from 'playwright';
import { readFile, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
const ids=['00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002'];
const exp=Math.floor(Date.now()/1000)+3600;
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const token=id=>b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:id,exp})+'.fixture';
const user=id=>({id,aud:'authenticated',role:'authenticated',email:'test@example.invalid',app_metadata:{},user_metadata:{},created_at:new Date().toISOString()});
const profile=id=>({id,name:id===ids[0]?'Test Athlete A':'Test Athlete B',age:30,heightCm:180,weightKg:80,trainingAge:'intermediate',availableDays:4,trainingDays:[0,1,2,3,4,5,6],goals:['build_muscle'],injuries:[],baselineLifts:[],equipmentAccess:['bodyweight','dumbbell','barbell']});
const db=new PGlite();
await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE SCHEMA auth;
CREATE TABLE auth.users(id uuid PRIMARY KEY,email text,raw_user_meta_data jsonb);
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('app.test_user',true),'')::uuid $$;
GRANT USAGE ON SCHEMA auth TO authenticated;`);
for(const file of (await readdir('supabase/migrations')).filter(x=>x.endsWith('.sql')).sort()) await db.exec(await readFile('supabase/migrations/'+file,'utf8'));
for(const id of ids) {
 await db.query('insert into auth.users(id) values($1)',[id]);
 await db.query('insert into athletes(user_id,data) values($1,$2)',[id,JSON.stringify(profile(id))]);
}
let lostResponse=true;
let queue=Promise.resolve();
const server=createServer(async(req,res)=>{
 res.setHeader('Access-Control-Allow-Origin','*');
 res.setHeader('Access-Control-Allow-Headers','*');
 res.setHeader('Access-Control-Allow-Methods','GET,POST,PATCH,OPTIONS');
 const json=(value,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(value));};
 if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}
 const id=ids.find(i=>'Bearer '+token(i)===req.headers.authorization);
 if(!id){json({message:'Invalid fixture session'},401);return;}
 const path=new URL(req.url,'http://localhost').pathname;
 if(path==='/auth/v1/user'){json(user(id));return;}
 let data='';
 for await(const chunk of req) data+=chunk;
 const body=data?JSON.parse(data):null;
 queue=queue.then(async()=>{
   try {
    if(path==='/rest/v1/rpc/save_completed_session'){
     const saved=await db.transaction(async tx=>{
      await tx.exec('set local role authenticated');
      await tx.query("select set_config('app.test_user',$1,true)",[id]);
      return (await tx.query('select save_completed_session($1,$2,$3) as saved',[JSON.stringify(body.p_result),JSON.stringify(body.p_progress),JSON.stringify(body.p_expected_progress)])).rows[0].saved;
     });
     if(lostResponse){lostResponse=false;res.destroy();return;}
     json(saved);return;
    }
    const table=path.split('/').at(-1);
    if(!['athletes','athlete_progress','check_ins'].includes(table)){json({message:path},404);return;}
    if(req.method==='GET'){
     const rows=(await db.query('select data from '+table+' where user_id=$1',[id])).rows;
     json(req.headers.accept?.includes('object')?rows[0]??null:rows);return;
    }
    if(table==='athlete_progress')await db.query('insert into athlete_progress(user_id,data) values($1,$2) on conflict(user_id) do update set data=excluded.data',[id,JSON.stringify(body.data)]);
    res.writeHead(204);res.end();
   }catch(e){console.error(path,e.message);json({message:e.message,code:e.code},500);}
 });
});
await new Promise(r=>server.listen(4338,'127.0.0.1',r));
const browser=await webkit.launch();
const newContext=async()=>{
 const context=await browser.newContext(devices['iPhone 13']);
 await context.route(/^https?:\/\/(?!127\.0\.0\.1:433[78]\/)/,route=>route.abort());
 return context;
};
let context=await newContext();
let page=await context.newPage();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ev=expression=>page.evaluate(expression);
const url='http://127.0.0.1:4337/';
const setUser=async id=>{
 const session={access_token:token(id),refresh_token:'fixture',token_type:'bearer',expires_in:3600,expires_at:exp,user:user(id)};
 await context.addCookies([{url,name:'sb-127-auth-token',value:'base64-'+b64(session)}]);
};
try {
 const until=async(expression,label)=>{for(let i=0;i<180;i++){try{const result=await ev(expression);if(result)return result;}catch{}await wait(250);}throw Error(label+' '+(await ev('document.body?.innerText'))?.slice(0,2500));};
 const click=label=>page.getByRole('button',{name:label,exact:true}).click({timeout:30000});
 const has=s=>until(`document.body?.textContent.toLowerCase().includes(${JSON.stringify(s.toLowerCase())})`,s);
 const logCount=()=>ev(`Object.values(JSON.parse(sessionStorage.getItem('athlete-set-logs')??'{}')).flat().length`);
 const counts=async()=> (await db.query('select user_id,count(*)::int as total from session_results group by user_id')).rows;
 await setUser(ids[0]); await page.goto(url,{waitUntil:'domcontentloaded'}); await has('Test Athlete A');
 await click('Continue');await click('Start session');
 await click('Begin');
 const workingButton=()=>page.getByRole('button',{name:/^Log (set [0-9]+|block)$/});
 const finishButton=page.getByRole('button',{name:'Finish session',exact:true});
 const stepPosition=()=>ev(`[document.querySelector('main h1')?.textContent,document.querySelector('main h1')?.nextElementSibling?.textContent].join('|')`);
 const logNext=async()=>{
  const previous=await stepPosition();
  await workingButton().click({timeout:30000});
  await until(`[document.querySelector('main h1')?.textContent,document.querySelector('main h1')?.nextElementSibling?.textContent].join('|') !== ${JSON.stringify(previous)} && !!document.querySelector('main h1')`,'next exercise or set');
 };
 await logNext();await logNext();assert.equal(await logCount(),2);
 const before=await stepPosition();await page.reload({waitUntil:'domcontentloaded'});await workingButton().waitFor();
 assert.equal(await logCount(),2);assert.equal(await stepPosition(),before);console.log('PASS refresh resumes the same next unlogged set');
 for(let i=0;i<90&&!await finishButton.isVisible();i++)await logNext();
 const offline=async value=>context.setOffline(value);
 await offline(true);await click('Finish session');await has('Please retry');assert.deepEqual(await counts(),[]);
 const savedLogs=await logCount();const firstId=await ev(`sessionStorage.getItem('athlete-result-id')`);assert.ok(firstId);assert.ok(savedLogs>2);
 await offline(false);await click('Finish session');await has('Please retry');assert.equal(await logCount(),savedLogs);assert.deepEqual(await counts(),[{user_id:ids[0],total:1}]);
 assert.equal(await ev(`sessionStorage.getItem('athlete-result-id')`),firstId);console.log('PASS offline save and lost response preserve logs and the result ID');
 await click('Finish session');await has('Session Complete');assert.deepEqual(await counts(),[{user_id:ids[0],total:1}]);assert.equal(await logCount(),0);console.log('PASS same-tab retry after committed but lost response creates exactly one result');
 // Keep account switching independent of the offline browser context.
 await context.close();
 context=await newContext();
 page=await context.newPage();
 await setUser(ids[0]);
 await page.goto(url,{waitUntil:'commit'});
 await has('Test Athlete A');
 await click('Continue');await click('Start session');await click('Begin');await logNext();
 assert.equal(await logCount(),1);
 await setUser(ids[1]);
 await page.goto(url,{waitUntil:'commit'});
 await has('Test Athlete B');
 assert.equal(await logCount(),0);
 assert.equal(await ev(`sessionStorage.getItem('athlete-session')`),null);
 await until(`localStorage.getItem('athlete-progress:${ids[1]}')`,'account B progress loaded');
 assert.equal(await ev(`JSON.parse(localStorage.getItem('athlete-progress:${ids[1]}')).sessionHistory.length`),0);assert.equal(await ev(`JSON.parse(localStorage.getItem('athlete-progress:${ids[0]}')).sessionHistory.length`),1);
 console.log('PASS second account sees neither the first account draft nor its session history');
 const archive=await db.dumpDataDir('gzip');const restored=new PGlite({loadDataDir:archive});
 try {assert.deepEqual((await restored.query('select user_id,count(*)::int as total from session_results group by user_id')).rows,await counts());assert.deepEqual((await restored.query('select user_id,data from athlete_progress order by user_id')).rows,(await db.query('select user_id,data from athlete_progress order by user_id')).rows);}finally{await restored.close();}
 console.log('PASS full database backup restores session and progress into a clean instance');
} finally {await browser.close();server.closeAllConnections();server.close();await db.close();}
