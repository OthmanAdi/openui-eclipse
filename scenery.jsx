import React,{useId} from 'react';
import {shadow,towns,sunRadius} from './geometry.js';
const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')+')';
function Pine({x,y,h}) {return <g transform={`translate(${x} ${y}) scale(${h/40})`}><path d="M0 -40 -8 -21 -5 -22 -12 -10 -7 -12 -15 -2 15 -2 7 -12 12 -10 5 -22 8 -21Z"/><rect x="-1.5" y="-3" width="3" height="8"/></g>}
function House({x,y,w,h,roof,wall,lit}) {return <g transform={`translate(${x} ${y})`}><rect x="0" y={-h} width={w} height={h} fill={wall}/><path d={`M-3 ${-h}l${w*.52} ${-w*.42} ${w*.56} ${w*.42}Z`} fill={roof}/><rect x={w*.72} y={-h-w*.29} width="3" height={w*.25} fill={roof}/>{[.15,.62].map(n=><g key={n}><rect x={w*n} y={-h*.77} width={w*.18} height={h*.24} fill={lit}/><path d={`M${w*(n+.09)} ${-h*.77}v${h*.24}`} stroke={wall} strokeWidth=".8"/></g>)}<rect x={w*.42} y={-h*.36} width={w*.15} height={h*.36} fill={roof}/></g>}
function Lighthouse({night}) {return <g transform="translate(134 202)"><path d="M-9 0 -5 -56 6 -56 12 0Z" fill={night?'#bbc2ac':'#f3d9a1'}/><path d="M-7 -26 8 -30 7 -39 -6 -35Z" fill="#b65d48"/><path d="M-6 -57h13v-10H-6Z" fill="#ffd47c" stroke="#28394a" strokeWidth="2"/><path d="M-10 -67 0 -75 11 -67ZM-10 -55h21v3h-21Z" fill="#25394b"/><path d="M0 -75v-4m-9 21h19M-2 -63v6m4 -6v6" stroke="#223447" strokeWidth="1.5"/><path d="M-2 -5v-8a2.5 2.5 0 0 1 5 0v8Z" fill="#364b51"/></g>}
function ClockTower({night}) {return <g transform="translate(247 213)" strokeLinejoin="round"><path d="M-10 0v-62H8V0Z" fill={night?'#657487':'#d18c61'}/><path d="M-13 -61v-18h24v18Z" fill={night?'#89909a':'#e9b77f'}/><path d="M-16 -79 -2 -96 14 -79Z" fill="#554951"/><path d="M-2 -95v-7" stroke="#504954"/><circle cx="-1" cy="-70" r="6" fill="#ffdfaa"/><path d="M-1 -74v4l4 2" fill="none" stroke="#51424b" strokeWidth="1.6"/>{[-46,-28].map(y=><path key={y} d={`M-4 ${y}v-6a3 3 0 0 1 6 0v6Z`} fill="#574b50"/>)}</g>}
export function Sky({town,position,moonRadius,large=false}) {
 const id=useId().replace(/:/g,''),key=(s)=>id+s,ref=s=>'url(#'+key(s)+')';
 const info=shadow(position,towns[town].pin,moonRadius),dark=info.fraction**3,night=dark>.6,bay=town==='alder';
 const top=mix([127,173,187],[22,31,53],dark),bottom=mix([255,205,145],[111,127,144],dark);
 const far=mix([173,151,134],[74,94,115],dark),mid=mix([118,132,126],[52,80,95],dark),front=mix([73,97,96],[35,59,74],dark);
 const total=info.kind==='Total';
 const sx=181,sy=81,r=29,moonX=sx+info.offset*r/sunRadius,m=moonRadius*r/sunRadius;
 const land=bay?'M0 209 25 203 44 206 81 197 119 191 152 194 176 199 186 208 212 215 242 219 281 220 314 213 360 207V255H0Z':'M0 213Q40 185 70 199T140 204Q178 189 210 194T279 208Q318 195 360 199V255H0Z';
 return <svg className="sky" viewBox={large?"0 25 360 217":"0 0 360 252"} role="img" aria-label={towns[town].name+' skyline with simulated Sun and Moon'} preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id={key('sky')} x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor={top}/><stop offset="1" stopColor={bottom}/></linearGradient>
 <radialGradient id={key('glow')}><stop offset=".2" stopColor="#fff5c3" stopOpacity=".87"/><stop offset=".5" stopColor="#ffdc97" stopOpacity=".36"/><stop offset="1" stopColor="#fff4cc" stopOpacity="0"/></radialGradient>
 <radialGradient id={key('corona')}>
  <stop offset=".31" stopColor="#fff5da"/>
  <stop offset=".47" stopColor="#ffe8b7" stopOpacity=".84"/>
  <stop offset=".64" stopColor="#b9d1db" stopOpacity=".24"/>
  <stop offset="1" stopColor="#b9d1db" stopOpacity="0"/>
 </radialGradient>
 <mask id={key('eclipse')}><rect width="360" height="252" fill="white"/><circle cx={moonX} cy={sy} r={m} fill="black"/></mask>
 <pattern id={key('grain')} width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" fill="none" stroke="#151b29" strokeWidth=".38" opacity=".29"/></pattern>
 </defs><rect width="360" height="252" fill={ref('sky')}/>
 {Array.from({length:42},(_,i)=><circle key={i} cx={(i*71+13)%360} cy={(i*47+7)%147} r={i%4===0?1:.6} fill="#fff3d4" opacity={dark*.86}/>)}
 {total&&<g>
  <circle cx={sx} cy={sy} r={r*2.35} fill={ref('corona')}/>
  {Array.from({length:42},(_,i)=><path key={i} d={`M${sx-1} ${sy-r} Q${sx+2} ${sy-r-11} ${sx+((i*5)%9)-5} ${sy-r-7-(i*13)%28}`} transform={`rotate(${i*360/42} ${sx} ${sy})`} stroke="#ffe8b7" strokeWidth={(i%3+2)*.24} strokeOpacity={.13+(i%6)*.045} fill="none"/>)}
 </g>}
 <g mask={ref('eclipse')}><circle cx={sx} cy={sy} r={r*2.35} fill={ref('glow')}/><g opacity={.32+dark*.4}>{Array.from({length:48},(_,i)=><path key={i} d={`M${sx} ${sy-r-1}l-.65 -${3+(i*7%11)} 1.25 0Z`} transform={`rotate(${i*7.5} ${sx} ${sy})`} fill="#ffe5ab"/>)}</g><circle cx={sx} cy={sy} r={r} fill="#fff0b0"/></g>
 {dark>.5&&<circle cx={moonX} cy={sy} r={m} fill={mix([82,101,119],[23,31,49],dark)} opacity={dark}/>}
 <g stroke="#fff1ce" opacity={.35-.18*dark} strokeLinecap="round" fill="none">{[0,1,2,3,4,5].map(i=><path key={i} d={`M${(i*71+20)%310} ${102+i*8}q12 -1 30 0m4 0h8`} strokeWidth={i%2?1:1.6}/>)}</g>
 <path d="M0 162 25 151 45 156 78 137 113 153 145 142 175 155 206 133 220 139 240 126 282 148 310 139 360 162V252H0Z" fill={far}/>
 <path d={bay?'M0 172 29 164 62 174 96 162 124 169 145 160 166 171 201 163 226 172 269 155 305 172 332 163 360 171V252H0Z':'M0 176Q50 148 86 165T177 158Q210 142 242 159T317 151Q345 150 360 154V252H0Z'} fill={mid}/>
 <path d="M0 194Q31 186 58 191T139 183Q179 171 223 185T303 177Q331 168 360 173V252H0Z" fill={front}/>
 {bay?<><path d="M0 186q103 -4 185 1t175 -2v67H0Z" fill={mix([117,157,154],[73,100,116],dark)}/>{Array.from({length:38},(_,i)=><path key={i} d={`M${i*43%360} ${191+i*11%44}h${5+i*7%27}`} stroke={bottom} opacity=".42" strokeWidth=".9"/>)}</>:null}
 <path d={land} fill={mix([94,107,91],[37,55,66],dark)}/>
 {bay?<Lighthouse night={night}/>:<ClockTower night={night}/>}
 {(bay?[[16,207,18,11],[43,203,21,15],[67,198,19,12],[92,196,16,11],[147,198,13,9]]:[[18,212,25,15],[47,206,23,21],[70,206,18,16],[109,214,25,20],[148,205,22,17],[175,201,20,19],[199,201,25,15],[263,208,26,18],[290,211,22,19],[319,206,23,18]]).map(([x,y,w,h])=><House key={x} {...{x,y,w,h}} wall={mix([221,174+x%28,130],[89,103,112],dark)} roof={mix([147,87+x%12,71],[44,56,69],dark)} lit={night?'#ffd18d':'#576b6b'}/>)}
 <path d={bay?'M0 230q32 -12 55 -7 33 4 60 15t70 4q56 -10 89 -7t86 -16v33H0Z':'M0 226q54 -18 98 -9t105 3q50 -9 93 -2t64 -7v41H0Z'} fill={mix([53,80,75],[24,40,52],dark)}/>
 <g fill={mix([44,68,64],[22,37,48],dark)}>{(bay?[[6,235,49],[23,227,29],[326,226,28],[350,229,50]]:[[6,228,35],[27,225,22],[334,224,40],[351,224,49]]).map(([x,y,h])=><Pine key={x} {...{x,y,h}}/>)}</g>
 {large&&<g transform="translate(138 238)" fill="#192832"><circle cx="0" cy="-20" r="4"/><path d="M-3 -17 3 -17 6 -7 2 -7 3 0h-3l-1 -7 -2 7h-3l2 -10 -3 1 -1 -2Z"/><path d="M2 -15 7 -17 10 -23" fill="none" stroke="#192832" strokeWidth="2"/></g>}
 <rect width="360" height="252" fill={ref('grain')} pointerEvents="none"/></svg>
}
