from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parent;slug='mechanical-keyboard-keycap-sets-us-uk';name=slug+'-checklist.png'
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
def cap(x,y,label=None):
 d.rounded_rectangle((x,y,x+70,y+70),radius=12,outline=aqua,width=3)
 d.rounded_rectangle((x+9,y+8,x+61,y+50),radius=7,outline=border,width=2)
 if label:t(x+19,y+17,label,22,True,aqua,35)
d.rectangle((70,65,930,72),fill=aqua)
t(75,91,'SMARTPICKHUB',32,True)
t(75,144,'US + UK • BUYER DECISION MAP',25,True,aqua)
t(75,184,'Choose a keycap set',52,True)
t(75,253,'Match layout, profile and package contents.',29,color=light)
card(313,270)
t(95,331,'01  DIFFERENT REGIONAL PACKAGES',26,True,aqua);line(372)
t(95,386,'Corsair PBT Double-Shot Pro',30,True,w=690)
t(95,429,'US: CH-9911020-NA • 104 caps',25,color=light,w=690)
t(95,465,'UK: CH-9911070-UK • 105 caps',25,color=light,w=690)
t(95,509,'Each lists 120 O-rings + puller.',25,color=light,w=690)
cap(818,420)
card(598,182)
t(95,617,'02  COUNTRY OF SALE ≠ LAYOUT',26,True,aqua);line(658)
t(95,672,'HyperX Pudding Keycaps 2',30,True,w=690)
t(95,716,'US layout on both US and UK offers',25,color=light,w=690)
cap(818,680,'U')
card(795,182)
t(95,814,'03  SPECIFIC UK ISO CHOICE',26,True,aqua);line(855)
t(95,869,'Keychron JM-31 Retro',30,True,w=690)
t(95,909,'UK ISO • OEM profile • dye-sub PBT',25,color=light,w=690)
t(95,940,'Q1 and K2 base ISO scope',23,color=light,w=690)
cap(818,875,'K')
card(992,208)
t(95,1010,'04  BLANK CAPS: CHECK PROFILE',26,True,aqua);line(1051)
t(95,1065,'Ducky 132-cap PBT sets • US',30,True,w=690)
t(95,1107,'DCA132-NNBLBCHPU1 • Cherry',24,color=light,w=690)
t(95,1140,'DCA132-NNBLWMDPU1 • MDA',24,color=light,w=690)
cap(818,1090)
t(75,1218,'Before you buy',31,True)
t(75,1258,'Check the board layout, stem and every key size.',25,color=light)
t(75,1296,'Confirm long-key and spacebar pieces separately.',25,color=light)
t(75,1334,'Maker labels only; no fit or typing result promised.',25,color=light)
t(75,1372,'Generic keycap symbols; no hands-on tests.',24,color=light)
t(75,1430,'smartpickhub.net  •  Research-led buying guides',22,color=light)
im.save(out/name,optimize=True)
text=('Choose a keycap set by matching layout, physical profile and package contents. First, Corsair PBT Double-Shot Pro CH-9911020-NA is the 104-cap US package; CH-9911070-UK is the 105-cap UK package. Each manufacturer listing names 120 O-rings and a puller. Second, HyperX Pudding Keycaps 2 has a US layout on both the US and UK offers. Third, Keychron JM-31 Retro has a UK ISO layout, OEM profile and dye-sublimated PBT. The guide retains only the base ISO Q1 and K2 scope from the overlapping documented lists. Fourth, Ducky has two US blank 132-cap PBT sets: DCA132-NNBLBCHPU1 Cherry profile and DCA132-NNBLWMDPU1 MDA profile. Check exact keyboard layout, stem and individual key sizes; confirm long keys and spacebar pieces separately. These are maker labels, not physical fit or typing outcome claims. Generic keycap symbols are illustrative, not measured profile drawings. No hands-on tests have been performed.')
sources=[
'https://www.corsair.com/us/en/p/gaming-gear-accessories/ch-9911020-na/pbt-double-shot-pro-keycap-mod-kit-aca-a-origin-red-na-ch-9911020-na',
'https://www.corsair.com/uk/en/p/gaming-gear-accessories/ch-9911070-uk/pbt-double-shot-pro-keycap-mod-kit-aca-a-rogue-pink-uk-ch-9911070-uk',
'https://hyperx.com/products/hyperx-pudding-keycaps-2-full-key-set?country=US&currency=USD&loc=US&variant=44417441988765',
'https://uk.hyperx.com/products/hyperx-pudding-keycaps-2-full-key-set',
'https://www.keychron.com/products/iso-dye-sub-oem-pbt-keycap-set',
'https://www.keyboardco.com/computer-accessories/keycaps/uk-keychron-q1-k2-oem-dye-sub-pbt-keycap-set-retro/',
'https://ducky.global/products/ducky-blank-black-132-key-cherry-profile-singleshot-pbt-keycap-set',
'https://ducky.global/products/ducky-blank-white-132-key-mda-profile-singleshot-pbt-keycap-set',
'https://mechanicalkeyboards.com/products/ducky-black-blank-132-key-cherry-profile-pbt-keycap-set',
'https://mechanicalkeyboards.com/products/ducky-132-blank-white-pbt-mda-profile-keycaps']
m={'slug':slug,'url':'https://smartpickhub.net/guides/'+slug+'/','market':'US + UK','file':name,'dimensions':[1000,1500],'title':'Choose a keycap set','sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'alt':'Keycap set decision map comparing regional Corsair packages, HyperX US layout listed in both countries, Keychron UK ISO, and Ducky blank Cherry and MDA profiles. Full equivalent text is on the guide.','textual_equivalent':text,'description':text,'sources':sources,'editorial_source':'Existing published guide at native b56f1e9; exact manufacturer labels and current regional seller evidence from accepted C375 records. All six referenced catalogue records confirmed. No fit, typing, sound, durability or hands-on claims.','design':'Original text-and-schematic artwork using established SmartPickHub colors/fonts. Generic geometric keycap symbols, not manufacturer photography or copied artwork.'}
(out/'keycaps-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
(out/'keycaps-text-equivalent.md').write_text('# '+m['title']+'\n\n'+text+'\n\nSources:\n'+''.join('- '+s+'\n' for s in sources))
print(m['sha256'])
