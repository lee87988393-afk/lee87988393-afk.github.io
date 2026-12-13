// 루키마트 3층 · 스케치의 반복 통로와 매대 배열
const ROOKIE_FLOOR_3 = (() => {
  const size=[1300,1000], fixtures=[], targets=[];
  const add=(x,y,w,h,n,k,id)=>{fixtures.push([x,y,w,h,n,k]);if(id)targets.push({id,n,x:x+w/2,y:y+h,rect:[x,y,w,h]});};
  add(185,90,132,48,'4층 비상구','exit','fake4');
  add(344,90,76,48,'맵 2','map','map2');
  add(440,90,76,48,'맵 1','map','map1');
  add(592,90,410,58,'간식 매대','snack','snacks3');
  add(1080,90,132,52,'에스컬레이터','stairs','down2');
  // 좌측 두 열의 U자 매대 / 가운데 가로형 / 중앙 세로형 / 우측 가로형
  for(let i=0;i<6;i++){const y=205+i*124;
    for(const x of [164,306])add(x,y,82,60,'','u');
    add(450,y,154,60,'','island');
    for(const x of [690,784])add(x,y-12,58,102,'','vertical');
    add(920,y,164,60,'','island');
  }
  add(1200,205,72,365,'','wall');
  add(1168,580,78,42,'맵 3','map','map3');
  const solids=fixtures.map(a=>a.slice(0,4));
  const loops=[
    {test:p=>p.x<25&&p.y>=150&&p.y<=240,spawn:[108,195],d:'r'},
    {test:p=>p.y>size[1]-26&&p.x>=1150,spawn:[1220,865],d:'u'}
  ];
  let count=0,lastLoop=-99;
  function draw(c,w,h){
    tile(c,w,h,'#7c8980',['#9da99b','#a8b0a1','#97a79b']);wall(c,w,84);
    R(c,0,84,12,66,'#46594d');R(c,0,240,12,h-240,'#46594d');R(c,w-12,84,12,h-84,'#46594d');R(c,0,h-12,1150,12,'#46594d');
    text(c,'3F  /  SHOPPING AREA',30,53,'#40564a',20);
    for(const [x,y,a,b,n,k] of fixtures){
      if(k==='snack'){ROOKIE_FLOOR_2.fixture(c,x,y,a,b,n,k);continue;}
      if(k==='stairs'){ROOKIE_FLOOR_2.fixture(c,x,y,a,b,'','stairs');R(c,x+10,y+b-23,a-20,15,'#40594d');text(c,'↓ 2F',x+43,y+b-10,'#e3e6d3',13);continue;}
      if(k==='exit'){shadow(c,x,y,a,b);R(c,x,y,a,b,'#4a5b4d');R(c,x+6,y+5,a-12,b-10,'#718876');R(c,x+a/2,y+5,2,b-10,'#35473b');text(c,'4F 비상구',x+23,y+29,'#e1e4c9',13);continue;}
      if(k==='map'){shadow(c,x,y,a,b);R(c,x,y,a,b,'#4c5e51');R(c,x+5,y+5,a-10,b-10,'#c4c8b0');text(c,n,x+12,y+19,'#425548',12);R(c,x+10,y+26,a-20,4,'#849786');continue;}
      if(k==='wall'){R(c,x,y,a,b,'#516157');R(c,x+4,y+4,a-8,b-8,'#819184');continue;}
      shadow(c,x,y,a,b);R(c,x,y,a,b,'#525e55');R(c,x+4,y+4,a-8,b-10,'#a6b19f');
      if(k==='u'){R(c,x+17,y+18,a-34,b-18,'#778e7d');R(c,x+20,y+21,a-40,b-21,'#929f90');}
      else {R(c,x+8,y+8,a-16,b-19,'#7f8e80');R(c,x+a/2-1,y+8,2,b-19,'#4f6356');}
      for(let j=0;j<Math.floor((a-12)/17);j++){R(c,x+7+j*17,y+7,11,8,['#bcb398','#8f9d90','#a39482'][j%3]);R(c,x+7+j*17,y+7,11,2,'#dedfc744');}
    }
    // 양쪽 끝에 동일한 기둥/안내 표식을 놓아 반복을 눈치채게 함
    for(const [x,y] of [[45,155],[1190,915]]){R(c,x,y,24,24,'#55685b');R(c,x+4,y+4,16,16,'#aab5a0');text(c,'03',x+4,y+17,'#536559',12);}
    text(c,'←',35,215,'#d5dbc5',20);text(c,'↓',1223,978,'#d5dbc5',20);
  }
  return {id:3,scene:'third',label:'루키마트 · 3F',enabled:true,size,targets,solids,spawn:[1146,165],
    reset(){count=0;lastLoop=-99;},
    render:draw,
    tick(){const l=loops.find(a=>a.test(p));if(!l||t-lastLoop<.65)return;lastLoop=t;count++;p.x=l.spawn[0];p.y=l.spawn[1];p.d=l.d;keys.clear();fx();say(count===1?'……방금 지나온 곳 아닌가?':count===2?'같은 기둥이다. 분명 앞으로 걸었는데.':'아무리 걸어도 같은 통로로 돌아온다.','독백');},
    interact(id){if(id==='down2'){setScene('upper',...ROOKIE_FLOOR_2.spawn);say('2층으로 돌아왔다.','맵 테스트');return;}
      if(id==='fake4'){say('4층 비상구라고 적혀 있다. 문은 열리지 않는다.');return;}
      if(id==='snacks3'){say('간식이 빼곡하게 쌓여 있다.');return;}
      const msg={map1:'안내 지도 1. 방금 지나온 매대가 똑같이 그려져 있다.',map2:'안내 지도 2. 지도 끝의 통로가 다시 같은 위치로 이어진다.',map3:'안내 지도 3. 아래쪽 통로는 어디까지 이어지는지 표시되어 있지 않다.'};say(msg[id]||'매대를 살핀다.');},
    story:[],events:[]
  };
})();
