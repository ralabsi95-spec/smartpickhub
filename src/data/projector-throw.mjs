// Pure 16:9 projection geometry, never a room-fit or optical range validator.
export const PROJECTOR_THROW_SLUG = 'portable-projectors-us-uk';
export const defaultDiagonal = 80;
export const minDiagonal = 1;
export const maxDiagonal = 300;
const INCH_TO_METRE = 0.0254;

// Exact current maker pages: single listed optical throw ratio (BenQ fixed
// zoom, XGIMI optical zoom listed as absent). XGIMI 1920×1080 source
// evidence, and explicit 16:9 on MoGo 4 and MoGo 4 Laser.
// Vibe One source publishes 1920×1080, not an aspect-ratio field;
// the calculation is explicitly conditional on a 16:9 optical picture.
const examples = [
  {name:'XGIMI MoGo 4 Portable Projector', ratio:1.2, market:'UK',source:'https://uk.xgimi.com/products/mogo-4', listedRange:[40,200], recommendedRange:[60,120]},
  {name:'BenQ GV50 Portable Laser Projector', ratio:1.2, market:'US',source:'https://www.benq.com/en-us/projector/portable/gv50/spec.html'},
  {name:'BenQ GV32 Portable LED Projector', ratio:1.2, market:'US',source:'https://www.benq.com/en-us/projector/portable/gv32/spec.html'},
  {name:'XGIMI MoGo 4 Laser WK03K', ratio:1.2, market:'US',source:'https://us.xgimi.com/products/mogo-4-laser',listedRange:[40,200],recommendedRange:[60,120]},
  {name:'BenQ GS50 portable projector', ratio:1.21, market:'US',source:'https://www.benq.com/en-us/projector/portable/gs50/spec.html'},
  {name:'XGIMI Vibe One Battery Powered portable projector',ratio:1.3,market:'US',source:'https://us.xgimi.com/products/vibe-one-battery-powered',listedRange:[45,150],recommendedRange:[60,120],aspectNote:'16:9 estimate based on 1920 × 1080 resolution'},
  {name:'Optoma ML1080ST short-throw portable projector',ratio:0.78,market:'UK',source:'https://www.optoma.co.uk/product/ml1080st',listedRange:[60,100]}
];

/** @param {{slug?:string,products?:Array<{name:string,source?:string}>}} guide @param {string[]} ids */
export function projectorThrowRows(guide,ids) {
  if(guide.slug!==PROJECTOR_THROW_SLUG) return [];
  return examples.map(example=>{
    const i=guide.products?.findIndex(product=>product.name===example.name && product.source===example.source) ?? -1;
    if(i<0 || !ids[i]) throw new Error('Missing exact projector model, source or card anchor: '+example.name);
    return {...example,anchor:ids[i]};
  });
}

/** @param {unknown} input @param {number} ratio */
export function estimateProjectorThrow(input,ratio) {
  if(typeof input!=='number' && (typeof input!=='string' || !/^\d+(?:\.\d+)?$/.test(input.trim()))) {
    throw new Error('Enter a screen diagonal between 1 and 300 inches.');
  }
  const diagonal=Number(input);
  if(!Number.isFinite(diagonal)||diagonal<minDiagonal||diagonal>maxDiagonal) {
    throw new Error('Enter a screen diagonal between 1 and 300 inches.');
  }
  if(!Number.isFinite(ratio)||ratio<=0) throw new Error('Invalid documented throw ratio.');
  const width=diagonal*16/Math.hypot(16,9);
  const height=diagonal*9/Math.hypot(16,9);
  const distance=width*ratio;
  return {diagonal,width,height,distance,distanceMetres:distance*INCH_TO_METRE};
}

/** @param {number} diagonal @param {number[]} [listed] @param {number[]} [recommended] */
export function projectorRangeNote(diagonal,listed,recommended) {
  if(!listed) return 'Check exact model manual for optical picture and distance limits.';
  if(diagonal<listed[0]||diagonal>listed[1]) return 'Outside maker-listed image size; geometry only.';
  if(recommended&&(diagonal<recommended[0]||diagonal>recommended[1])) return 'Outside maker’s recommended size; check quality and manual.';
  return 'Listed size is not proof of achievable fit; check manual.';
}
