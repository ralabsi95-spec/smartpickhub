from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent
slug='thunderbolt-usb-c-docking-stations-us-uk'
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
def ports(x,y,n):
 for i in range(n):d.rounded_rectangle((x+i*42,y,x+28+i*42,y+15),radius=7,outline=aqua,width=3)
d.rectangle((70,65,930,72),fill=aqua)
t(75,94,'SMARTPICKHUB',32,True)
t(75,145,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,187,'Choose a Thunderbolt',54,True)
t(75,250,'hub or dock',58,True)
t(75,332,'Three checks before you shop.',31,color=light)
card(400,168)
t(95,420,'01  YOUR LAPTOP',28,True,aqua);line(465)
t(95,483,'Check its exact port standard.',31,True)
t(95,529,'USB-C shape ≠ Thunderbolt capability.',28,color=light)
card(589,355)
t(95,610,'02  YOUR PERIPHERALS',28,True,aqua);line(655)
t(95,673,'CalDigit Element Hub',29,True,w=380)
t(529,673,'CalDigit TS4',29,True,w=374)
t(95,719,'3 downstream TB4',28,color=light,w=380)
t(529,719,'2 downstream TB4',28,color=light,w=374)
ports(95,763,3);ports(529,763,2)
t(95,800,'4 USB-A ports',25,color=light,w=380)
t(529,800,'5 USB-A + DisplayPort',25,color=light,w=374)
t(95,840,'Up to 60W to laptop',25,True,w=380)
t(529,840,'Up to 98W to laptop',25,True,w=374)
d.line((500,674,500,880),fill=border,width=2)
t(95,894,'Count usable ports, not the host connection.',25,color=light,w=815)
card(965,236)
t(95,985,'03  YOUR DISPLAYS + POWER',28,True,aqua);line(1030)
t(95,1048,'Check exact laptop and dock display limits.',27,True,w=815)
t(95,1089,'List each screen’s resolution and refresh rate.',26,color=light,w=815)
t(95,1130,'Compare host charging watts, not the brick size.',25,color=light,w=815)
t(95,1165,'Confirm the regional power supply.',25,color=light,w=815)
t(75,1235,'No universal display or charging guarantee.',30,True)
t(75,1291,'Maker-listed examples, not hands-on measurements.',24,color=light)
t(75,1331,'Check exact laptop, cable, display and local SKU.',24,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text='Choose a Thunderbolt hub or dock with three checks. First check the exact laptop port standard: a USB-C connector shape does not establish Thunderbolt capability. Second list the peripherals after reserving the host connection: the CalDigit Element Hub has three downstream Thunderbolt 4 ports and four USB-A ports with up to 60W host charging; CalDigit TS4 has two downstream Thunderbolt 4 ports, five USB-A ports and DisplayPort, with up to 98W host charging. Third verify the exact laptop and dock display limits, each screen resolution and refresh rate, host charging watts (not the external supply rating), and the regional power supply. Check the exact laptop, cable, display and local SKU. Manufacturer-listed examples, not hands-on measurements; no universal display or charging guarantee.'
sources=['https://www.caldigit.com/thunderbolt-4-element-hub/','https://www.caldigit.com/thunderbolt-station-4/','https://kb.plugable.com/en_US/docking-stations/what-are-the-display-output-capabilities-for-the-tbt4-udz','https://support.apple.com/en-us/122212']
manifest={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'Choose a Thunderbolt hub or dock','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Three-step Thunderbolt hub or dock decision map: exact laptop port, documented Element Hub versus TS4 ports and host power, screen and charging compatibility. Full equivalent text is on the guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing guide, source-backed manufacturer specifications and display support, rechecked 2027-01-02. No tests performed. GSC January 1–2 had 52 impressions for how to choose a thunderbolt hub, 0 clicks and preliminary average position 6.4, not a ranking or CTR promise.','design':'Original text-and-diagram artwork using the established SmartPickHub visual system, not copied brand art or a product photo.'}
(out/'thunderbolt-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(out/'thunderbolt-text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
