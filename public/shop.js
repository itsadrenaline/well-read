// The Fourth Wingman shop catalog. Fourthwall prints and ships everything.
// Set SHOP_OPEN to true once the Fourthwall shop is launched: every button then links to its product.
var SHOP_OPEN = false;
var SHOP_URL = "https://fourth-wingman-shop.fourthwall.com/products/";
// [picture, name, one line, lowest price, highest price, product address]
var SHOP = [
 {id:"him", t:"For him", p:"He did not read it. He is very supportive.", c:"#BFE6DD", items:[
  ["briefed","I Was Briefed Tee","Case file 412-B. Mostly redacted.",32,38,"i-was-briefed-tee"],
  ["lean","Husband Leaning Tee","A public safety notice.",32,38,"husband-leaning-tee"],
  ["local4","Shelf Builders Local 4 Tee","We do not ask how many.",32,38,"shelf-builders-local-4-tee"],
  ["local4h","Shelf Builders Local 4 Hoodie","Full union badge on the back.",56,60,"shelf-builders-local-4-hoodie"],
  ["grey","Morally Grey Tee","Walks like a villain. Takes out the recycling.",32,38,"morally-grey-tee"],
  ["shadow","Shadow Dad Tee","Turns off every light in this house.",32,38,"shadow-dad-tee"],
  ["immortal","Immortal Tee","Five hundred years old. Cannot find the ketchup.",32,38,"immortal-cannot-find-the-ketchup-tee"],
  ["sweats","The Grey Sweatpants","Property of her. She asked.",58,62,"the-grey-sweatpants"]]},
 {id:"her", t:"For her", p:"She is fine. She is on the last chapter.", c:"#FFC9D8", items:[
  ["finecrew","She Is Fine Sweatshirt","She is fine. She is fine. She is not fine.",54,58,"she-is-fine-sweatshirt"],
  ["tour","One More Chapter World Tour Tee","The couch, the bathtub, the bathroom floor. Sold out.",32,36,"one-more-chapter-world-tour-tee"],
  ["villain","Department of Villain Apologetics Tee","He had his reasons.",32,36,"department-of-villain-apologetics-tee"],
  ["noticed","My Book Boyfriend Would Have Noticed Tee","The haircut. The mood. All of it.",34,36,"my-book-boyfriend-would-have-noticed-tee"],
  ["enemies","Enemies to Lovers to Dishes Tee","Every great romance ends at the sink.",32,36,"enemies-to-lovers-to-dishes-tee"],
  ["onebed","One Bed Motel Baby Tee","Rooms: 40. Beds: 1. No cots.",34,36,"one-bed-motel-baby-tee"],
  ["finecrop","She Is Fine Crop Hoodie","For falling apart with the hood up.",58,60,"she-is-fine-crop-hoodie"],
  ["readpants","Reading Pants","Going nowhere since page one.",58,60,"reading-pants"]]},
 {id:"kids", t:"Little wingmen", p:"Small dragons, big opinions.", c:"#FFDD9E", items:[
  ["nonap","Small Dragon Toddler Tee","Will not be napping.",24,24,"small-dragon-toddler-tee"],
  ["hoard","Guards the Snacks Kids Tee","Shares nothing.",26,26,"guards-the-snacks-kids-tee"],
  ["tuesday","Mom Said One More Chapter Kids Tee","That was Tuesday.",26,26,"mom-said-one-more-chapter-kids-tee"],
  ["littlewing","Little Wingman Kids Hoodie","Wings included.",42,42,"little-wingman-kids-hoodie"],
  ["epilogue","The Epilogue Baby Bodysuit","Nine months later.",24,24,"the-epilogue-baby-bodysuit"]]},
 {id:"hats", t:"Hats", p:"For looking out of windows.", c:"#D6C8FF", items:[
  ["hwing","Wingman Cap","On duty.",28,28,"wingman-cap"],
  ["hbed","One Bed Motel Trucker Cap","The key to room 1. There is only a room 1.",30,30,"one-bed-motel-trucker-cap-2"],
  ["hbrood","Brooding Corduroy Cap","Do not ask.",30,30,"brooding-corduroy-cap"]]},
 {id:"cups", t:"Cups and glasses", p:"Hydration is part of the plot.", c:"#BFE6DD", items:[
  ["mughers","Do Not Speak Mug (Hers)","They are about to kiss.",18,23,"do-not-speak-mug-hers"],
  ["mughis","Did They Kiss Mug (His)","Asking quietly.",18,23,"did-they-kiss-mug-his"],
  ["tumbler","Emotional Support Water Tumbler","For the last 100 pages.",34,34,"emotional-support-water-tumbler-2"],
  ["wine","How Full, By Plot Wine Glass","Pour to the line that matches the chapter.",22,22,"how-full-by-plot-wine-glass"],
  ["camp","Mount TBR Camp Mug","From the national monument on her nightstand.",24,24,"mount-tbr-camp-mug"],
  ["koozie","Holding My Own Can Cooler","Staffed by one husband.",9,9,"holding-my-own-can-cooler"],
  ["pint","Designated Listener Pint Glass","He asked a follow-up question.",26,26,"designated-listener-pint-glass"]]},
 {id:"house", t:"For the house", p:"Welcome to the lair.", c:"#FFDD9E", items:[
  ["rug","Wipe Your Talons Rug","Quiet please, she is reading.",52,103.19,"wipe-your-talons-rug"],
  ["pillow","The One Bed Pillow","No pillow walls.",33,36,"the-one-bed-pillow"],
  ["candle","Smells Like He Is Brooding Candle","A label with opinions. Pick the real scent at checkout.",28,28,"smells-like-he-is-brooding-candle"],
  ["apron","He Cooks, She Reads Apron","The system works.",42,42,"he-cooks-she-reads-apron"],
  ["ptbr","Mount TBR Poster","He has been told not to climb it.",20,26,"mount-tbr-national-monument-poster"],
  ["pmetro","The Romantasy Line Poster","Change at Only One Bed.",20,26,"the-romantasy-line-poster"],
  ["panat","Anatomy of a Reader Poster","Do not move the specimen.",20,26,"anatomy-of-a-reader-poster"],
  ["bowl","Best Dragon Pet Bowl","Answers to no one. Sleeps on the book.",36,38,"best-dragon-in-this-house-pet-bowl"]]},
 {id:"small", t:"Small stuff", p:"Badges, stickers and evidence.", c:"#FFC9D8", items:[
  ["pins","Wingman Badge Set","Five button pins. Choose a side.",18,19,"wingman-badge-set-5-pins"],
  ["sheet","The Whole Household Sticker Sheet","The union, the motel and both dragons.",11,11,"the-whole-household-sticker-sheet"],
  ["badge","Fourth Wingman Badge Sticker","Shield and wings.",7,10.07,"fourth-wingman-badge-sticker"],
  ["magnet","Reading Zone Fridge Magnet","Speaking: no. Snacks: yes.",8,10.55,"reading-zone-fridge-magnet"],
  ["tote","This Is Not a Purse Tote","It is four hardcovers and one lip balm.",28,28,"this-is-not-a-purse-tote"],
  ["journal","Evidence He Was Listening Journal","Names she mentioned. Who we hate now.",32,32,"evidence-he-was-listening-journal-2"]]}
];
