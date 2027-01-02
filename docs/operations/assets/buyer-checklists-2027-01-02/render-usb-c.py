from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='usb-c-data-cables-us-uk'
name=slug+'-checklist.png'
navy='#101b35';white='#f5f8ff';light='#d2dfef';aqua='#74d4ff';border='#36536d';panel='#18304c';amber='#ffd28d'
fonts={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(fonts['bold' if bold else 'regular'],size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold);assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w)
 assert y+d.textbbox((0,0),s,font=face)[3]<1500,(s,y)
 d.text((x,y),s,font=face,fill=color)
def card(y,h=176):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def cable(x,y):
 # Generic schematic repeated for identical physical connector forms; decorative, not scaled or product image.
 d.line((x+48,y+11,x+137,y+11),fill=aqua,width=4)
 for cx in (x,x+137):
  d.rounded_rectangle((cx,y,cx+48,y+22),radius=10,outline=aqua,width=3)
  d.line((cx+12,y+11,cx+36,y+11),fill=aqua,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,91,'SMARTPICKHUB',32,True)
t(75,143,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,184,'USB-C cable labels',61,True)
t(75,263,'Same plug shape. Different data and power labels.',29,color=light)
t(75,306,'All four examples: USB-C to USB-C male ends.',27,color=light)
t(90,367,'EXACT MODEL / LENGTH',23,True,aqua)
t(581,367,'DATA LABEL',23,True,aqua)
t(765,367,'POWER LABEL',20,True,amber)
rows=[('Apple 240W Charge Cable','2 m • US + UK','USB 2','240 W'),('StarTech USB31CC1M','1 m • US + UK','10 Gbps','60 W'),('Lindy 36957 Anthra Line','1.5 m • UK','40 Gbps','240 W'),('Lindy 37010 Anthra Line','0.8 m • UK','80 Gbps','240 W')]
for i,(model,length,rate,power) in enumerate(rows):
 y=408+i*186;card(y)
 t(95,y+18,model,31,True,w=470)
 t(95,y+63,length,26,color=light)
 cable(95,y+113)
 t(580,y+57,rate,31,True,color=aqua,w=180)
 t(767,y+57,power,31,True,color=amber,w=155)
t(75,1170,'Before you buy',34,True)
t(75,1214,'Read the data label separately from the watt label.',27,color=light)
t(75,1254,'Check connector ends, length and exact local model.',27,color=light)
t(75,1294,'These are maker ratings, not measured transfer speeds.',25,color=light)
t(75,1334,'No charging, display or compatibility result promised.',25,color=light)
t(75,1432,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('USB-C cable buying decision map for US and UK shoppers. Four manufacturer-listed examples all have USB-C male connectors at both ends, but different data and cable power labels. '
      'Apple 240W USB-C Charge Cable, 2 m, US and UK: USB 2 data class and 240 W cable power label. '
      'StarTech USB31CC1M, 1 m, US and UK: 10 Gbps data label and 60 W power label. '
      'Lindy Anthra Line 36957, 1.5 m, UK: 40 Gbps data label and 240 W power label. '
      'Lindy Anthra Line 37010, 0.8 m, UK: 80 Gbps data label and 240 W power label. '
      'Read the data label independently from the watt label; the same connector shape and cable power rating do not establish the data class. Check connector ends, length and exact local model. '
      'These are manufacturer ratings rather than measured transfer speeds; no charging, display or compatibility outcome is promised.')
sources=['https://www.apple.com/shop/product/myqt3am/a/240w-usb-c-charge-cable-2-m',
'https://www.apple.com/uk/shop/product/myqt3zm/a/240w-usb-c-charge-cable-2m',
'https://www.startech.com/en-us/products/usb31cc1m','https://www.startech.com/en-gb/products/usb31cc1m',
'https://www.lindy.co.uk/cables-adapters-c1/usb-c449/1-5m-usb4-usb-c-to-c-cable-40gbps-8k60-240w-pd-anthra-line-p14852',
'https://www.lindy.co.uk/cables-adapters-c1/usb-c449/0-8m-usb4-usb-c-to-c-cable-80gbps-240w-pd-anthra-line-p15191']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'USB-C cable labels','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'USB-C cable decision map: four cables share USB-C ends but have different data and power ratings. Full equivalent text is on the guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing guide baseline 967083b; exact model manufacturer data and power label specifications rechecked 2027-01-02. Lindy rows scoped to UK. No tests performed.','design':'Original text-and-diagram artwork using established SmartPickHub colors/fonts. Generic USB-C cable diagrams not scaled, not product photographs or manufacturer artwork.'}
(out/'usb-c-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'usb-c-text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
print(manifest['sha256'])
