{
const $=i=>document.getElementById(i),hot=window.claude&&window.claude.hot;
// 화면 전환 (한 파일로 합친 판에서만 사용)
const views=[...document.querySelectorAll('.view')];
if(views.length){
  const go=first=>{const k=location.hash.slice(1),v=views.find(x=>x.dataset.v===k)||views[0];
    views.forEach(x=>x.hidden=x!==v);document.title=v.dataset.t;if(!first)scrollTo(0,0)};
  addEventListener('hashchange',()=>go());go(true);
}
// 프롬프트 복사
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const p=$(b.dataset.copy);
  try{await navigator.clipboard.writeText(p.textContent);b.textContent='복사했습니다'}
  catch(_){const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='선택했습니다. Ctrl+C로 복사하십시오'}
  setTimeout(()=>b.textContent='프롬프트 복사',2500)});
// 현장진단 보드
if($('df')){
  let rows=[['민원 현황 엑셀 취합',20,30,4],['출장비 서류 검토',15,20,3],['회의실 예약 확인',60,5,2]];
  const F=['dn','dc','dm','dp'],hrs=r=>r[1]*r[2]*r[3]/60,fmt=x=>x.toLocaleString('ko-KR',{minimumFractionDigits:1,maximumFractionDigits:1})+'시간';
  const draw=()=>{rows.sort((a,b)=>hrs(b)-hrs(a));const mx=Math.max(1,...rows.map(hrs));
    $('bars').replaceChildren(...rows.map(r=>{const d=document.createElement('div');d.className='r';
      const n=document.createElement('span');n.textContent=r[0];const i=document.createElement('i'),u=document.createElement('u');u.style.width=hrs(r)/mx*100+'%';i.append(u);
      const b=document.createElement('b');b.textContent=fmt(hrs(r));const x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label',r[0]+' 삭제');
      x.onclick=()=>{rows=rows.filter(q=>q!==r);draw();keep()};d.append(n,i,b,x);return d}));
    $('total').textContent=fmt(rows.reduce((s,r)=>s+hrs(r),0))};
  const keep=()=>{if(hot&&hot.snapshot)hot.snapshot(()=>({rows,f:F.map(i=>$(i).value)}))};
  $('df').addEventListener('input',keep);
  $('df').addEventListener('submit',e=>{e.preventDefault();const n=$('dn').value.trim(),v=F.slice(1).map(i=>Number($(i).value));
    if(!n){$('msg').textContent='어떤 불편인지 이름을 적어 주십시오.';$('dn').focus();return}
    const bad=v.findIndex(x=>!(x>0&&x<=9999));if(bad>-1){$('msg').textContent='횟수, 시간, 인원은 1에서 9,999 사이의 숫자로 넣어 주십시오.';$(F[bad+1]).focus();return}
    const r=[n,...v];rows.push(r);F.forEach(i=>$(i).value='');draw();keep();$('msg').textContent=`${n}: 한 달에 ${fmt(hrs(r))}입니다. 노란 막대가 먼저 해결할 불편입니다.`});
  const start=d=>{if(d&&d.rows){rows=d.rows;(d.f||[]).forEach((x,i)=>$(F[i]).value=x)}draw()};
  hot&&hot.ready?hot.ready(start):start(hot&&hot.data);
}
// 일차함수 실험실
if($('sa')){
  const dr=()=>{const a=+$('sa').value,b=+$('sb').value;$('ln').setAttribute('y1',100-20*(-8*a+b));$('ln').setAttribute('y2',100-20*(8*a+b));$('pt').setAttribute('cy',100-20*b);
    const m=x=>String(x).replace('-','−');$('eq').textContent='y = '+(a===0?m(b):(a===1?'':a===-1?'−':m(a))+'x'+(b?(b>0?' + ':' − ')+Math.abs(b):''))};
  $('sa').oninput=$('sb').oninput=dr;dr();
}
}
