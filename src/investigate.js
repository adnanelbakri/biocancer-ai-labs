/* Synthetic demonstrations. Both the web sandbox and the PDF renderer call this module. */
const Discovery=(()=>{
const fix=x=>Number(x.toFixed(7))
const table=[
 // % event rates A-low,A-high,B-low,B-high | four preset probability forecasts
 [[4,24,8,30],[.06,.21,.08,.28]],
 [[9,28,12,32],[.10,.26,.12,.30]],
 [[6,30,7,32],[.08,.29,.10,.27]],
 [[7,19,6,25],[.05,.20,.06,.22]]
]
const methods=[
 {cite:'Standardization · Estimating causal effects from epidemiological data',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC2652882/'},
 {cite:'NIST · Wilson intervals for proportions',url:'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm'},
 {cite:'Brier loss · scikit-learn metric definition',url:'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html'},
 {cite:'IBM Quantum · RY rotation matrix',url:'https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.RYGate'}
]
function wilson(y,n){
 const p=y/n,z=1.959964,s=1+z*z/n,a=(p+z*z/(2*n))/s,b=z/s*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))
 return [fix(a-b),fix(a+b)]
}
function basic(id,mix=80,target=50){
 const [rates,q]=table[id],w=target/100
 const cells=[100-mix,mix,mix,100-mix].map((k,i)=>({
   signature:i<2?'A':'B',stratum:i%2?'high':'low',records:k*10,
   events:k*rates[i]/10,observed_rate:rates[i]/100,forecast:q[i],wilson_95:wilson(k*rates[i]/10,k*10)
 }))
 const a=(cells[0].events+cells[1].events)/1000,b=(cells[2].events+cells[3].events)/1000,
 sa=(rates[0]*(1-w)+rates[1]*w)/100,sb=(rates[2]*(1-w)+rates[3]*w)/100
 return {cells,raw_A:fix(a),raw_B:fix(b),raw_delta:fix(a-b),std_A:fix(sa),std_B:fix(sb),std_delta:fix(sa-sb),std_ratio:fix(sa/sb),reversal:fix(a-b)*fix(sa-sb)<0}
}
function posterior(rows,w,seed){
 let state=seed
 function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return(state+.5)/4294967296}
 function gamma(shape){
  const d=shape-1/3,c=1/Math.sqrt(9*d)
  for(;;){
   const z=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand()),v=(1+c*z)**3
   if(v<=0)continue
   if(Math.log(rand())<.5*z*z+d*(1-v+Math.log(v)))return d*v
  }
 }
 const samples=[]
 for(let i=0;i<4096;i++){
   const p=rows.map(({records:n,events:y})=>{const a=gamma(y+.5);return a/(a+gamma(n-y+.5))})
   samples.push((1-w)*(p[0]-p[2])+w*(p[1]-p[3]))
 }
 samples.sort((a,b)=>a-b)
 const below=samples.filter(x=>x<0).length/samples.length
 return {prior:'Independent Beta(0.5, 0.5) per cell',likelihood:'Binomial',posterior_parameters:rows.map(r=>[r.events+.5,r.records-r.events+.5]),sampler:'Marsaglia-Tsang gamma ratio; LCG32, Box-Muller',seed,draws:samples.length,median:fix(samples[2048]),equal_tail_95:[fix(samples[102]),fix(samples[3993])],fraction_delta_below_zero:fix(below),mc_standard_error:below===0||below===1?null:fix(Math.sqrt(below*(1-below)/4096)),precision_note:"A draw fraction of zero or one reflects finite simulation resolution. Exact certainty is not implied.",histogram:{edges_pp:[-Infinity,...Array.from({length:25},(_,i)=>i-16),Infinity].map(v=>isFinite(v)?v:v>0?'+inf':'-inf'),counts:Array.from({length:26},(_,j)=>samples.filter(n=>Math.max(0,Math.min(25,Math.floor(100*n)+17))===j).length)}}
}
function score(cells){
 const total=2000,events=cells.reduce((a,r)=>a+r.events,0),base=events/total
 let mse=0,nll=0,fav=0,expected=0
 for(const x of cells){
  let p=x.forecast,y=x.events,n=x.records
  mse+=y*(1-p)**2+(n-y)*p*p
  nll-=y*Math.log(p)+(n-y)*Math.log(1-p)
  expected+=p*n
  for(const z of cells)fav+=y*(z.records-z.events)*(p>z.forecast?1:p===z.forecast?.5:0)
 }
 return {method:'Preset probability per cell. Same constructed data, no training or holdout.',records:total,events,expected_events:fix(expected),base_rate:base,auc:fix(fav/(events*(total-events))),brier:fix(mse/total),constant_brier:fix(base*(1-base)),log_loss_nats:fix(nll/total),calibration_gap_mean:fix(expected/total-base)}
}
function circuit(a,b){
 const t=[a,b].map(x=>2*Math.asin(Math.sqrt(x)))
 const [aa,ab,ba,bb]=[Math.sqrt(1-a),Math.sqrt(a),Math.sqrt(1-b),Math.sqrt(b)]
 const psi=[(aa+ba)/2,(ab+bb)/2,(aa-ba)/2,(ab-bb)/2]
 const prob=psi.map(x=>x*x),p=prob[2]+prob[3]
 return {backend:'Exact classical state-vector simulation, no QPU, no claimed advantage',purpose:'Illustrate overlap of two Bernoulli distributions only. Excluded from prediction and inference.',qubits:2,basis:'arm,event |00>,|01>,|10>,|11>',operations:['H(arm)','RY(theta_A) on event if arm=0','RY(theta_B) on event if arm=1','H(arm)'],angles_rad:t.map(fix),amplitudes:psi.map(fix),probabilities:prob.map(fix),arm_one:fix(p),overlap:fix(aa*ba+ab*bb),norm:fix(prob.reduce((v,y)=>v+y,0)),classical_identity:'P(arm=1) = (1 - sum_y sqrt(P_A(y)*P_B(y))) / 2',identity_error:Math.abs(p-(1-aa*ba-ab*bb)/2).toExponential(2)}
}
function sweep(c,mix,target){
 const [a,b,x,y]=c.cells.map(cell=>cell.observed_rate)
 const slope=b-a+y-x, zero=(y-a)/slope
 const lo=a-x,hi=b-y
 const targetZero=Math.sign(lo)!==Math.sign(hi)?-lo/(hi-lo):null
 return {
  change:'Vary the high stratum share t in A. The share in B is 1-t. The four stratum rates stay fixed.',
  formula:'crude(t) = (a_low - b_high) + t * (a_high - a_low + b_high - b_low)',
  analytic_zero_high_pct_A:fix(zero*100),analytic_zero_high_pct_B:fix(100-zero*100),
  distance_to_zero_pp:fix(mix-100*zero),
  crude_change_per_10pp_in_A_pp:fix(10*slope),
  current_minus_standardized_pp:fix((c.raw_delta-c.std_delta)*100),
  low_level_gap_pp:fix(lo*100),high_level_gap_pp:fix(hi*100),
  target_zero_high_pct:targetZero===null?null:fix(targetZero*100),
  target_sensitive:targetZero!==null,
  current_target_pct:target,
  interpretation:targetZero!==null?'The within-stratum contrasts differ in sign. Changing the target mix may reverse even the standardized result.':'The within-stratum contrasts agree in sign. A different target mix changes the size but not the sign of the standardized contrast.',
  constraint:'Interpolation on synthetic rates. This breakpoint applies only to these two constructed mixtures.'
 }
}

function run(h,mix=80,target=50){
 if(!Number.isInteger(mix/10)||mix<10||mix>90||!Number.isInteger(target/10)||target<0||target>100)throw Error('Unsupported scenario')
 const m=basic(h.index,mix,target),seed=7391+h.index*197+mix+target*101
 const key='BC-'+(h.index+1)+'-'+mix+'-'+target
 return {case:h.case,run:key,version:'4.0',locale:h.lang,mode:'educational_simulation',clinical_use:false,inputs:{high_pct_A:mix,high_pct_B:100-mix,target_high_pct:target,n_per_arm:1000,provenance:'All counts and forecasts are invented. The papers do not supply parameter values.'},
 evidence:{organism:h.name,organism_latin:h.latin,observations:h.observed,limits:h.limit,primary_sources:h.refs},
 biomimetic_llm:{mode:'Authored illustration of a retrieval-grounded LLM output. No live model call.',task:'Extract a function, propose a human analogy, search for disconfirming evidence.',function:h.theme,analogy:h.analogy,alternative:h.challenge,question:h.question,context_reference:h.article,review:'Expert review required before research use'},
 causal_audit:{A:h.signature,B:h.comparator,Z:h.factor,Y:h.event,graph:['Z -> A','Z -> Y','A -> Y ?'],estimand:'Standardized association, P(Y | A) minus P(Y | B) at a shared distribution of Z',common_weights:[fix(1-target/100),target/100],formula:'sum_z w(z) * (p_Az - p_Bz)',causal_effect_identified:false,assumptions:['A well-defined intervention would be needed','Consistency, conditional exchangeability and positivity unverified','Independent records, no selection bias assumed in the toy model'],overlap_min_cell:Math.min(...m.cells.map(r=>r.records))},
 contrasts:m,mix_analysis:sweep(m,mix,target),posterior:posterior(m.cells,target/100,seed),prediction_audit:score(m.cells),
 sensitivity:{absolute_additive_bias_to_null_pp:fix(Math.abs(100*m.std_delta)),by_target_high_pct:[0,25,50,75,100].map(t=>({mix:t,delta:basic(h.index,mix,t).std_delta})),by_A_high_pct:[10,30,50,70,90].map(t=>({mix:t,raw:basic(h.index,t,target).raw_delta}))},
 quantum_demo:circuit(m.std_A,m.std_B),review:{flag:m.reversal?'SIGN_REVERSAL':m.std_delta===0?'ZERO_CONTRAST':'NO_SIGN_REVERSAL',stop_rule:h.challenge,action:'Inspect independent archival evidence before interpreting a human association.'},methods}
}
return {run,basic}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=Discovery
