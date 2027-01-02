from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent;slug='home-nas-storage-us-uk';name=slug+'-checklist.png'
navy='#101b35';white='#f5f8ff';light='#d2dfef';aqua='#74d4ff';border='#36536d';panel='#18304c';amber='#ffd28d'
fonts={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(fonts['bold' if bold else 'regular'],size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold);assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w)
 assert y+d.textbbox((0,0),s,font=face)[3]<1500,(s,y)
 d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
def bays(x,y,count):
 cols=min(count,4);rows=(count+cols-1)//cols
 d.rounded_rectangle((x,y,x+118,y+90),radius=9,outline=aqua,width=3)
 for i in range(count):
  row=i//cols;col=i%cols
  x1=x+9+col*(100//cols);y1=y+10+row*(65//rows)
  d.rounded_rectangle((x1,y1,x1+(100//cols)-5,y1+(65//rows)-5),radius=3,outline=light,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,91,'SMARTPICKHUB',32,True)
t(75,144,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,184,'NAS expansion enclosures',45,True)
t(75,249,'Compare bay count and exact host connector.',28,color=light)
card(308,220)
t(95,326,'01  USB-C • TWO BAYS',27,True,aqua);line(367)
t(95,383,'QNAP TR-002 • US + UK',31,True,w=650)
t(95,426,'Two nominal SATA drive positions',25,color=light,w=670)
t(95,463,'Diskless external tower; not a standalone NAS.',24,color=light,w=675)
bays(790,382,2)
card(543,220)
t(95,561,'02  USB-C • EIGHT BAYS',27,True,aqua);line(602)
t(95,618,'QNAP TL-D800C • US + UK',31,True,w=650)
t(95,661,'Eight nominal SATA positions',25,color=light,w=670)
t(95,698,'Diskless external tower; not TR-004.',24,color=light,w=670)
bays(790,617,8)
card(778,220)
t(95,796,'03  SFF-8088 • FOUR BAYS',27,True,aqua);line(837)
t(95,853,'QNAP TL-D400S • UK',31,True,w=650)
t(95,896,'Four nominal SATA positions',25,color=light,w=670)
t(95,933,'Maker lists a QXP PCIe card in the package.',24,color=light,w=670)
bays(790,852,4)
card(1013,220)
t(95,1031,'04  eSATA • FIVE BAYS',27,True,aqua);line(1072)
t(95,1088,'Synology DX517 • US + UK',31,True,w=650)
t(95,1131,'Five nominal SATA bays; not DX525.',25,color=light,w=670)
t(95,1168,'Maker lists DS923+ and DS920+ hosts.',24,color=light,w=670)
bays(790,1087,5)
t(75,1250,'Before you buy',31,True)
t(75,1291,'Check exact enclosure, host and drive lists.',25,color=light)
t(75,1328,'A connector alone does not establish compatibility.',25,color=light)
t(75,1365,'Schematic only; no speed or data outcome promised.',23,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('NAS expansion enclosure decision map. QNAP TR-002 (US and UK) is an external two-bay diskless enclosure with USB-C host receptacle and two nominal SATA positions. QNAP TL-D800C (US and UK) has eight nominal SATA positions and a USB-C host receptacle; it is a diskless external tower, not TR-004. QNAP TL-D400S (UK offer only in this guide) has four nominal SATA positions, SFF-8088 host receptacle and a maker-listed QXP PCIe card package. Synology DX517 (US and UK) has five nominal SATA bays and eSATA; it is not DX525, and the maker Applied Models list includes DS923+ and DS920+. Check exact enclosure, supported host and drive lists. A matching connector is not sufficient to establish compatibility. Symbols show nominal bay count only; no physical dimensions, installation, speed, security, data or performance claim.')
sources=['https://www.qnap.com/en-us/product/tr-002/specs/hardware','https://www.qnap.com/en-us/product/tl-d800c/specs/hardware','https://www.qnap.com/en-us/product/tl-d400s/specs/hardware','https://www.synology.com/en-us/store/DX517?selectedStore=US','https://www.synology.com/en-uk/store/DX517?selectedStore=GB']
m={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'NAS expansion enclosures','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Four documented NAS expansion enclosures by nominal drive bay count and exact host connector; full equivalent text on guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'C379 independently reviewed exact catalogue, native da31b4e; all 4 manufacturer labels and regional offers confirmed. No installation, data, throughput, safety or universal fit claim.','design':'Original text and generic schematic bay icons in established SmartPickHub visual identity, not manufacturer product photography or measurable geometry.'}
(out/'nas-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
(out/'nas-text-equivalent.md').write_text('# '+m['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
print(m['sha256'])
