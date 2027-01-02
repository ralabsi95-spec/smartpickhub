from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='10gbe-network-switches-us-uk'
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
def copper(x,y,n,c=aqua,step=40):
 for i in range(n):
  ix=x+i*step
  d.rounded_rectangle((ix,y,ix+29,y+23),radius=3,outline=c,width=3)
  d.line((ix+8,y+5,ix+21,y+5),fill=c,width=2)
def cage(x,y,n,step=40):
 for i in range(n):
  ix=x+i*step
  d.rounded_rectangle((ix,y,ix+29,y+18),radius=5,outline=aqua,width=3)
  d.line((ix+7,y+9,ix+22,y+9),fill=aqua,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,91,'SMARTPICKHUB',32,True)
t(75,144,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,184,'Choose a 10GbE switch',54,True)
t(75,258,'Count native ports. Then choose the connector.',30,color=light)
card(330,215)
t(95,350,'01  NATIVE RJ45 COPPER',27,True,aqua);line(393)
t(95,411,'NETGEAR XS505Mv2',35,True)
t(95,459,'5 × 10G RJ45',31,True,w=410)
copper(625,466,5)
t(95,504,'Unmanaged • No SFP+ cage',25,color=light)
card(565,266)
t(95,585,'02  SFP+ CAGES',27,True,aqua);line(628)
t(95,646,'MikroTik CRS305-1G-4S+IN',34,True)
t(95,695,'4 × 10G SFP+',31,True,w=420)
cage(625,703,4)
t(95,741,'+ 1 separate 1G RJ45 (not 10G)',27,True,color=amber,w=710)
copper(850,745,1,amber)
t(95,787,'Managed • SFP+ modules not included',25,color=light)
card(851,276)
t(95,871,'03  MIXED MEDIA',27,True,aqua);line(914)
t(95,931,'QNAP QSW-3216R-8S8T',34,True)
t(95,984,'8 × 10G RJ45',30,True,w=410)
copper(544,990,8)
t(95,1029,'8 × 10G SFP+',30,True,w=410)
cage(544,1036,8)
t(95,1081,'Unmanaged • 16 separate native 10G positions',25,color=light)
t(75,1162,'Before you buy',32,True)
t(75,1205,'Exclude lower-rate ports; count shared ports once.',27,color=light)
t(75,1244,'Confirm exact approved media, modules and local SKU.',26,color=light)
t(75,1283,'Port counts are not throughput measurements.',26,color=light)
t(75,1322,'No compatibility or security assurance.',26,color=light)
t(75,1361,'Authorized networks only. Maker specs, not tests.',25,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('Choose a 10GbE network switch for authorized networks only, using three manufacturer-listed examples. Count native 10GbE positions and choose the connector type. '
      'First, for native RJ45 copper, the unmanaged NETGEAR XS505Mv2 lists five 10G RJ45 ports and no SFP+ cage. '
      'Second, for SFP+ cages, the managed MikroTik CRS305-1G-4S+IN lists four native 10G SFP+ cages and one separate 1G RJ45 port, which is not a 10G port. The manufacturer states that the SFP+ modules are not included. '
      'Third, for mixed media, the unmanaged QNAP QSW-3216R-8S8T has eight native 10G RJ45 ports plus eight independent 10G SFP+ cages, sixteen separate native 10G positions. '
      'Do not double count shared ports or include lower-rate ports in a native 10G total. Confirm the exact approved media, modules and local SKU. Port counts are not throughput measurements. There is no compatibility or security assurance. These are manufacturer specifications, not hands-on tests.')
sources=['https://www.netgear.com/business/wired/switches/unmanaged/xs505mv2/',
         'https://docs.enterprise.netgear.com/en/switches/unmanaged-switches/xs508mv2/installation-guide/technical-specifications',
         'https://mikrotik.com/product/crs305_1g_4s_in',
         'https://manual.mikrotik.com/hardware/crs305-1g-4s-plus-in/',
         'https://www.qnap.com/en-us/product/qsw-3216r-8s8t/specs/hardware']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],
'title':'Choose a 10GbE switch','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),
'alt':'10GbE network switch decision map comparing five native RJ45 ports, four native SFP+ cages with a separate 1G socket, and sixteen separate mixed ports. Full equivalent text is on the guide.',
'textual_equivalent':text,'description':text,'sources':sources,
'editorial_source':'Existing guide baseline 824a19c, exact manufacturer port specifications rechecked 2027-01-02. Diagram is a schematic count, not physical layout, no tests performed.',
'design':'Original text-and-diagram artwork using established SmartPickHub colors/fonts. Generic connector-count marks, not manufacturer product images or copied artwork.'}
(out/'10gbe-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'10gbe-text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
