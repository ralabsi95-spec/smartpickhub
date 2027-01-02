export const POWER_STATION_RUNTIME_SLUG='portable-power-stations-us-uk';
export const DEFAULT_LOAD=100;
export const DEFAULT_FRACTION=80;
export const MAX_LOAD=2500;
const models=[
 {name:'Jackery Explorer 240 v2 JE-240A Portable Power Station',catalogueSource:'https://uk.jackery.com/products/explorer-240-v2-portable-power-station?country=GB',wh:256,watts:300,uk:'https://helpcenter.eu.jackery.com/hc/en-gb/articles/52682974433179-Explorer-240-V2-Basic-Information',ukWaveform:'Pure sine wave'},
 {name:'EcoFlow RIVER 3 Plus 286Wh Portable Power Station',catalogueSource:'https://www.ecoflow.com/us/river-3-series-portable-power-station',wh:286,watts:600,uk:'https://manuals.ecoflow.com/uk/product/river-3-plus?lang=en_US',us:'https://manuals.ecoflow.com/uk/product/river-3-plus?lang=en_US',ukWaveform:'Pure sine wave'},
 {name:'Jackery Explorer 500 v2 JE-500A Portable Power Station',catalogueSource:'https://faq.jackery.com/hc/en-us/articles/52303620087963-Explorer-500-V2-Basic-Information',wh:512,watts:500,uk:'https://helpcenter.eu.jackery.com/hc/en-gb/articles/52683025669403-Explorer-500-V2-Basic-Information',us:'https://faq.jackery.com/hc/en-us/articles/52303620087963-Explorer-500-V2-Basic-Information',ukWaveform:'Pure sine wave'},
 {name:'Jackery Explorer 1000 v2',catalogueSource:'https://uk.jackery.com/blogs/buying-guide/jackery-explorer-1000-v2-or-1000-plus',wh:1070,watts:1500,uk:'https://helpcenter.eu.jackery.com/hc/en-gb/articles/52683026571291-Explorer-1000-V2-Basic-Information',us:'https://faq.jackery.com/hc/en-us/articles/52303615153051-Explorer-1000-V2-Basic-Information',ukWaveform:'Pure sine wave'}
];
/** @param {{slug?:string,products?:Array<{name:string,source?:string,uk_identifier?:string,us_identifier?:string}>}} guide @param {string[]} ids */
export function powerStationRuntimeRows(guide,ids){
 if(guide.slug!==POWER_STATION_RUNTIME_SLUG)return [];
 return models.map(model=>{
   const i=guide.products?.findIndex(p=>p.name===model.name&&p.source===model.catalogueSource&&p.uk_identifier&&(!model.us||p.us_identifier))??-1;
   if(i<0||!ids[i])throw new Error('Missing exact regional power station card or anchor: '+model.name);
   return {...model,anchor:ids[i]};
 });
}
/** @param {unknown} value @param {string} message @param {number} min @param {number} max */
function numeric(value,message,min,max){
 if(typeof value!=='number'&&(typeof value!=='string'||!/^\d+(?:\.\d+)?$/.test(value.trim())))throw new Error(message);
 const n=Number(value);
 if(!Number.isFinite(n)||n<min||n>max)throw new Error(message);
 return n;
}
/** @param {unknown} load @param {unknown} fraction */
export function runtimeInputs(load,fraction){
 return {load:numeric(load,'Enter a steady load between 1 and 2500 watts.',1,MAX_LOAD),fraction:numeric(fraction,'Enter an assumed usable-energy percentage between 1 and 100.',1,100)};
}
/** @param {number} wh @param {number} watts @param {unknown} inputLoad @param {unknown} inputFraction */
export function estimatePowerStationRuntime(wh,watts,inputLoad,inputFraction){
 if(!Number.isFinite(wh)||wh<=0||!Number.isFinite(watts)||watts<=0)throw new Error('Invalid manufacturer rating.');
 const {load,fraction}=runtimeInputs(inputLoad,inputFraction);
 if(load>watts)return {hours:null,estimatedWh:wh*fraction/100,overRating:true};
 return {hours:wh*fraction/100/load,estimatedWh:wh*fraction/100,overRating:false};
}
/** @param {{hours:number|null,overRating:boolean}} result */
export function runtimeLabel(result){
 if(result.overRating||result.hours===null)return 'No estimate: load exceeds listed continuous AC output.';
 if(result.hours<0.1)return 'Less than 0.1 h (illustrative)';
 return result.hours.toFixed(1)+' h (illustrative)';
}
