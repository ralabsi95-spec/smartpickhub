from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='espresso-coffee-machines-us-uk';name=slug+'-checklist.png'
navy='#101b35';white='#f5f8ff';light='#d2dfef';aqua='#74d4ff';border='#36536d';panel='#18304c'
def f(size,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold);assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w);d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,94,'SMARTPICKHUB',32,True)
t(75,145,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,187,'Choose your',58,True)
t(75,250,'espresso workflow',56,True)
t(75,332,'Compare the preparation steps, not just the price.',28,color=light)
card(400,222)
t(95,420,'01  NO BUILT-IN GRINDER',28,True,aqua);line(465)
t(95,482,'Bambino Plus',35,True)
t(95,530,'US BES500  •  UK SES500',29,color=light)
t(95,572,'Ground coffee; manual tamp; auto milk option.',27,color=light,w=810)
card(642,222)
t(95,662,'02  BUILT-IN GRINDER',28,True,aqua);line(707)
t(95,724,'Barista Express',35,True)
t(95,772,'US BES870  •  UK SES870',29,color=light)
t(95,814,'Integrated grinder; manual tamp and milk.',27,color=light,w=810)
card(884,222)
t(95,904,'03  ASSISTED TAMP',28,True,aqua);line(949)
t(95,966,'Barista Express Impress',35,True)
t(95,1014,'US BES876  •  UK SES876',29,color=light)
t(95,1056,'Integrated grinder; tamp lever; manual milk.',27,color=light,w=810)
t(75,1143,'All three still use a portafilter.',30,True)
t(75,1190,'For a different workflow, compare bean-to-cup.',26,color=light)
t(75,1240,'Check counter space, included parts and local model.',25,color=light)
t(75,1295,'No taste, speed, value or hands-on test claim.',25,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text='Choose your espresso workflow: compare preparation steps, not just price. No built-in grinder: Bambino Plus US BES500 / UK SES500, use ground coffee (separate grinder optional), manual tamp, an automatic milk texture option. Built-in grinder: Barista Express US BES870 / UK SES870, integrated grinder, manual tamp and manual milk texturing. Assisted tamp: Barista Express Impress US BES876 / UK SES876, integrated grinder, tamp-assist lever, manual milk texturing. All three examples still use a portafilter; compare bean-to-cup if that is a different desired workflow. Check counter space, included accessories, the local model and package. No taste, speed, value or hands-on test claim.'
sources=['https://www.breville.com/en-us/product/bes500','https://www.sageappliances.com/en-gb/product/bes500','https://www.breville.com/en-us/product/bes870','https://www.sageappliances.com/en-gb/product/bes870','https://www.breville.com/en-us/product/bes876','https://www.sageappliances.com/en-gb/product/bes876','https://www.johnlewis.com/sage-bambino-plus-coffee-machine-brushed-stainless-steel/p3779133?searchTerm=sage+bambino']
m={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'Choose your espresso workflow','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Three espresso preparation approaches with exact regional model families: no built-in grinder Bambino Plus, integrated grinder Barista Express, assisted tamp Barista Express Impress. Full HTML equivalent in guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing guide and exact regional manufacturer pages, reviewed 2027-01-02. Sage Bambino Plus direct UK default finish currently out of stock; separate exact UK retailer order observed, no current stock claim. GSC Dec1–Jan2 page 33 impressions/0 clicks average9.7 (preliminary, not ranking evidence).','design':'Original text-based decision map in SmartPickHub checklist visual system; not a product photo, no third-party artwork.'}
(out/'espresso-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
(out/'espresso-text-equivalent.md').write_text('# '+m['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
