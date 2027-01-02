import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
export const THUNDERBOLT_WORKFLOW_SLUG='thunderbolt-usb-c-docking-stations-us-uk';
export const dockKinds=[{id:'hub',label:'Externally powered hub'},{id:'desk',label:'Full desktop dock'},{id:'portable',label:'Portable pass-through dock'}];
// Counts are physical downstream TB/USB4 connectors, not all USB-C ports or downstream performance.
/** @type {Array<{name:string,market:string,kind:string,ports:number,protocol:string,power:string,detail:string,url:string}>} */
const examples=[
  {
    "name": "CalDigit TS4 Thunderbolt 4 Dock",
    "market": "US",
    "kind": "desk",
    "ports": 2,
    "protocol": "TB4",
    "power": "Up to 98 W",
    "detail": "Built-in DisplayPort, 2.5GbE, card readers; maker direct store stock unconfirmed.",
    "url": "https://us.caldigit.com/products/ts4"
  },
  {
    "name": "CalDigit TS4 Thunderbolt 4 Dock",
    "market": "UK",
    "kind": "desk",
    "ports": 2,
    "protocol": "TB4",
    "power": "Up to 98 W",
    "detail": "Built-in DisplayPort, 2.5GbE, card readers; maker direct store stock unconfirmed.",
    "url": "https://uk.caldigit.com/products/ts4"
  },
  {
    "name": "Plugable TBT4-UDZ Thunderbolt 4 Dock",
    "market": "US",
    "kind": "desk",
    "ports": 0,
    "protocol": "TB4 host only",
    "power": "98 W certified",
    "detail": "Native HDMI/DP and Ethernet; host TB4 port is not a peripheral port.",
    "url": "https://plugable.com/products/tbt4-udz"
  },
  {
    "name": "Plugable TBT4-UDZ Thunderbolt 4 Dock",
    "market": "UK",
    "kind": "desk",
    "ports": 0,
    "protocol": "TB4 host only",
    "power": "98 W certified",
    "detail": "Native HDMI/DP and Ethernet; host TB4 port is not a peripheral port.",
    "url": "https://plugable.com/products/tbt4-udz"
  },
  {
    "name": "CalDigit Element 5 E5 Thunderbolt 5 Hub",
    "market": "US",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB5",
    "power": "Up to 90 W",
    "detail": "External supply; USB-A and USB-C data ports, no native HDMI/DP socket.",
    "url": "https://us.caldigit.com/products/thunderbolt-5-element-5-hub"
  },
  {
    "name": "CalDigit Element 5 E5 Thunderbolt 5 Hub",
    "market": "UK",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB5",
    "power": "Up to 90 W",
    "detail": "External supply; USB-A and USB-C data ports, no native HDMI/DP socket.",
    "url": "https://uk.caldigit.com/products/thunderbolt-5-element-5-hub"
  },
  {
    "name": "Plugable TBT4-HUB3C Thunderbolt 4 Hub",
    "market": "US",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 60 W",
    "detail": "External supply; included USB-C-to-HDMI adapter uses a downstream port.",
    "url": "https://plugable.com/products/tbt4-hub3c"
  },
  {
    "name": "Plugable TBT4-HUB3C Thunderbolt 4 Hub",
    "market": "UK",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 60 W",
    "detail": "External supply; included USB-C-to-HDMI adapter uses a downstream port.",
    "url": "https://plugable.com/products/tbt4-hub3c"
  },
  {
    "name": "Sonnet Echo 5 ECHO-HB5-T4 Thunderbolt 4 Hub (US)",
    "market": "US",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 85 W",
    "detail": "External supply; host power varies with load. USB-A data port.",
    "url": "https://www.sonnettech.com/product/echo5-thunderbolt4-hub/techspecs.html"
  },
  {
    "name": "OWC Thunderbolt 5 Hub OWCTB5HUB5P (US)",
    "market": "US",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB5",
    "power": "100\u2013140 W maker allocation",
    "detail": "External supply, USB-A. Host charging allocation varies with downstream load and negotiation.",
    "url": "https://eshop.macsales.com/item/OWC/TB5HUB5P/"
  },
  {
    "name": "Plugable USB4-HUB3A Thunderbolt 4 USB4 Hub",
    "market": "US",
    "kind": "hub",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 60 W",
    "detail": "External supply; USB-A and included USB-C-to-HDMI adapter.",
    "url": "https://plugable.com/products/usb4-hub3a"
  },
  {
    "name": "StarTech TB4CDOCK US / TB4CDOCKUE UK",
    "market": "US",
    "kind": "desk",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 96 W",
    "detail": "Gigabit Ethernet, SD, USB-A; no dedicated HDMI/DP socket.",
    "url": "https://www.startech.com/en-us/products/tb4cdock"
  },
  {
    "name": "StarTech TB4CDOCK US / TB4CDOCKUE UK",
    "market": "UK",
    "kind": "desk",
    "ports": 3,
    "protocol": "TB4",
    "power": "Up to 96 W",
    "detail": "Gigabit Ethernet, SD, USB-A; no dedicated HDMI/DP socket.",
    "url": "https://www.startech.com/en-gb/products/tb4cdockue"
  },
  {
    "name": "OWC USB4 Hub OWCU4HUB6P",
    "market": "US",
    "kind": "hub",
    "ports": 2,
    "protocol": "USB4",
    "power": "Up to 81 W",
    "detail": "External supply; maker lists downstream USB4 controller up to 20Gb/s per port, native HDMI and two ordinary 10Gb/s USB-C data ports. No throughput guarantee.",
    "url": "https://eshop.macsales.com/item/owc-usb4-hub?sku=OWCU4HUB6P"
  },
  {
    "name": "OWC USB4 Portable Dock OWCU4TDK9P",
    "market": "US",
    "kind": "portable",
    "ports": 1,
    "protocol": "USB4",
    "power": "Up to 75 W pass-through",
    "detail": "Captive host cable, HDMI/Ethernet; separate compatible charger required for pass-through. Downstream USB4 rated up to 20Gb/s, not 40.",
    "url": "https://eshop.macsales.com/item/owc-usb4-portable-dock?sku=OWCU4TDK9P"
  }
];
/** @param {{slug?:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function thunderboltWorkflowRows(guide,ids){
 if(guide.slug!==THUNDERBOLT_WORKFLOW_SLUG)return [];
 return examples.flatMap(e=>{
  const i=guide.products?.findIndex(p=>p.name===e.name)??-1;
  const p=guide.products?.[i], market=e.market==='US'?'us':'uk';
  if(!p||!ids[i]||!p.source||!e.url.startsWith('https://')||!(market==='us'?p.us_identifier:p.uk_identifier)||(p.marketOnly&&p.marketOnly!==market))throw Error('Missing exact dock workflow evidence: '+e.name+' '+e.market);
  if(!eligibleMarketplaceIdentifier(p,market))return [];
  return [{...e,anchor:ids[i],label:dockKinds.find(k=>k.id===e.kind)?.label??''}];
 });
}
/** @param {{market:string,kind:string,ports:number}} row @param {string} market @param {string} kind @param {string} count */
export function matchesThunderboltWorkflow(row,market,kind,count){
 return (!market||row.market===market)&&(!kind||row.kind===kind)&&(count===''||(['0','1','2','3'].includes(count)&&row.ports===Number(count)));
}
