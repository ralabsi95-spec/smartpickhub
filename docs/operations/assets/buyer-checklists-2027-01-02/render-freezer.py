from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import json, hashlib
out=Path(__file__).resolve().parent
navy='#101b35'; white='#f5f8ff'; light='#d2dfef'; aqua='#74d4ff'; border='#36536d'; panel='#18304c'
faces={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size,bold=False):return ImageFont.truetype(faces['bold' if bold else 'regular'],size)
def wrap(draw,txt,font,w):
    rows=[];line=''
    for word in txt.split():
        trial=(line+' '+word).strip()
        if line and draw.textlength(trial,font=font)>w:rows.append(line);line=word
        else:line=trial
    if line:rows.append(line)
    return rows
cards=[
 {'heading':'01  CHEST OR TALL UPRIGHT?', 'items':[
  {'format':'Freestanding chest','model':'Beko CF4098W','body':'850 × 545 × 545','icon':'chest','source':'https://www.beko.co.uk/appliances/refrigerators/freezers/product/freestanding-small-chest-freezer-cf4098-white'},
  {'format':'Tall freestanding','model':'Beko FFP4671W','body':'1714 × 595 × 700','icon':'upright','source':'https://www.beko.co.uk/appliances/refrigerators/freezers/product/tall-frost-free-freezer-ffp4671-stainless-steel-effect-white'}],
  'check':'Compare floor space, lid lift and front-door travel.'},
 {'heading':'02  UNDER-COUNTER OPTIONS', 'items':[
  {'format':'Freestanding','model':'Beko UFF4584W','body':'840 × 540 × 590','icon':'counter','source':'https://www.beko.co.uk/appliances/refrigerators/freezers/product/frost-free-freezer-uff4584-silver-white'},
  {'format':'Integrated','model':'Bosch GUN21VFE0G','body':'820 × 598 × 548','icon':'built-under','source':'https://www.bosch-home.co.uk/en/product/cooling-and-freezing/freezers/built-in-upright-freezers/GUN21VFE0G'}],
  'check':'Check the specified niche, ventilation and door panel.'},
 {'heading':'03  INTEGRATED COLUMN HEIGHT', 'items':[
  {'format':'Mid-height in-column','model':'Liebherr IFNd 3924','body':'872 × 559 × 546','icon':'column','source':'https://www.liebherr.com/en-gb/p/ifnd-3924-3011735','hinge':'Fixed / door-on-door'},
  {'format':'Tall cabinet','model':'Beko BFFD4577','body':'1775 × 540 × 545','icon':'tall','source':'https://www.beko.co.uk/appliances/refrigerators/product/integrated-tall-frost-free-freezer-bffd4577','hinge':'Sliding furniture hinge'}],
  'check':'Match the furniture hinge: fixed/flat or sliding.'}
]
def icon(draw,kind,x,y):
    # Unscaled original schematic: no model photography, instructions or fit diagram.
    c=aqua; b=light; W=5
    def rect(box,color=c):draw.rounded_rectangle(tuple(v+(x if i%2==0 else y) for i,v in enumerate(box)),radius=5,outline=color,width=W)
    def line(points,color=c,w=4):draw.line([(x+a,y+b_) for a,b_ in points],fill=color,width=w)
    if kind=='chest':
        rect((6,35,96,99));line([(6,35),(13,16),(89,16),(96,35)]);line([(13,35),(89,35)]);line([(43,44),(61,44)],w=4)
    elif kind=='upright':
        rect((25,3,77,105));line([(35,19),(35,35)])
        line([(30,51),(72,51)],color=b,w=2);line([(30,76),(72,76)],color=b,w=2)
    elif kind in ['counter','built-under']:
        line([(5,12),(99,12)],color=b,w=5)
        rect((23,20,79,105))
        line([(34,27),(34,41)])
        if kind=='built-under':
            line([(7,20),(7,105)],color=b,w=3);line([(95,20),(95,105)],color=b,w=3)
            line([(13,105),(90,105)],color=b,w=3)
        else:line([(29,110),(44,110)],w=3);line([(60,110),(75,110)],w=3)
    else:
        rect((20,4,84,111),b)
        if kind=='column':
            line([(22,26),(82,26)],color=b,w=3);line([(22,91),(82,91)],color=b,w=3)
            rect((28,32,76,85));line([(36,43),(36,58)],w=3)
        else:
            rect((28,12,76,103));line([(36,22),(36,42)],w=3)
im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
d.rectangle((70,70,930,77),fill=aqua)
d.text((75,102),'SMARTPICKHUB',font=f(33,True),fill=white)
d.text((75,153),'UK • FREEZER BUYING CHECKLIST',font=f(25,True),fill=aqua)
d.text((75,204),'Choose the right',font=f(62,True),fill=white)
d.text((75,277),'freezer format',font=f(62,True),fill=white)
d.text((75,354),'Six formats. Three practical checks.',font=f(30),fill=light)
y=418
for i,card in enumerate(cards):
    bottom=y+260
    d.rounded_rectangle((70,y,930,bottom),radius=24,fill=panel,outline=border,width=2)
    d.text((95,y+20),card['heading'],font=f(30,True),fill=aqua)
    d.line((500,y+72,500,y+191),fill=border,width=2)
    for j,p in enumerate(card['items']):
        x=92+j*420; icon(d,p['icon'],x,y+79)
        tx=x+110; label=p['format']; font=f(23,True)
        assert d.textlength(label,font=font)<=292,(label,d.textlength(label,font=font))
        d.text((tx,y+78),label,font=font,fill=white)
        d.text((tx,y+112),p['model'],font=f(22),fill=light)
        d.text((tx,y+143),p['body'],font=f(25,True),fill=white)
        if p.get('hinge'):
            assert d.textlength(p['hinge'],font=f(19))<=292
            d.text((tx,y+177),p['hinge'],font=f(19),fill=aqua)
    d.line((95,y+207,905,y+207),fill=border,width=2)
    assert d.textlength(card['check'],font=f(25,True))<=810
    d.text((95,y+220),card['check'],font=f(25,True),fill=white)
    y+=277
assert y<=1250
d.line((75,1260,925,1260),fill=border,width=3)
d.text((75,1282),'Body H × W × D in mm only — not niche sizes.',font=f(27,True),fill=white)
d.text((75,1324),'Confirm the exact installation drawing; no fit guarantee.',font=f(25),fill=light)
d.text((75,1366),'Original schematics • Not to scale',font=f(22),fill=light)
d.text((75,1405),'smartpickhub.net  •  Research-led buying guides',font=f(23),fill=light)
filename='standalone-freezers-uk-buying-guide-checklist.png'
im.save(out/filename,optimize=True)
alt='UK freezer buying checklist: compare six appliance formats and confirm the exact installation drawing, ventilation, door or lid travel and furniture hinge. Listed model dimensions are appliance body dimensions only, not installation niches.'
text='Choose the right freezer format. Six formats, three practical checks. All dimensions below are appliance body height × width × depth in millimetres, not installation niche sizes. '
for card in cards:
    text+=card['heading'][4:].capitalize().rstrip('?')+'. '
    for p in card['items']:
        text+=p['format']+', '+p['model']+', '+p['body']+' mm'+((', '+p['hinge']) if p.get('hinge') else '')+'. '
    text+=card['check']+' '
text+='Confirm the exact manufacturer installation drawing, including ventilation and lid/door clearances. These examples do not guarantee fit. Schematic shapes are not to scale.'
manifest={'slug':'standalone-freezers-uk-buying-guide','url':'https://smartpickhub.net/guides/standalone-freezers-uk-buying-guide/','market':'UK','title':'Choose the right freezer format','file':filename,'dimensions':[1000,1500],'sha256':hashlib.sha256((out/filename).read_bytes()).hexdigest(),'alt':alt,'textual_equivalent':text,'description':text,'cards':cards,'sources':[p['source'] for card in cards for p in card['items']]+['https://bekoplc.blob.core.windows.net/assets/installationdiagrams/BFFD4577.pdf','https://assets-cdn.liebherr.com/versions/27ade936-1a2d-478d-a867-aff5c4382157/original/'],'editorial_source':'docs/operations/freezer-format-cohort316.md and exact manufacturer URLs in catalogue','design':'Original unscaled procedural vector-style shapes rasterized into PNG; no third-party photographs or product marks. Palette, typography and 3-card layout follow existing SmartPickHub visual identity.'}
(out/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n')
(out/'text-equivalent.md').write_text('# '+manifest['title']+'\n\n'+text+'\n\nSources: \n'+''.join('- '+s+'\n' for s in manifest['sources']))
print(filename, im.size,manifest['sha256'])
