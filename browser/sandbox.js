'use strict';

const $ = id => document.getElementById(id);
let cases, current;
function pick(){
  const lang=$('locale').value;
  const old=$('case').value;
  $('case').replaceChildren(...cases[lang].map(h=>{
    const opt=document.createElement('option');
    opt.value=String(h.index);opt.textContent=h.name+' · '+h.topic;return opt;
  }));
  if(old)$('case').value=old;
  $('json').disabled=$('pdf').disabled=true;
  $('result').hidden=true;
}
function download(data,type,name){
  const u=URL.createObjectURL(new Blob([data],{type}));
  const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),4000);
}
function run(){
  try{
    const h=cases[$('locale').value][Number($('case').value)];
    const r=Discovery.run(h,Number($('mix').value),Number($('target').value));
    current={h,r};
    $('case-title').textContent=h.topic+' · '+h.name;
    $('question').textContent=h.question;
    $('case-title').dir=$('question').dir=$('limit').dir=h.lang==='ar'?'rtl':'ltr';
    $('limit').textContent=h.limit;
    $('metrics').replaceChildren(...[
      ['Constructed records','2,000'],
      ['Crude association',(100*r.contrasts.raw_delta).toFixed(1)+' pp'],
      ['Standardized association',(100*r.contrasts.std_delta).toFixed(1)+' pp'],
      ['Posterior draws',r.posterior.draws.toLocaleString('en-US')]
    ].map(([label,value])=>{
      const box=document.createElement('div'),strong=document.createElement('strong'),span=document.createElement('span');
      box.className='metric';strong.textContent=value;span.textContent=label;box.append(strong,span);return box;
    }));
    $('preview').textContent=JSON.stringify(r,null,2);$('result').hidden=false;
    $('status').textContent=r.run+' · completed · synthetic data only';
    $('json').disabled=$('pdf').disabled=false;
  }catch(err){$('status').textContent='Simulation failed: '+err.message;}
}
for(const id of ['mix','target'])$(id).addEventListener('input',()=>{
  $(id+'-value').textContent=$(id).value;$('json').disabled=$('pdf').disabled=true;$('result').hidden=true;
});
$('locale').addEventListener('change',pick);
$('case').addEventListener('change',()=>{$('result').hidden=true;$('json').disabled=$('pdf').disabled=true;});
$('run').addEventListener('click',run);
$('json').addEventListener('click',()=>download(JSON.stringify(current.r,null,2)+'\n','application/json',current.r.run+'-'+current.h.lang+'.json'));
$('pdf').addEventListener('click',()=>{
  try{
    const bytes=BioReport.create(current.h,current.r,null,(w,h)=>{const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas;});
    download(bytes,'application/pdf',current.r.run+'-'+current.h.lang+'.pdf');
    $('status').textContent=current.r.run+' · PDF generated locally';
  }catch(err){$('status').textContent='PDF failed: '+err.message;}
});
fetch('../data/scenarios.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status); return r.json();}).then(data=>{
  cases=data;pick();$('run').disabled=false;$('status').textContent='Ready — choose a case and run.';
}).catch(err=>{$('status').textContent='Cannot load bundled scenarios. Serve the repository over local HTTP: '+err.message;});
