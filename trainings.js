/* 훈련 일정: 주인공(훈련2계) 담당 훈련. 새 훈련은 한 줄씩 추가하면 돼요.
   branch: 공군 / 육군, unit: 육군 부대 구분(A, B, C…, 같은 부대면 같은 글자), kind: 재입영·학생동원 등
   place: 장소(모르면 빈칸), entrust: 인도인접을 의뢰한 곳(없으면 빈칸)
   people: 대상 인원(아는 경우만), goer: 입영확인관으로 나간 사람, note: 메모
   days: 훈련 기간(일). 없으면 3일로 계산해요(확정: 학생동원훈련 1일, 나머지 전부 3일) */
/* 난이도 곡선: 첫날은 훈련 1개·20명으로 작게 시작 → 10/19에 가장 바쁨 → 끝으로 갈수록 줄어요 (게임은 11/5까지) */
window.TRAININGS = [
  { id: 't0907', date: '2026-09-07', branch: '공군', place: '부산', people: 20, goer: '계획계 직원 1명', note: '첫 훈련 · 인원이 적어요' },
  { id: 't0914a', date: '2026-09-14', branch: '공군', people: 30, place: '' },
  { id: 't0914b', date: '2026-09-14', branch: '공군', people: 8, place: '대구', entrust: '대구청' },
  { id: 't1006a', date: '2026-10-06', branch: '육군', unit: 'C', people: 60, place: '' },
  { id: 't1006b', date: '2026-10-06', branch: '육군', unit: 'B', people: 10, place: '', entrust: '해당 부대', note: '인원이 적어 부대에 직접 의뢰' },
  { id: 't1012', date: '2026-10-12', branch: '공군', people: 100, place: '' },
  { id: 't1019', date: '2026-10-19', branch: '육군', unit: 'A', people: 160, place: '', goer: '계획계 1명·훈련계 3명', note: 'A부대 본훈련 · 가장 큰 훈련이에요 · 중간집결지 있음, 주인공은 사무실 고정' },
  { id: 't1026a', date: '2026-10-26', branch: '공군', people: 70, place: '' },
  { id: 't1026b', date: '2026-10-26', branch: '육군', unit: 'D', people: 10, place: '강원도', entrust: '해당 부대', note: '멀고 인원이 적어 부대에 직접 의뢰' },
  { id: 't1102a', date: '2026-11-02', branch: '공군', people: 35, place: '부산', note: '공군 재입영 · 그해 공군 본훈련을 연기하거나 취소한 사람들 (11월 첫째 주)' },
  { id: 't1102b', date: '2026-11-02', branch: '공군', people: 7, place: '충주', entrust: '대전충남청' },
  { id: 't1109a', date: '2026-11-09', branch: '공군', kind: '재입영', people: 45, place: '부산', note: '공군 재입영 · 본훈련에 안 온 사람(연기·취소·불응)과 새로 대상이 된 사람' },
  { id: 't1109b', date: '2026-11-09', branch: '공군', kind: '재입영', people: 6, place: '사천', entrust: '경남청' },
  { id: 't1116', date: '2026-11-16', branch: '공군', kind: '재입영', people: 35, place: '' },
  { id: 't1123', date: '2026-11-23', branch: '공군', kind: '재입영', people: 25, place: '' },
  { id: 't1124', date: '2026-11-24', branch: '육군', unit: 'C', kind: '재입영', of: 't1006a', place: '', note: '10/6 C부대 본훈련에 못 온 사람의 재입영' },
  { id: 't1126', date: '2026-11-26', branch: '육군', unit: 'F', kind: '학생동원', place: '', days: 1, people: 480, note: '학생동원훈련 · 1일 · 정상훈련이지만 신경 쓸 게 거의 없어요(출석수업 연기는 첨부 없이 되고, 안 와도 고발 안 해요 · 여비도 우리가 안 줘요). 인도인접서만 잘 받아 와요' },
  { id: 't1130', date: '2026-11-30', branch: '공군', kind: '재입영', people: 6, place: '충주', entrust: '충북청', note: '대전충남청도 대상 인원이 적어 충북청에 의뢰' },
  { id: 't1201', date: '2026-12-01', branch: '육군', unit: 'A', kind: '재입영', of: 't1019', place: '', note: '10/19 A부대 본훈련에 못 온 사람의 재입영 · 중간집결지 없음' },
  { id: 't1208', date: '2026-12-08', branch: '육군', unit: 'D', kind: '재입영', of: 't1026b', place: '', note: '10/26 D부대 본훈련에 못 온 사람의 재입영' }
];

/* 예전 일정 (v0.24.35까지 시작한 게임을 이어할 때만 써요) */
window.TRAININGS_V1 = [
  { id: 't0907a', date: '2026-09-07', branch: '육군', unit: 'A', place: '', people: 260, goer: '계획계 1명·훈련계 3명', note: 'A부대 본훈련 · 중간집결지 있음, 주인공은 사무실 고정' },
  { id: 't0907d', date: '2026-09-07', branch: '육군', unit: 'B', place: '', people: 10, entrust: '해당 부대', note: '인원이 적어 부대에 직접 의뢰' },
  { id: 't0907b', date: '2026-09-07', branch: '공군', place: '부산', goer: '계획계 직원 1명' },
  { id: 't0907c', date: '2026-09-07', branch: '공군', place: '대구', entrust: '대구청' },
  { id: 't0914', date: '2026-09-14', branch: '공군', place: '' },
  { id: 't1006', date: '2026-10-06', branch: '육군', unit: 'C', place: '' },
  { id: 't1012', date: '2026-10-12', branch: '공군', place: '' },
  { id: 't1019', date: '2026-10-19', branch: '공군', place: '' },
  { id: 't1026', date: '2026-10-26', branch: '공군', place: '' },
  { id: 't1027', date: '2026-10-26', branch: '육군', unit: 'D', place: '강원도', entrust: '해당 부대', note: '멀고 인원이 적어 부대에 직접 의뢰' },
  { id: 't1102a', date: '2026-11-02', branch: '공군', place: '부산', note: '공군 재입영 · 그해 공군 본훈련을 연기하거나 취소한 사람들 (11월 첫째 주)' },
  { id: 't1102b', date: '2026-11-02', branch: '공군', place: '충주', entrust: '대전충남청' },
  { id: 't1109a', date: '2026-11-09', branch: '공군', kind: '재입영', place: '부산', note: '공군 재입영 · 본훈련에 안 온 사람(연기·취소·불응)과 새로 대상이 된 사람' },
  { id: 't1109b', date: '2026-11-09', branch: '공군', kind: '재입영', place: '사천', entrust: '경남청' },
  { id: 't1116', date: '2026-11-16', branch: '공군', kind: '재입영', place: '' },
  { id: 't1123', date: '2026-11-23', branch: '공군', kind: '재입영', place: '' },
  { id: 't1124', date: '2026-11-24', branch: '육군', unit: 'C', kind: '재입영', of: 't1006', place: '', note: '10/6 C부대 본훈련에 못 온 사람의 재입영' },
  { id: 't1126', date: '2026-11-26', branch: '육군', unit: 'F', kind: '학생동원', place: '', days: 1, people: 480, note: '학생동원훈련 · 1일 · 정상훈련이지만 신경 쓸 게 거의 없어요(출석수업 연기는 첨부 없이 되고, 안 와도 고발 안 해요 · 여비도 우리가 안 줘요). 인도인접서만 잘 받아 와요' },
  { id: 't1130', date: '2026-11-30', branch: '공군', kind: '재입영', place: '충주', entrust: '충북청', note: '대전충남청도 대상 인원이 적어 충북청에 의뢰' },
  { id: 't1201', date: '2026-12-01', branch: '육군', unit: 'A', kind: '재입영', of: 't0907a', place: '', note: '9/7 A부대 본훈련에 못 온 사람의 재입영 · 중간집결지 없음' },
  { id: 't1208', date: '2026-12-08', branch: '육군', unit: 'D', kind: '재입영', of: 't1027', place: '', note: '10/26 D부대 본훈련에 못 온 사람의 재입영' }
];

/* 다른 직원 담당 훈련 (연기 신청 배분용, 게임용 가상 일정) */
window.OTHER_TRAININGS = [
  { id: 'o0915', date: '2026-09-15', branch: '육군', unit: 'H', owner: '훈련1계' },
  { id: 'o0922', date: '2026-09-22', branch: '육군', unit: 'J', owner: '훈련2계 동료' },
  { id: 'o0929', date: '2026-09-29', branch: '육군', unit: 'K', owner: '훈련1계' },
  { id: 'o1013', date: '2026-10-13', branch: '육군', unit: 'L', owner: '훈련2계 동료' },
  { id: 'o1020', date: '2026-10-20', branch: '육군', unit: 'M', owner: '훈련1계' },
  { id: 'o1103', date: '2026-11-03', branch: '육군', unit: 'N', owner: '훈련2계 동료' },
  { id: 'o1110', date: '2026-11-10', branch: '육군', unit: 'P', owner: '훈련1계' },
  { id: 'o1117', date: '2026-11-17', branch: '육군', unit: 'R', owner: '훈련2계 동료' },
  { id: 'o1201', date: '2026-12-02', branch: '육군', unit: 'S', owner: '훈련1계' }
];

/* 할 일 규칙: 훈련일 기준 며칠 전·후에 무슨 일을 하는지.
   off: 훈련일 기준 날짜(-50 = 50일 전), shift: 주말·공휴일이면 before(앞 평일) / after(다음 평일) / wed(그 주 수요일로)
   site: own = 직접 하는 훈련, entrust = 의뢰한 훈련, all = 모든 훈련
   guess: 정확한 시점을 몰라 게임용으로 정한 날짜 */
window.TASK_RULES = [
  { id: 'precheck', off: -50, site: 'all', shift: 'wed', name: '사전점검 전화', detail: '50일 전쯤, 훈련이 몰리는 월·화를 피해 그 주 수요일에 부대에 훈련일·장소·시간이 맞는지 확인하고, 다르면 계획담당에게 알려요.' },
  { id: 'roster', off: -45, site: 'own', name: '명부 뜯어 등기 발송', detail: '명부를 한 장씩 뜯어 봉투에 넣고 부대 주소로 등기를 보내요.' },
  { id: 'track', off: -38, site: 'own', name: '명부 도착 확인', detail: '보내고 일주일 안에 확인해요. 등기에 개인 휴대폰 번호를 쓰면 수령 알림이 카톡으로 와요.' },
  { id: 'notice', off: -21, site: 'all', name: '입영안내문 발송', detail: '우체국 협약 공문으로 일반우편 발송. 집결지·날짜가 지난 회차 그대로인지 확인해요.' },
  { id: 'extra', off: -20, site: 'own', name: '추가 명부 확인', detail: '추가 통지로 명부가 나오면 부대로 등기를 보내요.' },
  { id: 'talk14', off: -14, site: 'all', name: '알림톡 발송 (2주 전)', detail: '연기자와 방침보류·법규보류 자원은 빼고 보내요.' },
  { id: 'entrust', off: -17, site: 'entrust', name: '인도인접 의뢰 전화', detail: '의뢰처에 전화로 먼저 확인하고 동의를 받아요. 정말 급하면 5일 전까지도 물어볼 수 있어요.' },
  { id: 'entrustdoc', off: -16, site: 'entrust', name: '의뢰 공문 작성·발송', detail: '전화로 동의를 받은 뒤 의뢰 공문을 작성해 보내요.' },
  { id: 'handover', off: -15, site: 'entrust', name: '의뢰처에 명부·서류 넘기기', detail: '보름 전쯤, 늦어도 일주일 전까지 여비명부를 뺀 명부와 서류를 넘겨요.' },
  { id: 'deadline', off: -5, site: 'all', shift: 'after', name: '연기 신청 마감', detail: '연기 신청은 공휴일이어도 5일 전 그날까지예요(누리집·앱). 마감 뒤 첫 근무일에 연기신청함을 정리해요.' },
  { id: 'talk1', off: -1, site: 'all', name: '알림톡 발송 (전날)', detail: '연기자와 보류 자원은 빼고 보내요.' },
  { id: 'travel', off: -1, site: 'all', name: '여비재산정과 여비명부', detail: '훈련시작일자 바꾸고 전체 체크 2개, 실행 후 엑셀저장, 2종 정렬.' },
  { id: 'kit', off: -1, site: 'own', name: '입영확인관 서류·물품 전달', detail: '인도·인접서와 여비지급확인서 위아래 날짜 확인, 조끼·재난단말기·필기도구.' },
  { id: 'sendfile', off: -1, site: 'entrust', name: '의뢰처에 여비명부 전송', detail: '재산정한 최신 여비명부를 메신저로 보내요.' },
  { id: 'dday', off: 0, site: 'all', name: '훈련 당일 업무', detail: '당일 연기 전화, 진단서 팩스, 미입영자 연락.' },
  { id: 'after', off: 1, site: 'all', shift: 'after', name: '진단서 마감과 직권연기', detail: '당일 발급 진단서를 확인하고 직권연기 공문을 결재 올려요.' },
  { id: 'report', off: 30, site: 'all', name: '결과보고 내부결재', detail: '훈련이 끝나고 한 달 안에 과장님께 결과보고를 올려요.' }
];
