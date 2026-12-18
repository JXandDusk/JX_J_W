const parts = [
  ['EDB','电气配电箱','Electrical Distribution Box','电气舱','白色柜体位于端部检修舱内。铭牌确认名称为 EDB，柜体下方是直流母排区域。'],
  ['正极母排','直流正极母排','Positive DC Busbar','母排特写','标识为 INPUT1+ 和 OUTPUT1+。模型保留两组标识，接线端子数量仅作示意。'],
  ['负极母排','直流负极母排','Negative DC Busbar','母排特写','标识为 INPUT1− 和 OUTPUT1−。两条母排分别建模，可通过标识区分极性。'],
  ['接线端子','电缆接线端子','Cable Lug','母排特写','母排下沿可见金属接线端子，端子上有两处螺栓固定点。'],
  ['动力电缆','直流动力电缆','DC Power Cable','母排特写','红色和黑色粗电缆从端子向下延伸。照片未展示完整走线。'],
  ['进线口','电缆进线口','Cable Entry','母排特写','位于电气舱底板，电缆穿过圆形开口。'],
  ['ARC-100','消防报警控制器','Potter ARC-100','门内设备','门板内侧的红色控制器。现场记录识别出 Potter ARC-100 型号。'],
  ['消防接线箱','消防报警接线箱','Fire Alarm Junction Box','门内设备','安装在检修门内侧，箱体下方可见金属保护软管。内部端子对应关系待确认。'],
  ['JX 接口','JX1–JX6 接口','JX Interface Unit','门内设备','门板下部有六组编号接口。照片能辨认编号，各接口的信号定义待确认。'],
  ['急停','急停按钮','Emergency Stop','外部控制','按面板上的急停标识识别。作用范围及复位逻辑待确认。'],
  ['排风控制','排风扇手动控制','Extraction Fan Manual Control','外部控制','面板标识对应排风扇手动控制。与端部六台风扇的对应关系未知。'],
  ['消防释放','气溶胶消防手动释放装置','Aerosol Manual Release','外部控制','按面板标识识别，模型仅展示装置外观。'],
  ['状态灯','高压、低压及警告指示灯','HV / LV / Warning Indicators','外部控制','面板分别标有 HV、LV 和 Warning。灯色和亮灭状态仅作示意。'],
  ['六风扇','冷却风扇组件','Cooling Fan Assembly','电气舱','端部右侧可见两列风扇，每列三台。风向与控制方式待确认。'],
  ['顶部结构','顶部风道状结构','Duct-like Assembly','电气舱','位于 EDB 上方，照片可见矩形开口，具体用途待确认。'],
  ['红色管道','红色管道与圆形接口','Red Pipe / Connection','电气舱','配电箱侧面可见红色管道，底部有圆形接口。介质和连接关系待确认。'],
  ['ND 1AC','交流转直流电源','AC/DC Power Supply','UPS 特写','左侧模块标有 AC 110–240 V 输入、DC 24 V / 40 A 输出。面板可见 Boost、DC OK 和 Adjust。'],
  ['ND DUPS','直流 UPS 模块','DC UPS Controller','UPS 特写','中间模块标有 ND DUPS 24V 40A。下方三组标识依次为 Input、Output 和 Battery。'],
  ['备用电池','UPS 备用电池','ND BAT/24DC/7Ah/TR','UPS 特写','右侧电池模块标有 24 V、7 Ah，面板另有 2× T 25A 32V 标记。该容量仅对应 UPS 电池。'],
  ['变压器','隔离变压器','Isolation Transformers','配电柜','柜内左上方一大两小。上方 NORATEL 铭牌可读到 1-Phase Isolating Transformer 和次级 0–230 V。实物与图中 T1、T2、T3 的逐一对应待核实。'],
  ['熔断器座','熔断器组件','Fuse Holders','配电柜','顶部两只灰色组件标有 EATON BUSSMANN SERIES，位于大变压器右侧。'],
  ['断路器','支路断路器','Circuit Breakers','配电柜','中排可见 FIRE ALARM、QF5、QF8、QF3、QF7 等标记。QF6 在电源模块左侧。'],
  ['继电器','插拔式继电器','Plug-in Relays','配电柜','中排四只透明外壳继电器，底排另有一只。局部标识被线缆遮挡。'],
  ['端子排','柜内端子排','Terminal Blocks','配电柜','下排连续灰色端子与上方电源、继电器分层布置，可见 XT5 等标记。'],
  ['XT10','XT10 端子近景','Terminal Block XT10','XT10 近景','旁边有一组标号 1–5 的较大端子。XT10 标记靠近右侧小端子组。独立展示，安装位置和端子定义待核实。'],
  ['B 端风扇','B 标记端面风扇','Fan Bank B','B 端全景','六台风扇按两列三排排列在左侧，下方可见三个指示灯、B 标记及下部格栅。']
];
const find = selector => document.querySelector(selector);
for (const [,name,en,,description] of parts) {
  const row = document.createElement('div');
  row.innerHTML = '<strong>'+name+'<small>'+en+'</small></strong><p>'+description+'</p>';
  find('#guide').append(row);
}

function init() {
  const stage = find('#stage');
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label','TAR_BESS 三维模型');
  stage.querySelector('img').replaceWith(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4,4,3,-3,.1,100);
  const light = new THREE.DirectionalLight(0xfff6e9,2.1);
  light.position.set(-5,9,6);
  scene.add(light,new THREE.HemisphereLight(0xf4faff,0xb5c6d9,2));
  const steel = 0x83939f, white = 0xe2e8ed, dark = 0x24323c, red = 0xc23132;
  const group = (parent,x=0,y=0,z=0) => {
    const g = new THREE.Group();
    parent.add(g);
    g.position.set(x,y,z);
    return g;
  };
  const shell = group(scene);
  const panel = group(scene);
  const endB = group(scene);
  const terminal = group(scene);
  const cube = new THREE.BoxGeometry();
  const cylinder = new THREE.CylinderGeometry(1,1,1,32);
  const materials = new Map();
  function shape(parent,geometry,color,x,y,z,w,h,d,id) {
    const key = color+'-'+id;
    if (!materials.has(key)) materials.set(key,new THREE.MeshStandardMaterial({color,roughness:.72}));
    const mesh = new THREE.Mesh(geometry,materials.get(key));
    mesh.scale.set(w,h,d);
    mesh.position.set(x,y,z);
    mesh.userData.id = id;
    parent.add(mesh);
    return mesh;
  }
  function box(parent,color,...args) {return shape(parent,cube,color,...args)}
  function disk(parent,color,x,y,z,r,depth,id) {
    const mesh = shape(parent,cylinder,color,x,y,z,r,depth,r,id);
    mesh.rotation.x = Math.PI/2;
    return mesh;
  }
  function tag(parent,text,x,y,z,width,height,bg='#edf1f2') {
    const sheet = document.createElement('canvas');
    sheet.width = 512;
    sheet.height = Math.round(512*height/width);
    const ctx = sheet.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,512,sheet.height);
    ctx.fillStyle = '#152530';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold '+Math.floor(sheet.height*.73)+'px Arial';
    ctx.fillText(text,256,sheet.height*.54,476);
    const map = new THREE.CanvasTexture(sheet);
    map.colorSpace = THREE.SRGBColorSpace;
    const label = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map}));
    label.position.set(x,y,z);
    parent.add(label);
  }
  // The long axis runs toward the service end at positive Z.
  box(shell,white,1.18,0,-.34,.08,2.68,5.32);
  box(shell,white,0,0,-2.96,2.44,2.68,.08);
  for(const sign of [-1,1]){
    box(shell,steel,0,sign*1.38,0,2.52,.12,6.1);
    for(const side of [-1,1]) box(shell,steel,side*1.21,0,sign*2.98,.12,2.9,.13);
  }
  for(let i=0;i<27;i++) box(shell,0xa0adb6,1.22,0,-2.86+i*.19,.045,2.56,.075);
  const front = group(shell,-1.23,0,0);
  front.rotation.y = -Math.PI/2;
  const frontDoors = [];
  const orange = 0xff7019;
  function batteryRack(center){
    const rack = group(front,center,0,-.18);
    box(rack,0x131b22,0,0,-.89,1.29,2.61,1.62);
    for(const side of [-1,1]){
      box(rack,steel,side*.626,0,-.032,.044,2.64,.09);
    }
    box(rack,orange,-.402,.04,.072,.027,2.39,.028);
    for(let layer=0;layer<8;layer++){
      const pack = group(rack,0,1.115-layer*.263,0);
      box(pack,0x283037,0,0,-.11,1.088,.229,.22);
      box(pack,0x111920,0,0,.006,.47,.156,.018);
      box(pack,steel,.012,.01,.018,.219,.068,.01);
      for(const side of [-1,1]){
        box(pack,dark,side*.35,.002,.027,.142,.163,.04);
        disk(pack,steel,side*.488,.076,.015,.016,.014);
      }
      disk(pack,orange,-.316,.015,.04,.042,.072);
      box(pack,orange,-.359,.015,.072,.086,.031,.03);
      box(pack,steel,.03,-.092,.048,.82,.013,.02);
      box(pack,0x121b23,0,-.128,-.01,1.22,.02,.072);
    }
    box(rack,white,0,-1.106,-.1,1.054,.223,.2);
    box(rack,dark,0,-1.1,.025,.36,.115,.056);
    for(const x of [-.366,.366]) disk(rack,orange,x,-1.108,.03,.054,.072);
  }
  for(let i=0;i<4;i++){
    const center = -2.24+i*1.32;
    batteryRack(center);
    const side = i%2 ? 1 : -1;
    // Pivot beyond the lock rods so the two middle leaves clear each other.
    const pivot = group(front,center+side*.657,0,.16);
    const leaf = group(pivot,-side*.657,0,-.16);
    leaf.userData.doorIndex=i;
    frontDoors.push({pivot,side,angle:0,open:false});
    box(leaf,dark,0,0,0,1.313,2.59,.046);
    box(leaf,white,0,0,.032,1.25,2.52,.048);
    for(const y of [-1.04,-.38,.38,1.04]){
      box(leaf,steel,.597*side,y,.10,.113,.07,.109);
      shape(leaf,cylinder,steel,.657*side,y,.16,.021,.084,.021);
      box(leaf,steel,-.51*side,y,.085,.105,.055,.055);
    }
    box(leaf,steel,-.51*side,0,.09,.044,2.46,.045);
    box(leaf,dark,-.43*side,-.52,.128,.21,.057,.05);
    tag(leaf,'⚠',0,.46,.06,.21,.19,'#ffd343');
    box(leaf,white,0,0,-.032,1.24,2.5,.025);
    for(const y of [-1.12,0,1.12]) box(leaf,0xb7c3cc,0,y,-.055,1.2,.048,.03);
    for(const y of [-.12,-.225]) tag(leaf,'WARNING',-.296*side,y,.061,.211,.074,'#f0b36b');
    if(i===3) tag(leaf,'⚠ WARNING',0,-.93,.061,.71,.24,'#efa542');
  }
  box(front,white,2.64,0,0,.51,2.62,.12);
  for(let i=0;i<20;i++) box(front,dark,2.64,1.16-i*.051,.07,.38,.024,.018);
  box(front,0x236987,0,-1.36,.051,5.83,.053,.03);
  box(front,0x7da246,0,-1.307,.051,5.83,.036,.03);
  box(shell,steel,0,0,2.34,2.4,2.65,.05);
  box(shell,white,.63,0,2.68,1.07,2.65,.64);
  function makeFan(parent,x,y,z,id){
    const fan = group(parent,x,y,z);
    disk(fan,dark,0,0,0,.237,.04,id);
    for(let i=0;i<8;i++){
      const arm = group(fan);
      arm.rotation.z = i*Math.PI/4;
      box(arm,steel,0,.124,.026,.066,.144,.014,id).rotation.z = .28;
      box(arm,dark,0,.12,.047,.009,.22,.009,id);
    }
    for(const radius of [.09,.13,.17,.21]){
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius,.004,5,40),materials.get(dark+'-'+id));
      ring.userData.id=id;
      ring.position.z=.046;
      fan.add(ring);
    }
    disk(fan,steel,0,0,.053,.053,.02,id);
  }
  for(const x of [.38,.88]) for(const y of [.99,.46,-.07]) makeFan(shell,x,y,3.015,13);
  box(shell,white,-.56,.025,2.59,.96,1.47,.425,0);
  tag(shell,'EDB',-.56,.58,2.805,.25,.08);
  tag(shell,'⚠ WARNING',-.56,.09,2.805,.29,.072,'#f7b035');
  box(shell,dark,-.56,1.04,2.59,.75,.36,.29,14);
  box(shell,steel,-.56,1.04,2.75,.61,.24,.04,14);
  box(shell,red,.005,0,2.79,.064,2.6,.07,15);
  disk(shell,red,.005,-1.235,2.89,.071,.21,15);
  for(const [index,x] of [-.823,-.302].entries()){
    box(shell,0xc48f64,x,-.882,2.83,.49,.117,.04,index+1);
    const sign = index ? '−' : '+';
    tag(shell,'INPUT1'+sign+'   OUTPUT1'+sign,x,-.776,2.86,.49,.067);
    for(let j=0;j<6;j++){
      const px=x+(j-2.5)*.078;
      box(shell,0xb8c4cb,px,-.924,2.861,.068,.158,.024,3);
      for(const y of [-.88,-.952]) disk(shell,0x596975,px,y,2.88,.019,.02,3);
      box(shell,(j<3)!==Boolean(index)?red:0x202631,px,-1.159,2.855,.047,.32,.05,4);
      shape(shell,cylinder,dark,px,-1.295,2.855,.038,.036,.061,5);
    }
  }
  const hinge = group(shell,-1.145,0,3.02);
  box(hinge,white,.608,0,0,1.216,2.61,.062);
  box(hinge,dark,1.11,-.28,.05,.046,.29,.042);
  tag(hinge,'⚠',.59,.25,.035,.18,.16,'#ffd343');
  const inside = group(hinge,1.21,0,-.04);
  inside.rotation.y = Math.PI;
  box(inside,red,.315,.42,.064,.49,.62,.12,6);
  box(inside,dark,.315,.5,.13,.37,.22,.02,6);
  tag(inside,'ARC-100',.315,.27,.14,.32,.07);
  box(inside,white,.874,.42,.058,.45,.62,.11,7);
  tag(inside,'FIRE ALARM',.874,.42,.12,.38,.065);
  for(let i=0;i<3;i++) box(inside,steel,.77+i*.073,-.055,.075,.041,.35,.04,7);
  box(inside,steel,.615,-.639,.053,.97,.815,.105,8);
  for(let i=0;i<6;i++){
    const x=.41+i%2*.411, y=-.43-Math.floor(i/2)*.218;
    box(inside,0x116257,x,y,.132,.247,.083,.061,8);
    tag(inside,'JX'+(i+1),x,y+.085,.115,.178,.064);
    for(let j=0;j<6;j++) box(inside,0xd6c485,x-.097+j*.039,y,.165,.014,.053,.01,8);
  }
  box(panel,steel,0,0,0,1.5,2.44,.25);
  box(panel,white,0,0,.135,1.42,2.36,.04);
  ['HV','LV','WARNING'].forEach((name,i)=>{
    const x=(i-1)*.425;
    disk(panel,dark,x,.897,.187,.095,.064,12);
    disk(panel,[red,0x408558,0xffb842][i],x,.897,.228,.067,.04,12);
    tag(panel,name,x,.715,.16,.376,.095);
  });
  ['EMERGENCY STOP','EXTRACTION FAN','AEROSOL RELEASE'].forEach((name,i)=>{
    const y=.338-i*.59;
    tag(panel,name,.15,y,.16,.91,.145);
    box(panel,i===0?0xf6b834:steel,-.477,y,.196,.352,.35,.075,9+i);
    disk(panel,i===1?dark:red,-.477,y,.29,.125,.127,9+i);
  });

  // Separate photo study: the B-marked end has its fans on the left.
  box(endB,steel,0,0,-.27,2.54,3,.18);
  box(endB,white,-.62,0,-.09,1.15,2.81,.22);
  for(const x of [-.9,-.35]) for(const y of [1.1,.62,.14]) makeFan(endB,x,y,.04,25);
  for(let i=0;i<3;i++) disk(endB,[0x408558,white,red][i],-.69+i*.07,-.18,.036,.022,.025,25);
  tag(endB,'B',-.34,-.42,.03,.32,.17,'#ffdc47');
  tag(endB,'UN 3536',-.79,-.76,.03,.57,.18,'#ef8c38');
  for(let i=0;i<16;i++) box(endB,dark,-.62,-.99-i*.02,.031,.92,.012,.01);
  box(endB,dark,.55,.95,-.06,.53,.48,.23);
  box(endB,steel,.55,.95,.06,.43,.38,.02);
  disk(endB,red,.46,-1.34,.01,.093,.22);
  for(const x of [.36,.9]){
    box(endB,steel,x,-1.02,-.03,.46,.1,.06);
    for(let j=0;j<6;j++){
      const px=x-.185+j*.074;
      box(endB,dark,px,-1.12,-.02,.052,.17,.055);
      for(const y of [-.996,-1.045]) disk(endB,white,px,y,.012,.018,.027);
    }
  }
  const cabinet=group(endB,.61,-.11,0);
  box(cabinet,0xbfc8cc,0,0,-.11,1.07,1.4,.1);
  for(const x of [-.54,.54]) box(cabinet,white,x,0,.01,.038,1.42,.32);
  for(const y of [.7,.377,.1,-.145,-.451,-.7]) box(cabinet,steel,0,y,.015,1.06,.047,.19);
  const lid=group(cabinet,.56,0,.18);
  box(lid,white,-.55,0,0,1.1,1.42,.04);
  for(const y of [-.6,0,.6]) box(lid,steel,-.55,y,-.028,1.04,.021,.022);
  tag(lid,'⚠',-.55,.15,.023,.19,.19,'#ffda4d');
  for(const [x,y,width] of [[-.34,.536,.285],[-.39,.236,.19],[-.15,.236,.19]]){
    box(cabinet,0x576470,x,y,.025,width,width*.77,.16,19);
    box(cabinet,0xc28c37,x,y-.04,.115,width*.67,.03,.022,19);
    tag(cabinet,'NORATEL',x,y+.02,.109,width*.74,.043);
  }
  for(const x of [-.086,.117]){
    box(cabinet,dark,x,.532,.023,.187,.237,.158,20);
    box(cabinet,steel,x,.507,.111,.176,.129,.024,20);
    tag(cabinet,'EATON',x,.54,.126,.136,.038);
  }
  function terminals(parent,x,y,count,spacing,id){
    for(let i=0;i<count;i++){
      const px=x+i*spacing;
      box(parent,0xabb7bf,px,y,.026,spacing*.92,.141,.125,id);
      for(const dy of [-.038,.038]) disk(parent,dark,px,y+dy,.09,spacing*.17,.012,id);
    }
  }
  terminals(cabinet,.252,.534,8,.032,23);
  terminals(cabinet,.118,.24,4,.079,23);
  terminals(cabinet,-.38,-.574,27,.026,23);
  terminals(cabinet,.362,-.02,5,.031,23);
  function breaker(x,y,width,color){
    box(cabinet,white,x,y,.033,width,.151,.146,21);
    box(cabinet,color,x,y,.123,width*.92,.036,.033,21);
  }
  const labels=['FIRE','QF5','QF8','QF3','','QF7'];
  labels.forEach((label,i)=>{
    const x=-.462+i*.081;
    breaker(x,-.018,.078,i===1||i===2?orange:0x335581);
    if(label) tag(cabinet,label,x,.023,.109,.072,.024);
  });
  breaker(-.464,-.295,.078,0x335581);
  tag(cabinet,'QF6',-.464,-.25,.109,.073,.029);
  breaker(.412,-.577,.18,0x335581);
  for(const [x,y] of [[.032,-.02],[.122,-.02],[.212,-.02],[.302,-.02],[-.464,-.574]]){
    box(cabinet,dark,x,y,.032,.081,.16,.145,22);
    box(cabinet,0xc9b396,x,y,.114,.066,.08,.024,22);
    box(cabinet,orange,x,y+.014,.134,.032,.04,.026,22);
  }
  for(const [id,x,w,title,rating] of [
    [16,-.25,.321,'ND 1AC','24V 40A'],
    [17,.035,.134,'ND DUPS','24V 40A'],
    [18,.335,.271,'ND BAT','24V 7Ah']
  ]){
    box(cabinet,0x215bb2,x,-.298,.041,w,.21,.176,id);
    box(cabinet,white,x,-.224,.132,w,.067,.012,id);
    tag(cabinet,title,x,-.224,.14,w*.89,.042);
    tag(cabinet,rating,x,-.333,.133,w*.83,.033,'#bdd9fb');
    const ports = id===16 ? 7 : id===17 ? 6 : 2;
    const pitch = id===16 ? .035 : .019;
    const strip = id===18 ? x-.068 : x;
    box(cabinet,0x32704f,strip,-.405,.115,ports*pitch,.036,.062,id);
    for(let i=0;i<ports;i++){
      disk(cabinet,white,strip+(i-(ports-1)/2)*pitch,-.405,.149,.006,.01,id);
    }
  }
  box(terminal,steel,0,0,-.072,1.25,.35,.052,24);
  box(terminal,white,0,.217,0,1.24,.073,.41,24);
  shape(terminal,cylinder,dark,0,.39,0,.095,.28,.095,24);
  for(let i=0;i<5;i++){
    const x=-.49+i*.165;
    box(terminal,i===4?0xb7cd58:white,x,0,.012,.158,.31,.188,24);
    tag(terminal,String(i+1),x,.083,.108,.096,.071);
    disk(terminal,dark,x,-.047,.111,.041,.025,24);
  }
  terminals(terminal,.314,0,3,.097,24);
  tag(terminal,'XT10',.41,.121,.104,.256,.069);

  // Each preset defines target, orbit angles, framing and initial door angle.
  const views = {
    '整体':[0,0,0,-58,17,7.85,4.8,0],
    '正面':[0,0,0,-90,0,6.9,3.7,0],
    '电池舱':[-1.2,0,0,-90,8,6.9,3.95,0],
    '电气舱':[-.54,0,3,0,2,4.05,3.65,145],
    'B 端全景':[.42,0,0,0,0,3.96,3.36,127],
    '配电柜':[.61,-.11,0,0,0,1.39,1.56,127],
    'UPS 特写':[.63,-.41,.1,0,0,1.15,.49,127],
    'XT10 近景':[0,.13,0,-12,10,1.58,.99,0],
    '母排特写':[-.56,-1,2.85,0,12,1.31,.79,170],
    '门内设备':[-1.752,0,3.09,0,0,1.66,2.97,180],
    '外部控制':[0,0,0,-12,5,2.1,2.95,0],
    '背面':[0,0,0,90,0,6.9,3.7,0]
  };
  const target = new THREE.Vector3();
  const door = find('#door');
  let yaw, pitch, zoom, view;
  const rad = Math.PI/180;
  const doorSets = [
    [find('#left-pair'),frontDoors.slice(0,2),'左组'],
    [find('#right-pair'),frontDoors.slice(2),'右组'],
    [find('#both-pairs'),frontDoors,'全部']
  ];
  function updateDoors(){
    for(const [control,leaves,label] of doorSets){
      const opened=leaves.every(leaf=>leaf.open);
      control.textContent=label==='全部' ? (opened?'全部关闭':'全部打开') : (opened?'关闭':'打开')+label;
      control.disabled=!shell.visible;
    }
  }
  let animation;
  function swing(leaves,open){
    cancelAnimationFrame(animation);
    for(const leaf of leaves) leaf.open=open;
    updateDoors();
    const start=performance.now();
    const initial=frontDoors.map(leaf=>leaf.angle);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function step(now){
      const t=reduced?1:Math.min(1,(now-start)/700);
      const eased=t*t*(3-2*t);
      frontDoors.forEach((leaf,i)=>{
        const end=leaf.open?88:0;
        leaf.angle=initial[i]+(end-initial[i])*eased;
        leaf.pivot.rotation.y=leaf.side*leaf.angle*rad;
      });
      draw();
      if(t<1) animation=requestAnimationFrame(step);
    }
    step(start);
  }
  for(const [control,leaves] of doorSets){
    control.onclick=()=>{
      if(view!=='正面' && view!=='电池舱') select('正面');
      swing(leaves,!leaves.every(leaf=>leaf.open));
    };
  }
  function draw(){
    const aspect = stage.clientWidth/stage.clientHeight;
    const size = Math.max(views[view][5]/aspect,views[view][6])/zoom;
    camera.top = size/2;
    camera.bottom = -size/2;
    camera.right = aspect*size/2;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    pitch = Math.max(-85,Math.min(85,pitch));
    camera.position.setFromSphericalCoords(15,(90-pitch)*rad,yaw*rad).add(target);
    camera.lookAt(target);
    hinge.rotation.y = -door.value*rad;
    lid.rotation.y = door.value*rad;
    find('output').textContent = door.value+'°';
    renderer.render(scene,camera);
  }
  function select(name,id){
    view=name;
    const [x,y,z,az,el,,,angle] = views[name];
    target.set(x,y,z);
    yaw=az;
    pitch=el;
    zoom=1;
    door.value=angle;
    panel.visible=name==='外部控制';
    endB.visible=['B 端全景','配电柜','UPS 特写'].includes(name);
    terminal.visible=name==='XT10 近景';
    shell.visible=!panel.visible && !endB.visible && !terminal.visible;
    door.disabled=panel.visible || terminal.visible;
    const doorName=find('#door-name');
    if(doorName) doorName.textContent=endB.visible?'B 端配电柜门':'端部电气舱门';
    if(name==='整体'){
      cancelAnimationFrame(animation);
      for(const leaf of frontDoors){
        leaf.angle=0;
        leaf.open=false;
        leaf.pivot.rotation.y=0;
      }
    }
    updateDoors();
    for(const [key,material] of materials){
      material.emissive.setHex(id!==undefined && key.endsWith('-'+id) ? 0x005d68 : 0);
    }
    for(const button of find('#views').children) button.setAttribute('aria-pressed',button.textContent===name);
    [...find('#parts').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===id));
    const info = parts[id];
    find('article h3').textContent = info?.[1] ?? name;
    find('article small').textContent = info?.[2] ?? 'TAR_BESS';
    find('article p').textContent = info?.[4] ?? ({
      '外部控制':'面板单独展示，具体安装位置待确认。',
      'B 端全景':'按 B 标记端面独立重建。左侧六台风扇，右侧配电柜向右开启，下方是两组母排。',
      '配电柜':'从上至下可见变压器与熔断器、支路断路器和继电器、UPS 电源组及底部端子排。',
      'UPS 特写':'从左至右依次为 ND 1AC、ND DUPS 和备用电池。点选蓝色模块查看铭牌信息。',
      'XT10 近景':parts[24][4],
      '门内设备':'上方为消防设备，下方为 JX 接口。拖动滑块观察它们随门移动。',
      '母排特写':'按 INPUT1 与 OUTPUT1 后的正负号辨认两组母排。',
      '电气舱':'左侧为打开的检修门，中央为 EDB，右侧为六台风扇。',
      '正面':'四扇检修门分成左右两组。点击单扇门，或使用下方按钮控制一组门。',
      '电池舱':'每列可见八层电池包、橙色线束和底部控制箱。拖动模型可查看门背及电池架深度。',
      '背面':'背板细节待补充，当前仅展示轮廓。'
    }[name] ?? '选择电气舱查看门内设备，或直接点选模型上的部件。');
    if(name==='电池舱') swing(frontDoors,true);
    else draw();
  }
  function button(parent,text,action){
    const b=document.createElement('button');
    b.textContent=text;
    b.onclick=action;
    find(parent).append(b);
  }
  Object.keys(views).forEach(name=>button('#views',name,()=>select(name)));
  parts.forEach(([short,,,name],i)=>button('#parts',short,()=>select(name,i)));
  for(const link of document.querySelectorAll('[data-part]')){
    link.onclick=()=>{
      const id=Number(link.dataset.part);
      select(parts[id][3],id);
      stage.scrollIntoView({block:'center'});
      canvas.focus({preventScroll:true});
    };
  }
  function magnify(factor){
    zoom=Math.max(.45,Math.min(5,zoom*factor));
    draw();
  }
  find('#plus').onclick=()=>magnify(1.2);
  find('#minus').onclick=()=>magnify(1/1.2);
  find('#reset').onclick=()=>select('整体');
  find('#export').onclick=()=>{
    const model = activeModel();
    model.updateMatrixWorld(true);
    const lines = ['# TAR_BESS V2.2 - approximate geometry, arbitrary units'];
    const point = new THREE.Vector3();
    let offset = 1;
    model.traverse(mesh=>{
      if(!mesh.isMesh || mesh.material.map) return;
      const {attributes,index} = mesh.geometry;
      const part = parts[mesh.userData.id];
      lines.push('g '+(part ? part[2].replace(/[^a-z0-9]+/gi,'_') : 'Enclosure'));
      for(let i=0;i<attributes.position.count;i++){
        point.fromBufferAttribute(attributes.position,i).applyMatrix4(mesh.matrixWorld);
        lines.push('v '+point.toArray().map(value=>value.toFixed(6)).join(' '));
      }
      for(let i=0;i<index.count;i+=3){
        lines.push('f '+[0,1,2].map(j=>offset+index.getX(i+j)).join(' '));
      }
      offset+=attributes.position.count;
    });
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'}));
    link.download=model.name+'.obj';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  };
  door.oninput=()=>{
    if(['正面','背面','电池舱','门内设备','母排特写'].includes(view)){
      const angle=door.value;
      select('电气舱');
      door.value=angle;
    }
    draw();
  };
  canvas.onwheel=e=>{
    e.preventDefault();
    magnify(Math.exp(-e.deltaY*.001));
  };
  canvas.onkeydown=e=>{
    if(!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    yaw+=e.key==='ArrowLeft'?10:e.key==='ArrowRight'?-10:0;
    pitch+=e.key==='ArrowUp'?5:e.key==='ArrowDown'?-5:0;
    draw();
  };
  let drag;
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
  };
  canvas.onpointermove=e=>{
    if(!drag) return;
    yaw=drag.yaw-(e.clientX-drag.x)*.42;
    pitch=drag.pitch+(e.clientY-drag.y)*.35;
    draw();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onpointerup=e=>{
    if(!drag || Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5) return;
    const rect=canvas.getBoundingClientRect();
    const ray=new THREE.Raycaster();
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera);
    const hit=ray.intersectObject(activeModel(),true).find(h=>!h.object.material.map);
    const id=hit?.object.userData.id;
    const leaf=frontDoors[hit?.object.parent.userData.doorIndex];
    if(leaf) swing([leaf],!leaf.open);
    else if(id!==undefined) select(parts[id][3],id);
    else if(hit?.object.parent===hinge) select('电气舱');
    else if(hit?.object.parent===lid) select('配电柜');
  };
  shell.name='TAR_BESS';
  panel.name='TAR_BESS-panel';
  endB.name='TAR_BESS-B';
  terminal.name='TAR_BESS-XT10';
  function activeModel(){
    return [shell,panel,endB,terminal].find(model=>model.visible);
  }
  select('整体');
  new ResizeObserver(()=>{
    renderer.setSize(stage.clientWidth,stage.clientHeight,false);
    draw();
  }).observe(stage);
}
try {
  init();
} catch(error) {
  console.error(error);
  find('#hint').textContent='3D 视图加载失败，请使用支持 WebGL 的浏览器。下方可查阅完整设备索引。';
  find('.zoom').hidden=true;
  find('#door').disabled=true;
  find('#battery-doors').style.display='none';
  find('#export').disabled=true;
  for(const link of document.querySelectorAll('[data-part]')) link.hidden=true;
}

let collapsed=[];
window.addEventListener('beforeprint',()=>{
  collapsed=[...document.querySelectorAll('#aux details:not([open])')];
  for(const branch of collapsed) branch.open=true;
});
window.addEventListener('afterprint',()=>{
  for(const branch of collapsed) branch.open=false;
});
