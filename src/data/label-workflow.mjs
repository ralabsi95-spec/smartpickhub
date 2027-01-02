import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
export const LABEL_WORKFLOW_SLUG='colour-product-label-printers-us-uk';
export const outputModes=[{id:'cross',label:'Straight output cutter'},{id:'peel',label:'Peel and present'},{id:'precut',label:'LX610 pre-die-cut print mode'},{id:'contour',label:'Digital contour / die-cut mode'}];
// Width is the listed maximum printable width in this regional mode, not liner fit.
// For UK LX610e contour, use DTM FAQ’s conservative 104 mm chipped-media limit; its spec table differs.
// Explicit regional rows prevent assuming a source applies to both markets.
/** @type {Array<{name:string,market:string,mode:string,width:number,url:string,detail:string}>} */
const examples=[
  {
    "name": "Primera LX600e (UK) / LX600 (US)",
    "market": "US",
    "mode": "cross",
    "width": 127,
    "url": "https://www.primera.com/lx600-color-label-printer-config.html",
    "detail": "Pre-die-cut printing with straight output cutter; not contour."
  },
  {
    "name": "Primera LX600e (UK) / LX600 (US)",
    "market": "UK",
    "mode": "cross",
    "width": 127,
    "url": "https://dtm-print.eu/en/specifications/lx600e.html",
    "detail": "EMEA LX600e specification; pre-die-cut printing with straight output cutter."
  },
  {
    "name": "Primera LX610e (UK) / LX610 (US)",
    "market": "US",
    "mode": "precut",
    "width": 127,
    "url": "https://www.primera.com/lx610-color-printer-cutter-config.html",
    "detail": "Print on compatible pre-die-cut stock, without digital die-cutting."
  },
  {
    "name": "Primera LX610e (UK) / LX610 (US)",
    "market": "US",
    "mode": "contour",
    "width": 104,
    "url": "https://www.primera.com/lx610-color-printer-cutter-config.html",
    "detail": "Digital die-cutting with approved chipped continuous stock; check local PTCreate software/licence."
  },
  {
    "name": "Primera LX610e (UK) / LX610 (US)",
    "market": "UK",
    "mode": "precut",
    "width": 127,
    "url": "https://dtm-print.eu/en/specifications/lx610e.html",
    "detail": "Print on compatible pre-die-cut stock, without digital die-cutting."
  },
  {
    "name": "Primera LX610e (UK) / LX610 (US)",
    "market": "UK",
    "mode": "contour",
    "width": 104,
    "url": "https://dtm-print.eu/en/pages/lx610e-faq.html",
    "detail": "Conservative 104 mm limit from DTM FAQ for chipped media and XY cutter enabled; current specification table differs (108 mm). Confirm exact stock/revision and local PTCreate software/licence before buying."
  },
  {
    "name": "Epson ColorWorks CW-C6500Ae (UK) / CW-C6500A (US)",
    "market": "US",
    "mode": "cross",
    "width": 212,
    "url": "https://epson.com/For-Work/Printers/Label/ColorWorks-CW-C6500A-Color-Inkjet-Label-Printer-with-Auto-Cutter-%28Gloss%29/p/C31CH77A9991",
    "detail": "Pigment gloss; US exact auto-cutter example."
  },
  {
    "name": "Epson ColorWorks CW-C6000A matte auto-cutter label printer",
    "market": "US",
    "mode": "cross",
    "width": 108,
    "url": "https://epson.com/For-Work/Printers/Label/ColorWorks-CW-C6000A-Color-Inkjet-Label-Printer-with-Auto-Cutter-%28Matte%29/p/C31CH76A9981",
    "detail": "Pigment matte; straight output cutter."
  },
  {
    "name": "Epson ColorWorks CW-C6000A matte auto-cutter label printer",
    "market": "UK",
    "mode": "cross",
    "width": 108,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-c6000ae-%28mk%29/p/31298",
    "detail": "Pigment matte; straight output cutter."
  },
  {
    "name": "Epson ColorWorks CW-C6000P matte peel and present printer",
    "market": "US",
    "mode": "peel",
    "width": 108,
    "url": "https://epson.com/For-Work/Printers/Label/ColorWorks-CW-C6000P-Color-Inkjet-Label-Printer-with-Peel-and-Present-%28Matte%29/p/C31CH76A9961",
    "detail": "Pigment matte; peel-and-present compatible die-cut stock."
  },
  {
    "name": "Epson ColorWorks CW-C6000P matte peel and present printer",
    "market": "UK",
    "mode": "peel",
    "width": 108,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-c6000pe-%28mk%29/p/31299",
    "detail": "Pigment matte; peel-and-present compatible die-cut stock."
  },
  {
    "name": "Epson ColorWorks CW-C6500P gloss peel present printer",
    "market": "US",
    "mode": "peel",
    "width": 212,
    "url": "https://epson.com/For-Work/Printers/Label/ColorWorks-CW-C6500P-Color-Inkjet-Label-Printer-with-Peel-and-Present-%28Gloss%29/p/C31CH77A9971",
    "detail": "Pigment gloss; peel-and-present compatible die-cut stock."
  },
  {
    "name": "Epson ColorWorks CW-D6000Ae C31CL90102",
    "market": "UK",
    "mode": "cross",
    "width": 108,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-d6000ae/p/51909",
    "detail": "Dye ink; straight output cutter."
  },
  {
    "name": "Epson ColorWorks CW-D6000Pe C31CL90202",
    "market": "UK",
    "mode": "peel",
    "width": 108,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-d6000pe/p/51942",
    "detail": "Dye ink; peel-and-present compatible die-cut stock."
  },
  {
    "name": "Epson ColorWorks CW-D6500Ae C31CL91102",
    "market": "UK",
    "mode": "cross",
    "width": 212,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-d6500ae/p/51945",
    "detail": "Dye ink; straight output cutter."
  },
  {
    "name": "Epson ColorWorks CW-D6500Pe C31CL91202",
    "market": "UK",
    "mode": "peel",
    "width": 212,
    "url": "https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-d6500pe/p/51948",
    "detail": "Dye ink; peel-and-present compatible die-cut stock."
  }
];
/** @param {{slug?:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function labelWorkflowRows(guide,ids){
 if(guide.slug!==LABEL_WORKFLOW_SLUG)return [];
 return examples.flatMap(entry=>{
  const i=guide.products?.findIndex(p=>p.name===entry.name)??-1;
  const p=guide.products?.[i], market=entry.market==='US'?'us':'uk';
  if(!p||!ids[i]||!p.source||!entry.url.startsWith('https://')||!(market==='us'?p.us_identifier:p.uk_identifier)||(p.marketOnly&&p.marketOnly!==market))throw Error('Missing exact label workflow evidence: '+entry.name+' '+entry.market);
  if(!eligibleMarketplaceIdentifier(p,market))return [];
  return [{...entry,anchor:ids[i],label:outputModes.find(m=>m.id===entry.mode)?.label??''}];
 });
}
/** @param {{market:string,mode:string,width:number}} row @param {string} market @param {string} mode @param {string} threshold */
export function matchesLabelWorkflow(row,market,mode,threshold){
 const limit=threshold===''?0:Number(threshold);
 return Number.isFinite(limit)&&limit>=0&&(!market||row.market===market)&&(!mode||row.mode===mode)&&row.width>=limit;
}
