// 루키마트 2층 · 스케치 기반 지형 / 맵 테스트
// 공용 렌더 도구는 floor1.js에서 제공한다.
const ROOKIE_FLOOR_2 = (() => {
  const size=[1100,760];
  // x,y,w,h,label,kind,id : 스케치의 위치 및 미정 구역 유지
  const fixtures=[
    [26,102,112,458,'푸드코트','food','food'],
    [218,90,466,54,'간식 매대','snack','snacks2'],
    [198,228,172,126,'의류','clothes','clothes1'],
    [408,228,172,126,'의류','clothes','clothes2'],
    [622,228,158,126,'카페','cafe','cafe'],
    [198,402,172,132,'아웃도어 텐트','tent','tent'],
    [408,402,172,132,'?','unknown','unknown2a'],
    [622,402,158,132,'한과','snack','hangwa'],
    [26,600,270,128,'가구점','furniture','furniture'],
    [348,600,432,48,'조리기구','cook','cook1'],
    [348,676,432,48,'조리기구','cook','cook2'],
    [858,184,218,154,'가전제품','electronics','electronics'],
    [858,358,218,154,'가전','electronics','electronics2'],
    [858,532,218,196,'?','unknown','unknown2b'],
    [858,90,116,52,'에스컬레이터','stairs','up3']
  ];
  const targets=fixtures.map(([x,y,w,h,n,k,id])=>({id,n,x:x+w/2,y:y+h,rect:[x,y,w,h]}));
  const solids=fixtures.map(a=>a.slice(0,4));
  function fixture(c,x,y,w,h,n,k){
    const palettes={food:['#776950','#b7a184'],snack:['#756c51','#c3b589'],clothes:['#696c67','#9baba2'],cafe:['#725849','#b9a18a'],tent:['#626c54','#96a17b'],unknown:['#424a46','#646b62'],furniture:['#735e50','#ad957b'],cook:['#666e6b','#a4b2a7'],electronics:['#515c60','#8e9e9d'],stairs:['#45594e','#95a79c']};
    const [edge,top]=palettes[k]||palettes.unknown;
    shadow(c,x,y,w,h);R(c,x,y,w,h,edge);R(c,x+4,y+4,w-8,h-12,top);R(c,x+5,y+5,w-10,2,'#d2d7bf');R(c,x+4,y+h-8,w-8,4,'#303f36');
    if(k==='stairs'){for(let i=0;i<8;i++)R(c,x+10,y+9+i*4,w-20,2,edge);text(c,'↑ 3F',x+35,y+h-8,'#e6e6cf',13);return;}
    if(k==='unknown'){for(let i=0;i<Math.floor(w/17);i++)R(c,x+8+i*17,y+27,2,h-38,'#353b37');}
    else if(k==='tent'){P(c,[[x+19,y+h-17],[x+w/2,y+26],[x+w-19,y+h-17]],'#617a65');P(c,[[x+w/2,y+26],[x+w/2+19,y+h-17],[x+w-19,y+h-17]],'#3f5648');}
    else if(k==='food'||k==='cafe'){for(let j=0;j<Math.floor((h-25)/48);j++){for(let i=0;i<Math.max(1,Math.floor((w-12)/48));i++){let a=x+10+i*48,b=y+22+j*48;R(c,a+6,b,25,21,'#79634e');R(c,a,b+5,5,12,'#e0d4af');R(c,a+32,b+5,5,12,'#e0d4af');}}}
    else {for(let j=0;j<Math.max(1,Math.floor((h-18)/34));j++)for(let i=0;i<Math.floor((w-12)/25);i++){let a=x+9+i*25,b=y+20+j*34;R(c,a,b,19,Math.min(15,h-26),['#a99c83','#797f72','#d5c5a0','#8e7567'][(i+j)%4]);R(c,a,b+2,19,2,'#e2dfc455');}}
    c.font='bold 13px monospace';const tw=Math.ceil(c.measureText(n).width)+14;R(c,x+(w-tw)/2,y+6,tw,18,'#29372f');text(c,n,x+(w-tw)/2+7,y+19,'#e6e5cb',13);
  }
  return {id:2,scene:'upper',label:'루키마트 · 2F',enabled:true,size,targets,solids,fixture,
    spawn:[916,161],
    render(c,w,h){tile(c,w,h,'#7f9384',['#a9b6a3','#b7bca9','#a0b29f']);wall(c,w,84);R(c,0,84,12,h-84,'#46594d');R(c,w-12,84,12,h-84,'#46594d');R(c,0,h-12,w,12,'#46594d');text(c,'2F  /  FOOD & LIVING',28,53,'#455d4d',20);for(const [x,y,a,b,n,k] of fixtures)fixture(c,x,y,a,b,n,k);},
    interact(id){if(id==='up3'){setScene('third',...ROOKIE_FLOOR_3.spawn);say('3층에 도착했다.','맵 테스트');return;}const msg={food:'푸드코트다. 테이블과 의자가 정돈되어 있다.',snacks2:'간식이 진열되어 있다.',clothes1:'옷이 빼곡하게 걸려 있다.',clothes2:'이쪽도 의류 매장이다.',cafe:'카페 안은 조용하다.',tent:'전시용 텐트가 놓여 있다.',hangwa:'한과가 진열되어 있다.',furniture:'가구가 전시되어 있다.',cook1:'조리기구 진열대다.',cook2:'조리기구가 줄지어 놓여 있다.',electronics:'가전제품이 전시되어 있다.',electronics2:'가전 매장이다.',unknown2a:'아직 매장명이 정해지지 않은 구역이다.',unknown2b:'아직 매장명이 정해지지 않은 구역이다.'};say(msg[id]||'매장을 둘러본다.');},
    story:[],events:[]
  };
})();
