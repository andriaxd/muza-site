// All site copy lives here. Edit text, prices and photos in this file.
const NAV = [
  ['About', [['Our story','our-story'],['Why Georgia','why-georgia'],['Testimonials','testimonials']]],
  ['Services', [['Weddings','weddings'],['Conferences & Incentives','conferences'],['Dental and Beauty Tourism','beauty'],['Specialty Tourism','specialty'],['Wedding Packages','wedding-packages'],['Photography Packages','photography'],['NEW!','new']]],
  ['Venues', [['Mountains','mountains'],['Waterfronts','waterfronts'],['Vineyards','vineyards'],['Cities','cities']]],
  ['Events','events'],
  ['Gallery', [['Weddings','gallery'],['Styling & Design','styling'],['Events Gallery','events'],['Wedding packages','wedding-packages']]],
  ['Blog','blog'],
  ['Contact', [['Email Us','contact'],['Submit Request','request']]],
];
const PRICES = [
  ['Wedding Photoshoot','Two hours at iconic spots in Tbilisi','€600','new'],
  ['Marry Me!','A proposal with a view over Tbilisi','from €500','request'],
  ['Prenuptial Agreement','Legal power worldwide','€250','new'],
  ['I simply do!','Papers only','€440','wedding-packages'],
  ['Yes, I do!','Papers, ceremony and flowers','€660','wedding-packages'],
  ['Yes, I do and I want to make it special!','Ceremony, photoshoot, dinner and more','€1,100','wedding-packages'],
];
const SERVICES = [
  ['Weddings','weddings',['Venue selection','Styling and design','Wedding registration','Planning and coordination','Photo and video']],
  ['Conferences','conferences',['Planning and coordination','Equipment','Banners and print','Live-streaming','Live translation']],
  ['Team buildings','conferences',['Venue selection','Accommodation','Activity planning','Transportation','Program coordination']],
  ['Other experiences','specialty',['Food and wine tours','Beauty and medical tours','Wellness and yoga tours','Adventure tours','Winter activities']],
];
const EVENTS = [
  ['Cenomi Night Party','2023','','cenomi','cenomi-night-party-2023'],
  ["Aranea Telam, Spider's Web",'October 2019','Museum of Fine Arts, Tbilisi. A two-week installation by Liana Patarkatsishvili.','aranea','aranea-telam-spiders-web'],
  ['TMG, Telecom Meeting in Georgia','April 2019','Radisson Blu Iveria, Tbilisi. Two days, about 100 delegates.','tmg','tmg-telecom-meeting-in-georgia-2019'],
  ['Alice in Wonderland for British American Tobacco','December 2018','Funicular Restaurant, Tbilisi. New Year party.','alice','alice-in-wonderland-for-british-american-tobbaco'],
  ['ENOG-16, RIPE NCC Regional Meeting','June 2019','Radisson Blu Iveria, Tbilisi. Two days, about 500 members.','enog','enog-16-ripe-ncc-regional-meeting'],
  ['The post-pandemic networking event','June 2020','Tbilisi, for NewTelco and partners.','newtelco','the-post-pandemic-networking-event'],
];
const PAST = [
  ['NewTelco Beer and Wine Reception','Academy Lounge Restaurant','2019'],['International Socializing Event','Saguramo','2019'],['TMG Luncheon','Restaurant Republic, Tbilisi','2019'],
  ['Movie-inspired Jazz Theme Party','Tbilisi','2018'],['New Year for BAT, inspired by the 90s','Tbilisi','2018'],['Hollywood and the Oscars Night','Tbilisi','2017'],
  ['Telecom Meeting in Georgia','Tbilisi','2016'],['Georgian-theme Party','Mtskheta','2016'],['International Socializing Event','Chateau Mukhrani','2015'],
  ['International Socializing Event','Lopota','2014'],['1001 Nights Party','Tbilisi','2014'],['Halloween Party','Tbilisi','2013'],
];
const QUOTES = [
  ['I could not be more satisfied with MUZA work.','Martine de Mas, RIPE NCC, Amsterdam'],
  ['From the very beginning she was so helpful.','Mantas & Janina, Lithuania'],
  ['We loved everything that was offered by you and your company.','Virginia & Dylan, Muscat, Oman'],
  ['Sophie not only did everything she promised, but she really over-delivered.','Martin and Katya, UK'],
];
const PACKS = [
  ['I simply do!','€440','Papers only',['Passports and documents translated and notarized','Documents submitted to the Public Service Hall','Two witnesses','Registration at the Public Service Hall','Certificate apostilled and translated to English, same day'],['pack1']],
  ['Yes, I do!','€660','Papers, ceremony, flowers',['Passports and documents translated and notarized','Documents submitted to the Public Service Hall','Two witnesses','Bridal bouquet and boutonniere','Ceremony in a decorated area of a Tbilisi wedding hall','Certificate apostilled and translated to English, same day'],['pack2a','pack2b','pack2c']],
  ['Yes, I do and I want to make it special!','€1,100','Papers, ceremony, photoshoot, dinner, car service',['Airport pick-up and drop-off','Passports and documents translated and notarized','Hair and makeup where the bride is staying','Bridal bouquet and two witnesses','Ceremony in a wedding hall','Two-hour photo session around the city','Car service all day','Dinner for two with a personal menu and a bottle of wine','Certificate apostilled and translated to English, same day'],['pack3','g196','g192']],
];
const PHOTO = [
  ['Romantic Vibes of Old Tbilisi','from $400','Photo session only $400. Full service with digital photos $700.',['Concept, route and locations','Hair and makeup','Car service','Bouquet and boutonniere','Professional photographer','Printed hard-cover album, posted to your country'],['ph1','ph2','ph3']],
  ['Mystery of Higher Altitudes','from $600','In Gudauri, in the Caucasus.',['Concept, route and locations','Hair and makeup in Tbilisi','Car service to and from Gudauri','Bouquet and boutonniere','Professional photographer','Printed hard-cover album, posted to your country'],['ph4','ph5','ph6']],
];
const FRESH = [
  ['Wedding photoshoot in Tbilisi','€600','Two hours with a photographer and assistant. Edited and raw photos within a week.',['Add hair and makeup','Add car service','Add a bouquet or dress rental','Add dinner for two','Add a printed album'],['new1','new2','new3']],
  ['Prenuptial agreement','€250','Drafted by a notary in Georgian and English, signed in about 30 minutes.',['Bring both passports','We book the notary','Three copies: two for you, one for the notary'],['b2']],
  ['A fairy-tale legal wedding at Gardenia','$250 per person','Everything included, for 30 guests.',['Documents and registration','Hair and makeup','Bouquet, floral arch and decor','Photographer for the full day','Champagne reception and ceremony with a host','Dinner, DJ and bridal cake','A night at Gardenia for the couple'],['gard1','gard2','gard3','gard4']],
];
// name, place, guests, price level, season, best for, photos
const VENUES = {
  mountains:['Mountains',[
    ['Monte Gudauri','117 km from Tbilisi','100','$$','Late spring to early fall','Outdoor weddings and celebrations',['m1','m2','m3']],
    ['Gudauri Lodge','120 km from Tbilisi','200','$$$','All year','Weddings, conferences, incentives',['m4','m5','m6']],
    ['Zeta Camping','180 km from Tbilisi','50','$','Summer, early fall','Adventurous weddings and tours',['m7','m8']],
    ['Rooms Hotel Kazbegi','150 km from Tbilisi','200','$$$','All year','Stylish weddings and celebrations',['m9','m10','m11']]]],
  waterfronts:['Waterfronts',[
    ['Lopota Lake and Spa Resort','Kakheti, 112 km from Tbilisi','1000','$$$','Spring to early fall','Weddings, corporate events',['w1','w2','w3']],
    ['Kvareli Lake Resort','Kakheti, 145 km from Tbilisi','1000','$$$','Spring to early fall','Weddings, corporate events',['w4','w5','w6']],
    ['Paragraph Resort and Spa Shekvetili','Black Sea, 45 km from Batumi airport','500','$$$','Spring to early fall','Weddings, corporate events',['w7','w8','w9']],
    ['Tbilisi Sea Club la Cote','Tbilisi','500','$$','Spring to early fall','Outdoor weddings, team buildings',['w10','w11','w12']]]],
  vineyards:['Vineyards',[
    ['Shumi winery','Tsinandali, 100 km from Tbilisi','100','$','Spring to early fall','Weddings, food and wine tasting',['v1','v2','v3']],
    ['Shuchmann winery','Tsinandali, 110 km from Tbilisi','100','$$','All year','Weddings, spa, food and wine tours',['v4','v5','v6']],
    ['Chateau Mosmieri','Tsinandali, 109 km from Tbilisi','200','$$','All year','Indoor and outdoor weddings',['v7','v8']],
    ['Radisson Collection','Tsinandali, 100 km from Tbilisi','1000','$$$','All year','Luxury weddings, large celebrations',['v9','v10','v11']]]],
  cities:['Cities',[
    ['Funicular Restaurant','Tbilisi','300','$$','All year','Weddings, corporate dinners',['c1','c2','c3']],
    ['Gardenia Shevardnadze','Tbilisi','50','$','Spring to fall','Small weddings, family events',['c4','c5','c6']],
    ['Underwheel Club','Tbilisi, under the Ferris wheel','500','$$','All year','Large weddings, corporate events',['c7','c8','c9']],
    ['Tiflis Veranda','Tbilisi, over the old city','100','$$','All year','Indoor and outdoor weddings',['c10','c11','c12']],
    ['Fabrika Hostel','Tbilisi','300','$','All year','Conferences, edgy weddings, workshops',['c13','c14','c15']],
    ['Georgian Museum of Fine Arts','Tbilisi','300+','$$','All year','Exhibitions, launches, seminars',['c16','c17','c18']]]],
};
const GALLERY = [
  ['Tereza & Zayn in Gardenia',[12,0,8,20,28,24,32,4]],
  ["Mantas & Janina's Magic Mountain Wedding",[52,48,44,56,40,60,36]],
  ["Lisa and German's Romantic Wedding in Kakheti",[84,68,72,88,80,96,100,64]],
  ['Kristina and Domenico in Shuaguli',[116,108,120,124,104]],
  ["Priscy and Arun's Charming Fall Wedding",[136,144,132,148,152,128]],
  ["Debbie and Spy's Wedding Journey",[196,184,160,192,168,200,188]],
  ['Tbilisi Photo Hotspots Walk',[204,220,208,212,216]],
  ['Lelde and Rihards: the Wedding across Two Seasons',[240,248,232,244,236,228]],
  ['Ella and Nicolae: the Magic of Tbilisi Autumn',[256,268,260,264,272,252]],
];
const STYLING = ['g12','gard1','g136','g132','gard2','g148','g52','gard4','g152','alice','g120','g140'];
const POSTS = [
  ['Why do you need to hire a wedding planner?','September 2021','b1','why-do-you-need-to-hire-a-wedding-planner'],
  ['Getting married in Georgia: legal requirements','October 2021','b2','getting-married-in-georgia-legal-requirements'],
  ['Pre-wedding photography, a precious moment for two','October 2021','b3','wedding-photography-photographer'],
  ['Our best-selling marriage legalization package','May 2022','b4','our-most-popular-package'],
  ['Yes, I Do! Our fast and easy package in details','October 2022','b5','yes-i-do-in-details'],
];
const TEXT = {
  weddings:['Weddings','g116','Sophie plans weddings in cities, vineyards, mountains and by the water, and handles the papers for a legal marriage.',['We meet, live or online, and talk it through','You get an approximate quote','We visit the place you like together','You sign and make a first payment','We choose vendors, sketch the design and write the program','On the day, we run it']],
  conferences:['Conferences & Incentives','tmg','Business meetings, conferences and team buildings in hotels, theaters, nightclubs and museums, with flights arranged for groups from anywhere.',['We meet, live or online','You get a proposal and an approximate budget','We sign a contract','Planning starts with the first payment','Interpreters, equipment, print, photo and video are on us to organize']],
  beauty:['Dental and Beauty Tourism','','Partner clinics in Tbilisi are ISO certified, with dentists trained in Europe who speak fluent English. Prices are lower than in the West and the consultation is free.',['Implants, crowns, veneers and orthodontics','Laser hair removal and facial treatments','Nose reshaping and lip remodeling','Non-surgical fat removal','Hotel or apartment booking','Airport transfers']],
  specialty:['Specialty Tourism','','Tailored tours for people who want something specific. Tell us what you are into and we will send a free quote.',['Food and wine','Art and culture','Wellness and yoga','Adventure','Winter activities']],
};
