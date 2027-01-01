export const studies=["orbit","steps"];
export const dimensions={narrow:[320,420],middle:[600,400],wide:[960,420]};
export const presets={
  orbit:{study:"orbit",small:480,medium:840},
  steps:{study:"steps",small:480,medium:840},
  compact:{study:"orbit",small:400,medium:700},
  expansive:{study:"steps",small:600,medium:1000}
};
export function choose(width,s){
  if(!Number.isFinite(width)||width<0||!studies.includes(s.study)||
    ![400,480,600].includes(s.small)||![700,840,1000].includes(s.medium))return null;
  const variant=width<=s.small?"narrow":width<=s.medium?"middle":"wide";
  return {variant,file:s.study+"-"+variant+".svg",dimensions:dimensions[variant]};
}
