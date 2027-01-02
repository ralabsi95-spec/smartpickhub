import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
import {productAnchorIds} from './guide-navigation.mjs';
// Exact named manufacturer-fit intersections only, reviewed 2027-01-02.
// See docs/operations/shaver-compatibility-cohort315.md for source matrix.
const selected = {
  "electric-shavers-uk-buying-guide": [
    {
      "name": "Braun Series 5 Electric Shaver 52-N1200s",
      "model": "52-N1200s",
      "parts": [
        {
          "name": "Braun 54B Series 5 replacement cassette",
          "code": "54B",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Braun Series 7 Electric Shaver 72-G7200cc",
      "model": "72-G7200cc",
      "parts": [
        {
          "name": "Braun 74S Series 7 replacement cassette",
          "code": "74S",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Braun Series 9 PRO+ Electric Shaver 9610s",
      "model": "9610s",
      "parts": [
        {
          "name": "Braun 96M Series 9 Pro+ replacement cassette",
          "code": "96M",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Braun Series 8 8517s",
      "model": "8517s",
      "parts": [
        {
          "name": "Braun 83M Series 8 replacement cassette",
          "code": "83M",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Philips Shaver 1000 S1142/00 Rotary",
      "model": "S1142/00",
      "parts": [
        {
          "name": "Philips SH30/50 replacement shaving heads 3 pack",
          "code": "SH30/50",
          "type": "Rotary head pack (3 heads)"
        }
      ]
    },
    {
      "name": "Philips Shaver 3000 S3144/00 Wet Dry Rotary",
      "model": "S3144/00",
      "parts": [
        {
          "name": "Philips SH30/50 replacement shaving heads 3 pack",
          "code": "SH30/50",
          "type": "Rotary head pack (3 heads)"
        }
      ]
    },
    {
      "name": "Philips i9000 Wet & Dry Electric Shaver X9000/30",
      "model": "X9000/30",
      "parts": []
    },
    {
      "name": "Panasonic ES-LV97",
      "model": "ES-LV97",
      "parts": []
    }
  ],
  "electric-shavers-us": [
    {
      "name": "Philips Norelco Series 5000 S5880/81",
      "model": "S5880/81",
      "parts": [
        {
          "name": "Philips Norelco SH71/52 replacement shaving heads",
          "code": "SH71/52",
          "type": "Rotary head pack"
        }
      ]
    },
    {
      "name": "Philips Norelco 9800 S9987/85",
      "model": "S9987/85",
      "parts": [
        {
          "name": "Philips Norelco SH91/52 replacement shaving heads",
          "code": "SH91/52",
          "type": "Rotary head pack"
        },
        {
          "name": "Philips Norelco CC12/52 Quick Clean Pod cartridges",
          "code": "CC12/52",
          "type": "Quick Clean Pod cartridges (for the pod, not a cutting part)"
        }
      ]
    },
    {
      "name": "Braun Series 9 Pro+ 9597cc",
      "model": "9597cc",
      "parts": [
        {
          "name": "Braun 94M Series 9 replacement cassette",
          "code": "94M",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Panasonic ARC5 ES-LV67-K",
      "model": "ES-LV67-K",
      "parts": [],
      "note": "Maker specifies WES9173P outer foil and WES9170P inner blades. The existing PC-labelled cards need suffix confirmation before linking."
    },
    {
      "name": "Panasonic ARC3 ES-LT67-A",
      "model": "ES-LT67-A",
      "parts": [
        {
          "name": "Panasonic WES9068PC ARC3 replacement inner blades",
          "code": "WES9068PC",
          "type": "Inner blades only"
        }
      ]
    },
    {
      "name": "Braun Series 8 8567cc",
      "model": "8567cc",
      "parts": [
        {
          "name": "Braun 83M Series 8 replacement cassette",
          "code": "83M",
          "type": "Foil and cutter cassette"
        }
      ]
    },
    {
      "name": "Philips Norelco S7887/82 Series 7000 wet dry electric shaver",
      "model": "S7887/82",
      "parts": [
        {
          "name": "Philips Norelco SH71/52 replacement shaving heads",
          "code": "SH71/52",
          "type": "Rotary head pack"
        }
      ]
    },
    {
      "name": "Panasonic ARC5 ES-LV97-K electric shaver",
      "model": "ES-LV97-K",
      "parts": [],
      "note": "Maker specifies WES9173P outer foil and WES9170P inner blades. The existing PC-labelled cards need suffix confirmation before linking."
    },
    {
      "name": "Philips Norelco S791/98 compact rotary shaver",
      "model": "S791/98",
      "parts": [
        {
          "name": "Philips Norelco SH91/52 replacement shaving heads",
          "code": "SH91/52",
          "type": "Rotary head pack"
        }
      ]
    },
    {
      "name": "Braun Series 7 7085cc electric shaver",
      "model": "7085cc",
      "parts": []
    },
    {
      "name": "Panasonic ARC6 ES-LS9A-K",
      "model": "ES-LS9A-K",
      "parts": []
    }
  ]
};
export const SHAVER_COMPATIBILITY_SLUGS = Object.keys(selected);
/** @param {{slug:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} productIds */
export function shaverCompatibilityRows(guide,productIds){
 if(!SHAVER_COMPATIBILITY_SLUGS.includes(guide.slug))return [];
 const market=guide.slug==='electric-shavers-us'?'us':'uk';
 const products=guide.products??[];
 const anchors=productAnchorIds(products);
 function exact(name){
  const matches=products.map((p,i)=>p.name===name?i:-1).filter(i=>i>=0);
  const i=matches[0],p=products[i];
  if(matches.length!==1||!p?.source||!p[market+'_identifier']||!anchors[i]||anchors[i]!==productIds[i])
   throw Error('Missing or ambiguous exact regional shaver record: '+name);
  return {anchor:anchors[i],shopping:!!eligibleMarketplaceIdentifier(p,market)};
 }
 return selected[guide.slug].map(r=>({...r,...exact(r.name),parts:r.parts.map(p=>({...p,...exact(p.name)}))}));
}
