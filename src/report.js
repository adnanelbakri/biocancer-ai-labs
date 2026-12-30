/* Browser-native, local-only report writer. A4, trilingual content and an attached reproducible run. */
const BioReport=(()=>{
function documentBytes(pages,r) {
  const enc=new TextEncoder(),bin=s=>enc.encode(s),obj=[null]
  const add=parts=>(obj.push(Array.isArray(parts)?parts:[parts]),obj.length-1)
  const stream=(key,b)=>add(['<< '+key+' /Length '+b.length+' >>\nstream\n',b,'\nendstream'])
  const q=s=>'('+String(s).replace(/[()\\]/g,'\\$&').replace(/[\n\r]/g,' ')+')'
  const asset=stream('/Type /EmbeddedFile /Subtype /application#2Fjson',bin(JSON.stringify(r,null,2)))
  const name=q(r.run+'.json'),file=add('<< /Type /Filespec /F '+name+' /UF '+name+' /Desc (BioCancer.ai | Simulation data and citations) /EF << /F '+asset+' 0 R >> >>')
  const root=add(''),tree=add(''),refs=[]
  for(const p of pages){
    const im=stream('/Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /Width 1190 /Height 1684 /BitsPerComponent 8 /Filter /DCTDecode',p.jpg)
    const body=stream('',bin('q 595 0 0 842 0 0 cm /Plate Do Q'))
    const urls=p.urls.filter(a=>/^https:\/\//.test(a.url)).map(a=>add('<< /Type /Annot /Subtype /Link /Rect ['+a.x+' '+(842-a.y-a.h)+' '+(a.x+a.w)+' '+(842-a.y)+'] /Border [0 0 0] /A << /S /URI /URI '+q(a.url)+' >> >>')+' 0 R')
    refs.push(add('<< /Type /Page /Parent '+tree+' 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Plate '+im+' 0 R >> >> /Contents '+body+' 0 R /Annots ['+urls.join(' ')+'] >>')+' 0 R')
  }
  obj[tree]=['<< /Type /Pages /Count '+pages.length+' /Kids ['+refs.join(' ')+'] >>']
  obj[root]=['<< /Type /Catalog /Lang '+q(r.locale)+' /Pages '+tree+' 0 R /Names << /EmbeddedFiles << /Names ['+name+' '+file+' 0 R] >> >> >>']
  const info=add('<< /Title '+q('BioCancer.ai | '+r.run+' | '+r.case)+' /Author (BioCancer.ai) /Subject (Research simulation, no clinical use) >>')
  const chunks=[],offsets=[];let n=0
  function push(v){const b=typeof v==='string'?bin(v):v;chunks.push(b);n+=b.length}
  push('%PDF-1.7\n%âãÏÓ\n')
  for(let i=1;i<obj.length;i++){offsets.push(n);push(i+' 0 obj\n');obj[i].forEach(push);push('\nendobj\n')}
  const before=n
  push('xref\n0 '+obj.length+'\n0000000000 65535 f \n')
  for(const offset of offsets)push(('0000000000'+offset).slice(-10)+' 00000 n \n')
  push('trailer\n<< /Size '+obj.length+' /Root '+root+' 0 R /Info '+info+' 0 R >>\nstartxref\n'+before+'\n%%EOF\n')
  const doc=new Uint8Array(n);let cursor=0
  for(const c of chunks){doc.set(c,cursor);cursor+=c.length}
  return doc
}
function create(h,r,image,createCanvas,onPage){
  const ar=h.lang==='ar',fr=h.lang==='fr',t=(a,b,c)=>ar?c:fr?b:a
  const W=595,H=842,P=37,U=521,ink='#06182b',night='#01101f',blue='#16354d',cyan='#58eee2',teal='#006b71',gold='#ffb560',smoke='#bfd7df',muted='#425f70',fog='#e9f4f4',white='#ffffff',rust='#98410c'
  const pages=[],{contrasts:m,posterior:p,prediction_audit:v,quantum_demo:q,inputs:i}=r
  const paper=createCanvas(1190,1684),c=paper.getContext('2d')
  c.scale(2,2)
  const num=(x,d=1)=>x.toFixed(d).replace('.',fr?',':'.'),pct=x=>num(100*x)+'%',delta=x=>(x>0?'+':'')+num(x*100)
  const pp=t('pp','pts','نقطة')
  let urls=[]
  function rect(x,y,w,b,col){c.fillStyle=col;c.fillRect(x,y,w,b)}
  function line(x,y,u,l,col,th=.7){c.beginPath();c.moveTo(x,y);c.lineTo(u,l);c.strokeStyle=col;c.lineWidth=th;c.stroke()}
  function dot(x,y,a,col){c.beginPath();c.arc(x,y,a,0,Math.PI*2);c.fillStyle=col;c.fill()}
  function tx(s,x,y,w,b,size,col=ink,bold=false,pos='',mono=false){
    s=String(s)
    const rtl=ar&&/[\u0600-\u06ff]/.test(s)
    const face=mono?'Menlo,monospace':rtl?'"Geeza Pro",Arial,sans-serif':'Arial,sans-serif'
    const align=pos||(rtl?'right':'left')
    let a=[],lh
    c.direction=rtl?'rtl':'ltr';c.textAlign=align;c.textBaseline='alphabetic'
    for(;size>3;size-=.25){
      c.font=(bold?'bold ':'')+size+'px '+face
      lh=size*(rtl?1.46:1.26)
      a=[];let row=''
      for(const token of s.split(' ')){
        if(row&&c.measureText(row+' '+token).width>w){a.push(row);row=token}
        else row+=(row?' ':'')+token
      }
      a.push(row)
      if(lh*a.length<=b+.01&&a.every(z=>c.measureText(z).width<w+.01))break
    }
    c.fillStyle=col
    a.forEach((v,j)=>c.fillText(v,align==='right'?x+w:align==='center'?x+w*.5:x,y+.98*size+j*lh,w))
  }
  const cap=(s,y,x=P,w=U,col=teal)=>tx(s,x,y,w,17,10.3,col,true)
  const body=(s,y,b=66,x=P,w=U,col=ink,sz=13)=>tx(s,x,y,w,b,sz,col)
  const heading=(s,y=94)=>tx(s,P,y,U,44,28,ink,true)
  const tag=t('Synthetic data  /  No clinical use','Données simulées  /  Sans usage clinique','بيانات افتراضية  /  لا تستخدم سريريًا')
  function open(j,label,dark=false){
    urls=[]
    rect(0,0,W,H,dark?night:white)
    tx('BioCancer.ai',P,24,145,28,18,dark?white:ink,true)
    tx(label,184,30,374,19,10.3,dark?cyan:teal,true,'right')
    for(const y of [62,792])line(P,y,558,y,dark?blue:'#b8ced5')
    tx(r.run,P,805,121,18,9.5,dark?cyan:teal,true,'left',true)
    tx(tag,153,803,303,18,9.3,dark?smoke:muted,false,'center')
    tx('0'+j+' / 05',480,805,78,17,9.4,dark?white:blue,true,'right',true)
  }
  function finish(){
    const uri=paper.toDataURL('image/jpeg',.928)
    if(onPage)onPage(uri)
    const raw=atob(uri.split(',')[1])
    const jpg=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)jpg[i]=raw.charCodeAt(i)
    pages.push({jpg,urls})
  }
  function source(ref,n,y,b=29){
    rect(P,y+1,26,b-3,fog);tx(n,P,y+5,26,17,10,teal,true,'center',true)
    tx(ref.cite,73,y+1,458,b-2,10.2,blue)
    line(543,y+15,553,y+5,teal,1.3);line(546,y+5,553,y+5,teal,1.3);line(553,y+5,553,y+12,teal,1.3)
    urls.push({url:ref.url,x:P,y,w:U,h:b})
  }
  function strip(y,cards,nightMode=false){
    const pitch=U/cards.length
    if(!nightMode)rect(P,y,U,82,fog)
    cards.forEach(([a,b,col],j)=>{
      const x=P+j*pitch
      if(j)line(x,y+13,x,y+69,nightMode?blue:'#aec9ce')
      tx(a,x+7,y+11,pitch-14,32,22,col||(nightMode?cyan:teal),true,'center')
      tx(b,x+6,y+45,pitch-12,31,10.6,nightMode?smoke:blue,false,'center')
    })
  }
  const sim=t('SIMULATED INVESTIGATION','ENQUÊTE SIMULÉE','تحقيق افتراضي')
  open(1,sim,true)
  if(image){
    c.save();c.beginPath();c.rect(0,75,W,321);c.clip();c.drawImage(image,0,68,W,335)
    const g=c.createLinearGradient(0,0,390,0);g.addColorStop(0,night);g.addColorStop(.42,'rgba(1,16,31,0.83)');g.addColorStop(1,'rgba(1,16,31,0)');rect(0,72,418,328,g)
    c.restore()
  }
  cap('BIOCANCER LABS   /   0'+(h.index+1),136,P,225,cyan)
  tx(h.name,P,164,221,90,34,white,true,'left')
  tx(h.latin,P,263,225,23,12.4,smoke)
  tx(h.theme,P,297,224,53,14.4,gold,true,'left')
  tx(h.title,P,415,U,97,30,white,true)
  body(h.question,523,78,P,U,smoke,15.2)
  line(P,617,558,617,blue)
  strip(625,[['2 000',t('Simulated records','Dossiers fictifs','سجل افتراضي')],[delta(m.raw_delta),t('Crude gap (pp)','Écart brut (pts)','الفرق الخام بالنقاط'),gold],[delta(m.std_delta),t('Adjusted gap (pp)','Écart ajusté (pts)','الفرق المعدّل بالنقاط')]],true)
  line(P,714,558,714,blue)
  body(t('The animal or plant studies motivate the question. Every count used in the model is fictional. The attached JSON contains the full run.','Les travaux sur le vivant inspirent la question. Tous les effectifs du modèle sont fictifs. Le fichier JSON joint contient les résultats complets.','تُلهمنا الدراسات في الكائنات الحية لصياغة السؤال. جميع أعداد النموذج افتراضية. يضم ملف JSON المرفق النتائج الكاملة.'),733,44,P,U,smoke,11.3)
  finish()

  open(2,t('01    /    BIOMIMICRY','01    /    BIOMIMÉTISME','01    /    المحاكاة الحيوية'))
  heading(t('From observation to hypothesis','De l’observation à l’hypothèse','من الملاحظة إلى الفرضية'),84)
  cap(t('01   Experimental evidence','01   Observations expérimentales','01   الأدلة التجريبية'),149)
  body(h.observed,177,106,P,U,ink,13.4)
  body(h.limit,287,51,P,U,muted,12.1)
  rect(P,354,U,123,ink)
  cap(t('02   Proposed analogy in human tissue','02   Analogie proposée chez l’humain','02   فرضية حول الأنسجة البشرية'),371,55,484,cyan)
  body(h.analogy,398,69,55,484,white,13.3)
  cap(t('03   What could overturn this interpretation?','03   Quelle observation pourrait tout changer ?','03   ما الذي قد ينقض هذا التفسير؟'),498)
  body(h.challenge,526,77)
  body(t('This is a written example of a language model synthesis. No model was queried.','Cet exemple de synthèse par modèle de langage est rédigé à l’avance. Aucun modèle n’a été interrogé.','هذه صياغة معدّة مسبقًا لتوضيح ما قد يُقدّمه نموذج لغوي. لم يُستدع أي نموذج.'),603,38,P,U,muted,10.8)
  line(P,650,558,650,'#b8ced5')
  cap(t('Sources   /   Open the original studies and context','Sources   /   Études originales et contexte','المصادر   /   الدراسات الأصلية والسياق'),662)
  ;[...h.refs,h.article].forEach((a,j)=>source(a,j+1,686+32*j,30))
  finish()


  open(3,t('02    /    CAUSAL AUDIT','02    /    ANALYSE CAUSALE','02    /    مراجعة سببية'))
  heading(h.topic,79)
  cap(t('Possible confounding','Facteur de confusion possible','عامل مربك محتمل'),134)
  rect(P,159,U,122,fog)
  function arrow(x,y,x1,y1,dash=false){
    c.save();if(dash)c.setLineDash([3,3])
    line(x,y,x1,y1,blue,1.3);c.restore()
    const a=Math.atan2(y1-y,x1-x)
    for(const rad of [a-.42,a+.42])line(x1,y1,x1-6*Math.cos(rad),y1-6*Math.sin(rad),blue,1.25)
  }
  arrow(114,197,81,233);arrow(139,197,172,233);arrow(88,247,165,247,true)
  ;[['Z',126,185],['A/B',70,247],['Y',184,247]].forEach(([s,x,y])=>{dot(x,y,15,teal);tx(s,x-12,y-8,24,17,12,white,true,'center')})
  tx('?',120,228,13,16,11,ink,true,'center')
  ;[h.factor,h.signature,h.comparator,h.event].forEach((a,j)=>{
    tx(['Z','A','B','Y'][j],220,169+j*26,18,18,11,teal,true)
    body(a,169+j*26,23,241,299,ink,11.3)
  })
  body(t('The baseline factor Z may influence both the signature and the event. The dashed arrow is unproven. A and B label observations, with no assigned intervention.','Le facteur initial Z pourrait influencer la signature et l’événement. La flèche en pointillés reste hypothétique. A et B désignent des observations, sans intervention attribuée.','قد يؤثر عامل البداية Z في السمة والحدث معًا. السهم المنقّط فرضية فقط. تمثّل A وB ملاحظات دون إسناد أي تدخل.'),295,52,P,U,muted,11.6)
  const heads=[t('Group','Groupe','المجموعة'),t('Level of Z','Niveau de Z','مستوى Z'),t('Events / n','Événements / n','الأحداث / العدد'),t('Rate','Taux','المعدّل'),t('Wilson 95%','Wilson 95 %','ويلسون 95%')]
  function row(arr,y,top=false,alt=false){
    rect(P,y,U,31,top?ink:alt?fog:white)
    let x=P
    ;[70,109,117,73,152].forEach((a,j)=>{
      tx(arr[j],x+4,y+7,a-8,18,top?10.3:11,top?white:j===0?teal:blue,top||j===0,'center')
      x+=a
    })
  }
  row(heads,356,true)
  m.cells.forEach((v,j)=>row([v.signature,v.stratum==='high'?t('High','Haut','مرتفع'):t('Low','Bas','منخفض'),v.events+' / '+v.records,pct(v.observed_rate),v.wilson_95.map(pct).join(' – ')],387+j*31,false,j%2===1))
  body(t('Share with high Z','Part du niveau haut de Z','نسبة المستوى المرتفع من Z')+'      A  '+i.high_pct_A+'%     /     B  '+i.high_pct_B+'%      /      '+t('Target','Cible','المستهدف')+'  '+i.target_high_pct+'%',527,21,P,U,teal,11.6)
  strip(561,[[delta(m.raw_delta),t('Crude A − B (pp)','Brut A − B (pts)','الفرق الخام بالنقاط'),rust],[delta(m.std_delta),t('Adjusted A − B (pp)','Ajusté A − B (pts)','الفرق المعدّل بالنقاط')],[num(m.std_ratio,2),t('Adjusted ratio A / B','Rapport ajusté A / B','النسبة المعدّلة A / B')]])
  cap(m.reversal?t('The comparison changes direction.','Le sens de la comparaison s’inverse.','ينعكس اتجاه المقارنة.'):t('The direction does not reverse.','Le sens de la comparaison ne s’inverse pas.','لا ينعكس اتجاه المقارنة.'),666)
  const cutoff=num(r.mix_analysis.analytic_zero_high_pct_A)+'%'
  body(t('With complementary mixtures, the crude gap changes sign at '+cutoff+' high Z in A. At the chosen target weights, A reaches '+pct(m.std_A)+' and B '+pct(m.std_B)+'. Adjustment accounts for one factor. The data cannot establish causation.','Le signe de l’écart brut change quand la part de Z élevé dans A franchit '+cutoff+' et que B suit la répartition inverse. À composition cible, les taux sont de '+pct(m.std_A)+' pour A et '+pct(m.std_B)+' pour B. Cet ajustement sur un seul facteur ne démontre aucun lien causal.','تتغيّر إشارة الفارق الخام حين تبلغ نسبة الفئة المرتفعة في A مقدار '+cutoff+' مع توزيع معاكس في B. بالتوزيع المستهدف يبلغ المعدّل '+pct(m.std_A)+' في A و'+pct(m.std_B)+' في B. لا يثبت ضبط عامل واحد أيّ علاقة سببية.'),695,80)
  finish()

  open(4,t('03    /    MODEL AUDIT','03    /    AUDIT DU MODÈLE','03    /    تدقيق النموذج'))
  heading(t('How certain is the difference?','Quelle incertitude sur l’écart ?','ما مقدار عدم اليقين في الفرق؟'),80)
  cap(t('Standardized A − B   /   percentage points','Écart standardisé A − B   /   points de pourcentage','الفرق الموحّد A − B   /   نقاط مئوية'),139)
  rect(P,167,U,185,ink)
  const bins=p.histogram.counts,dx=18.5,zero=57+17*dx,peak=Math.max(...bins)
  line(57,298,538,298,muted)
  bins.forEach((n,j)=>{if(n){const k=Math.max(1,103*n/peak);rect(58+j*dx,298-k,dx-2,k,j<17?cyan:gold)}})
  line(zero,183,zero,300,white,1)
  for(const z of [-16,-12,-8,-4,0,4,8])tx(String(z),57+dx*(z+17)-17,305,34,16,10.2,smoke,true,'center')
  tx((ar?'4096':'4 096')+'  /  '+t('posterior draws','tirages a posteriori','سحوبات من التوزيع البعدي'),57,326,252,18,10,white)
  tx(t('Random seed','Graine','بذرة المحاكاة')+'  '+p.seed,343,326,194,17,10,smoke,false,'right')
  strip(357,[[delta(p.median),t('Median (pp)','Médiane (pts)','الوسيط بالنقاط')],[p.equal_tail_95.map(x=>num(100*x)).join(' … '),t('95% credible interval (pp)','Intervalle crédible 95 % (pts)','مجال مصداقية 95% بالنقاط')],[p.fraction_delta_below_zero>.9995?Math.round(p.fraction_delta_below_zero*4096)+' / 4096':pct(p.fraction_delta_below_zero),t('Draws below zero','Tirages négatifs','السحوبات السالبة')]])
  body(t('Each cell has a binomial likelihood and an independent Beta(½, ½) prior. For each draw, the same standardization is applied. The interval reflects sampling uncertainty under this model. It excludes bias from the study design.','Chaque strate de chaque groupe suit un modèle binomial avec une loi a priori indépendante Beta(½, ½). On standardise chaque tirage. L’intervalle reflète l’incertitude d’échantillonnage sous ce modèle. Il exclut les biais liés au plan d’étude.','نستخدم لكل فئة نموذجًا ثنائي الحدّين وتوزيعًا قبليًا مستقلًا من نوع بيتا (0.5، 0.5). نوحّد الأوزان في كل سحبة. يعكس المجال عدم اليقين في المعاينة وفق النموذج ويستبعد تحيّز التصميم.'),458,76,P,U,muted,12.4)
  cap(t('A separate check of four preset forecasts','Vérification de quatre probabilités fixées à l’avance','مراجعة مستقلة لأربعة احتمالات محدّدة مسبقًا'),551)
  strip(584,[[num(v.auc,3),'AUC'],[num(v.brier,4),t('Brier loss','Score de Brier','درجة براير')],[num(v.constant_brier,4),t('Constant forecast · Brier','Brier à taux constant','براير بتوقّع ثابت')]])
  body(t('AUC measures ranking. Lower Brier loss means smaller squared errors. The preset forecasts predict '+num(v.expected_events,0)+' events against '+v.events+' simulated events. These scores use the same constructed sample. They provide no independent validation.','L’AUC mesure la qualité du classement. Un score de Brier faible indique une erreur quadratique moindre. Le modèle prévoit '+num(v.expected_events,0)+' événements pour '+v.events+' simulés. Le même échantillon fictif sert au calcul. Il manque une validation indépendante.','تقيس المساحة تحت المنحنى جودة الترتيب. انخفاض درجة براير يعني أخطاء تربيعية أقل. العدد المتوقع '+num(v.expected_events,0)+' مقارنةً بـ '+v.events+' حدثًا في المحاكاة. حُسبت الدرجات على العينة المُنشأة نفسها دون تحقّق خارجي.'),687,88)
  finish()

  open(5,t('04    /    COMPUTATIONAL CHECK','04    /    VÉRIFICATION NUMÉRIQUE','04    /    تحقّق حسابي'))
  heading(t('Two qubits, simulated locally','Deux qubits simulés localement','محاكاة محلية لكيوبتَين'),80)
  body(t('The two standardized rates are encoded as rotations of an event qubit. A second qubit chooses A or B in superposition. Interference measures how closely the distributions overlap.','Les taux standardisés sont encodés par des rotations du qubit événement. Un second qubit représente A et B en superposition. L’interférence mesure le recouvrement des distributions.','نرمّز المعدلين الموحّدين بدوران كيوبت الحدث. ويمثّل كيوبت آخر المجموعتين في تراكب. يبيّن التداخل مدى تقارب التوزيعين.'),143,65)
  rect(P,223,U,151,ink)
  for(const [name,y] of [['A/B',258],['Y',307]]){
    tx(name+'  |0>',54,y-8,73,19,10.2,white,false,'left',true)
    line(110,y,513,y,smoke,1)
  }
  for(const [x,y,label,w] of [[152,258,'H',33],[261,307,'RY(A)',62],[373,307,'RY(B)',62],[463,258,'H',33]]){
    if(w>40){line(x,258,x,307,cyan);dot(x,258,5.6,cyan);if(x===261)dot(x,258,3.8,ink)}
    rect(x-w/2,y-14,w,28,w===33?cyan:gold);tx(label,x-w/2,y-8,w,17,11,ink,true,'center',true)
  }
  tx('A  '+num(q.angles_rad[0],5)+' rad      B  '+num(q.angles_rad[1],5)+' rad',59,339,478,18,11,white,false,'center',true)
  strip(379,[[num(q.overlap,6),t('Overlap','Recouvrement','التداخل')],[num(q.arm_one,7),'P(arm = 1)'],[num(q.norm,5),t('Total probability','Probabilité totale','مجموع الاحتمالات')]])
  body(t('P(arm = 1) equals half of one minus the overlap. Identical distributions give zero. This classical calculation uses no quantum hardware. It does not improve the predictions or enter the inference.','P(arm = 1) vaut la moitié du complément du recouvrement. Deux distributions identiques donnent zéro. Ce calcul classique ne mobilise aucun processeur quantique. Il ne modifie ni les prédictions ni l’inférence.','يساوي احتمال قياس القيمة 1 نصف الفرق بين الواحد ومعامل التداخل. إذا تطابق التوزيعان نحصل على صفر. الحساب تقليدي ولا يستخدم معالجًا كميًا ولا يدخل في التنبؤ أو الاستدلال.'),481,77,P,U,ink,12.3)
  line(P,575,558,575,'#b8ced5')
  cap(t('Methods   /   Open supporting references','Méthodes   /   Ouvrir les références','المنهجية   /   فتح المراجع'),592)
  r.methods.forEach((a,j)=>source(a,j+4,622+38*j,31))
  finish()
  return documentBytes(pages,r)
}
return {create}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=BioReport
