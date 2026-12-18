/* Houdini Pets catalogue data.
   Product line format: "Name;price;mrp;badge;variants"
   - mrp 0 = no strike price, badge one of NEW, REFILL, AT HOME, BESTSELLER, VEG (or empty)
   - variants key from VARIANTS below (or empty)
   Brand for each product cycles through the group's brand list unless the line starts with "@brandSlug:". */

const BRANDS = [
  ['houdini', 'Houdini', 'Our everyday essentials', 'Starts at ₹99'],
  ['houdini-kitchen', 'Houdini Kitchen', 'Fresh meals and food toppers', 'Starts at ₹65'],
  ['houdini-bites', 'Houdini Bites', 'Treats baked in small batches', 'Buy 4, get 1 free'],
  ['meowdini', 'Meowdini', 'Food and fun made for cats', 'Starts at ₹99'],
  ['barkery-lane', 'Barkery Lane', 'Biscuits and party bakes', 'Up to 15% off'],
  ['tailwise', 'Tailwise', 'Vet-guided nutrition', 'Flat 15% off'],
  ['snoutbox', 'Snoutbox', 'Toys that keep noses busy', 'Up to 20% off'],
  ['furrow-co', 'Furrow & Co', 'Beds, mats and blankets', 'Starts at ₹499'],
  ['trailtails', 'Trailtails', 'Collars, leashes and harnesses', 'Up to 18% off'],
  ['groomly', 'Groomly', 'Gentle grooming care', 'Starts at ₹149'],
  ['whiskerwell', 'Whiskerwell', 'Cat wellness and litter', 'Up to 18% off'],
  ['chewzy', 'Chewzy', 'Long-lasting chews', 'Starts at ₹129'],
  ['purrch', 'Purrch', 'Cat trees and scratchers', 'Up to 15% off'],
  ['nosework', 'Nosework', 'Puzzle feeders and training', 'Starts at ₹299'],
  ['kibble-kraft', 'Kibble Kraft', 'Dry food for every size', 'Up to 12% off'],
  ['wagwear', 'Wagwear Studio', 'Clothes for every season', 'Starts at ₹349'],
  ['dinerdog', 'Diner Dog', 'Bowls, diners and fountains', 'Starts at ₹199'],
  ['carrycomfy', 'Carrycomfy', 'Crates, carriers and travel', 'Up to 10% off'],
  ['vetcare-plus', 'Vetcare Plus', 'Supplements and hygiene', 'Starts at ₹249'],
  ['zoomies', 'Zoomies', 'Balls and fetch toys', 'Starts at ₹149'],
  ['lickety', 'Lickety', 'Creamy cat treats', 'Starts at ₹99'],
  ['oddball', 'Oddball Pet Co', 'Small batch, big flavour', 'Up to 25% off'],
  ['yarn-yard', 'Yarn Yard', 'Knits and woollies', 'New winter drop'],
  ['quietpaw', 'Quiet Paw', 'Calming care', 'Starts at ₹399']
].map(([slug, name, tag, deal]) => ({ slug, name, tag, deal }));

const VARIANTS = {
  kg: [['1.2 kg', 1], ['3 kg', 2.3], ['7 kg', 4.9]],
  kgs: [['400 g', 1], ['1.2 kg', 2.6], ['3 kg', 5.6]],
  g: [['100 g', 1], ['250 g', 2.2], ['500 g', 4]],
  pack: [['Pack of 6', 1], ['Pack of 12', 1.85], ['Pack of 24', 3.5]],
  size: [['S', 1], ['M', 1.15], ['L', 1.3], ['XL', 1.45]],
  bed: [['Small', 1], ['Medium', 1.3], ['Large', 1.65]],
  ml: [['200 ml', 1], ['500 ml', 2.1]],
  gift: [['₹500', 1], ['₹1,000', 2], ['₹2,500', 5]]
};

/* Each group: [slug, name, icon, brands[], subs[[slug, name, [lines]]]] */
const CATALOGUE = [
  { pet: 'dogs', label: 'Dogs', groups: [
    ['dog-food', 'Dog Food', 'bowl', ['houdini-kitchen', 'tailwise', 'kibble-kraft'], [
      ['fresh-meals', 'Fresh Meals', ['Chicken & Pumpkin Fresh Meal, 300 g;189;0;NEW;', 'Lamb & Sweet Potato Fresh Meal, 300 g;219;0;;', 'Fish & Brown Rice Fresh Meal, 300 g;209;229;;']],
      ['expert-nutrition', 'Expert Nutrition', ['Weight Care Adult Recipe;1299;1449;;kgs', 'Joint Support Senior Recipe;1399;0;;kgs', 'Skin & Coat Salmon Recipe;1499;1649;;kgs']],
      ['dry-food', 'Dry Food', ['Adult Chicken & Rice;1499;1699;REFILL;kg', 'Large Breed Chicken & Oats;1649;0;REFILL;kg', 'Small Breed Lamb & Rice;1399;1549;;kg', 'Active Dog Duck & Millet;1799;0;;kg']],
      ['wet-food', 'Wet Food', ['Chicken Chunks in Gravy;599;649;;pack', 'Mutton Stew Pouches;649;0;;pack', 'Chicken & Spinach Loaf;699;749;NEW;pack']],
      ['grain-free', 'Grain Free', ['Grain-Free Turkey & Pea;1899;2099;;kg', 'Grain-Free Ocean Fish;1999;0;;kg', 'Grain-Free Duck & Pumpkin;2099;2299;;kg']],
      ['puppy-food', 'Puppy Food', ['Puppy Starter;1699;1849;REFILL;kg', 'Puppy Chicken & Milk;1549;0;;kg', 'Large Breed Puppy;1749;1899;;kg']],
      ['hypoallergenic', 'Hypoallergenic', ['Sensitive Tummy Lamb;1899;0;;kg', 'Single Protein Fish & Potato;1999;2149;;kg', 'Hydrolysed Protein Diet;2299;0;;kg']],
      ['veterinary-food', 'Veterinary Food', ['Renal Care Diet;2199;0;;kgs', 'Gastro Care Diet;2099;2299;;kgs', 'Urinary Care Diet;2149;0;;kgs']],
      ['food-toppers', 'Food Toppers & Gravy', ['Chicken Bone Broth Gravy;99;0;BESTSELLER;', 'Paneer & Veggie Topper;119;0;VEG;', 'Fish Flakes Topper;149;169;;']]
    ]],
    ['dog-grooming', 'Dog Grooming', 'brush', ['groomly', 'houdini'], [
      ['brushes-combs', 'Brushes & Combs', ['Slicker Brush;449;0;;', 'Deshedding Tool;799;899;BESTSELLER;', 'Double-Sided Comb;299;0;;']],
      ['dry-bath', 'Dry Bath', ['Waterless Foam Shampoo;399;0;;ml', 'Dry Bath Powder;349;379;;', 'Bath Wipes Glove;299;0;;']],
      ['wipes-perfume', 'Wipes & Perfume', ['Aloe Pet Wipes, 72;249;0;;', 'Lavender Pet Perfume;399;449;;ml', 'Fresh Coat Mist;349;0;;ml']],
      ['ear-eye-paw', 'Ear, Eye & Paw Care', ['Ear Cleaning Solution;349;0;;ml', 'Tear Stain Wipes;299;0;;', 'Paw Butter Balm;399;449;;']],
      ['shampoo', 'Shampoo & Conditioner', ['Oatmeal Shampoo;449;0;;ml', 'Coconut Conditioner;399;0;;ml', 'Puppy Tearless Shampoo;349;399;;ml']]
    ]],
    ['dog-treats', 'Dog Treats', 'bone', ['houdini-bites', 'barkery-lane', 'chewzy'], [
      ['top-treats', 'Top Treats', ['Chicken Jerky Strips;349;0;BESTSELLER;', 'Peanut Butter Hearts;299;329;;', 'Sweet Potato Chews;279;0;VEG;']],
      ['biscuits', 'Biscuits & Snacks', ['Bone Biscuits;299;0;NEW;', 'Oat & Banana Cookies;249;279;VEG;', 'Carob Party Biscuits;329;0;;']],
      ['soft-chewy', 'Soft & Chewy', ['Soft Chicken Bites;329;359;;', 'Lamb Training Treats;299;0;;', 'Salmon Soft Chews;379;0;;']],
      ['natural-treats', 'Natural Treats', ['Dehydrated Chicken Feet;399;0;;', 'Dried Fish Skins;449;499;;', 'Yak Milk Chew, Medium;349;0;;']],
      ['puppy-treats', 'Puppy Treats', ['Puppy Milk Biscuits;229;0;;', 'Teething Rings;279;299;;', 'Mini Chicken Drops;199;0;;']],
      ['veg-treats', 'Vegetarian Treats', ['Pumpkin Crunchies;249;0;VEG;', 'Coconut & Rice Puffs;199;219;VEG;', 'Apple Carrot Bars;229;0;VEG;']],
      ['dental-chews', 'Dental Chews', ['Daily Dental Sticks, Pack of 7;299;349;;', 'Mint Twist Chews;349;0;;', 'Brushing Bones;399;0;;']],
      ['grain-free-treats', 'Grain Free Treats', ['Grain-Free Duck Bites;379;0;;', 'Grain-Free Venison Strips;449;499;;', 'Grain-Free Fish Cubes;399;0;;']]
    ]],
    ['walk-essentials', 'Walk Essentials', 'leash', ['trailtails', 'houdini'], [
      ['collars', 'Collars', ['Classic Nylon Collar;399;449;;size', 'Reflective Padded Collar;549;0;;size', 'Block Print Cotton Collar;499;0;NEW;size']],
      ['leashes', 'Leashes', ['Nylon Leash, 5 ft;599;0;;', 'Rope Leash with Padded Grip;749;799;;', 'Retractable Leash, 5 m;1299;1499;;']],
      ['harnesses', 'Harnesses', ['Padded Walking Harness;899;0;;size', 'No-Pull Front Clip Harness;1199;1299;BESTSELLER;size', 'Mesh Summer Harness;799;0;;size']],
      ['personalised', 'Personalised', ['Engraved Name Tag;349;0;;', 'Personalised Embroidered Collar;699;0;NEW;size', 'Name Harness Patch Set;449;499;;']]
    ]],
    ['dog-toys', 'Dog Toys', 'ball', ['snoutbox', 'zoomies', 'houdini'], [
      ['balls', 'Balls', ['Rubber Bounce Ball;249;0;;', 'Tennis Balls, Pack of 3;299;349;;', 'Glow-in-the-Dark Ball;349;0;NEW;']],
      ['chew-toys', 'Chew Toys', ['Tough Rubber Bone;449;499;;', 'Nylon Chew Ring;399;0;;', 'Treat-Stuffing Chew;549;0;;']],
      ['crinkle-toys', 'Crinkle Toys', ['Crinkle Carrot;349;0;;', 'Crinkle Fish Flat Toy;329;0;;', 'Crinkle Leaf Pal;299;349;;']],
      ['fetch-toys', 'Fetch Toys', ['Ball Launcher;699;799;;', 'Flying Disc;349;0;;', 'Floating Fetch Stick;399;0;;']],
      ['interactive-toys', 'Interactive Toys', ['Snuffle Mat;999;1199;BESTSELLER;', 'Puzzle Treat Board;1299;0;;', 'Wobble Treat Dispenser;799;0;;']],
      ['plush-toys', 'Plush Toys', ['Plush Lamb Toy;449;0;;', 'Squeaky Plush Fox;499;549;;', 'Long Body Plush Dachshund;549;0;NEW;']],
      ['rope-toys', 'Rope Toys', ['Cotton Rope Tug;299;0;;', 'Rope Ball Knot;249;0;;', 'Triple Knot Tug;399;449;;']],
      ['squeaker-toys', 'Squeaker Toys', ['Squeaky Chicken Drumstick;299;0;;', 'Squeaky Donut;349;399;;', 'Squeaky Hedgehog;329;0;;']]
    ]],
    ['dog-bedding', 'Dog Bedding', 'bed', ['furrow-co', 'houdini'], [
      ['mats', 'Mats', ['Cooling Gel Mat;1299;1499;;bed', 'Quilted Crate Mat;899;0;;bed', 'Washable Floor Mat;799;0;;bed']],
      ['beds', 'Beds', ['Orthopedic Dog Bed;2499;2799;NEW;bed', 'Round Donut Bed;1999;0;BESTSELLER;bed', 'Raised Cot Bed;2299;0;;bed']],
      ['personalised-bedding', 'Personalised Bedding', ['Name Embroidered Bed;2799;0;;bed', 'Personalised Blanket;1299;0;;', 'Monogram Cushion;999;1099;;']],
      ['tents', 'Tents', ['Canvas Teepee Tent;2999;3299;;', 'Cosy Cave Tent;2499;0;;', 'Foldable Travel Tent;1999;0;;']],
      ['blankets', 'Blankets & Cushions', ['Fleece Throw Blanket;699;0;;', 'Knitted Cuddle Blanket;899;999;;', 'Bolster Cushion;799;0;;']],
      ['snooze-bed', 'Signature Snooze Bed', ['Signature Snooze Bed, Velvet;3999;4499;BESTSELLER;bed', 'Signature Snooze Bed, Linen;3799;0;;bed', 'Snooze Bed Spare Cover;1299;0;;bed']]
    ]],
    ['dog-clothing', 'Dog Clothing & Accessories', 'shirt', ['wagwear', 'yarn-yard'], [
      ['tshirts-dresses', 'T-Shirts & Dresses', ['Striped Cotton Tee;499;0;;size', 'Floral Summer Dress;699;799;;size', 'Pocket Tee;549;0;;size']],
      ['bow-ties', 'Bow Ties & Bandanas', ['Gingham Bandana;299;0;;', 'Party Bow Tie;249;0;;', 'Reversible Bandana Set;449;499;;']],
      ['raincoats', 'Raincoats', ['Hooded Raincoat;999;1099;;size', 'Reflective Rain Jacket;1199;0;;size', 'Clear Poncho;699;0;;size']],
      ['sweatshirts', 'Personalised Sweatshirts', ['Name Print Sweatshirt;999;0;;size', 'Varsity Initial Sweatshirt;1099;1199;NEW;size', 'Matching Hoodie, Dog Size;1199;0;;size']],
      ['sweaters', 'Sweaters', ['Knit Dog Sweater;799;0;NEW;size', 'Cable Knit Turtleneck;899;999;;size', 'Fair Isle Sweater;949;0;;size']],
      ['jackets', 'Jackets', ['Puffer Jacket;1499;1699;;size', 'Sherpa Lined Jacket;1599;0;NEW;size', 'Quilted Gilet;1299;0;;size']],
      ['shoes-socks', 'Shoes & Socks', ['Anti-Slip Socks, Set of 4;399;0;;size', 'Paw Protector Boots;1199;1299;;size', 'Rain Booties;899;0;;size']]
    ]],
    ['dog-bowls', 'Dog Bowls & Diners', 'bowl', ['dinerdog'], [
      ['bowls', 'Bowls', ['Steel Non-Slip Bowl;349;0;;size', 'Ceramic Stoneware Bowl;599;649;;size', 'Slow Feeder Bowl;499;0;BESTSELLER;size']],
      ['diners', 'Diners', ['Wooden Double Diner;1299;1499;;', 'Raised Steel Diner;1099;0;;', 'Adjustable Height Diner;1499;0;;']],
      ['travel-fountain', 'Travel & Fountain', ['Collapsible Travel Bowl;299;0;;', 'Water Bottle with Bowl;499;549;;', 'Filtered Water Fountain;2199;0;;']]
    ]],
    ['dog-health', 'Dog Health & Hygiene', 'plus', ['vetcare-plus', 'quietpaw'], [
      ['oral-care', 'Oral Care', ['Toothbrush & Paste Kit;449;0;;', 'Water Additive for Fresh Breath;399;449;;ml', 'Finger Brush Set;199;0;;']],
      ['supplements', 'Supplements', ['Joint Care Chews;799;899;;', 'Omega Skin & Coat Oil;649;0;;ml', 'Probiotic Gut Powder;699;0;;']],
      ['tick-flea', 'Tick & Flea Control', ['Neem Tick Shampoo;399;0;;ml', 'Tick & Flea Spray;449;499;;ml', 'Herbal Tick Collar;599;0;;size']],
      ['calming', 'Calming Care', ['Calming Chews;699;0;NEW;', 'Calming Collar;899;999;;size', 'Thunder Snug Vest;1599;0;;size']],
      ['hygiene', 'Hygiene', ['Poop Bags, 8 Rolls;299;0;;', 'Pee Pads, Pack of 30;799;899;;', 'Poop Scooper;499;0;;']]
    ]],
    ['dog-travel', 'Dog Travel & Supplies', 'crate', ['carrycomfy'], [
      ['crates-carriers', 'Crates & Carriers', ['Airline Carrier Bag;2499;2799;;', 'Folding Wire Crate;3499;0;;bed', 'Backpack Carrier;2199;0;NEW;']],
      ['travel-aids', 'Travel Aids', ['Car Seat Cover;1999;2299;;', 'Seat Belt Clip;349;0;;', 'Travel Feeding Kit;899;0;;']]
    ]],
    ['dog-training', 'Dog Training Essentials', 'cone', ['nosework'], [
      ['agility', 'Agility', ['Agility Hurdle Set;1999;2199;;', 'Weave Pole Kit;1799;0;;', 'Training Clicker & Pouch;499;0;;']]
    ]],
    ['dog-stain-odour', 'Stain & Odour', 'spray', ['vetcare-plus'], [
      ['stain-odour', 'Stain & Odour', ['Enzyme Stain Remover;449;499;;ml', 'Odour Neutraliser Spray;399;0;;ml', 'Floor Cleaner for Pet Homes;499;0;;ml']]
    ]],
    ['dog-winter', "Winter '26 New", 'snow', ['yarn-yard', 'wagwear', 'furrow-co'], [
      ['winter-new', "Winter '26 New", ['Snowflake Knit Sweater;899;0;NEW;size', 'Fleece Hooded Onesie;1099;0;NEW;size', 'Heated Self-Warming Mat;1499;0;NEW;bed']]
    ]],
    ['dog-gift-cards', 'Pet Lovers Gift Cards', 'gift', ['houdini'], [
      ['gift-cards', 'Gift Cards', ['Houdini Pets Gift Card;500;0;;gift', 'Birthday Gift Card;500;0;;gift']]
    ]]
  ]},
  { pet: 'cats', label: 'Cats', groups: [
    ['cat-food', 'Cat Food', 'fish', ['meowdini', 'tailwise', 'whiskerwell'], [
      ['cat-dry-food', 'Dry Food', ['Ocean Fish Cat Food;799;0;REFILL;kgs', 'Chicken & Tuna Adult;849;899;;kgs', 'Indoor Cat Recipe;899;0;;kgs']],
      ['cat-wet-food', 'Wet Food', ['Wet Food Pouches;599;0;;pack', 'Tuna in Jelly;649;699;;pack', 'Chicken Pate Tins;699;0;NEW;pack']],
      ['cat-grain-free', 'Grain Free Food', ['Grain-Free Salmon;1099;1199;;kgs', 'Grain-Free Chicken & Duck;1149;0;;kgs', 'Grain-Free Whitefish;1199;0;;kgs']],
      ['kitten-food', 'Kitten Food', ['Kitten Food;849;0;;kgs', 'Kitten Mousse Pouches;549;599;;pack', 'Kitten Milk Replacer;599;0;;']],
      ['cat-vet-food', 'Veterinary Food', ['Urinary Care Cat Diet;1299;0;;kgs', 'Hairball Control Diet;1199;1299;;kgs', 'Sensitive Digestion Diet;1249;0;;kgs']],
      ['cat-supplements', 'Supplements', ['Lysine Immune Gel;499;549;;', 'Malt Hairball Paste;399;0;;', 'Omega Coat Drops;549;0;;ml']]
    ]],
    ['cat-treats', 'Cat Treats', 'fish', ['lickety', 'meowdini'], [
      ['crunchy-treats', 'Crunchy Treats', ['Chicken Crunch Bites;189;199;;', 'Salmon Pillows;199;0;;', 'Catnip Crunchies;179;0;NEW;']],
      ['creamy-treats', 'Creamy Treats', ['Creamy Lickable Tuna, Pack of 4;129;149;BESTSELLER;', 'Creamy Chicken Puree;129;0;;', 'Creamy Scallop Treat;149;0;;']],
      ['cat-grain-free-treats', 'Grain Free Treats', ['Freeze-Dried Chicken Cubes;399;449;;', 'Freeze-Dried Fish Flakes;429;0;;', 'Whole Mackerel Loin;270;0;;']],
      ['chew-treats', 'Chew Treats', ['Dental Chew Sticks;249;0;;', 'Chicken Twists;229;249;;', 'Fish Skin Chips;279;0;;']]
    ]],
    ['cat-litter', 'Cat Litter & Supplies', 'litter', ['whiskerwell'], [
      ['litter', 'Litter', ['Clumping Clay Litter, 10 kg;899;999;REFILL;', 'Tofu Litter, Unscented;749;0;;', 'Pine Pellet Litter;699;0;;']],
      ['litter-trays', 'Litter Trays', ['Open Litter Tray;869;1050;;', 'Hooded Litter Box;1399;0;;', 'Top-Entry Litter Box;1899;2099;;']],
      ['scooper', 'Scooper', ['Wide Slot Scooper;199;0;;', 'Scooper with Holder;349;399;;', 'Steel Litter Scoop;299;0;;']],
      ['cat-stain-odour', 'Stain & Odour', ['Litter Deodoriser;349;0;;', 'Cat Urine Enzyme Spray;449;499;;ml', 'Charcoal Odour Bags;299;0;;']]
    ]],
    ['cat-toys', 'Cat Toys', 'yarn', ['snoutbox', 'meowdini'], [
      ['catnip-toys', 'Catnip Toys', ['Catnip Fish Kicker;349;0;;', 'Catnip Mouse Trio;299;329;;', 'Catnip Ball Wand;359;0;;']],
      ['cat-interactive', 'Interactive Toys', ['Spin Track Toy;719;799;;', 'Laser Pointer Toy;399;0;;', 'Electronic Flutter Butterfly;899;0;NEW;']],
      ['cat-plush', 'Plush Toys', ['Chirpy Mouse Plush;449;0;;', 'Plush Pepper Toy;449;499;;', 'Plush Fish Pillow;379;0;;']],
      ['teaser-wands', 'Teaser & Wands', ['Feather Teaser Wand;299;0;;', 'Ribbon Wand;249;0;;', 'Bell Pom Wand;279;299;;']]
    ]],
    ['cat-beds', 'Trees, Beds & Scratchers', 'tree', ['purrch', 'furrow-co'], [
      ['cat-beds-sub', 'Beds', ['Bear Hug Bed;2249;2499;;', 'Dreamy Donut Bed;2249;2499;;', 'Window Perch Bed;1799;0;;']],
      ['cat-mats', 'Mats', ['Self-Warming Cat Mat;799;0;;', 'Sisal Scratch Mat;599;649;;', 'Quilted Cat Mat;649;0;;']],
      ['cat-tents', 'Tents', ['Cappuccino Tent Bed;2799;0;;', 'Felt Cave Pod;1999;2199;;', 'Block Print Cat Tent;2499;0;NEW;']],
      ['cat-blankets', 'Blankets & Cushions', ['Fleece Cat Blanket;499;0;;', 'Round Cat Cushion;699;749;;', 'Faux Fur Throw;799;0;;']],
      ['trees-scratchers', 'Trees & Scratchers', ['Five-Level Cat Tree;3999;0;;', 'Sisal Scratching Post;1299;0;;', 'Cardboard Scratcher Lounge;799;899;BESTSELLER;']],
      ['cat-personalised', 'Personalised', ['Name Embroidered Cat Bed;2499;0;;', 'Personalised Cat Bowl;699;0;;', 'Engraved Cat Tag;299;0;;']]
    ]],
    ['cat-winter', "Winter '26 New", 'snow', ['yarn-yard', 'purrch'], [
      ['cat-winter-new', "Winter '26 New", ['Knit Cat Jumper;699;0;NEW;size', 'Heated Window Hammock;1999;0;NEW;', 'Sherpa Cave Bed;1899;0;NEW;']]
    ]],
    ['cat-carriers', 'Cat Crates & Carriers', 'crate', ['carrycomfy'], [
      ['cat-crates', 'Cat Crates & Carriers', ['Hard Shell Cat Carrier;1999;2199;;', 'Bubble Window Backpack;2499;0;NEW;', 'Soft Sided Carrier;1799;0;;']]
    ]],
    ['cat-gift-cards', 'Pet Lovers Gift Cards', 'gift', ['houdini'], [
      ['cat-gift', 'Gift Cards', ['Cat Parent Gift Card;500;0;;gift']]
    ]],
    ['cat-bowls', 'Cat Bowls', 'bowl', ['dinerdog'], [
      ['cat-bowls-sub', 'Bowls', ['Whisker-Friendly Wide Bowl;449;0;;', 'Tilted Ceramic Bowl;599;649;;', 'Double Bowl on Stand;899;0;;']],
      ['cat-fountain', 'Travel & Fountain', ['Flower Water Fountain;1999;2199;;', 'Fountain Filters, Pack of 4;499;0;;', 'Travel Bowl Set;349;0;;']]
    ]],
    ['cat-clothing', 'Cat Clothing & Accessories', 'shirt', ['wagwear', 'trailtails'], [
      ['cat-collars', 'Collars', ['Breakaway Bell Collar;299;0;;', 'Velvet Bow Collar;349;399;;', 'Reflective Cat Collar;279;0;;']],
      ['cat-leash-harness', 'Leash & Harness Set', ['Cat Walking Jacket Set;899;999;;size', 'Mesh Harness & Leash;699;0;;size', 'H-Style Harness Set;599;0;;size']],
      ['cat-tshirts', 'T-Shirt & Dresses', ['Cat Cotton Tee;449;0;;size', 'Frill Party Dress;549;599;;size', 'Striped Cat Vest;399;0;;size']],
      ['cat-bowties', 'Bow Ties & Bandanas', ['Cat Bow Tie Set;249;0;;', 'Mini Bandana;199;0;;', 'Festive Bandana;229;249;;']],
      ['cat-sweaters', 'Sweaters', ['Cat Turtleneck Sweater;599;649;;size', 'Ribbed Cat Jumper;549;0;;size', 'Cat Hoodie;649;0;;size']]
    ]],
    ['cat-grooming', 'Cat Grooming', 'brush', ['groomly'], [
      ['cat-brushes', 'Brushes & Combs', ['Self-Cleaning Slicker;499;0;;', 'Silicone Massage Brush;349;399;;', 'Flea Comb;199;0;;']],
      ['cat-dry-bath', 'Dry Bath', ['Cat Waterless Shampoo;399;0;;ml', 'Cat Grooming Wipes;249;0;;', 'Dry Shampoo Powder;349;0;;']],
      ['cat-wipes', 'Wipes & Perfume', ['Unscented Cat Wipes;229;0;;', 'Soft Coat Mist;349;399;;ml', 'Chamomile Body Spray;329;0;;ml']],
      ['cat-ear-eye-paw', 'Ear, Eye & Paw Care', ['Cat Ear Drops;349;0;;ml', 'Eye Wash Solution;299;0;;ml', 'Nail Clipper;299;349;;']],
      ['cat-oral', 'Oral Care', ['Cat Dental Gel;349;0;;', 'Fish Flavour Toothpaste Kit;399;449;;', 'Dental Water Additive;379;0;;ml']],
      ['cat-shampoo', 'Shampoo & Conditioner', ['Gentle Cat Shampoo;399;0;;ml', 'Detangling Conditioner;379;0;;ml', 'Kitten Shampoo;349;379;;ml']],
      ['cat-tick-flea', 'Tick & Flea Control', ['Cat Flea Spray;449;0;;ml', 'Herbal Flea Collar;499;549;;', 'Flea Shampoo;399;0;;ml']]
    ]]
  ]}
];

const SERVICES = [
  { id: 'svc-grooming', name: 'Grooming at Home', price: 999, from: true, badge: 'AT HOME', icon: 'brush', desc: 'Bath, blow-dry, brushing, nail trim and ear cleaning, done in your living room.' },
  { id: 'svc-vet', name: 'Vet Visit at Home', price: 699, from: false, badge: 'AT HOME', icon: 'plus', desc: 'A qualified vet checks your pet at home and talks you through any next steps.' },
  { id: 'svc-spa', name: 'Full Spa Day', price: 1799, from: true, badge: 'IN STORE', icon: 'brush', desc: 'Our longest session: bath, coat treatment, styling, paw balm and a treat to go home with.' },
  { id: 'svc-haircut', name: 'Breed Haircut', price: 1299, from: true, badge: 'IN STORE', icon: 'brush', desc: 'Breed-standard trims by trained groomers, booked to your pet\'s coat.' },
  { id: 'svc-vaccine', name: 'Vaccination at Home', price: 899, from: true, badge: 'AT HOME', icon: 'plus', desc: 'Core and booster shots with a reminder before the next one is due.' },
  { id: 'svc-train', name: 'Puppy Training, 4 Sessions', price: 3999, from: false, badge: 'AT HOME', icon: 'cone', desc: 'Sit, stay, leash manners and toilet training in four home visits.' }
];

const GUIDES = [
  { id: 'winter-grooming', title: 'Winter grooming for dogs', pet: 'Dogs', tips: 4, read: 4,
    body: ['Brush more often in winter. A thicker coat mats faster, and mats trap damp close to the skin.', 'Bathe less, and dry fully. Use lukewarm water and dry the coat right down to the skin before your dog goes outside.', 'Check paws after walks. Wipe away grit and moisture, and use a paw balm if pads look dry or cracked.', 'Keep nails short. Dogs walk less on rough ground in winter, so nails grow long and can splay the toes.'] },
  { id: 'winter-foods-dogs', title: 'Warming foods for dogs this winter', pet: 'Dogs', tips: 6, read: 5,
    body: ['A little bone broth over dry food adds warmth and water.', 'Cooked pumpkin and sweet potato are gentle on the tummy and high in fibre.', 'Plain boiled eggs add protein for active dogs.', 'Warm, never hot: test the food on your wrist first.', 'Cut back slightly if walks get shorter, so weight stays steady.', 'Ask your vet before adding supplements.'] },
  { id: 'cat-winter-care', title: 'Keeping cats cosy in winter', pet: 'Cats', tips: 5, read: 4,
    body: ['Give them a warm perch. A bed by a sunny window is the favourite spot in most homes.', 'Keep water fresh and unfrozen. Cats drink less in winter, so a fountain helps.', 'Brush to cut hairballs. Indoor cats groom more when they are bored.', 'Play every day. Short sessions with a wand keep weight in check.', 'Check heaters. Cats curl up close to them, so keep a safe gap.'] },
  { id: 'cat-winter-foods', title: 'What to feed cats when it gets cold', pet: 'Cats', tips: 4, read: 3,
    body: ['Wet food adds water to their day.', 'Warm wet food slightly to bring out the smell.', 'Keep portions steady for indoor cats who move less.', 'Fresh, plain cooked fish or chicken makes a good occasional topper.'] },
  { id: 'first-week-puppy', title: 'Your puppy\'s first week at home', pet: 'Puppies', tips: 7, read: 6,
    body: ['Set up one quiet sleeping spot before they arrive.', 'Keep the same food they ate before for the first week.', 'Take them out after every meal, nap and play session.', 'Short training sessions work best, five minutes at a time.', 'Book the first vet check in the first few days.', 'Puppy-proof cables, shoes and plants.', 'Let them rest: puppies sleep up to 18 hours a day.'] },
  { id: 'kitten-checklist', title: 'The new kitten checklist', pet: 'Kittens', tips: 6, read: 5,
    body: ['Litter tray in a quiet corner, away from food.', 'Kitten food, split into four small meals a day.', 'A scratching post near where they sleep.', 'A carrier for vet trips.', 'Soft toys and a wand for daily play.', 'A first vet visit for vaccines and deworming.'] }
];

const STORES = [
  { city: 'Gurugram', area: 'Sample store, Sector 29', hours: '10 AM to 9 PM', spa: true },
  { city: 'New Delhi', area: 'Sample store, Hauz Khas', hours: '10 AM to 9 PM', spa: true },
  { city: 'Noida', area: 'Sample store, Sector 18', hours: '11 AM to 9 PM', spa: false },
  { city: 'Mumbai', area: 'Sample store, Bandra West', hours: '10 AM to 10 PM', spa: true },
  { city: 'Bengaluru', area: 'Sample store, Indiranagar', hours: '10 AM to 9 PM', spa: true },
  { city: 'Pune', area: 'Sample store, Koregaon Park', hours: '10 AM to 9 PM', spa: false },
  { city: 'Hyderabad', area: 'Sample store, Jubilee Hills', hours: '10 AM to 9 PM', spa: true },
  { city: 'Chennai', area: 'Sample store, Anna Nagar', hours: '10 AM to 9 PM', spa: false }
];

const BREEDS = ['German Shepherd', 'Shih Tzu', 'Labrador Retriever', 'Beagle', 'Husky', 'Golden Retriever', 'Pug', 'Indie'];

const FAQS = [
  ['Do you sell pets?', 'No. We never sell animals. If you want to bring a pet home, our adoption page lists rescue partners who can help.'],
  ['How long does delivery take?', 'Most metro orders arrive in 1 to 3 days, and many city pincodes get same-day delivery. Check your pincode on any product page for the exact date.'],
  ['What is your exchange and return policy?', 'Unused items in their original packaging can be returned or exchanged within 7 days of delivery. Food, treats and grooming liquids can be returned only if the seal is unopened.'],
  ['How do I choose the right size?', 'Every clothing, bed and harness page has a size guide. Measure your pet\'s neck, chest and back length, and pick the larger size if you are between two.'],
  ['Which payment methods do you accept?', 'UPI, cards, net banking, wallets and cash on delivery for orders under ₹5,000.'],
  ['Can I personalise products?', 'Yes. Collars, tags, beds and sweatshirts marked Personalised can carry your pet\'s name. Personalised items take 3 to 5 extra days.'],
  ['Do you groom at home?', 'Yes. Book Grooming at Home or a Vet Visit at Home from the Spa & Vet page and pick a time slot that suits you.'],
  ['Can I bring my pet to the store?', 'Always. Pets on a leash or in a carrier are welcome in every store.']
];
