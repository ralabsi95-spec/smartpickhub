import { eligibleMarketplaceIdentifier } from './marketplace-eligibility.mjs';
export const SCANNER_WORKFLOW_SLUG = 'document-scanners-us-uk';
export const mediaPaths = [
  {id:'flatbed',label:'Flatbed only (A4/Letter-class glass)'},
  {id:'a3',label:'Native A3 flatbed glass'},
  {id:'hybrid',label:'Hybrid flatbed and stack feeder'},
  {id:'manual',label:'Portable single-sheet manual feed'},
  {id:'adf20',label:'Automatic stack feeder — 20 sheets'},
  {id:'adf50',label:'Automatic stack feeder — 50 sheets'},
  {id:'adf60',label:'Automatic stack feeder — 60 sheets'},
  {id:'adf80',label:'Automatic stack feeder — 80 sheets'},
  {id:'adf100',label:'Automatic stack feeder — 100 sheets'}
];
// Exact documented catalogue names + media paths. Separate source evidence per
// market, never infer a local SKU from another market. Lifecycle holds are
// evaluated before a row is included; historical cards remain in full guide.
/** @type {Array<{name:string,path:string,capacity:number|null,detail:string,us?:string,uk?:string}>} */
const examples = [
  {name:'Canon CanoScan LiDE 400 flatbed scanner',path:'flatbed',capacity:null,detail:'A4/Letter-class glass, no stack feeder',us:'https://www.usa.canon.com/shop/p/canoscan-lide-400',uk:'https://www.canon.co.uk/store/canon-canoscan-lide-400-flatbed-scanner-black/2996C010/'},
  {name:'Canon CanoScan LiDE 300 2995C010 flatbed scanner',path:'flatbed',capacity:null,detail:'A4 glass, no stack feeder',uk:'https://www.canon.co.uk/store/canon-canoscan-lide-300-flatbed-scanner-black/2995C010/'},
  {name:'Epson WorkForce DS-51000WN A3 flatbed scanner',path:'a3',capacity:null,detail:'Native A3 glass, no stack feeder',uk:'https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-51000wn-networked-%26amp%3B-wi-fi-a3-flatbed-scanner/p/52302'},
  {name:'Epson DS-1630 B11B239201 flatbed and ADF scanner',path:'hybrid',capacity:50,detail:'Flatbed plus 50-sheet feeder',us:'https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-1630-Flatbed-Color-Document-Scanner/p/B11B239201'},
  {name:'Epson WorkForce DS-1660W flatbed and ADF scanner',path:'hybrid',capacity:50,detail:'A4 flatbed plus 50-sheet feeder',uk:'https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-1660w/p/18804'},
  {name:'Epson WorkForce ES-50',path:'manual',capacity:null,detail:'USB-powered single-sheet feed',us:'https://epson.com/For-Home/Scanners/Document-Scanners/WorkForce-ES-50-Portable-Document-Scanner/p/B11B252201',uk:'https://www.epson.co.uk/en_GB/products/scanners/consumer/epson-workforce-es-50/p/26593'},
  {name:'Epson WorkForce ES-60W',path:'manual',capacity:null,detail:'Battery/Wi-Fi single-sheet feed',us:'https://epson.com/For-Home/Scanners/Document-Scanners/WorkForce-ES-60W-Wireless-Portable-Document-Scanner/p/B11B253201',uk:'https://www.epson.co.uk/en_GB/products/scanners/consumer/epson-workforce-es-60w/p/45909'},
  {name:'Ricoh ScanSnap iX100 PA03688-B005 portable scanner',path:'manual',capacity:null,detail:'Battery-powered manual feed',us:'https://store.pfu-us.ricoh.com/pa03688-b005/'},
  {name:'Brother ADS-1800W',path:'adf20',capacity:20,detail:'Compact 20-sheet automatic feeder',us:'https://www.brother-usa.com/p/desktop-scanners/ADS1800W',uk:'https://store.brother.co.uk/devices/scanners/ads/ads1800w'},
  {name:'Brother ADS-1300',path:'adf20',capacity:20,detail:'Compact 20-sheet automatic feeder',us:'https://www.brother-usa.com/p/desktop-scanners/ADS1300',uk:'https://store.brother.co.uk/devices/scanners/ads/ads1300'},
  {name:'Brother ADS-1350W',path:'adf20',capacity:20,detail:'Compact 20-sheet automatic feeder',us:'https://www.brother-usa.com/p/desktop-scanners/ADS1350W'},
  {name:'Ricoh ScanSnap iX1300',path:'adf20',capacity:20,detail:'20-sheet U-turn feed plus separate manual return feed',us:'https://www.pfu-us.ricoh.com/scanners/scansnap/ix1300',uk:'https://www.scansnapit.com/en-gb/products/scansnap-ix1300-black'},
  {name:'Canon imageFORMULA P-215II mobile document scanner',path:'adf20',capacity:20,detail:'Portable USB-powered 20-sheet automatic feeder',us:'https://www.usa.canon.com/shop/p/imageformula-p-215ii-mobile-document-scanner',uk:'https://www.canon.co.uk/store/canon-imageformula-p-215ii-mobile-document-scanner/9705B003/'},
  {name:'Epson WorkForce DS-530II 50-sheet duplex scanner',path:'adf50',capacity:50,detail:'50-sheet automatic feeder, no glass',us:'https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-530-II-Color-Duplex-Document-Scanner/p/B11B261202',uk:'https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-530ii/p/30511'},
  {name:'Canon imageFORMULA R40II',path:'adf60',capacity:60,detail:'60-sheet automatic feeder, standard edition',us:'https://www.usa.canon.com/shop/p/imageformula-r40ii-office-document-scanner'},
  {name:'Brother ADS-4300N',path:'adf80',capacity:80,detail:'80-sheet automatic feeder',us:'https://www.brother-usa.com/p/desktop-scanners/ADS4300N',uk:'https://store.brother.co.uk/devices/scanners/ads/ads4300n'},
  {name:'Brother ADS-4900W',path:'adf100',capacity:100,detail:'100-sheet automatic feeder',us:'https://www.brother-usa.com/p/desktop-scanners/ADS4900W',uk:'https://store.brother.co.uk/devices/scanners/ads/ads4900w'},
  {name:'Ricoh ScanSnap iX2500',path:'adf100',capacity:100,detail:'100-sheet automatic feeder',us:'https://www.pfu-us.ricoh.com/en/scanners/scansnap/ix2500',uk:'https://www.pfu-emea.ricoh.com/en-gb/news/2025/pfu-%28emea%29-limited-launches-the-scansnap-ix2500-20250624'},
  {name:'Epson WorkForce ES-580W',path:'adf100',capacity:100,detail:'100-sheet automatic feeder',uk:'https://www.epson.co.uk/en_GB/products/scanners/consumer/workforce-es-580w-a4-auto-duplex-scanner-with-wi-fi-and-easy-to-use-touchscreen/p/30514'},
  {name:'Epson WorkForce ES-590W',path:'adf100',capacity:100,detail:'100-sheet automatic feeder',us:'https://epson.com/For-Home/Scanners/Document-Scanners/WorkForce-ES-590W-Wireless-Desktop-Color-Duplex-Document-Scanner/p/B11B288202',uk:'https://www.epson.co.uk/en_GB/products/scanners/consumer/workforce-es-590w-a4-auto-duplex-scanner/p/56112'},
  {name:'Epson WorkForce ES-550W',path:'adf100',capacity:100,detail:'100-sheet automatic feeder',uk:'https://www.epson.co.uk/en_GB/products/scanners/consumer/workforce-es-550w/p/56109'},
  {name:'Epson DS-1730 B11B273201 hybrid document scanner',path:'hybrid',capacity:60,detail:'Integrated flatbed plus 60-sheet feeder',us:'https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-1730-Flatbed-Color-Duplex-Document-Scanner-with-Auto-Document-Feeder/p/B11B273201'},
  {name:'Epson WorkForce DS-530III B11B286401BY document scanner',path:'adf60',capacity:60,detail:'60-sheet automatic feeder, no integrated glass',uk:'https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-530iii-auto-duplex-scanner%2C-allows-quick-digitalisation-of-business-documents/p/56106'},
  {name:'Epson DS-530X B11B286201 document scanner',path:'adf100',capacity:100,detail:'100-sheet automatic feeder, optional flatbed dock separate',us:'https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-530X-High-Speed-Desktop-Document-Scanner/p/B11B286201'}
];
/** @param {{slug?:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function scannerWorkflowRows(guide,ids) {
  if(guide.slug!==SCANNER_WORKFLOW_SLUG) return [];
  return examples.flatMap(entry=>{
    const index=guide.products?.findIndex(p=>p.name===entry.name)??-1;
    const product=guide.products?.[index];
    if(!product||!ids[index]||!product.source||!mediaPaths.some(p=>p.id===entry.path))throw Error('Missing exact scanner workflow model, source or anchor: '+entry.name);
    const sources=(/** @type {const} */ (['us','uk'])).flatMap(market=>{
      const source=entry[market];
      const identifier=market==='us'?product.us_identifier:product.uk_identifier;
      if(!source) return []; // never infer unverified regional evidence
      if(!source.startsWith('https://')||!identifier||(product.marketOnly&&product.marketOnly!==market))throw Error('Missing exact regional scanner workflow evidence: '+entry.name+' '+market);
      return eligibleMarketplaceIdentifier(product,market)?[{market:market.toUpperCase(),url:source}]:[];
    });
    if(!sources.length)return [];
    const label=mediaPaths.find(p=>p.id===entry.path)?.label??'';
    return [{name:entry.name,path:entry.path,label,capacity:entry.capacity,detail:entry.detail,sources,markets:sources.map(s=>s.market),anchor:ids[index]}];
  });
}
/** @param {{path:string,markets:string[]}} row @param {string} market @param {string} path */
export function matchesScannerWorkflow(row,market,path){
  return (!market||row.markets.includes(market))&&(!path||row.path===path);
}
