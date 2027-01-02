from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='sd-microsd-memory-cards-us-uk'
name=slug+'-checklist.png'
navy='#101b35'; white='#f5f8ff'; light='#d2dfef'; aqua='#74d4ff'; border='#36536d'; panel='#18304c'; amber='#ffd28d'
fonts={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(fonts['bold' if bold else 'regular'],size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold)
 assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w)
 assert y+d.textbbox((0,0),s,font=face)[3]<1500,(s,y)
 d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
def sd(x,y,w=78,h=99,c=aqua):
 p=[(x,y),(x+w-18,y),(x+w,y+18),(x+w,y+h),(x,y+h)]
 d.line(p+[p[0]],fill=c,width=4,joint='curve')
 for i in range(4):
  xx=x+int(w*.16)+i*int(w*.15);d.line((xx,y+10,xx,y+int(h*.25)),fill=c,width=3)
def micro(x,y,w=42,h=62,c=aqua):
 p=[(x,y),(x+w-12,y),(x+w,y+12),(x+w,y+h),(x,y+h)]
 d.line(p+[p[0]],fill=c,width=4,joint='curve')
 for i in range(3):
  xx=x+8+i*10;d.line((xx,y+7,xx,y+18),fill=c,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,91,'SMARTPICKHUB',32,True)
t(75,144,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,184,'Choose a memory card',52,True)
t(75,254,'Match the format, capacity class and package.',29,color=light)
card(318,181)
t(95,336,'01  FULL-SIZE SDHC',26,True,aqua);line(377)
t(95,393,'SanDisk Extreme PRO 32GB',32,True,w=720)
t(95,438,'SDSDXXO-032G-GN4IN • UHS-I / V30',24,color=light,w=705)
sd(816,389,64,80)
card(515,181)
t(95,533,'02  FULL-SIZE SDXC',26,True,aqua);line(574)
t(95,590,'SanDisk Extreme PRO 128GB',32,True,w=720)
t(95,635,'SDSDXXD-128G-GN4IN • UHS-I / V30',24,color=light,w=705)
sd(816,586,64,80)
card(712,266)
t(95,730,'03  microSDXC: CHECK THE BOX',26,True,aqua);line(771)
t(95,789,'Kingston 128GB • No adapter',31,True,w=720)
t(95,831,'SDCG4/128GBSP • US + UK',24,color=light,w=700)
micro(826,791,43,61)
line(870)
t(95,885,'Samsung PRO Plus 256GB',31,True,w=720)
t(95,927,'MB-MD256SA/EU • Adapter included • UK',24,color=light,w=720)
micro(790,891,38,55)
sd(850,885,48,65)
card(994,190)
t(95,1012,'04  microSD EXPRESS',26,True,aqua);line(1053)
t(95,1069,'SanDisk Express 256GB',32,True,w=720)
t(95,1113,'SDSQXFN-256G-GN4NN • PCIe/NVMe',25,color=light,w=700)
t(95,1145,'Also labelled UHS-I',24,color=light,w=710)
micro(826,1068,50,75,amber)
t(75,1212,'Before you buy',32,True)
t(75,1255,'Check the device’s documented format and capacity.',26,color=light)
t(75,1294,'Adapter inclusion does not establish compatibility.',26,color=light)
t(75,1333,'Maker labels only; no recording or speed guarantees.',25,color=light)
t(75,1371,'Schematic symbols, not to scale. No hands-on tests.',24,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('Choose a memory card by matching physical card format, nominal capacity class and package. '
'First, the full-size SanDisk Extreme PRO SDSDXXO-032G-GN4IN is labelled 32GB SDHC, UHS-I and V30 in the US and UK. '
'Second, the full-size SanDisk Extreme PRO SDSDXXD-128G-GN4IN is labelled 128GB SDXC, UHS-I and V30 in the US and UK. '
'Third, the Kingston Canvas Go Plus SDCG4/128GBSP is a 128GB microSDXC card sold without an SD adapter in the US and UK; the Samsung PRO Plus MB-MD256SA/EU is a 256GB microSDXC package including a separate SD adapter and is a UK-only choice in this guide. '
'Fourth, the SanDisk SDSQXFN-256G-GN4NN is a 256GB microSD Express card with PCIe/NVMe and UHS-I interface labels, listed in both the US and UK. '
'Check the exact device documentation for physical format and nominal capacity class. Adapter inclusion does not establish compatibility. These are maker labels only, not recording or speed guarantees. The generic card symbols are not to scale. No hands-on testing has been performed.')
sources=[
'https://www.sandisk.com/products/memory-cards/sd-cards/sandisk-extreme-pro-uhs-i-sd',
'https://www.kingston.com/en/memory/search?partid=SDCG4%2F128GBSP',
'https://www.samsung.com/uk/memory-storage/memory-card/memory-card-pro-plus-microsd-card-256gb-mb-md256sa-eu/',
'https://www.sandisk.com/en-gb/products/memory-cards/microsd-cards/sandisk-microsd-express-memory-card?sku=sdsqxfn-256g-gn4nn',
'https://www.sdcard.org/developers/sd-standard-overview/capacity-sd-sdhc-sdxc-sduc/',
'https://www.sdcard.org/developers/sd-standard-overview/bus-speed-default-speed-high-speed-uhs-sd-express/']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],
'title':'Choose a memory card','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),
'alt':'Memory card decision map comparing 32GB SDHC, 128GB SDXC, two microSDXC adapter package choices, and a 256GB microSD Express card. Full equivalent text is on the guide.',
'textual_equivalent':text,'description':text,'sources':sources,
'editorial_source':'Existing guide baseline 22f4337; exact maker labels and current regional model evidence from accepted C373 record. No compatibility, performance, recording or data retention claims; no tests performed.',
'design':'Original text-and-schematic artwork using established SmartPickHub colors/fonts. Generic geometric card outlines, not manufacturer photography or copied artwork.'}
(out/'sd-card-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'sd-card-text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
print(manifest['sha256'])
