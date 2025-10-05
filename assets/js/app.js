// === Helpers ===
const fmtCard=(v)=>v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
const fmtExpiry=(v)=>{const d=v.replace(/\D/g,'').slice(0,4);return (d.length<=2)?d:d.slice(0,2)+'/'+d.slice(2);};
const toUpper=(s)=>s.toUpperCase();
const el=(id)=>document.getElementById(id);

// Inputs
const bank=el('bank'), type=el('type'), brand=el('brand');
const number=el('number'), nameI=el('name'), expiry=el('expiry'), cvvI=el('cvvInput');

// Outputs
const bankName=el('bankName'), cardNumber=el('cardNumber'), cardNumberBack=el('cardNumberBack'),
      holderName=el('holderName'), exp=el('exp'), brandFront=el('brandFront'), brandBack=el('brandBack');

// Logos: versión legible y ligera (VISA con texto dentro de SVG para nitidez)
const logos = {
  visa: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 22" width="48" height="22" role="img" aria-label="VISA">
      <text x="0" y="17"
            font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif"
            font-size="18" font-weight="800" letter-spacing="1"
            fill="#ffffff">VISA</text>
    </svg>
  `,
  mc: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 40" width="48" aria-label="Mastercard">
      <circle cx="24" cy="20" r="12" fill="#EB001B"/>
      <circle cx="40" cy="20" r="12" fill="#F79E1B"/>
      <path d="M32 8a12 12 0 0 0 0 24a12 12 0 0 0 0-24z" fill="#FF5F00"/>
    </svg>
  `,
  generic: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 20" width="40" aria-label="GEN">
      <rect x="0" y="6" width="48" height="8" rx="4" fill="#e2e8f0"/>
    </svg>
  `
};

function drawBrand(target, val){
  target.innerHTML = (val==='visa')?logos.visa: (val==='mc')?logos.mc: logos.generic;
}
drawBrand(brandFront, brand.value); drawBrand(brandBack, brand.value);

// Bindings (alineación y formato)
bank.addEventListener('input', ()=> bankName.textContent = (bank.value||'BANK NAME').toUpperCase());
nameI.addEventListener('input', ()=> holderName.textContent = toUpper(nameI.value||'NOMBRE APELLIDO'));
number.addEventListener('input', ()=>{
  number.value = fmtCard(number.value);
  const v = number.value || '1234 5678 9876 5432';
  cardNumber.textContent = v; cardNumberBack.textContent = v;
});
expiry.addEventListener('input', ()=>{ expiry.value = fmtExpiry(expiry.value); exp.textContent = expiry.value || '10/24'; });
cvvI.addEventListener('input', ()=> el('cvv').textContent = cvvI.value.replace(/\D/g,'').slice(0,4) || '999');
brand.addEventListener('change', ()=>{ drawBrand(brandFront, brand.value); drawBrand(brandBack, brand.value); });

// Fondos (presets + color personalizado)
const presets=[
  {name:'Indigo Nebula', bg:'linear-gradient(135deg,#312e81,#1f2937 60%)', tx:'radial-gradient(80px 80px at 30% 40%, rgba(99,102,241,.8), transparent 60%), radial-gradient(120px 120px at 80% 10%, rgba(6,182,212,.7), transparent 65%)'},
  {name:'Emerald Wave', bg:'linear-gradient(135deg,#065f46,#0f172a 60%)', tx:'radial-gradient(90px 90px at 70% 20%, rgba(16,185,129,.7), transparent 65%), radial-gradient(120px 120px at 10% 90%, rgba(34,197,94,.6), transparent 65%)'},
  {name:'Sunset', bg:'linear-gradient(135deg,#7c2d12,#0f172a 60%)', tx:'radial-gradient(120px 120px at 85% 15%, rgba(245,158,11,.75), transparent 60%), radial-gradient(100px 100px at 15% 85%, rgba(239,68,68,.6), transparent 65%)'},
  {name:'Steel', bg:'linear-gradient(135deg,#334155,#0b1223 70%)', tx:'repeating-conic-gradient(from 0deg, rgba(255,255,255,.15) 0 6deg, transparent 6deg 12deg)'},
  {name:'Purple Mist', bg:'linear-gradient(135deg,#6d28d9,#0f172a 60%)', tx:'radial-gradient(100px 100px at 20% 20%, rgba(147,51,234,.7), transparent 60%), radial-gradient(90px 90px at 80% 80%, rgba(59,130,246,.55), transparent 65%)'}
];
const bgPicker=el('bgPicker');
function applyPreset(p){ ['frontBg','backBg'].forEach(id=>el(id).style.background=p.bg); ['frontTx','backTx'].forEach(id=>el(id).style.background=p.tx); }

presets.forEach((p,i)=>{ const sw=document.createElement('label'); sw.className='swatch'; sw.title=p.name; sw.style.background=p.bg;
  sw.innerHTML=`<input type="radio" name="bg" ${i===0?'checked':''}>`; sw.addEventListener('change', ()=>applyPreset(p)); bgPicker.appendChild(sw); });
const custom=document.createElement('label'); custom.className='swatch'; custom.title='Color personalizado';
custom.innerHTML=`<input type="color" value="#0ea5e9">`;
custom.querySelector('input').addEventListener('input',(e)=>{ const c=e.target.value; applyPreset({bg:`linear-gradient(135deg, ${c}, #0f172a 60%)`, tx:`radial-gradient(100px 100px at 70% 20%, ${hexToRgba(c,.5)}, transparent 65%)`}); });
bgPicker.appendChild(custom);
applyPreset(presets[0]);

function hexToRgba(hex,a){ const m=hex.replace('#',''); const n=parseInt(m,16); const r=(n>>16)&255,g=(n>>8)&255,b=n&255; return `rgba(${r},${g},${b},${a})`; }

// Export
const stage=document.querySelector('.cards');
function downloadPNG(){ html2canvas(stage,{backgroundColor:null,scale:2}).then(canvas=>{ const a=document.createElement('a'); a.href=canvas.toDataURL('image/png'); a.download='card-mockup.png'; a.click(); }); }
function downloadPDF(){ html2canvas(stage,{backgroundColor:'#0b1223',scale:2}).then(canvas=>{ const img=canvas.toDataURL('image/png'); const {jsPDF}=window.jspdf; const pdf=new jsPDF({orientation:'landscape',unit:'pt',format:'a4'}); const W=pdf.internal.pageSize.getWidth(), H=pdf.internal.pageSize.getHeight(); const r=Math.min(W*0.9/canvas.width, H*0.9/canvas.height); const w=canvas.width*r, h=canvas.height*r; pdf.addImage(img,'PNG',(W-w)/2,(H-h)/2,w,h); pdf.save('card-mockup.pdf'); }); }
function printStage(){ html2canvas(stage,{backgroundColor:'#0b1223',scale:2}).then(c=>{ const w=window.open(''); if(!w) return; w.document.write(`<img src="${c.toDataURL('image/png')}">`); w.document.close(); w.focus(); w.print(); }); }
document.getElementById('btnPng').onclick=downloadPNG;
document.getElementById('btnPdf').onclick=downloadPDF;
document.getElementById('btnPrint').onclick=printStage;

// Toggle frente/reverso en móviles
const btnFlip=el('btnFlip'); let showBack=false; toggleView();
function toggleView(){ const f=el('cardFront'), b=el('cardBack'); if(window.innerWidth<640){ f.style.display=showBack?'none':'grid'; b.style.display=showBack?'flex':'none'; } else { f.style.display='grid'; b.style.display='flex'; } }
btnFlip.addEventListener('click', ()=>{ showBack=!showBack; toggleView(); });
window.addEventListener('resize', toggleView);
