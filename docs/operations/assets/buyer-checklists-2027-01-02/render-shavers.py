from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='electric-shavers-uk-buying-guide';name=slug+'-checklist.png'
navy='#101b35';white='#f5f8ff';light='#d2dfef';aqua='#74d4ff';border='#36536d';panel='#18304c'
def f(size,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold);assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w);d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,94,'SMARTPICKHUB',32,True)
t(75,145,'UK • BUYER DECISION MAP',25,True,aqua)
t(75,187,'Foil or rotary',58,True)
t(75,250,'electric shaver?',58,True)
t(75,332,'Compare design, package and owner parts.',30,color=light)
card(400,232)
t(95,420,'01  FOIL EXAMPLE',28,True,aqua);line(465)
t(95,482,'Remington F6 F6000',35,True)
t(95,533,'Two flexing foil elements',29,color=light)
t(95,577,'Pivoting head with mechanical lock',27,color=light,w=810)
card(652,232)
t(95,672,'02  ROTARY EXAMPLE',28,True,aqua);line(717)
t(95,734,'Remington R6 R6000',35,True)
t(95,785,'Rotary head; pivoting neck',29,color=light)
t(95,829,'Named stubble accessory',27,color=light,w=810)
card(904,264)
t(95,924,'03  MATCH THE REPLACEMENT PART',27,True,aqua);line(969)
t(95,986,'Braun 52-N1200s → 54B cassette',28,True,w=815)
t(95,1030,'Philips S1142/00 or S3144/00 → SH30/50',27,True,w=815)
t(95,1082,'Exact model code matters more than series name.',25,color=light,w=815)
t(95,1121,'Confirm manufacturer-listed compatibility.',24,color=light,w=815)
t(75,1212,'Neither type guarantees a closer shave.',31,True)
t(75,1263,'Check care, charging and exact box contents.',26,color=light)
t(75,1305,'No skin, comfort or measured performance claim.',25,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text='Foil or rotary electric shaver? Compare design, package and owner parts. Remington F6 F6000 foil model has two independent flexing foil elements and a pivoting head with a mechanical lock. Remington R6 R6000 rotary model lists a pivoting neck and a stubble accessory. Match manufacturer-listed exact parts, not merely series names: Braun 52-N1200s takes 54B cassette; Philips S1142/00 and S3144/00 are listed compatible with SH30/50. Check care, charging and exact box contents. No guarantee of closer shave, skin comfort or measured performance.'
sources=['https://uk.remington-europe.com/f6-style-series-aqua-foil-shaver-f6000-uk','https://uk.remington-europe.com/r6-style-series-aqua-rotary-shaver-r6000-uk','https://uk.braun.com/en-gb/service/products/parts/5762/20000362','https://www.philips.co.uk/c-p/SH30_50/shaver-series-3000-shaving-heads']
m={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'UK','file':name,'dimensions':[1000,1500],'title':'Foil or rotary electric shaver?','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'UK shaver decision map: Remington foil F6000 and rotary R6000 compare physical format, then exact Braun and Philips replacement part examples. Full equivalent HTML text in guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing UK guide and reviewed exact maker sources, 2027-01-02. GSC Dec1–Jan2 preliminary page17 impressions/0 avg8.7; actual query variants foil vs rotary; no ranking claim. No hands-on testing.','design':'Original text-based comparison diagram using established SmartPickHub checklist visual identity; no manufacturer photography.'}
(out/'shavers-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
(out/'shavers-text-equivalent.md').write_text('# '+m['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
