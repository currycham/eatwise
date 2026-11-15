// Independent user-scenario regression checks. These exercise production functions,
// not a second implementation; browser behavior is not inferred from these checks.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const nodes=new Map();function node(){return{innerHTML:'',textContent:'',dataset:{},open:false,value:'',addEventListener(){},classList:{add(){},remove(){},toggle(){}},style:{},scrollIntoView(){},focus(){},showModal(){this.open=true},close(){this.open=false}}}
const context=vm.createContext({console,assert,Date,Math,Set,Number,String,Object,Array,JSON,setTimeout,clearTimeout,AbortController,DOMException,Response,TextDecoder,Uint8Array,fetch:async()=>Response.json({error:'模拟模型服务暂不可用'},{status:503}),localStorage:{getItem:()=>null,setItem(){}},document:{querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},querySelectorAll(){return[]},addEventListener(){}},window:{scrollTo(){}}});
vm.runInContext(['data','knowledge','engine','app'].map(x=>fs.readFileSync(`public/${x}.js`,'utf8')).join('\n'),context);
vm.runInContext(`
const parseCases=[
 ['两位大人，孩子四岁和八岁，做三道菜，三十分钟，不吃花生',2,[4,8],3],
 ['2大人，孩子4和8岁，3菜',2,[4,8],3],
 ['一家四口，两个孩子4岁和8岁，三菜',2,[4,8],3],
 ['我们两个人，没有孩子，每餐2菜',2,[],2],
 ['两个大人，一个4岁一个8岁的小朋友，每餐3菜',2,[4,8],3]
];for(const [text,adults,children,courses]of parseCases){const parsed=EW.parseText(text),p=EW.profile({...EW.defaults,...parsed.patch});assert.equal(p.adults,adults,text);assert.equal(JSON.stringify(p.children),JSON.stringify(children),text);assert.equal(p.courses,courses,text);}
for(const [text,ingredient]of [['两位成人，不吃虾和花生，30分钟','shrimp'],['我对牛奶过敏，两位大人','milk'],['两个大人，鸡蛋和花生过敏','egg'],['两位成人，不吃三文鱼','fish'],['两位成人，不吃八角','starAnise']]){const parsed=EW.parseText(text),p=EW.profile({...EW.defaults,...parsed.patch});assert.ok(!RECIPES.some(r=>r.ingredients[ingredient]&&EW.allowed(r,p)),text);}
for(const courses of [1,2,3,4]){const p=EW.profile({...EW.defaults,adults:2,children:[4,8],courses}),result=EW.generate(p,1,'2026-11-15');assert.ok(result.plan);EW.validatePlan(result.plan,p);for(const day of result.plan)for(let m=0;m<3;m++){const r=RECIPES.find(r=>r.id===day[m]),f=EW.familyMeal(r,m,p);assert.ok(EW.allowed(f,p));assert.ok(!f.ingredients.nuts&&!f.ingredients.peanut);assert.ok(Number.isFinite(f.servingFactor));if(m>0)assert.equal(f.dishes.filter(x=>!x.includes('不计入菜数')).length,courses);}}
for(const exclude of ['油菜','番茄,鸡蛋,鹰嘴豆,胡萝卜,蘑菇']){const p=EW.profile({...EW.defaults,cuisine:'混合',adults:2,children:[4,8],courses:3,exclude}),result=EW.generate(p);if(result.plan){EW.validatePlan(result.plan,p);for(const day of result.plan)for(let m=0;m<3;m++){const r=RECIPES.find(r=>r.id===day[m]),f=EW.familyMeal(r,m,p);assert.ok(EW.allowed(f,p),'补菜必须遵守排除食材');}}else assert.ok(result.error);}
for(const courses of [3,4]){const p=EW.profile({...EW.defaults,adults:1,children:[],courses}),g=EW.generate(p,1,'2026-11-15');assert.ok(g.plan,'独居用户也能安排多道菜');for(const day of g.plan)for(const m of [1,2]){const r=EW.familyMeal(RECIPES.find(r=>r.id===day[m]),m,p);assert.equal(r.dishes.filter(x=>!x.includes('不计入菜数')).length,courses,'个人多菜数量');assert.ok(EW.allowed(r,p));}}
assert.throws(()=>EW.profile({...EW.defaults,children:[1]}));
const family=EW.profile({...EW.defaults,adults:2,children:[4,8],courses:3,height:170,weight:65,age:30,sex:'女'}),balanced=EW.familyMeal(RECIPES.find(r=>r.id==='cl7'),1,family),lean=EW.familyMeal(RECIPES.find(r=>r.id==='cl7'),1,{...family,goal:'温和减脂'});assert.ok(Math.abs((balanced.servingFactor-balanced.personalFactor)-(lean.servingFactor-lean.personalFactor))<1e-8,'儿童与其他成人份量不跟随本人减脂');
state.profile=family;state.plan=generate(family).plan;view='plan';render();const html=document.querySelector('#main').innerHTML;assert.ok(html.includes('全家'));assert.ok(html.includes('4、8'));const total=groceries().reduce((s,[id,g])=>s+g,0);let expected=0;for(let m=0;m<3;m++){const r=getMeal(0,m);expected+=Object.values(r.ingredients).reduce((s,g)=>s+g,0)*factorFor(r,m);}assert.ok(Math.abs(total-expected)<1e-7);
busy=true;render();assert.ok(document.querySelector('#main').innerHTML.includes('以下是上一次的餐单'));assert.ok(document.querySelector('#main').innerHTML.includes('aria-busy="true"'));busy=false;
const single=EW.profile({...EW.defaults,height:170,weight:65,age:30,sex:'女'});assert.equal(single.adults,1);assert.equal(EW.target(single).kcal,1930);assert.equal(EW.isFamily(single),false);
console.log('PASS: family sentence parsing; allergy/avoidance conjunctions; 1–4 dishes; safe added sides; personal-vs-child scaling; shopping totals; old-plan pending label; existing individual profile.');
`,context);
await vm.runInContext(`(async()=>{const old=JSON.stringify({profile:state.profile,plan:state.plan});await requestPlan({...state.profile,courses:2});assert.equal(JSON.stringify({profile:state.profile,plan:state.plan}),old);assert.equal(busy,false);assert.ok(progress.join('').includes('模拟模型服务暂不可用'));})()`,context);
context.fetch=async(url,options)=>{if(!options)return Response.json({configured:false});return new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>reject(new DOMException('Aborted','AbortError')),{once:true}));};
await vm.runInContext(`(async()=>{const old=JSON.stringify({profile:state.profile,plan:state.plan});const pending=requestPlan({...state.profile,courses:2});abortController.abort();await pending;assert.equal(JSON.stringify({profile:state.profile,plan:state.plan}),old);assert.equal(busy,false);assert.ok(progress.join('').includes('已取消'));})()`,context);
console.log('PASS: actual client request flow preserves profile/plan on failure and cancellation.');
