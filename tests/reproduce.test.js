'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const Discovery=require('../src/investigate.js');
const Models=require('../src/research-models.js');
const scenarios=require('../data/scenarios.json');
const publications=require('../data/publications.json');
const {runSuite}=require('../run.js');
const eps=1e-6;
function close(a,b,tol=eps){assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);}
const reference=runSuite();

test('V4 reference matches the site',()=>{
  const r=reference.cases.en[0];
  assert.equal(r.run,'BC-1-80-50');
  close(r.contrasts.raw_delta,0.076);
  close(r.contrasts.std_delta,-0.05);
  close(r.mix_analysis.analytic_zero_high_pct_A,61.9047619,1e-5);
  assert.equal(r.contrasts.reversal,true);
  assert.equal(r.mode,'educational_simulation');
  assert.equal(r.clinical_use,false);
});
test('all supported synthetic input combinations: counts, pooled and standardized checks',()=>{
  for(let id=0;id<4;id++){
    for(let mix=10;mix<=90;mix+=10){
      for(let target=0;target<=100;target+=10){
        const r=Discovery.basic(id,mix,target);
        assert.equal(r.cells.reduce((s,c)=>s+c.records,0),2000);
        for(const c of r.cells){
          assert.ok(Number.isInteger(c.events));
          assert.ok(c.events>=0 && c.events<=c.records);
          close(c.events/c.records,c.observed_rate);
          assert.ok(c.wilson_95[0]>=0 && c.wilson_95[1]<=1);
          assert.ok(c.wilson_95[0]<=c.observed_rate && c.wilson_95[1]>=c.observed_rate);
        }
        const w=target/100;
        close(r.std_delta,(1-w)*(r.cells[0].observed_rate-r.cells[2].observed_rate)+w*(r.cells[1].observed_rate-r.cells[3].observed_rate));
        close(r.raw_delta,(r.cells[0].events+r.cells[1].events-r.cells[2].events-r.cells[3].events)/1000);
      }
    }
  }
});
test('posterior, calibration and quantum demo invariants (all languages and cases)',()=>{
  for(const r of Object.values(reference.cases).flat()){
    assert.equal(r.posterior.draws,4096);
    assert.equal(r.posterior.histogram.counts.reduce((a,b)=>a+b,0),4096);
    assert.ok(r.posterior.equal_tail_95[0]<=r.posterior.median && r.posterior.median<=r.posterior.equal_tail_95[1]);
    assert.ok(r.posterior.fraction_delta_below_zero>=0 && r.posterior.fraction_delta_below_zero<=1);
    assert.ok(r.prediction_audit.auc>=0 && r.prediction_audit.auc<=1);
    assert.ok(r.prediction_audit.brier>=0 && r.prediction_audit.brier<=1);
    assert.equal(r.causal_audit.causal_effect_identified,false);
    close(r.quantum_demo.norm,1);
    close(r.quantum_demo.probabilities.reduce((a,b)=>a+b,0),1);
    close(r.quantum_demo.arm_one,(1-r.quantum_demo.overlap)/2);
  }
});
test('numeric results independent of display language',()=>{
  for(let i=0;i<4;i++){
    const a=reference.cases.en[i];
    for(const lang of ['fr','ar']){
      const b=reference.cases[lang][i];
      for(const field of ['contrasts','mix_analysis','posterior','prediction_audit','quantum_demo','sensitivity']){
        assert.deepEqual(b[field],a[field]);
      }
    }
  }
});
test('invalid mix and target rejected',()=>{
  const h=scenarios.en[0];
  for(const [a,b] of [[0,50],[100,50],[55,50],[80,-10],[80,101],[80,45]])assert.throws(()=>Discovery.run(h,a,b));
});
test('spatial permutation, population confusion matrix and domain-shift checks',()=>{
  const s=Models.space();
  assert.equal(s.observed,26);
  assert.equal(s.runs,499);
  assert.equal(s.grid.reduce((a,b)=>a+b,0),32);
  close(s.p,(1+s.k)/500);
  assert.deepEqual(Models.space(),s);
  const p=Models.population();
  assert.equal(p.flag,377);
  assert.equal(p.tp+p.fp+p.fn+p.tn,10000);
  assert.equal(p.tp+p.fn,100);
  close(p.ppv,100*p.tp/p.flag);
  const d=Models.shift();
  close(d.pooled.auc,0.8);
  close(d.held.auc,0.35);
  assert.equal(d.local,0.5);
  assert.equal('quote' in Models,false);
});
test('39 public editorial resource links; no patient records',()=>{
  assert.equal(publications.length,39);
  assert.equal(new Set(publications.map(p=>p.pdf)).size,39);
  for(const p of publications){
    assert.ok(p.page.startsWith('https://www.biocancer.ai/'));
    assert.ok(p.pdf.startsWith('https://www.biocancer.ai/pdf/'));
    assert.ok(p.pdf.endsWith('.pdf'));
  }
  assert.equal(publications.filter(p=>p.type==='editorial_investigation').length,30);
  assert.equal(publications.filter(p=>p.type==='pilot').length,9);
});
test('deterministic locale-specific report outputs',()=>{
  assert.deepEqual(runSuite(),reference);
  const checked=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'../examples/v4-reference.json'),'utf8'));
  assert.deepEqual(reference,checked);
});
