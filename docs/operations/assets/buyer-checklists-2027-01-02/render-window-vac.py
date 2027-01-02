from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='cordless-window-vacuums-uk-buying-guide'
name=slug+'-checklist.png'
navy='#101b35'; white='#f5f8ff'; light='#d2dfef'; aqua='#74d4ff'; border='#36536d'; panel='#18304c'
fonts={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(fonts['bold' if bold else 'regular'],size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=None):
    face=f(size,bold)
    if w is not None: assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w)
    d.text((x,y),s,font=face,fill=color)
def panelbox(y,h):
    d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def divider(y):d.line((94,y,906,y),fill=border,width=2)
d.rectangle((70,70,930,77),fill=aqua)
t(75,101,'SMARTPICKHUB',33,True)
t(75,153,'UK • EXACT MODEL COMPARISON',25,True,aqua)
t(75,200,'Kärcher WV 1 vs',62,True,w=850)
t(75,273,'WV 1 Compact',62,True,w=850)
t(75,354,'What changed — and what did not?',31,color=light,w=850)
panelbox(419,222)
t(95,443,'01  MATCH THE MODEL LABEL',29,True,aqua)
divider(489)
t(95,511,'WV 1',36,True)
t(515,511,'WV 1 Compact',36,True,w=390)
d.line((500,500,500,616),fill=border,width=2)
t(95,559,'1.633-011.0',33,True)
t(515,559,'1.633-635.0',33,True)
t(95,601,'Aug 2022 data sheet',23,color=light)
t(515,601,'Dec 2026 data sheet',23,color=light)
panelbox(661,217)
t(95,682,'02  SAME LISTED FIGURES',29,True,aqua)
divider(730)
for x,y,value,label in [(95,749,'250 mm','Working width'),(515,749,'100 mL','Dirty-water tank'),(95,814,'25 min','Rated runtime'),(515,814,'150 min','Charging time')]:
    t(x,y,value,29,True);t(x+150,y+5,label,23,color=light,w=240)
panelbox(898,226)
t(95,919,'03  DIFFERENT LISTED FIGURES',29,True,aqua)
divider(964)
t(380,972,'WV 1',22,True,aqua)
t(675,972,'WV 1 Compact',22,True,aqua)
t(95,1006,'Listed weight',24,color=light)
t(380,1000,'0.55 kg',29,True)
t(675,1000,'0.50 kg',29,True)
t(95,1043,'Height',24,color=light)
t(380,1037,'275 mm',29,True)
t(675,1037,'290 mm',29,True)
t(95,1080,'Compact: USB-C cable with supplied power supply.',26,True,w=815)
panelbox(1144,216)
t(95,1165,'04  CHECK PARTS BEFORE BUYING',29,True,aqua)
divider(1210)
t(95,1226,'Both: 250 mm blade pair 2.633-128.0',28,True,w=815)
t(95,1267,'WV 1 charger: 2.633-115.0 — check interchangeability',22,color=light,w=815)
t(95,1304,'Compact: optional 170 mm nozzle 2.633-605.0 (not supplied)',24,color=light,w=815)
t(75,1382,'Manufacturer ratings ≠ guaranteed actual runtime.',24,True,w=850)
t(75,1415,'Use on reachable smooth indoor surfaces only.',23,color=light)
t(75,1447,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('Kärcher WV 1 vs WV 1 Compact: What changed and what did not? Match the model label. UK WV 1 1.633-011.0 August 2022 data sheet; WV 1 Compact 1.633-635.0 December 2026 data sheet. Same listed figures: 250 mm working width, 100 mL dirty-water tank, 25 minutes rated runtime and 150 minutes charging time. Different listed figures: WV 1 0.55 kg and 275 mm high; Compact 0.50 kg and 290 mm high. Compact USB-C cable with supplied power supply. Check parts before buying: both list 250 mm blade pair 2.633-128.0; WV 1 charger 2.633-115.0 (do not assume interchangeability); Compact optional 170 mm nozzle 2.633-605.0, not supplied in standard pack. Manufacturer ratings are not guaranteed actual runtime. Use on reachable smooth indoor surfaces only.')
sources=['https://s1.kaercher-media.com/documents/datasheets/machines/en_GB/1.633-011.0_PI_en_GB.pdf','https://s1.kaercher-media.com/documents/datasheets/machines/en_GB/1.633-635.0_PI_en_GB.pdf']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'UK','file':name,'dimensions':[1000,1500],'title':'Kärcher WV 1 vs WV 1 Compact','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Compare two exact UK Kärcher window vacuum models and their shared nozzle, tank and rated runtime, differences in height and weight, and model-specific charging and optional accessory parts. Full equivalent text is on the buying guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing guide exact UK comparison section and manufacturer data sheets already cited in catalogue.','design':'Original text-only comparison matrix styled in existing SmartPickHub visual identity; no third-party artwork, simulated photographs, or product shape.'}
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
