// Selected pairings from the guide's recorded model-specific manufacturer evidence.
// An omitted pairing does not establish incompatibility or lack of other accessories.
import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
export const TABLET_COMPATIBILITY_SLUG = 'tablets-for-work-study-us-uk';
const selected = [
  {"tablet": "Apple iPad Pro 13-inch (M5)", "keyboard": "Apple Magic Keyboard for 13-inch iPad Pro M5/M4 black MWR53B/A UK / MWR53LL/A US", "keyboardDetail": "Trackpad; 14-key function row.", "pen": "Apple Pencil Pro MX2D3ZM/A UK / MX2D3AM/A US", "penDetail": "Apple Pencil Pro; magnetic pairing/charging."},
  {"tablet": "Apple iPad Air 11-inch (M4)", "keyboard": "Apple Magic Keyboard for iPad Air 11-inch M4 black MGYX4B/A UK / MGYX4LL/A US", "keyboardDetail": "Trackpad; 14-key function row.", "pen": "Apple Pencil Pro MX2D3ZM/A UK / MX2D3AM/A US", "penDetail": "Apple Pencil Pro; magnetic pairing/charging."},
  {"tablet": "Apple iPad (A16)", "keyboard": "Apple Magic Keyboard Folio for iPad A16 MQDP3B/A UK / MQDP3LL/A US", "keyboardDetail": "Two-piece Folio; trackpad.", "pen": "Apple Pencil USB-C MUWA3ZM/A UK / MUWA3AM/A US", "penDetail": "Apple Pencil USB-C; cable pairing/charging; no pressure sensitivity."},
  {"tablet": "Apple iPad mini (A20 Pro)", "keyboard": "", "keyboardDetail": "No exact keyboard cover in this guide.", "pen": "Apple Pencil Pro MX2D3ZM/A UK / MX2D3AM/A US", "penDetail": "Apple Pencil Pro; magnetic pairing/charging."},
  {"tablet": "Samsung Galaxy Tab S10 FE 10.9-inch Wi-Fi 128GB", "keyboard": "Samsung Galaxy Tab S10 FE Book Cover Keyboard EF-DX725BWEGGB UK / EF-DX725UWEGUJ US", "keyboardDetail": "Full keyboard cover; trackpad.", "pen": "", "penDetail": "S Pen included in manufacturer-described package; verify seller listing."},
  {"tablet": "Samsung Galaxy Tab S11 11-inch Wi-Fi 128GB", "keyboard": "Samsung Galaxy Tab S11 Book Cover Keyboard Slim EF-DX730BBEGGB UK / EF-DX730UBEGUJ US", "keyboardDetail": "Slim keyboard cover; maker lists One UI 6.1.1 or later.", "pen": "", "penDetail": "S Pen included in manufacturer-described package; verify seller listing."},
  {"tablet": "Samsung Galaxy Tab S12+ 12.6-inch Wi-Fi 256GB", "keyboard": "Samsung Galaxy Tab S12+ Book Cover Keyboard Slim EF-DX840BBEGGB UK / EF-DX840UBEGUJ US", "keyboardDetail": "Slim keyboard cover; no trackpad; maker lists One UI 8.0 or later.", "pen": "", "penDetail": "S Pen included in manufacturer-described package; verify seller listing."},
  {"tablet": "Samsung Galaxy Tab S12 Ultra 14.6-inch Wi-Fi 256GB", "keyboard": "Samsung Galaxy Tab S12 Ultra / S11 Ultra Pro Keyboard EF-DX935BSEGGB UK / EF-DX935USEGUJ US", "keyboardDetail": "Pro keyboard; trackpad; maker lists One UI 8.0 or later for EF-DX935 family. UK support names S12 Ultra, but older UK store copy names S11 Ultra only; verify current exact regional fit before ordering.", "pen": "", "penDetail": "S Pen included in manufacturer-described package; verify seller listing."},
];
/** @param {{slug:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string,sourceNote?:string}>}} guide @param {string[]} anchors */
export function tabletCompatibilityRows(guide,anchors){
 if(guide.slug!==TABLET_COMPATIBILITY_SLUG)return [];
 const exact=(name)=>{
  const idx=guide.products?.findIndex(p=>p.name===name)??-1;
  const product=guide.products?.[idx];
  if(idx<0||!product?.source||!anchors[idx])throw new Error('Missing exact tablet compatibility record: '+name);
  return {product,anchor:anchors[idx]};
 };
 const accessory=(name)=>{
  if(!name)return null;
  const {product,anchor}=exact(name);
  // Pair labels come from the actual regional catalogue identifiers, not inferred US/UK equivalents.
  const US=product.us_identifier;
  const UK=product.uk_identifier;
  const usCode=US?.split(' ').at(-1);
  const ukCode=UK?.split(' ').at(-1);
  if(!usCode||!ukCode||!product.sourceNote?.includes('Official UK and US maker model evidence'))throw new Error('Missing exact regional accessory evidence: '+name);
  return {name,anchor,US:usCode,UK:ukCode,usShopping:!!eligibleMarketplaceIdentifier(product,'us'),ukShopping:!!eligibleMarketplaceIdentifier(product,'uk')};
 };
 return selected.map(row=>{
  const {anchor}=exact(row.tablet);
  return {...row,anchor,keyboardRecord:accessory(row.keyboard),penRecord:accessory(row.pen)};
 });
}
