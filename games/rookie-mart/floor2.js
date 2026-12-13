// 루키마트 2층 · 기존 푸드코트 초안 (아직 비공개)
// 맵, 충돌, 조사 이벤트와 스토리는 이 파일에서 확장합니다.
const ROOKIE_FLOOR_2 = {
  id: 2, scene: 'upper', label: '루키마트 · 2F', enabled: false,
  size: [640,384],
  targets: [{id:'rest',x:320,y:180,n:'휴게 공간'},{id:'downstairs',x:560,y:105,n:'1층 에스컬레이터'},{id:'fake',x:90,y:100,n:'4층 비상구'}],
  solids: [[30,30,460,60],[120,112,110,35],[370,112,110,35],[120,240,110,36],[370,240,110,36],[520,22,100,60]],
  render(a,w,h) { tile(a,w,h,'#7f9384',['#a9b6a3','#b7bca9','#a0b29f']);wall(a,w,84);for(let [x,y] of [[120,112],[370,112],[120,240],[370,240]]){shadow(a,x,y,110,35);R(a,x,y,110,35,'#665b45');R(a,x+3,y+3,104,26,'#b4a083');R(a,x+4,y+4,102,2,'#d6c5a1');for(let i=0;i<4;i++){R(a,x+4+i*27,y+39,20,12,'#647e6c');R(a,x+6+i*27,y+40,16,3,'#a5b69c')}}R(a,520,22,100,60,'#405a4a');R(a,525,26,90,50,'#83998a');for(let i=0;i<8;i++)R(a,530,28+i*6,80,2,'#405a4a');door(a,55,28,70,56,'4F');text(a,'FOOD COURT',246,62,'#455d4d',20);text(a,'2F',300,210,'#6a826e',26) },
  interact(id) { switch(id) { case'rest':say('현재 체험판에서는 이용할 수 없는 구역이다.');break;case'downstairs':if(night)say('에스컬레이터는 봉쇄되었다.');else{setScene('store',868,104);say('1층으로 돌아왔다.')}break;case'fake':say('4층은 마트가 아니다. 안내문의 경고를 기억해야 한다.');break; } },
  story: [],
  events: []
};
