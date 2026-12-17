
const ICONS={
 face:'<svg viewBox="0 0 24 24"><path d="M12 3c4 0 7 3 7 8s-3 10-7 10-7-5-7-10 3-8 7-8z"/><path d="M9 15c1.5 1.2 4.5 1.2 6 0"/></svg>',
 hair:'<svg viewBox="0 0 24 24"><path d="M5 20c0-9 3-16 7-16s7 7 7 16"/><path d="M9 20c0-6 1-11 3-13M15 20c0-6-1-11-3-13"/></svg>',
 drop:'<svg viewBox="0 0 24 24"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
 body:'<svg viewBox="0 0 24 24"><path d="M8 3c0 5 2 6 2 9s-3 4-3 9M16 3c0 5-2 6-2 9s3 4 3 9"/></svg>',
 brow:'<svg viewBox="0 0 24 24"><path d="M3 11c3-4 7-4 9-2M21 11c-3-4-7-4-9-2"/><circle cx="7.5" cy="15" r="1.5"/><circle cx="16.5" cy="15" r="1.5"/></svg>',
 lash:'<svg viewBox="0 0 24 24"><path d="M3 12c4 5 14 5 18 0"/><path d="M6 14.5l-1.5 3M10 15.8l-.5 3.2M14 15.8l.5 3.2M18 14.5l1.5 3"/></svg>'
};
const SERVICES=[
 {id:'harm',name:'Harmonização facial',dur:'60 min',price:390,icon:'face',desc:'Equilíbrio e contorno com naturalidade'},
 {id:'tric',name:'Tricologia',dur:'50 min',price:180,icon:'hair',desc:'Tratamento de queda de cabelo'},
 {id:'limp',name:'Limpeza de pele',dur:'70 min',price:150,icon:'drop',desc:'Estética facial · tratamento de acne'},
 {id:'corp',name:'Estética corporal',dur:'60 min',price:160,icon:'body',desc:'Protocolos para contorno e firmeza'},
 {id:'sobr',name:'Design de sobrancelhas',dur:'40 min',price:60,icon:'brow',desc:'Desenho personalizado ao seu rosto'},
 {id:'cil',name:'Alongamento de cílios',dur:'90 min',price:170,icon:'lash',desc:'Fio a fio ou volume, olhar marcante'}
];
const TIMES=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
const WDL=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const MON=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const brl=v=>'R$ '+v;


const STORE='blaya_agendamentos';
const loadBookings=()=>JSON.parse(localStorage.getItem(STORE)||'[]');
const saveBooking=b=>{const a=loadBookings();a.push(b);localStorage.setItem(STORE,JSON.stringify(a))};
const DEMO=new URLSearchParams(location.search).get('demo')==='1';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function demoCursor(){const cur=document.getElementById('cursor');cur.style.display='block';
  const moveTo=async el=>{const r=el.getBoundingClientRect();cur.style.left=r.left+r.width/2+'px';cur.style.top=r.top+r.height/2+'px';await wait(800)};
  const tap=async el=>{await moveTo(el);cur.classList.remove('tap');void cur.offsetWidth;cur.classList.add('tap');el.classList.add('tap');await wait(180);el.classList.remove('tap');el.click();await wait(500)};
  return {cur,moveTo,tap}}
