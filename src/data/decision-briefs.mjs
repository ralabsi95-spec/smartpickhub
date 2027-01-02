// Pilot on guides with disclosed web / generative-AI impressions.
// Each choice is a distinct buyer decision with exact catalogue model and primary source.
const brief = {
  "artist-watercolour-brush-sets-us-uk": [
    {"model": "Princeton Aqua Elite 4850SET400 Professional four-brush set", "decision": "US & UK — Two round sizes alongside angle shader and wash brush", "detail": "Maker specifies Round 2, Round 8, Angle Shader 1/2 in, and Wash 3/4 in. No liner, mottler or travel case listed for this set."},
    {"model": "Royal Talens Van Gogh Series 191 round brush set 000/0/2", "decision": "UK — Three small numbered rounds from the same synthetic line", "detail": "Exact maker set title sizes 000, 0 and 2. No broad-size round or non-round shape included."},
    {"model": "da Vinci CASANEO 5382-1593 three-brush travel set", "decision": "US & UK — Three travel rounds with two-part handles and supplied faux-leather case", "detail": "Maker identifies two-part handles, synthetic fibres and supplied faux-leather case. Does not include size 8 or a non-round brush."},
  ],
  "camera-carry-straps-us-uk": [
    {"model": "Peak Design Slide SL-BK-3 adjustable camera strap", "decision": "US & UK — Wider adjustable neck, shoulder or crossbody strap with maker Anchor Link system", "detail": "Nominal 45 mm webbing width; approximately 99–145 cm length. Not a wrist or hand-grip strap."},
    {"model": "Peak Design Cuff CF-BL-3 camera wrist strap", "decision": "US & UK — Separate adjustable wrist loop rather than a full-length strap", "detail": "Camera wrist strap with Anchor Link connection. Not a neck or crossbody strap."},
    {"model": "Canon ER-L1 EOS R3 wide strap 4898C001", "decision": "US & UK — Original wide strap supplied with the Canon EOS R3", "detail": "Canon EOS R3 accessory list names ER-L1. Not the ER-100B original EOS R neck strap."},
  ],
  "manual-garden-bulb-planters-us-uk": [
    {"model": "Corona CT 4080 wooden handle bulb planter", "decision": "US — Compact carbon-steel core planter with wood handle and depth marker", "detail": "Carbon steel head. No exact core diameter verified."},
    {"model": "ProPlugger P246XL bulb planter with depth rings", "decision": "US — Narrow nominal 2⅛-inch diameter with three selectable depth rings", "detail": "Nominal 2-1/8 inch diameter. Not a three-inch opening."},
    {"model": "Kent & Stowe 70100145 long handled bulb planter 6 cm", "decision": "UK — 101 cm ash-handled tool with 6 cm nominal core", "detail": "6 cm nominal core diameter. Scale marking is not a recommended plant depth."},
  ],
  "manual-rolling-pins-us-uk": [
    {"model": "JK Adams FRP-1 French tapered 20.5-inch hardwood rolling pin", "decision": "US — One-piece tapered hardwood form without separate handles", "detail": "Exact maker J-FRP-1/C variant with two nominal family diameters; local FRP-1 is 20.5 × 1.75 in. Not a straight full-width dowel; maximum diameter is not constant along length."},
    {"model": "JK Adams PAT-1 Patisserie 15-inch barrel handled rolling pin", "decision": "US — Long hardwood barrel on a steel ball-bearing handle arrangement", "detail": "Maker lists J-PAT-1/C, 15-inch barrel, 24.5-inch overall length. Overall length includes handles, not all working width."},
    {"model": "Joseph Joseph PrecisionPin 40113 multicolour adjustable rolling pin", "decision": "UK — Beech pin with five removable ring pairs for nominal spacing settings", "detail": "Maker lists five approximate settings: 2, 4, 6, 8 and 10 mm. Settings are approximate, not calibrated or guaranteed finished dough thickness."},
  ],
  "manual-paper-scoring-boards-us-uk": [
    {"model": "Scor-Pal SP108 Eighths 12 × 12 in scoring board", "decision": "US — Full-size imperial paper scoring area with three raised borders", "detail": "Maker states 12 × 12 in scoring area, 1/8 in grooves and three raised borders. Working area is not the outside board dimensions."},
    {"model": "EK Tools 54-00102 standard scoring board", "decision": "US & UK — Larger rectangular board with alignment triangle and folding tool", "detail": "Maker 13 × 14.25 in board and supplied alignment triangle and bone folder. Do not treat overall board size as measured scoring area."},
    {"model": "We R Makers 71339 Score & Fold Tool 5.75 in", "decision": "US — Separate paper-folding hand tool identified by maker for Envelope Punch Board use as well as standalone bone-folder format", "detail": "Maker names 5.75 in Score & Fold Tool. No universal board or punch compatibility established."},
  ],
  "manual-kitchen-whisks-beaters-us-uk": [
    {"model": "OXO Good Grips 74391 stainless steel flat whisk", "decision": "US — Flat wire pattern for ordinary mixing in shallow receptacles", "detail": "Maker specifies flat stainless steel wires and teardrop-shaped handle. Open flat pattern differs from deeper balloon loops."},
    {"model": "Brød & Taylor HK-100 13.5-inch dough whisk", "decision": "US — Open-loop dough mixing whisk with molded silicone handle", "detail": "Maker specifies 13.5 in total length, stainless steel wire running through the handle. Not a powered mixer, kneading attachment or balloon whisk."},
    {"model": "Joseph Joseph Twist 10539 green convertible whisk", "decision": "UK — One manually convertible whisk with fold-flat storage", "detail": "Manufacturer lists silicone-coated steel wires, flat and balloon configurations. A single convertible utensil, not two separate whisks."},
  ],
  "garden-plant-support-ties-clips-us-uk": [
    {"model": "Luster Leaf Rapiclip 808 hinged plant support clips 15 pack", "decision": "US — Hinged plastic clip format instead of individual twist ties", "detail": "15 clips per retail pack. Not a universal stem or stake diameter."},
    {"model": "Luster Leaf Rapiclip 841 garden plant twist tie 100 foot dispenser", "decision": "US — Continuous plastic-coated wire dispenser for different chosen lengths", "detail": "100 ft roll. Different from the 848 fixed eight-inch ties."},
    {"model": "VELCRO Brand ONE-WRAP VEL-EC60202 plant ties 12 mm x 5 m", "decision": "UK — UK retail roll of adjustable self-gripping tape", "detail": "12 mm × 5 m roll. Check exact pack code and length, not American lengths."},
  ],
  "manual-dough-bench-bowl-scrapers-us-uk": [
    {"model": "OXO Good Grips 73281 marked stainless steel bench scraper", "decision": "US — Stainless rectangular metal bench scraper with reference markings", "detail": "Maker specifies stainless steel and large soft handle; inch markings shown. Reference markings are not calibrated instruments or portion-weight measures."},
    {"model": "Ateco 1303 compact flexible bowl scraper", "decision": "US — Small flexible plastic tool for curved mixing bowls and flat edges", "detail": "Maker identifies 5.25 × 3.5 inch scraper for bowl contents and flat surfaces. No handled steel blade or ruler markings."},
    {"model": "Matfer Bourgeat Exoglass 112825 rigid straight dough scraper", "decision": "UK — Rigid non-metal composite straight-edge dough scraper with integrated grip", "detail": "Maker identifies straight rigid Exoglass 112825 with 11.5 × 8 cm nominal dimensions. Not a flexible bowl scraper; choose on intended curve or flat surface."},
  ],
  "manual-garden-soil-sieves-us-uk": [
    {"model": "Garland G104 2 in 1 soil sieve 6 mm and 12 mm screens", "decision": "US & UK — Deep frame with two included interchangeable mesh panels", "detail": "6 and 12 mm nominal openings. One screen installed at a time; check included panels."},
    {"model": "Draper 24626 adjustable garden soil sieve", "decision": "UK — Sliding upper mesh instead of separate removable panels", "detail": "Adjustable 3.7–10 mm stated mesh range. Check clearance for wide, shallow body."},
    {"model": "Achla Designs CS-03 compost soil sifter 3/8 inch mesh", "decision": "US — Round galvanized steel mesh basket with handles", "detail": "3/8 inch square mesh. Fixed mesh; no second opening supplied."},
  ],
  "camera-viewfinder-eyecups-us-uk": [
    {"model": "Canon ER-h eyecup 4896C001", "decision": "US & UK — Original replacement for the EOS R3 supplied eyecup", "detail": "Canon EOS R3 accessory list names ER-h. Not a replacement for every EOS R body."},
    {"model": "Nikon DK-33 rubber eyecup", "decision": "US & UK — Original viewfinder eyecup for Nikon Z8/Z9", "detail": "US manufacturer part 27224; UK VOW00501. Not another name for DK-29."},
    {"model": "Sony FDA-EP19 eyepiece cup", "decision": "US & UK — Original eyepiece cup for maker-listed Sony a7 IV and a7S III", "detail": "Sony compatibility table names ILCE-7M4 and ILCE-7SM3. Not FDA-EP18 for a7 III."},
  ],
  "manual-clipboards-writing-boards-us-uk": [
    {"model": "Saunders Cruiser-Mate 21017 letter storage clipboard", "decision": "US — A top-opening letter writing board with separate internal storage compartments", "detail": "Manufacturer lists two storage compartments with a divider. More depth than a plain board; check carrying space."},
    {"model": "Officemate 83099 23 × 26 in artist sketch board", "decision": "US — Larger flat artwork support with two clips, elastic band and carrying opening", "detail": "Maker specifies overall 23 × 26 in, dual latch clips and included band. Large footprint; exact paper support size depends on layout and is not inferred from board size."},
    {"model": "Rapesco RMCA3001 landscape A3 hardboard clipboard", "decision": "UK — Open landscape board for larger A3 paper", "detail": "Manufacturer identifies A3 landscape hardboard format with glazed face. No foldover flap, attached stationery compartments or easel."},
  ],
  "artist-paint-mixing-palettes-us-uk": [
    {"model": "Masterson Sta-Wet Handy Palette #857", "decision": "US — Compact lidded palette with included sponge and sheets for acrylic painting", "detail": "Maker lists overall 7 × 8.5 × 1 in. Specific compatible sheets and sponge are separate future purchases."},
    {"model": "New Wave Easy View grey acrylic handheld 11 × 16 in palette", "decision": "US — Solid grey handheld mixing surface with switchable thumb-hole gasket", "detail": "Maker specifies 11 × 16 × 0.13 in acrylic surface. Separate storage container is not included."},
    {"model": "Mijello Fusion 18 MWP-3018 blue folding palette", "decision": "UK — Folding 18-well plastic model with a removable mixing tray", "detail": "Maker lists MWP-3018 and 270 × 130 × 23 mm format. No leakproof or paint-life promise."},
  ],
  "manual-garden-plant-labels-us-uk": [
    {"model": "Luster Leaf Rapiclip 820 six inch plastic T plant labels 10 pack", "decision": "US — Blank T-shaped plastic label rather than a straight narrow strip", "detail": "T-shaped writing face. Some listings show conflicting quantities; verify retail package has 10 labels."},
    {"model": "Burgon & Ball GES/PLABELS mixed size beech plant labels 6 pack", "decision": "UK — Three lengths supplied together for different pots and notes", "detail": "Two each of 10 cm, 15 cm and 20 cm lengths. Check writing area rather than total label length."},
    {"model": "Burgon & Ball Sophie Conran GSC/HERBLAB galvanized herb labels 6 pack", "decision": "UK — Fixed pre-embossed herb names rather than blank writing tags", "detail": "Galvanized steel with embossed names. Fixed names do not cover other herbs or varieties."},
  ],
  "paper-drawing-templates-us-uk": [
    {"model": "Westcott FC-8 eight-piece French curve drawing template set", "decision": "US — Multiple fixed irregular curve shapes for ordinary decorative illustration", "detail": "Maker lists eight French curve pieces in the full-size set. Eight separate pieces need storage; size is not a calibrated curve radius."},
    {"model": "Westcott T-831 45-circle drawing template", "decision": "US — Dedicated circular openings with fractional and decimal markings for repeated round motifs", "detail": "Maker lists 45 nominal circle diameters from 1/16 inch to 2-1/4 inches. Limited to supplied openings; not an adjustable circle tool."},
    {"model": "Jakar 4676 Isometric Ellipse Master drawing template", "decision": "UK — Metric ellipse openings for decorative artwork that needs oval shapes", "detail": "Manufacturer catalogue states 2–35mm nominal ellipses. Not the Jakar 4677 Even Ellipse template; do not assume equivalent shapes or size increments."},
  ],
  "manual-garden-potting-scoops-us-uk": [
    {"model": "Fiskars FiberComp 370680 70686935J soil scoop", "decision": "US — One-piece composite scoop for transferring loose growing medium", "detail": "Single-piece FiberComp construction. No calibrated volume documented."},
    {"model": "Garden Weasel 91362 oversized potting scoop", "decision": "US — Alloy scoop with manufacturer-listed 1.25-inch dish depth", "detail": "1.25-inch scoop depth listed by maker. Tip is serrated; store securely and keep away from children."},
    {"model": "Garland G61GR garden flat base scoop green", "decision": "UK — Flat-base plastic scoop with a short integrated handle", "detail": "Flat base and raised sides. Dimensions are outside size, not internal volume."},
  ],
  "camera-body-caps-us-uk": [
    {"model": "Canon R-F-3 camera body cap 2428A001", "decision": "US & UK — Original body cap for compatible Canon EOS DSLRs such as EOS 90D", "detail": "Canon UK names EOS 90D and EOS 5D Mark IV in compatibility list. Not R-F-5 for EOS R bodies despite similar codes."},
    {"model": "Nikon BF-N1 Z-mount camera body cap", "decision": "US & UK — Original body cap for selected Nikon Z cameras including Z6 II", "detail": "Nikon UK names Z6 II among compatible products. Not BF-1B for F-mount DSLRs."},
    {"model": "Fujifilm BCP-001 X-mount camera body cap", "decision": "US & UK — Original body cap for Fujifilm X-mount interchangeable-lens camera such as X-T5", "detail": "Exact model BCP-001; US 16389795. Not BCP-002 for G-mount bodies."},
  ],
  "portable-garden-tool-carriers-us-uk": [
    {"model": "Bucket Boss Garden Boss GB20010 bucket organizer", "decision": "US — Pocket organizer for an existing nominal five-US-gallon bucket", "detail": "600-denier polyester ripstop fabric. Bucket and tools not supplied."},
    {"model": "Oniva Picnic Time 546-03-105-000-0 garden bucket tool organizer set", "decision": "US — Wraparound bucket organizer supplied with three hand tools", "detail": "Hooks at top and wraparound design. Bucket not supplied; no universal fit claim."},
    {"model": "Burgon & Ball Sophie Conran GSC/TRUG galvanized garden tool trug", "decision": "UK — Rigid two-compartment garden carrier", "detail": "Two open compartments. No lid or small individual fabric pockets."},
  ],
  "camera-lens-caps-us-uk": [
    {"model": "Canon E-43 43mm front lens cap 6317B001", "decision": "US & UK — Original front cap for Canon RF50mm F1.8 STM", "detail": "43mm filter diameter and bundled E-43 specified by Canon. Not a rear mount cap or body cap."},
    {"model": "Sony ALC-F55S 55mm front lens cap", "decision": "US & UK — Original front cap for Sony E 18–135mm F3.5–5.6 OSS SEL18135", "detail": "Sony lists 55mm filter diameter for SEL18135. Not ALC-R1EM rear cap."},
    {"model": "Nikon LF-N1 Z-mount rear lens cap", "decision": "US & UK — Original rear cap for named Nikon Z lenses such as Z 28mm f/2.8", "detail": "Mount-end cap, no front filter measurement needed. Not Nikon F-mount LF-4."},
  ],
  "manual-contour-gauges-us-uk": [
    {"model": "General Tools 837 6-inch stainless steel contour gauge", "decision": "US — Compact metal-pin profile comb for small decorative craft shapes", "detail": "Manufacturer specifies 6-inch nominal format and stainless steel pins. Metal pins may not suit delicate finishes; check on a scrap piece."},
    {"model": "General Tools 834X 10-inch extended-pin locking contour gauge", "decision": "US — Choose an extended-depth lockable gauge for deeper ordinary decorative recesses", "detail": "Maker specifies 10-inch nominal format and built-in end lock. Larger pin travel and depth do not establish accuracy or fit."},
    {"model": "Vitrex 103200 200mm linkable locking profile gauge", "decision": "UK — Choose a locking gauge whose maker specifies connection of two matching gauges for larger ordinary contours", "detail": "Manufacturer identifies 103200 200mm model and connection of two matching gauges. A single unit listing is not a two-piece pack; verify package and connector details."},
  ],
  "manual-office-date-number-stamps-us-uk": [
    {"model": "Trodat Printy 4820 self-inking date stamp", "decision": "US & UK — Compact date-only mechanical stamp with integral pad for ordinary paper notes", "detail": "Maker identifies 4 mm nominal date characters and self-inking design. Different regional date layouts and year-band batches may be sold; confirm the supplied package."},
    {"model": "Trodat Printy 4850/L1 Received mini date stamp 76313", "decision": "UK — Choose a single fixed received label with adjustable date for internal mail handling", "detail": "UK exact stock phrase received and adjustable date, 3.8 mm nominal characters per independent exact listing. Fixed message cannot be changed into other phrases."},
    {"model": "Trodat Printy 4846 six-band self-inking numbering stamp", "decision": "US & UK — Choose six manually adjustable numeric bands for non-sensitive internal project references", "detail": "Manufacturer lists six bands and nominal 4 mm character height. Six band positions, not a sequential automatic counter or label printer."},
  ],
  "manual-citrus-juicers-us-uk": [
    {"model": "Chef'n FreshForce 102-159-017 yellow citrus juicer", "decision": "US — Geared hinged handheld press for lemons and limes", "detail": "Maker names dual-gear mechanism and yellow SKU 102-159-017, constructed from stainless steel and nylon. Maker specifies lemons and limes, not a large-orange bowl."},
    {"model": "OXO Good Grips 11263400 2-in-1 citrus juicer", "decision": "US — Choose two removable reamer sizes and a marked collecting jug", "detail": "Maker describes small head for lemons/limes and large head for oranges/grapefruit. Marked capacity is not a measured yield, calibration or precision promise."},
    {"model": "Joseph Joseph Helix 20101 yellow citrus juicer", "decision": "UK — Two-piece horizontal twisting press for lemons and limes", "detail": "Documented opposing twisting action instead of conventional hinged squeeze. No built-in measuring jug."},
  ],
  "manual-garden-hand-forks-us-uk": [
    {"model": "Corona CT 3040I garden hand fork", "decision": "US — Straight three-tine hand fork with aluminium-alloy head", "detail": "Three straight tines. Check exact tine span before purchase."},
    {"model": "DeWit 31-3990 four twisted tine weed fork", "decision": "US — Four individually twisted tines instead of straight tine arrangement", "detail": "Four twisted tines. No measured performance advantage established."},
    {"model": "Burgon & Ball GTH/SRFRHS RHS round-tined hand fork", "decision": "UK — Compact stainless steel fork with round-section tines", "detail": "Round-section tines. Rounded tine section differs from flat profiles; no soil or root outcome established."},
  ],
  "manual-paper-corner-rounders-punches-us-uk": [
    {"model": "Vaessen Creative 2137-004 Heavy Duty 3-in-1 corner punch", "decision": "US larger rounded profiles", "detail": "Vaessen 2137-004 nominal 10, 15, 20 mm curves; not a material-capacity rating."},
    {"model": "Vaessen Creative 2137-118 small photo corners punch", "decision": "US photo-insertion slit option", "detail": "2137-118 includes straight/bevel and photo slit; conflicting rounded size omitted."},
    {"model": "Sun-Star Kadomaru 3 S4765028 corner cutter", "decision": "UK fixed rounded profile", "detail": "Sun-Star S4765028 maker/seller identity, UK retailer lists nominal 5 mm; check permitted paper type."},
  ],
  "manual-garden-watering-cans-us-uk": [
    {"model": "Dramm 12441 2 L red watering can", "decision": "US compact detachable rose", "detail": "Dramm 12441 2 L, long spout, removable plastic rose; opaque body."},
    {"model": "Bloem EZPWC2.6 Easy Pour 2.6 US gallon watering can", "decision": "US larger selectable outlet", "detail": "Bloem EZPWC2.6 nominal 2.6 US gallons with rotating head; consider the actual water mass."},
    {"model": "Haws Rowley Ripple 180-2 copper two pint watering can", "decision": "UK small indoor interchangeable outlet choice", "detail": "Haws 180-2 nominal two UK pints copper can with supplied removable rose; confirm the exact package and attachment."},
  ],
  "manual-combination-squares-us-uk": [
    {"model": "Starrett 11H-4-4R 4-inch combination square", "decision": "US compact inch-marked rule", "detail": "Starrett 11H-4-4R short 4-inch rule; exact maker excludes vial and scriber."},
    {"model": "Empire E250IM 12-inch 300mm True Blue combination square", "decision": "US middle-length dual markings", "detail": "Empire E250IM inch/metric version, not metric-only E250M; verify the actual scale."},
    {"model": "Draper 34704 300mm combination square with centre head and protractor", "decision": "UK multiple layout heads", "detail": "Draper 34704 nominal 300 mm aluminium rule, centre head and protractor. Ordinary noncritical craft only."},
  ],
  "manual-kitchen-graters-zesters-us-uk": [
    {"model": "Microplane Premium Classic 46020 black zester", "decision": "US narrow fine rasp", "detail": "Microplane 46020 one dedicated grating surface, cover for storage not a food guard."},
    {"model": "OXO Good Grips 11231700 Etched Box Grater with Removable Zester", "decision": "US multi-surface and collection", "detail": "OXO 11231700 four functions including removable zester; separate lidded collection container."},
    {"model": "Zyliss Professional rotary cheese grater set E900074", "decision": "UK hand-cranked fine drum", "detail": "Zyliss E900074 distinct fine drum and detachable lidded container; check exact included pack and care."},
  ],
  "camera-memory-card-cases-us-uk": [
    {"model": "Think Tank SD Pixel Pocket Rocket V2 740222", "decision": "Folding wallet for small cards", "detail": "740222 maker capacity nine SD or nine CFexpress Type A; alternative sizes, not eighteen."},
    {"model": "Delkin DTOTE-CBS memory card storage tote", "decision": "Hard case for larger and smaller formats", "detail": "DTOTE-CBS maker lists three Type B, two SD and two microSD; layered slots, no impact guarantee."},
    {"model": "SmallRig 3192 memory card case", "decision": "One mixed-format arrangement", "detail": "SmallRig 3192 maker layout holds six SD, six microSD, two Type A and one Type B or XQD; latter share a position."},
  ],
  "reusable-silicone-baking-mats-us-uk": [
    {"model": "Fat Daddio’s SM-QTR 11 × 8.5 in baking mat", "decision": "US compact mat dimensions", "detail": "SM-QTR 11×8.5 in, maximum 400°F per maker. Actual inner tray dimensions, not size label, govern fit."},
    {"model": "Mercer Culinary M31093OR half-size marked silicone mat", "decision": "US larger marked mat", "detail": "M31093OR nominal 11⅞×16½ in, printed marks; verify pan corners and maker limit, not calibrated portions."},
    {"model": "Bake-O-Glide SILBREAD01 400 × 300 mm baking mesh mat", "decision": "UK open mesh versus solid liner", "detail": "SILBREAD01 400×300 mm, maker 250°C maximum, sealed edges not for trimming. No direct heat or food outcome promise."},
  ],
  "bicycle-phone-mounts-us-uk": [
    {"model": "Nite Ize Wraptor WPT-09-R3", "decision": "US removable direct phone harness", "detail": "Compare the Wraptor strap with case-specific mounts; confirm actual phone and bar geometry."},
    {"model": "Peak Design Out Front Bike Mount V2 M-BM-AA-BK-2", "decision": "US separate compatible case system", "detail": "Out Front V2 uses SlimLink and the documented round-bar collar sizes; do not assume other mounting hardware fits."},
    {"model": "Brompton Quad Lock Phone Mount Q102478", "decision": "UK exact supported folding-bike configuration", "detail": "Brompton Q102478 mount only; verify supported generation and do not obstruct controls. Stop in a safe place before touching the phone."},
  ],
  "desktop-speaker-stands-isolation-supports-us-uk": [
    {"model": "Kanto S2 angled desktop speaker stands", "decision": "Small low-profile support", "detail": "S2 maker resting area 7.2×10.1 cm, rated 2.7 kg per stand; measure the actual base."},
    {"model": "Kanto SP6HD elevated desktop speaker stands", "decision": "Six-inch elevated arrangement", "detail": "SP6HD nominal 15.2 cm height, two separate plate options. Verify the per-stand load and furniture separately."},
    {"model": "IsoAcoustics ISO-155 desktop isolation stands", "decision": "Two documented heights", "detail": "ISO-155 155×190 mm support, maker short/tall load ratings 18/16 kg, no acoustic or stability guarantee."},
  ],
  "camera-lens-hoods-us-uk": [
    {"model": "Canon ES-65B lens hood 4518C001", "decision": "Canon RF prime hood", "detail": "Original ES-65B 4518C001 for RF 50mm F1.8 STM, not a generic 50mm hood."},
    {"model": "Nikon HN-40 screw-on lens hood", "decision": "Nikon Z DX screw-on fit", "detail": "HN-40 for the exact NIKKOR Z DX 16–50mm f/3.5–6.3 VR. The 50–250mm instead lists the separate HB-90A bayonet."},
    {"model": "Fujifilm LH-XF35-2 metal lens hood black", "decision": "Two specified Fujifilm primes", "detail": "LH-XF35-2 for XF23mmF2 R WR or XF35mmF2 R WR, with documented front cap use."},
  ],
  "manual-mandoline-slicers-us-uk": [
    {"model": "OXO Good Grips Hand-Held Mandoline 1119100 (US)", "decision": "US handheld straight-slice format", "detail": "Maker three nominal settings and supplied food holder; follow instructions and keep sharp parts out of reach."},
    {"model": "OXO Good Grips Chef's Mandoline 2.0 11194500 (US)", "decision": "US incremental settings and supplied holder", "detail": "Compare the specified setting interval and distinct cut profiles; no precision or safe-handling guarantee."},
    {"model": "Joseph Joseph Multi-Grip Mandoline Plus 20186 (UK)", "decision": "UK folding handle and julienne choice", "detail": "Compare supplied grip and slice/julienne setting designs; hand wash only as instructed."},
  ],
  "usb-ethernet-adapters-us-uk": [
    {"model": "Plugable USBC-E2500 2.5GbE USB-C and USB-A Adapter", "decision": "US two documented host connector choices", "detail": "Type-C plus included USB-A option; nominal 2.5GbE, verify compatible USB host and equipment."},
    {"model": "Plugable USBC-E5000 USB-C 5GbE Ethernet Adapter", "decision": "US nominal 5GbE choice", "detail": "Maker recommends USB 10Gbps Type-C host; compare compatible host and local network link class, no throughput claim."},
    {"model": "TP-Link UE306 USB-A Gigabit Ethernet Adapter", "decision": "UK explicitly documented Switch dock scope", "detail": "Maker names original Nintendo Switch dock; verify exact revision, not universal console or USB-C support."},
  ],
  "bicycle-mini-pumps-us-uk": [
    {"model": "Topeak Roadie DA TRDA-1 Mini Pump", "decision": "US direct Presta-only carry pump", "detail": "Compare direct head with detachable hose and packed length; verify actual valve and mounting clearance."},
    {"model": "Topeak Mini Morph G TMM-2GB Portable Pump", "decision": "UK portable foot-pad and hose with gauge", "detail": "Compare smaller carried format with larger Mountain Morph or floor pump, no gauge accuracy or pressure setting claim."},
    {"model": "Crankbrothers Gem Short 16251 Mini Pump", "decision": "UK convertible Presta or Schrader head", "detail": "Documented selectable modes and 177 mm maker length; check actual included bracket and valve."},
  ],
  "computer-mouse-pads-desk-mats-us-uk": [
    {"model": "Razer Sphex V3 Small RZ02-03820100-R3U1", "decision": "Very thin US hard pad", "detail": "0.4mm adhesive-backed, confirm actual finish and dimensions; no damage-free removal."},
    {"model": "Logitech Studio Series Desk Mat Mid Grey 956-000052", "decision": "Shallow UK desk mat", "detail": "700×300mm, nominal 2mm with thicker edge; verify keyboard and mouse footprint."},
    {"model": "Corsair MM700 RGB Extended CH-9417070-WW", "decision": "Powered extended US mat", "detail": "930×400×4mm, USB attachment and lighting; allow connection clearance, no data rate or charging guarantee."},
  ],
  "document-file-organizers-us-uk": [
    {"model": "IRIS USA Letter File Box with Handle 110977", "decision": "US letter-size hanging file format", "detail": "Handle and built-in stationery compartment; confirm rail span and loaded weight."},
    {"model": "Really Useful Box 24L Clear 24C Foolscap Suspension File Box", "decision": "UK foolscap hanging-file format", "detail": "Maker 24L specifically foolscap; compare 19C A4 and measure folder hooks."},
    {"model": "Snopake Electra Multicoloured Organiser 15173 A4", "decision": "UK loose A4 document indexing", "detail": "13 compartments with plain tabs and flap; not a suspension file box or privacy protection."},
  ],
  "manual-kitchen-measuring-cups-spoons-us-uk": [
    {"model": "OXO Good Grips Measuring Cup Set 11132000 (US)", "decision": "US fixed level-rim cups", "detail": "Compare four stated cup sizes to recipes requiring volume, no actual measurement tolerance."},
    {"model": "OXO Good Grips Adjustable Measuring Cup 1250080 (US)", "decision": "US twist-plunger transfer format", "detail": "Nominal two-cup capacity and moving silicone disk for sticky ingredients; not guaranteed emptying or accuracy."},
    {"model": "Joseph Joseph Align 2-piece Jug Set 40109 (UK)", "decision": "UK angled large and mini jug", "detail": "1 L and 50 mL separately, hand-wash, not microwave/dishwasher safe, maximum 70°C liquid."},
  ],
  "manual-garden-hand-trowels-us-uk": [
    {"model": "Corona ComfortGEL Premium Transplanter CT 3324", "decision": "US depth-marked stainless transplanter", "detail": "Compare pointed serrated edge and inch markings against general trowel; follow label and plant instructions."},
    {"model": "Burgon & Ball RHS Mid Handled Trowel GTH/SHTMHRHS", "decision": "UK 48 cm overall length", "detail": "Compare 30 cm standard and 48 cm mid-handle with documented 7 cm width; no ergonomic benefit guarantee."},
    {"model": "Spear & Jackson Mini 3 Piece Stainless Hand Tool Set MINI3PS", "decision": "UK compact potting kit", "detail": "Separate 49 mm and 30 mm wide trowel blades plus cultivator; choose kit only if all three formats matter."},
  ],
  "manual-retractable-tape-measures-us-uk": [
    {"model": "Milwaukee 48-22-1825 25 ft Auto-Lock", "decision": "US auto-lock vs manual lock", "detail": "Maker confirms blade locks as extended, marked fractions; not an accuracy guarantee."},
    {"model": "FastCap ProCarpenter PSSR-16 Standard Reverse", "decision": "US reversible imperial reading", "detail": "Left/right reading orientation compared to both-face printing, not the metric PMMR."},
    {"model": "Hultafors Talmeter 359203 3m", "decision": "UK dedicated marking edges", "detail": "Exact 3m metric internal/external marking format, distinct from longer ordinary sliding hooks."},
  ],
  "manual-kitchen-colanders-strainers-us-uk": [
    {"model": "OXO Good Grips 5 qt Stainless Steel Colander 11330900 (US)", "decision": "US freestanding batch bowl", "detail": "Compare nominal 5 US qt / 4.7 L against outer dimensions and actual sink; perforations are not a measured mesh rating."},
    {"model": "Cuisinart Mesh Strainers Set CTG-00-3MS (US)", "decision": "US three-size mesh set", "detail": "Compare documented 3⅛, 5½, 7⅞-inch diameters with receiving bowls; no volume or mesh aperture implied."},
    {"model": "Joseph Joseph Droplet Large Colander 1000007 (UK)", "decision": "UK folding-handle bowl", "detail": "Measure H10 × W36.7 × D20 cm; folded envelope not confirmed and maker says not to place on hot pans."},
  ],
  "garden-hose-nozzles-watering-wands-us-uk": [
    {"model": "Dramm Adjustable Hose Nozzle 12380", "decision": "US twist-barrel control", "detail": "Compare continuous adjustment and barrel shutoff with trigger controls; verify exact hose fit."},
    {"model": "Gilmour Watering Wand 820172-1001", "decision": "US compact 15.25-inch reach", "detail": "Compare documented reach and thumb-operated eight-pattern format with a handheld nozzle; no safe-access guarantee."},
    {"model": "GARDENA Comfort Spray Lance 18334-20", "decision": "UK 90 cm tiltable head", "detail": "Compare maker’s 75 cm Classic soft jet and 90 cm Comfort two-pattern tiltable model; confirm Classic seller-length discrepancy and actual inlet."},
  ],
  "nonlocking-luggage-straps-us-uk": [
    {"model": "Travelon Luggage Strap 12143", "decision": "US documented adjustable wrap range", "detail": "Maker lists 39–73 inch circumference but descriptive dimensions differ; verify physical case and belt."},
    {"model": "Go Travel Twin Straps 225", "decision": "UK twin narrow-belt format", "detail": "Exact pair count and webbing width, not twice the strength or security."},
    {"model": "Status Luggage Strap SLUGSTRAP1", "decision": "UK integrated identification sleeve", "detail": "Separate tag format and contact preference; no tracking, theft prevention or recovery guarantee."},
  ],
  "bluetooth-numeric-keypads-us-uk": [
    {"model": "Satechi Slim Wireless Keypad USB-C", "decision": "Portable 18-key format", "detail": "Compare exact newer USB-C regional SKUs versus older variants; verify the host mapping."},
    {"model": "iClever KP10 Bluetooth Numeric Keypad", "decision": "US extended 34-key format", "detail": "Maker documents two connected device profiles and exact extra keys; no universal OS or key-mapping promise."},
    {"model": "3Dconnexion Numpad Pro 3DX-700105", "decision": "Documented programmable Windows numpad", "detail": "Check host software, connection mode and separate proprietary receiver compatibility; do not infer universal input support."},
  ],
  "camera-lens-cleaning-tools-us-uk": [
    {"model": "LensPen Original Black Series (LN ORIGINAL) (US)", "decision": "US curved lens exterior tool", "detail": "Maker describes concave 12mm design; confirm actual coating and manufacturer care. No scratch-free guarantee."},
    {"model": "LensPen FilterKlear Black Series (LN FILTERKLEAR) (US)", "decision": "US flat filter exterior tool", "detail": "Different surface shape from Original LensPen; follow the exact optical item instructions."},
    {"model": "Kenro Hurricane Blower KENR014 (UK)", "decision": "UK manual bulb blower", "detail": "Compare non-contact exterior dust tool with contact cloth; not an internal camera or sensor-cleaning procedure."},
  ],
  "usb-c-power-meters-us-uk": [
    {"model": "Plugable USBC-VAMETER3 inline USB-C power meter", "decision": "USB-C EPR range display", "detail": "Compare the maker documented voltage/current range and supported standard; no safety, calibration or charging guarantee."},
    {"model": "Klein Tools ET920 USB-A and USB-C digital meter", "decision": "US two connector interface designs", "detail": "Actual USB-A and USB-C limits differ; use solely within exact stated ratings and approved instructions."},
    {"model": "Adafruit 6272 USB-C power monitor with colour graph display", "decision": "Graph rather than numeric-only display", "detail": "Compare the documented display function and exact USB-C connector scope, not a calibrated measurement or protocol control claim."},
  ],
  "headphone-dac-amplifiers-us-uk": [
    {"model": "AudioQuest DragonFly Copper (US)", "decision": "US compact USB audio adapter", "detail": "Compare the actual documented source input and headphone output; no fidelity or device compatibility guarantee."},
    {"model": "FiiO BTR17 (US)", "decision": "US battery-powered USB or Bluetooth receiver", "detail": "The Bluetooth receiver and USB modes differ; verify source output and exact documented mode."},
    {"model": "iFi ZEN CAN 3 (UK)", "decision": "UK analogue headphone amplifier", "detail": "Not a USB DAC; choose based on actual analogue signal source and maker output connection."},
  ],
  "manual-ratcheting-screwdrivers-us-uk": [
    {"model": "Klein Tools 32305 15-in-1 ratcheting screwdriver", "decision": "US multi-bit handle and storage", "detail": "Compare exact bit profile contents and holding arrangement, no torque or repair guarantee."},
    {"model": "Milwaukee 48-22-2905 regular and compact ratcheting screwdriver kit", "decision": "US two-handle kit", "detail": "Full package differs from a single ratcheting handle; check exact included bits, not model-name similarity."},
    {"model": "Wera Kraftform Kompakt 27 RA 2 ratcheting screwdriver set", "decision": "UK ratchet plus fixed mode", "detail": "Check exact holder interface, contents and maker instructions; no universal bit or tool fit."},
  ],
  "handheld-led-magnifiers-us-uk": [
    {"model": "Carson MiniBrite PO-25 (US)", "decision": "US slide-out pocket design", "detail": "Compare nominal maker magnification and lens dimensions separately; no suitability for a particular vision condition."},
    {"model": "Carson HandHeld SV-55GL (US)", "decision": "US larger main lens plus spot lens", "detail": "Different nominal main and spot powers; not independent optical test data."},
    {"model": "Rolson 60331 Foldable LED Rectangular Magnifying Glass (UK)", "decision": "UK folding rectangular lens", "detail": "Compare exact storage form and separate nominal lens regions; keep cells secured and follow instructions."},
  ],
  "portable-led-work-lights-us-uk": [
    {"model": "Milwaukee M18 ROVER 2366-20 (US)", "decision": "US dual supported supply options", "detail": "Confirm exact battery platform and maker US mains rating; no universal electrical compatibility."},
    {"model": "DEWALT DCL079B (US)", "decision": "US integrated tripod format", "detail": "Compare packed and deployed size with actual workspace, no stability or illumination guarantee."},
    {"model": "NightSearcher Galaxy 1200 NSGALAXY1200 (UK)", "decision": "UK integrated rechargeable work light", "detail": "Compare documented charging arrangement and stand features; no tested runtime or output promise."},
  ],
  "ethernet-cable-testers-us-uk": [
    {"model": "Klein Tools LAN Scout Jr. 2 VDV526-200 (US)", "decision": "US LCD wiremap and split-pair indication", "detail": "Compare the exact documented wiremap display for authorized disconnected unpowered copper cabling; no throughput or certification claim."},
    {"model": "Klein Tools Scout Pro 3 Starter Kit VDV501-851 (US)", "decision": "US exact starter kit and locators", "detail": "Check listed tester, five test/ID and five separate ID-only locator sets, not other PoE variants."},
    {"model": "TREND Networks VDV II Plus R158008 (UK)", "decision": "UK additional length/fault display", "detail": "Compare the documented open/cut pair distance indication separately from Pro model features; no link certification or live testing."},
  ],
  "portable-folding-camping-tables-us-uk": [
    {"model": "Helinox Table One (US)", "decision": "US mesh-top low table", "detail": "Compare the exact open size and specified mesh material; no tested load or suitability for hot cooking gear."},
    {"model": "GCI Outdoor Compact Camp Table 20 (US)", "decision": "US fold-flat design", "detail": "Maker documents open and folded dimensions; check storage envelope and the intended use."},
    {"model": "Outwell Canmore M 531191 (UK)", "decision": "UK roll-top table format", "detail": "Exact local SKU and current maker specifications; preorder observed, not a stock or fit promise."},
  ],
  "adjustable-wrenches-spanners-us-uk": [
    {"model": "Crescent AC3PC 3-piece adjustable wrench set", "decision": "US smaller three-tool package", "detail": "Compare exact package contents and intended fastener geometry; not a torque rating."},
    {"model": "CHANNELLOCK 812PW reversible jaw adjustable wrench", "decision": "US reversible jaw design", "detail": "Compare maker nominal jaw capacity and documented orientations, no pressure or torque guarantee."},
    {"model": "Bahco ERGO 9031-T slim jaw adjustable spanner", "decision": "UK thin jaw profile", "detail": "Manufacturer lists exact thin-jaw size and compatible spare; no universal access or repair claim."},
  ],
  "folding-luggage-racks-us-uk": [
    {"model": "Winsome Scarlett Folding Luggage Rack 94420 (US)", "decision": "US simple fold-away luggage rack", "detail": "Confirm actual folded footprint and rated marking; source load ratings conflict, do not treat as seat or step."},
    {"model": "Winsome Raya Luggage Rack with Shelf 29322 (US)", "decision": "US lower shelf layout", "detail": "Separate shelf from top straps; compare documented dimensions, no load or stability promise."},
    {"model": "Corby of Windsor Ashton Luggage Rack without Back LGR0002 Black (UK)", "decision": "UK backless layout", "detail": "Compare rear bar versus backless design and actual placement; no wall-protection or universal fit claim."},
  ],
  "shower-bathroom-caddies-us-uk": [
    {"model": "simplehuman BT1098 Medium Adjustable Shower Caddy", "decision": "US adjustable caddy with documented mounting", "detail": "Compare mounting interface and actual available space using the exact model instructions; no installation or load guarantee."},
    {"model": "Croydex QM260441 Shower Riser Rail Hook Over Caddy", "decision": "UK riser rail hook-over layout", "detail": "Confirm rail configuration, clearance and maker guidance; not a universal fit."},
    {"model": "Joseph Joseph EasyStore Bathroom Storage Caddy 70513", "decision": "Countertop-only bathroom organization", "detail": "Compare the separate freestanding layout and actual counter space; no assumed suitability inside wet showers."},
  ],
  "manual-garden-secateurs-us-uk": [
    {"model": "FELCO 6 Medium Bypass Pruner (US)", "decision": "US medium right-hand bypass geometry", "detail": "Maker specifies 0.79 inch nominal cut; do not substitute a retailer rounded 1 inch figure or assume actual cutting result."},
    {"model": "FELCO 9 Left-Hand Bypass Pruner (US)", "decision": "US left-hand geometry", "detail": "Compare the exact model handedness and nominal maker limits, not universal grip or performance."},
    {"model": "GARDENA SmartCut Comfort 8798-20 (UK)", "decision": "UK optional three-step ratchet", "detail": "Manufacturer documents selectable ratchet operation; no force or cutting-outcome guarantee."},
  ],
  "manual-can-openers-us-uk": [
    {"model": "OXO Good Grips Soft-Handled Can Opener 28081 (US)", "decision": "US conventional rim opener", "detail": "Compare the documented grip mechanism and exact can rim; no force or ease guarantee."},
    {"model": "OXO Good Grips Smooth Edge 1049953 (US)", "decision": "US side-edge opening system", "detail": "Manufacturer-described cutting method differs from a conventional cut; no injury-free promise."},
    {"model": "Joseph Joseph Can-Do Plus 20098 (UK)", "decision": "UK longer handle and ring-pull hook", "detail": "Distinct from compact Can-Do 20005; verify the actual lid and rim types."},
  ],
  "picnic-ground-blankets-us-uk": [
    {"model": "Matador Pocket Blanket 63 × 44 in (US)", "decision": "US compact ground covering", "detail": "Compare opened surface with packed dimensions, not an insulation or capacity claim."},
    {"model": "NEMO Victory Patio Medium Ground Blanket (US)", "decision": "US rectangular ground covering", "detail": "Compare the exact 88 × 50 inch footprint and roll strap to the available area."},
    {"model": "Lifeventure Picnic Blanket Plain Hex 63703 (UK)", "decision": "UK square blanket and corner loops", "detail": "150 × 150 cm nominal, verify actual selected SKU; pegs not included, no wind or moisture guarantee."},
  ],
  "desktop-binding-machines-us-uk": [
    {"model": "GBC CB12 WSM200022 manual CombBind machine", "decision": "US smaller 20lb paper batches", "detail": "Manufacturer manual rates 12 sheets per punch and approximately 150 bound on its stated paper basis."},
    {"model": "GBC WireBind WB15 4410065 manual binding machine", "decision": "UK wire document format", "detail": "125 sheets at 80gsm is a model rating, not identical to comb spine capacity."},
    {"model": "GBC MultiBind MB20 4410039 manual comb and wire machine", "decision": "UK two distinct binding formats", "detail": "Current maker 270 comb or 125 wire at 70gsm; older conflicting literature does not establish a larger eligible spine."},
  ],
  "garden-kneelers-seats-us-uk": [
    {"model": "Backyard Expressions Garden Kneeler 905764", "decision": "US reversible folding frame", "detail": "Compare exact kneeling and sitting surfaces; follow model markings and never use as a step or mobility aid."},
    {"model": "Step2 EverTough Garden Hopper 551199", "decision": "US seat and separate tool storage", "detail": "Removable pad and rolling design; no suitability for moving while seated or uneven ground."},
    {"model": "St Helens Home & Garden Folding Kneeler Cushion GH035", "decision": "UK folding ground pad", "detail": "Compare open and folded sizes separately; follow cover care, not a waterproof claim."},
  ],
  "manual-vegetable-peelers-us-uk": [
    {"model": "OXO Good Grips Swivel Peeler 20081 (US)", "decision": "US inline swivel steel blade", "detail": "Compare swivel orientation and maker cleaning guidance to a transverse Y blade."},
    {"model": "Kuhn Rikon Original Swiss Peeler 2773 (US)", "decision": "US carbon steel Y blade", "detail": "Maker recommends hand washing and thorough drying; material choice rather than a speed claim."},
    {"model": "Joseph Joseph Switch 2-in-1 Peeler 20227 (UK)", "decision": "UK selectable plain or julienne blade", "detail": "Choose the specified output and follow exact care instructions; no comparative speed guarantee."},
  ],
  "car-windshield-sunshades-us-uk": [
    {"model": "WeatherTech SunShade TS1508 — selected 2025 RAV4 Hybrid (US)", "decision": "US selected-vehicle roll-up design", "detail": "Exact 2025 RAV4 Hybrid example, verify actual configuration and remove all shade components before driving."},
    {"model": "AutoShade Jumbo Magic Shades 1203006B (US)", "decision": "US separate twist-fold panels", "detail": "Catalogue dimensions are not a combined coverage calculation; handle the frame carefully away from faces."},
    {"model": "Simply Auto Silver Sunshade SUN002 170 × 68 cm (UK)", "decision": "UK measurement-based folding shade", "detail": "Compare the nominal size with actual windshield shape, no fit or temperature guarantee. Parked use only."},
  ],
  "dry-pet-food-storage-containers-us-uk": [
    {"model": "Simplehuman X-Large CW1889 Pet Food Can / Bin", "decision": "Removable bucket and magnetic scoop", "detail": "Measure the full original package and verify opening dimensions; nominal capacity is not a bag-fit guarantee."},
    {"model": "IRIS USA WeatherPro 300500 3-Piece Container Combo (US)", "decision": "US two separate bins", "detail": "The exact kit lists 32.5 qt and 8 qt containers, not one combined cavity. Prevent child or pet access."},
    {"model": "Curver PetLife 04346 Dry Food Keeper 2L 3253924836799 (UK)", "decision": "UK compact sliding opening", "detail": "Compare a small sliding-access keeper with a scoop-access bin; no specified mass capacity."},
  ],
  "exercise-yoga-mats-us-uk": [
    {"model": "Manduka PRO Yoga Mat 6mm Standard 71 inch", "decision": "Wider standard rolled mat", "detail": "180 × 66 cm maker size; check actual local weight, usable space and exact care instructions."},
    {"model": "JadeYoga Travel Mat 68 inch 1/8 inch", "decision": "Foldable natural rubber travel format", "detail": "Compare nominal 3 mm/1⁄8 inch thickness and packed space; maker allergy and indoor-use restrictions."},
    {"model": "adidas Training Mat 10mm 183 x 61cm", "decision": "UK NBR floor mat and strap", "detail": "Different material from same-size EVA/TPE model; no grip, protection or outcome guarantee."},
  ],
  "car-trunk-organizers-us-uk": [
    {"model": "High Road Trunk & Cargo Bin HR-3524-BLK", "decision": "US open two-compartment tote", "detail": "Compare actual sections, handles and folded footprint; not a cargo restraint."},
    {"model": "Streetwize SWBO7 Removable-Divider Boot Organiser", "decision": "UK removable dividers", "detail": "Maker lists 52 × 34 × 30 cm; confirm current seller revision because other dimensions differ."},
    {"model": "Simply Auto STB01 Carpet Boot Bag", "decision": "UK narrow boot storage", "detail": "55 × 15 × 23 cm outer dimensions according to distributor; verify actual vehicle space and access."},
  ],
  "standalone-freezers-uk-buying-guide": [
    {"model": "Beko CF4098W", "decision": "Compact chest with top access", "detail": "98 L and one basket; check overhead clearance and the maker’s exact ambient and defrost instructions."},
    {"model": "Beko FFP4671W", "decision": "Tall upright drawer access", "detail": "256 L and five listed drawers; Freezer Guard is a model-specific feature, not universal garage approval."},
    {"model": "NEFF GU7212FE0G built-under freezer", "decision": "UK furniture-door under-worktop", "detail": "85 L, 820 × 600 × 550 mm niche and flat hinge. Confirm actual installation drawing, door panel and ventilation."},
  ],
  "bicycle-pannier-bags-us-uk": [
    {"model": "ORTLIEB Back-Roller Classic Pair F5301 QL2.1", "decision": "Two rear panniers with exact hook system", "detail": "Compare the documented two-bag set, rack rail fit and local included hardware, not nominal total litres alone."},
    {"model": "ORTLIEB Sport-Roller Plus F6208 QL2.1 Single", "decision": "Single bag versus a pair", "detail": "The named 14.5 L bag is a single bag for supported rack geometry; check exact rack and lower hook."},
    {"model": "Topeak MTX TrunkBag DXP 2.0 TT9635B2", "decision": "Compatible trunkbag and side panels", "detail": "Maker specifies the exact MTX QuickTrack 2.0 and supported side-frame arrangement; do not assume a conventional rack or different generation interface."},
  ],
  "desktop-paper-trays-us-uk": [
    {"model": "Deflecto DocuTray 63904 Two-Tray Set", "decision": "US two trays and orientation", "detail": "Manufacturer documents the two-piece format; compare exact paper orientation and only the specified stacking method."},
    {"model": "Safco Onyx 3264BL Mixed File Sorter", "decision": "US mixed upright and flat filing", "detail": "Compare the named upright slots and flat trays rather than assuming a stackable full-size letter inbox."},
    {"model": "Durable OPTIMO 1700786058 A3 Landscape Tray", "decision": "UK A3 landscape paper", "detail": "Maker documents a larger landscape format; compare actual internal and outside dimensions before buying."},
  ],
  "folding-camping-chairs-us-uk": [
    {"model": "Vango Micro Chair CHVMICRO0000010", "decision": "UK compact packed size", "detail": "Compare the exact maker packed dimensions and chair mass against space available; claimed load is a separate measure."},
    {"model": "Coleman Cooler Quad Chair 2000035686", "decision": "US chair with an integrated cooler pocket", "detail": "Compare documented chair rating and the included pocket format; no cooling-time claim."},
    {"model": "GCI Outdoor Slim-Fold Director’s Chair XL 369339-GCIO001", "decision": "US director-style folding layout", "detail": "Compare exact current variant size, rating and carrying arrangement. Do not extrapolate to other generations."},
  ],
  "folding-step-stools-us-uk": [
    {"model": "COSCO BIG Step One-Step 11248NVY1E (US)", "decision": "US one-step footprint", "detail": "Compare exact stated standing step and manufacturer load; never assume advertised reach height is platform height."},
    {"model": "Werner Handy 12752 Two-Step Stool (UK)", "decision": "UK two-step storage envelope", "detail": "Check the current maker dimensions and actual unit because listing figures can differ; use the manufacturer designated standing surfaces only."},
    {"model": "Werner Odd Job 31389800 Folding Platform (UK)", "decision": "UK low square work platform", "detail": "The manufacturer lists a distinct standing platform rather than a step stool with rail/tray. Follow exact rating and use warnings."},
  ],
  "pet-grooming-brushes-combs-us-uk": [
    {"model": "FURminator P-92925 Medium Dog Short Hair Undercoat Tool (US)", "decision": "US short-haired medium shedding dogs only when suitable", "detail": "Exact documented weight and coat restrictions; not a universal brush or suitable for non-shedding/sensitive pets."},
    {"model": "Andis Self-Cleaning Slicker Brush 68570 (US)", "decision": "US slicker with hair-release feature", "detail": "The built-in release removes collected hair; it does not mean the tool disinfects itself."},
    {"model": "Ancol Ergo Soft Cat Brush 433400 (UK)", "decision": "UK soft-bristle cat finish", "detail": "The soft brush differs from a pin brush or steel comb; choose for appropriate routine coat care, not severe mats."},
  ],
  "bicycle-repair-stands-us-uk": [
    {"model": "Park Tool PCS-9.3 Home Mechanic Repair Stand", "decision": "Manual frame/seatpost clamp option", "detail": "Confirm the bike maker permits the clamping location and use the stand maker’s exact load and position instructions."},
    {"model": "Park Tool PCS-12.2 Home Mechanic Bench Mount Repair Stand", "decision": "Permanent bench layout", "detail": "Unlike a folding floor stand this requires an appropriate bench and maker-approved mounting arrangement; compare reach and support."},
    {"model": "Topeak PrepStand X TW022 Fork-Mount Workstand", "decision": "Fork/axle support rather than clamping a frame tube", "detail": "Check exact axle and supported adapter compatibility before buying; no universal bike fit."},
  ],
  "craft-cutting-mats-us-uk": [
    {"model": "Hemline Gold 4092.HG A3 mat", "decision": "UK compact craft-workspace surface", "detail": "Compare actual maker dimensions and printed units, not nominal paper size alone."},
    {"model": "Prym Love 611465 foldable mat", "decision": "UK foldable storage format", "detail": "Compare the exact supported opened and folded dimensions; no desk-protection guarantee."},
    {"model": "OLFA RM-CLIPS/3-01 35 x 70 mat set", "decision": "US modular larger layout", "detail": "The exact bundle contains three compatible mats and clips; measure the actual working space."},
  ],
  "office-paper-hole-punches-us-uk": [
    {"model": "Leitz NeXXt 50080025 Two-Hole Punch", "decision": "UK two-hole filing geometry", "detail": "Check paper format, hole spacing and rated sheet stock against the actual ring binder."},
    {"model": "Bostitch EZ Squeeze HP40 Three-Hole Punch", "decision": "US three-hole letter filing", "detail": "The maker documents a different hole layout than UK two-hole binders; verify local paper and ring spacing."},
    {"model": "Rapesco ECO P1100 0247 Heavy-Duty Punch", "decision": "UK larger batch of paper", "detail": "Use only the manufacturer’s stated paper grade and sheet limit; compare exact replacement part support."},
  ],
  "craft-hot-glue-guns-us-uk": [
    {"model": "Gorilla Dual Temp Mini Hot Glue Gun (US)", "decision": "US compact craft tool", "detail": "Match the specified mini stick diameter, temperature setting and local supply; follow exact material instructions."},
    {"model": "Bosch GluePen 06032A2070 Micro USB Charger kit (UK)", "decision": "UK cordless small craft tool", "detail": "Compare the documented 7 mm stick specification and included charger with the exact local package."},
    {"model": "Bosch AdvancedGlue 18V 0603264800 bare tool (UK)", "decision": "UK existing compatible battery platform owner", "detail": "Check the exact manufacturer-listed battery/charger compatibility and separately required parts, not just voltage."},
  ],
  "projector-screens-us-uk": [
    {"model": "Elite Screens Manual B M100H (US)", "decision": "US manual installed screen", "detail": "100-inch 16:9 standard throw only; check complete housing and installation drawing."},
    {"model": "Sapphire SFL200WSF10 16:10 floor pull-up screen (UK)", "decision": "UK temporary presentation screen", "detail": "Manufacturer lists 1982 × 1239 mm view in 16:10 ratio; verify packed case, floor and standard-throw geometry."},
    {"model": "Elite Screens ezCinema Tab-Tension CLR 5 FT102H-CLR5 (US)", "decision": "US bottom-positioned UST", "detail": "Specified UST surface differs from ordinary matte white; not suitable for standard or conventional short throw."},
  ],
  "paper-shredders-us": [
    {"model": "Fellowes Powershred LX210 5015201", "decision": "16-sheet manual feed under maker conditions", "detail": "The US specification lists P-4, Letter 20 lb paper and 20 min run/15 min cool; check actual media and duty cycle."},
    {"model": "Fellowes AutoMax 100MA 4704001", "decision": "Automatic versus manual feed", "detail": "Maker lists 100 auto-feed sheets or 10 manual under stated conditions; verify supported paper and batch format."},
    {"model": "Fellowes Powershred 36052 7-gallon waste bags", "decision": "Existing LX200 or LX210 owner", "detail": "Maker instructions identify 36052 for those models, not 36053 for LX220."},
  ],
  "paper-shredders-uk-buying-guide": [
    {"model": "Leitz IQ Slim Home Office P4 80011000", "decision": "Narrow UK home-office unit", "detail": "Maker lists 23 L bin and 6 min documented run cycle; confirm width and actual cooling terms."},
    {"model": "Leitz IQ Protect Premium 10X P4 80920000", "decision": "Separate UK 10-sheet P-4 option", "detail": "Maker lists up to ten 80 gsm sheets and 18 L bin; compare use pattern, not a guaranteed security outcome."},
    {"model": "Leitz IQ AS100 80080000 polybags 40L", "decision": "Compatible named Office Pro owner", "detail": "UK support identifies Office Pro P5/P6+ compatibility. Do not assume these bags are required by the Slim."},
  ],
  "digital-photo-frames-us-uk": [
    {"model": "Aluratek ADMPF510F motion-sensor digital photo frame", "decision": "US local-media playback", "detail": "The maker documents motion-triggered display wake and removable-media playback; keep original photo files elsewhere."},
    {"model": "Grouptronics Gallery10 GTDP-GALLERY10-BLACK photo frame", "decision": "UK invited app sharing", "detail": "Frameo uses network/app sharing; check current free versus paid per-send limits and compatible software."},
    {"model": "Familink 10-inch connected 4G photo frame", "decision": "UK 4G option where supported", "detail": "The exact model uses a SIM; connectivity subscription after its introductory period is separate from the content plan. Verify local mobile coverage and current terms."},
  ],
  "document-cameras-visualisers-us-uk": [
    {"model": "IPEVO V4K 8MP USB visualiser 5-880-4-01-00", "decision": "USB teaching or desk demonstration", "detail": "The maker lists a 342 × 255 mm shooting area and separate resolution/frame-rate modes. Check the host application."},
    {"model": "IPEVO VZ-R ULTRA 13MP dual-mode 5-928-2-08-00", "decision": "Direct HDMI display or USB", "detail": "Check the two modes separately: 4096 × 3072 USB versus 3840 × 2160 HDMI. The microphone is USB-only; HDMI power supply is not included."},
    {"model": "HUE HD Pro 1080p camera-only PX0000", "decision": "Manual focus and a flexible neck", "detail": "The camera-only SKU excludes separate software and case; check the local listing and whether manual focus suits your teaching workflow."},
  ],
  "barcode-scanners-us-uk": [
    {"model": "Zebra LS2208 Wired 1D Barcode Scanner", "decision": "Linear UPC and Code 128 only", "detail": "Choose a supported linear reader rather than paying for an imager if no 2D code is required. Verify host interface and kit."},
    {"model": "Zebra DS2208 Corded 2D Barcode Scanner", "decision": "Wired QR and Data Matrix", "detail": "Match required symbologies and USB operating mode to the actual host and application."},
    {"model": "Zebra DS9308 Hands-Free Presentation Scanner", "decision": "Stationary presentation counter", "detail": "A fixed presentation form is different from a cordless handheld. Check required media and interface."},
  ],
  "laser-levels-us-uk": [
    {"model": "Bosch Quigo Plus 0603663600 (UK)", "decision": "UK wall cross-line package", "detail": "The manufacturer lists a supplied 1.1 m tripod and AAA batteries; verify the exact order number."},
    {"model": "Bosch GLL50-40G (US)", "decision": "US room-wide horizontal reference", "detail": "Compare the documented 360-degree horizontal pattern and local package; Class 2, follow the maker instructions."},
    {"model": "SKIL LL932401 (US)", "decision": "US decorative spacing reference", "detail": "The maker documents a cross-line model with projected spacing marks. Match the pattern to ordinary decorating needs."},
  ],
  "folding-workbenches-clamping-tables-us-uk": [
    {"model": "WORX Pegasus WX051 Folding Work Table and Sawhorse", "decision": "Worktable versus sawhorse mode", "detail": "Manufacturer ratings are separate for each configuration, not additive or interchangeable. Match local manual."},
    {"model": "WORX Sidekick WX066 Portable Work Table", "decision": "US compact storage", "detail": "Compare the documented packed size and worktop dimensions before buying; do not equate the worktable rating to clamping force."},
    {"model": "BLACK+DECKER Workmate WM825-XJ (UK)", "decision": "UK vertical vise-jaw option", "detail": "Match the documented jaw layout and supplied hardware to the intended task; check maker instructions."},
  ],
  'electric-countertop-griddles-us-uk': [
    {model:'Presto 22-inch Electric Griddle 07061', decision:'US wide open plate with removable handles', detail:'The maker documents a nominal 22 × 11.5-inch cooking surface and slide-out tray; check complete footprint and exact storage arrangement.'},
    {model:'Princess Table Chef Compact Black 103010 (01.103010.02.001)', decision:'Compact UK plate with detachable cleaning parts', detail:'The exact UK item lists a 33 × 25 cm plate and removable plate/tray dishwasher approval; never wash electrical components.'},
    {model:'Duronic Teppanyaki Grill GP25', decision:'UK larger plate with separate warming tray', detail:'The manual distinguishes 47 × 26 cm cooking surface from 57 × 29 × 7.5 cm outside. The warming tray is not a second cooking zone.'}
  ],
  'electric-spice-nut-grinders-us-uk': [
    {model:'Cuisinart SG21U (UK)', decision:'UK two matching removable bowls', detail:'The exact maker lists stainless bowls and storage lids; ingredient-specific batch limits matter. Do not infer general wet approval.'},
    {model:'Quest 34170 (UK)', decision:'UK expressly documented wet/dry container choices', detail:'The named wet/dry product is documented with separate containers; follow exact ingredient and fill restrictions.'},
    {model:'Hamilton Beach 80410G (US)', decision:'US dry spice and seed workflow', detail:'Maker lists dry flax and chia among ingredient examples and removable dishwasher-safe stainless bowl; no grind result claimed.'}
  ],
  'bread-dough-proofers-starter-warmers-us-uk': [
    {model:'Brod & Taylor Folding Proofer FP-105 US / FP-205 UK', decision:'Warm dough in a folding chamber', detail:'Measure your bowl or pan against the documented rack dimensions. Choose exact US FP-105 or UK FP-205; it warms but does not actively cool.'},
    {model:'Brod & Taylor Sourdough Home', decision:'A small starter jar with adjustable warming and cooling', detail:'The manufacturer lists 5–50°C settings and a compact interior; check jar dimensions. It is not a full dough chamber.'},
    {model:'Sourhouse DoughBed', decision:'Mix and warm dough in a supplied glass bowl', detail:'The named set includes a USB warming mat and cork lid. Check batch size, counter footprint and local USB adapter; no guaranteed proof time.'}
  ],
  'home-weather-stations-us-uk': [
    {model:'Ecowitt WS2910', decision:'US local display for the basic outdoor array', detail:'The documented US 915 MHz package pairs a 6.8-inch console with the WS69 array; select the exact local radio frequency.'},
    {model:'Ecowitt GW1201', decision:'UK gateway without an indoor screen', detail:'The UK 868 MHz GW1200 and WS69 package uses a gateway rather than a local display; verify current app, network and power requirements.'},
    {model:'Ecowitt HP2553H', decision:'Separate rainfall and wind sensor placement', detail:'The named kit pairs separate WS80 and WH40H sensors with a TFT console. Check the exact local frequency and suitable siting; no accuracy guarantee.'}
  ],
  'kitchen-scales-uk-buying-guide': [
    {model:'Salter High Capacity 10 kg SA00644FEU12', decision:'Large bowl or batch ingredients', detail:'The UK maker lists a 10 kg limit and 1 g display increments; allow for the container weight and check capacity.'},
    {model:'Salter Heston Dual Platform 1049A HBBKDR', decision:'Large ingredients and small quantities in one scale', detail:'Compare the 10 kg and 200 g platforms and their listed 1 g / 0.1 g display increments; increments are not a calibration claim.'},
    {model:'Joseph Joseph TriScale White 40071', decision:'Compact folding storage', detail:'The named folding scale opens for a container and provides tare; check the specified weight limit and stable surface.'}
  ],
  'portable-monitors-us-uk': [
    {model:'Dell Pro P 14 Portable Monitor P1425', decision:'Documents and a compatible USB-C host', detail:'The 1920 × 1200 16:10 panel gives extra vertical pixels; check DP Alt Mode and the charger needed for pass-through.'},
    {model:'ASUS ZenScreen MB16ACV', decision:'USB-A fallback on supported computers', detail:'USB-A mode needs compatible software and permission to install the driver; it is not universal USB video.'},
    {model:'ViewSonic VA1655', decision:'A separate HDMI video source', detail:'Mini-HDMI and USB-C inputs are listed; ensure a suitable separate power arrangement for HDMI mode.'}
  ],
  'small-office-laser-printers-us': [
    {model:'Brother MFC-L8900CDW', decision:'Bound Legal-size originals', detail:'The US model lists Legal-size scanner glass and a 70-sheet duplex ADF.'},
    {model:'HP Color LaserJet Pro MFP 3301fdw', decision:'Loose Legal-size originals', detail:'Legal-size scanning is through the supported automatic feeder, not the scanner glass; verify the actual media specifications.'},
    {model:'Brother HL-L2460DW', decision:'Print-only monochrome workflow', detail:'For Letter/Legal duplex printing without copy or scan requirements; check paper and toner needs.'}
  ],
  'cordless-vacuum-cleaners-us-uk': [
    {model:'Dyson V15 Detect Absolute Cordless Vacuum', decision:'Hard-floor priority', detail:'The illuminated Fluffy Optic head is designed for hard floors; check which head comes in your local kit.'},
    {model:'Shark Stratos Cordless Vacuum', decision:'Mixed carpet and hard floors', detail:'Compare the documented DuoClean floorhead and battery bundle instead of treating suction figures as directly comparable.'},
    {model:'Samsung Bespoke Jet AI Cordless Stick Vacuum', decision:'Integrated emptying station', detail:'The All-in-One station empties and charges; allow space and compare exact regional model specifications.'}
  ],
  'espresso-coffee-machines-us-uk': [
    {model:'Sage Bambino Plus (UK SES500) / Breville Bambino Plus (US BES500)', decision:'You already own a grinder', detail:'A 54 mm portafilter and automatic milk texturing; budget separately for a suitable grinder.'},
    {model:'Sage Barista Express (UK SES870) / Breville Barista Express (US BES870)', decision:'One counter appliance', detail:'Integrated burr grinder with 16 settings listed by the manufacturer.'},
    {model:'Sage Barista Pro (UK SES878) / Breville Barista Pro (US BES878)', decision:'More grinder settings', detail:'The maker lists 30 settings. Compare workflow and cleaning, not an untested espresso quality result.'}
  ],
  'home-printers-us-uk': [
    {model:'Brother HL-L3240CDW Colour LED Printer', decision:'UK print only', detail:'Choose this UK print-only paper device if copying or scanning is unnecessary; US shoppers should use a local model.'},
    {model:'Brother MFC-L8390CDW Colour LED All-in-One Printer', decision:'UK two-sided scan', detail:'The UK model lists a 50-sheet two-sided automatic feeder; check actual regional scan specification.'},
    {model:'Brother MFC-J6960DW US', decision:'US larger two-sided scan workflow', detail:'The US model lists a 50-sheet single-pass duplex ADF and 11 × 17-class multifunction capability; check permitted sizes by mode.'}
  ],
  'portable-projectors-us-uk': [
    {model:'XGIMI MoGo 4 Portable Projector', decision:'Portable built-in battery option', detail:'Maker runtime is conditional on Eco mode; verify charging, brightness conditions and complete travel setup.'},
    {model:'Epson EF-21G Mini Laser Projector', decision:'Plug-in projection', detail:'Full HD with published white and colour light output; compare room lighting and measurement basis, not unrelated lumen ratings.'}
  ],
  'tablets-for-work-study-us-uk': [
    {model:'Apple iPad (A16)', decision:'Core work or study tasks', detail:'Start by checking your required apps, file handling and keyboard compatibility before choosing a more expensive device family.'},
    {model:'Apple iPad Air 11-inch (M4)', decision:'Portable 11-inch workspace', detail:'Compare exact keyboard, pen and display/port support in addition to processor generation.'},
    {model:'Apple iPad Pro 13-inch (M5)', decision:'Larger screen and display options', detail:'Check the actual software, screen size and accessory total; do not assume a larger or newer tablet replaces your laptop.'}
  ],
  'usb-c-gan-chargers-us-uk': [
    {model:'Anker Prime Charger (100W, 3 Ports, GaN) — A2688', decision:'One higher-power device', detail:'The 100 W figure is for a USB-C port used alone; multi-port power can differ.'},
    {model:'UGREEN Nexode 100W 4-Port Charger — SKU 40749', decision:'Several devices', detail:'The 100 W figure is combined. Check individual port allocation and cable ratings.'},
    {model:'Belkin BoostCharge Pro 200W 4-Port USB-C GaN Charger — WCH015', decision:'Different port limits', detail:'The first two ports can list up to 140 W each only in supported configurations, within the 200 W total.'}
  ],
  'electric-shavers-uk-buying-guide': [
    {model:'Braun Series 5 Electric Shaver 52-N1200s', decision:'Foil-style head', detail:'Compare head shape, size and compatible replacement foils for straight shaving strokes; results depend on preference.'},
    {model:'Philips Shaver 3000 S3144/00 Wet Dry Rotary', decision:'Rotary head', detail:'Five-direction flex head per maker; compare actual rinse/charge instructions and replacement parts rather than skin-effect claims.'}
  ],
  'document-scanners-us-uk': [
    {model:'Brother ADS-1800W', decision:'Occasional home batches', detail:'20-sheet automatic feeder. Five theoretical loads for 100 compatible standard sheets; check actual paperwork and supplied software.'},
    {model:'Epson WorkForce DS-530III B11B286401BY document scanner', decision:'Intermediate UK feeder size', detail:'60-sheet ADF; two theoretical loads for 100 compatible sheets. US Canon R40II is a separate 60-sheet option. Check media limits and exact local rollers.'},
    {model:'Brother ADS-4300N', decision:'Larger recurring stacks', detail:'80-sheet ADF per manufacturer. Compare also the 100-sheet ES-590W in the full buying section; higher hopper capacity does not guarantee total workflow time.'}
  ],
  'food-dehydrators-uk-buying-guide': [
    {model:'Klarstein Fruit Jerky Plus 6 Food Dehydrator (10031935)', decision:'Small herbs or berries', detail:'The manufacturer lists a non-stick sheet for small pieces that may fall through the mesh. Check compatible accessories.'},
    {model:'Klarstein Fruit Jerky Plus 9 10031936 food dehydrator', decision:'More nominal tray area', detail:'Nine trays instead of six; nominal similar tray width and depth. No tested usable load or speed claim; drip tray does not establish a herb sheet is included.'},
    {model:'Andrew James Digital Food Dehydrator (6 Stackable Trays)', decision:'Varying food thickness', detail:'Two tray heights per maker. Do not infer drying results or meat safety from the tray layout.'}
  ],
  'thunderbolt-usb-c-docking-stations-us-uk': [
    {model:'Plugable TBT4-HUB3C Thunderbolt 4 Hub', decision:'Compact Thunderbolt 4 hub', detail:'Three documented downstream TB4/USB4 ports and up to 60 W host charging; included USB-C to HDMI adapter, not a native HDMI socket. Verify host support.'},
    {model:'CalDigit Element 5 E5 Thunderbolt 5 Hub', decision:'Compatible Thunderbolt 5 host', detail:'Three downstream TB5 ports, extra USB ports, external 180 W supply and up to 90 W host charging. Check host negotiation and actual peripherals.'},
    {model:'CalDigit TS4 Thunderbolt 4 Dock', decision:'Full desk dock with built-in network and card reader', detail:'Maker lists 2.5 Gb Ethernet and SD/microSD, with up to 98 W host charging. A full dock solves a different need than a compact hub; verify host and displays.'}
  ],
  'colour-product-label-printers-us-uk': [
    {model:'Epson ColorWorks CW-C4000e (UK) / CW-C4000 (US)', decision:'Four-inch-class colour product labels', detail:'Pigment ink and compatible label stock. Check actual print width, not only media width.'},
    {model:'Primera LX610e (UK) / LX610 (US)', decision:'Custom shapes on compatible media', detail:'Integrated digital contour cutter; distinguish contour cutting from ordinary cross cutting.'},
    {model:'Epson ColorWorks CW-C6500Ae (UK) / CW-C6500A (US)', decision:'Wider colour artwork', detail:'US gloss model lists up to 212 mm print on 25–216 mm media. UK BK lists 25.4–215.9 mm media; verify exact printable width and local supplies.'}
  ],
  'integrated-fridge-freezers-uk-buying-guide': [
    {model:'Liebherr ICNb 5123 Plus NoFrost integrated fridge freezer', decision:'1772–1788 mm fixed-door niche', detail:'Automatic freezer defrost, 183.3 L fresh plus 69.9 L freezer. Verify installer drawings and panel limits.'},
    {model:'Siemens KI96NVFD0G tall integrated fridge freezer', decision:'1940 mm niche with fixed flat hinge', detail:'215 L fridge and 75 L freezer. Match the furniture door mounting and ventilation drawing.'},
    {model:'Siemens KI96NNSE0 tall integrated fridge freezer', decision:'1940 mm niche with sliding hinge', detail:'Same declared compartment totals, different furniture hinge system. Do not assume the panels interchange.'}
  ],
  'wireless-charging-pads-stands-us-uk': [
    {model:'Belkin WIA001 Qi 10W flat wireless charging pad', decision:'Ordinary Qi phone pad', detail:'Nonmagnetic flat pad; maximum depends on the exact phone and included power supply.'},
    {model:'Anker MagGo A25M8 Qi2 tri-fold 3-in-1 charging pad', decision:'Three compatible devices when travelling', detail:'15 W phone plus 5 W watch plus 5 W earbuds is 25 W total, not 25 W phone output.'},
    {model:'Anker Prime A25N1 Qi2.2 25W foldable 3-in-1 charging station', decision:'Supported higher-power magnetic phone', detail:'Up to 25 W on supported phone and software; check compatible watch/case and maker-recommended 45 W USB-C supply.'}
  ],
  'travel-plug-adapters-us-uk': [
    {model:'Masterplug TAEUR2-MP two socket UK to Europe travel adaptor', decision:'UK plug to supported European outlet', detail:'Two UK sockets; verify the exact destination socket, local voltage, earthing and combined load.'},
    {model:'Ceptics PAK-30W-7 Type G travel adapter', decision:'US plugs to a supported Type G outlet', detail:'Two US sockets plus USB-C up to 30 W with compatible devices. Does not change mains voltage.'},
    {model:'Epicka TA-105S 45W universal travel adapter', decision:'Multiple USB devices on a compatible route', detail:'Three USB-C and two USB-A ports; check power sharing, socket and voltage. Do not assume protective-earth support.'}
  ]
};
export function getDecisionBrief(guide) {
  const choices = brief[guide?.slug] ?? [];
  return choices.flatMap(choice => {
    const product = guide.products?.find(p => p.name === choice.model);
    return product?.source ? [{ ...choice, source: product.source }] : [];
  });
}
export const decisionBriefSlugs = Object.keys(brief);
