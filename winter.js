/* ===== شكل شتوي + مبدّل الأشكال ===== */
(function(){
  var LK='wlook_v1', PK='wpal_v1';
  var W={
    'تلج أبيض':{bg1:'#f7fcff',bg2:'#e4f2fe',bg3:'#ffffff',ink:'#1d3f57',ink2:'#5d80a0',rose:'#a9d4f4',lav:'#c6dff7',blue:'#8fc7ee',shadow:'rgba(90,140,180,.30)'},
    'صنوبر':{bg1:'#f2fbf7',bg2:'#dcefe6',bg3:'#f8fdfa',ink:'#1f4436',ink2:'#4f7a68',rose:'#9fd3c0',lav:'#b8dfd2',blue:'#8cc7b6',shadow:'rgba(60,120,100,.28)'}
  };
  var look='plush', pal='تلج أبيض';
  try{look=localStorage.getItem(LK)||'plush'}catch(e){}
  try{pal=localStorage.getItem(PK)||'تلج أبيض'}catch(e){}
  if(!W[pal])pal='تلج أبيض';
  var KEYS=['bg1','bg2','bg3','ink','ink2','rose','lav','blue','shadow'];

  function applyLook(){
    var r=document.documentElement;
    if(look==='winter'){
      r.setAttribute('data-look','winter');
      var v=W[pal];
      KEYS.forEach(function(k){r.style.setProperty('--p-'+k,v[k],'important')});
    }else{
      r.removeAttribute('data-look');
      KEYS.forEach(function(k){r.style.removeProperty('--p-'+k)});
    }
  }
  function save(){try{localStorage.setItem(LK,look);localStorage.setItem(PK,pal)}catch(e){}}

  function mark(){
    var a=document.querySelectorAll('[data-wl]');
    for(var i=0;i<a.length;i++){a[i].classList.toggle('on',a[i].getAttribute('data-wl')===look)}
    var b=document.querySelectorAll('[data-wp]');
    for(var j=0;j<b.length;j++){b[j].classList.toggle('on',b[j].getAttribute('data-wp')===pal)}
    var row=document.getElementById('wpalrow');
    if(row)row.style.display=(look==='winter')?'':'none';
  }

  function build(){
    var s=document.getElementById('tsheet');
    if(!s||s.getAttribute('data-wl')==='1'){mark();return}
    var body=s.querySelector('.tsbody');
    if(!body)return;
    s.setAttribute('data-wl','1');
    var box=document.createElement('div');
    box.className='wlooks';
    var palBtns='';
    Object.keys(W).forEach(function(name){
      var v=W[name];
      palBtns+='<button type="button" data-wp="'+name+'"><span class="dot" style="background:linear-gradient(140deg,'+v.rose+','+v.lav+')"></span><span>'+name+'</span></button>';
    });
    box.innerHTML='<div class="wlook-t">الشكل</div>'
      +'<div class="wlook-row"><button type="button" data-wl="plush">🧸 قطيفة</button><button type="button" data-wl="winter">❄️ شتوي</button></div>'
      +'<div class="wpal" id="wpalrow">'+palBtns+'</div>';
    body.insertBefore(box, body.firstChild);
    box.addEventListener('click',function(e){
      var l=e.target.closest('[data-wl]');
      if(l){look=l.getAttribute('data-wl');applyLook();save();mark();return}
      var p=e.target.closest('[data-wp]');
      if(p){pal=p.getAttribute('data-wp');if(look!=='winter'){look='winter'};applyLook();save();mark()}
    });
    mark();
  }

  applyLook();
  var mo=new MutationObserver(function(){
    var s=document.getElementById('tsheet');
    if(s&&!s.hidden&&s.getAttribute('data-wl')!=='1')build();
  });
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  setTimeout(build,1200);
  window.winterLook={set:function(l){look=l;applyLook();save();mark()},get:function(){return look}};
})();
