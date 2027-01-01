from PIL import Image, ImageDraw, ImageFont
import json, pathlib, textwrap
out=pathlib.Path(__file__).resolve().parent
navy='#101b35'; white='#f5f8ff'; light='#d2dfef'; aqua='#74d4ff'; border='#36536d'; panel='#18304c'
faces={'bold':'/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','regular':'/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'}
def f(size, bold=False): return ImageFont.truetype(faces['bold' if bold else 'regular'],size)
def lines(d,text,font,maxw):
    ans=[];line=''
    for word in text.split():
        s=f'{line} {word}'.strip()
        if d.textlength(s,font=font)>maxw and line: ans.append(line);line=word
        else: line=s
    if line:ans.append(line)
    return ans
cards=[
{'slug':'integrated-fridge-freezers-uk-buying-guide','market':'UK • KITCHEN BUYING CHECKLIST','title':'Will your new fridge-freezer fit?','subtitle':'Three checks before replacing an integrated appliance.','points':[('MEASURE THE NICHE','Clear height, width and depth; allow ventilation as the installation manual specifies.'),('MATCH THE DOOR','Check sliding vs flat/fixed hinges, door split and furniture-panel requirements.'),('COMPARE CAPACITY','Check actual fridge and freezer litres, not just the nominal 50/50 or 70/30 split.')],'icons':['measure','hinge','capacity'],'foot':'Match the exact model’s installation drawing.','sources':['https://media3.neff-international.com/Documents/specsheet/en-GB/KI7851FE0G.pdf','https://www.bosch-home.co.uk/en/product/cooling-and-freezing/fridge-freezers/built-in-fridge-freezers-freezer-at-bottom/KIN86NFE0G?country=GB','https://www.montpellier-appliances.com/product-details/montpellier-miff730ff-integrated-frost-free-fridge-freezer/']},
{'slug':'cabin-luggage-uk-airline-size-buying-guide','market':'UK • TRAVEL BUYING CHECKLIST','title':'Will your cabin bag fit?','subtitle':'Three checks before you buy or pack a cabin case.','points':[('CHECK YOUR BOOKING','Confirm the carrier, route, fare and allowed under-seat or overhead bag.'),('MEASURE THE WHOLE BAG','Include wheels and handles. Check all three exterior dimensions when packed.'),('CHECK WEIGHT & EXPANSION','Compare packed weight and expanded depth with your booked allowance.')],'icons':['ticket','bag','scale'],'foot':'Recheck the current airline rules before travel.','sources':['https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy','https://www.easyjet.com/en/help/baggage/cabin-bags','https://www.britishairways.com/content/en/information/baggage-essentials']},
{'slug':'colour-product-label-printers-us-uk','market':'US + UK • PRINTING CHECKLIST','title':'Choose the right label printer','subtitle':'Full-colour branding or monochrome shipping labels?','points':[('CHOOSE THE OUTPUT','Full-colour product artwork is different from ordinary monochrome shipping labels.'),('MEASURE PRINT WIDTH','Check printable width, not just media width. Match the label shape and stock.'),('MATCH THE WORKFLOW','Compare ink/media compatibility and cutter, peeler or separate rewind needs.')],'icons':['label','measure','roll'],'foot':'Check exact media and ink specifications.','sources':['https://www.zebra.com/us/en/resource-library/faq/difference-between-direct-thermal-and-thermal-transfer-printing.html','https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/cw-c4000e-series/p/35268','https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-c6000pe-%28mk%29/p/31299']}
]
def icon(d,name,x,y):
    # Original simple unscaled technical symbols; never a product photograph.
    c=aqua; w=7
    if name=='measure':
        d.rectangle((x+14,y+16,x+82,y+85),outline=c,width=w)
        d.line((x+4,y+5,x+92,y+5),fill=c,width=4)
        for a in [x+4,x+92]:d.line((a,y,a,y+13),fill=c,width=5)
        d.line((x+95,y+18,x+95,y+87),fill=c,width=4)
        for a in [y+18,y+87]:d.line((x+88,a,x+101,a),fill=c,width=4)
    elif name=='hinge':
        d.rectangle((x+10,y+12,x+43,y+89),outline=c,width=w);d.rectangle((x+57,y+12,x+90,y+89),outline=c,width=w)
        d.line((x+43,y+32,x+57,y+32),fill=c,width=w);d.line((x+43,y+68,x+57,y+68),fill=c,width=w)
    elif name=='capacity':
        d.rounded_rectangle((x+20,y+4,x+80,y+96),radius=7,outline=c,width=w)
        d.line((x+20,y+58,x+80,y+58),fill=c,width=w)
        d.line((x+31,y+27,x+31,y+46),fill=c,width=4);d.line((x+31,y+69,x+31,y+84),fill=c,width=4)
    elif name=='ticket':
        d.rounded_rectangle((x+5,y+24,x+96,y+78),radius=9,outline=c,width=w);d.line((x+69,y+28,x+69,y+74),fill=c,width=4)
        for i in range(3):d.line((x+16,y+39+i*12,x+52,y+39+i*12),fill=c,width=3)
    elif name=='bag':
        d.rounded_rectangle((x+20,y+20,x+82,y+85),radius=8,outline=c,width=w);d.line((x+43,y+20,x+43,y+6,x+60,y+6,x+60,y+20),fill=c,width=5)
        for a in [x+32,x+70]:d.ellipse((a-5,y+87,a+5,y+97),fill=c)
    elif name=='scale':
        d.rounded_rectangle((x+9,y+30,x+91,y+83),radius=11,outline=c,width=w);d.arc((x+30,y+40,x+70,y+76),180,360,fill=c,width=5);d.line((x+50,y+59,x+62,y+45),fill=c,width=4)
    elif name=='label':
        d.rounded_rectangle((x+5,y+15,x+95,y+86),radius=7,outline=c,width=w)
        for i,col in enumerate(['#74d4ff','#ffcf70','#d5a6ff']):d.rectangle((x+16+i*24,y+27,x+32+i*24,y+45),fill=col)
        for i in range(3):d.line((x+16,y+57+i*8,x+78,y+57+i*8),fill=c,width=3)
    elif name=='roll':
        d.ellipse((x+6,y+11,x+73,y+78),outline=c,width=w);d.ellipse((x+30,y+35,x+49,y+54),outline=c,width=4);d.line((x+73,y+46,x+94,y+46,x+94,y+91,x+23,y+91,x+23,y+78),fill=c,width=6)
for item in cards:
    im=Image.new('RGB',(1000,1500),navy);d=ImageDraw.Draw(im)
    d.rectangle((70,70,930,77),fill=aqua)
    d.text((75,103),'SMARTPICKHUB',font=f(33,True),fill=white)
    d.text((75,159),item['market'],font=f(24,True),fill=aqua)
    y=222
    for l in lines(d,item['title'],f(64,True),850):
        d.text((75,y),l,font=f(64,True),fill=white);y+=77
    y+=20
    for l in lines(d,item['subtitle'],f(32),850):
        d.text((75,y),l,font=f(32),fill=light);y+=42
    y=max(y+42,475)
    for i,((head,body),symbol) in enumerate(zip(item['points'],item['icons']),1):
        d.rounded_rectangle((70,y,930,y+230),radius=26,fill=panel,outline=border,width=2)
        icon(d,symbol,100,y+65)
        d.text((245,y+24),f'{i:02}  {head}',font=f(30,True),fill=aqua)
        bodylines=lines(d,body,f(31),645)
        assert len(bodylines)<=4, (item['slug'],head,bodylines)
        for j,l in enumerate(bodylines):d.text((245,y+80+j*40),l,font=f(31),fill=white)
        y+=250
    assert y<1280,(item['slug'],y)
    d.line((75,1260,925,1260),fill=border,width=3)
    for j,l in enumerate(lines(d,item['foot'],f(29,True),850)):d.text((75,1290+j*39),l,font=f(29,True),fill=white)
    d.text((75,1390),'smartpickhub.net  •  Research-led buying guides',font=f(23),fill=light)
    im.save(out/(item['slug']+'-checklist.png'),optimize=True)
    item['url']='https://smartpickhub.net/guides/'+item['slug']+'/'
    item['description']=item['subtitle']+' '+' '.join(a+': '+b for a,b in item['points'])+' '+item['foot']
(out/'manifest.json').write_text(json.dumps(cards,indent=2)+'\n')
