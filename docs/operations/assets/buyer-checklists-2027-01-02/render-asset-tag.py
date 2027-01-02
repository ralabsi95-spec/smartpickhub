from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='thermal-transfer-asset-label-printers-us-uk'
name=slug+'-checklist.png'
navy='#101b35'; white='#f5f8ff'; light='#d2dfef'; aqua='#74d4ff'; border='#36536d'; panel='#18304c'
fonts={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(fonts['bold' if bold else 'regular'],size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold)
 assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w)
 d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,94,'SMARTPICKHUB',32,True)
t(75,145,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,187,'Choose an asset',57,True)
t(75,250,'tag printer',57,True)
t(75,332,'Start with the label and the workflow.',30,color=light)

card(400,202)
t(95,420,'01  PORTABLE CARTRIDGE',28,True,aqua);line(465)
t(95,481,'Brady M211',32,True);t(480,481,'Brady M510',32,True)
t(95,526,'Max 19.05 mm label',24,color=light,w=375)
t(480,526,'Max 38.1 mm label',24,color=light,w=430)
t(95,560,'Mobile app + M21',24,color=light,w=375)
t(480,560,'Keypad + M4/M5 cartridge',24,color=light,w=430)

card(623,202)
t(95,643,'02  DESKTOP THERMAL TRANSFER',28,True,aqua);line(688)
t(95,704,'Zebra ZD411 TT',30,True);t(480,704,'Zebra ZD621 TT',30,True)
t(95,748,'15–60 mm media',24,color=light,w=375)
t(480,748,'Four-inch-class roll',24,color=light,w=430)
t(95,783,'Max 56 mm at 203 dpi',24,color=light,w=375)
t(480,783,'74 m or 300 m ribbon',24,color=light,w=430)

card(846,172)
t(95,866,'03  INDUSTRIAL WORKSTATION',28,True,aqua);line(911)
t(95,927,'Zebra ZT411: max 104 mm print width',28,True,w=810)
t(95,969,'Standard and RFID are separate configurations.',24,color=light,w=810)

card(1039,245)
t(95,1059,'04  CHECK THE SUPPLIES',28,True,aqua);line(1104)
t(95,1121,'M510: combined label + ribbon cartridge',28,True,w=815)
t(95,1162,'M610: M6C-500-422 + M61-R6010',27,color=light,w=815)
t(95,1203,'M710: M7C-500-422 + M7-R6000',27,color=light,w=815)
t(95,1242,'M6C-500-422 on M710 needs the documented adapter.',21,color=light,w=815)
t(75,1307,'Media width is not printable width.',28,True)
t(75,1348,'Verify exact label, ribbon, adhesive and local model.',23,color=light)
t(75,1382,'No durability or scan-performance guarantee.',23,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('Choose a US or UK asset tag printer: start with the label and workflow. Portable cartridge: Brady M211 up to 19.05 mm label width, mobile app and M21 cartridges; Brady M510 up to 38.1 mm label width, keypad and M4/M5 combined label and ribbon cartridge. Desktop thermal transfer: Zebra ZD411 thermal-transfer variant 15–60 mm media, maximum 56 mm print at 203 dpi; Zebra ZD621 thermal-transfer variant four-inch-class roll, 74 m or 300 m ribbon. Industrial workstation: Zebra ZT411 maximum listed 104 mm print width; standard and RFID are separate configurations. Supplies: M510 uses combined label and ribbon cartridges; example M610 M6C-500-422 roll + M61-R6010 ribbon; example M710 M7C-500-422 roll + M7-R6000 ribbon; the compatible M6C-500-422 on M710 needs the documented media adapter. Verify ribbon for the exact chosen label material. Media width is not printable width. Verify the exact label, ribbon, adhesive and local model. No durability or scan-performance guarantee.')
sources=['https://www.brady.co.uk/labels/aggressive-adhesive-multi-purpose-polyester-labels-for-m710-m610-m611-printers-cps-4554295?part-number=m6c-500-422','https://www.brady.co.uk/labels/aggressive-adhesive-multi-purpose-polyester-labels-for-m710-m610-m611-printers-cps-4554295?part-number=m7c-500-422','https://www.brady.co.uk/label-printers/m211-printer-emea-pid-m211-eu-uk-us','https://www.bradyid.com/label-printers/portable/m510-portable-industrial-label-printer-pid-176546','https://www.zebra.com/us/en/products/printers/desktop/zd400-series/zd411.html','https://www.zebra.com/us/en/products/printers/desktop/zd600-series/zd621.html','https://www.zebra.com/us/en/products/printers/industrial/zt400-series/zt411.html','https://www.zebra.com/us/en/products/printers/industrial/zt400-series/zt411-rfid.html','https://support.bradyid.com/articles/en_US/Knowledge/BMP61-M610-M611-BMP71-M710-Naming-Conventions-and-Compatible-Labels-and-Ribbons']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'Choose an asset tag printer','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Four-step asset tag printer decision map: portable cartridge models, desktop roll printers, industrial configurations and host-specific supplies. Full equivalent text is on the guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing source-backed asset tag printer guide exact products and decision sections. No tests performed.','design':'Original text-only comparison diagram using the established SmartPickHub checklist visual system; no third-party artwork or product photography.'}
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
