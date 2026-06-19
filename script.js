/* =====================================================================
   KNOW YOUR FAST FOOD — script.js
   Data layer, scoring engine, rendering, and interactivity.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. RAW FOOD DATA (50 items)
   profile: 'junk' | 'balanced' | 'healthy' — drives auto-scoring
--------------------------------------------------------------------- */
const RAW_FOODS = [
{name:"Classic Cheeseburger",emoji:"🍔",cat:"Burgers",cuisine:"American",profile:"junk",popular:true,trending:true,
 serving:"1 burger (220g)",prep:"Grilled beef patty, pan-toasted bun",time:"12 min",
 desc:"A double-decker classic — seared beef patty, melted cheddar, and a soft bun stacked with the works.",
 cal:540,protein:28,carbs:38,fat:30,satFat:13,sugar:7,sodium:980,fiber:2,chol:90,
 vitamins:["B12","Niacin"],minerals:["Iron","Zinc"],
 ingredients:[["Beef patty","120g","Primary protein"],["Cheddar cheese","30g","Flavor & richness"],["Burger bun","70g","Carbohydrate base"],["Lettuce","10g","Crunch & freshness"],["Tomato slice","15g","Moisture & flavor"],["Ketchup","15g","Sweet-tangy sauce"],["Mustard","5g","Tang"],["Pickles","10g","Acidity"]],
 preservatives:["Sodium Benzoate"],colors:["Caramel Color (bun)"],flavors:["Natural Beef Flavoring"],additives:["Sodium Nitrite"],allergens:["Gluten","Dairy","Sesame"],
 alts:[["Grilled Chicken Burger","Lower saturated fat, similar protein"],["Homemade lean beef burger on whole-wheat bun","Control sodium & oil"],["Veggie Burger","Plant protein, more fiber"]]},

{name:"Double Bacon Burger",emoji:"🥓",cat:"Burgers",cuisine:"American",profile:"junk",popular:true,
 serving:"1 burger (310g)",prep:"Double-grilled patties with crispy bacon",time:"15 min",
 desc:"Two beef patties, crisp bacon strips, double cheese — an indulgent stack for serious cravings.",
 cal:830,protein:46,carbs:40,fat:52,satFat:21,sugar:8,sodium:1450,fiber:2,chol:150,
 vitamins:["B12","Niacin"],minerals:["Iron","Zinc","Phosphorus"],
 ingredients:[["Beef patty x2","220g","Protein"],["Bacon strips","30g","Smoky flavor"],["Cheese slices x2","40g","Richness"],["Bun","75g","Base"],["BBQ sauce","20g","Sweetness"]],
 preservatives:["Sodium Nitrite","Sodium Benzoate"],colors:["Caramel Color"],flavors:["Smoke Flavoring"],additives:["MSG","Sodium Nitrate"],allergens:["Gluten","Dairy"],
 alts:[["Grilled Chicken Burger","Far less saturated fat"],["Single-patty burger, no bacon","Cuts sodium roughly in half"],["Turkey burger","Leaner protein"]]},

{name:"Veggie Burger",emoji:"🥬",cat:"Burgers",cuisine:"American",profile:"healthy",
 serving:"1 burger (200g)",prep:"Grilled black-bean & vegetable patty",time:"10 min",
 desc:"A hearty black-bean and vegetable patty with whole-grain bun and fresh toppings.",
 cal:380,protein:16,carbs:48,fat:12,satFat:2,sugar:6,sodium:520,fiber:9,chol:0,
 vitamins:["Vitamin C","Folate"],minerals:["Iron","Magnesium"],
 ingredients:[["Black bean patty","130g","Plant protein"],["Whole-grain bun","65g","Fiber-rich base"],["Lettuce","10g","Freshness"],["Avocado","20g","Healthy fat"],["Tomato","15g","Vitamin C"]],
 preservatives:[],colors:[],flavors:["Natural Spice Blend"],additives:[],allergens:["Gluten"],
 alts:[["Homemade lentil patty","Even lower sodium"],["Grilled portobello burger","Lower calorie"]]},

{name:"Grilled Chicken Burger",emoji:"🍗",cat:"Burgers",cuisine:"American",profile:"balanced",popular:true,
 serving:"1 burger (230g)",prep:"Flame-grilled chicken breast on a bun",time:"12 min",
 desc:"Lean grilled chicken breast with lettuce, tomato and a light herb mayo.",
 cal:430,protein:34,carbs:38,fat:16,satFat:3,sugar:6,sodium:760,fiber:3,chol:75,
 vitamins:["B6","Niacin"],minerals:["Phosphorus","Selenium"],
 ingredients:[["Chicken breast","140g","Lean protein"],["Bun","65g","Base"],["Lettuce","10g","Crunch"],["Light mayo","12g","Moisture"],["Tomato","15g","Flavor"]],
 preservatives:["Potassium Sorbate"],colors:[],flavors:["Natural Chicken Flavoring"],additives:[],allergens:["Gluten","Egg"],
 alts:[["Grilled chicken salad wrap","Lower carbs"],["Homemade grilled chicken on lettuce bun","Cuts sodium"]]},

{name:"Margherita Pizza",emoji:"🍕",cat:"Pizza",cuisine:"Italian",profile:"balanced",popular:true,trending:true,
 serving:"2 slices (200g)",prep:"Wood-fired, thin crust",time:"18 min",
 desc:"Classic San Marzano tomato sauce, fresh mozzarella and basil on a thin, wood-fired crust.",
 cal:540,protein:22,carbs:62,fat:20,satFat:9,sugar:6,sodium:980,fiber:4,chol:40,
 vitamins:["Vitamin A","Vitamin C"],minerals:["Calcium"],
 ingredients:[["Pizza dough","150g","Carbohydrate base"],["Tomato sauce","50g","Flavor & acidity"],["Mozzarella","60g","Protein & calcium"],["Basil","2g","Aroma"],["Olive oil","8g","Richness"]],
 preservatives:["Calcium Propionate (dough)"],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Homemade thin-crust veggie pizza","Lower sodium, more fiber"],["Cauliflower-crust margherita","Fewer carbs"]]},

{name:"Pepperoni Pizza",emoji:"🍕",cat:"Pizza",cuisine:"Italian-American",profile:"junk",popular:true,trending:true,
 serving:"2 slices (220g)",prep:"Baked deep-pan crust",time:"20 min",
 desc:"Loaded with spicy pepperoni and a double layer of mozzarella on a buttery crust.",
 cal:680,protein:28,carbs:64,fat:34,satFat:14,sugar:7,sodium:1480,fiber:3,chol:65,
 vitamins:["Vitamin A"],minerals:["Calcium","Sodium"],
 ingredients:[["Pizza dough","160g","Base"],["Tomato sauce","45g","Flavor"],["Mozzarella","70g","Richness"],["Pepperoni","45g","Savory protein"],["Butter glaze","8g","Crust shine"]],
 preservatives:["Sodium Nitrite","BHA"],colors:["Paprika Extract"],flavors:["Smoke Flavoring"],additives:["MSG"],allergens:["Gluten","Dairy"],
 alts:[["Margherita Pizza","Far less sodium & saturated fat"],["Turkey-pepperoni homemade pizza","Lower fat"]]},

{name:"BBQ Chicken Pizza",emoji:"🍕",cat:"Pizza",cuisine:"American",profile:"junk",
 serving:"2 slices (230g)",prep:"Baked with BBQ glaze",time:"20 min",
 desc:"Smoky BBQ sauce, grilled chicken chunks, red onion and a double-cheese blend.",
 cal:610,protein:30,carbs:68,fat:24,satFat:10,sugar:18,sodium:1180,fiber:3,chol:70,
 vitamins:["Vitamin A","B6"],minerals:["Calcium"],
 ingredients:[["Pizza dough","160g","Base"],["BBQ sauce","40g","Sweet-smoky flavor"],["Grilled chicken","60g","Protein"],["Cheese blend","65g","Richness"],["Red onion","15g","Sharpness"]],
 preservatives:["Potassium Sorbate"],colors:["Caramel Color"],flavors:["Smoke Flavoring"],additives:["High-Fructose Corn Syrup"],allergens:["Gluten","Dairy"],
 alts:[["Homemade BBQ chicken flatbread","Less added sugar"],["Margherita Pizza","Lower sugar & sodium"]]},

{name:"Homemade Veggie Pizza",emoji:"🥦",cat:"Pizza",cuisine:"Italian",profile:"healthy",
 serving:"2 slices (210g)",prep:"Whole-wheat crust, oven-baked",time:"22 min",
 desc:"Whole-wheat crust piled with bell peppers, mushrooms, spinach and light cheese.",
 cal:420,protein:18,carbs:56,fat:13,satFat:5,sugar:6,sodium:520,fiber:8,chol:25,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Iron","Magnesium"],
 ingredients:[["Whole-wheat dough","150g","Fiber-rich base"],["Tomato sauce","45g","Flavor"],["Part-skim mozzarella","45g","Protein"],["Bell peppers","25g","Vitamin C"],["Mushrooms","20g","Umami"],["Spinach","15g","Iron"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Cauliflower-crust veggie pizza","Even lower carbs"]]},

{name:"French Fries",emoji:"🍟",cat:"Snacks",cuisine:"American",profile:"junk",popular:true,trending:true,
 serving:"Medium (115g)",prep:"Deep-fried in vegetable oil",time:"6 min",
 desc:"Golden, crispy-edged fries, double-fried for maximum crunch and salted hot.",
 cal:365,protein:4,carbs:48,fat:17,satFat:3,sugar:0,sodium:380,fiber:4,chol:0,
 vitamins:["Vitamin C"],minerals:["Potassium"],
 ingredients:[["Potatoes","150g","Carbohydrate base"],["Vegetable oil","20g","Frying medium"],["Salt","2g","Seasoning"],["Dextrose coating","3g","Crisping agent"]],
 preservatives:["Sodium Acid Pyrophosphate"],colors:[],flavors:[],additives:["Dimethylpolysiloxane (anti-foaming)"],allergens:[],
 alts:[["Baked Sweet Potato Fries","More fiber & vitamin A, less fat"],["Air-fried potato wedges","Far less oil"]]},

{name:"Baked Sweet Potato Fries",emoji:"🍠",cat:"Snacks",cuisine:"American",profile:"healthy",
 serving:"Medium (115g)",prep:"Oven-baked, lightly oiled",time:"25 min",
 desc:"Sweet potato wedges tossed in a touch of olive oil and oven-roasted until caramelized.",
 cal:220,protein:3,carbs:38,fat:6,satFat:1,sugar:8,sodium:190,fiber:6,chol:0,
 vitamins:["Vitamin A","Vitamin C"],minerals:["Potassium"],
 ingredients:[["Sweet potatoes","160g","Carbohydrate base & beta-carotene"],["Olive oil","8g","Healthy fat"],["Sea salt","1g","Seasoning"],["Paprika","1g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:[],
 alts:[]},

{name:"Onion Rings",emoji:"🧅",cat:"Snacks",cuisine:"American",profile:"junk",
 serving:"8 rings (110g)",prep:"Battered & deep-fried",time:"8 min",
 desc:"Thick onion slices in a crunchy beer-batter coating, fried until golden.",
 cal:410,protein:5,carbs:45,fat:23,satFat:4,sugar:5,sodium:520,fiber:3,chol:5,
 vitamins:["Vitamin C"],minerals:["Calcium"],
 ingredients:[["Onion","90g","Core ingredient"],["Batter mix","60g","Crunch coating"],["Vegetable oil","25g","Frying medium"],["Salt","2g","Seasoning"]],
 preservatives:["Sodium Bisulfite"],colors:["Annatto Extract"],flavors:[],additives:["Leavening agents"],allergens:["Gluten","Egg"],
 alts:[["Air-fried onion rings","Far less oil"],["Roasted onion wedges","No batter"]]},

{name:"Fried Chicken Bucket",emoji:"🍗",cat:"Fried Chicken",cuisine:"American",profile:"junk",popular:true,trending:true,
 serving:"2 pieces (250g)",prep:"Pressure-fried, breaded",time:"15 min",
 desc:"Crispy, deeply seasoned breading over juicy fried chicken pieces.",
 cal:680,protein:38,carbs:30,fat:44,satFat:11,sugar:1,sodium:1350,fiber:1,chol:140,
 vitamins:["B6","Niacin"],minerals:["Phosphorus","Iron"],
 ingredients:[["Chicken pieces","180g","Protein"],["Seasoned flour breading","50g","Crunch"],["Frying oil","30g","Cooking medium"],["Spice blend","5g","Flavor"]],
 preservatives:["TBHQ"],colors:["Paprika Extract"],flavors:["Natural & Artificial Flavoring"],additives:["MSG","Sodium Phosphate"],allergens:["Gluten","Egg"],
 alts:[["Grilled Chicken Breast","Far less fat & sodium"],["Oven-baked breaded chicken","Less oil absorption"]]},

{name:"Grilled Chicken Breast",emoji:"🍗",cat:"Fried Chicken",cuisine:"American",profile:"healthy",
 serving:"1 breast (170g)",prep:"Grilled, lightly seasoned",time:"14 min",
 desc:"Plain, flame-grilled chicken breast — high protein, minimal added fat.",
 cal:280,protein:48,carbs:1,fat:8,satFat:2,sugar:0,sodium:380,fiber:0,chol:135,
 vitamins:["B6","Niacin"],minerals:["Phosphorus","Selenium"],
 ingredients:[["Chicken breast","170g","Lean protein"],["Olive oil","5g","Light fat"],["Herbs & black pepper","2g","Flavor"],["Salt","1g","Seasoning"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:[],
 alts:[]},

{name:"Chicken Nuggets",emoji:"🍗",cat:"Fried Chicken",cuisine:"American",profile:"junk",popular:true,
 serving:"6 pieces (110g)",prep:"Breaded & deep-fried",time:"8 min",
 desc:"Bite-sized breaded chicken pieces, deep-fried to a crisp golden shell.",
 cal:330,protein:16,carbs:21,fat:21,satFat:4,sugar:1,sodium:600,fiber:1,chol:45,
 vitamins:["Niacin"],minerals:["Phosphorus"],
 ingredients:[["Chicken (formed)","70g","Protein"],["Breading","30g","Crunch coating"],["Frying oil","15g","Cooking medium"]],
 preservatives:["TBHQ","Sodium Tripolyphosphate"],colors:[],flavors:["Natural Flavoring"],additives:["Sodium Phosphate"],allergens:["Gluten"],
 alts:[["Grilled Chicken Breast","Whole-muscle protein, less fat"],["Homemade baked chicken tenders","Less sodium"]]},

{name:"Hot Dog",emoji:"🌭",cat:"Sandwiches",cuisine:"American",profile:"junk",popular:true,
 serving:"1 hot dog (130g)",prep:"Boiled/grilled sausage in a bun",time:"7 min",
 desc:"A classic all-beef sausage in a soft bun with mustard and relish.",
 cal:340,protein:13,carbs:28,fat:19,satFat:7,sugar:6,sodium:870,fiber:1,chol:35,
 vitamins:["B12"],minerals:["Iron"],
 ingredients:[["Beef sausage","70g","Protein"],["Bun","50g","Base"],["Mustard","8g","Tang"],["Relish","8g","Sweetness"]],
 preservatives:["Sodium Nitrite"],colors:["Red 40 (relish)"],flavors:["Smoke Flavoring"],additives:["Sodium Erythorbate"],allergens:["Gluten"],
 alts:[["Turkey hot dog","Lower saturated fat"],["Grilled chicken sausage wrap","Leaner protein"]]},

{name:"Club Sandwich",emoji:"🥪",cat:"Sandwiches",cuisine:"American",profile:"balanced",popular:true,
 serving:"1 sandwich (260g)",prep:"Triple-decker toasted bread",time:"10 min",
 desc:"Triple-stacked toasted bread with turkey, bacon, lettuce, tomato and mayo.",
 cal:520,protein:30,carbs:42,fat:25,satFat:7,sugar:5,sodium:1100,fiber:3,chol:70,
 vitamins:["Vitamin A","B12"],minerals:["Iron"],
 ingredients:[["Bread (3 slices)","90g","Base"],["Turkey breast","60g","Lean protein"],["Bacon","15g","Flavor"],["Mayo","20g","Moisture"],["Lettuce & tomato","30g","Freshness"]],
 preservatives:["Calcium Propionate"],colors:[],flavors:[],additives:["Sodium Nitrite (bacon)"],allergens:["Gluten","Egg"],
 alts:[["Grilled Veg Sandwich","Lower sodium"],["Open-face turkey sandwich, no bacon","Less saturated fat"]]},

{name:"Grilled Veg Sandwich",emoji:"🥗",cat:"Sandwiches",cuisine:"American",profile:"healthy",
 serving:"1 sandwich (220g)",prep:"Grilled vegetables on whole-grain bread",time:"10 min",
 desc:"Grilled zucchini, peppers and onion with hummus on toasted whole-grain bread.",
 cal:340,protein:13,carbs:46,fat:11,satFat:2,sugar:7,sodium:480,fiber:9,chol:0,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Iron","Magnesium"],
 ingredients:[["Whole-grain bread","80g","Fiber-rich base"],["Hummus","30g","Plant protein & fat"],["Grilled zucchini","40g","Vitamins"],["Grilled peppers","35g","Vitamin C"],["Spinach","10g","Iron"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Sesame"],
 alts:[]},

{name:"Tuna Sandwich",emoji:"🥪",cat:"Sandwiches",cuisine:"American",profile:"balanced",
 serving:"1 sandwich (230g)",prep:"Tuna salad on toasted bread",time:"8 min",
 desc:"Flaked tuna mixed with light mayo, celery and onion on toasted bread.",
 cal:400,protein:28,carbs:36,fat:16,satFat:3,sugar:4,sodium:680,fiber:3,chol:45,
 vitamins:["B12","Vitamin D"],minerals:["Selenium","Omega-3"],
 ingredients:[["Canned tuna","90g","Lean protein & omega-3"],["Bread","70g","Base"],["Light mayo","20g","Moisture"],["Celery","15g","Crunch"],["Onion","10g","Flavor"]],
 preservatives:["Calcium Propionate"],colors:[],flavors:[],additives:[],allergens:["Gluten","Fish","Egg"],
 alts:[["Tuna over greens, no bread","Lower carbs"]]},

{name:"Beef Taco",emoji:"🌮",cat:"Mexican",cuisine:"Mexican",profile:"junk",popular:true,
 serving:"2 tacos (180g)",prep:"Seasoned ground beef in fried shells",time:"10 min",
 desc:"Crispy corn shells filled with seasoned beef, cheese, lettuce and salsa.",
 cal:460,protein:22,carbs:34,fat:26,satFat:10,sugar:3,sodium:760,fiber:4,chol:60,
 vitamins:["Vitamin A"],minerals:["Calcium","Iron"],
 ingredients:[["Ground beef","90g","Protein"],["Taco shells","40g","Base"],["Cheddar cheese","25g","Richness"],["Lettuce & tomato","25g","Freshness"],["Taco seasoning","5g","Flavor"]],
 preservatives:[],colors:["Annatto"],flavors:["Spice Extracts"],additives:["MSG"],allergens:["Dairy","Gluten (shell)"],
 alts:[["Veggie Taco","Plant-based, more fiber"],["Soft corn taco, lean beef, no cheese","Lower fat"]]},

{name:"Veggie Taco",emoji:"🌮",cat:"Mexican",cuisine:"Mexican",profile:"healthy",
 serving:"2 tacos (180g)",prep:"Grilled vegetables & black beans in soft corn tortillas",time:"10 min",
 desc:"Soft corn tortillas filled with grilled peppers, black beans, corn and avocado.",
 cal:340,protein:11,carbs:50,fat:11,satFat:2,sugar:5,sodium:420,fiber:11,chol:0,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Iron","Magnesium"],
 ingredients:[["Corn tortillas","60g","Whole-grain base"],["Black beans","50g","Plant protein & fiber"],["Grilled peppers","30g","Vitamin C"],["Avocado","25g","Healthy fat"],["Lime & cilantro","5g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:[],
 alts:[]},

{name:"Chicken Burrito",emoji:"🌯",cat:"Mexican",cuisine:"Mexican",profile:"balanced",popular:true,
 serving:"1 burrito (320g)",prep:"Grilled chicken, rice and beans wrapped in a flour tortilla",time:"12 min",
 desc:"A hearty wrap of grilled chicken, rice, beans, cheese and salsa.",
 cal:620,protein:36,carbs:70,fat:20,satFat:7,sugar:5,sodium:1180,fiber:8,chol:80,
 vitamins:["Vitamin A","B6"],minerals:["Iron","Calcium"],
 ingredients:[["Flour tortilla","90g","Base"],["Grilled chicken","100g","Protein"],["Rice","60g","Carbohydrate"],["Black beans","40g","Fiber"],["Cheese","30g","Richness"],["Salsa","20g","Flavor"]],
 preservatives:["Calcium Propionate"],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Bean Burrito Bowl","Lower sodium, no tortilla"],["Lettuce-wrapped burrito","Fewer carbs"]]},

{name:"Bean Burrito Bowl",emoji:"🥣",cat:"Mexican",cuisine:"Mexican",profile:"healthy",
 serving:"1 bowl (350g)",prep:"Brown rice, beans and vegetables, no tortilla",time:"12 min",
 desc:"Brown rice, black beans, grilled vegetables and avocado in a fiber-packed bowl.",
 cal:430,protein:17,carbs:62,fat:13,satFat:2,sugar:5,sodium:520,fiber:14,chol:0,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Iron","Magnesium","Potassium"],
 ingredients:[["Brown rice","90g","Whole-grain carbohydrate"],["Black beans","70g","Plant protein & fiber"],["Grilled peppers & corn","60g","Vitamins"],["Avocado","30g","Healthy fat"],["Lime dressing","10g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:[],
 alts:[]},

{name:"Loaded Nachos",emoji:"🧀",cat:"Mexican",cuisine:"Mexican",profile:"junk",trending:true,
 serving:"Sharing plate (300g)",prep:"Tortilla chips loaded with cheese & toppings",time:"12 min",
 desc:"Crisp tortilla chips smothered in melted cheese, jalapeños, sour cream and beef.",
 cal:780,protein:26,carbs:62,fat:48,satFat:18,sugar:4,sodium:1320,fiber:6,chol:85,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Tortilla chips","100g","Base"],["Cheese sauce","60g","Richness"],["Ground beef","60g","Protein"],["Sour cream","30g","Creaminess"],["Jalapeños","15g","Heat"],["Guacamole","30g","Healthy fat"]],
 preservatives:["Sodium Benzoate"],colors:["Yellow 5"],flavors:["Cheese Flavoring"],additives:["Sodium Phosphate"],allergens:["Dairy","Gluten"],
 alts:[["Baked chips with salsa & guacamole","Far less fat"],["Veggie nachos, light cheese","Lower calories"]]},

{name:"Quesadilla",emoji:"🫓",cat:"Mexican",cuisine:"Mexican",profile:"junk",
 serving:"1 quesadilla (200g)",prep:"Grilled flour tortilla folded with melted cheese",time:"8 min",
 desc:"A crisp, pan-grilled tortilla folded around melted cheese and seasoned chicken.",
 cal:560,protein:28,carbs:42,fat:32,satFat:15,sugar:3,sodium:1020,fiber:3,chol:75,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Flour tortilla","90g","Base"],["Cheese blend","70g","Richness"],["Chicken","60g","Protein"],["Butter","10g","Cooking fat"]],
 preservatives:["Calcium Propionate"],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Whole-wheat quesadilla, light cheese","Lower saturated fat"]]},

{name:"Spaghetti Bolognese",emoji:"🍝",cat:"Pasta",cuisine:"Italian",profile:"balanced",popular:true,
 serving:"1 plate (350g)",prep:"Slow-simmered meat sauce over pasta",time:"35 min",
 desc:"Al dente spaghetti tossed with a rich, slow-cooked tomato and beef ragù.",
 cal:560,protein:28,carbs:68,fat:18,satFat:6,sugar:9,sodium:680,fiber:5,chol:55,
 vitamins:["Vitamin A","Vitamin C"],minerals:["Iron"],
 ingredients:[["Spaghetti","100g","Carbohydrate base"],["Ground beef","100g","Protein"],["Tomato sauce","120g","Flavor base"],["Onion & garlic","20g","Aromatics"],["Parmesan","10g","Richness"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Whole Wheat Pasta Primavera","More fiber, less fat"],["Zucchini noodle bolognese","Lower carbs"]]},

{name:"Fettuccine Alfredo",emoji:"🍝",cat:"Pasta",cuisine:"Italian",profile:"junk",
 serving:"1 plate (340g)",prep:"Pasta tossed in butter-cream sauce",time:"18 min",
 desc:"Silky fettuccine coated in a rich butter, cream and parmesan sauce.",
 cal:790,protein:22,carbs:66,fat:46,satFat:26,sugar:4,sodium:920,fiber:3,chol:130,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Fettuccine","110g","Base"],["Heavy cream","100g","Richness"],["Butter","30g","Fat"],["Parmesan","30g","Flavor"],["Garlic","5g","Aromatics"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Whole Wheat Pasta Primavera","Far less saturated fat"],["Light alfredo with milk + cornstarch base","Lower fat"]]},

{name:"Whole Wheat Pasta Primavera",emoji:"🍝",cat:"Pasta",cuisine:"Italian",profile:"healthy",
 serving:"1 plate (320g)",prep:"Whole wheat pasta tossed with sautéed vegetables",time:"20 min",
 desc:"Whole wheat pasta with seasonal vegetables in a light olive oil and herb sauce.",
 cal:420,protein:16,carbs:64,fat:11,satFat:2,sugar:7,sodium:380,fiber:9,chol:0,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Magnesium","Iron"],
 ingredients:[["Whole wheat pasta","100g","Fiber-rich base"],["Zucchini & bell pepper","80g","Vitamins"],["Cherry tomatoes","50g","Vitamin C"],["Olive oil","12g","Healthy fat"],["Basil & garlic","5g","Aromatics"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten"],
 alts:[]},

{name:"Chicken Ramen",emoji:"🍜",cat:"Asian",cuisine:"Japanese",profile:"balanced",trending:true,
 serving:"1 bowl (450g)",prep:"Simmered broth with noodles and toppings",time:"25 min",
 desc:"Savory chicken broth, wheat noodles, soft egg, scallions and chicken slices.",
 cal:520,protein:28,carbs:64,fat:15,satFat:4,sugar:4,sodium:1580,fiber:3,chol:120,
 vitamins:["B12","Vitamin A"],minerals:["Iron"],
 ingredients:[["Ramen noodles","120g","Carbohydrate base"],["Chicken broth","350ml","Flavor base"],["Chicken slices","80g","Protein"],["Soft-boiled egg","50g","Protein"],["Scallions & nori","10g","Garnish"]],
 preservatives:[],colors:[],flavors:["Umami Seasoning"],additives:["MSG","Disodium Inosinate"],allergens:["Gluten","Egg"],
 alts:[["Vegetable Stir Fry","Lower sodium"],["Low-sodium broth ramen","Cuts sodium significantly"]]},

{name:"Vegetable Stir Fry",emoji:"🥦",cat:"Asian",cuisine:"Chinese",profile:"healthy",
 serving:"1 plate (300g)",prep:"Wok-tossed vegetables in light soy-garlic sauce",time:"10 min",
 desc:"Crisp seasonal vegetables wok-tossed quickly in a light garlic-ginger soy sauce.",
 cal:260,protein:9,carbs:32,fat:9,satFat:1,sugar:8,sodium:520,fiber:8,chol:0,
 vitamins:["Vitamin A","Vitamin C","Vitamin K"],minerals:["Iron","Potassium"],
 ingredients:[["Mixed vegetables","220g","Vitamins & fiber"],["Soy sauce","15g","Umami"],["Garlic & ginger","8g","Aromatics"],["Sesame oil","8g","Healthy fat"],["Cornstarch slurry","5g","Thickener"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Soy","Sesame"],
 alts:[]},

{name:"Fried Rice",emoji:"🍚",cat:"Asian",cuisine:"Chinese",profile:"junk",popular:true,
 serving:"1 plate (300g)",prep:"Wok-fried rice with egg and soy sauce",time:"12 min",
 desc:"Day-old rice wok-fried with egg, peas, carrots and a generous splash of soy sauce.",
 cal:540,protein:14,carbs:78,fat:18,satFat:4,sugar:3,sodium:1240,fiber:3,chol:95,
 vitamins:["Vitamin A"],minerals:["Iron"],
 ingredients:[["Cooked rice","220g","Carbohydrate base"],["Egg","50g","Protein"],["Soy sauce","20g","Flavor"],["Vegetable oil","20g","Cooking fat"],["Peas & carrots","30g","Vitamins"]],
 preservatives:[],colors:[],flavors:[],additives:["MSG"],allergens:["Egg","Soy"],
 alts:[["Vegetable Stir Fry","Lower sodium & calories"],["Brown rice stir-fry, light oil","More fiber"]]},

{name:"Pad Thai",emoji:"🍜",cat:"Asian",cuisine:"Thai",profile:"balanced",trending:true,
 serving:"1 plate (350g)",prep:"Stir-fried rice noodles with tamarind sauce",time:"15 min",
 desc:"Stir-fried rice noodles in a tangy tamarind sauce with shrimp, egg and peanuts.",
 cal:580,protein:24,carbs:74,fat:20,satFat:4,sugar:14,sodium:1080,fiber:4,chol:140,
 vitamins:["Vitamin C","B12"],minerals:["Iron"],
 ingredients:[["Rice noodles","120g","Carbohydrate base"],["Shrimp","80g","Lean protein"],["Egg","40g","Protein"],["Tamarind sauce","30g","Sweet-tangy flavor"],["Peanuts","15g","Crunch & fat"],["Bean sprouts","20g","Freshness"]],
 preservatives:["Sodium Metabisulfite"],colors:[],flavors:["Fish Sauce Extract"],additives:[],allergens:["Shellfish","Egg","Peanuts","Fish"],
 alts:[["Vegetable Stir Fry","Lower sugar & sodium"],["Pad thai with extra vegetables, less sauce","Lower sugar"]]},

{name:"Sushi Salmon Roll",emoji:"🍣",cat:"Asian",cuisine:"Japanese",profile:"healthy",
 serving:"8 pieces (220g)",prep:"Hand-rolled sushi rice with raw salmon",time:"15 min",
 desc:"Vinegared rice rolled with fresh salmon, avocado and cucumber, wrapped in nori.",
 cal:360,protein:18,carbs:52,fat:9,satFat:2,sugar:6,sodium:540,fiber:3,chol:30,
 vitamins:["Vitamin D","B12"],minerals:["Omega-3","Iodine"],
 ingredients:[["Sushi rice","140g","Carbohydrate base"],["Salmon","60g","Protein & omega-3"],["Nori seaweed","5g","Iodine"],["Avocado","20g","Healthy fat"],["Cucumber","15g","Freshness"],["Soy sauce (side)","10g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Fish","Soy"],
 alts:[]},

{name:"Chicken Shawarma Wrap",emoji:"🌯",cat:"Middle Eastern",cuisine:"Middle Eastern",profile:"balanced",popular:true,
 serving:"1 wrap (280g)",prep:"Spit-roasted chicken wrapped in flatbread",time:"15 min",
 desc:"Marinated spit-roasted chicken with garlic sauce, pickles and slaw in warm flatbread.",
 cal:560,protein:34,carbs:50,fat:24,satFat:6,sugar:4,sodium:980,fiber:4,chol:85,
 vitamins:["B6","Vitamin C"],minerals:["Iron"],
 ingredients:[["Flatbread","80g","Base"],["Chicken","110g","Protein"],["Garlic sauce","25g","Richness"],["Pickles","15g","Acidity"],["Cabbage slaw","30g","Crunch"]],
 preservatives:[],colors:[],flavors:["Spice Blend"],additives:[],allergens:["Gluten","Egg"],
 alts:[["Falafel Wrap","Plant-based, more fiber"],["Shawarma salad bowl, no bread","Fewer carbs"]]},

{name:"Falafel Wrap",emoji:"🧆",cat:"Middle Eastern",cuisine:"Middle Eastern",profile:"healthy",
 serving:"1 wrap (260g)",prep:"Fried chickpea patties wrapped in flatbread",time:"15 min",
 desc:"Crisp chickpea falafel with tahini, pickled vegetables and herbs in flatbread.",
 cal:480,protein:16,carbs:58,fat:20,satFat:3,sugar:5,sodium:640,fiber:11,chol:0,
 vitamins:["Vitamin C","Folate"],minerals:["Iron","Magnesium"],
 ingredients:[["Flatbread","75g","Base"],["Falafel (chickpea)","100g","Plant protein & fiber"],["Tahini sauce","25g","Healthy fat"],["Pickled vegetables","25g","Acidity"],["Lettuce & tomato","20g","Freshness"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Sesame"],
 alts:[]},

{name:"Beef Kebab",emoji:"🍢",cat:"Middle Eastern",cuisine:"Middle Eastern",profile:"balanced",
 serving:"2 skewers (220g)",prep:"Char-grilled spiced ground beef skewers",time:"15 min",
 desc:"Char-grilled spiced beef skewers served with grilled vegetables and flatbread.",
 cal:480,protein:32,carbs:30,fat:25,satFat:9,sugar:3,sodium:680,fiber:3,chol:90,
 vitamins:["B12","Niacin"],minerals:["Iron","Zinc"],
 ingredients:[["Ground beef","150g","Protein"],["Spice blend","6g","Flavor"],["Flatbread","50g","Base"],["Grilled onion & pepper","40g","Vitamins"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten"],
 alts:[["Chicken kebab","Leaner protein"],["Veg-heavy kebab plate, less bread","Fewer carbs"]]},

{name:"Caesar Salad",emoji:"🥗",cat:"Salads",cuisine:"American",profile:"balanced",popular:true,
 serving:"1 bowl (260g)",prep:"Tossed romaine with creamy dressing",time:"8 min",
 desc:"Crisp romaine, parmesan and croutons tossed in a rich, garlicky Caesar dressing.",
 cal:420,protein:16,carbs:18,fat:32,satFat:7,sugar:3,sodium:880,fiber:3,chol:35,
 vitamins:["Vitamin A","Vitamin K"],minerals:["Calcium"],
 ingredients:[["Romaine lettuce","150g","Base & fiber"],["Caesar dressing","45g","Richness"],["Parmesan","20g","Flavor"],["Croutons","25g","Crunch"],["Grilled chicken (opt.)","60g","Protein"]],
 preservatives:["Calcium Disodium EDTA"],colors:[],flavors:["Anchovy Extract"],additives:[],allergens:["Dairy","Gluten","Fish","Egg"],
 alts:[["Greek Salad","Lower fat, dairy-light dressing"],["Caesar salad, dressing on the side","Cuts calories notably"]]},

{name:"Greek Salad",emoji:"🥙",cat:"Salads",cuisine:"Greek",profile:"healthy",popular:true,
 serving:"1 bowl (280g)",prep:"Tossed vegetables with feta and olive oil",time:"8 min",
 desc:"Cucumber, tomato, olives and feta tossed in extra-virgin olive oil and oregano.",
 cal:300,protein:9,carbs:14,fat:24,satFat:7,sugar:7,sodium:640,fiber:4,chol:25,
 vitamins:["Vitamin C","Vitamin K"],minerals:["Calcium"],
 ingredients:[["Cucumber & tomato","150g","Vitamins & water content"],["Feta cheese","45g","Protein & calcium"],["Kalamata olives","20g","Healthy fat"],["Extra-virgin olive oil","15g","Healthy fat"],["Oregano","1g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Dairy"],
 alts:[]},

{name:"Quinoa Power Bowl",emoji:"🥗",cat:"Salads",cuisine:"Global",profile:"healthy",trending:true,
 serving:"1 bowl (320g)",prep:"Quinoa with roasted vegetables and chickpeas",time:"20 min",
 desc:"Fluffy quinoa with roasted vegetables, chickpeas, avocado and lemon-tahini dressing.",
 cal:460,protein:17,carbs:58,fat:18,satFat:3,sugar:6,sodium:380,fiber:13,chol:0,
 vitamins:["Vitamin A","Vitamin C","Folate"],minerals:["Iron","Magnesium","Potassium"],
 ingredients:[["Quinoa","90g","Complete plant protein"],["Roasted vegetables","100g","Vitamins"],["Chickpeas","60g","Fiber & protein"],["Avocado","30g","Healthy fat"],["Lemon-tahini dressing","20g","Flavor"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Sesame"],
 alts:[]},

{name:"Avocado Toast",emoji:"🥑",cat:"Breakfast",cuisine:"American",profile:"healthy",popular:true,
 serving:"2 slices (200g)",prep:"Mashed avocado on toasted sourdough",time:"6 min",
 desc:"Creamy mashed avocado on toasted sourdough with chili flakes and a poached egg.",
 cal:380,protein:14,carbs:36,fat:21,satFat:4,sugar:3,sodium:420,fiber:9,chol:185,
 vitamins:["Vitamin E","Folate"],minerals:["Potassium"],
 ingredients:[["Sourdough bread","80g","Base"],["Avocado","100g","Healthy fat & fiber"],["Poached egg","50g","Protein"],["Chili flakes","1g","Flavor"],["Lemon juice","5g","Brightness"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Gluten","Egg"],
 alts:[]},

{name:"Oatmeal with Berries",emoji:"🥣",cat:"Breakfast",cuisine:"American",profile:"healthy",
 serving:"1 bowl (280g)",prep:"Rolled oats simmered with milk, topped with berries",time:"8 min",
 desc:"Creamy rolled oats simmered in milk, topped with fresh berries and a drizzle of honey.",
 cal:320,protein:12,carbs:54,fat:7,satFat:2,sugar:14,sodium:120,fiber:8,chol:10,
 vitamins:["Vitamin C","Vitamin B1"],minerals:["Calcium","Iron"],
 ingredients:[["Rolled oats","60g","Whole-grain carbohydrate"],["Milk","180ml","Protein & calcium"],["Mixed berries","60g","Antioxidants"],["Honey","10g","Sweetness"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Dairy","Gluten (trace)"],
 alts:[]},

{name:"Pancakes with Syrup",emoji:"🥞",cat:"Breakfast",cuisine:"American",profile:"junk",popular:true,
 serving:"3 pancakes (220g)",prep:"Griddle-cooked batter, topped with syrup",time:"12 min",
 desc:"Fluffy buttermilk pancakes stacked high and drenched in maple-flavored syrup.",
 cal:560,protein:10,carbs:92,fat:16,satFat:6,sugar:46,sodium:680,fiber:2,chol:55,
 vitamins:["Vitamin B1"],minerals:["Calcium"],
 ingredients:[["Pancake batter","180g","Carbohydrate base"],["Butter","15g","Richness"],["Maple-flavored syrup","60g","Sweetness"],["Powdered sugar","5g","Garnish"]],
 preservatives:["Sodium Acid Pyrophosphate"],colors:["Caramel Color"],flavors:["Artificial Maple Flavoring"],additives:["High-Fructose Corn Syrup"],allergens:["Gluten","Dairy","Egg"],
 alts:[["Oatmeal with Berries","Far less added sugar"],["Whole-grain pancakes, fresh fruit topping","Cuts sugar significantly"]]},

{name:"Belgian Waffles",emoji:"🧇",cat:"Breakfast",cuisine:"Belgian",profile:"junk",
 serving:"1 waffle (200g)",prep:"Iron-pressed batter, topped with cream",time:"10 min",
 desc:"Deep-pocketed waffles topped with whipped cream, berries and chocolate drizzle.",
 cal:610,protein:11,carbs:78,fat:28,satFat:14,sugar:38,sodium:520,fiber:3,chol:90,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Waffle batter","150g","Base"],["Whipped cream","30g","Richness"],["Chocolate sauce","25g","Sweetness"],["Berries","30g","Garnish"]],
 preservatives:[],colors:["Cocoa-based color"],flavors:["Vanilla Flavoring"],additives:["High-Fructose Corn Syrup"],allergens:["Gluten","Dairy","Egg"],
 alts:[["Oatmeal with Berries","Far less sugar & fat"]]},

{name:"Bagel with Cream Cheese",emoji:"🥯",cat:"Breakfast",cuisine:"American",profile:"balanced",
 serving:"1 bagel (180g)",prep:"Boiled then baked bagel, spread with cream cheese",time:"5 min",
 desc:"A chewy, boiled-then-baked bagel spread generously with cream cheese.",
 cal:430,protein:14,carbs:58,fat:15,satFat:8,sugar:6,sodium:640,fiber:3,chol:40,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Bagel","140g","Carbohydrate base"],["Cream cheese","40g","Richness"]],
 preservatives:["Calcium Propionate"],colors:[],flavors:[],additives:[],allergens:["Gluten","Dairy"],
 alts:[["Whole-grain bagel, light cream cheese","Lower saturated fat"]]},

{name:"Glazed Donut",emoji:"🍩",cat:"Desserts",cuisine:"American",profile:"junk",popular:true,trending:true,
 serving:"1 donut (70g)",prep:"Deep-fried yeast dough, glazed",time:"3 min",
 desc:"Light, airy fried dough coated in a sweet vanilla glaze.",
 cal:300,protein:4,carbs:38,fat:15,satFat:7,sugar:21,sodium:260,fiber:1,chol:15,
 vitamins:[],minerals:[],
 ingredients:[["Yeast dough","45g","Base"],["Frying oil","12g","Cooking medium"],["Sugar glaze","15g","Sweetness"]],
 preservatives:["Sodium Stearoyl Lactylate"],colors:[],flavors:["Artificial Vanilla Flavoring"],additives:["High-Fructose Corn Syrup"],allergens:["Gluten","Dairy","Egg"],
 alts:[["Fruit Smoothie Bowl","Naturally sweet, nutrient-dense"],["Homemade baked donut","Less oil, less sugar"]]},

{name:"Chocolate Brownie",emoji:"🍫",cat:"Desserts",cuisine:"American",profile:"junk",
 serving:"1 piece (80g)",prep:"Baked dense chocolate batter",time:"4 min",
 desc:"Dense, fudgy chocolate brownie with a crackly top and gooey center.",
 cal:380,protein:5,carbs:48,fat:20,satFat:11,sugar:34,sodium:180,fiber:2,chol:55,
 vitamins:[],minerals:["Iron"],
 ingredients:[["Chocolate","30g","Flavor base"],["Butter","25g","Richness"],["Sugar","30g","Sweetness"],["Flour","20g","Structure"],["Egg","15g","Binding"]],
 preservatives:[],colors:[],flavors:["Artificial Vanilla Flavoring"],additives:[],allergens:["Gluten","Dairy","Egg"],
 alts:[["Dark-chocolate energy bites","Less added sugar"]]},

{name:"Vanilla Ice Cream",emoji:"🍦",cat:"Desserts",cuisine:"American",profile:"junk",popular:true,
 serving:"2 scoops (140g)",prep:"Churned dairy custard, frozen",time:"2 min",
 desc:"Classic creamy vanilla ice cream churned from a rich dairy custard base.",
 cal:280,protein:5,carbs:32,fat:15,satFat:9,sugar:28,sodium:90,fiber:0,chol:60,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Cream","70g","Richness"],["Milk","40g","Base"],["Sugar","25g","Sweetness"],["Vanilla extract","2g","Flavor"],["Egg yolk","10g","Emulsification"]],
 preservatives:[],colors:[],flavors:["Vanilla Flavoring"],additives:["Guar Gum","Carrageenan"],allergens:["Dairy","Egg"],
 alts:[["Fruit Smoothie Bowl","Lower added sugar"],["Frozen yogurt","Lower fat"]]},

{name:"Fruit Smoothie Bowl",emoji:"🍓",cat:"Desserts",cuisine:"Global",profile:"healthy",trending:true,
 serving:"1 bowl (300g)",prep:"Blended frozen fruit, topped with granola",time:"7 min",
 desc:"Thick blended frozen berries and banana, topped with granola, chia and fresh fruit.",
 cal:340,protein:9,carbs:64,fat:7,satFat:1,sugar:32,sodium:40,fiber:9,chol:0,
 vitamins:["Vitamin C","Vitamin A"],minerals:["Potassium","Iron"],
 ingredients:[["Frozen berries & banana","180g","Antioxidants & natural sugar"],["Greek yogurt","60g","Protein"],["Granola","30g","Crunch & fiber"],["Chia seeds","10g","Omega-3 & fiber"],["Honey","8g","Sweetness"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:["Dairy"],
 alts:[]},

{name:"Chocolate Milkshake",emoji:"🥤",cat:"Beverages",cuisine:"American",profile:"junk",popular:true,
 serving:"1 large (480ml)",prep:"Blended ice cream and milk",time:"4 min",
 desc:"Thick, blended chocolate ice cream and milk topped with whipped cream.",
 cal:560,protein:11,carbs:84,fat:21,satFat:13,sugar:74,sodium:280,fiber:1,chol:65,
 vitamins:["Vitamin A"],minerals:["Calcium"],
 ingredients:[["Ice cream","220g","Base"],["Milk","180ml","Liquid base"],["Chocolate syrup","40g","Flavor"],["Whipped cream","30g","Topping"]],
 preservatives:[],colors:["Caramel Color"],flavors:["Cocoa Flavoring"],additives:["Carrageenan"],allergens:["Dairy"],
 alts:[["Fresh Orange Juice","Far less sugar & fat"],["Banana-cocoa protein smoothie","More protein, less added sugar"]]},

{name:"Cola Soda",emoji:"🥤",cat:"Beverages",cuisine:"American",profile:"junk",popular:true,
 serving:"1 can (355ml)",prep:"Carbonated soft drink",time:"0 min",
 desc:"A classic caffeinated, carbonated cola soft drink.",
 cal:150,protein:0,carbs:39,fat:0,satFat:0,sugar:39,sodium:45,fiber:0,chol:0,
 vitamins:[],minerals:[],
 ingredients:[["Carbonated water","300ml","Base"],["High-fructose corn syrup","40g","Sweetness"],["Caramel color","1g","Color"],["Phosphoric acid","1g","Tartness"],["Caffeine","0.03g","Stimulant"],["Natural flavoring","1g","Flavor"]],
 preservatives:["Sodium Benzoate"],colors:["Caramel Color (E150d)"],flavors:["Natural Cola Flavoring"],additives:["Phosphoric Acid","Caffeine"],allergens:[],
 alts:[["Fresh Orange Juice","Real fruit sugar, vitamin C"],["Sparkling water with citrus","Zero added sugar"]]},

{name:"Fresh Orange Juice",emoji:"🍊",cat:"Beverages",cuisine:"Global",profile:"healthy",
 serving:"1 glass (300ml)",prep:"Freshly squeezed, unfiltered",time:"3 min",
 desc:"Freshly squeezed orange juice, unfiltered and unsweetened.",
 cal:140,protein:2,carbs:33,fat:0,satFat:0,sugar:26,sodium:5,fiber:1,chol:0,
 vitamins:["Vitamin C","Folate"],minerals:["Potassium"],
 ingredients:[["Fresh oranges","350g","Vitamin C & natural sugar"]],
 preservatives:[],colors:[],flavors:[],additives:[],allergens:[],
 alts:[]},
];

/* ---------------------------------------------------------------------
   2. SCORING ENGINE — derives health metrics from raw nutrition/profile
--------------------------------------------------------------------- */
function clamp(n, lo, hi){ return Math.max(lo, Math.min(hi, n)); }

function riskLevel(score){
  // score: 0 (best) - 100 (worst) risk pressure
  if (score < 33) return "Low";
  if (score < 66) return "Moderate";
  return "High";
}

function buildFood(raw, idx){
  const n = raw;
  const additiveCount = (n.preservatives.length + n.colors.length + n.flavors.length + n.additives.length);

  // Nutrition score: rewards protein & fiber, penalizes sugar/satFat/sodium
  let nutritionScore = 100
    - n.sugar * 1.1
    - n.satFat * 2.6
    - (n.sodium / 1000) * 18
    - clamp((n.cal - 500) / 12, 0, 25)
    + n.fiber * 3.2
    + clamp(n.protein * 0.6, 0, 18);
  nutritionScore = clamp(Math.round(nutritionScore), 4, 98);

  // Safety score: penalizes additive load
  let safetyScore = 100 - additiveCount * 9 - (n.colors.length ? 4 : 0);
  safetyScore = clamp(Math.round(safetyScore), 10, 99);

  const healthScore = clamp(Math.round(nutritionScore * 0.62 + safetyScore * 0.38), 3, 99);

  // Risk pressures (0-100, higher = worse)
  const obesityPressure = clamp((n.cal/9) + (n.sugar*0.9) + (n.fat*1.1) - (n.fiber*2.5), 0, 100);
  const diabetesPressure = clamp((n.sugar*2.2) + (n.carbs*0.35) - (n.fiber*3) , 0, 100);
  const heartPressure = clamp((n.satFat*3.4) + (n.sodium/22) + (n.chol*0.15), 0, 100);
  const cholPressure = clamp(n.chol*0.6, 0, 100);
  const bpPressure = clamp(n.sodium/16, 0, 100);

  return {
    id: idx,
    slug: n.name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
    name: n.name, emoji: n.emoji, cat: n.cat, cuisine: n.cuisine, profile: n.profile,
    popular: !!n.popular, trending: !!n.trending,
    serving: n.serving, prep: n.prep, time: n.time, desc: n.desc,
    nutrition: {
      calories:n.cal, protein:n.protein, carbs:n.carbs, fat:n.fat, satFat:n.satFat,
      sugar:n.sugar, sodium:n.sodium, fiber:n.fiber, cholesterol:n.chol,
      vitamins:n.vitamins, minerals:n.minerals
    },
    ingredients: n.ingredients.map(([name,qty,purpose])=>({name,qty,purpose})),
    preservatives: n.preservatives, colors: n.colors, flavors: n.flavors,
    additives: n.additives, allergens: n.allergens,
    alternatives: n.alts.map(([name,reason])=>({name,reason})),
    scores: {
      health: healthScore, nutrition: nutritionScore, safety: safetyScore,
      obesityRisk: riskLevel(obesityPressure),
      diabetesRisk: riskLevel(diabetesPressure),
      heartRisk: riskLevel(heartPressure),
      cholesterolImpact: riskLevel(cholPressure),
      bpImpact: riskLevel(bpPressure)
    }
  };
}

const FOOD_DB = RAW_FOODS.map(buildFood);
const CATEGORIES = [...new Set(FOOD_DB.map(f=>f.cat))];

/* ---------------------------------------------------------------------
   3. CATEGORY ICON MAP
--------------------------------------------------------------------- */
const CATEGORY_ICONS = {
  "Burgers":"🍔","Pizza":"🍕","Snacks":"🍟","Fried Chicken":"🍗","Sandwiches":"🥪",
  "Mexican":"🌮","Pasta":"🍝","Asian":"🍜","Middle Eastern":"🧆","Salads":"🥗",
  "Breakfast":"🥞","Desserts":"🍩","Beverages":"🥤"
};
const PROFILE_LABEL = { junk:"Indulgent", balanced:"Balanced", healthy:"Healthy" };

function scoreColor(score){
  if (score >= 70) return "#22C55E";
  if (score >= 45) return "#F59E0B";
  return "#EF4444";
}
function riskColor(level){
  return level === "Low" ? "#22C55E" : level === "Moderate" ? "#F59E0B" : "#EF4444";
}

/* ---------------------------------------------------------------------
   4. CARD + GAUGE TEMPLATES
--------------------------------------------------------------------- */
function gaugeSVG(score, size=54, stroke=6){
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score/100) * c;
  const col = scoreColor(score);
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="gauge-svg">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity="0.12" stroke-width="${stroke}"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}"
      stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}"
      class="gauge-fill" data-target="${offset}" transform="rotate(-90 ${size/2} ${size/2})"/>
    <text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle" class="gauge-text" fill="${col}" style="font-size:${Math.round(size*0.3)}px">${score}</text>
  </svg>`;
}

function foodCard(f){
  return `
  <article class="food-card" data-id="${f.id}" tabindex="0">
    <div class="fc-top profile-${f.profile}">
      <span class="fc-emoji">${f.emoji}</span>
      ${f.trending ? '<span class="fc-badge badge-trend"><i class="fa-solid fa-arrow-trend-up"></i> Trending</span>' : (f.popular ? '<span class="fc-badge badge-pop"><i class="fa-solid fa-fire"></i> Popular</span>' : '')}
      <button class="fc-fav" data-fav="${f.id}" title="Save to favorites"><i class="fa-regular fa-heart"></i></button>
    </div>
    <div class="fc-body">
      <div class="fc-head">
        <h3>${f.name}</h3>
        <div class="fc-gauge">${gaugeSVG(f.scores.health, 46, 5)}</div>
      </div>
      <p class="fc-meta"><i class="fa-solid fa-earth-americas"></i> ${f.cuisine} &nbsp;•&nbsp; <i class="fa-solid fa-tag"></i> ${f.cat}</p>
      <p class="fc-desc">${f.desc}</p>
      <div class="fc-stats">
        <span><i class="fa-solid fa-fire-flame-curved"></i> ${f.nutrition.calories} kcal</span>
        <span><i class="fa-solid fa-drumstick-bite"></i> ${f.nutrition.protein}g protein</span>
        <span class="profile-tag profile-${f.profile}">${PROFILE_LABEL[f.profile]}</span>
      </div>
    </div>
    <button class="fc-cta">View full dashboard <i class="fa-solid fa-arrow-right-long"></i></button>
  </article>`;
}

function renderGrid(container, foods, emptyMsg="No foods match your filters."){
  const el = typeof container === 'string' ? document.getElementById(container) : container;
  if (!foods.length){
    el.innerHTML = `<div class="empty-state"><i class="fa-solid fa-magnifying-glass"></i><p>${emptyMsg}</p></div>`;
    return;
  }
  el.innerHTML = foods.map(foodCard).join('');
  animateGauges(el);
  el.querySelectorAll('.food-card').forEach(card=>{
    card.addEventListener('click', (e)=>{
      if (e.target.closest('.fc-fav')) return;
      openDashboard(parseInt(card.dataset.id));
    });
    card.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') openDashboard(parseInt(card.dataset.id)); });
  });
  el.querySelectorAll('.fc-fav').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      toggleFavorite(parseInt(btn.dataset.fav), btn);
    });
  });
  refreshFavIcons(el);
}

function animateGauges(scope=document){
  requestAnimationFrame(()=>{
    scope.querySelectorAll('.gauge-fill').forEach(c=>{
      const target = c.dataset.target;
      c.style.transition = 'stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)';
      setTimeout(()=>{ c.style.strokeDashoffset = target; }, 50);
    });
  });
}

/* ---------------------------------------------------------------------
   5. FAVORITES (localStorage)
--------------------------------------------------------------------- */
function getFavorites(){
  try { return JSON.parse(localStorage.getItem('kff_favorites') || '[]'); }
  catch(e){ return []; }
}
function toggleFavorite(id, btn){
  let favs = getFavorites();
  if (favs.includes(id)){ favs = favs.filter(x=>x!==id); showToast('Removed from favorites'); }
  else { favs.push(id); showToast('Saved to favorites'); }
  localStorage.setItem('kff_favorites', JSON.stringify(favs));
  if (btn) refreshFavIcons(btn.closest('.food-grid') || document);
}
function refreshFavIcons(scope=document){
  const favs = getFavorites();
  scope.querySelectorAll('.fc-fav').forEach(btn=>{
    const id = parseInt(btn.dataset.fav);
    const icon = btn.querySelector('i');
    if (favs.includes(id)){ icon.classList.remove('fa-regular'); icon.classList.add('fa-solid'); btn.classList.add('is-fav'); }
    else { icon.classList.remove('fa-solid'); icon.classList.add('fa-regular'); btn.classList.remove('is-fav'); }
  });
}

/* ---------------------------------------------------------------------
   6. TOAST
--------------------------------------------------------------------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> t.classList.remove('show'), 2400);
}

/* ---------------------------------------------------------------------
   7. NAVIGATION
--------------------------------------------------------------------- */
function goToPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const target = document.getElementById('page-'+name);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=> a.classList.toggle('active', a.dataset.nav===name));
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});
  if (name === 'stats') setTimeout(renderStatsCharts, 80);
  if (name === 'survey') setTimeout(renderSurveyChart, 80);
}

function setupNav(){
  document.querySelectorAll('[data-nav]').forEach(el=>{
    el.addEventListener('click', (e)=>{
      e.preventDefault();
      goToPage(el.dataset.nav);
    });
  });
  document.querySelectorAll('[data-quick-cat]').forEach(el=>{
    el.addEventListener('click', (e)=>{
      e.preventDefault();
      goToPage('explorer');
      setTimeout(()=>{ applyCategoryFilter(el.dataset.quickCat); }, 50);
    });
  });
}

/* ---------------------------------------------------------------------
   8. HOME PAGE RENDER
--------------------------------------------------------------------- */
function renderHeroStats(){
  const total = FOOD_DB.length;
  const avgHealth = Math.round(FOOD_DB.reduce((s,f)=>s+f.scores.health,0)/total);
  const healthyCount = FOOD_DB.filter(f=>f.profile==='healthy').length;
  const allergenSet = new Set(); FOOD_DB.forEach(f=>f.allergens.forEach(a=>allergenSet.add(a)));
  const stats = [
    {icon:'fa-bowl-food', value: total, label:'Foods decoded'},
    {icon:'fa-heart-pulse', value: avgHealth, label:'Avg. health score'},
    {icon:'fa-leaf', value: healthyCount, label:'Healthy picks'},
    {icon:'fa-triangle-exclamation', value: allergenSet.size, label:'Allergens tracked'},
  ];
  document.getElementById('heroStats').innerHTML = stats.map(s=>`
    <div class="hstat">
      <i class="fa-solid ${s.icon}"></i>
      <div><strong data-count="${s.value}">0</strong><span>${s.label}</span></div>
    </div>`).join('');
  animateCounters();
}
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target = parseInt(el.dataset.count);
    let cur = 0;
    const step = Math.max(1, Math.ceil(target/40));
    const t = setInterval(()=>{
      cur += step;
      if (cur >= target){ cur = target; clearInterval(t); }
      el.textContent = cur;
    }, 25);
  });
}

function renderCategories(){
  document.getElementById('categoryGrid').innerHTML = CATEGORIES.map(cat=>{
    const count = FOOD_DB.filter(f=>f.cat===cat).length;
    return `<button class="category-card" data-cat="${cat}">
      <span class="cat-emoji">${CATEGORY_ICONS[cat]||'🍽️'}</span>
      <span class="cat-name">${cat}</span>
      <span class="cat-count">${count} items</span>
    </button>`;
  }).join('');
  document.querySelectorAll('.category-card').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      goToPage('explorer');
      setTimeout(()=> applyCategoryFilter(btn.dataset.cat), 50);
    });
  });
}

function renderHomeGrids(){
  renderGrid('popularGrid', FOOD_DB.filter(f=>f.popular).slice(0,8));
  renderGrid('trendingGrid', FOOD_DB.filter(f=>f.trending).slice(0,8));
}

/* ---------------------------------------------------------------------
   9. SEARCH (hero + explorer) WITH SUGGESTIONS
--------------------------------------------------------------------- */
function setupHeroSearch(){
  const input = document.getElementById('heroSearchInput');
  const sugBox = document.getElementById('heroSuggestions');

  function renderSuggestions(q){
    if (!q){ sugBox.classList.remove('show'); sugBox.innerHTML=''; return; }
    const matches = FOOD_DB.filter(f=> f.name.toLowerCase().includes(q.toLowerCase()) || f.cat.toLowerCase().includes(q.toLowerCase()) || f.cuisine.toLowerCase().includes(q.toLowerCase())).slice(0,6);
    if (!matches.length){ sugBox.innerHTML = `<div class="sug-empty">No matches — try "pizza" or "salad"</div>`; sugBox.classList.add('show'); return; }
    sugBox.innerHTML = matches.map(f=>`
      <div class="sug-item" data-id="${f.id}">
        <span>${f.emoji}</span>
        <div><strong>${f.name}</strong><small>${f.cat} • ${f.cuisine}</small></div>
        <span class="sug-score" style="color:${scoreColor(f.scores.health)}">${f.scores.health}</span>
      </div>`).join('');
    sugBox.classList.add('show');
    sugBox.querySelectorAll('.sug-item').forEach(it=>{
      it.addEventListener('click', ()=> openDashboard(parseInt(it.dataset.id)));
    });
  }

  input.addEventListener('input', ()=> renderSuggestions(input.value.trim()));
  input.addEventListener('focus', ()=> renderSuggestions(input.value.trim()));
  document.addEventListener('click', (e)=>{ if (!e.target.closest('.hero-search')) sugBox.classList.remove('show'); });

  function doSearch(){
    const q = input.value.trim();
    if (!q) return;
    goToPage('explorer');
    setTimeout(()=>{
      document.getElementById('explorerSearchInput').value = q;
      applyExplorerFilters();
    }, 50);
  }
  document.getElementById('heroSearchBtn').addEventListener('click', doSearch);
  input.addEventListener('keypress', (e)=>{ if (e.key==='Enter') doSearch(); });

  document.querySelectorAll('.chip[data-quick]').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      const f = FOOD_DB.find(x=>x.name === chip.dataset.quick);
      if (f) openDashboard(f.id);
    });
  });
}

/* ---------------------------------------------------------------------
   10. EXPLORER PAGE
--------------------------------------------------------------------- */
const explorerState = { search:'', cat:'all', profile:'all', sort:'name' };

function renderCategoryFilters(){
  const wrap = document.getElementById('categoryFilters');
  wrap.innerHTML = `<button class="filter-pill active" data-cat="all">All Categories</button>` +
    CATEGORIES.map(c=>`<button class="filter-pill" data-cat="${c}">${CATEGORY_ICONS[c]||''} ${c}</button>`).join('');
  wrap.querySelectorAll('.filter-pill').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      wrap.querySelectorAll('.filter-pill').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      explorerState.cat = btn.dataset.cat;
      applyExplorerFilters();
    });
  });
}
function applyCategoryFilter(cat){
  explorerState.cat = cat;
  document.querySelectorAll('#categoryFilters .filter-pill').forEach(b=>{
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  applyExplorerFilters();
}

function setupExplorerControls(){
  document.querySelectorAll('#profileFilters .filter-pill').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('#profileFilters .filter-pill').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      explorerState.profile = btn.dataset.profile;
      applyExplorerFilters();
    });
  });
  document.getElementById('explorerSearchInput').addEventListener('input', (e)=>{
    explorerState.search = e.target.value.trim().toLowerCase();
    applyExplorerFilters();
  });
  document.getElementById('sortSelect').addEventListener('change', (e)=>{
    explorerState.sort = e.target.value;
    applyExplorerFilters();
  });
}

function applyExplorerFilters(){
  let list = FOOD_DB.filter(f=>{
    const matchSearch = !explorerState.search ||
      f.name.toLowerCase().includes(explorerState.search) ||
      f.cat.toLowerCase().includes(explorerState.search) ||
      f.cuisine.toLowerCase().includes(explorerState.search);
    const matchCat = explorerState.cat === 'all' || f.cat === explorerState.cat;
    const matchProfile = explorerState.profile === 'all' || f.profile === explorerState.profile;
    return matchSearch && matchCat && matchProfile;
  });
  switch(explorerState.sort){
    case 'health-desc': list.sort((a,b)=>b.scores.health-a.scores.health); break;
    case 'health-asc': list.sort((a,b)=>a.scores.health-b.scores.health); break;
    case 'calories-asc': list.sort((a,b)=>a.nutrition.calories-b.nutrition.calories); break;
    case 'calories-desc': list.sort((a,b)=>b.nutrition.calories-a.nutrition.calories); break;
    default: list.sort((a,b)=>a.name.localeCompare(b.name));
  }
  document.getElementById('resultCount').textContent = `${list.length} food${list.length!==1?'s':''} found`;
  renderGrid('explorerGrid', list);
}

/* ---------------------------------------------------------------------
   11. FOOD DETAIL DASHBOARD (MODAL)
--------------------------------------------------------------------- */
let currentFood = null;
let nutriChartInstance = null;

function progressBar(label, value, max, unit, color){
  const pct = clamp((value/max)*100, 2, 100);
  return `
  <div class="pbar-row">
    <div class="pbar-label"><span>${label}</span><span class="pbar-value">${value}${unit}</span></div>
    <div class="pbar-track"><div class="pbar-fill" style="width:0%;background:${color}" data-width="${pct}%"></div></div>
  </div>`;
}

function tagList(items, emptyText, cls){
  if (!items.length) return `<span class="tag-empty">${emptyText}</span>`;
  return items.map(i=>`<span class="dtag ${cls}">${i}</span>`).join('');
}

function buildOverviewPane(f){
  return `
  <div class="ov-grid">
    <div class="ov-main glass-soft">
      <h3>${f.name}</h3>
      <p class="ov-desc">${f.desc}</p>
      <div class="ov-facts">
        <div><i class="fa-solid fa-earth-americas"></i><span>Cuisine</span><strong>${f.cuisine}</strong></div>
        <div><i class="fa-solid fa-tag"></i><span>Category</span><strong>${f.cat}</strong></div>
        <div><i class="fa-solid fa-utensils"></i><span>Serving size</span><strong>${f.serving}</strong></div>
        <div><i class="fa-solid fa-fire"></i><span>Prep method</span><strong>${f.prep}</strong></div>
        <div><i class="fa-regular fa-clock"></i><span>Cooking time</span><strong>${f.time}</strong></div>
        <div><i class="fa-solid fa-layer-group"></i><span>Food profile</span><strong class="profile-tag profile-${f.profile}">${PROFILE_LABEL[f.profile]}</strong></div>
      </div>
    </div>
    <div class="ov-side glass-soft">
      <p class="ov-side-label">Overall Health Score</p>
      ${gaugeSVG(f.scores.health, 140, 14)}
      <p class="ov-score-desc">${f.scores.health>=70?'A solid choice — nutritionally balanced.':f.scores.health>=45?'Okay in moderation — watch the extras.':'Best enjoyed occasionally.'}</p>
    </div>
  </div>`;
}

function buildIngredientsPane(f){
  return `
  <div class="ing-grid">
    <div class="glass-soft">
      <h3><i class="fa-solid fa-list-check"></i> Full ingredient list</h3>
      <table class="ing-table">
        <thead><tr><th>Ingredient</th><th>Quantity</th><th>Purpose</th></tr></thead>
        <tbody>
          ${f.ingredients.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>${i.purpose}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="ing-side">
      <div class="glass-soft">
        <h4><i class="fa-solid fa-flask-vial"></i> Preservatives</h4>
        <div class="dtag-wrap">${tagList(f.preservatives,'None detected','tag-neutral')}</div>
      </div>
      <div class="glass-soft">
        <h4><i class="fa-solid fa-palette"></i> Artificial colors</h4>
        <div class="dtag-wrap">${tagList(f.colors,'None detected','tag-neutral')}</div>
      </div>
      <div class="glass-soft">
        <h4><i class="fa-solid fa-wand-magic-sparkles"></i> Artificial flavors</h4>
        <div class="dtag-wrap">${tagList(f.flavors,'None detected','tag-neutral')}</div>
      </div>
      <div class="glass-soft">
        <h4><i class="fa-solid fa-vial-circle-check"></i> Additives</h4>
        <div class="dtag-wrap">${tagList(f.additives,'None detected','tag-neutral')}</div>
      </div>
      <div class="glass-soft allergen-box">
        <h4><i class="fa-solid fa-triangle-exclamation"></i> Allergens present</h4>
        <div class="dtag-wrap">${tagList(f.allergens,'No common allergens','tag-allergen')}</div>
      </div>
    </div>
  </div>`;
}

function buildNutritionPane(f){
  const n = f.nutrition;
  return `
  <div class="nut-grid">
    <div class="glass-soft">
      <h3><i class="fa-solid fa-chart-simple"></i> Macronutrient breakdown</h3>
      <div class="chart-wrap"><canvas id="nutriChart"></canvas></div>
      <div class="nut-vit">
        <div><h4>Vitamins</h4><div class="dtag-wrap">${tagList(n.vitamins,'Not significant','tag-vit')}</div></div>
        <div><h4>Minerals</h4><div class="dtag-wrap">${tagList(n.minerals,'Not significant','tag-vit')}</div></div>
      </div>
    </div>
    <div class="glass-soft">
      <h3><i class="fa-solid fa-table-list"></i> Per serving (${f.serving})</h3>
      ${progressBar('Calories', n.calories, 900, ' kcal', '#FF7A45')}
      ${progressBar('Protein', n.protein, 60, 'g', '#3B82F6')}
      ${progressBar('Carbohydrates', n.carbs, 100, 'g', '#8B5CF6')}
      ${progressBar('Total Fat', n.fat, 60, 'g', '#F59E0B')}
      ${progressBar('Saturated Fat', n.satFat, 30, 'g', '#EF4444')}
      ${progressBar('Sugar', n.sugar, 60, 'g', '#EC4899')}
      ${progressBar('Sodium', n.sodium, 1800, 'mg', '#EF4444')}
      ${progressBar('Fiber', n.fiber, 16, 'g', '#22C55E')}
      ${progressBar('Cholesterol', n.cholesterol, 200, 'mg', '#F59E0B')}
    </div>
  </div>`;
}

function riskRow(label, level, icon){
  return `<div class="risk-row">
    <div class="risk-label"><i class="fa-solid ${icon}"></i> ${label}</div>
    <div class="risk-badge" style="background:${riskColor(level)}22;color:${riskColor(level)};border-color:${riskColor(level)}55">${level}</div>
  </div>`;
}

function buildHealthPane(f){
  const s = f.scores;
  return `
  <div class="health-grid">
    <div class="glass-soft score-trio">
      <div class="score-item">${gaugeSVG(s.health,100,10)}<span>Health Score</span></div>
      <div class="score-item">${gaugeSVG(s.nutrition,100,10)}<span>Nutrition Score</span></div>
      <div class="score-item">${gaugeSVG(s.safety,100,10)}<span>Safety Score</span></div>
    </div>
    <div class="glass-soft">
      <h3><i class="fa-solid fa-heart-pulse"></i> Risk analysis</h3>
      ${riskRow('Obesity risk', s.obesityRisk, 'fa-weight-scale')}
      ${riskRow('Diabetes risk', s.diabetesRisk, 'fa-droplet')}
      ${riskRow('Heart disease risk', s.heartRisk, 'fa-heart-circle-exclamation')}
      ${riskRow('Cholesterol impact', s.cholesterolImpact, 'fa-vial')}
      ${riskRow('Blood pressure impact', s.bpImpact, 'fa-gauge-high')}
    </div>
  </div>`;
}

function buildAlternativesPane(f){
  if (!f.alternatives.length){
    return `<div class="glass-soft alt-empty"><i class="fa-solid fa-medal"></i><p>This is already one of the healthier choices in our database — no substitution needed!</p></div>`;
  }
  return `
  <div class="alt-grid">
    ${f.alternatives.map(a=>{
      const match = FOOD_DB.find(x=>x.name===a.name);
      return `<div class="alt-card glass-soft">
        <div class="alt-icon">${match ? match.emoji : '🥗'}</div>
        <h4>${a.name}</h4>
        <p>${a.reason}</p>
        ${match ? `<button class="btn btn-ghost btn-sm" data-jump="${match.id}">View dashboard <i class="fa-solid fa-arrow-right"></i></button>` : ''}
      </div>`;
    }).join('')}
  </div>`;
}

function openDashboard(id){
  const f = FOOD_DB.find(x=>x.id===id);
  if (!f) return;
  currentFood = f;

  document.getElementById('dashboardHeroHead').innerHTML = `
    <div class="dh-emoji profile-${f.profile}">${f.emoji}</div>
    <div class="dh-info">
      <span class="dh-cat">${f.cat} • ${f.cuisine}</span>
      <h2>${f.name}</h2>
      <div class="dh-quickstats">
        <span><i class="fa-solid fa-fire-flame-curved"></i> ${f.nutrition.calories} kcal</span>
        <span><i class="fa-regular fa-clock"></i> ${f.time}</span>
        <span class="profile-tag profile-${f.profile}">${PROFILE_LABEL[f.profile]}</span>
      </div>
    </div>
    <button class="fc-fav dh-fav" data-fav="${f.id}" title="Save to favorites"><i class="fa-regular fa-heart"></i></button>`;

  document.getElementById('pane-overview').innerHTML = buildOverviewPane(f);
  document.getElementById('pane-ingredients').innerHTML = buildIngredientsPane(f);
  document.getElementById('pane-nutrition').innerHTML = buildNutritionPane(f);
  document.getElementById('pane-health').innerHTML = buildHealthPane(f);
  document.getElementById('pane-alternatives').innerHTML = buildAlternativesPane(f);

  document.querySelectorAll('.dtab').forEach(t=>t.classList.toggle('active', t.dataset.tab==='overview'));
  document.querySelectorAll('.dpane').forEach(p=>p.classList.toggle('active', p.id==='pane-overview'));

  const overlay = document.getElementById('dashboardOverlay');
  overlay.classList.add('show');
  document.body.classList.add('no-scroll');
  document.getElementById('dashboardPanel').scrollTop = 0;

  animateGauges(document.getElementById('dashboardPanel'));
  refreshFavIcons(document.getElementById('dashboardPanel'));
  renderNutriChart(f);
  animateBars(document.getElementById('dashboardPanel'));

  document.getElementById('pane-alternatives').querySelectorAll('[data-jump]').forEach(btn=>{
    btn.addEventListener('click', ()=> openDashboard(parseInt(btn.dataset.jump)));
  });
  document.querySelector('.dh-fav').addEventListener('click', (e)=>{
    toggleFavorite(f.id, e.currentTarget);
  });
}

function closeDashboard(){
  document.getElementById('dashboardOverlay').classList.remove('show');
  document.body.classList.remove('no-scroll');
}

function renderNutriChart(f){
  const ctx = document.getElementById('nutriChart');
  if (!ctx) return;
  if (nutriChartInstance) nutriChartInstance.destroy();
  const n = f.nutrition;
  nutriChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Protein (g)','Carbs (g)','Fat (g)','Fiber (g)','Sugar (g)'],
      datasets: [{
        data: [n.protein, n.carbs, n.fat, n.fiber, n.sugar],
        backgroundColor: ['#3B82F6','#8B5CF6','#F59E0B','#22C55E','#EC4899'],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ position:'bottom', labels:{ color: getChartTextColor(), boxWidth:12, padding:14, font:{family:'Inter'} } } },
      cutout:'62%'
    }
  });
}

function getChartTextColor(){
  return document.documentElement.getAttribute('data-theme') === 'dark' ? '#E5E7F0' : '#3A3D4D';
}

function setupDashboardControls(){
  document.getElementById('dashboardClose').addEventListener('click', closeDashboard);
  document.getElementById('dashboardOverlay').addEventListener('click', (e)=>{
    if (e.target.id === 'dashboardOverlay') closeDashboard();
  });
  document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeDashboard(); });
  document.getElementById('dashboardTabs').addEventListener('click', (e)=>{
    const btn = e.target.closest('.dtab');
    if (!btn) return;
    document.querySelectorAll('.dtab').forEach(t=>t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.dpane').forEach(p=>p.classList.remove('active'));
    document.getElementById('pane-'+btn.dataset.tab).classList.add('active');
    document.getElementById('dashboardPanel').scrollTop = 0;
    if (btn.dataset.tab === 'health' || btn.dataset.tab === 'overview' || btn.dataset.tab === 'ingredients'){
      animateGauges(document.getElementById('dashboardPanel'));
    }
  });
}

function animateBars(scope=document){
  requestAnimationFrame(()=>{
    scope.querySelectorAll('.pbar-fill').forEach(b=>{
      const w = b.dataset.width;
      setTimeout(()=>{ b.style.width = w; }, 60);
    });
  });
}

/* ---------------------------------------------------------------------
   12. COMPARE PAGE
--------------------------------------------------------------------- */
const COMPARE_PRESETS = [
  {a:"Classic Cheeseburger", b:"Club Sandwich", label:"Burger vs Sandwich"},
  {a:"Pepperoni Pizza", b:"Homemade Veggie Pizza", label:"Pizza vs Homemade Pizza"},
  {a:"French Fries", b:"Baked Sweet Potato Fries", label:"Fries vs Baked Sweet Potato"},
  {a:"Fried Chicken Bucket", b:"Grilled Chicken Breast", label:"Fried vs Grilled Chicken"},
  {a:"Fettuccine Alfredo", b:"Whole Wheat Pasta Primavera", label:"Alfredo vs Whole Wheat Pasta"},
  {a:"Cola Soda", b:"Fresh Orange Juice", label:"Soda vs Orange Juice"},
];
let compareChartInstance = null;

function setupComparePage(){
  const selA = document.getElementById('compareSelectA');
  const selB = document.getElementById('compareSelectB');
  const opts = FOOD_DB.map(f=>`<option value="${f.id}">${f.emoji} ${f.name}</option>`).join('');
  selA.innerHTML = opts; selB.innerHTML = opts;
  selA.value = FOOD_DB.find(f=>f.name==="Classic Cheeseburger").id;
  selB.value = FOOD_DB.find(f=>f.name==="Club Sandwich").id;

  document.getElementById('comparePresets').innerHTML = COMPARE_PRESETS.map(p=>
    `<button class="preset-pill" data-a="${p.a}" data-b="${p.b}">${p.label}</button>`).join('') +
    `<button class="preset-pill preset-custom" data-custom="1"><i class="fa-solid fa-shuffle"></i> Surprise me</button>`;

  document.getElementById('comparePresets').addEventListener('click', (e)=>{
    const btn = e.target.closest('.preset-pill');
    if (!btn) return;
    if (btn.dataset.custom){
      const shuffled = [...FOOD_DB].sort(()=>Math.random()-0.5);
      selA.value = shuffled[0].id; selB.value = shuffled[1].id;
    } else {
      selA.value = FOOD_DB.find(f=>f.name===btn.dataset.a).id;
      selB.value = FOOD_DB.find(f=>f.name===btn.dataset.b).id;
    }
    renderComparison();
  });

  selA.addEventListener('change', renderComparison);
  selB.addEventListener('change', renderComparison);
  renderComparison();
}

function compareStatRow(label, a, b, unit, lowerIsBetter=true){
  const better = lowerIsBetter ? (a < b ? 'a' : a > b ? 'b' : 'tie') : (a > b ? 'a' : a < b ? 'b' : 'tie');
  return `<div class="cmp-row">
    <div class="cmp-val ${better==='a'?'cmp-win':''}">${a}${unit}</div>
    <div class="cmp-label">${label}</div>
    <div class="cmp-val ${better==='b'?'cmp-win':''}">${b}${unit}</div>
  </div>`;
}

function renderComparison(){
  const a = FOOD_DB.find(f=>f.id===parseInt(document.getElementById('compareSelectA').value));
  const b = FOOD_DB.find(f=>f.id===parseInt(document.getElementById('compareSelectB').value));
  if (!a || !b) return;
  const winner = a.scores.health >= b.scores.health ? a : b;

  document.getElementById('compareResult').innerHTML = `
    <div class="cmp-winner glass">
      <i class="fa-solid fa-trophy"></i> <strong>${winner.name}</strong> wins on overall health score (${winner.scores.health}/100)
    </div>
    <div class="cmp-cards">
      <div class="cmp-card glass-soft">
        <div class="cmp-emoji">${a.emoji}</div><h3>${a.name}</h3>
        ${gaugeSVG(a.scores.health,90,9)}
        <p class="profile-tag profile-${a.profile}">${PROFILE_LABEL[a.profile]}</p>
      </div>
      <div class="cmp-rows glass-soft">
        ${compareStatRow('Calories', a.nutrition.calories, b.nutrition.calories, ' kcal')}
        ${compareStatRow('Protein', a.nutrition.protein, b.nutrition.protein, 'g', false)}
        ${compareStatRow('Carbs', a.nutrition.carbs, b.nutrition.carbs, 'g')}
        ${compareStatRow('Total Fat', a.nutrition.fat, b.nutrition.fat, 'g')}
        ${compareStatRow('Saturated Fat', a.nutrition.satFat, b.nutrition.satFat, 'g')}
        ${compareStatRow('Sugar', a.nutrition.sugar, b.nutrition.sugar, 'g')}
        ${compareStatRow('Sodium', a.nutrition.sodium, b.nutrition.sodium, 'mg')}
        ${compareStatRow('Fiber', a.nutrition.fiber, b.nutrition.fiber, 'g', false)}
        ${compareStatRow('Health Score', a.scores.health, b.scores.health, '', false)}
      </div>
      <div class="cmp-card glass-soft">
        <div class="cmp-emoji">${b.emoji}</div><h3>${b.name}</h3>
        ${gaugeSVG(b.scores.health,90,9)}
        <p class="profile-tag profile-${b.profile}">${PROFILE_LABEL[b.profile]}</p>
      </div>
    </div>
    <div class="glass-soft chart-card">
      <h3>Nutrition side-by-side</h3>
      <div class="chart-wrap"><canvas id="compareChart"></canvas></div>
    </div>
    <div class="cmp-actions">
      <button class="btn btn-ghost" id="cmpViewA"><i class="fa-solid fa-eye"></i> View ${a.name}</button>
      <button class="btn btn-ghost" id="cmpViewB"><i class="fa-solid fa-eye"></i> View ${b.name}</button>
    </div>`;

  document.getElementById('cmpViewA').addEventListener('click', ()=>openDashboard(a.id));
  document.getElementById('cmpViewB').addEventListener('click', ()=>openDashboard(b.id));

  const ctx = document.getElementById('compareChart');
  if (compareChartInstance) compareChartInstance.destroy();
  compareChartInstance = new Chart(ctx, {
    type:'bar',
    data:{
      labels:['Calories','Protein(g)','Carbs(g)','Fat(g)','Sugar(g)','Sodium(÷10mg)','Fiber(g)'],
      datasets:[
        {label:a.name, data:[a.nutrition.calories,a.nutrition.protein,a.nutrition.carbs,a.nutrition.fat,a.nutrition.sugar,Math.round(a.nutrition.sodium/10),a.nutrition.fiber], backgroundColor:'#FF7A45', borderRadius:6},
        {label:b.name, data:[b.nutrition.calories,b.nutrition.protein,b.nutrition.carbs,b.nutrition.fat,b.nutrition.sugar,Math.round(b.nutrition.sodium/10),b.nutrition.fiber], backgroundColor:'#3B82F6', borderRadius:6}
      ]
    },
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{labels:{color:getChartTextColor()}}},
      scales:{ x:{ticks:{color:getChartTextColor()}, grid:{display:false}}, y:{ticks:{color:getChartTextColor()}, grid:{color:'rgba(127,127,127,0.15)'}} }
    }
  });
}

/* ---------------------------------------------------------------------
   13. BMI CALCULATOR
--------------------------------------------------------------------- */
function setupBMI(){
  document.getElementById('bmiForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const age = parseFloat(document.getElementById('bmiAge').value);
    const gender = document.getElementById('bmiGender').value;
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);
    const weightKg = parseFloat(document.getElementById('bmiWeight').value);
    const activity = parseFloat(document.getElementById('bmiActivity').value);

    const heightM = heightCm/100;
    const bmi = weightKg / (heightM*heightM);
    let category, color;
    if (bmi < 18.5){ category='Underweight'; color='#3B82F6'; }
    else if (bmi < 25){ category='Healthy weight'; color='#22C55E'; }
    else if (bmi < 30){ category='Overweight'; color='#F59E0B'; }
    else { category='Obese'; color='#EF4444'; }

    const minHealthy = (18.5*heightM*heightM).toFixed(1);
    const maxHealthy = (24.9*heightM*heightM).toFixed(1);

    // Mifflin-St Jeor BMR
    const bmr = gender === 'male'
      ? (10*weightKg + 6.25*heightCm - 5*age + 5)
      : (10*weightKg + 6.25*heightCm - 5*age - 161);
    const tdee = Math.round(bmr * activity);

    const pct = clamp(((bmi-15)/(35-15))*100, 2, 100);

    document.getElementById('bmiResult').innerHTML = `
      <div class="bmi-score">
        <div class="bmi-gauge-wrap">
          ${gaugeSVG(Math.round(clamp(bmi*2.7,0,99)), 150, 14)}
        </div>
        <h3 style="color:${color}">${category}</h3>
        <p class="bmi-num">BMI: <strong>${bmi.toFixed(1)}</strong></p>
      </div>
      <div class="bmi-bar-wrap">
        <div class="bmi-scale">
          <div class="bmi-scale-fill" style="width:${pct}%; background:${color}"></div>
        </div>
        <div class="bmi-scale-labels"><span>Underweight</span><span>Healthy</span><span>Overweight</span><span>Obese</span></div>
      </div>
      <div class="bmi-facts">
        <div><i class="fa-solid fa-ruler-vertical"></i><span>Healthy weight range</span><strong>${minHealthy}–${maxHealthy} kg</strong></div>
        <div><i class="fa-solid fa-fire"></i><span>Estimated daily calories</span><strong>${tdee} kcal</strong></div>
        <div><i class="fa-solid fa-bullseye"></i><span>Maintenance macros (approx.)</span><strong>${Math.round(tdee*0.3/4)}g protein / ${Math.round(tdee*0.4/4)}g carbs / ${Math.round(tdee*0.3/9)}g fat</strong></div>
      </div>
      <p class="bmi-disclaimer"><i class="fa-solid fa-circle-info"></i> BMI is a general screening tool, not a diagnosis. Consult a healthcare professional for personalized advice.</p>`;
    animateGauges(document.getElementById('bmiResult'));
  });
}

/* ---------------------------------------------------------------------
   14. STATISTICS DASHBOARD
--------------------------------------------------------------------- */
let statsCharts = {};
function destroyStatsCharts(){ Object.values(statsCharts).forEach(c=>c && c.destroy()); statsCharts = {}; }

function renderStatsSummary(){
  const total = FOOD_DB.length;
  const avgCal = Math.round(FOOD_DB.reduce((s,f)=>s+f.nutrition.calories,0)/total);
  const avgHealth = Math.round(FOOD_DB.reduce((s,f)=>s+f.scores.health,0)/total);
  const healthiest = [...FOOD_DB].sort((a,b)=>b.scores.health-a.scores.health)[0];
  const riskiest = [...FOOD_DB].sort((a,b)=>a.scores.health-b.scores.health)[0];
  document.getElementById('statsSummary').innerHTML = `
    <div class="stat-pill glass-soft"><i class="fa-solid fa-bowl-food"></i><span>${total}</span><small>Total foods</small></div>
    <div class="stat-pill glass-soft"><i class="fa-solid fa-fire-flame-curved"></i><span>${avgCal}</span><small>Avg. calories</small></div>
    <div class="stat-pill glass-soft"><i class="fa-solid fa-heart-pulse"></i><span>${avgHealth}</span><small>Avg. health score</small></div>
    <div class="stat-pill glass-soft"><i class="fa-solid fa-medal" style="color:#22C55E"></i><span>${healthiest.emoji} ${healthiest.name}</span><small>Healthiest item</small></div>
    <div class="stat-pill glass-soft"><i class="fa-solid fa-triangle-exclamation" style="color:#EF4444"></i><span>${riskiest.emoji} ${riskiest.name}</span><small>Highest risk item</small></div>`;
}

function renderStatsCharts(){
  destroyStatsCharts();
  const txt = getChartTextColor();
  const grid = 'rgba(127,127,127,0.15)';

  // Avg calories by category
  const catAvg = CATEGORIES.map(c=>{
    const items = FOOD_DB.filter(f=>f.cat===c);
    return Math.round(items.reduce((s,f)=>s+f.nutrition.calories,0)/items.length);
  });
  statsCharts.cal = new Chart(document.getElementById('chartCalByCategory'), {
    type:'bar',
    data:{ labels:CATEGORIES, datasets:[{ label:'Avg kcal', data:catAvg, backgroundColor:'#FF7A45', borderRadius:6 }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:txt,maxRotation:60,minRotation:30},grid:{display:false}}, y:{ticks:{color:txt},grid:{color:grid}}} }
  });

  // Profile distribution
  const profileCounts = ['healthy','balanced','junk'].map(p=>FOOD_DB.filter(f=>f.profile===p).length);
  statsCharts.profile = new Chart(document.getElementById('chartProfileDist'), {
    type:'doughnut',
    data:{ labels:['Healthy','Balanced','Indulgent'], datasets:[{ data:profileCounts, backgroundColor:['#22C55E','#3B82F6','#EF4444'], borderWidth:0 }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{color:txt}}} }
  });

  // Top 5 healthiest
  const top5 = [...FOOD_DB].sort((a,b)=>b.scores.health-a.scores.health).slice(0,5);
  statsCharts.healthiest = new Chart(document.getElementById('chartHealthiest'), {
    type:'bar',
    data:{ labels:top5.map(f=>f.name), datasets:[{ data:top5.map(f=>f.scores.health), backgroundColor:'#22C55E', borderRadius:6 }]},
    options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{max:100,ticks:{color:txt},grid:{color:grid}}, y:{ticks:{color:txt},grid:{display:false}}} }
  });

  // Bottom 5 riskiest
  const bottom5 = [...FOOD_DB].sort((a,b)=>a.scores.health-b.scores.health).slice(0,5);
  statsCharts.riskiest = new Chart(document.getElementById('chartRiskiest'), {
    type:'bar',
    data:{ labels:bottom5.map(f=>f.name), datasets:[{ data:bottom5.map(f=>f.scores.health), backgroundColor:'#EF4444', borderRadius:6 }]},
    options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{max:100,ticks:{color:txt},grid:{color:grid}}, y:{ticks:{color:txt},grid:{display:false}}} }
  });

  // Allergen frequency
  const allergenCount = {};
  FOOD_DB.forEach(f=>f.allergens.forEach(a=> allergenCount[a]=(allergenCount[a]||0)+1));
  const allergenEntries = Object.entries(allergenCount).sort((a,b)=>b[1]-a[1]);
  statsCharts.allergens = new Chart(document.getElementById('chartAllergens'), {
    type:'bar',
    data:{ labels:allergenEntries.map(e=>e[0]), datasets:[{ data:allergenEntries.map(e=>e[1]), backgroundColor:'#8B5CF6', borderRadius:6 }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:txt},grid:{display:false}}, y:{ticks:{color:txt,stepSize:1},grid:{color:grid}}} }
  });

  // Avg sodium vs sugar by category
  const sodAvg = CATEGORIES.map(c=>{
    const items = FOOD_DB.filter(f=>f.cat===c);
    return Math.round(items.reduce((s,f)=>s+f.nutrition.sodium,0)/items.length);
  });
  const sugAvg = CATEGORIES.map(c=>{
    const items = FOOD_DB.filter(f=>f.cat===c);
    return Math.round(items.reduce((s,f)=>s+f.nutrition.sugar,0)/items.length);
  });
  statsCharts.sodSugar = new Chart(document.getElementById('chartSodiumSugar'), {
    type:'line',
    data:{ labels:CATEGORIES, datasets:[
      { label:'Avg Sodium (mg)', data:sodAvg, borderColor:'#EF4444', backgroundColor:'#EF444433', tension:0.35, fill:true },
      { label:'Avg Sugar (g)', data:sugAvg, borderColor:'#EC4899', backgroundColor:'#EC489933', tension:0.35, fill:true }
    ]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{color:txt}}},
      scales:{x:{ticks:{color:txt,maxRotation:60,minRotation:30},grid:{display:false}}, y:{ticks:{color:txt},grid:{color:grid}}} }
  });
}

/* ---------------------------------------------------------------------
   15. SURVEY
--------------------------------------------------------------------- */
let surveyChartInstance = null;
let starRatingValue = 0;

function getSurveyData(){
  try { return JSON.parse(localStorage.getItem('kff_survey') || '[]'); }
  catch(e){ return []; }
}

function setupSurvey(){
  const stars = document.querySelectorAll('#starRating i');
  stars.forEach(star=>{
    star.addEventListener('mouseenter', ()=> paintStars(parseInt(star.dataset.star)));
    star.addEventListener('click', ()=>{ starRatingValue = parseInt(star.dataset.star); paintStars(starRatingValue); });
  });
  document.getElementById('starRating').addEventListener('mouseleave', ()=> paintStars(starRatingValue));

  document.getElementById('surveyForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    if (!starRatingValue){ showToast('Please select a star rating'); return; }
    const checks = [...document.querySelectorAll('.checkbox-pill input:checked')].map(c=>c.value);
    const data = getSurveyData();
    data.push({
      rating: starRatingValue,
      priorities: checks,
      frequency: document.getElementById('surveyFrequency').value,
      comment: document.getElementById('surveyComment').value,
      date: new Date().toISOString()
    });
    localStorage.setItem('kff_survey', JSON.stringify(data));
    showToast('Thanks for your feedback! 🎉');
    document.getElementById('surveyForm').reset();
    starRatingValue = 0; paintStars(0);
    renderSurveyChart();
  });
}

function paintStars(n){
  document.querySelectorAll('#starRating i').forEach(star=>{
    const v = parseInt(star.dataset.star);
    star.className = v <= n ? 'fa-solid fa-star' : 'fa-regular fa-star';
  });
}

function renderSurveyChart(){
  const data = getSurveyData();
  const counts = [1,2,3,4,5].map(r=> data.filter(d=>d.rating===r).length);
  const ctx = document.getElementById('chartSurvey');
  if (surveyChartInstance) surveyChartInstance.destroy();
  surveyChartInstance = new Chart(ctx, {
    type:'bar',
    data:{ labels:['1★','2★','3★','4★','5★'], datasets:[{ data:counts, backgroundColor:['#EF4444','#F59E0B','#EAB308','#84CC16','#22C55E'], borderRadius:6 }]},
    options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:getChartTextColor()},grid:{display:false}}, y:{ticks:{color:getChartTextColor(),stepSize:1},grid:{color:'rgba(127,127,127,0.15)'}}} }
  });
  document.getElementById('surveyCount').textContent = data.length
    ? `${data.length} response${data.length!==1?'s':''} collected so far. Thank you for shaping this platform.`
    : 'No responses yet — be the first to share feedback!';
}

/* ---------------------------------------------------------------------
   16. THEME TOGGLE
--------------------------------------------------------------------- */
function setupTheme(){
  const saved = localStorage.getItem('kff_theme');
  const initial = saved || 'light';
  document.documentElement.setAttribute('data-theme', initial);
  updateThemeIcon(initial);

  document.getElementById('themeToggle').addEventListener('click', ()=>{
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('kff_theme', next);
    updateThemeIcon(next);
    refreshAllChartColors();
  });
}
function updateThemeIcon(theme){
  const icon = document.querySelector('#themeToggle i');
  icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
function refreshAllChartColors(){
  if (currentFood) renderNutriChart(currentFood);
  if (document.getElementById('page-compare').classList.contains('active')) renderComparison();
  if (document.getElementById('page-stats').classList.contains('active')) renderStatsCharts();
  if (document.getElementById('page-survey').classList.contains('active')) renderSurveyChart();
}

/* ---------------------------------------------------------------------
   17. MOBILE MENU
--------------------------------------------------------------------- */
function setupMobileMenu(){
  document.getElementById('menuToggle').addEventListener('click', ()=>{
    document.getElementById('navLinks').classList.toggle('open');
  });
}

/* ---------------------------------------------------------------------
   18. INIT
--------------------------------------------------------------------- */
function init(){
  setupTheme();
  setupNav();
  setupMobileMenu();
  setupDashboardControls();
  setupHeroSearch();

  renderHeroStats();
  renderCategories();
  renderHomeGrids();

  renderCategoryFilters();
  setupExplorerControls();
  applyExplorerFilters();

  setupComparePage();
  setupBMI();
  setupSurvey();
  renderStatsSummary();
  renderSurveyChart();

  setTimeout(()=>{
    document.getElementById('loader').classList.add('hide');
  }, 600);
}

document.addEventListener('DOMContentLoaded', init);