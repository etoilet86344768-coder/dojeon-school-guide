(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#main');
const store={get(k,d){try{const v=localStorage.getItem('dj_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('dj_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const NAV=[['','홈'],['why','01 왜'],['what','02 무엇을'],['plc','03 전학공'],['path','04 도전·성장·인증'],['support','05 지원과 일정'],['lab','★ 우리 학교 설계']];
const ORDER=['why','what','plc','path','support'];
const TITLES={why:'왜, 함께하는 도전학교인가',what:'무엇을, 어떻게 — 추진 개요와 세 가지 주요 내용',plc:'전문적 학습공동체, 연수가 아닙니다',path:'도전 · 성장 · 인증 — 단계가 아니라 출발점과 속도의 존중',support:'지원과 일정 — 모든 학교의 도전을 지원합니다'};

/* ---------- shared pieces ---------- */
const head=(k,eyebrow,title,sub)=>`<div class="phead"><div class="wrap"><div class="crumb"><a href="#/">홈</a> › ${esc(eyebrow)}</div><div class="eyebrow">${esc(eyebrow)}</div><h1>${title}</h1><p>${sub||''}</p></div></div>`;
const key=(items)=>`<div class="wrap"><div class="key"><b class="k">KEY POINTS · 핵심요지</b><ol>${items.map(i=>`<li>${i}</li>`).join('')}</ol></div></div>`;
const pnav=(k)=>{const i=ORDER.indexOf(k),p=ORDER[i-1],n=ORDER[i+1];return `<div class="wrap pnav"><a class="btn line" href="#/${p||''}">← ${p?TITLES[p].split(' —')[0]:'홈으로'}</a>${n?`<a class="btn b1" href="#/${n}">${TITLES[n].split(' —')[0]} →</a>`:`<a class="btn b2" href="#/lab">우리 학교 도전 설계 →</a>`}</div>`};
const bars=(rows,cls='')=>`<div class="bars">${rows.map(([l,v,t,o])=>`<div class="row ${o?'o':''}"><span>${l}</span><div class="tr"><i data-w="${v}"></i></div><span class="v">${t||v+'%'}</span></div>`).join('')}</div>`;
const acc=(q,a)=>`<div class="acc"><button type="button">${q}</button><div class="a">${a}</div></div>`;
function quiz(id,q,opts,ans,expl){return `<div class="quiz" data-q="${id}" data-a="${ans}"><span class="tag o">청중에게 던진 질문 · 직접 답해 보세요</span><h4>${q}</h4><div class="opts">${opts.map((o,i)=>`<button type="button" class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="fb">${expl}</div></div>`}

/* ---------- pages ---------- */
const pages={};

pages['']=()=>`
<section class="hero"><div class="orb">함께하는<br>도전학교</div><div class="wrap" style="position:relative">
  <span class="pill">🧭 설명회 다시 보기 · 비공식 정리</span>
  <h1>2027<br><em>함께하는</em><br>도전학교</h1>
  <p class="sub">비전 및 운영 방향 — 설명회를 처음부터 끝까지</p>
  <div class="goal"><b>자율</b>과 <b>도전</b>으로 모두가 빛나는 학교</div>
  <p class="meta">살아가는 힘을 키우는 학교 교육과정에서 출발합니다<br>2026. 11. 30.(월) 운영 계획 설명회 · 운영 신청 <b>12. 3.(목) ~ 12. 10.(목)</b></p>
  <div class="ctas"><a class="btn b1" href="#/why">설명회 따라가기 →</a><a class="btn b2" href="#/lab">우리 학교 도전 설계 →</a><a class="btn b3" href="#big5" data-scroll="big5">오늘의 핵심 5</a></div>
</div></section>

<section class="blk"><div class="wrap"><div class="eyebrow">HOW TO READ</div><h2 class="h">이 정리, 이렇게 보세요</h2><p class="lead">설명회에 오지 못한 분도 순서대로 따라오면 그 자리에 함께 있었던 것처럼 이해할 수 있게 정리했습니다.</p>
<div class="grid g3"><div class="card"><span class="tag">STEP 01</span><h3>핵심요지부터</h3><p>각 부분 맨 앞에 핵심을 5가지 이내로 정리했습니다. 바쁠 때는 ‘오늘의 핵심 5’와 핵심요지만 보셔도 됩니다.</p></div>
<div class="card"><span class="tag">STEP 02</span><h3>설명회 따라가기</h3><p>발표 순서대로 다섯 부분으로 나눴습니다. 발표 화면은 같은 내용으로 다시 그렸고, 질문에는 직접 답해 볼 수 있습니다.</p></div>
<div class="card"><span class="tag">STEP 03</span><h3>직접 해 보기</h3><p>‘우리 학교 도전 설계’에서 예산 셈·운영 형태·주제 점검·2027 경로·신청서 초안까지 해 봅니다.</p></div></div></div></section>

<section class="blk" style="background:#fff"><div class="wrap"><div class="eyebrow">OVERVIEW</div><h2 class="h">설명회 개요</h2>
<div class="grid g2" style="margin-bottom:22px"><div class="card"><p><b>행사</b> 함께하는 도전학교 운영 계획 설명회<br><b>발표</b> 「함께하는 도전학교 비전 및 운영 방향」<br><b>일시</b> 2026. 11. 30.(월)<br><b>대상 학교</b> 도내 국·공·사립 초·중·고등학교 — 신청하는 모든 학교를 도전학교로 지정<br><b>다룬 내용</b> 정책 배경과 개념 · 주요 내용 세 영역 · 운영 형태와 구분 · 심사 개요와 평가지표(안) · 지원 사항 · 추진 절차와 행정사항<br><b>주관</b> 전북특별자치도교육청 미래교육과</p></div>
<div class="grid g3" style="grid-template-columns:repeat(3,1fr)"><div class="card stat"><div class="n"><span class="cnt" data-to="609">0</span><small>교</small></div><p>전학공 운영 응답<br>(약 97%)</p></div><div class="card stat"><div class="n"><span class="cnt" data-to="70">0</span><small>교 내외</small></div><p>성장·인증학교 규모(계획)</p></div><div class="card stat"><div class="n"><span class="cnt" data-to="600">0</span><small>만 원</small></div><p>학교 안 전학공 예산 상한(예정)</p></div></div></div>
</div></section>

<section class="blk"><div class="wrap"><div class="eyebrow">AT A GLANCE</div><h2 class="h">한눈에 보는 함께하는 도전학교</h2><p class="lead">비전에서 지원까지, 설명회 전체를 한 장에 담았습니다. 칸을 누르면 그 부분 정리로 갑니다.</p>
<div class="grid" style="gap:12px">
<div class="card"><span class="tag">비전</span> <b>살아가는 힘을 키우는 전북교육</b><p>정책의 출발점: 살아가는 힘을 키우는 학교 교육과정</p></div>
<div class="grid g2"><a class="card" href="#/why"><span class="tag">개념</span><p>교육공동체의 신뢰와 자율성을 기반으로 학교 교육과정을 운영하여, 살아가는 힘을 갖춘 글로컬 시민을 키우는 학교</p></a><a class="card" href="#/why"><span class="tag">목표 · 실천 방향</span><p><b>자율과 도전으로 모두가 빛나는 학교</b><br>교육과정 다양화 · 지역화 · 특성화</p></a></div>
<div class="grid g3"><a class="card" href="#/plc"><span class="tag o">주요 내용 ①</span><h3>학교 협력 문화 구축</h3><p>전문적 학습공동체 · 민주적 자치공동체</p></a><a class="card" href="#/what"><span class="tag o">주요 내용 ②</span><h3>수업 · 평가 내실화</h3><p>성장지향 수업 · 성장지향 평가</p></a><a class="card" href="#/what"><span class="tag o">주요 내용 ③</span><h3>학교 도전 교육과정</h3><p>학교가 고른 자율 주제 · 교과 반영 필수</p></a></div>
<div class="grid g2"><a class="card" href="#/what"><span class="tag g">운영 형태</span><p><b>학교형</b> 전교생·전 교원 / <b>학년형</b> 일부 학년·일부 교원 / <b>교과형</b> 전체(일부) 학년·일부 교원</p></a><a class="card" href="#/path"><span class="tag g">운영 구분</span><p><b>도전학교</b> 신청한 모든 학교 / <b>성장학교</b> 심사·2년 / <b>인증학교</b> 심사·3년</p></a></div>
<a class="card" href="#/support"><span class="tag">지원(예정)</span><p>모든 학교: 학교 안 전학공 운영 예산 · 성장학교: 운영비·기관 포상·인사 지원 · 인증학교: 성장학교 지원 + 해외 연수</p></a></div></div></section>

<section class="blk" style="background:#fff"><div class="wrap"><div class="eyebrow">KEY DATES</div><h2 class="h">꼭 기억할 날짜</h2><p class="lead">운영 신청은 2026. 12. 3.(목)부터 12. 10.(목)까지입니다. 2027년 일정은 [예정]입니다.</p>
<div class="tl"><div class="it"><div class="d">12. 1.(화)</div><p>운영 신청 안내 공문 시행(미래교육과-19589) · 설명회 자료 함께 발송</p></div>
<div class="it hot"><div class="d">12. 3.(목) ~ 12. 10.(목)</div><p>운영 신청 — 교육행정데이터통합관리에 서식 입력과 파일 제출</p></div>
<div class="it"><div class="d">12. 18.(금)</div><p>결과 안내 — 해당 학교만 공문으로</p></div>
<div class="it"><div class="d">2027. 3.</div><p>도전학교 운영 시작 [예정]</p></div>
<div class="it"><div class="d">2027. 7. → 8.</div><p>심사 신청(희망 학교) → 심사·선정 [예정]</p></div>
<div class="it"><div class="d">2027. 9.</div><p>도전·성장·인증학교 안내 [예정]</p></div></div></div></section>

<section class="blk"><div class="wrap"><div class="eyebrow">FOLLOW THE SESSION</div><h2 class="h">설명회 흐름 따라가기</h2><p class="lead">발표 순서 그대로입니다. 카드를 누르면 그 부분 정리로 갑니다.</p>
<div class="grid g3">
${[['why','도입 · 정책 배경','예측 불가한 시대, 아이들에게 필요한 힘은?','살아가는 힘 · 실천 방향 · 개념과 목표'],['what','개요 · 주요 내용','새 프로그램이 아니라 학교가 가진 강점으로','세 영역 · 운영 형태 · 도전 교육과정 방침'],['plc','영역 ① · 협력 문화','97%가 운영한다지만, 월 1회 연수는 전학공이 아닙니다','설문 결과 · 전학공 vs 동아리 · 자치공동체'],['path','운영 구분 · 심사','도전·성장·인증은 등급이 아닙니다','시나리오 · 평가지표(안) 6영역 20세부'],['support','지원 · 절차','모든 학교에 학교 안 전학공 운영 예산','지원 사항 · 추진 절차 · 행정사항']].map(([k,t,h,s],i)=>`<a class="card" href="#/${k}"><span class="tag o">${i+1}부 · ${t}</span><h3>${h}</h3><p>${s}</p></a>`).join('')}
<a class="card" href="#/lab" style="border-color:var(--orange)"><span class="tag o">직접 해 보기 · 5단계</span><h3>우리 학교 도전 설계</h3><p>예산 셈 · 운영 형태 · 주제 점검 · 2027 경로 · 신청서 초안</p></a></div></div></section>

<section class="blk" id="big5" style="background:#fff"><div class="wrap"><div class="eyebrow">TODAY'S BIG 5</div><h2 class="h">오늘의 핵심 5</h2><p class="lead">설명회를 가로질러 꼭 가져가야 할 메시지입니다. 카드를 누르면 자세한 내용이 펼쳐집니다.</p>
<div class="grid big5">
${[['‘살아가는 힘을 키우는 학교 교육과정’에서 출발한다','단단한 배움으로 실력을 쌓고, 거침없는 도전으로 자기 삶의 길을 열며, 따뜻한 마음으로 이웃·지역과 상생하는 힘. 교육과정 다양화·지역화·특성화는 따로가 아니라 하나로 이어진 원리입니다.','why'],
['새 과제를 얹지 않는다 — 학교가 가진 강점으로 도전한다','교과 반영은 필수, 일회성 행사 위주와 외부 프로그램 나열식 운영은 지양합니다. 도전 주제는 학교가 자율로 고릅니다.','what'],
['도전 · 성장 · 인증은 등급이 아니라 출발점과 속도의 존중','신청하면 모두 도전학교. 심사는 원하는 학교만 7월에 신청하고, 결과에 따라 성장학교(2년, 매년 재신청 가능) 또는 인증학교(3년 운영)가 됩니다.','path'],
['전학공은 연수가 아니다 — 공동 연구 · 실천 · 성찰','출발점은 “우리 학생에게 지금 필요한 배움은 무엇인가?”라는 공동의 질문. 함께 연구하고 교육활동에 적용한 뒤 결과를 성찰하는 것이 핵심입니다.','plc'],
['모든 학교의 도전을 지원한다','도전학교 신청과 상관없이 모든 학교에 학교 안 전학공 운영 예산(학교당 100만 원 + 교원당 10만 원, 상한 600만 원, 예정). 운영 신청은 12. 3.(목) ~ 12. 10.(목)입니다.','support']].map(([t,b,k])=>`<div class="card" tabindex="0" role="button"><h3>${t}</h3><div class="more"><p>${b}</p><p style="margin-top:8px"><a href="#/${k}" style="color:var(--orange);font-weight:800">근거가 된 정리 보기 →</a></p></div><p class="hint" style="font-size:13px">눌러서 펼치기</p></div>`).join('')}
</div></div></section>`;

pages.why=()=>head('why','01 왜, 도전학교인가',TITLES.why,'정답을 맞히는 능력보다 변화에 주체적으로 대응하는 힘')+key([
'학교 교육과정에 과감하고 도전적인 자율성과 유연성이 요구된다 (배경)','새 비전은 <b>살아가는 힘을 키우는 전북교육</b>, 출발점은 학교 교육과정','살아가는 힘 = 단단한 배움 + 거침없는 도전 + 따뜻한 마음','실천 방향은 교육과정 <b>다양화 · 지역화 · 특성화</b> — 서로 이어진 하나의 원리','목표: 자율과 도전으로 모두가 빛나는 학교'])+`
<section class="blk"><div class="wrap">
<p class="slidetag">발표 화면 다시 그림 · 배경과 비전</p>
<div class="slide"><span class="st">배경</span><div class="pane">학교 교육과정의 과감하고 도전적인 자율성과 유연성이 요구됨</div><br><span class="st">비전</span><div class="pane" style="text-align:center">살아가는 힘을 키우는 전북교육</div><br><span class="st">출발점</span><div class="pane" style="text-align:center">살아가는 힘을 키우는 <span style="font-size:1.15em">학교 교육과정</span></div></div>

<h2 class="h" style="margin-top:50px">살아가는 힘이란?</h2><p class="lead">세 요소를 눌러 보세요.</p>
<div class="tabs" data-tabs>${['단단한 배움','거침없는 도전','따뜻한 마음'].map((t,i)=>`<button class="${i?'':'on'}" data-t="${i}">${t}</button>`).join('')}</div>
<div class="panel on" data-p="0"><div class="card"><h3>단단한 배움으로 실력을 쌓고</h3><p>학력을 넘어 실력으로! 교과 학습을 바탕으로 한 탄탄한 실력이 출발점입니다.</p></div></div>
<div class="panel" data-p="1"><div class="card"><h3>거침없는 도전으로 자기 삶의 길을 열며</h3><p>학생 개개인의 진로·진학과 연계한 교육과정(특성화)으로 스스로 길을 엽니다.</p></div></div>
<div class="panel" data-p="2"><div class="card"><h3>따뜻한 마음으로 이웃 · 지역과 상생하는 힘</h3><p>지역과 연계된 배움을 경험하는 교육과정(지역화)으로 이웃·지역과 함께 성장합니다.</p></div></div>

<h2 class="h" style="margin-top:50px">실천 방향 — 하나로 이어진 세 갈래</h2><p class="lead">다양화 → 지역화 → 특성화 → 다시 다양화. 세 칸을 눌러 보세요.</p>
<div class="cycle" data-cycle>${[['다양화','학교마다 서로 다른 특색 있는 교육과정을 운영'],['지역화','지역과 연계된 배움을 경험하도록 교육과정을 운영'],['특성화','학생 개개인의 진로·진학과 연계한 교육과정을 운영']].map(([a,b],i)=>`<button class="cyc ${i?'':'on'}" data-d="${b}">${a}</button>`).join('')}</div>
<div class="cycd" id="cycd">학교마다 서로 다른 특색 있는 교육과정을 운영</div>

<h2 class="h" style="margin-top:50px">개념 · 목적 · 목표</h2>
<div class="grid g3"><div class="card"><span class="tag">개념</span><p>교육공동체의 신뢰와 자율성을 기반으로 학교 교육과정을 운영하여 <b>살아가는 힘을 갖춘 글로컬 시민</b>을 키우는 학교</p><p class="note">글로컬 시민: 지역의 정체성과 공동체 가치를 바탕으로 지속 가능한 미래를 위해 지역과 세계에서 책임 있게 행동하는 시민</p></div>
<div class="card"><span class="tag o">목적</span><p>① 교육과정·수업·평가의 질적 성장 → 학생의 배움과 성장을 도모<br>② 학교별 특색 있는 교육과정 설계·운영 → 공교육의 다양한 모델 구축</p></div>
<div class="card"><span class="tag g">목표</span><p><b style="font-size:18px">자율과 도전으로 모두가 빛나는 학교</b></p></div></div>
${quiz('why1','“살아가는 힘”을 이루는 세 가지로 알맞은 것은?',['단단한 배움 · 거침없는 도전 · 따뜻한 마음','경쟁 · 성적 · 진학','속도 · 효율 · 통제'],0,'맞습니다. 단단한 배움으로 실력을 쌓고, 거침없는 도전으로 삶의 길을 열며, 따뜻한 마음으로 이웃·지역과 상생하는 힘입니다.')}
</div></section>`+pnav('why');

pages.what=()=>head('what','02 무엇을 하나',TITLES.what,'새 프로그램이 아니라, 학교가 가진 강점으로 교육과정을 운영합니다')+key([
'대상: 도내 국·공·사립 초·중·고 중 희망교 / 형태: 학교·학년·교과','주요 영역 세 가지: 협력 문화 · 수업·평가 · 도전 교육과정','도전학교 = 신청하는 모든 학교, 성장+인증학교 = 70교 내외(변동 가능)','도전 주제는 학교가 <b>자율 선택</b>, 교과 반영은 <b>필수</b>','일회성 행사 위주·외부 프로그램 나열식 운영은 지양'])+`
<section class="blk"><div class="wrap">
<h2 class="h">추진 개요</h2>
<div class="grid g4"><div class="card"><span class="tag">대상</span><p>도내 국·공·사립 초·중·고등학교</p></div><div class="card"><span class="tag">내용</span><p>협력문화, 수업평가, 교육과정</p></div><div class="card"><span class="tag">형태</span><p>학교, 학년, 교과</p></div><div class="card"><span class="tag">규모</span><p>도전학교 = 신청하는 모든 학교<br>성장+인증학교 = 70교 내외<br><small>학교 신청 및 인증 상황에 따라 변동 가능</small></p></div></div>

<h2 class="h" style="margin-top:50px">주요 영역</h2><p class="lead">고리처럼 이어진 세 영역입니다. 눌러서 자세히 보세요.</p>
<div class="tabs" data-tabs><button class="on" data-t="0">학교 협력 문화</button><button data-t="1">수업 · 평가</button><button data-t="2">교육과정</button></div>
<div class="panel on" data-p="0"><div class="grid g2"><div class="card"><h3>전문적 학습공동체</h3><p>교사들이 학생의 배움과 성장을 공동의 목표로 교육과정·수업·평가를 함께 연구하고 실천·성찰로 개선합니다. <a href="#/plc" style="color:var(--orange);font-weight:800">자세히 →</a></p></div><div class="card"><h3>민주적 자치공동체</h3><p>학교 교육의 주체들이 존중과 소통 속에서 자율과 책임을 바탕으로 함께 만들어가는 공동체. 전북특별자치도 학교자치 조례[조례 제05941호] 참고</p></div></div></div>
<div class="panel" data-p="1"><div class="grid g2"><div class="card"><h3>성장지향 수업</h3><p>학생의 배움과 성장을 중심으로 수업을 설계·운영 / 교사의 수업 전문성 신장과 수업 나눔 활성화 / 공동 연구와 성찰을 통해 수업 내실화를 지속</p></div><div class="card"><h3>성장지향 평가</h3><p>학생의 배움과 성장을 확인할 수 있도록 설계·운영 / 평가 결과를 학생 이해와 수업 개선에 활용 / 평가 전문성 강화를 위한 공동 연구와 협의 지속</p></div></div></div>
<div class="panel" data-p="2"><div class="card"><h3>학교 도전 교육과정 (주제: 학교 자율 선택)</h3><p>학교의 여건과 특성을 반영해 자율적으로 주제를 고르고 운영합니다. 아래 방침을 하나씩 눌러 확인해 보세요.</p></div></div>

<h2 class="h" style="margin-top:50px">학교 도전 교육과정 운영 방침</h2>
<div class="slide"><span class="st">학교도전교육과정 운영</span><div class="pane" id="policy" style="font-size:clamp(15px,2vw,19px)">
${['학교 여건과 특성을 반영한 자율적 주제 선택 운영','학교의 교육철학과 구성원의 교육적 요구에서 출발','학생의 배움과 성장을 최우선 가치로 운영','교과(필수)와 창의적 체험활동(선택)에 반영하여 운영','일회성 행사 위주, 외부 프로그램 나열식 운영 지양'].map((t,i)=>`<label class="chk ${i==4?'warn':''}" style="font-weight:700"><input type="checkbox"><span>${i==4?'✕ ':'✓ '}${t}</span></label>`).join('')}</div><p class="tiny">체크하며 우리 학교 도전을 떠올려 보세요 (저장되지 않습니다).</p></div>

<h2 class="h" style="margin-top:50px">운영 형태 — 학교형 · 학년형 · 교과형</h2>
<div class="grid g3">${[['학교형','학교 전체 공동의 비전에 기반한 교육과정 운영','전교생 대상의 과제 운영, 전 교원 참여'],['학년형','학년·학년군 교육과정 중심으로 운영','일부 학년 대상 과제 운영, 일부 교원 참여'],['교과형','교과·교과군·교과융합 교육과정 중심으로 운영','전체(일부) 학년 대상 과제 운영, 일부 교원 참여']].map(([a,b,c])=>`<div class="card"><span class="tag g">${a}</span><h3>${b}</h3><p>${c}</p></div>`).join('')}</div>
<p style="margin-top:16px"><a class="btn b2" href="#/lab">우리 학교는 어떤 형태일까? →</a></p>
${quiz('what1','도전 교육과정에서 <b>필수</b>로 반영해야 하는 것은?',['창의적 체험활동','교과(수업)','외부 프로그램'],1,'교과는 필수, 창의적 체험활동은 선택입니다. 일회성 행사 위주나 외부 프로그램 나열식 운영은 지양합니다.')}
</div></section>`+pnav('what');

pages.plc=()=>head('plc','03 전문적 학습공동체',TITLES.plc,'97%가 운영한다지만, 월 1회 연수는 전학공이 아닙니다')+key([
'전학공 = 교사들이 학생의 배움과 성장을 공동 목표로 교육과정·수업·평가를 함께 연구하는 공동체','출발점은 “우리 학생에게 지금 필요한 배움은 무엇인가?”','함께 살펴보고 → 교실에 시도 → 결과를 나누며 → 다음 실천을 찾는다','연구 주제는 교과수업에만 한정되지 않는다(생활교육·학급운영·학교문화 포함)','전학공 운영 활성화의 최우선 지원은 시간(95%)과 예산(92%)'])+`
<section class="blk"><div class="wrap">
<h2 class="h">10월 설문 결과로 본 현황</h2><p class="lead">「귀교는 학교 안 전문적 학습공동체를 운영하고 있습니까?」 설문 결과 개요입니다. 막대는 화면에 들어올 때 차오릅니다.</p>
<div class="grid g2"><div class="card"><h3>운영 여부: 약 97% (609개교)</h3>${bars([['초 (350교)',98.6],['중 (158교)',94.6],['고 (101교)',95.3]])}<h3 style="margin-top:18px">운영 형태</h3>${bars([['학교 전체형',57,'57% · 358교'],['주제 운영형',24,'24% · 151교'],['교과 연구형',6.8,'6.8% · 43교'],['학년 운영형',6.4,'6.4% · 40교'],['기타(혼합형)',2.5,'2.5% · 16교'],['학교 간 연계형',0.6,'0.6% · 4교']],'o')}</div>
<div class="card"><h3>운영 공동체 수</h3>${bars([['1개',54,'54% · 339교'],['4개 이상',21,'21% · 132교'],['3개',12,'12% · 75교'],['2개',10,'10% · 65교']])}<h3 style="margin-top:18px">운영 주기</h3>${bars([['월 1회',57,'57% · 355교'],['월 2회',17,'17% · 104교'],['매주',16,'16% · 101교'],['학기당 1~2회',6,'6% · 38교']],'o')}</div></div>
<div class="card" style="margin-top:16px"><h3>운영 활성화를 위한 지원의 중요도 <small style="font-weight:500;color:var(--mut)">(중요하다/매우 중요하다 응답률)</small></h3>${bars([['운영시간 확보',95],['운영예산 확보',92],['우수사례 공유',61],['교사연수',60],['네트워크',44],['자료개발',43]])}</div>

<h2 class="h" style="margin-top:50px">전학공이 뭐가 다른가요? — 책자 Q&A에서</h2><p class="lead">설명회에서 인용한 질문입니다. 눌러서 답을 확인하세요.</p>
${acc('전문적 학습공동체와 교사 동아리는 무엇이 다른가요?','교사들이 함께 배우고 소통한다는 점은 같습니다. 다만 전문적 학습공동체는 학생에게 필요한 변화나 교실에서 마주한 교육적 문제를 함께 풀어가는 데 초점을 둡니다. <b>함께 살펴본 내용을 교육활동에 시도해 보고, 그 결과를 다시 나누며 다음 실천을 찾아간다</b>는 점에서 관심이나 취미를 중심으로 하는 동아리와 차이가 있습니다.')}
${acc('전문적 학습공동체와 동학년 협의회는 무엇이 다른가요?','동학년 협의회에서는 일정 조정, 업무 전달, 학생생활 등 여러 이야기를 다룰 수 있습니다. 그중 학생의 배움이나 교육활동과 관련된 한 가지 고민을 골라 일정 기간 함께 살펴보고, 각 교실에서 시도한 뒤 변화와 어려움을 다시 나눈다면 전학공의 성격을 갖게 됩니다. <b>명칭보다 모임에서 실제로 무엇을 함께 배우고 있는지가 중요합니다.</b>')}
${acc('전문적 학습공동체에서는 어떤 내용을 연구 주제로 삼을 수 있나요?','교과수업에만 한정되지 않습니다. 교육과정, 수업, 평가, 학생 참여, 기초학력, 에듀테크 활용뿐 아니라 학생 생활교육, 학급운영, 학교문화 등 함께 고민하고 개선할 과제를 주제로 삼을 수 있습니다. 다만 관심사를 공유하거나 어려움을 나누는 데 그치지 않고, <b>공동의 문제를 함께 연구하고 교육활동에 적용한 뒤 그 결과를 성찰</b>하여 학생의 배움과 교사의 전문성 향상으로 이어가는 것이 중요합니다.')}

<h2 class="h" style="margin-top:50px">전학공의 개념 세 문단</h2>
<div class="grid g3"><div class="card"><span class="tag">①</span><p>교사들이 학생의 배움과 성장을 공동의 목표로 삼아 교육과정·수업·평가를 함께 연구하고, 실천과 성찰을 통해 교육활동을 지속적으로 개선해 가는 공동체. 교사 개인의 배움을 학교 전체의 성장으로 연결하는 기반입니다.</p></div><div class="card"><span class="tag">②</span><p>출발점은 “우리 학생에게 지금 필요한 배움은 무엇인가?”. 성취기준과 학생의 말·활동·과제·평가 결과를 함께 살펴 수업을 계획하고, 학생의 반응으로 다음 수업을 조정합니다.</p></div><div class="card"><span class="tag">③</span><p>서로를 존중하고 신뢰하는 관계 위에서 이루어집니다. 수업 공개에서도 교사의 수업을 평가하기보다 학생의 배움을 함께 살펴 개선 방향을 찾는 데 집중합니다.</p></div></div>

<h2 class="h" style="margin-top:50px">민주적 자치공동체</h2>
<div class="slide"><span class="st">학교자치조례</span><div class="pane">[목적] 학교 교육의 주체들에게 학교 운영에 참여할 수 있는 권리와 권한을 보장함으로써 민주적인 학교 공동체 실현과 건강한 배움과 성장의 학교문화를 조성<div class="tiny">* 전북특별자치도 학교자치 조례[조례 제05941호]</div></div></div>

<h2 class="h" style="margin-top:50px">배부 책자 「같이의 가치, 배움 ON」 목차</h2><p class="lead">전문적 학습공동체 실천 가이드(2026. 11. 30. 발행). 학교별 2권 배부, 초 7학급·중등 4학급 이상 학교는 12월 중순 교육지원청 문서로 추가 배부합니다.</p>
<div class="grid g3">${[['Ⅰ 개요','전학공의 개념 · 실천 배경과 필요성 · 함께 만들어 갈 변화'],['Ⅱ 운영하기','한해살이 · 단계별 운영 · 공통 유의사항'],['Ⅲ 구성하기','학교 전체형 · 학년 운영형 · 교과 연구형 · 주제 운영형 · 학교 간 연계형'],['Ⅳ 실천하기','초등 사례 · 중등 사례'],['Ⅴ Q&A','전학공의 구성 · 운영 · 행정사항'],['Ⅵ 참고자료','참고자료']].map(([a,b])=>`<div class="card"><span class="tag">${a}</span><p>${b}</p></div>`).join('')}</div>
${quiz('plc1','우리 학교가 월 1회 교무회의 시간에 연수를 듣고 있다면, 이것은?',['곧바로 전문적 학습공동체다','공동 연구·실천·성찰이 없다면 전학공이라 보기 어렵다','교사 동아리와 같다'],1,'전학공은 연수가 아닙니다. 명칭보다 모임에서 실제로 무엇을 함께 배우고, 교실에 적용해 결과를 성찰하는지가 중요합니다.')}
</div></section>`+pnav('plc');

pages.path=()=>head('path','04 도전 · 성장 · 인증',TITLES.path,'도전·성장·인증은 등급이 아니라, 학교마다 다른 출발점을 존중하는 구분')+key([
'신청하는 모든 학교는 <b>도전학교</b>','심사는 희망 학교만 신청 — 인증 기준 도달 → 인증학교, 일부 미도달 → 성장학교, 미도달 → 도전학교','성장학교는 2년 운영(매년 심사 신청 가능, 2년 후 재심사), 인증학교는 3년 운영(3년 후 재심사)','심사주체는 교육과정평가센터, 평가지표(안)은 6개 평가 영역·20개 세부 영역','심사는 2027년 7월 신청 → 8월 심사·선정 → 9월 안내 [예정]'])+`
<section class="blk"><div class="wrap">
<h2 class="h">시나리오로 따라가 보기</h2><p class="lead">출발 위치와 심사 결과를 골라 보세요. 학교의 다음 모습이 그려집니다.</p>
<div class="field"><label>지금 우리 학교는</label><div class="chips" id="scStart">${[['d','도전학교'],['g','성장학교'],['c','인증학교']].map(([k,t],i)=>`<button data-k="${k}" class="${i?'':'on'}">${t}</button>`).join('')}</div></div>
<div class="field"><label>심사 결과(가정)</label><div class="chips" id="scRes"><button data-k="full" class="on">인증 기준 도달</button><button data-k="part">인증 기준 일부 미도달</button><button data-k="none">인증 기준 미도달</button></div></div>
<div class="sc" id="scOut"></div><div class="note" id="scNote"></div>

<h2 class="h" style="margin-top:50px">세 가지 운영 구분</h2>
<div class="grid g3"><div class="card"><span class="tag">도전학교</span><p>신청하는 모든 학교. 교육활동 운영비는 별도 지원 없음(모든 학교 대상 학교 안 전학공 운영 예산은 지원). 희망 시 심사 신청.</p></div><div class="card"><span class="tag o">성장학교 · 2년 운영</span><p>매년 심사 신청 가능, 2년 후 재심사. 일부 미도달 시 성장학교 유지, 미도달 시 도전학교로.</p></div><div class="card"><span class="tag g">인증학교 · 3년 운영</span><p>3년 후 재심사. 도달 시 인증학교 유지, 일부 미도달 시 성장학교, 미도달 시 도전학교.</p></div></div>

<h2 class="h" style="margin-top:50px">심사 개요와 평가지표(안)</h2><p class="lead">심사주체: 교육과정평가센터 · 평가지표는 정책연구로 개발 중인 <b>6개 평가 영역, 20개 세부 영역(안)</b>입니다. 세부 영역 수 = 문화 8 + 수업·평가 6 + 과정 6.</p>
<div class="tw"><table><tr><th>평가 영역</th><th>구분</th><th>세부 영역</th><th>평가지표</th></tr>
<tr><td class="grp" rowspan="8">학교협력문화 구축 [문화]</td><td rowspan="3"><b>1. 전문적 학습공동체</b></td><td>[문화 1-1] 전문적학습공동체 구성·운영</td><td><span class="chip">문화 1-1-1</span></td></tr><tr><td>[문화 1-2] 공동 연구의 실천·성찰</td><td><span class="chip">문화 1-1-2</span></td></tr><tr><td>[문화 1-3] 전문적학습공동체 운영 지원</td><td><span class="chip">문화 1-1-3</span></td></tr>
<tr><td rowspan="5"><b>2. 민주적 자치공동체</b></td><td>[문화 2-1] 공동 비전 형성</td><td><span class="chip">문화 2-1-1</span></td></tr><tr><td>[문화 2-2] 교(직)원의 의사결정 참여</td><td><span class="chip">문화 2-2-1</span></td></tr><tr><td>[문화 2-3] 학생 자치 활성화</td><td><span class="chip">문화 2-3-1</span></td></tr><tr><td>[문화 2-4] 학부모의 참여와 협력</td><td><span class="chip">문화 2-4-1</span></td></tr><tr><td>[문화 2-5] 지역사회의 참여와 협력</td><td><span class="chip">문화 2-5-1</span></td></tr>
<tr><td class="grp" rowspan="6">수업·평가 내실화 [수평]</td><td rowspan="3"><b>1. 성장지향 수업</b></td><td>[수평 1-1] 수업 설계·운영</td><td><span class="chip">수평 1-1-1</span><span class="chip">수평 1-1-2</span></td></tr><tr><td>[수평 1-2] 수업 전문성 강화</td><td><span class="chip">수평 1-2-1</span><span class="chip">1-2-2</span><span class="chip">1-2-3</span><span class="chip">1-2-4</span></td></tr><tr><td>[수평 1-3] 수업 내실화</td><td><span class="chip">수평 1-3-1</span></td></tr>
<tr><td rowspan="3"><b>2. 성장지향 평가</b></td><td>[수평 2-1] 평가 설계·실행</td><td><span class="chip">수평 2-1-1</span><span class="chip">2-1-2</span><span class="chip">2-1-3</span></td></tr><tr><td>[수평 2-2] 평가 전문성 강화</td><td><span class="chip">수평 2-2-1</span><span class="chip">2-2-2</span><span class="chip">2-2-3</span></td></tr><tr><td>[수평 2-3] 평가 내실화</td><td><span class="chip">수평 2-3-1</span></td></tr>
<tr><td class="grp" rowspan="6">학교도전 교육과정 운영 [과정]</td><td rowspan="2"><b>1. 교육과정 설계</b></td><td>[과정 1-1] 요구 및 여건 분석</td><td><span class="chip">과정 1-1-1</span><span class="chip">1-1-2</span></td></tr><tr><td>[과정 1-2] 주제 선정 및 계획 수립</td><td><span class="chip">과정 1-2-1</span><span class="chip">1-2-2</span></td></tr>
<tr><td rowspan="4"><b>2. 교육과정 운영</b></td><td>[과정 2-1] 교육과정의 지역화</td><td><span class="chip">과정 2-1-1</span><span class="chip">2-1-2</span></td></tr><tr><td>[과정 2-2] 교육과정의 특성화</td><td><span class="chip">과정 2-2-1</span><span class="chip">2-2-2</span></td></tr><tr><td>[과정 2-3] 교육과정 연계성</td><td><span class="chip">과정 2-3-1</span><span class="chip">2-3-2</span></td></tr><tr><td>[과정 2-4] 성과 분석 및 환류</td><td><span class="chip">과정 2-4-1</span></td></tr></table></div>
<p class="note">평가지표(안)은 발표 화면의 표를 옮겨 적은 것입니다. 최종 지표와 주제·방법에 따라 쓰이는 지표는 달라질 수 있으니 공식 보고서·공문으로 확인하세요.</p>
${quiz('path1','도전·성장·인증학교에 대한 설명으로 맞는 것은?',['인증 → 성장 → 도전 순의 등급이다','학교마다 다른 출발점과 속도를 존중하는 구분이다','도전학교는 심사를 받은 학교만 될 수 있다'],1,'등급이 아닙니다. 신청하는 모든 학교가 도전학교이며, 심사는 희망 학교만 신청합니다.')}
</div></section>`+pnav('path');

pages.support=()=>head('support','05 지원과 일정',TITLES.support,'묻지도 따지지도 않고, 모든 학교에 학교 안 전학공 운영 예산')+key([
'모든 학교: 학교 안 전학공 운영 예산 — 학교당 100만 원 + 교원당 10만 원, 상한 600만 원(예정)','교원 1인 사용 금액이 아님 / 학교통합교부사업, 폐교·휴교 제외','도전학교는 교육활동 운영비 별도 지원 없음','성장학교: 운영비·기관 포상·인사 지원 / 인증학교: 거기에 해외 연수 [예정]','신청: 2026. 12. 3.(목) ~ 12. 10.(목), 교육행정데이터통합관리 / 결과 안내 12. 18.(금)'])+`
<section class="blk"><div class="wrap">
<h2 class="h">지원 사항 [예정]</h2>
<div class="tw"><table><tr><th>구분</th><th>지원 내용</th></tr><tr><td class="grp">모든 학교</td><td>학교 안 전문적 학습공동체 운영 예산 — 학교당 100만 원 + 교원당 10만 원(2026. 4. 1.자 교육행정자료 기준), 상한 600만 원. 학교통합교부사업, 폐교·휴교 제외. 유의: 교원 1인 사용 금액 아님</td></tr><tr><td class="grp">도전학교</td><td>교육활동 운영비 별도 지원 없음</td></tr><tr><td class="grp">성장학교</td><td>교육활동 운영비, 기관 포상, 인사 지원</td></tr><tr><td class="grp">인증학교</td><td>교육활동 운영비, 기관 포상, 인사 지원, 해외 연수</td></tr></table></div>
<div class="card" style="margin-top:18px"><h3>빠른 예산 셈</h3><div class="field"><label>교원 수 <small>(2026. 4. 1.자 교육행정자료 기준)</small></label><input type="number" id="qb" min="0" max="300" value="20"></div><div class="result" style="margin:0"><div class="big" id="qbo">300만 원</div><p id="qbd">100만 원 + 10만 원 × 20명 = 300만 원</p></div><p class="note">더 자세한 계산은 ‘우리 학교 도전 설계’ 1단계에서 할 수 있습니다.</p></div>

<h2 class="h" style="margin-top:50px">추진 절차</h2>
<div class="tl"><div class="it"><div class="d">2026년 하반기</div><p>운영 계획 설명회 → 운영 신청 → 도전학교 확정 안내</p></div><div class="it hot"><div class="d">2027. 3월 [예정]</div><p>도전학교 운영</p></div><div class="it"><div class="d">2027. 7월 [예정]</div><p>심사 신청 — 희망 학교</p></div><div class="it"><div class="d">2027. 8월 [예정]</div><p>심사·선정</p></div><div class="it"><div class="d">2027. 9월 [예정]</div><p>안내 — 도전·성장·인증학교</p></div></div>

<h2 class="h" style="margin-top:50px">행정사항</h2>
<div class="grid g2"><div class="card"><span class="tag o">함께하는 도전학교</span><p><b>내용</b> 함께하는 도전학교 운영 신청<br><b>기한</b> 2026. 12. 3.(목) ~ 12. 10.(목)<br><b>방법</b> 교육행정데이터통합관리(서식입력, 파일제출)<br><b>결과 안내</b> 2026. 12. 18.(금) 공문(해당 학교만)</p></div><div class="card"><span class="tag">학교 안 전문적 학습공동체</span><p><b>교육과정 세움주간 연계</b> — 2027 학교 안 전문적 학습공동체 구성 계획<br><b>기타 안내</b> 지원자료(전문적 학습공동체 실천 가이드) 보급, 추가 배부 대상(초 7학급, 중등 4학급 이상) 교육지원청 문서 배부(12월 중순)</p></div></div>
<div class="note">안내 공문: 「[중요 안내] 함께하는 도전학교 운영 신청」 (미래교육과-19589, 2026. 12. 1.) — 붙임 1. 운영 신청서식 1부, 2. 설명회 자료 1부. 신청서식은 ‘우리 학교 도전 설계’ 5단계에서 초안을 연습해 볼 수 있습니다.</div>
${quiz('sup1','도전학교로 신청한 학교만 학교 안 전학공 운영 예산을 받을 수 있다?',['그렇다','아니다 — 신청과 상관없이 모든 학교가 대상이다'],1,'맞습니다. 도전학교 신청 여부와 상관없이 모든 학교에 지원할 예정입니다(학교통합교부사업, 폐교·휴교 제외).')}
</div></section>`+pnav('support');

/* ---------- lab ---------- */
const LAB_DEFAULT={step:1,level:'고등학교',teachers:20,classes:20,closing:false,q1:null,q2:null,q3:null,topic:'',acts:'',pr:[false,false,false,false,false,false,false,false,false],path:null,res:null,
 f:{name:'',type:'공립',school:'',mgr:'',staff:'',stu:'',plan:''}};
pages.lab=()=>`${head('lab','직접 해 보기 · 5단계 · 약 10분','우리 학교 도전 설계','예산 셈부터 신청서 초안까지, 담당자가 되어 한 바퀴')}<section class="blk"><div class="wrap"><div class="note noprint" style="margin:0 0 22px">설명회에서 안내한 기준으로 우리 학교 상황을 넣어 보는 <b>연습 화면</b>입니다. 금액·일정은 [예정]이며, 실제 신청은 공문의 서식과 교육행정데이터통합관리(2026. 12. 3.~12. 10.)로 합니다. 입력 내용은 이 브라우저에만 저장됩니다.</div><div id="lab"></div></div></section>`;

function initLab(){
  const S=Object.assign({},LAB_DEFAULT,store.get('lab',{})); S.f=Object.assign({},LAB_DEFAULT.f,S.f||{}); S.pr=S.pr&&S.pr.length==9?S.pr:LAB_DEFAULT.pr.slice();
  const save=()=>store.set('lab',S);
  const budget=()=>S.closing?0:Math.min(600,100+10*S.teachers);
  const forms={1:'학교형',2:'학년형',3:'교과형'};
  function formType(){ if(S.q1===null)return null; if(S.q1==0)return '학교형'; if(S.q1==1)return '학년형'; return '교과형'; }
  const root=$('#lab');
  const steps=['규모와 예산','운영 형태','주제 점검','2027 경로','신청서 초안'];
  function render(){
    const st=S.step;
    let h=`<div class="stepper noprint">${steps.map((t,i)=>`<button data-s="${i+1}" class="${st==i+1?'on':''}"><b>${i+1}</b>${t}</button>`).join('')}</div>`;
    if(st==1){
      const b=budget(),extra=(S.level=='초등학교'&&S.classes>=7)||(S.level!='초등학교'&&S.classes>=4);
      h+=`<div class="card"><h3>1 · 우리 학교 규모와 학교 안 전학공 운영 예산(예정)</h3><p>도전학교 신청과 상관없이 모든 학교에 지원하는 예산입니다.</p>
      <div class="field"><label>학교급</label><div class="seg" data-k="level">${['초등학교','중학교','고등학교'].map(l=>`<button class="${S.level==l?'on':''}" data-v="${l}">${l}</button>`).join('')}</div></div>
      <div class="field"><label>교원 수 <small>2026. 4. 1.자 교육행정자료 기준</small></label><div class="num"><button data-n="teachers" data-d="-1">−</button><input type="number" min="0" max="300" id="inT" value="${S.teachers}"><button data-n="teachers" data-d="1">+</button></div></div>
      <div class="field"><label>학급 수 <small>일반 학급 기준 — 책자 추가 배부 확인용</small></label><div class="num"><button data-n="classes" data-d="-1">−</button><input type="number" min="0" max="200" id="inC" value="${S.classes}"><button data-n="classes" data-d="1">+</button></div></div>
      <label class="chk ${S.closing?'on':''}"><input type="checkbox" id="inX" ${S.closing?'checked':''}><span>폐교·휴교 예정 학교</span></label>
      <div class="result"><p>학교 안 전학공 운영 예산(예정)</p><div class="big">${b}만 원</div><p>${S.closing?'폐교·휴교 학교는 제외됩니다.':`100만 원 + 10만 원 × ${S.teachers}명 = ${100+10*S.teachers}만 원${100+10*S.teachers>600?' → 상한 600만 원 적용':''}`}</p><div class="meter"><i style="width:${b/6}%"></i></div><p>상한 600만 원(교원 50명부터) · 교부 3월, 학교통합교부</p></div>
      <div class="note"><b>책자</b> ${extra?`${S.level} ${S.classes}학급 → <b>추가 배부 대상</b>입니다(초 7학급·중등 4학급 이상, 12월 중순 교육지원청 문서 배부).`:'기본 2권(교장·교감용 1권, 선생님용 1권)이 배부됩니다. 초 7학급·중등 4학급 이상이면 추가 배부 대상입니다.'}<br><b>쓰임</b> 모두 학교 안 전문적 학습공동체 운영에 — 교원당 10만 원은 규모를 셈하는 기준일 뿐 교원 1인 사용 금액이 아닙니다.<br><b>전제</b> 예산 확보를 전제로 한 [예정] 금액입니다.</div></div>`;
    }
    if(st==2){
      const ft=formType();
      h+=`<div class="card"><h3>2 · 우리 학교 운영 형태 찾기</h3><p>세 가지를 고르면 학교형 · 학년형 · 교과형 가운데 가까운 형태를 알려 드립니다.</p>
      ${[['① 도전 과제의 중심이 되는 교육과정은?','q1',['학교 전체 공동의 비전','학년 · 학년군 교육과정','교과 · 교과군 · 교과융합 교육과정']],['② 과제의 대상 학생은?','q2',['전교생','일부 학년']],['③ 참여하는 교원은?','q3',['전 교원','일부 교원']]].map(([t,k,o])=>`<div class="field"><label>${t}</label><div class="seg" data-k="${k}">${o.map((x,i)=>`<button data-v="${i}" class="${S[k]===i?'on':''}">${x}</button>`).join('')}</div></div>`).join('')}
      <div class="grid g3">${[['학교형','학교 전체 공동의 비전에 기반한 교육과정 운영','전교생 대상의 과제 운영, 전 교원 참여'],['학년형','학년·학년군 교육과정 중심으로 운영','일부 학년 대상 과제 운영, 일부 교원 참여'],['교과형','교과·교과군·교과융합 교육과정 중심으로 운영','전체(일부) 학년 대상 과제 운영, 일부 교원 참여']].map(([a,b,c])=>`<div class="card ${ft==a?'sel':''}" style="${ft==a?'border-color:var(--orange);border-width:2px':''}"><span class="tag ${ft==a?'o':''}">${a}${ft==a?' ← 가까운 형태':''}</span><h3 style="font-size:15px">${b}</h3><p>${c}</p></div>`).join('')}</div>
      <p class="note" style="margin-top:14px">${ft?`<b>${ft}</b>가 가장 가깝습니다. 5단계 신청서에 ‘${ft}’로 표시됩니다.`:'①을 고르면 가까운 형태가 표시됩니다.'} ${(S.q1===0&&(S.q2===1||S.q3===1))?'<br>※ 학교형은 전교생·전 교원 참여가 기본입니다. 일부만 참여한다면 학년형·교과형이 더 맞을 수 있어요.':''}<br>헷갈리지 마세요: 이 운영 형태는 <b>도전 교육과정의 범위</b>입니다. 학교 안 전학공을 꾸리는 방식(학교 전체형·학년 운영형·교과 연구형·주제 운영형·학교 간 연계형)은 책자 Ⅲ장의 다른 구분입니다.</p></div>`;
    }
    if(st==3){
      const P=[['원칙','학교 여건과 특성을 반영해 우리 학교가 고른 주제다'],['원칙','학교의 교육철학과 구성원의 교육적 요구에서 출발했다'],['원칙','학생의 배움과 성장을 최우선 가치로 두었다'],['필수','교과(수업)에 반영했다'],['지양','일회성 행사 위주가 아니다'],['지양','외부 프로그램을 늘어놓는 운영이 아니다 (교육의 외주화 경계)'],['선택','지역과 연계한 배움이 있다 (지역화)'],['선택','학생의 진로·진학과 이어진다 (특성화)'],['선택','학부모·지역사회와 함께하는 과제다']];
      const n=S.pr.filter(Boolean).length,must=S.pr[3];
      h+=`<div class="card"><h3>3 · 도전 주제 점검</h3><p>도전 주제와 해 보려는 교육활동을 적고 원칙으로 점검합니다. 적은 내용은 5단계 신청서 초안에 그대로 옮겨집니다.</p>
      <div class="field"><label>도전 주제</label><input type="text" id="inTopic" value="${esc(S.topic)}" placeholder="예) 우리 지역 이야기로 키우는 문제해결력"></div>
      <div class="field"><label>해 보려는 교육활동 <small>개조식, 줄마다 하나</small></label><textarea id="inActs" placeholder="- 교과 연계 프로젝트 수업 운영&#10;- 지역 기관과 연계한 탐구 활동">${esc(S.acts)}</textarea></div>
      <div class="field"><label>점검 (${n}/9)</label>${P.map(([t,x],i)=>`<label class="chk ${S.pr[i]?'on':''} ${t=='지양'?'warn':''}"><input type="checkbox" data-pr="${i}" ${S.pr[i]?'checked':''}><span><span class="tag ${t=='필수'?'o':t=='지양'?'':'g'}">${t}</span> ${x}</span></label>`).join('')}</div>
      <div class="result"><div class="meter"><i style="width:${n/9*100}%"></i></div><p>${!must?'⚠ 교과 반영은 <b>필수</b>입니다. 도전 교육과정을 교과 수업 안에서 어떻게 운영할지 먼저 정하세요.':n==9?'모든 점검을 통과했습니다! 훌륭한 도전 주제예요.':'필수 조건은 충족했어요. 남은 항목도 살펴보세요.'}</p></div>
      <h3 style="font-size:16px">우리 주제에 쓰일 수 있는 평가지표(안)</h3><p style="font-size:13px;color:var(--mut)">심사를 신청할 때 — “주제와 방법에 따라 쓰이는 지표는 일부 다를 수 있다”(설명회)</p>
      ${[['문화','전문적 학습공동체 [문화 1-1~1-3]',1],['문화','공동 비전 · 교(직)원 의사결정 · 학생 자치 [문화 2-1~2-3]',1],['문화','학부모 · 지역사회의 참여와 협력 [문화 2-4 · 2-5]',S.pr[8]?1:0.5],['수평','성장지향 수업 · 평가 [수평 1-1~2-3] — 학교평가 지표와 같음',1],['과정','요구·여건 분석, 주제 선정·계획 수립 [과정 1-1 · 1-2]',1],['과정','교육과정의 지역화 [과정 2-1]',S.pr[6]?1:0.5],['과정','교육과정의 특성화 [과정 2-2]',S.pr[7]?1:0.5],['과정','교육과정 연계성(교과 필수) · 성과 분석 및 환류 [과정 2-3 · 2-4]',1]].map(([a,b,u])=>`<div class="chk ${u==1?'on':''}" style="cursor:default"><span class="chip">${a}</span><span>${b}${u<1?' <small style="color:var(--mut)">· 해당 없으면 쓰이지 않을 수 있음</small>':''}</span></div>`).join('')}
      <p class="note">최종 지표는 정책연구 결과(공식 보고서)로 확인하세요.</p></div>`;
    }
    if(st==4){
      const sc=S.path,rs=S.res;
      let out='';
      if(sc===null)out='<p class="note">7월에 심사를 신청할지 고르면 경로가 그려집니다.</p>';
      else if(sc==='skip')out=`<div class="sc"><div class="node on">도전학교<small>2027. 3. 운영 시작</small></div><div class="node">다음 기회<small>이후 심사 신청 가능</small></div></div><p class="note">이번엔 도전학교로 다지기 — 등급이 아니라 출발점과 속도의 존중입니다. 신청 여부는 학교가 정합니다.</p>`;
      else if(rs===null)out='<p class="note">8월 심사 결과를 가정해 보세요.</p>';
      else{const m={full:['인증학교','3년 운영 · 해외 연수 등 지원(예정)'],part:['성장학교','2년 운영 · 매년 심사 신청 가능'],none:['도전학교','그대로 도전학교 — 다시 도전할 수 있음']};
        out=`<div class="sc"><div class="node">도전학교<small>2027. 3.</small></div><div class="node">심사<small>2027. 7 신청 → 8 심사</small></div><div class="node on">${m[rs][0]}<small>${m[rs][1]}</small></div></div>`;}
      h+=`<div class="card"><h3>4 · 2027년 우리 학교 경로 그려 보기</h3><p>도전학교로 운영하다가 7월에 심사를 신청할지, 신청한다면 결과가 어떻게 될지 가정해 봅니다. 셋은 등급이 아니라 출발점과 속도의 차이입니다.</p>
      <div class="field"><label>2027년 7월, 심사를 신청할까요?</label><div class="seg" data-k="path"><button data-v="skip" class="${sc==='skip'?'on':''}">이번엔 도전학교로 다지기</button><button data-v="apply" class="${sc==='apply'?'on':''}">심사를 신청한다</button></div></div>
      ${sc==='apply'?`<div class="field"><label>8월 심사 결과를 가정해 보세요</label><div class="seg" data-k="res">${[['full','인증 기준 도달'],['part','인증 기준 일부 미도달'],['none','인증 기준 미도달']].map(([v,t])=>`<button data-v="${v}" class="${rs===v?'on':''}">${t}</button>`).join('')}</div></div>`:''}
      <h3 style="font-size:16px;margin:14px 0 8px">우리 학교의 다음 모습(가정)</h3>${out}
      <div class="tl" style="margin-top:18px"><div class="it hot"><div class="d">2026. 12. 3.~10.</div><p>운영 신청</p></div><div class="it"><div class="d">12. 18.까지</div><p>도전학교 확정 안내</p></div><div class="it"><div class="d">2027. 3.</div><p>도전학교 운영 시작</p></div></div>
      <p class="note">함께 받는 것: 학교 안 전학공 운영 예산 ${budget()}만 원(예정, 1단계 기준)</p></div>`;
    }
    if(st==5){
      const ft=formType(),f=S.f,mark=t=>ft==t?'○':'';
      h+=`<div class="card noprint"><h3>5 · 신청서 초안 써 보기 — [서식 1] A4 한 장</h3><p>앞 단계에서 고른 운영 형태 · 도전 주제 · 교육활동이 미리 들어가 있습니다. 나머지 칸을 채우고 인쇄하거나 글자로 복사해 협의에 쓰세요. 실제 신청은 공문의 서식 파일로 합니다.</p></div>
      <div class="form" id="form" style="margin-top:14px"><div style="font-size:12px">[서식 1]</div><h4>2027 함께하는 도전학교 운영 신청서</h4>
      <table><tr><th>학교명<br>(정식명칭)</th><td><input type="text" data-f="name" value="${esc(f.name)}" placeholder="학교명"></td><th>학교 설립구분</th><td>${['국립','공립','사립'].map(t=>`<label style="margin-right:10px"><input type="radio" name="typ" data-f="type" value="${t}" ${f.type==t?'checked':''}> ${t}</label>`).join('')}</td></tr>
      <tr><th>학교장(성명)</th><td><input type="text" data-f="school" value="${esc(f.school)}"></td><th>업무담당자(성명)</th><td><input type="text" data-f="mgr" value="${esc(f.mgr)}"></td></tr>
      <tr><th>학교현황<br>(명, 학급)</th><td colspan="3"><b>교원</b> ${S.teachers}명 · <b>학급수</b> ${S.classes}학급 (1단계 입력) · 교직원(일반직·기타) <input type="text" data-f="staff" value="${esc(f.staff)}" style="width:90px" placeholder="명"> · 학생수 <input type="text" data-f="stu" value="${esc(f.stu)}" style="width:100px" placeholder="명"></td></tr>
      <tr><th>선택영역<br>(택 1, ○ 표시)</th><td colspan="3" style="font-weight:800">${['학교형','학년형','교과형'].map(t=>`<span style="margin-right:26px">${t} <span style="color:#d9560f;font-size:18px">${mark(t)||'□'}</span></span>`).join('')}${ft?'':'<small style="font-weight:500;color:#999">(2단계에서 선택)</small>'}</td></tr>
      <tr><th>도전주제</th><td colspan="3">${esc(S.topic)||'<span style="color:#999">3단계에서 입력</span>'}</td></tr>
      <tr><th>운영계획<br>(요약)</th><td colspan="3"><div style="font-size:12px;color:#666;margin-bottom:4px">운영 주요 내용을 간략하게 개조식으로 작성</div><textarea data-f="plan" style="min-height:130px" placeholder="3단계에서 적은 교육활동이 들어옵니다">${esc(f.plan||S.acts)}</textarea></td></tr></table></div>
      <div class="ctas noprint" style="margin-top:16px"><button class="btn b1" id="bPrint">인쇄 · PDF로 저장</button><button class="btn b2" id="bCopy">글자로 복사</button><button class="btn line" id="bClear">입력 모두 지우기</button></div><p class="note noprint" id="cpmsg">입력한 내용은 이 브라우저에만 저장되고 어디로도 보내지 않습니다. 신청 기간 2026. 12. 3.(목) ~ 12. 10.(목), 교육행정데이터통합관리에 서식 입력과 파일 제출.</p>`;
    }
    h+=`<div class="ctas noprint" style="margin-top:22px;justify-content:space-between"><button class="btn line" data-go="${Math.max(1,st-1)}" ${st==1?'disabled style="opacity:.4"':''}>← 이전 단계</button>${st<5?`<button class="btn b2" data-go="${st+1}">다음 단계 →</button>`:''}</div>`;
    root.innerHTML=h; bind();
  }
  function bind(){
    $$('.stepper button',root).forEach(b=>b.onclick=()=>{S.step=+b.dataset.s;save();render();window.scrollTo({top:0,behavior:'smooth'})});
    $$('[data-go]',root).forEach(b=>b.onclick=()=>{S.step=+b.dataset.go;save();render();window.scrollTo({top:0,behavior:'smooth'})});
    $$('.seg',root).forEach(g=>$$('button',g).forEach(b=>b.onclick=()=>{const k=g.dataset.k;let v=b.dataset.v;if(['q1','q2','q3'].includes(k))v=+v;S[k]=v;if(k=='path'&&v=='skip')S.res=null;save();render()}));
    $$('[data-n]',root).forEach(b=>b.onclick=()=>{const k=b.dataset.n;S[k]=Math.max(0,(+S[k]||0)+ +b.dataset.d);save();render()});
    const iT=$('#inT',root),iC=$('#inC',root),iX=$('#inX',root);
    if(iT)iT.onchange=()=>{S.teachers=Math.max(0,+iT.value||0);save();render()};if(iC)iC.onchange=()=>{S.classes=Math.max(0,+iC.value||0);save();render()};if(iX)iX.onchange=()=>{S.closing=iX.checked;save();render()};
    const tp=$('#inTopic',root),ac=$('#inActs',root);
    if(tp)tp.oninput=()=>{S.topic=tp.value;save()};if(ac)ac.oninput=()=>{S.acts=ac.value;save()};
    $$('[data-pr]',root).forEach(c=>c.onchange=()=>{S.pr[+c.dataset.pr]=c.checked;save();const y=window.scrollY;render();window.scrollTo(0,y)});
    $$('[data-f]',root).forEach(i=>i.oninput=()=>{S.f[i.dataset.f]=i.value;save()});
    const bp=$('#bPrint',root);if(bp)bp.onclick=()=>window.print();
    const bc=$('#bCopy',root);if(bc)bc.onclick=()=>{const ft=formType()||'(미선택)',f=S.f;const t=`[서식 1] 2027 함께하는 도전학교 운영 신청서\n학교명: ${f.name}\n설립구분: ${f.type}\n학교장: ${f.school}  업무담당자: ${f.mgr}\n교원 ${S.teachers}명 / 학급수 ${S.classes}학급 / 교직원 ${f.staff} / 학생수 ${f.stu}\n선택영역: ${ft}\n도전주제: ${S.topic}\n운영계획(요약):\n${f.plan||S.acts}`;const done=()=>{$('#cpmsg').textContent='복사했습니다. 메모장이나 한글 파일에 붙여 넣으세요.'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>{prompt('복사해 가세요',t)});else prompt('복사해 가세요',t)};
    const bl=$('#bClear',root);if(bl)bl.onclick=()=>{if(confirm('입력한 내용을 모두 지울까요?')){store.set('lab',null);Object.assign(S,JSON.parse(JSON.stringify(LAB_DEFAULT)));render()}};
  }
  render();
}

/* ---------- page behaviours ---------- */
function initCommon(){
  $$('.cnt').forEach(el=>{const to=+el.dataset.to,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('i[data-w]',e.target).forEach(i=>i.style.width=i.dataset.w+'%');io.unobserve(e.target)}}),{threshold:.2});
  $$('.bars').forEach(b=>io.observe(b));
  $$('.acc>button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
  $$('.big5 .card').forEach(c=>{const t=()=>{c.classList.toggle('open');const h=$('.hint',c);if(h)h.style.display=c.classList.contains('open')?'none':''};c.onclick=e=>{if(e.target.closest('a'))return;t()};c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();t()}}});
  $$('[data-tabs]').forEach(tb=>{const panels=[];let n=tb.nextElementSibling;while(n&&n.classList.contains('panel')){panels.push(n);n=n.nextElementSibling}$$('button',tb).forEach(b=>b.onclick=()=>{$$('button',tb).forEach(x=>x.classList.toggle('on',x==b));panels.forEach((p,i)=>p.classList.toggle('on',i==+b.dataset.t))})});
  $$('[data-cycle]').forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{$$('button',c).forEach(x=>x.classList.toggle('on',x==b));$('#cycd').textContent=b.dataset.d}));
  $$('#policy .chk').forEach(l=>{const i=$('input',l);i.onchange=()=>l.classList.toggle('on',i.checked)});
  $$('.quiz').forEach(q=>{const a=+q.dataset.a,id='quiz_'+q.dataset.q,prev=store.get(id,null);const show=i=>{$$('.opt',q).forEach((o,j)=>{o.classList.toggle('ok',j==a);o.classList.toggle('no',j==i&&i!=a)});$('.fb',q).classList.add('show');$('.fb',q).innerHTML=(i==a?'✅ 정답! ':'❌ 아쉬워요. ')+$('.fb',q).innerHTML.replace(/^(✅ 정답! |❌ 아쉬워요\. )/,'')};$$('.opt',q).forEach(o=>o.onclick=()=>{const i=+o.dataset.i;store.set(id,i);show(i)});if(prev!==null)show(prev)});
  $$('[data-scroll]').forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.scroll);t&&t.scrollIntoView({behavior:'smooth'})});
  const qb=$('#qb');if(qb){const u=()=>{const n=Math.max(0,+qb.value||0),raw=100+10*n,v=Math.min(600,raw);$('#qbo').textContent=v+'만 원';$('#qbd').textContent=`100만 원 + 10만 원 × ${n}명 = ${raw}만 원`+(raw>600?' → 상한 600만 원 적용':'')};qb.oninput=u}
  if($('#scStart'))initScenario();
}
function initScenario(){
  let s='d',r='full';
  const draw=()=>{
    let out='',note='';
    const lab={d:'도전학교',g:'성장학교',c:'인증학교'};
    const rs={full:'인증학교',part:'성장학교',none:'도전학교'};
    const res=rs[r];
    out=`<div class="node">${lab[s]}<small>${s=='d'?'신청한 모든 학교':s=='g'?'2년 운영 · 매년 심사 신청':'3년 운영'}</small></div><div class="node">심사<small>${s=='d'?'심사 신청(희망 학교)':s=='g'?'심사 신청(매년)':'3년 후 재심사'}</small></div><div class="node on">${res}<small>${r=='full'?'인증 기준 도달':r=='part'?'인증 기준 일부 미도달':'인증 기준 미도달'}</small></div>`;
    note=res==lab[s]?`결과: <b>${res}</b> 유지${s=='d'&&r=='none'?' — 다시 도전할 수 있습니다.':''}`:`결과: ${lab[s]} → <b>${res}</b>${res=='도전학교'&&s!='d'?' (인증 기준 미도달 시 도전학교로)':''}`;
    $('#scOut').innerHTML=out;$('#scNote').innerHTML=note+' · 등급의 상승·하락이 아니라 출발점과 속도의 차이를 존중하는 구분입니다.';
  };
  $$('#scStart button').forEach(b=>b.onclick=()=>{s=b.dataset.k;$$('#scStart button').forEach(x=>x.classList.toggle('on',x==b));draw()});
  $$('#scRes button').forEach(b=>b.onclick=()=>{r=b.dataset.k;$$('#scRes button').forEach(x=>x.classList.toggle('on',x==b));draw()});
  draw();
}

/* ---------- router ---------- */
function route(){
  let k=(location.hash.replace(/^#\/?/,'')||'').split('?')[0];
  if(k==='big5'){k='';}
  if(!(k in pages))k='';
  main.innerHTML=pages[k]();
  $('#nav').innerHTML=NAV.map(([h,t])=>`<a href="#/${h}" class="${h==k?'on':''}">${t}</a>`).join('');
  $('#nav').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
  const T=k?(TITLES[k]||'우리 학교 도전 설계'):'2027 함께하는 도전학교 비전 및 운영 방향';
  document.title=T+' | 설명회 정리';
  window.scrollTo(0,0);
  initCommon();if(k==='lab')initLab();
}
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
window.addEventListener('hashchange',route);
window.addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
route();
})();
