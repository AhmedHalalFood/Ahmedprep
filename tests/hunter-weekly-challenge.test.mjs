import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import ts from "typescript"
import vm from "node:vm"

function load(path, imports = {}) {
  const source = readFileSync(new URL("../"+path,import.meta.url),"utf8")
  const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
  const exports = {}
  vm.runInNewContext(js,{exports,require:id=>{if(!(id in imports)) throw Error("Unexpected import "+id);return imports[id]}})
  return exports
}
const core=load("lib/hunter-weekly-challenge.ts")
// The VM context is server-side; supply the marker only here so the real package still guards client bundles.
const registry=load("lib/hunter-weekly-challenge-editions.ts",{"server-only":{},"./hunter-weekly-challenge":core})
const at=s=>new Date(s)
const release=at("2026-12-14T05:00:00Z")
const edition=registry.getPublishedHunterEditions(release)[0]
test("Eastern midnight boundary",()=>{
  assert.equal(registry.getPublishedHunterEditions(at("2026-12-14T04:59:59.999Z")).length,0)
  assert.equal(registry.getPublishedHunterEditions(release).length,1)
})
test("edition structure and balanced answer letters",()=>{
  assert.equal(core.isReadyHunterEdition(edition),true)
  assert.equal(edition.questions.map(q=>q.correctIndex).join(","),"1,4,2,0,3,2,4,1,0,3")
  for(let i=0;i<5;i++) assert.equal(edition.questions.filter(q=>q.correctIndex===i).length,2)
})
test("unapproved, duplicate, malformed and non-Monday editions are excluded",()=>{
  for(const e of [{...edition,approval:null},{...edition,date:"2026-12-13"},{...edition,date:"2026-02-30"},{...edition,questions:edition.questions.slice(1)}])
    assert.equal(core.publishedHunterEditions([e],release).length,0)
  assert.equal(core.publishedHunterEditions([edition,edition],release).length,0)
})
test("future edition excluded, previous edition archived, summer midnight DST",()=>{
  const next={...edition,date:"2026-12-21"}
  assert.equal(core.publishedHunterEditions([edition,next],release).length,1)
  assert.equal(core.publishedHunterEditions([edition,next],at("2026-12-21T05:00:00Z")).map(e=>e.date).join(","),"2026-12-21,2026-12-14")
  const summer={...edition,date:"2027-07-05"}
  assert.equal(core.publishedHunterEditions([summer],at("2027-07-05T03:59:59Z")).length,0)
  assert.equal(core.publishedHunterEditions([summer],at("2027-07-05T04:00:00Z")).length,1)
})
test("scoring: incomplete, invalid, perfect, mixed and zero",()=>{
  assert.equal(core.scoreHunterAttempt(edition,{}).score,null)
  const a=Object.fromEntries(edition.questions.map(q=>[q.id,q.correctIndex]))
  assert.equal(core.scoreHunterAttempt(edition,a).score.correct,10)
  assert.equal(core.scoreHunterAttempt(edition,a).score.percentage,100)
  a[edition.questions[0].id]=5
  assert.equal(core.scoreHunterAttempt(edition,a).score,null)
  a[edition.questions[0].id]=0
  const mixed=core.scoreHunterAttempt(edition,a).score
  assert.equal(mixed.correct,9)
  assert.equal(mixed.sections[0].correct,4)
  assert.equal(mixed.sections[1].correct,5)
  const wrong=Object.fromEntries(edition.questions.map(q=>[q.id,(q.correctIndex+1)%5]))
  assert.equal(core.scoreHunterAttempt(edition,wrong).score.correct,0)
})
test("mathematics independently verified against approved choices",()=>{
  const math=edition.questions.slice(5)
  let tiles=[]
  for(let d=5;d<=280;d+=5) for(let l=4;l<=280;l+=4)
    if((3*d/5)*5===(3*l/4)*3 && 2*d/5-l/4===6) tiles.push(d+l)
  assert.equal(tiles.join(","),"210")
  let n=1;while(!(n%6===4&&n%8===6&&n%9===7&&n%11===0))n++
  assert.equal(n,286)
  // Intersection of y=x/2 and y=12-3x/2.
  const x=6,y=3
  assert.equal(y,x/2);assert.equal(y,12-3*x/2)
  const area=Math.abs((8-x)*(6-y)-(12-x)*(0-y))/2
  assert.equal(area,12)
  let count=0
  for(let k=3001;k<6000;k++){const ds=String(k).split("").map(Number);if(k%4===0&&ds.every(d=>d<=5)&&new Set(ds).size===4&&ds.filter(d=>d%2).length===2)count++}
  assert.equal(count,30)
  const distance=1350
  assert.equal(distance*2/3/60+distance/3/90-distance/75,2)
  assert.equal(math.map(q=>q.choices[q.correctIndex]).join("|"),"210|286|12 cm²|30|1,350 meters")
})
test("routes gate editions on the server; client imports only scoring core",()=>{
  const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8")
  const route=read("app/weekly-practice/hunter/[date]/page.tsx")
  assert.match(route,/force-dynamic/)
  assert.match(route,/getPublishedHunterEditions\(\)/)
  assert.match(route,/if\(!edition\) notFound\(\)/)
  assert.doesNotMatch(read("components/weekly-practice/hunter-quiz.tsx"),/hunter-weekly-challenge-editions/)
  assert.match(read("app/sitemap.ts"),/getPublishedHunterEditions\(\).map/)
})

test("edition 002 release and archive boundary, answer balance and scoring",()=>{
  const before=registry.getPublishedHunterEditions(at("2026-12-21T04:59:59.999Z"))
  assert.equal(before.map(e=>e.date).join(","),"2026-12-14")
  const after=registry.getPublishedHunterEditions(at("2026-12-21T05:00:00Z"))
  assert.equal(after.map(e=>e.date).join(","),"2026-12-21,2026-12-14")
  const e=after[0]
  assert.equal(core.isReadyHunterEdition(e),true)
  assert.equal(e.questions.map(q=>q.correctIndex).join(","),"3,0,4,1,2,0,2,3,4,1")
  for(let i=0;i<5;i++) assert.equal(e.questions.filter(q=>q.correctIndex===i).length,2)
  assert.equal(core.scoreHunterAttempt(e,Object.fromEntries(e.questions.map(q=>[q.id,q.correctIndex]))).score.correct,10)
  assert.equal(core.scoreHunterAttempt(e,{}).score,null)
  assert.equal(new Set(after.flatMap(e=>e.questions.map(q=>q.id))).size,20)
  assert.equal(core.publishedHunterEditions([{...e,approval:null}],at("2026-12-21T05:00:00Z")).length,0)
})
test("edition 002 mathematical answers independently verified",()=>{
  const e=registry.getPublishedHunterEditions(at("2026-12-21T05:00:00Z"))[0]
  const math=e.questions.slice(5)
  const totals=[]
  for(let r=0;r<=150;r++) for(let b=18;b<=150;b++)
    if(5*(r+12)===3*(r+12+b)&&4*(r+12)===3*(r+12+b-18))totals.push(r+b)
  assert.equal(totals.join(","),"78")
  let pairs=0
  for(let a=7;a<12;a++)for(let b=a+1;b<=42;b++)if(6*(a+b)===a*b)pairs++
  assert.equal(pairs,4)
  const d=math[2].diagram
  assert.equal(d.kind,"trapezoid")
  assert.equal(d.bottom,12);assert.equal(d.top,6);assert.equal(d.height,9)
  const heightFromBottom=d.height*d.bottom/(d.bottom+d.top)
  assert.equal(d.bottom*(d.height-heightFromBottom)/2,18)
  let routes=0
  function walk(x,y,lastUp,visited){
    visited ||= x===3&&y===1
    if(x===6&&y===3){if(visited)routes++;return}
    if(x<6)walk(x+1,y,false,visited)
    if(y<3&&!lastUp)walk(x,y+1,true,visited)
  }
  walk(0,0,false,false)
  assert.equal(routes,21)
  const b=(1/2-5/12)/5
  assert.ok(Math.abs(b-1/60)<1e-12)
  assert.equal(math.map(q=>q.choices[q.correctIndex]).join("|"),"78|4|18 cm²|21|60")
})
