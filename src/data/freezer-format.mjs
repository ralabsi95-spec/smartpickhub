import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
import {productAnchorIds} from './guide-navigation.mjs';
export const FREEZER_FORMAT_SLUG='standalone-freezers-uk-buying-guide';
// Exact UK catalogue examples and documented dimensions; no fit calculations.
// See docs/operations/freezer-format-cohort316.md for evidence and limitations.
const selected = [
  {
    "id": "chest",
    "label": "Freestanding chest",
    "integrated": false,
    "items": [
      {
        "name": "Beko CF4098W",
        "body": "850 × 545 × 545",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Beko CF4308W",
        "body": "850 × 1120 × 715",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Liebherr CFe 1870 Pure",
        "body": "Approx. 820 × 1040 × 710",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Haier HCE420EK chest freezer",
        "body": "845 × 1320 × 750",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Haier HCE520EK chest freezer",
        "body": "845 × 1545 × 750",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Beko CF4371W chest freezer",
        "body": "850 × 1300 × 705",
        "niche": null,
        "hinge": null
      }
    ]
  },
  {
    "id": "upright",
    "label": "Tall freestanding upright",
    "integrated": false,
    "items": [
      {
        "name": "Beko FFP4671W",
        "body": "1714 × 595 × 700",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Bosch GSN36VWEPG",
        "body": "1860 × 600 × 650",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Beko FFEP5791W frost-free upright freezer",
        "body": "1912 × 700 × 813",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Haier H4F306SDH1K frost-free upright freezer",
        "body": "1900 × 600 × 742",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Bosch GSN29VWEVG 200L upright freezer",
        "body": "1610 × 600 × 650",
        "niche": null,
        "hinge": null
      }
    ]
  },
  {
    "id": "counter",
    "label": "Freestanding under-counter",
    "integrated": false,
    "items": [
      {
        "name": "Beko UFF4584W",
        "body": "840 × 540 × 590",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Bosch GTV15NWEAG freestanding under-counter freezer",
        "body": "850 × 560 × 580",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Liebherr Fc 1404 Pure freestanding under-counter freezer",
        "body": "850 × 550 × 607",
        "niche": null,
        "hinge": null
      }
    ]
  },
  {
    "id": "built-under",
    "label": "Integrated under-counter",
    "integrated": true,
    "items": [
      {
        "name": "Beko BSF4682",
        "body": "818 × 595 × 545",
        "niche": null,
        "hinge": null
      },
      {
        "name": "Bosch GUN21VFE0G built-under upright freezer",
        "body": "820 × 598 × 548",
        "niche": "820 × 600 × 550",
        "hinge": "Fixed / flat"
      },
      {
        "name": "AEG TB3FA823EF PNC922717426 built-under freezer",
        "body": "818 × 595 × 545",
        "niche": "820 × 600 × 550",
        "hinge": "Fixed / door-on-door"
      },
      {
        "name": "AEG OAB6I82EF PNC933027111 built-under freezer",
        "body": "819 × 596 × 547",
        "niche": "820 × 600 × 550",
        "hinge": "Fixed / door-on-door"
      },
      {
        "name": "NEFF GU7212FE0G built-under freezer",
        "body": "820 × 598 × 548",
        "niche": "820 × 600 × 550",
        "hinge": "Fixed / flat"
      },
      {
        "name": "Liebherr SUFNd 365i integrated under-counter freezer",
        "body": "819 × 597 × 556",
        "niche": "820–880 × 600 × 560",
        "hinge": "Fixed / door-on-door"
      }
    ]
  },
  {
    "id": "column",
    "label": "Integrated mid-height in-column",
    "integrated": true,
    "items": [
      {
        "name": "Liebherr IFNd 3924 integrated in-column freezer",
        "body": "872 × 559 × 546",
        "niche": "874–890 × 560–570 × 550",
        "hinge": "Fixed / door-on-door"
      },
      {
        "name": "Bosch GIV21AFE0 96L built-in freezer",
        "body": "874 × 558 × 545",
        "niche": "880 × 560 × 550",
        "hinge": "Fixed / flat"
      }
    ]
  },
  {
    "id": "tall",
    "label": "Integrated tall cabinet",
    "integrated": true,
    "items": [
      {
        "name": "Haier HAUN518EWK integrated tall freezer",
        "body": "1769 × 540 × 545",
        "niche": null,
        "hinge": "Sliding"
      },
      {
        "name": "Beko BFFD4577 tall integrated frost-free freezer",
        "body": "1775 × 540 × 545",
        "niche": "1778–1788 × ≥560 × ≥555",
        "hinge": "Sliding"
      },
      {
        "name": "AEG TB7NA181ES tall integrated freezer",
        "body": "1772 × 546 × 549",
        "niche": "1780 × 560 × 550",
        "hinge": "Sliding"
      },
      {
        "name": "AEG NAB7N181EC tall integrated freezer",
        "body": "1769 × 557 × 549",
        "niche": "1780 × 560 × 550",
        "hinge": "Fixed / door-on-door"
      },
      {
        "name": "Bosch GIN81VEE0G tall integrated freezer",
        "body": "1772 × 558 × 545",
        "niche": "1775 × 560 × 550",
        "hinge": "Fixed / flat"
      },
      {
        "name": "NEFF GI7815CE0G tall built-in freezer",
        "body": "1772 × 558 × 545",
        "niche": "1775 × 560 × 550",
        "hinge": "Fixed / flat"
      }
    ]
  }
];
/** @param {{slug:string,products?:Array<{name:string,source?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function freezerFormatGroups(guide,ids){
 if(guide.slug!==FREEZER_FORMAT_SLUG)return [];
 const products=guide.products??[],anchors=productAnchorIds(products);
 return selected.map(group=>({...group,items:group.items.map(r=>{
  const matches=products.map((p,i)=>p.name===r.name?i:-1).filter(i=>i>=0);
  const i=matches[0],p=products[i];
  if(matches.length!==1||!p?.source?.startsWith('https://')||!p.uk_identifier||!anchors[i]||anchors[i]!==ids[i])
    throw Error('Missing or ambiguous UK freezer format record: '+r.name);
  return {...r,anchor:anchors[i],shopping:!!eligibleMarketplaceIdentifier(p,'uk')};
 })}));
}
