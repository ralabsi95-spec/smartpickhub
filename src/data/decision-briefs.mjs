// Pilot on guides with disclosed web / generative-AI impressions.
// Each choice is a distinct buyer decision with exact catalogue model and primary source.
const brief = {
  'cordless-vacuum-cleaners-us-uk': [
    {model:'Dyson V15 Detect Absolute Cordless Vacuum', decision:'Hard-floor priority', detail:'The illuminated Fluffy Optic head is designed for hard floors; check which head comes in your local kit.'},
    {model:'Shark Stratos Cordless Vacuum', decision:'Mixed carpet and hard floors', detail:'Compare the documented DuoClean floorhead and battery bundle instead of treating suction figures as directly comparable.'},
    {model:'Samsung Bespoke Jet AI Cordless Stick Vacuum', decision:'Integrated emptying station', detail:'The All-in-One station empties and charges; allow space and compare exact regional model specifications.'}
  ],
  'espresso-coffee-machines-us-uk': [
    {model:'Sage Bambino Plus (UK SES500) / Breville Bambino Plus (US BES500)', decision:'You already own a grinder', detail:'A 54 mm portafilter and automatic milk texturing; budget separately for a suitable grinder.'},
    {model:'Sage Barista Express (UK SES870) / Breville Barista Express (US BES870)', decision:'One counter appliance', detail:'Integrated burr grinder with 16 settings listed by the manufacturer.'},
    {model:'Sage Barista Pro (UK SES878) / Breville Barista Pro (US BES878)', decision:'More grinder settings', detail:'The maker lists 30 settings. Compare workflow and cleaning, not an untested espresso quality result.'}
  ],
  'home-printers-us-uk': [
    {model:'Brother HL-L3240CDW Colour LED Printer', decision:'UK print only', detail:'Choose this UK print-only paper device if copying or scanning is unnecessary; US shoppers should use a local model.'},
    {model:'Brother MFC-L8390CDW Colour LED All-in-One Printer', decision:'UK two-sided scan', detail:'The UK model lists a 50-sheet two-sided automatic feeder; check actual regional scan specification.'},
    {model:'Brother MFC-J6960DW US', decision:'US larger two-sided scan workflow', detail:'The US model lists a 50-sheet single-pass duplex ADF and 11 × 17-class multifunction capability; check permitted sizes by mode.'}
  ],
  'portable-projectors-us-uk': [
    {model:'XGIMI MoGo 4 Portable Projector', decision:'Portable built-in battery option', detail:'Maker runtime is conditional on Eco mode; verify charging, brightness conditions and complete travel setup.'},
    {model:'Epson EF-21G Mini Laser Projector', decision:'Plug-in projection', detail:'Full HD with published white and colour light output; compare room lighting and measurement basis, not unrelated lumen ratings.'}
  ],
  'tablets-for-work-study-us-uk': [
    {model:'Apple iPad (A16)', decision:'Core work or study tasks', detail:'Start by checking your required apps, file handling and keyboard compatibility before choosing a more expensive device family.'},
    {model:'Apple iPad Air 11-inch (M4)', decision:'Portable 11-inch workspace', detail:'Compare exact keyboard, pen and display/port support in addition to processor generation.'},
    {model:'Apple iPad Pro 13-inch (M5)', decision:'Larger screen and display options', detail:'Check the actual software, screen size and accessory total; do not assume a larger or newer tablet replaces your laptop.'}
  ],
  'usb-c-gan-chargers-us-uk': [
    {model:'Anker Prime Charger (100W, 3 Ports, GaN) — A2688', decision:'One higher-power device', detail:'The 100 W figure is for a USB-C port used alone; multi-port power can differ.'},
    {model:'UGREEN Nexode 100W 4-Port Charger — SKU 40749', decision:'Several devices', detail:'The 100 W figure is combined. Check individual port allocation and cable ratings.'},
    {model:'Belkin BoostCharge Pro 200W 4-Port USB-C GaN Charger — WCH015', decision:'Different port limits', detail:'The first two ports can list up to 140 W each only in supported configurations, within the 200 W total.'}
  ],
  'electric-shavers-uk-buying-guide': [
    {model:'Braun Series 5 Electric Shaver 52-N1200s', decision:'Foil-style head', detail:'Compare head shape, size and compatible replacement foils for straight shaving strokes; results depend on preference.'},
    {model:'Philips Shaver 3000 S3144/00 Wet Dry Rotary', decision:'Rotary head', detail:'Five-direction flex head per maker; compare actual rinse/charge instructions and replacement parts rather than skin-effect claims.'}
  ],
  'document-scanners-us-uk': [
    {model:'Brother ADS-1800W', decision:'Occasional home batches', detail:'20-sheet automatic feeder. Check actual paperwork and supplied software.'},
    {model:'Brother ADS-4300N', decision:'Larger recurring stacks', detail:'80-sheet ADF per manufacturer. Higher nominal capacity does not guarantee total workflow time.'}
  ],
  'colour-product-label-printers-us-uk': [
    {model:'Epson ColorWorks CW-C4000e (UK) / CW-C4000 (US)', decision:'Four-inch-class colour product labels', detail:'Pigment ink and compatible label stock. Check actual print width, not only media width.'},
    {model:'Primera LX610e (UK) / LX610 (US)', decision:'Custom shapes on compatible media', detail:'Integrated digital contour cutter; distinguish contour cutting from ordinary cross cutting.'}
  ]
};
export function getDecisionBrief(guide) {
  const choices = brief[guide?.slug] ?? [];
  return choices.flatMap(choice => {
    const product = guide.products?.find(p => p.name === choice.model);
    return product?.source ? [{ ...choice, source: product.source }] : [];
  });
}
export const decisionBriefSlugs = Object.keys(brief);
