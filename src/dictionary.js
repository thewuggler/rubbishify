/**
 * Cockney Rhyming Slang Dictionary
 *
 * Each entry maps a standard English word/phrase to an array of possible
 * Cockney rhyming slang alternatives. Each alternative has:
 *   - slang: the full rhyming phrase
 *   - short: the abbreviated form (how Cockneys actually use it — drop the rhyming word)
 *   - category: classification for filtering
 *   - rating: 'clean', 'cheeky', or 'naughty'
 *
 * Multiple entries per word prevent repetition. The engine randomly selects.
 */

const SLANG_DICTIONARY = {

  // ========== PEOPLE & RELATIONSHIPS ==========

  "wife": [
    { slang: "trouble and strife", short: "trouble", category: "people", rating: "clean" },
    { slang: "carving knife", short: "carving", category: "people", rating: "clean" },
    { slang: "drum and fife", short: "drum", category: "people", rating: "clean" },
    { slang: "Duchess of Fife", short: "Duchess", category: "people", rating: "clean" },
    { slang: "joy of my life", short: "joy", category: "people", rating: "clean" },
    { slang: "struggle and strife", short: "struggle", category: "people", rating: "cheeky" },
    { slang: "ball and chain of life", short: "ball and chain", category: "people", rating: "cheeky" },
  ],

  "husband": [
    { slang: "pot and pan", short: "pot", category: "people", rating: "clean" },
    { slang: "old man", short: "old man", category: "people", rating: "clean" },
    { slang: "saucepan lid's dad", short: "saucepan's dad", category: "people", rating: "clean" },
  ],

  "friend": [
    { slang: "china plate", short: "china", category: "people", rating: "clean" },
    { slang: "oppo", short: "oppo", category: "people", rating: "clean" },
    { slang: "mucker", short: "mucker", category: "people", rating: "clean" },
    { slang: "skin and blister's mister", short: "skin's mister", category: "people", rating: "cheeky" },
  ],

  "mate": [
    { slang: "china plate", short: "china", category: "people", rating: "clean" },
    { slang: "garden gate", short: "garden", category: "people", rating: "clean" },
    { slang: "tin plate", short: "tin", category: "people", rating: "clean" },
    { slang: "golden gate", short: "golden", category: "people", rating: "clean" },
  ],

  "brother": [
    { slang: "one another", short: "one another", category: "people", rating: "clean" },
    { slang: "manhole cover", short: "manhole", category: "people", rating: "cheeky" },
  ],

  "sister": [
    { slang: "skin and blister", short: "skin", category: "people", rating: "clean" },
    { slang: "blood blister", short: "blood blister", category: "people", rating: "clean" },
    { slang: "kid and blister", short: "kid blister", category: "people", rating: "clean" },
  ],

  "mother": [
    { slang: "one and t'other", short: "one and t'other", category: "people", rating: "clean" },
    { slang: "God love her", short: "God love her", category: "people", rating: "clean" },
  ],

  "father": [
    { slang: "soap and lather", short: "soap", category: "people", rating: "clean" },
    { slang: "didn't ought'er", short: "didn't ought'er", category: "people", rating: "cheeky" },
  ],

  "daughter": [
    { slang: "bricks and mortar", short: "bricks", category: "people", rating: "clean" },
    { slang: "holy water", short: "holy water", category: "people", rating: "clean" },
  ],

  "son": [
    { slang: "bath bun", short: "bath bun", category: "people", rating: "clean" },
    { slang: "currant bun", short: "currant", category: "people", rating: "clean" },
  ],

  "kid": [
    { slang: "saucepan lid", short: "saucepan", category: "people", rating: "clean" },
    { slang: "dustbin lid", short: "dustbin", category: "people", rating: "clean" },
    { slang: "tin lid", short: "tin lid", category: "people", rating: "clean" },
    { slang: "God forbid", short: "God forbid", category: "people", rating: "cheeky" },
  ],

  "kids": [
    { slang: "saucepan lids", short: "saucepans", category: "people", rating: "clean" },
    { slang: "dustbin lids", short: "dustbins", category: "people", rating: "clean" },
    { slang: "tin lids", short: "tin lids", category: "people", rating: "clean" },
    { slang: "God forbids", short: "God forbids", category: "people", rating: "cheeky" },
  ],

  "baby": [
    { slang: "basin of gravy", short: "basin", category: "people", rating: "clean" },
    { slang: "maybe", short: "maybe", category: "people", rating: "cheeky" },
  ],

  "girl": [
    { slang: "twist and twirl", short: "twist", category: "people", rating: "clean" },
    { slang: "mother of pearl", short: "mother of pearl", category: "people", rating: "clean" },
    { slang: "ribbon and curl", short: "ribbon", category: "people", rating: "clean" },
  ],

  "boy": [
    { slang: "pride and joy", short: "pride and joy", category: "people", rating: "clean" },
    { slang: "saveloy", short: "saveloy", category: "people", rating: "clean" },
  ],

  "man": [
    { slang: "pot and pan", short: "pot", category: "people", rating: "clean" },
    { slang: "old baked bean", short: "old baked bean", category: "people", rating: "clean" },
    { slang: "frying pan", short: "frying pan", category: "people", rating: "clean" },
  ],

  "woman": [
    { slang: "gooseberry puddin'", short: "gooseberry", category: "people", rating: "clean" },
    { slang: "her indoors", short: "her indoors", category: "people", rating: "cheeky" },
  ],

  "bloke": [
    { slang: "egg yolk", short: "egg yolk", category: "people", rating: "clean" },
    { slang: "holy smoke", short: "holy smoke", category: "people", rating: "clean" },
  ],

  "boss": [
    { slang: "pitch and toss", short: "pitch and toss", category: "people", rating: "clean" },
    { slang: "Joe Goss", short: "Joe Goss", category: "people", rating: "clean" },
  ],

  "copper": [
    { slang: "grasshopper", short: "grasshopper", category: "people", rating: "clean" },
    { slang: "bottle and stopper", short: "bottle and stopper", category: "people", rating: "clean" },
  ],

  "police": [
    { slang: "bottle and stopper", short: "bottle", category: "people", rating: "clean" },
    { slang: "Old Bill", short: "Old Bill", category: "people", rating: "clean" },
  ],

  "judge": [
    { slang: "Barnaby Rudge", short: "Barnaby", category: "people", rating: "clean" },
    { slang: "smear and smudge", short: "smear", category: "people", rating: "cheeky" },
  ],

  "vicar": [
    { slang: "pie and liquor", short: "pie and liquor", category: "people", rating: "clean" },
    { slang: "nicker", short: "nicker", category: "people", rating: "cheeky" },
  ],

  "stranger": [
    { slang: "right old danger", short: "right old danger", category: "people", rating: "clean" },
    { slang: "Queen's Park Ranger", short: "Queen's Park Ranger", category: "people", rating: "clean" },
  ],

  // ========== BODY PARTS ==========

  "head": [
    { slang: "loaf of bread", short: "loaf", category: "body", rating: "clean" },
    { slang: "lump of lead", short: "lump of lead", category: "body", rating: "clean" },
    { slang: "Uncle Ned", short: "Uncle Ned", category: "body", rating: "clean" },
    { slang: "crust of bread", short: "crust", category: "body", rating: "clean" },
  ],

  "face": [
    { slang: "boat race", short: "boat", category: "body", rating: "clean" },
    { slang: "Chevy Chase", short: "Chevy", category: "body", rating: "clean" },
    { slang: "roach and dace", short: "roach", category: "body", rating: "clean" },
    { slang: "airs and graces", short: "airs", category: "body", rating: "clean" },
    { slang: "kipper and plaice", short: "kipper", category: "body", rating: "clean" },
  ],

  "eyes": [
    { slang: "mince pies", short: "minces", category: "body", rating: "clean" },
    { slang: "meat pies", short: "meats", category: "body", rating: "clean" },
    { slang: "mutton pies", short: "muttons", category: "body", rating: "clean" },
  ],

  "ear": [
    { slang: "bottle of beer", short: "bottle", category: "body", rating: "clean" },
    { slang: "King Lear", short: "King Lear", category: "body", rating: "clean" },
    { slang: "glass of cheer", short: "glass of cheer", category: "body", rating: "clean" },
  ],

  "ears": [
    { slang: "bottles of beers", short: "bottles", category: "body", rating: "clean" },
    { slang: "Britney Spears", short: "Britneys", category: "body", rating: "clean" },
    { slang: "King Lears", short: "King Lears", category: "body", rating: "clean" },
  ],

  "nose": [
    { slang: "ruby rose", short: "ruby", category: "body", rating: "clean" },
    { slang: "fireman's hose", short: "fireman's", category: "body", rating: "clean" },
    { slang: "I suppose", short: "I suppose", category: "body", rating: "clean" },
    { slang: "garden hose", short: "garden hose", category: "body", rating: "clean" },
  ],

  "mouth": [
    { slang: "north and south", short: "north", category: "body", rating: "clean" },
    { slang: "east and south", short: "east and south", category: "body", rating: "clean" },
  ],

  "teeth": [
    { slang: "Hampstead Heath", short: "Hampsteads", category: "body", rating: "clean" },
    { slang: "Roast Beef beneath", short: "roast beef", category: "body", rating: "clean" },
  ],

  "hair": [
    { slang: "Barnet Fair", short: "Barnet", category: "body", rating: "clean" },
    { slang: "Fred Astaire", short: "Fred", category: "body", rating: "clean" },
    { slang: "Tony Blair", short: "Tony", category: "body", rating: "clean" },
  ],

  "legs": [
    { slang: "bacon and eggs", short: "bacons", category: "body", rating: "clean" },
    { slang: "scrambled eggs", short: "scrambleds", category: "body", rating: "clean" },
    { slang: "Scotch pegs", short: "Scotch pegs", category: "body", rating: "clean" },
    { slang: "clothes pegs", short: "clothes pegs", category: "body", rating: "clean" },
    { slang: "ham and eggs", short: "hams", category: "body", rating: "clean" },
  ],

  "feet": [
    { slang: "plates of meat", short: "plates", category: "body", rating: "clean" },
    { slang: "dogs' meat", short: "dogs'", category: "body", rating: "clean" },
  ],

  "hands": [
    { slang: "German bands", short: "Germans", category: "body", rating: "clean" },
    { slang: "Margate Sands", short: "Margates", category: "body", rating: "clean" },
    { slang: "brass bands", short: "brass bands", category: "body", rating: "clean" },
  ],

  "fingers": [
    { slang: "bell ringers", short: "bell ringers", category: "body", rating: "clean" },
    { slang: "long lingers", short: "long lingers", category: "body", rating: "cheeky" },
  ],

  "arm": [
    { slang: "Chalk Farm", short: "Chalk Farm", category: "body", rating: "clean" },
    { slang: "lucky charm", short: "lucky charm", category: "body", rating: "clean" },
    { slang: "fire alarm", short: "fire alarm", category: "body", rating: "clean" },
  ],

  "back": [
    { slang: "hammer and tack", short: "hammer", category: "body", rating: "clean" },
    { slang: "Union Jack", short: "Union Jack", category: "body", rating: "clean" },
    { slang: "Cadillac", short: "Cadillac", category: "body", rating: "clean" },
  ],

  "belly": [
    { slang: "Darby Kelly", short: "Darby", category: "body", rating: "clean" },
    { slang: "Ned Kelly", short: "Ned Kelly", category: "body", rating: "clean" },
    { slang: "jelly belly", short: "jelly", category: "body", rating: "cheeky" },
  ],

  "arse": [
    { slang: "bottle and glass", short: "bottle", category: "body", rating: "naughty" },
    { slang: "Khyber Pass", short: "Khyber", category: "body", rating: "naughty" },
    { slang: "looking glass", short: "looking glass", category: "body", rating: "naughty" },
    { slang: "brass tacks", short: "brass", category: "body", rating: "naughty" },
  ],

  "ass": [
    { slang: "Khyber Pass", short: "Khyber", category: "body", rating: "naughty" },
    { slang: "bottle and glass", short: "bottle", category: "body", rating: "naughty" },
    { slang: "looking glass", short: "looking glass", category: "body", rating: "naughty" },
  ],

  "tits": [
    { slang: "Brad Pitts", short: "Brads", category: "body", rating: "naughty" },
    { slang: "thruppenny bits", short: "thruppennies", category: "body", rating: "naughty" },
    { slang: "Bristols", short: "Bristols", category: "body", rating: "naughty" },
    { slang: "cabbage and bits", short: "cabbages", category: "body", rating: "naughty" },
  ],

  "breasts": [
    { slang: "Bristol Cities", short: "Bristols", category: "body", rating: "naughty" },
    { slang: "Manchester Cities", short: "Manchesters", category: "body", rating: "naughty" },
    { slang: "top of the feasts", short: "top feasts", category: "body", rating: "naughty" },
  ],

  "balls": [
    { slang: "Niagara Falls", short: "Niagaras", category: "body", rating: "naughty" },
    { slang: "cobbler's awls", short: "cobblers", category: "body", rating: "naughty" },
    { slang: "Albert Halls", short: "Alberts", category: "body", rating: "naughty" },
    { slang: "town halls", short: "town halls", category: "body", rating: "naughty" },
    { slang: "Henry Halls", short: "Henrys", category: "body", rating: "naughty" },
  ],

  "dick": [
    { slang: "Hampton Wick", short: "Hampton", category: "body", rating: "naughty" },
    { slang: "dipstick", short: "dipstick", category: "body", rating: "naughty" },
    { slang: "spotted dick", short: "spotted", category: "body", rating: "naughty" },
  ],

  "penis": [
    { slang: "Hampton Wick", short: "Hampton", category: "body", rating: "naughty" },
    { slang: "trolley and bus", short: "trolley", category: "body", rating: "naughty" },
  ],

  "vagina": [
    { slang: "South Carolina", short: "South Carolina", category: "body", rating: "naughty" },
  ],

  "bum": [
    { slang: "Tom and Dick's chum", short: "Tom's chum", category: "body", rating: "naughty" },
    { slang: "plum and rum", short: "plum", category: "body", rating: "naughty" },
  ],

  // ========== MONEY ==========

  "money": [
    { slang: "bread and honey", short: "bread", category: "money", rating: "clean" },
    { slang: "bees and honey", short: "bees", category: "money", rating: "clean" },
    { slang: "sugar and honey", short: "sugar", category: "money", rating: "clean" },
    { slang: "Tom and funny", short: "Tom", category: "money", rating: "clean" },
  ],

  "cash": [
    { slang: "bangers and mash", short: "bangers", category: "money", rating: "clean" },
    { slang: "sausage and mash", short: "sausage", category: "money", rating: "clean" },
    { slang: "Arthur Ashe", short: "Arthur", category: "money", rating: "clean" },
    { slang: "Johnny Cash", short: "Johnny", category: "money", rating: "clean" },
  ],

  "quid": [
    { slang: "saucepan lid", short: "saucepan", category: "money", rating: "clean" },
    { slang: "tea lid", short: "tea lid", category: "money", rating: "clean" },
  ],

  "grand": [
    { slang: "bag of sand", short: "bag of sand", category: "money", rating: "clean" },
  ],

  "penny": [
    { slang: "Abergavenny", short: "Aber", category: "money", rating: "clean" },
    { slang: "Jack Benny", short: "Jack Benny", category: "money", rating: "clean" },
  ],

  "wages": [
    { slang: "rock of ages", short: "rocks", category: "money", rating: "clean" },
    { slang: "greengage stages", short: "greengages", category: "money", rating: "clean" },
  ],

  "salary": [
    { slang: "celery", short: "celery", category: "money", rating: "clean" },
  ],

  "rich": [
    { slang: "Shoreditch", short: "Shoreditch", category: "money", rating: "clean" },
    { slang: "son of a bitch", short: "son of a bitch", category: "money", rating: "naughty" },
  ],

  "poor": [
    { slang: "on the floor", short: "on the floor", category: "money", rating: "clean" },
    { slang: "Rotten Row", short: "Rotten Row", category: "money", rating: "clean" },
  ],

  "skint": [
    { slang: "Boracic lint", short: "boracic", category: "money", rating: "clean" },
    { slang: "Murray Mint", short: "Murray Mint", category: "money", rating: "clean" },
  ],

  // ========== FOOD & DRINK ==========

  "beer": [
    { slang: "pig's ear", short: "pig's", category: "food", rating: "clean" },
    { slang: "Britney Spear", short: "Britney", category: "food", rating: "clean" },
    { slang: "oh my dear", short: "oh my dear", category: "food", rating: "clean" },
    { slang: "crimson and clear", short: "crimson", category: "food", rating: "clean" },
    { slang: "never fear", short: "never fear", category: "food", rating: "clean" },
  ],

  "drink": [
    { slang: "tiddly wink", short: "tiddly", category: "food", rating: "clean" },
    { slang: "kitchen sink", short: "kitchen", category: "food", rating: "clean" },
    { slang: "cuff link", short: "cuff link", category: "food", rating: "clean" },
  ],

  "drunk": [
    { slang: "elephant's trunk", short: "elephant's", category: "food", rating: "clean" },
    { slang: "Brahms and Liszt", short: "Brahms", category: "food", rating: "clean" },
    { slang: "Mozart and Liszt", short: "Mozarted", category: "food", rating: "cheeky" },
    { slang: "Adrian Mole pissed", short: "Adrian Moled", category: "food", rating: "naughty" },
    { slang: "Oliver Twist-ed", short: "Olivered", category: "food", rating: "clean" },
    { slang: "legless as a newt", short: "newted", category: "food", rating: "cheeky" },
    { slang: "scotch mist", short: "scotch misted", category: "food", rating: "cheeky" },
  ],

  "pissed": [
    { slang: "Brahms and Liszt", short: "Brahms", category: "food", rating: "naughty" },
    { slang: "Mozart and Liszt", short: "Mozarted", category: "food", rating: "naughty" },
    { slang: "scotch mist", short: "scotch misted", category: "food", rating: "naughty" },
    { slang: "Oliver Twist", short: "Olivered", category: "food", rating: "naughty" },
  ],

  "tea": [
    { slang: "Rosie Lee", short: "Rosie", category: "food", rating: "clean" },
    { slang: "you and me", short: "you and me", category: "food", rating: "clean" },
    { slang: "Bruce Lee", short: "Bruce Lee", category: "food", rating: "clean" },
    { slang: "Jenny Lee", short: "Jenny", category: "food", rating: "clean" },
  ],

  "water": [
    { slang: "fisherman's daughter", short: "fisherman's", category: "food", rating: "clean" },
    { slang: "didn't oughta", short: "didn't oughta", category: "food", rating: "clean" },
  ],

  "gin": [
    { slang: "Vera Lynn", short: "Vera", category: "food", rating: "clean" },
    { slang: "mortal sin", short: "mortal", category: "food", rating: "cheeky" },
    { slang: "needle and pin", short: "needle", category: "food", rating: "clean" },
  ],

  "wine": [
    { slang: "Calvin Klein", short: "Calvin", category: "food", rating: "clean" },
    { slang: "rise and shine", short: "rise and shine", category: "food", rating: "clean" },
  ],

  "food": [
    { slang: "in the mood", short: "in the mood", category: "food", rating: "clean" },
    { slang: "Robin Hood", short: "Robin Hood", category: "food", rating: "clean" },
  ],

  "bread": [
    { slang: "Uncle Fred", short: "Uncle Fred", category: "food", rating: "clean" },
    { slang: "strike me dead", short: "strike me dead", category: "food", rating: "clean" },
    { slang: "needle and thread", short: "needle", category: "food", rating: "clean" },
  ],

  "curry": [
    { slang: "Ruby Murray", short: "Ruby", category: "food", rating: "clean" },
    { slang: "Pete Murray", short: "Pete", category: "food", rating: "clean" },
  ],

  "steak": [
    { slang: "Joe Blake", short: "Joe Blake", category: "food", rating: "clean" },
  ],

  "pie": [
    { slang: "dog's eye", short: "dog's eye", category: "food", rating: "clean" },
    { slang: "Captain's Sky High", short: "Captain's", category: "food", rating: "clean" },
  ],

  "egg": [
    { slang: "tent peg", short: "tent peg", category: "food", rating: "clean" },
    { slang: "beg, steal, or borrow's leg", short: "beg and borrow", category: "food", rating: "clean" },
  ],

  "sugar": [
    { slang: "hairy hooker", short: "hairy hooker", category: "food", rating: "naughty" },
  ],

  "salt": [
    { slang: "tumble and halt", short: "tumble", category: "food", rating: "clean" },
  ],

  "jam": [
    { slang: "traffic jam", short: "traffic", category: "food", rating: "clean" },
  ],

  "cheese": [
    { slang: "bended knees", short: "bended knees", category: "food", rating: "clean" },
    { slang: "balmy breeze", short: "balmy breeze", category: "food", rating: "clean" },
  ],

  // ========== CLOTHING ==========

  "shirt": [
    { slang: "Dicky Dirt", short: "Dicky", category: "clothing", rating: "clean" },
    { slang: "Uncle Bert", short: "Uncle Bert", category: "clothing", rating: "clean" },
  ],

  "suit": [
    { slang: "whistle and flute", short: "whistle", category: "clothing", rating: "clean" },
    { slang: "bag of fruit", short: "bag of fruit", category: "clothing", rating: "clean" },
  ],

  "hat": [
    { slang: "tit for tat", short: "tit-fer", category: "clothing", rating: "clean" },
    { slang: "this and that", short: "this and that", category: "clothing", rating: "clean" },
  ],

  "coat": [
    { slang: "I'm afloat", short: "I'm afloat", category: "clothing", rating: "clean" },
    { slang: "nanny goat", short: "nanny", category: "clothing", rating: "clean" },
  ],

  "shoes": [
    { slang: "ones and twos", short: "ones and twos", category: "clothing", rating: "clean" },
    { slang: "bottle of booze", short: "bottles", category: "clothing", rating: "clean" },
    { slang: "P's and Q's", short: "P's and Q's", category: "clothing", rating: "clean" },
  ],

  "boots": [
    { slang: "daisy roots", short: "daisies", category: "clothing", rating: "clean" },
    { slang: "Cockney roots", short: "Cockneys", category: "clothing", rating: "clean" },
  ],

  "socks": [
    { slang: "almond rocks", short: "almonds", category: "clothing", rating: "clean" },
    { slang: "Bobby and rocks", short: "Bobbys", category: "clothing", rating: "clean" },
    { slang: "Tilbury Docks", short: "Tilburys", category: "clothing", rating: "clean" },
  ],

  "tie": [
    { slang: "Peckham Rye", short: "Peckham", category: "clothing", rating: "clean" },
    { slang: "fourth of July", short: "fourth of July", category: "clothing", rating: "clean" },
  ],

  "trousers": [
    { slang: "round the houses", short: "round the houses", category: "clothing", rating: "clean" },
    { slang: "council grousers", short: "council grousers", category: "clothing", rating: "cheeky" },
  ],

  "gloves": [
    { slang: "turtle doves", short: "turtles", category: "clothing", rating: "clean" },
    { slang: "hand and shoves", short: "hand and shoves", category: "clothing", rating: "clean" },
  ],

  "glasses": [
    { slang: "working classes", short: "working classes", category: "clothing", rating: "clean" },
  ],

  "wig": [
    { slang: "Irish jig", short: "Irish", category: "clothing", rating: "clean" },
    { slang: "syrup of figs", short: "syrup", category: "clothing", rating: "clean" },
  ],

  // ========== PLACES & TRANSPORT ==========

  "house": [
    { slang: "cat and mouse", short: "cat", category: "places", rating: "clean" },
    { slang: "Wren and mouse", short: "Wren", category: "places", rating: "clean" },
    { slang: "flea and louse", short: "flea", category: "places", rating: "cheeky" },
  ],

  "home": [
    { slang: "Jack Jones", short: "Jack Jones", category: "places", rating: "clean" },
    { slang: "garden gnome", short: "garden gnome", category: "places", rating: "clean" },
  ],

  "door": [
    { slang: "Rory O'More", short: "Rory", category: "places", rating: "clean" },
    { slang: "George and the floor", short: "George", category: "places", rating: "clean" },
  ],

  "floor": [
    { slang: "Rory O'More", short: "Rory", category: "places", rating: "clean" },
    { slang: "Jane Shore", short: "Jane Shore", category: "places", rating: "clean" },
  ],

  "stairs": [
    { slang: "apples and pears", short: "apples", category: "places", rating: "clean" },
    { slang: "Fred Astaires", short: "Freds", category: "places", rating: "clean" },
    { slang: "stocks and shares", short: "stocks", category: "places", rating: "clean" },
  ],

  "window": [
    { slang: "burnt cinder", short: "burnt cinder", category: "places", rating: "clean" },
  ],

  "road": [
    { slang: "frog and toad", short: "frog", category: "places", rating: "clean" },
  ],

  "street": [
    { slang: "field of wheat", short: "field of wheat", category: "places", rating: "clean" },
  ],

  "car": [
    { slang: "jam jar", short: "jam jar", category: "places", rating: "clean" },
    { slang: "la-di-da", short: "la-di-da", category: "places", rating: "clean" },
    { slang: "near and far", short: "near and far", category: "places", rating: "clean" },
  ],

  "bus": [
    { slang: "big fuss", short: "big fuss", category: "places", rating: "clean" },
    { slang: "swear and cuss", short: "swear and cuss", category: "places", rating: "cheeky" },
  ],

  "taxi": [
    { slang: "Joe Baxi", short: "Joe Baxi", category: "places", rating: "clean" },
    { slang: "sherbet dab", short: "sherbet", category: "places", rating: "clean" },
  ],

  "train": [
    { slang: "roar and rain", short: "roar and rain", category: "places", rating: "clean" },
  ],

  "pub": [
    { slang: "rub-a-dub-dub", short: "rub-a-dub", category: "places", rating: "clean" },
    { slang: "nuclear sub", short: "nuclear", category: "places", rating: "clean" },
  ],

  "bar": [
    { slang: "near and far", short: "near and far", category: "places", rating: "clean" },
    { slang: "jack tar", short: "jack tar", category: "places", rating: "clean" },
  ],

  "shop": [
    { slang: "lollipop", short: "lollipop", category: "places", rating: "clean" },
  ],

  "church": [
    { slang: "left in the lurch", short: "left in the lurch", category: "places", rating: "clean" },
  ],

  "jail": [
    { slang: "bucket and pail", short: "bucket", category: "places", rating: "clean" },
    { slang: "Ginger Ale", short: "Ginger", category: "places", rating: "clean" },
  ],

  "prison": [
    { slang: "bucket and pail", short: "bucket", category: "places", rating: "clean" },
  ],

  "bed": [
    { slang: "Uncle Ted", short: "Uncle Ted", category: "places", rating: "clean" },
    { slang: "roses red", short: "roses red", category: "places", rating: "clean" },
  ],

  "table": [
    { slang: "Cain and Abel", short: "Cain and Abel", category: "places", rating: "clean" },
    { slang: "Betty Grable", short: "Betty Grable", category: "places", rating: "clean" },
  ],

  "chair": [
    { slang: "Lionel Blair", short: "Lionel", category: "places", rating: "clean" },
    { slang: "Lord Mayor", short: "Lord Mayor", category: "places", rating: "clean" },
  ],

  "toilet": [
    { slang: "royal boil it", short: "royal", category: "places", rating: "clean" },
    { slang: "shit and spoil it", short: "shit and spoil it", category: "places", rating: "naughty" },
  ],

  "bog": [
    { slang: "Captain's Log", short: "Captain's", category: "places", rating: "naughty" },
  ],

  // ========== ACTIONS & STATES ==========

  "look": [
    { slang: "butcher's hook", short: "butcher's", category: "actions", rating: "clean" },
    { slang: "Captain Hook", short: "Captain", category: "actions", rating: "clean" },
  ],

  "looking": [
    { slang: "having a butcher's hook", short: "having a butcher's", category: "actions", rating: "clean" },
  ],

  "talk": [
    { slang: "rabbit and pork", short: "rabbit", category: "actions", rating: "clean" },
    { slang: "Duke of York", short: "Duke of York", category: "actions", rating: "clean" },
  ],

  "talking": [
    { slang: "rabbiting and porking", short: "rabbiting", category: "actions", rating: "clean" },
    { slang: "going Duke of York", short: "going Duke", category: "actions", rating: "clean" },
  ],

  "say": [
    { slang: "what's the time of day", short: "time of day", category: "actions", rating: "clean" },
  ],

  "walk": [
    { slang: "ball of chalk", short: "ball of chalk", category: "actions", rating: "clean" },
    { slang: "Sheffield walk", short: "Sheffield", category: "actions", rating: "clean" },
  ],

  "run": [
    { slang: "hot cross bun", short: "hot cross", category: "actions", rating: "clean" },
    { slang: "currant bun dash", short: "currant dash", category: "actions", rating: "clean" },
  ],

  "sleep": [
    { slang: "Bo Peep", short: "Bo Peep", category: "actions", rating: "clean" },
    { slang: "hit the deep", short: "hit the deep", category: "actions", rating: "clean" },
  ],

  "eat": [
    { slang: "Bognor Regis treat", short: "Bognor treat", category: "actions", rating: "clean" },
  ],

  "laugh": [
    { slang: "bubble bath", short: "bubble", category: "actions", rating: "clean" },
    { slang: "giraffe", short: "giraffe", category: "actions", rating: "clean" },
    { slang: "having a Turkish bath", short: "having a Turkish", category: "actions", rating: "clean" },
  ],

  "cry": [
    { slang: "have a Ry", short: "have a Ry", category: "actions", rating: "clean" },
    { slang: "needle and eye", short: "needle and eye", category: "actions", rating: "clean" },
  ],

  "lie": [
    { slang: "porky pie", short: "porky", category: "actions", rating: "clean" },
    { slang: "pork pie", short: "pork pie", category: "actions", rating: "clean" },
    { slang: "nelly the lie", short: "nelly", category: "actions", rating: "clean" },
  ],

  "lies": [
    { slang: "porky pies", short: "porkies", category: "actions", rating: "clean" },
    { slang: "pork pies", short: "pork pies", category: "actions", rating: "clean" },
  ],

  "lying": [
    { slang: "telling porkies", short: "telling porkies", category: "actions", rating: "clean" },
  ],

  "fight": [
    { slang: "left and right", short: "left and right", category: "actions", rating: "clean" },
    { slang: "Kilkenny fight", short: "Kilkenny", category: "actions", rating: "clean" },
  ],

  "believe": [
    { slang: "Adam and Eve", short: "Adam and Eve", category: "actions", rating: "clean" },
  ],

  "think": [
    { slang: "tiddlywink", short: "tiddly", category: "actions", rating: "clean" },
    { slang: "pen and ink", short: "pen and ink", category: "actions", rating: "clean" },
  ],

  "know": [
    { slang: "John Cleese show", short: "John Cleese", category: "actions", rating: "clean" },
  ],

  "see": [
    { slang: "eyes on the Rosie Lee", short: "Rosie Lee it", category: "actions", rating: "clean" },
  ],

  "steal": [
    { slang: "half-inch", short: "half-inch", category: "actions", rating: "clean" },
    { slang: "Tommy and wheel", short: "Tommy", category: "actions", rating: "clean" },
  ],

  "stole": [
    { slang: "half-inched", short: "half-inched", category: "actions", rating: "clean" },
  ],

  "stop": [
    { slang: "lollipop", short: "lollipop", category: "actions", rating: "clean" },
  ],

  "go": [
    { slang: "scapa flow", short: "scapa", category: "actions", rating: "clean" },
    { slang: "off like a toe rag", short: "off like a toe rag", category: "actions", rating: "cheeky" },
  ],

  "leave": [
    { slang: "scarper", short: "scarper", category: "actions", rating: "clean" },
    { slang: "on yer bike", short: "on yer bike", category: "actions", rating: "cheeky" },
  ],

  "fuck": [
    { slang: "Donald Duck", short: "Donald", category: "actions", rating: "naughty" },
    { slang: "trolley and truck", short: "trolley", category: "actions", rating: "naughty" },
    { slang: "rubber duck", short: "rubber duck", category: "actions", rating: "naughty" },
    { slang: "Friar Tuck", short: "Friar", category: "actions", rating: "naughty" },
    { slang: "lame duck", short: "lame duck", category: "actions", rating: "naughty" },
  ],

  "shit": [
    { slang: "Tom Tit", short: "Tom Tit", category: "actions", rating: "naughty" },
    { slang: "Brad Pitt", short: "Brad", category: "actions", rating: "naughty" },
    { slang: "William Pitt", short: "William Pitt", category: "actions", rating: "naughty" },
    { slang: "Eartha Kitt", short: "Eartha", category: "actions", rating: "naughty" },
  ],

  "piss": [
    { slang: "gypsy's kiss", short: "gypsy's", category: "actions", rating: "naughty" },
    { slang: "hit and miss", short: "hit and miss", category: "actions", rating: "naughty" },
    { slang: "snake's hiss", short: "snake's", category: "actions", rating: "naughty" },
    { slang: "Rattle and Hiss", short: "Rattle", category: "actions", rating: "naughty" },
  ],

  "wank": [
    { slang: "Barclay's Bank", short: "Barclay's", category: "actions", rating: "naughty" },
    { slang: "J. Arthur Rank", short: "J. Arthur", category: "actions", rating: "naughty" },
    { slang: "Sherman Tank", short: "Sherman", category: "actions", rating: "naughty" },
    { slang: "Yankee Doodle Dank", short: "Yankee Doodle", category: "actions", rating: "naughty" },
  ],

  "shag": [
    { slang: "old kit bag", short: "old kit bag", category: "actions", rating: "naughty" },
    { slang: "Fag and drag", short: "fag and drag", category: "actions", rating: "naughty" },
  ],

  "sex": [
    { slang: "how's your father", short: "how's your father", category: "actions", rating: "naughty" },
    { slang: "Middlesex", short: "Middlesex", category: "actions", rating: "naughty" },
    { slang: "Gregory Pecks", short: "Gregorys", category: "actions", rating: "naughty" },
  ],

  "kiss": [
    { slang: "hit and miss", short: "hit and miss", category: "actions", rating: "cheeky" },
    { slang: "French and Swiss", short: "French and Swiss", category: "actions", rating: "cheeky" },
  ],

  "pregnant": [
    { slang: "up the duff", short: "up the duff", category: "actions", rating: "naughty" },
    { slang: "in the club", short: "in the club", category: "actions", rating: "naughty" },
    { slang: "bun in the oven", short: "bun in the oven", category: "actions", rating: "cheeky" },
  ],

  // ========== EMOTIONS & STATES ==========

  "happy": [
    { slang: "slap and scrappy", short: "slap and scrappy", category: "emotions", rating: "clean" },
    { slang: "nappy-clad and yappy", short: "nappy-clad", category: "emotions", rating: "clean" },
  ],

  "sad": [
    { slang: "mum and dad", short: "mum and dad", category: "emotions", rating: "clean" },
  ],

  "angry": [
    { slang: "Uncle Reg hungry", short: "Uncle Reg", category: "emotions", rating: "clean" },
  ],

  "mad": [
    { slang: "Barking mad", short: "Barking", category: "emotions", rating: "clean" },
    { slang: "gone round the bend", short: "round the bend", category: "emotions", rating: "clean" },
  ],

  "crazy": [
    { slang: "daisy chain lazy", short: "daisy chain", category: "emotions", rating: "clean" },
    { slang: "off his trolley", short: "off his trolley", category: "emotions", rating: "clean" },
  ],

  "tired": [
    { slang: "cream crackered", short: "cream crackered", category: "emotions", rating: "clean" },
    { slang: "knackered", short: "knackered", category: "emotions", rating: "cheeky" },
  ],

  "scared": [
    { slang: "bricking it", short: "bricking it", category: "emotions", rating: "cheeky" },
    { slang: "brown trouser moment", short: "brown trouser", category: "emotions", rating: "naughty" },
  ],

  "cold": [
    { slang: "taters in the mould", short: "taters", category: "emotions", rating: "clean" },
    { slang: "brass monkeys", short: "brass monkeys", category: "emotions", rating: "naughty" },
    { slang: "Jack Frost's gold", short: "Jack Frost'd", category: "emotions", rating: "clean" },
  ],

  "hot": [
    { slang: "peas in the pot", short: "peas in the pot", category: "emotions", rating: "clean" },
  ],

  "sick": [
    { slang: "Uncle Dick", short: "Uncle Dick", category: "emotions", rating: "clean" },
    { slang: "Tom and Dick", short: "Tom and Dick", category: "emotions", rating: "clean" },
  ],

  "dead": [
    { slang: "brown bread", short: "brown bread", category: "emotions", rating: "clean" },
    { slang: "lump of lead", short: "lump of lead", category: "emotions", rating: "clean" },
  ],

  "alive": [
    { slang: "bee in the hive", short: "bee in the hive", category: "emotions", rating: "clean" },
  ],

  "trouble": [
    { slang: "Barney Rubble", short: "Barney", category: "emotions", rating: "clean" },
    { slang: "deep in the bubble", short: "deep in the bubble", category: "emotions", rating: "clean" },
  ],

  "wrong": [
    { slang: "Pete Tong", short: "Pete Tong", category: "emotions", rating: "clean" },
    { slang: "ding dong", short: "ding dong", category: "emotions", rating: "clean" },
  ],

  "right": [
    { slang: "Isle of Wight", short: "Isle of Wight", category: "emotions", rating: "clean" },
  ],

  "true": [
    { slang: "Irish stew", short: "Irish stew", category: "emotions", rating: "clean" },
  ],

  "good": [
    { slang: "Robin Hood", short: "Robin Hood", category: "emotions", rating: "clean" },
    { slang: "Hollywood", short: "Hollywood", category: "emotions", rating: "clean" },
  ],

  "bad": [
    { slang: "sorry and sad", short: "sorry and sad", category: "emotions", rating: "clean" },
    { slang: "Jack the Lad", short: "Jack the Lad", category: "emotions", rating: "cheeky" },
  ],

  "nice": [
    { slang: "sugar and spice", short: "sugar and spice", category: "emotions", rating: "clean" },
  ],

  "great": [
    { slang: "first rate", short: "first rate", category: "emotions", rating: "clean" },
  ],

  "boring": [
    { slang: "Cordon Bleu snoring", short: "Cordon snoring", category: "emotions", rating: "clean" },
  ],

  "funny": [
    { slang: "bread and honey laugh", short: "bread and honey laugh", category: "emotions", rating: "clean" },
  ],

  "alone": [
    { slang: "on your Jack Jones", short: "on your Jack", category: "emotions", rating: "clean" },
    { slang: "Tod Sloan", short: "on your tod", category: "emotions", rating: "clean" },
  ],

  "late": [
    { slang: "Harry Tate", short: "Harry Tate", category: "emotions", rating: "clean" },
  ],

  // ========== NUMBERS ==========

  "one": [
    { slang: "nun", short: "nun", category: "numbers", rating: "clean" },
  ],

  // ========== MISC NOUNS ==========

  "phone": [
    { slang: "dog and bone", short: "dog", category: "misc", rating: "clean" },
    { slang: "Darby and Joan", short: "Darby", category: "misc", rating: "clean" },
    { slang: "Al Capone", short: "Al Capone", category: "misc", rating: "clean" },
  ],

  "television": [
    { slang: "custard and jelly vision", short: "custard", category: "misc", rating: "clean" },
  ],

  "telly": [
    { slang: "custard and jelly", short: "custard", category: "misc", rating: "clean" },
    { slang: "Aunt Nelly", short: "Aunt Nelly", category: "misc", rating: "clean" },
  ],

  "computer": [
    { slang: "Loot and shooter", short: "loot and shooter", category: "misc", rating: "clean" },
  ],

  "time": [
    { slang: "bird lime", short: "bird", category: "misc", rating: "clean" },
    { slang: "lemon and lime", short: "lemon", category: "misc", rating: "clean" },
  ],

  "day": [
    { slang: "give and take display", short: "give and take", category: "misc", rating: "clean" },
  ],

  "night": [
    { slang: "black and white", short: "black and white", category: "misc", rating: "clean" },
  ],

  "morning": [
    { slang: "Gypsy's warning", short: "Gypsy's warning", category: "misc", rating: "clean" },
  ],

  "rain": [
    { slang: "pleasure and pain", short: "pleasure and pain", category: "misc", rating: "clean" },
    { slang: "Mary Jane", short: "Mary Jane", category: "misc", rating: "clean" },
  ],

  "sun": [
    { slang: "currant bun", short: "currant bun", category: "misc", rating: "clean" },
  ],

  "fire": [
    { slang: "Anna Maria", short: "Anna Maria", category: "misc", rating: "clean" },
    { slang: "Obadiah", short: "Obadiah", category: "misc", rating: "clean" },
  ],

  "smoke": [
    { slang: "laugh and joke", short: "laugh and joke", category: "misc", rating: "clean" },
  ],

  "fag": [
    { slang: "oily rag", short: "oily rag", category: "misc", rating: "clean" },
    { slang: "old nag", short: "old nag", category: "misc", rating: "clean" },
  ],

  "cigarette": [
    { slang: "oily rag", short: "oily rag", category: "misc", rating: "clean" },
  ],

  "book": [
    { slang: "Captain Hook", short: "Captain Hook", category: "misc", rating: "clean" },
  ],

  "newspaper": [
    { slang: "linen draper", short: "linen draper", category: "misc", rating: "clean" },
  ],

  "story": [
    { slang: "jackanory", short: "jackanory", category: "misc", rating: "clean" },
  ],

  "joke": [
    { slang: "laugh and smoke", short: "laugh and smoke", category: "misc", rating: "clean" },
  ],

  "word": [
    { slang: "dicky bird", short: "dicky bird", category: "misc", rating: "clean" },
    { slang: "Richard the Third", short: "Richard the Third", category: "misc", rating: "clean" },
  ],

  "words": [
    { slang: "dicky birds", short: "dicky birds", category: "misc", rating: "clean" },
  ],

  "name": [
    { slang: "shake and shame", short: "shake and shame", category: "misc", rating: "clean" },
  ],

  "truth": [
    { slang: "dog's tooth", short: "dog's tooth", category: "misc", rating: "clean" },
  ],

  "fact": [
    { slang: "brass tack", short: "brass tack", category: "misc", rating: "clean" },
  ],

  "facts": [
    { slang: "brass tacks", short: "brass tacks", category: "misc", rating: "clean" },
  ],

  "idea": [
    { slang: "Ikea", short: "Ikea", category: "misc", rating: "clean" },
  ],

  "luck": [
    { slang: "Donald Duck", short: "Donald", category: "misc", rating: "clean" },
    { slang: "Lady Muck", short: "Lady Muck", category: "misc", rating: "clean" },
  ],

  "work": [
    { slang: "Captain Kirk", short: "Captain Kirk", category: "misc", rating: "clean" },
    { slang: "Turkish jerk", short: "Turkish", category: "misc", rating: "cheeky" },
  ],

  "job": [
    { slang: "door knob", short: "door knob", category: "misc", rating: "clean" },
    { slang: "thingamabob", short: "thingamabob", category: "misc", rating: "clean" },
  ],

  "thing": [
    { slang: "Highland fling", short: "Highland fling", category: "misc", rating: "clean" },
  ],

  "nothing": [
    { slang: "sweet Fanny Adams", short: "sweet Fanny Adams", category: "misc", rating: "clean" },
    { slang: "Jack shit", short: "Jack shit", category: "misc", rating: "naughty" },
  ],

  "everything": [
    { slang: "the whole Highland fling", short: "the whole Highland", category: "misc", rating: "clean" },
  ],

  "dog": [
    { slang: "cherry hog", short: "cherry", category: "misc", rating: "clean" },
    { slang: "London fog", short: "London fog", category: "misc", rating: "clean" },
  ],

  "cat": [
    { slang: "this and that", short: "this and that", category: "misc", rating: "clean" },
    { slang: "ball and bat", short: "ball and bat", category: "misc", rating: "clean" },
  ],

  "bird": [
    { slang: "Richard the Third", short: "Richard", category: "misc", rating: "clean" },
  ],

  "horse": [
    { slang: "tomato sauce", short: "tomato sauce", category: "misc", rating: "clean" },
  ],

  "weather": [
    { slang: "bird's feather", short: "bird's feather", category: "misc", rating: "clean" },
  ],

  "soap": [
    { slang: "Bob Hope", short: "Bob Hope", category: "misc", rating: "clean" },
    { slang: "Cape of Good Hope", short: "Cape of Good Hope", category: "misc", rating: "clean" },
  ],

  "paper": [
    { slang: "linen draper", short: "linen draper", category: "misc", rating: "clean" },
  ],

  "bell": [
    { slang: "give us a bell", short: "a bell", category: "misc", rating: "clean" },
  ],

  "photo": [
    { slang: "biscuits and cheese motto", short: "biscuits and cheese", category: "misc", rating: "clean" },
  ],

  "row": [
    { slang: "bull and cow", short: "bull and cow", category: "misc", rating: "clean" },
  ],

  "argument": [
    { slang: "bull and cow", short: "bull and cow", category: "misc", rating: "clean" },
  ],

  "prison": [
    { slang: "bucket and pail", short: "bucket", category: "misc", rating: "clean" },
  ],

  "pain": [
    { slang: "Saddam Hussein", short: "Saddam", category: "misc", rating: "clean" },
    { slang: "Cain and Abel", short: "Cain and Abel", category: "misc", rating: "clean" },
  ],

  "brain": [
    { slang: "Hampstead Lane", short: "Hampstead", category: "misc", rating: "clean" },
  ],

  "game": [
    { slang: "ball of flame", short: "ball of flame", category: "misc", rating: "clean" },
  ],

  "match": [
    { slang: "scratch and snatch", short: "scratch and snatch", category: "misc", rating: "cheeky" },
  ],

  "grass": [
    { slang: "bottle and glass", short: "bottle", category: "misc", rating: "clean" },
    { slang: "snitch", short: "snitch", category: "misc", rating: "cheeky" },
  ],

  "bastard": [
    { slang: "pissed as a custard", short: "custard", category: "misc", rating: "naughty" },
    { slang: "plaster of Paris'd", short: "plaster", category: "misc", rating: "naughty" },
  ],

  "bollocks": [
    { slang: "Jacksons Pollocks", short: "Jacksons", category: "misc", rating: "naughty" },
    { slang: "Sandra Bullocks", short: "Sandras", category: "misc", rating: "naughty" },
  ],

  "crap": [
    { slang: "pony and trap", short: "pony", category: "misc", rating: "naughty" },
    { slang: "horse and trap", short: "horse and trap", category: "misc", rating: "naughty" },
  ],

  "rubbish": [
    { slang: "pony and trap", short: "pony", category: "misc", rating: "cheeky" },
  ],

  "nonsense": [
    { slang: "cobblers", short: "cobblers", category: "misc", rating: "cheeky" },
  ],

  "condom": [
    { slang: "rubber Johnny", short: "rubber Johnny", category: "misc", rating: "naughty" },
    { slang: "French letter", short: "French letter", category: "misc", rating: "naughty" },
  ],

  "idiot": [
    { slang: "berk", short: "berk", category: "misc", rating: "cheeky" },
    { slang: "muppet", short: "muppet", category: "misc", rating: "cheeky" },
    { slang: "wally", short: "wally", category: "misc", rating: "clean" },
    { slang: "plonker", short: "plonker", category: "misc", rating: "cheeky" },
    { slang: "numpty", short: "numpty", category: "misc", rating: "clean" },
  ],

  "stupid": [
    { slang: "Cupid stunts", short: "Cupid", category: "misc", rating: "naughty" },
    { slang: "thick as two short planks", short: "thick as planks", category: "misc", rating: "cheeky" },
  ],

  "fool": [
    { slang: "April fool", short: "April", category: "misc", rating: "clean" },
  ],

  "nerd": [
    { slang: "Richard the Third", short: "Richard", category: "misc", rating: "cheeky" },
  ],

  "arse": [
    { slang: "Khyber Pass", short: "Khyber", category: "body", rating: "naughty" },
    { slang: "bottle and glass", short: "bottle", category: "body", rating: "naughty" },
  ],

  "hands": [
    { slang: "German bands", short: "Germans", category: "body", rating: "clean" },
    { slang: "Margate Sands", short: "Margates", category: "body", rating: "clean" },
  ],

  "swear": [
    { slang: "Lord Mayor affair", short: "Lord Mayor", category: "actions", rating: "cheeky" },
  ],

  "love": [
    { slang: "turtle dove", short: "turtle", category: "emotions", rating: "clean" },
    { slang: "shove and above", short: "shove", category: "emotions", rating: "cheeky" },
  ],

  "darling": [
    { slang: "Rolls Royce starling", short: "Rolls Royce", category: "emotions", rating: "clean" },
  ],

  "crack": [
    { slang: "Jumping Jack", short: "Jumping Jack", category: "misc", rating: "clean" },
  ],

  "knees": [
    { slang: "biscuits and cheese", short: "biscuits", category: "body", rating: "clean" },
    { slang: "birds and bees", short: "birds and bees", category: "body", rating: "clean" },
  ],

  "neck": [
    { slang: "Gregory Peck", short: "Gregory", category: "body", rating: "clean" },
  ],

  "skin": [
    { slang: "thick and thin", short: "thick and thin", category: "body", rating: "clean" },
  ],

  "blood": [
    { slang: "cut the mud", short: "cut the mud", category: "body", rating: "clean" },
  ],

  "heart": [
    { slang: "jam tart", short: "jam tart", category: "body", rating: "clean" },
    { slang: "Lionel Bart", short: "Lionel", category: "body", rating: "clean" },
    { slang: "horse and cart", short: "horse and cart", category: "body", rating: "clean" },
  ],

  "life": [
    { slang: "drum and fife", short: "drum and fife", category: "misc", rating: "clean" },
    { slang: "trouble and strife", short: "trouble", category: "misc", rating: "cheeky" },
    { slang: "Duchess of Fife", short: "Duchess", category: "misc", rating: "clean" },
  ],

  "death": [
    { slang: "last breath", short: "last breath", category: "misc", rating: "clean" },
  ],

  "age": [
    { slang: "bird cage", short: "bird cage", category: "misc", rating: "clean" },
  ],

  "year": [
    { slang: "pig's ear span", short: "pig's ear span", category: "misc", rating: "clean" },
  ],

  "week": [
    { slang: "bubble and squeak", short: "bubble and squeak", category: "misc", rating: "clean" },
  ],

  "today": [
    { slang: "this fine day upon the way", short: "this fine day", category: "misc", rating: "clean" },
  ],

  "tomorrow": [
    { slang: "beg, steal, or borrow", short: "beg steal or borrow", category: "misc", rating: "clean" },
  ],

  "yesterday": [
    { slang: "the other day", short: "the other day", category: "misc", rating: "clean" },
  ],

  "here": [
    { slang: "Shepherd's Bush and near", short: "Shepherd's", category: "misc", rating: "clean" },
  ],

  "there": [
    { slang: "over the Lionel Blair", short: "over the Lionel", category: "misc", rating: "clean" },
  ],

  "somewhere": [
    { slang: "Lord knows where", short: "Lord knows", category: "misc", rating: "clean" },
  ],

  "yes": [
    { slang: "more or less", short: "more or less", category: "misc", rating: "clean" },
  ],

  "no": [
    { slang: "John Doe", short: "John Doe", category: "misc", rating: "clean" },
  ],

  "okay": [
    { slang: "give and take say", short: "all give and take", category: "misc", rating: "clean" },
  ],

  "sorry": [
    { slang: "tom and lorry", short: "tom and lorry", category: "misc", rating: "clean" },
  ],

  "please": [
    { slang: "bended knees", short: "bended knees", category: "misc", rating: "clean" },
  ],

  "thanks": [
    { slang: "Gig and Franks", short: "ta", category: "misc", rating: "clean" },
    { slang: "Sherman tanks", short: "Shermans", category: "misc", rating: "clean" },
  ],

  "cold": [
    { slang: "Potatoes in the mould", short: "taters", category: "misc", rating: "clean" },
    { slang: "brass monkey bold", short: "brass monkeys", category: "misc", rating: "cheeky" },
  ],

  "warm": [
    { slang: "lucky charm warm", short: "lucky charm", category: "misc", rating: "clean" },
  ],

  // ========== COMMON PHRASES ==========

  "have a look": [
    { slang: "have a butcher's hook", short: "have a butcher's", category: "phrases", rating: "clean" },
    { slang: "take a Captain Cook", short: "take a Captain", category: "phrases", rating: "clean" },
  ],

  "tell the truth": [
    { slang: "give us the dog's tooth", short: "give us the dog's tooth", category: "phrases", rating: "clean" },
  ],

  "in trouble": [
    { slang: "in Barney Rubble", short: "in Barney", category: "phrases", rating: "clean" },
    { slang: "in the bubble", short: "in the bubble", category: "phrases", rating: "clean" },
  ],

  "no way": [
    { slang: "on your nelly", short: "on your nelly", category: "phrases", rating: "clean" },
    { slang: "do me a lemon", short: "do me a lemon", category: "phrases", rating: "clean" },
  ],

  "shut up": [
    { slang: "button your lip", short: "button it", category: "phrases", rating: "cheeky" },
    { slang: "put a sock in it", short: "sock in it", category: "phrases", rating: "cheeky" },
  ],

  "get lost": [
    { slang: "on yer bike", short: "on yer bike", category: "phrases", rating: "cheeky" },
    { slang: "sling yer hook", short: "sling yer hook", category: "phrases", rating: "cheeky" },
    { slang: "do one", short: "do one", category: "phrases", rating: "cheeky" },
  ],

  "hello": [
    { slang: "oi oi", short: "oi oi", category: "phrases", rating: "clean" },
    { slang: "wotcha", short: "wotcha", category: "phrases", rating: "clean" },
    { slang: "alright", short: "alright", category: "phrases", rating: "clean" },
  ],

  "goodbye": [
    { slang: "toodle-oo", short: "toodle-oo", category: "phrases", rating: "clean" },
    { slang: "ta-ta", short: "ta-ta", category: "phrases", rating: "clean" },
    { slang: "cheerio", short: "cheerio", category: "phrases", rating: "clean" },
  ],

  "thank you": [
    { slang: "ta very much", short: "ta", category: "phrases", rating: "clean" },
    { slang: "cheers, me old china", short: "cheers me old china", category: "phrases", rating: "clean" },
  ],

};

// ========== COCKNEY EXPRESSIONS (inserted randomly into translations) ==========

const COCKNEY_FILLERS = [
  "innit",
  "know what I mean",
  "blimey",
  "cor blimey",
  "Gordon Bennett",
  "stone me",
  "strike a light",
  "lumme",
  "crikey",
  "bloody hell",
  "bloody Nora",
  "strewth",
  "gawd",
  "bugger me",
  "well I never",
  "do me a favour",
  "leave it out",
  "you're 'aving a laugh",
  "pull the other one",
  "get out of it",
  "behave yourself",
  "go on then",
  "not on your nelly",
  "sod it",
  "bollocks to that",
  "gor blimey Charlie",
];

// Prefixes/suffixes for added authenticity
const COCKNEY_PREFIXES = [
  "Oi,",
  "Right then,",
  "Listen 'ere,",
  "Now then,",
  "Look 'ere,",
  "'Ere,",
  "Well,",
  "Blimey,",
  "Cor,",
  "I tell ya,",
  "Mate,",
];

const COCKNEY_SUFFIXES = [
  ", innit?",
  ", know what I mean?",
  ", mate.",
  ", guv.",
  ", ain't it?",
  ", right?",
  ", and that's the dog's truth.",
  ", if you catch my drift.",
  ", Bob's your uncle.",
  ", Fanny's your aunt.",
  ", and no mistake.",
  ", on me mother's life.",
  ", straight up.",
  ", no word of a porky.",
  ", and that's the brass tacks.",
];

export { SLANG_DICTIONARY, COCKNEY_FILLERS, COCKNEY_PREFIXES, COCKNEY_SUFFIXES };
