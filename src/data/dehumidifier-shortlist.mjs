import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
import {productAnchorIds} from './guide-navigation.mjs';
export const DEHUMIDIFIER_SHORTLIST_SLUG='dehumidifiers-uk-buying-guide';
// Selected documented manufacturer extraction values, grouped by exact test conditions.
// See docs/operations/dehumidifier-shortlist-cohort323.md.
const selected = [
  {
    "id": "20-60",
    "label": "20°C / 60% RH",
    "items": [
      {
        "name": "MeacoDry Arete One 6L Compact Dehumidifier",
        "technology": "Compressor",
        "rate": "2.63",
        "source": "https://www.meaco.com/collections/arete/products/meacodry-arete-one-6l?variant=56834319155587"
      },
      {
        "name": "MeacoDry Arete One 10L dehumidifier",
        "technology": "Compressor",
        "rate": "4.34",
        "source": "https://www.meaco.com/products/meacodryarete1-10l"
      },
      {
        "name": "MeacoDry Arete One 20L dehumidifier",
        "technology": "Compressor",
        "rate": "8.50",
        "source": "https://www.meaco.com/products/meacodry-arete-one-20l-dehumidifier-and-air-purifier"
      },
      {
        "name": "MeacoDry Arete One 25L Compressor Dehumidifier",
        "technology": "Compressor",
        "rate": "10.73",
        "source": "https://www.meaco.com/collections/dehumidifiers/products/meacodry-arete-one-25l-dehumidifier-and-air-purifier"
      },
      {
        "name": "MeacoDry Arete Two 12L",
        "technology": "Compressor",
        "rate": "5.40",
        "source": "https://www.meaco.com/products/meacodry-arete-two-12l-dual-dehumidifier-hepa-air-purifier"
      },
      {
        "name": "MeacoDry Arete Two 20L",
        "technology": "Compressor",
        "rate": "8.50",
        "source": "https://www.meaco.com/products/meacodry-arete-two-20l-dual-dehumidifier-hepa-air-purifier"
      },
      {
        "name": "MeacoDry Arete Two 25L",
        "technology": "Compressor",
        "rate": "10.85",
        "source": "https://www.meaco.com/products/meacodry-arete-two-25l-dual-dehumidifier-hepa-air-purifier"
      },
      {
        "name": "MeacoDry ABC 12L Compressor Dehumidifier",
        "technology": "Compressor",
        "rate": "5.18",
        "source": "https://www.meaco.com/products/meacodry-abc-range-12l-dehumidifier"
      },
      {
        "name": "EcoAir DD1 Simple MK3",
        "technology": "Desiccant",
        "rate": "7.5",
        "source": "https://ecoair.org/products/dd1-simple"
      },
      {
        "name": "EcoAir DD1 Classic MK6 desiccant dehumidifier",
        "technology": "Desiccant",
        "rate": "7.5",
        "source": "https://ecoair.org/products/dd1-classic"
      },
      {
        "name": "EcoAir DD128 desiccant dehumidifier",
        "technology": "Desiccant",
        "rate": "8",
        "source": "https://ecoair.org/products/dd128"
      },
      {
        "name": "EcoAir DD3 Simple 10L",
        "technology": "Desiccant",
        "rate": "10",
        "source": "https://ecoair.org/products/dd3-simple"
      },
      {
        "name": "EcoAir DD3 Classic MK3 desiccant dehumidifier",
        "technology": "Desiccant",
        "rate": "11",
        "source": "https://ecoair.org/products/ecoair-dd3-classic-mk3"
      },
      {
        "name": "Meaco DD8L Pro",
        "technology": "Desiccant",
        "rate": "2.12 (speed 1); 5.40 (speed 2); 7.97 (speed 3)",
        "source": "https://www.meaco.com/collections/dehumidifiers/products/meaco-dd8l-pro"
      }
    ]
  },
  {
    "id": "30-80",
    "label": "30°C / 80% RH",
    "items": [
      {
        "name": "EcoAir DC18 MK2 compressor dehumidifier",
        "technology": "Compressor",
        "rate": "18",
        "source": "https://ecoair.org/products/dc18-mk2"
      },
      {
        "name": "EcoAir DC26 compressor dehumidifier",
        "technology": "Compressor",
        "rate": "26",
        "source": "https://ecoair.org/products/dc26"
      },
      {
        "name": "EcoAir Summit S 12L compressor dehumidifier",
        "technology": "Compressor",
        "rate": "12",
        "source": "https://ecoair.org/products/summit-s"
      },
      {
        "name": "MeacoDry ABC 12L Compressor Dehumidifier",
        "technology": "Compressor",
        "rate": "12.1",
        "source": "https://www.meaco.com/products/meacodry-abc-range-12l-dehumidifier"
      },
      {
        "name": "Pro Breeze AeraDry PB-D-33W-K-UK 25L",
        "technology": "Compressor",
        "rate": "up to 25",
        "source": "https://probreeze.com/products/aeradry-25l-true-2-in-1-dehumidifier-and-air-purifier-with-air-quality-sensor-and-smart-app-control"
      },
      {
        "name": "Wood’s MDX20P 20L Compressor Dehumidifier with Built-in Pump",
        "technology": "Compressor",
        "rate": "20",
        "source": "https://woods.se/en/products/dehumidifiers/woods-mdx20p/"
      }
    ]
  }
];
/** @param {{slug:string,products?:Array<{name:string,source?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function dehumidifierShortlistGroups(guide,ids){
 if(guide.slug!==DEHUMIDIFIER_SHORTLIST_SLUG)return [];
 const products=guide.products??[],anchors=productAnchorIds(products);
 return selected.map(group=>({...group,items:group.items.map(r=>{
  const matches=products.map((p,i)=>p.name===r.name?i:-1).filter(i=>i>=0);
  const i=matches[0],p=products[i];
  if(matches.length!==1||p?.source!==r.source||!p.uk_identifier||!anchors[i]||anchors[i]!==ids[i])
    throw Error('Missing or ambiguous UK dehumidifier shortlist record: '+r.name);
  return {...r,anchor:anchors[i],shopping:!!eligibleMarketplaceIdentifier(p,'uk')};
 })}));
}
