import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const nodes=new Map();const node=()=>({innerHTML:'',textContent:'',dataset:{},addEventListener(){},classList:{add(){},remove(){},toggle(){}},style:{}});
const context=vm.createContext({console,Date,Math,Set,Number,String,Object,Array,JSON,setTimeout,clearTimeout,fetch:()=>Promise.reject(new Error('offline test')),localStorage:{getItem:()=>null,setItem(){}},document:{querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},querySelectorAll(){return[]},addEventListener(){}},window:{}});
vm.runInContext(['data','knowledge','engine','app'].map(x=>fs.readFileSync(`public/${x}.js`,'utf8')).join('\n'),context);
context.assert=assert;context.assetExists=name=>fs.existsSync(`public/assets/${name}.svg`);
vm.runInContext(`
assert.equal(RECIPES.length,152);assert.equal(new Set(RECIPES.map(r=>r.id)).size,152);
assert.equal(RECIPES.filter(r=>r.meal==='午餐'&&r.dishId.startsWith('classic')).length,32);
assert.equal(RECIPES.filter(r=>r.meal==='午餐'&&r.dishId.startsWith('world')).length,24);
for(const region of EW.regions)assert.equal(RECIPES.filter(r=>r.region===region&&r.meal==='午餐').length,4);
for(const region of EW.globalRegions)assert.equal(RECIPES.filter(r=>r.region===region&&r.meal==='午餐').length,2);
for(const r of RECIPES){const n=nutrients(r);assert.ok(n.kcal>0&&n.p>0&&n.fiber>0,r.id);assert.ok(Math.abs(n.kcal-(n.p*4+n.c*4+n.f*9))<.001);assert.ok(assetExists(r.image),r.image);for(const id of Object.keys(r.ingredients)){assert.ok(FOODS[id],id);assert.ok(r.ingredients[id]>0);}for(const id of r.sources)assert.ok(SOURCES[id],id);assert.ok(insightsFor(r).length>0);}
let cases=0;for(const cuisine of ['混合','中式','全球风味'])for(const time of [15,20,30,45,60])for(const spice of [0,1,2])for(const allergies of [[],['乳制品'],['鸡蛋'],['大豆'],['小麦'],['鱼类','甲壳类'],['坚果'],['芝麻'],['芥末'],['荞麦']]){
 const p=EW.profile({...defaults,cuisine,time,spice,allergies,exclude:'牛肉'}),result=generate(p,2);const possible=EW.meals.every((_,m)=>EW.candidates(p,m).length>0);assert.equal(!!result.plan,possible);if(result.plan){assert.equal(result.plan.length,7);result.plan.forEach(day=>{assert.equal(day.length,3);day.forEach((id,m)=>{const r=RECIPES.find(r=>r.id===id);assert.ok(allowed(r,p));assert.equal(r.meal,EW.meals[m]);});});}cases++;}
assert.ok(generate({...defaults,exclude:Object.values(FOODS).map(a=>a[0]).join(',')}).error);
for(const invalid of [{age:17},{time:100},{spice:3},{height:500},{likes:'chicken'},{exclude:'x'.repeat(151)}])assert.throws(()=>EW.profile(invalid));
assert.equal(EW.profile({...defaults,cuisine:'西式'}).cuisine,'全球风味');
const a=generate(defaults,0).plan,b=generate(defaults,1).plan;assert.notEqual(JSON.stringify(a),JSON.stringify(b));EW.validatePlan(a,defaults);
assert.throws(()=>EW.validatePlan([["evil"]],defaults));const bad=a.map(d=>[...d]);bad[0][1]=a[0][0];assert.throws(()=>EW.validatePlan(bad,defaults));
for(let m=0;m<3;m++)assert.equal(new Set(a.map(d=>RECIPES.find(r=>r.id===d[m]).dishId)).size,7);
state.profile={...defaults,height:170,weight:65,age:30,sex:'女',activity:'1.375'};assert.equal(target().kcal,1930);state.profile.special=true;assert.equal(target().estimated,false);
state.profile={...defaults};state.plan=a;const sum=groceries().reduce((s,[id,g])=>s+g,0);let expected=0;for(let m=0;m<3;m++){const r=getMeal(0,m);expected+=Object.values(r.ingredients).reduce((s,g)=>s+g,0)*factorFor(r,m)}assert.ok(Math.abs(sum-expected)<.001);
view='explore';for(const region of EW.allRegions){exploreRegion=region;render();assert.ok(document.querySelector('#main').innerHTML.includes(region));}view='learn';render();view='favorites';render();view='plan';render();
console.log('PASS: 152 meal combinations; 8 Chinese cuisines; 12 global regions; '+cases+' hard-filter profiles; nutrients; source/asset coverage; energy; rotation; shopping; all views.');
`,context);
