import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
import {productAnchorIds} from './guide-navigation.mjs';
export const MONITOR_SHORTLIST_SLUG='4k-usb-c-monitors-home-office-us-uk';
// Exact native 3840 × 2160 refresh and upstream host PD, transcribed from manufacturer specs.
// See docs/operations/monitor-decision-shortlist-cohort326.md.
const selected = [
  {
    "name": "Dell UltraSharp U2723QE 27-inch 4K USB-C Hub Monitor",
    "label": "Dell U2723QE",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.dell.com/en-uk/shop/dell-ultrasharp-27-4k-usb-c-hub-monitor-u2723qe/apd/210-bcxk/",
    "specSource": "https://www.dell.com/en-uk/shop/dell-ultrasharp-27-4k-usb-c-hub-monitor-u2723qe/apd/210-bcxk/"
  },
  {
    "name": "ASUS ProArt Display PA279CRV 27-inch 4K HDR Monitor",
    "label": "ASUS PA279CRV",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 96,
    "source": "https://www.asus.com/me-en/displays-desktops/monitors/proart/proart-display-pa279crv/techspec/",
    "specSource": "https://www.asus.com/uk/displays-desktops/monitors/proart/proart-display-pa279crv/techspec/"
  },
  {
    "name": "BenQ DesignVue PD2705U 27-inch 4K Designer Monitor",
    "label": "BenQ PD2705U",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 65,
    "source": "https://www.benq.eu/en-uk/monitor/creative-pro/pd2705u/spec.html",
    "specSource": "https://www.benq.eu/en-uk/monitor/creative-pro/pd2705u/spec.html"
  },
  {
    "name": "Dell 27 4K USB-C Hub Monitor P2723QE",
    "label": "Dell P2723QE",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.delltechnologies.com/asset/en-gb/products/electronics-and-accessories/technical-support/dell-27-4k-usb-c-hub-monitor-p2723qe-datasheet.pdf",
    "specSource": "https://www.dell.com/en-us/shop/dell-27-4k-usb-c-hub-monitor-p2723qe/apd/210-bdlk/monitors-monitor-accessories"
  },
  {
    "name": "Dell UltraSharp U2725QE 27-inch 4K Thunderbolt Hub Monitor",
    "label": "Dell U2725QE",
    "size": 27,
    "refresh": 120,
    "hostPort": "Thunderbolt 4",
    "hostPower": 140,
    "source": "https://www.dell.com/en-us/shop/dell-ultrasharp-27-4k-thunderbolt-hub-monitor-u2725qe/apd/210-bqhr",
    "specSource": "https://www.dell.com/en-us/shop/dell-ultrasharp-27-4k-thunderbolt-hub-monitor-u2725qe/apd/210-bqhr"
  },
  {
    "name": "Dell UltraSharp U3225QE 31.5-inch 4K Thunderbolt Hub Monitor",
    "label": "Dell U3225QE",
    "size": 31.5,
    "refresh": 120,
    "hostPort": "Thunderbolt 4",
    "hostPower": 140,
    "source": "https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-32-4k-thunderbolt-hub-monitor-u3225qe/u3225qe_monitor/3pvpj",
    "specSource": "https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-32-4k-thunderbolt-hub-monitor-u3225qe/u3225qe_monitor/3pvpj"
  },
  {
    "name": "Dell Pro P2725QE 27-inch 4K USB-C Hub Monitor",
    "label": "Dell P2725QE",
    "size": 27,
    "refresh": 100,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.dell.com/en-us/shop/monitors/apd/dell-pro-27-plus-4k-usbc-hub-monitor-p2725qe/p2725qe_monitor/-",
    "specSource": "https://www.dell.com/en-us/shop/monitors/apd/dell-pro-27-plus-4k-usbc-hub-monitor-p2725qe/p2725qe_monitor/-"
  },
  {
    "name": "Dell Pro P3225QE 31.5-inch 4K USB-C Hub Monitor",
    "label": "Dell P3225QE",
    "size": 31.5,
    "refresh": 100,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.dell.com/en-us/shop/monitors/apd/dell-pro-32-plus-4k-usbc-hub-monitor-p3225qe/p3225qe/-",
    "specSource": "https://www.dell.com/en-us/shop/monitors/apd/dell-pro-32-plus-4k-usbc-hub-monitor-p3225qe/p3225qe/-"
  },
  {
    "name": "ASUS ProArt PA329CRV 31.5-inch 4K USB-C Monitor",
    "label": "ASUS PA329CRV",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 96,
    "source": "https://www.asus.com/us/displays-desktops/monitors/proart/proart-display-pa329crv/",
    "specSource": "https://www.asus.com/us/displays-desktops/monitors/proart/proart-display-pa329crv/"
  },
  {
    "name": "BenQ MA270U 27-inch 4K Monitor",
    "label": "BenQ MA270U",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.benq.com/en-us/monitor/ma-series-for-macbook/ma270u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/ma-series-for-macbook/ma270u/spec.html"
  },
  {
    "name": "BenQ MA320U 31.5-inch 4K Monitor",
    "label": "BenQ MA320U",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.benq.com/en-us/monitor/ma-series-for-macbook/ma320u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/ma-series-for-macbook/ma320u/spec.html"
  },
  {
    "name": "LG 32U850SA-W 31.5-inch 4K Smart Monitor",
    "label": "LG 32U850SA-W",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.lg.com/us/monitors/lg-32u850sa-w-4k-uhd-monitor",
    "specSource": "https://www.lg.com/us/monitors/lg-32u850sa-w-4k-uhd-monitor"
  },
  {
    "name": "LG 32U721SA-W 31.5-inch 4K Smart Monitor",
    "label": "LG 32U721SA-W",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 65,
    "source": "https://www.lg.com/us/monitors/lg-32u721sa-w-smart-monitor",
    "specSource": "https://www.lg.com/us/monitors/lg-32u721sa-w-smart-monitor"
  },
  {
    "name": "Philips 27B1U7903/01 27-inch 4K Thunderbolt Monitor",
    "label": "Philips 27B1U7903/01",
    "size": 27,
    "refresh": 60,
    "hostPort": "Thunderbolt 4",
    "hostPower": 90,
    "source": "https://www.philips.co.uk/c-p/27B1U7903_01/professional-monitor-4k-uhd-mini-led-thunderbolt-4-monitor",
    "specSource": "https://www.documents.philips.com/assets/20230531/4c34d54b8ac14a19afcbb01300997d3e.pdf#page=4"
  },
  {
    "name": "HP Series 7 Pro 727pk 27-inch 4K Thunderbolt 4 monitor",
    "label": "HP 727pk",
    "size": 27,
    "refresh": 60,
    "hostPort": "Thunderbolt 4",
    "hostPower": 100,
    "source": "https://www.hp.com/us-en/shop/pdp/hp-series-7-pro-27-inch-4k-thunderbolt-4-monitor-727pk",
    "specSource": "https://www.hp.com/us-en/shop/pdp/hp-series-7-pro-27-inch-4k-thunderbolt-4-monitor-727pk"
  },
  {
    "name": "HP Series 7 Pro 732pk 31.5-inch 4K Thunderbolt 4 monitor",
    "label": "HP 732pk",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "Thunderbolt 4",
    "hostPower": 100,
    "source": "https://www.hp.com/us-en/shop/pdp/hp-series-7-pro-315-inch-4k-thunderbolt-4-monitor-732pk",
    "specSource": "https://www.hp.com/us-en/shop/pdp/hp-series-7-pro-315-inch-4k-thunderbolt-4-monitor-732pk"
  },
  {
    "name": "BenQ PD3205U 31.5-inch 4K USB-C designer monitor",
    "label": "BenQ PD3205U",
    "size": 31.5,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 90,
    "source": "https://www.benq.com/en-us/monitor/creative-pro/pd3205u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/creative-pro/pd3205u/spec.html"
  },
  {
    "name": "BenQ PD2770U 27-inch 4K built-in-calibrator USB-C monitor",
    "label": "BenQ PD2770U",
    "size": 27,
    "refresh": 60,
    "hostPort": "USB-C",
    "hostPower": 96,
    "source": "https://www.benq.com/en-us/monitor/creative-pro/pd2770u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/creative-pro/pd2770u/spec.html"
  },
  {
    "name": "BenQ PV2750U 27-inch 4K 120Hz Thunderbolt 4 monitor",
    "label": "BenQ PV2750U",
    "size": 27,
    "refresh": 120,
    "hostPort": "Thunderbolt 4",
    "hostPower": 96,
    "source": "https://www.benq.com/en-us/monitor/creative-pro/pv2750u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/creative-pro/pv2750u/spec.html"
  },
  {
    "name": "BenQ PV3250U 31.5-inch 4K 120Hz Thunderbolt 4 monitor",
    "label": "BenQ PV3250U",
    "size": 31.5,
    "refresh": 120,
    "hostPort": "Thunderbolt 4",
    "hostPower": 96,
    "source": "https://www.benq.com/en-us/monitor/creative-pro/pv3250u/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/creative-pro/pv3250u/spec.html"
  },
  {
    "name": "BenQ PD3226G 31.5-inch 4K 144Hz Thunderbolt 4 monitor",
    "label": "BenQ PD3226G",
    "size": 31.5,
    "refresh": 144,
    "hostPort": "Thunderbolt 4",
    "hostPower": 90,
    "source": "https://www.benq.com/en-us/monitor/creative-pro/pd3226g/spec.html",
    "specSource": "https://www.benq.com/en-us/monitor/creative-pro/pd3226g/spec.html"
  }
];
/** @param {{slug:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function monitorShortlistGroups(guide,ids){
 if(guide.slug!==MONITOR_SHORTLIST_SLUG)return [];
 const products=guide.products??[], anchors=productAnchorIds(products);
 const items=selected.map(r=>{
  const matches=products.map((p,i)=>p.name===r.name?i:-1).filter(i=>i>=0);
  const i=matches[0],p=products[i];
  if(matches.length!==1||p?.source!==r.source||!anchors[i]||anchors[i]!==ids[i])
    throw Error('Missing or ambiguous monitor shortlist record: '+r.name);
  const us=!!eligibleMarketplaceIdentifier(p,'us'),uk=!!eligibleMarketplaceIdentifier(p,'uk');
  // Regional listing status is not proof of stock; paused IDs do not become links.
  const market=us&&uk?'US & UK':us?'US only':uk?'UK only':'Shopping paused';
  return {...r,anchor:anchors[i],market};
 });
 return [{id:'27',label:'27-inch',items:items.filter(r=>r.size===27)},
         {id:'315',label:'31.5-inch',items:items.filter(r=>r.size===31.5)}];
}
