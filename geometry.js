export const towns = {
  alder: {name:'Alder Bay', landmark:'Harbor lighthouse', pin:0},
  bell: {name:'Bell Hill', landmark:'Clock tower', pin:38}
};
export const sunRadius=28;

// Angular-disc units on a flat toy sky. A town's pin shifts its sightline.
export function shadow(position, pin, moonRadius=31) {
  const offset=position-pin, d=Math.abs(offset), r=sunRadius, m=moonRadius;
  if (![position,pin,m].every(Number.isFinite) || m<=0) throw RangeError('Invalid geometry');
  if (d>=r+m) return {kind:'None',fraction:0,offset};
  if (d<=Math.abs(r-m)) return {kind:m>=r?'Total':'Annular',fraction:Math.min(1,m*m/(r*r)),offset};
  const angle=(a,b)=> Math.acos(Math.max(-1,Math.min(1,(d*d+a*a-b*b)/(2*d*a))));
  const kite=Math.sqrt(Math.max(0,(-d+r+m)*(d+r-m)*(d-r+m)*(d+r+m)));
  const area=r*r*angle(r,m)+m*m*angle(m,r)-kite/2;
  return {kind:'Partial',fraction:Math.min(1,Math.max(0,area/(Math.PI*r*r))),offset};
}