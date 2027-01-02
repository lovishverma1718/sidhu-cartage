// Side-elevation drawings, 16 units to the foot, ground line at y=300.
const B='#0f5bd0',BD='#014198',K='#1a2233',M='#8b93a3';
export const wheel=(x,r=27)=>`<circle cx="${x}" cy="${300-r}" r="${r}" fill="${K}"/><circle cx="${x}" cy="${300-r}" r="${r*.56}" fill="#d9dde4"/><circle cx="${x}" cy="${300-r}" r="${r*.2}" fill="${M}"/>`;
const mark=(m,x,y,s)=>!m?'':`<path transform="translate(${x} ${y}) scale(${s})" fill="#fff" fill-rule="evenodd" d="${m}"/>`;
export const tractor=(m,x=0)=>`<g transform="translate(${x})">
<rect x="250" y="238" width="190" height="12" fill="${K}"/>
<path d="M30 262V214q0-30 20-36l74-18q8-2 12-9l24-44q5-9 14-14l40-20q12-6 26-6h50q12 0 12 12V262H128a36 36 0 0 0-70 0z" fill="${B}"/>
<path d="M30 262v-20h28a36 36 0 0 1 4 20zM126 238h176v24H128a36 36 0 0 0-6-24z" fill="${BD}"/>
<path d="M141 158l23-43q3-6 10-6h10v52h-38q-7 0-5-3z" fill="#10264d"/><path d="M147 154l20-38q2-3 6-3l-14 41z" fill="#5f8fd6"/>
<path d="M190 104h38v140h-52v-80h14z" fill="none" stroke="${BD}" stroke-width="2"/><rect x="194" y="112" width="29" height="48" rx="4" fill="#10264d"/>
<path d="M250 96l22-6v28l-18 6z" fill="#10264d"/>
<path d="M31 206l13-24 4 0v52H31z" fill="#c9d0db"/><path d="M33 210h13M32 218h15M32 226h15" stroke="${K}" stroke-width="2.5"/>
<path d="M58 200l30-10v11q-12 9-30 8z" fill="#f4f1e6"/><path d="M80 192l10-3v10l-8 3z" fill="#f0912f"/>
<path d="M132 176h8v-26h-8z" fill="${K}"/><rect x="132" y="250" width="44" height="6" fill="#d9dde4"/>
<rect x="302" y="82" width="10" height="160" fill="${K}"/>${mark(m,236,176,.034)}${wheel(93)}</g>`;
const tape=(x,y,w)=>{let s='';for(let i=0;i<w-20;i+=36)s+=`<rect x="${x+i}" y="${y}" width="20" height="5" fill="#c8202b"/>`;return `<rect x="${x}" y="${y}" width="${w}" height="5" fill="#fff"/>`+s};
// full logo centred on the side of a box, on a plain panel so the ribs don't cross it
const side=(d,cx)=>!d?'':`<rect x="${cx-160}" y="94" width="320" height="132" fill="#f7f8fa"/><path transform="translate(${cx-144} 107.5) scale(.1043)" fill="${BD}" fill-rule="evenodd" d="${d}"/>`;
export const trailer=(x,ft,{open=false,gate=false,single=false,logo=''}={})=>{const w=ft*16,e=x+w;let ribs='';for(let i=x+32;i<e-10;i+=32)ribs+=`<path d="M${i} 84V232" stroke="#d7dbe2" stroke-width="1.5"/>`;
return `<rect x="${x}" y="80" width="${w}" height="164" fill="#f7f8fa" stroke="#aeb5c1" stroke-width="2"/>${open?`<rect x="${x+5}" y="90" width="${w-10}" height="146" fill="#2b3446"/><rect x="${x+5}" y="90" width="${w-10}" height="10" fill="#1e2636"/>`:ribs}${side(logo,x+w/2)}
${tape(x+2,237,w-4)}<rect x="${x+10}" y="244" width="${w-20}" height="5" fill="${K}"/>
${ft>30?`<path d="M${x+178} 249v36h-6v5h24v-5h-6v-36z" fill="${M}"/>`:''}
${single?wheel(e-70):wheel(e-122)+wheel(e-66)}<path d="M${e-8} 249v26h-14v4h20v-30z" fill="${K}"/>
${gate?`<path d="M${e} 247h78v7h-78zM${e-30} 256l34 18 40-20" fill="none" stroke="${K}" stroke-width="7"/>`:''}`};
export const daycab=(m,x=0)=>`<g transform="translate(${x})"><path d="M20 262v-54q0-14 12-18l52-12 26-50q4-8 14-8h54q8 0 8 8v134H112a34 34 0 0 0-66 0z" fill="${B}"/><path d="M20 262v-18h28a34 34 0 0 0-2 18zM110 244h76v18h-74z" fill="${BD}"/>
<path d="M96 176l22-42q2-4 7-4h7v46z" fill="#10264d"/><path d="M138 130h34v48h-34z" fill="#10264d"/><path d="M21 200l12-8v44H21z" fill="#c9d0db"/><path d="M44 200l24-6v9q-10 6-24 5z" fill="#f4f1e6"/>${mark(m,143,188,.028)}${wheel(79)}</g>`;
const forklift=x=>`<path d="M${x} 110h8v158h-8zM${x+14} 110h8v158h-8z" fill="${K}"/><path d="M${x-62} 244h64v7h-64z" fill="${K}"/><path d="M${x+24} 186h34l12-52h50l6 52 26 6v46l-128 12z" fill="#c8202b"/><path d="M${x+60} 140h52l5 46h-66z" fill="#2b3446"/><path d="M${x+66} 130h58v8h-58z" fill="${K}"/><path d="M${x+84} 172h22v14h-22z" fill="${K}"/>`;
const sv=(b,t,vb='0 40 1200 264')=>`<svg viewBox="${vb}" role="img" aria-label="${t}"><rect x="-100" y="300" width="1500" height="3" fill="#b9b2a8"/>${b}</svg>`;
const load=`<rect x="250" y="176" width="150" height="16" fill="#d3a570"/><rect x="250" y="194" width="150" height="16" fill="#c4955f"/><rect x="250" y="212" width="150" height="16" fill="#d3a570"/><path d="M285 174v56M365 174v56" stroke="${K}" stroke-width="4"/><rect x="416" y="166" width="66" height="62" fill="#dfe4ea"/><rect x="488" y="166" width="66" height="62" fill="#cfd6de"/>`;
export const fleet=(m,logo)=>({
 v53:sv(tractor()+trailer(330,53,{logo})+wheel(352)+wheel(408),'Highway tractor with a 53-foot dry van'),
 v48:sv(tractor()+trailer(330,48,{logo})+wheel(352)+wheel(408),'Highway tractor with a 48-foot dry van'),
 pup:sv(daycab('',110)+`<rect x="290" y="238" width="120" height="12" fill="${K}"/>`+trailer(320,28,{single:true,logo})+wheel(350)+wheel(404),'Day cab with a pup trailer'),
 gate:sv(tractor()+trailer(330,48,{gate:true,logo})+wheel(352)+wheel(408),'Dry van trailer with a tailgate'),
 straight:sv(daycab('',110)+`<rect x="296" y="240" width="380" height="12" fill="${K}"/><rect x="306" y="90" width="384" height="152" fill="#f7f8fa" stroke="#aeb5c1" stroke-width="2"/>${[...Array(11)].map((_,i)=>`<path d="M${338+i*32} 94V232" stroke="#d7dbe2" stroke-width="1.5"/>`).join('')}${side(logo,498)}${tape(308,235,380)}<path d="M690 244h78v7h-78zM660 256l34 18 40-20" fill="none" stroke="${K}" stroke-width="7"/>`+wheel(560),'Straight truck with a liftgate'),
 flat:sv(daycab(m,60)+`<g><rect x="240" y="228" width="420" height="12" fill="${BD}"/><rect x="240" y="240" width="410" height="10" fill="${K}"/><rect x="240" y="130" width="8" height="98" fill="${K}"/>${load}</g>`+wheel(490)+wheel(546)+forklift(700)+wheel(742,25)+wheel(838,20),'Flatbed straight truck with a Moffett forklift')
});
export const rig=()=>`<svg id="load-svg" viewBox="20 60 1180 246" role="img" aria-label="Cutaway of a 53-foot trailer filling with pallets"><rect x="-400" y="300" width="2400" height="3" fill="#b9b2a8"/>${tractor()}${trailer(330,53,{open:true})}${wheel(352)}${wheel(408)}<g id="pallets"></g></svg>`;
