const {readFileSync}=require('node:fs'), {join}=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const load=n=>readFileSync(join(__dirname,n+'.js'),'utf8');
vm.runInNewContext(load('model')+'\n'+load('lessons')+`\nassert.equal(Object.keys(nodes).length,30);assert.equal(tasks.length,37);assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
for(const n of Object.values(nodes)){assert(groups[n.group]&&manual[n.ref]&&n.desc&&n.fault&&n.spec);assert(n.rect[0]+n.rect[2]<=640&&n.rect[1]+n.rect[3]<=610)}
for(const [a,b] of edges)assert(nodes[a]&&nodes[b]);
for(const t of tasks){assert(modes[t.mode]&&t.prompt&&t.why&&t.target.length);if(t.kind==='zones'){t.target.forEach(k=>assert(nodes[k]));if(t.mode==='route')t.target.slice(1).forEach((b,i)=>assert(edges.some(e=>e.includes(t.target[i])&&e.includes(b))))}if(t.kind==='choice')assert(t.options.includes(t.target[0]));if(t.kind==='doc')assert(manual[t.target[0]]&&t.options.includes(t.target[1]));if(t.kind==='diag')assert(t.target.every((v,i)=>t.steps[i].includes(v)))}
for(const [m,s,n] of [['empty',true,4],['sata',false,4],['nvme',true,2]]){assert.equal(resource(m).s3,s);assert.equal(resource(m).lanes,n)}
console.log('OK: 30 зон, 37 заданий, ссылки, маршруты и 3 режима M2_2.');`,{assert,console});
new vm.Script(load('app'));