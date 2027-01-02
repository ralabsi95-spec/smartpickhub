from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='tablets-for-work-study-us-uk';name=slug+'-checklist.png'
navy='#101b35';white='#f5f8ff';light='#d2dfef';aqua='#74d4ff';border='#36536d';panel='#18304c'
def f(size,bold=False):return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if bold else '')+'.ttf',size)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
def t(x,y,s,size=30,bold=False,color=white,w=850):
 face=f(size,bold);assert d.textlength(s,font=face)<=w,(s,d.textlength(s,font=face),w);d.text((x,y),s,font=face,fill=color)
def card(y,h):d.rounded_rectangle((70,y,930,y+h),radius=22,fill=panel,outline=border,width=2)
def line(y):d.line((94,y,906,y),fill=border,width=2)
d.rectangle((70,65,930,72),fill=aqua)
t(75,94,'SMARTPICKHUB',32,True);t(75,145,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,187,'Match your tablet',57,True);t(75,250,'to the work setup',57,True)
t(75,332,'Apps first. Then match the exact accessories.',28,color=light)
card(400,224);t(95,420,'01  iPAD (A16)',28,True,aqua);line(465)
t(95,483,'Keyboard: Magic Keyboard Folio',31,True)
t(95,532,'Pen: Apple Pencil (USB-C) is listed',29,color=light)
t(95,575,'Not compatible with Apple Pencil Pro.',28,color=light)
card(644,244);t(95,664,'02  iPAD AIR 11-INCH (M4)',28,True,aqua);line(709)
t(95,727,'Keyboard: Magic Keyboard for Air 11-inch',28,True,w=815)
t(95,777,'Pen: Apple Pencil Pro or Pencil (USB-C)',28,color=light,w=815)
t(95,822,'Not the A16 Folio or a 13-inch keyboard.',28,color=light,w=815)
card(908,239);t(95,928,'03  GALAXY TAB S11 11-INCH',28,True,aqua);line(973)
t(95,992,'Keyboard: Book Cover Keyboard Slim',30,True,w=815)
t(95,1038,'EF-DX730 family; S Pen listed in box',28,color=light,w=815)
t(95,1083,'Check local keyboard layout and package.',28,color=light,w=815)
t(75,1189,'Check actual apps, files and OS first.',32,True)
t(75,1240,'Verify exact tablet, layout, region and version.',25,color=light)
t(75,1280,'Accessories can be separate purchases.',25,color=light)
t(75,1320,'No software, fit or productivity guarantee.',25,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text='Match your tablet to the work setup. Check actual apps, files and OS first. iPad A16: Apple Magic Keyboard Folio, Apple Pencil USB-C listed compatible, not Pencil Pro. iPad Air 11-inch M4: exact Magic Keyboard for Air 11-inch and Apple Pencil Pro or USB-C listed compatible, not A16 Folio or 13-inch keyboard. Galaxy Tab S11 11-inch: Book Cover Keyboard Slim EF-DX730 family, S Pen listed in the tablet box subject to actual regional package. Verify exact tablet, language layout, region and software version; accessories may be separate purchases. No software, fit or productivity guarantee.'
sources=['https://support.apple.com/en-us/108937','https://www.apple.com/us/shop/product/mqdp3ll/a/magic-keyboard-folio-for-ipad-a16-us-english','https://www.apple.com/uk/shop/product/mqdp3b/a/magic-keyboard-folio-for-ipad-a16-british-english','https://www.apple.com/us/shop/product/mgyx4ll/a/magic-keyboard-for-ipad-air-11-inch-m4-us-english-black','https://www.apple.com/uk/shop/product/mgyx4b/a/magic-keyboard-for-ipad-air-11%E2%80%91inch-m4-british-english-black','https://www.samsung.com/us/tablets/galaxy-tab-s/galaxy-tab-s11-gray-128gb-sm-x730nzaaxar/','https://www.samsung.com/us/mobile-accessories/book-cover-keyboard-slim-galaxy-tab-s11-sku-ef-dx730ubeguj/','https://www.samsung.com/uk/support/model/EF-DX730BBEGGB/']
m={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'Match your tablet to the work setup','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Three exact tablet families and compatible keyboard and pen choices: iPad A16, 11-inch M4 Air and 11-inch Galaxy Tab S11. Detailed equivalent HTML in guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing guide and exact Apple/Samsung vendor support reviewed 2027-01-02. GSC Dec1–Jan2 29 impressions/0 avg13.9; preliminary not rank/CTR guarantee. No hands-on evaluation or stock claim; Samsung US exact keyboard page says delivery unavailable, serves compatibility documentation only.','design':'Original text-based decision map in SmartPickHub style, no copied photographs.'}
(out/'tablet-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
(out/'tablet-text-equivalent.md').write_text('# '+m['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
