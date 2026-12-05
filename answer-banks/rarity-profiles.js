// U.S. high-school familiarity baseline. No tier quotas.
// Per question: Plankton, Too Clever, Schooler, Rare; every other valid answer is Deep Cut.
const HIGH_SCHOOL_RARITIES = {
  // Name a fruit
  0: [
    [
      "apple", "banana", "grape", "lemon", "mango", "orange", "peach", "pear", "pineapple", "strawberry",
      "watermelon"
    ],
    [
      "dragonfruit", "durian", "passionfruit", "starfruit"
    ],
    [
      "apricot", "avocado", "blackberry", "blueberry", "cantaloupe", "cherry", "clementine", "coconut", "cranberry", "grapefruit",
      "honeydew", "kiwi", "lime", "melon", "nectarine", "plum", "pomegranate", "raspberry", "tangerine"
    ],
    [
      "acai", "boysenberry", "date", "elderberry", "fig", "gooseberry", "guava", "jackfruit", "kumquat", "lychee",
      "mulberry", "papaya", "persimmon", "plantain", "pomelo", "quince", "rambutan", "soursop", "yuzu"
    ]
  ],
  // Name a country
  1: [
    [
      "australia", "brazil", "canada", "china", "france", "germany", "india", "italy", "japan", "mexico",
      "russia", "southkorea", "spain", "unitedkingdom", "unitedstates"
    ],
    [
      "iceland", "liechtenstein", "madagascar", "newzealand", "northkorea", "vaticancity"
    ],
    [
      "afghanistan", "argentina", "austria", "belgium", "chile", "colombia", "cuba", "denmark", "egypt", "finland",
      "greece", "indonesia", "iran", "iraq", "ireland", "israel", "netherlands", "norway", "pakistan", "peru",
      "philippines", "poland", "portugal", "saudiarabia", "southafrica", "sweden", "switzerland", "thailand", "turkey", "ukraine",
      "vietnam"
    ],
    [
      "albania", "algeria", "armenia", "azerbaijan", "bahamas", "bangladesh", "belarus", "bhutan", "bolivia", "bosniaandherzegovina",
      "bulgaria", "cambodia", "costarica", "croatia", "czechia", "democraticrepublicofthecongo", "dominicanrepublic", "ecuador", "elsalvador", "estonia",
      "ethiopia", "fiji", "georgia", "ghana", "guatemala", "haiti", "honduras", "hungary", "jamaica", "jordan",
      "kazakhstan", "kenya", "kuwait", "laos", "latvia", "lebanon", "libya", "lithuania", "malaysia", "maldives",
      "monaco", "mongolia", "morocco", "myanmar", "nepal", "nicaragua", "nigeria", "oman", "panama", "paraguay",
      "qatar", "romania", "samoa", "serbia", "singapore", "slovakia", "slovenia", "somalia", "srilanka", "sudan",
      "syria", "tanzania", "tunisia", "uganda", "unitedarabemirates", "uruguay", "uzbekistan", "venezuela", "yemen", "zimbabwe"
    ]
  ],
  // Name an animal
  2: [
    [
      "bear", "bird", "cat", "chicken", "cow", "dog", "duck", "elephant", "fish", "goat",
      "horse", "lion", "monkey", "mouse", "pig", "rabbit", "shark", "sheep", "snake", "squirrel",
      "tiger", "whale"
    ],
    [
      "aardvark", "axolotl", "blobfish", "capybara", "narwhal", "platypus", "quokka"
    ],
    [
      "alligator", "ant", "bat", "beaver", "bee", "bison", "buffalo", "butterfly", "camel", "cheetah",
      "chimpanzee", "crab", "crocodile", "deer", "dolphin", "donkey", "eagle", "fox", "frog", "giraffe",
      "gorilla", "grizzlybear", "guineapig", "hamster", "hedgehog", "hippo", "jaguar", "jellyfish", "kangaroo", "koala",
      "leopard", "lizard", "lobster", "moose", "octopus", "opossum", "orangutan", "otter", "owl", "panda",
      "panther", "parrot", "penguin", "polarbear", "raccoon", "rat", "rhino", "seal", "shrimp", "skunk",
      "sloth", "spider", "turtle", "walrus", "wolf", "zebra"
    ],
    [
      "alpaca", "anaconda", "anglerfish", "anteater", "armadillo", "bobcat", "centipede", "chameleon", "clownfish", "cobra",
      "coyote", "echidna", "emu", "ferret", "flamingo", "gecko", "heron", "hyena", "ibex", "iguana",
      "kiwi", "komododragon", "lemur", "llama", "lynx", "manatee", "meerkat", "newt", "ocelot", "okapi",
      "orca", "ostrich", "pangolin", "peacock", "pelican", "porcupine", "prayingmantis", "pufferfish", "python", "salamander",
      "scorpion", "seahorse", "starfish", "stickinsect", "stingray", "stork", "swordfish", "tapir", "tarantula", "wallaby",
      "wombat", "yak"
    ]
  ],
  // Name a color
  3: [
    [
      "black", "blue", "brown", "gray", "green", "orange", "pink", "purple", "red", "white",
      "yellow"
    ],
    [
      "chartreuse", "cyan", "magenta"
    ],
    [
      "beige", "coral", "crimson", "gold", "indigo", "lavender", "lime", "maroon", "navy", "olive",
      "peach", "silver", "tan", "teal", "turquoise", "violet"
    ],
    [
      "aquamarine", "burgundy", "cerulean", "cobalt", "ecru", "fuchsia", "khaki", "mauve", "ochre", "periwinkle",
      "salmon", "sienna", "taupe", "umber", "vermilion"
    ]
  ],
  // Name a sport
  4: [
    [
      "baseball", "basketball", "boxing", "football", "golf", "hockey", "soccer", "swimming", "tennis", "trackandfield",
      "volleyball"
    ],
    [
      "cricket", "curling", "pickleball"
    ],
    [
      "archery", "badminton", "bowling", "cycling", "fencing", "gymnastics", "iceskating", "karate", "lacrosse", "mixedmartialarts",
      "rowing", "rugby", "running", "skateboarding", "skiing", "snowboarding", "softball", "surfing", "tabletennis", "wrestling"
    ],
    [
      "biathlon", "bobsled", "discgolf", "diving", "equestrian", "fieldhockey", "handball", "judo", "luge", "netball",
      "orienteering", "polo", "racquetball", "skeleton", "squash", "taekwondo", "triathlon", "ultimatefrisbee", "waterpolo", "weightlifting"
    ]
  ],
  // Name a pizza topping
  5: [
    [
      "bacon", "cheese", "ham", "mushroom", "olive", "onion", "pepper", "pepperoni", "sausage"
    ],
    [
      "anchovy", "pineapple"
    ],
    [
      "basil", "beef", "bellpepper", "blackolive", "broccoli", "chicken", "garlic", "jalapeno", "meatball", "mozzarella",
      "spinach", "tomato"
    ],
    [
      "artichoke", "arugula", "burrata", "caper", "corn", "egg", "fig", "goatcheese", "pear", "pesto",
      "potato", "prosciutto", "ricotta", "salami", "shrimp", "truffle"
    ]
  ],
  // Name a musical instrument
  6: [
    [
      "drum", "flute", "guitar", "piano", "saxophone", "trumpet", "violin"
    ],
    [
      "kazoo", "recorder", "triangle"
    ],
    [
      "accordion", "bagpipe", "banjo", "bass", "cello", "clarinet", "harmonica", "harp", "keyboard", "oboe",
      "organ", "trombone", "tuba", "ukulele", "viola", "xylophone"
    ],
    [
      "bassoon", "bongo", "celesta", "conga", "didgeridoo", "erhu", "glockenspiel", "kalimba", "lute", "mandolin",
      "marimba", "ocarina", "oud", "sitar", "sousaphone", "tambourine", "theremin", "timpani", "zither"
    ]
  ],
  // Name a vegetable
  7: [
    [
      "broccoli", "carrot", "celery", "corn", "cucumber", "lettuce", "onion", "pepper", "potato", "spinach",
      "tomato"
    ],
    [
      "artichoke", "eggplant"
    ],
    [
      "asparagus", "beet", "bellpepper", "cabbage", "cauliflower", "garlic", "greenbean", "kale", "mushroom", "pea",
      "pumpkin", "radish", "squash", "sweetpotato", "turnip", "zucchini"
    ],
    [
      "arugula", "bokchoy", "brusselssprouts", "chard", "daikon", "endive", "fennel", "jicama", "kohlrabi", "leek",
      "okra", "parsnip", "rutabaga", "watercress"
    ]
  ],
  // Name a car brand
  8: [
    [
      "audi", "bmw", "chevrolet", "ford", "honda", "mercedes", "nissan", "tesla", "toyota"
    ],
    [
      "bugatti", "ferrari", "lamborghini"
    ],
    [
      "acura", "buick", "cadillac", "dodge", "gmc", "hyundai", "infiniti", "jaguar", "jeep", "kia",
      "landrover", "lexus", "lincoln", "mazda", "porsche", "ram", "subaru", "volkswagen", "volvo"
    ],
    [
      "alfaromeo", "bentley", "fiat", "genesis", "koenigsegg", "lotus", "maserati", "mclaren", "mini", "mitsubishi",
      "pagani", "peugeot", "polestar", "renault", "rivian", "rollsroyce", "saab", "skoda", "suzuki"
    ]
  ],
  // Name a dog breed
  9: [
    [
      "beagle", "bulldog", "chihuahua", "germanshepherd", "goldenretriever", "husky", "labrador", "poodle", "pug"
    ],
    [
      "corgi", "shibainu"
    ],
    [
      "akita", "australianshepherd", "bordercollie", "boxer", "cockerspaniel", "collie", "dachshund", "dalmatian", "doberman", "greatdane",
      "maltese", "pitbull", "pomeranian", "rottweiler", "shihtzu"
    ],
    [
      "basenji", "bernesemountaindog", "bichonfrise", "bloodhound", "borzoi", "komondor", "malamute", "newfoundland", "puli", "saintbernard",
      "saluki", "samoyed", "sharpei", "vizsla", "weimaraner", "whippet"
    ]
  ],
  // Name a US state
  10: [
    [
      "alaska", "arizona", "california", "colorado", "florida", "hawaii", "illinois", "nevada", "newyork", "ohio",
      "texas", "washington"
    ],
    [
      "georgia", "louisiana", "massachusetts", "michigan", "newjersey", "northcarolina", "oregon", "pennsylvania", "tennessee", "utah",
      "virginia"
    ],
    [
      "alabama", "connecticut", "idaho", "indiana", "iowa", "kansas", "kentucky", "maine", "maryland", "minnesota",
      "mississippi", "missouri", "montana", "nebraska", "newmexico", "oklahoma", "southcarolina", "wisconsin"
    ],
    [
      "arkansas", "delaware", "newhampshire", "northdakota", "rhodeisland", "southdakota", "vermont", "westvirginia", "wyoming"
    ]
  ],
  // Name a programming language
  11: [
    [
      "c", "cplusplus", "css", "html", "java", "javascript", "python"
    ],
    [
      "brainfuck", "scratch"
    ],
    [
      "csharp", "go", "kotlin", "lua", "php", "ruby", "rust", "sql", "swift", "typescript",
      "visualbasic"
    ],
    [
      "assembly", "clojure", "cobol", "dart", "fortran", "fsharp", "groovy", "haskell", "julia", "lisp",
      "matlab", "objectivec", "perl", "scala"
    ]
  ],
  // Name a planet or moon
  12: [
    [
      "earth", "jupiter", "mars", "mercury", "moon", "neptune", "saturn", "uranus", "venus"
    ],
    [
      "pluto"
    ],
    [
      "callisto", "europa", "ganymede", "io", "titan"
    ],
    [
      "ceres", "charon", "deimos", "enceladus", "eris", "mimas", "oberon", "phobos", "titania", "triton"
    ]
  ],
  // Name a Greek or Roman god
  13: [
    [
      "aphrodite", "apollo", "ares", "artemis", "athena", "hades", "hera", "hermes", "poseidon", "zeus"
    ],
    [
      "dionysus", "persephone"
    ],
    [
      "cronus", "demeter", "eros", "gaia", "hephaestus", "heracles", "hestia", "jupiter", "mars", "neptune",
      "venus"
    ],
    [
      "bacchus", "ceres", "diana", "hecate", "helios", "janus", "juno", "mercury", "minerva", "nemesis",
      "nike", "nyx", "pan", "pluto", "selene", "vesta", "vulcan"
    ]
  ],
  // Name a board game
  14: [
    [
      "checkers", "chess", "clue", "monopoly", "scrabble"
    ],
    [
      "risk", "settlersofcatan"
    ],
    [
      "backgammon", "battleship", "candyland", "connectfour", "guesswho", "jenga", "life", "operation", "othello", "pictionary",
      "sorry", "stratego", "tickettoride", "trouble"
    ],
    [
      "azul", "carcassonne", "codenames", "dominion", "go", "mahjong", "mancala", "pandemic", "sequence", "terraformingmars",
      "twilightimperium", "wingspan"
    ]
  ],
  // Name a painter
  15: [
    [
      "davinci", "monet", "picasso", "vangogh"
    ],
    [
      "dali"
    ],
    [
      "botticelli", "kahlo", "matisse", "michelangelo", "munch", "pollock", "raphael", "rembrandt", "warhol"
    ],
    [
      "banksy", "basquiat", "caravaggio", "cezanne", "degas", "goya", "hockney", "hopper", "kandinsky", "magritte",
      "manet", "mondrian", "okeeffe", "renoir", "turner", "velazquez", "vermeer"
    ]
  ],
  // Name an ice cream flavor
  16: [
    [
      "chocolate", "cookiesandcream", "mintchocolatechip", "strawberry", "vanilla"
    ],
    [
      "cookiedough", "rockyroad"
    ],
    [
      "banana", "blackcherry", "blueberry", "butterpecan", "caramel", "chocolatechip", "coconut", "coffee", "mango", "matcha",
      "neapolitan", "peanutbutter", "pistachio", "rumraisin"
    ],
    [
      "blacksesame", "bubblegum", "cheesecake", "cottoncandy", "greentea", "lavender", "moosetracks", "redbean", "tiramisu", "ube"
    ]
  ],
  // Name a scientist
  17: [
    [
      "curie", "darwin", "einstein", "galileo", "newton", "tesla"
    ],
    [
      "edison", "hawking"
    ],
    [
      "archimedes", "bohr", "copernicus", "faraday", "franklin", "kepler", "mariecurie", "mendel", "pasteur"
    ],
    [
      "aristotle", "avicenna", "crick", "fermi", "feynman", "goodall", "heisenberg", "hooke", "hubble", "lavoisier",
      "linnaeus", "lovelace", "oppenheimer", "pavlov", "planck", "ptolemy", "rosalindfranklin", "sagan", "schrodinger", "watson"
    ]
  ],
  // Name a type of pasta
  18: [
    [
      "fettuccine", "lasagna", "macaroni", "penne", "ravioli", "spaghetti"
    ],
    [
      "angelhair", "farfalle"
    ],
    [
      "bowtie", "fusilli", "gnocchi", "linguine", "orzo", "rigatoni", "rotini", "tortellini", "ziti"
    ],
    [
      "bucatini", "cannelloni", "cavatappi", "conchiglie", "ditalini", "manicotti", "orecchiette", "pappardelle", "tagliatelle", "vermicelli"
    ]
  ],
  // Name a Shakespeare play
  19: [
    [
      "hamlet", "macbeth", "othello", "romeoandjuliet"
    ],
    [
      "amidsummernightsdream", "thetempest"
    ],
    [
      "asyoulikeit", "henryv", "juliuscaesar", "kinglear", "muchadoaboutnothing", "richardiii", "themerchantofvenice", "thetamingoftheshrew", "twelfthnight"
    ],
    [
      "antonyandcleopatra", "coriolanus", "cymbeline", "loveslabourslost", "measureformeasure", "pericles", "thecomedyoferrors", "thewinterstale", "titusandronicus", "troilusandcressida"
    ]
  ],
  // Name a breakfast food
  20: [
    [
      "bacon", "cereal", "egg", "eggs", "oatmeal", "pancakes", "toast", "waffles"
    ],
    [
      "breakfastburrito", "frenchtoast"
    ],
    [
      "bagel", "biscuit", "boiledegg", "donut", "fruit", "granola", "grits", "hashbrowns", "muffin", "omelet",
      "sausage", "scrambledeggs", "yogurt"
    ],
    [
      "breakfastsandwich", "congee", "croissant", "eggsbenedict", "frittata", "huevosrancheros", "muesli", "quiche", "shakshuka"
    ]
  ],
  // Name a US president
  21: [
    [
      "abrahamlincoln", "barackobama", "biden", "donaldtrump", "franklindroosevelt", "franklinroosevelt", "georgewashington", "jefferson", "joebiden", "johnfkennedy",
      "kennedy", "roosevelt", "theodoreroosevelt", "thomasjefferson", "trump"
    ],
    [
      "grovercleveland", "taft", "williamhowardtaft", "williamtaft"
    ],
    [
      "adams", "andrewjackson", "billclinton", "bush", "carter", "clinton", "dwightdeisenhower", "dwighteisenhower", "ford", "georgehwbush",
      "georgewbush", "geraldford", "harding", "harrytruman", "herberthoover", "hoover", "jackson", "jameskpolk", "jamesmadison", "jamesmonroe",
      "jimmycarter", "johnadams", "johnson", "lyndonbjohnson", "lyndonjohnson", "madison", "monroe", "nixon", "reagan", "richardnixon",
      "ronaldreagan", "truman", "ulyssessgrant", "warrenharding", "wilson", "woodrowwilson"
    ],
    [
      "andrewjohnson", "arthur", "benjaminharrison", "buchanan", "calvincoolidge", "chesteraarthur", "chesterarthur", "coolidge", "fillmore", "franklinpierce",
      "garfield", "harrison", "hayes", "jamesbuchanan", "jamesgarfield", "johnquincyadams", "johntyler", "martinvanburen", "mckinley", "millardfillmore",
      "pierce", "rutherfordbhayes", "taylor", "tyler", "vanburen", "williamhenryharrison", "williammckinley", "zacharytaylor"
    ]
  ],
  // Name a superhero
  22: [
    [
      "batman", "captainamerica", "flash", "hulk", "ironman", "spiderman", "superman", "thor", "wonderwoman"
    ],
    [
      "antman", "deadpool"
    ],
    [
      "aquaman", "blackpanther", "blackwidow", "captainmarvel", "doctorstrange", "greenlantern", "hawkeye", "humantorch", "mrfantastic", "robin",
      "shazam", "storm", "supergirl", "thething", "vision", "wasp", "wolverine"
    ],
    [
      "beastboy", "blackcanary", "blade", "bluebeetle", "cyborg", "daredevil", "doctorfate", "ghostrider", "greenarrow", "ironfist",
      "jessicajones", "lukecage", "moonknight", "nightwing", "plasticman", "raven", "silversurfer", "starfire"
    ]
  ],
  // Name a Disney movie
  23: [
    [
      "aladdin", "bambi", "beautyandthebeast", "cinderella", "dumbo", "frozen", "moana", "thelionking"
    ],
    [
      "atlantis", "treasureplanet"
    ],
    [
      "101dalmatians", "aliceinwonderland", "cars", "coco", "encanto", "findingnemo", "hercules", "insideout", "junglebook", "liloandstitch",
      "littlemermaid", "monstersinc", "mulan", "peterpan", "pinocchio", "pocahontas", "ratatouille", "robinhood", "sleepingbeauty", "snowwhite",
      "tangled", "tarzan", "thelittlemermaid", "toystory", "up", "walle"
    ],
    [
      "aristocats", "bighero6", "blackcauldron", "bolt", "brotherbear", "emperorsnewgroove", "foxandthehound", "greatmousedetective", "homeontherange", "hunchbackofnotredame",
      "meettherobinsons", "oliverandcompany", "wreckitralph"
    ]
  ],
  // Name an app or website
  24: [
    [
      "amazon", "facebook", "google", "instagram", "netflix", "snapchat", "spotify", "tiktok", "twitter", "youtube"
    ],
    [
      "discord", "reddit"
    ],
    [
      "applemaps", "canva", "capcut", "chatgpt", "duolingo", "excel", "facetime", "gmail", "googledocs", "googledrive",
      "googlemaps", "imessage", "linkedin", "microsoftword", "pinterest", "powerpoint", "quizlet", "roblox", "whatsapp", "wikipedia",
      "zoom"
    ],
    [
      "coursera", "desmos", "disneyplus", "dropbox", "figma", "geogebra", "github", "goodreads", "hulu", "khanacademy",
      "notion", "onedrive", "photomath", "signal", "slack", "stackoverflow", "teams", "telegram", "trello", "twitch"
    ]
  ],
  // Name a candy
  25: [
    [
      "jellybeans", "kitkat", "lollipop", "mandms", "reeses", "skittles", "snickers", "starburst", "twix"
    ],
    [
      "jollyrancher", "nerds"
    ],
    [
      "airheads", "butterfinger", "candycorn", "gummybears", "hersheys", "licorice", "milkyway", "poprocks", "rockcandy", "smarties",
      "sourpatchkids", "tootsieroll", "twizzlers", "warheads"
    ],
    [
      "100grand", "3musketeers", "almondjoy", "babyruth", "dovechocolate", "hichew", "mounds", "peeps", "raisinets", "werthers",
      "whoppers"
    ]
  ],
  // Name a fast food restaurant
  26: [
    [
      "burgerking", "chickfila", "mcdonalds", "subway", "tacobell", "wendys"
    ],
    [
      "innout", "raisingcanes"
    ],
    [
      "arbys", "chipotle", "dairyqueen", "dominos", "dunkin", "firehouse", "fiveguys", "jackinthebox", "kentuckyfriedchicken", "pandaexpress",
      "pizzahut", "popeyes", "shakeshack", "sonic", "starbucks", "whataburger"
    ],
    [
      "bojangles", "carlsjr", "checkers", "culvers", "deltaco", "elpolloloco", "hardees", "jerseymikes", "jimmyjohns", "jollibee",
      "quiznos", "whitecastle", "wingstop", "zaxbys"
    ]
  ],
  // Name a Pokemon
  27: [
    [
      "bulbasaur", "charizard", "charmander", "eevee", "pikachu", "squirtle"
    ],
    [
      "ditto", "magikarp", "mewtwo", "snorlax"
    ],
    [
      "blastoise", "charmeleon", "dragonite", "espeon", "fuecoco", "gengar", "greninja", "grookey", "gyarados", "ivysaur",
      "jigglypuff", "leafeon", "litten", "lucario", "meowth", "mew", "popplio", "psyduck", "quaxly", "raichu",
      "rowlet", "scorbunny", "sobble", "sprigatito", "umbreon", "venusaur", "wartortle"
    ],
    [
      "aerodactyl", "alakazam", "arceus", "articuno", "celebi", "chansey", "chespin", "chikorita", "chimchar", "cubone",
      "cyndaquil", "dialga", "fennekin", "froakie", "geodude", "giratina", "groudon", "jirachi", "koffing", "kyogre",
      "kyurem", "lapras", "lickitung", "machamp", "moltres", "mudkip", "onix", "oshawott", "palkia", "piplup",
      "ponyta", "rapidash", "rayquaza", "reshiram", "scyther", "snivy", "tepig", "torchic", "totodile", "treecko",
      "turtwig", "zapdos", "zekrom"
    ]
  ],
  // Name a video game
  28: [
    [
      "amongus", "callofduty", "fortnite", "gta", "mario", "minecraft", "pokemon", "roblox", "valorant", "zelda"
    ],
    [
      "geometrydash", "pacman", "tetris"
    ],
    [
      "animalcrossing", "apexlegends", "brawlstars", "callofdutywarzone", "clashofclans", "clashroyale", "eldenring", "fallguys", "fifa", "grandtheftautov",
      "halo", "justdance", "leagueoflegends", "mariokart", "overwatch", "pokemongo", "reddeadredemption2", "rocketleague", "skyrim", "sonic",
      "stardewvalley", "subnautica", "supermariobros", "supermarioodyssey", "supersmashbrosultimate", "terraria", "undertale", "wiisports"
    ],
    [
      "animalwell", "balatro", "bioshock", "bloodborne", "celeste", "civilization", "counterstrike", "cuphead", "cyberpunk2077", "darksouls",
      "deadcells", "diablo", "discoelysium", "doom", "dota2", "earthbound", "factorio", "finalfantasy", "fireemblem", "hades",
      "halflife", "helldivers2", "hollowknight", "inscryption", "kingdomhearts", "lethalcompany", "metroid", "outerwilds", "persona5", "portal",
      "rimworld", "seaofthieves", "sekiro", "slaythespire", "starcraft", "teamfortress2", "witcher3", "worldofwarcraft"
    ]
  ],
  // Name a cheese
  29: [
    [
      "cheddar", "creamcheese", "mozzarella", "parmesan", "swiss"
    ],
    [
      "bluecheese", "goatcheese"
    ],
    [
      "american", "brie", "camembert", "cottagecheese", "feta", "gouda", "gruyere", "montereyjack", "pepperjack", "provolone",
      "ricotta"
    ],
    [
      "asiago", "burrata", "edam", "gorgonzola", "halloumi", "havarti", "manchego", "mascarpone", "munster", "pecorino",
      "quesofresco", "roquefort"
    ]
  ],
  // Name a dinosaur
  30: [
    [
      "stegosaurus", "trex", "triceratops", "tyrannosaurus", "velociraptor"
    ],
    [
      "brachiosaurus", "spinosaurus"
    ],
    [
      "allosaurus", "ankylosaurus", "brontosaurus", "diplodocus", "parasaurolophus"
    ],
    [
      "apatosaurus", "archaeopteryx", "argentinosaurus", "carnotaurus", "compsognathus", "giganotosaurus", "iguanodon", "mosasaurus", "oviraptor", "pachycephalosaurus",
      "therizinosaurus", "utahraptor"
    ]
  ],
  // Name a Harry Potter character
  31: [
    [
      "draco", "dumbledore", "hagrid", "harry", "hermione", "ron", "snape", "voldemort"
    ],
    [
      "dobby", "sirius"
    ],
    [
      "arthur", "bellatrix", "cedric", "cho", "filch", "fred", "george", "ginny", "hedwig", "lockhart",
      "lucius", "luna", "lupin", "mcgonagall", "molly", "moody", "narcissa", "neville", "pettigrew", "quirrell",
      "umbridge"
    ],
    [
      "bill", "charlie", "fenrirgreyback", "fleur", "flitwick", "griphook", "kingsley", "kreacher", "krum", "peeves",
      "percy", "slughorn", "sprout", "tonks", "trelawney"
    ]
  ],
  // Name a type of tree
  32: [
    [
      "birch", "maple", "oak", "palm", "pine", "willow"
    ],
    [
      "redwood"
    ],
    [
      "apple", "ash", "aspen", "beech", "cedar", "cherry", "elm", "fir", "lemon", "magnolia",
      "olive", "orange", "spruce", "sycamore", "walnut"
    ],
    [
      "acacia", "alder", "banyan", "baobab", "chestnut", "cypress", "dogwood", "eucalyptus", "ginkgo", "hemlock",
      "hickory", "juniper", "larch", "mahogany", "poplar", "sequoia", "teak"
    ]
  ],
  // Name a gemstone
  33: [
    [
      "diamond", "emerald", "ruby", "sapphire"
    ],
    [
      "amethyst", "opal"
    ],
    [
      "agate", "aquamarine", "garnet", "jade", "pearl", "peridot", "quartz", "topaz", "turquoise"
    ],
    [
      "alexandrite", "amber", "citrine", "jasper", "lapislazuli", "malachite", "moonstone", "obsidian", "onyx", "spinel",
      "tanzanite", "tourmaline", "zircon"
    ]
  ],
  // Name a chemical element
  34: [
    [
      "carbon", "gold", "helium", "hydrogen", "iron", "nitrogen", "oxygen", "silver"
    ],
    [
      "neon", "uranium"
    ],
    [
      "aluminum", "argon", "calcium", "chlorine", "copper", "fluorine", "iodine", "lead", "lithium", "magnesium",
      "mercury", "nickel", "phosphorus", "platinum", "potassium", "silicon", "sodium", "sulfur", "tin", "zinc"
    ],
    [
      "antimony", "arsenic", "barium", "beryllium", "bismuth", "boron", "bromine", "cesium", "chromium", "cobalt",
      "gallium", "krypton", "manganese", "plutonium", "radium", "radon", "selenium", "strontium", "technetium", "titanium",
      "tungsten", "xenon"
    ]
  ],
  // Name a type of bread
  35: [
    [
      "baguette", "rye", "sourdough", "wheat", "white"
    ],
    [
      "naan", "pita"
    ],
    [
      "bagel", "bananabread", "brioche", "ciabatta", "cornbread", "flatbread", "focaccia", "garlicbread", "multigrain", "potatobread",
      "pretzel", "pretzelbread", "pumpernickel", "wholewheat"
    ],
    [
      "biscuit", "challah", "chapati", "englishmuffin", "injera", "irishsodabread", "lavash", "matzo", "pandebono", "paratha",
      "roti", "tortilla"
    ]
  ],
  // Name a soft drink
  36: [
    [
      "cocacola", "drpepper", "fanta", "mountaindew", "pepsi", "sprite"
    ],
    [
      "ramune", "rootbeer"
    ],
    [
      "7up", "clubsoda", "creamsoda", "crush", "gingerale", "jarritos", "minutemaid", "sevenup", "snapple", "starry",
      "sunkist", "tonicwater"
    ],
    [
      "bundaberg", "fresca", "incakola", "irnbru", "moxie", "orangina", "schweppes", "shasta", "vernors"
    ]
  ],
  // Name a breakfast cereal
  37: [
    [
      "cheerios", "cinnamontoastcrunch", "cornflakes", "frootloops", "frostedflakes", "luckycharms"
    ],
    [
      "capncrunch", "reesespuffs"
    ],
    [
      "applejacks", "chex", "cocoapebbles", "cocoapuffs", "fruitypebbles", "honeybunchesofoats", "kix", "life", "raisinbran", "ricekrispies",
      "trix"
    ],
    [
      "alphabits", "goldengrahams", "grapenuts", "honeycomb", "muesli", "specialk", "weetabix", "wheaties"
    ]
  ],
  // Name an NBA team
  38: [
    [
      "bulls", "celtics", "heat", "knicks", "lakers", "mavericks", "spurs", "warriors"
    ],
    [
      "76ers", "bucks", "cavaliers", "clippers", "nets", "nuggets", "raptors", "rockets", "suns", "thunder"
    ],
    [
      "grizzlies", "hawks", "jazz", "kings", "magic", "pacers", "pistons", "timberwolves", "trailblazers", "wizards"
    ],
    [
      "hornets", "pelicans"
    ]
  ],
  // Name an NFL team
  39: [
    [
      "49ers", "bears", "bills", "broncos", "chiefs", "cowboys", "dolphins", "eagles", "giants", "packers",
      "patriots", "raiders", "steelers"
    ],
    [
      "bengals", "browns", "buccaneers", "chargers", "jets", "lions", "rams", "ravens", "saints", "seahawks",
      "vikings"
    ],
    [
      "cardinals", "colts", "commanders", "falcons", "jaguars", "panthers", "texans", "titans"
    ],
    [
    ]
  ],
  // Name a world capital
  40: [
    [
      "berlin", "london", "paris", "rome", "tokyo", "washingtondc"
    ],
    [
      "canberra", "ottawa"
    ],
    [
      "amsterdam", "ankara", "athens", "baghdad", "bangkok", "beijing", "brasilia", "brussels", "buenosaires", "cairo",
      "copenhagen", "dublin", "hanoi", "helsinki", "jakarta", "kyiv", "lisbon", "madrid", "manila", "mexicocity",
      "moscow", "newdelhi", "oslo", "prague", "riyadh", "seoul", "stockholm", "tehran", "vienna", "warsaw"
    ],
    [
      "abudhabi", "accra", "addisababa", "algiers", "amman", "beirut", "belgrade", "bern", "bogota", "bratislava",
      "bucharest", "budapest", "capetown", "caracas", "dhaka", "doha", "havana", "islamabad", "jerusalem", "kabul",
      "kathmandu", "lima", "ljubljana", "nairobi", "pretoria", "rabat", "reykjavik", "riga", "santiago", "sofia",
      "tallinn", "tunis", "ulaanbaatar", "vilnius", "wellington", "zagreb"
    ]
  ],
  // Name a river
  41: [
    [
      "allegheny", "amazon", "amudarya", "bluenile", "brazos", "canadian", "chaophraya", "charles", "colorado", "connecticut",
      "cumberland", "daugava", "desmoines", "eastriver", "ganges", "godavari", "han", "hangang", "hanriver", "harlem",
      "hooghly", "hudson", "illinois", "inn", "james", "kabul", "kama", "kansas", "krishna", "magdalena",
      "main", "merrimack", "mississippi", "missouri", "monongahela", "neckar", "nile", "oka", "ottawa", "pearlriver",
      "pecos", "putumayo", "rhine", "rionegro", "sacramento", "sanjoaquin", "sava", "seine", "spree", "stjohns",
      "stlawrence", "tapajos", "tisza", "vltava", "volga", "wabash", "whitenile", "willamette", "wisconsin", "xingu",
      "yalu", "yamuna", "yellowriver"
    ],
    [
      "columbia", "congo", "danube", "euphrates", "fraser", "loire", "mosel", "niger", "ohio", "potomac",
      "riogrande", "saskatchewan", "thames", "tiber", "tigris", "yangtze", "yukon", "zambezi"
    ],
    [
      "amur", "angara", "araguaia", "arges", "atbara", "ayeyarwady", "beas", "benue", "biobio", "brahmaputra",
      "bug", "cauca", "chattahoochee", "chenab", "cuanza", "cunene", "dnieper", "don", "drava", "ebro",
      "elbe", "glomma", "hai", "helmand", "huai", "iguazu", "ili", "indus", "irrawaddy", "irtysh",
      "isar", "ishikari", "jhelum", "jordan", "jurua", "kafue", "kapuas", "kasai", "kaveri", "kemijoki",
      "kennebec", "kolyma", "kuban", "lena", "liao", "mahakam", "maritsa", "mekong", "min", "minnesota",
      "morava", "murray", "nakdong", "narmada", "neman", "ob", "olt", "parana", "penobscot", "po",
      "prut", "purus", "rappahannock", "ravi", "redriver", "rhone", "rufiji", "ruvuma", "sabine", "salween",
      "salzach", "savannah", "shannon", "shinano", "siret", "struma", "sutlej", "syrdarya", "taedong", "tagus",
      "tana", "tombigbee", "tone", "tonlesap", "torne", "trinity", "tugela", "tumen", "ubangi", "ural",
      "vardar", "volkhov", "xi", "yenisei"
    ],
    [
      "abukuma", "agano", "amnok", "arakawa", "arkansas", "avon", "awaash", "boyne", "cagayan", "cheonggyecheon",
      "chikugo", "dee", "delaware", "dniester", "douro", "fuji", "fujiriver", "gambia", "garonne", "geumriver",
      "guadalquivir", "haihe", "hida", "huaihe", "huanghe", "imjin", "jubba", "kinugawa", "kiso", "kitakami",
      "kumariver", "lee", "liaohe", "liffey", "limpopo", "mackenzie", "madeira", "mahanadi", "mainriver", "mersey",
      "meuse", "mogami", "moselle", "nakdongriver", "neva", "oder", "ogowe", "okavango", "orange", "orangeriver",
      "orinoco", "ouriver", "paraguay", "pasig", "platte", "saar", "sagami", "saigawa", "sairiver", "saofrancisco",
      "senegal", "senegalriver", "seomjin", "shabelle", "snake", "songhua", "spey", "sumida", "susquehanna", "taedongriver",
      "tamariver", "tarim", "tay", "tennessee", "tenryu", "tocantins", "tumenriver", "tweed", "uruguay", "vistula",
      "volta", "wye", "yaluriver", "yeongsanriver", "yodo", "yoshino", "zambesi"
    ]
  ],
  // Name a mountain
  42: [
    [
      "everest", "mountfuji", "mountkilimanjaro"
    ],
    [
      "denali", "k2"
    ],
    [
      "matterhorn", "montblanc", "mountelbrus", "mountetna", "mountrainier", "mountsthelens", "mountvesuvius", "mountwhitney", "olympus", "pikespeak"
    ],
    [
      "aconcagua", "annapurna", "bennevis", "chimborazo", "chooyu", "cotopaxi", "kangchenjunga", "lhotse", "makalu", "manaslu",
      "maunakea", "maunaloa", "mounthood", "mountshasta", "mountwashington"
    ]
  ],
  // Name a currency
  43: [
    [
      "dollar", "euro", "peso", "pound", "yen"
    ],
    [
      "rupee", "yuan"
    ],
    [
      "baht", "bitcoin", "franc", "krona", "rand", "real", "ruble", "won"
    ],
    [
      "colon", "dinar", "dirham", "dong", "forint", "krone", "lira", "quetzal", "ringgit", "riyal",
      "rupiah", "shekel", "sol", "taka", "zloty"
    ]
  ],
  // Name a language
  44: [
    [
      "chinese", "english", "french", "german", "japanese", "korean", "mandarin", "russian", "spanish"
    ],
    [
      "arabic", "latin"
    ],
    [
      "americansignlanguage", "cantonese", "dutch", "greek", "hebrew", "hindi", "indonesian", "italian", "polish", "portuguese",
      "signlanguage", "swedish", "tagalog", "thai", "turkish", "ukrainian", "vietnamese"
    ],
    [
      "afrikaans", "amharic", "basque", "bengali", "burmese", "catalan", "czech", "danish", "esperanto", "filipino",
      "finnish", "haitiancreole", "hungarian", "icelandic", "irish", "khmer", "lao", "malay", "mongolian", "nepali",
      "norwegian", "persian", "punjabi", "romanian", "sanskrit", "scottishgaelic", "swahili", "tamil", "telugu", "urdu",
      "welsh", "yiddish", "zulu"
    ]
  ],
  // Name a spice or herb
  45: [
    [
      "basil", "cinnamon", "garlic", "oregano", "pepper", "salt"
    ],
    [
      "paprika", "turmeric"
    ],
    [
      "bayleaf", "cayenne", "chilipowder", "cilantro", "cumin", "dill", "ginger", "mint", "nutmeg", "parsley",
      "peppermint", "rosemary", "sage", "spearmint", "thyme"
    ],
    [
      "allspice", "anise", "cardamom", "fennel", "fenugreek", "lemongrass", "marjoram", "saffron", "staranise", "sumac",
      "tamarind", "tarragon", "vanilla", "zaatar"
    ]
  ],
  // Name a flower
  46: [
    [
      "daffodil", "daisy", "lily", "rose", "sunflower", "tulip"
    ],
    [
      "lotus", "orchid"
    ],
    [
      "carnation", "chrysanthemum", "dandelion", "hibiscus", "hydrangea", "iris", "lavender", "marigold", "peony", "poppy",
      "violet"
    ],
    [
      "azalea", "blackeyedsusan", "bluebell", "camellia", "coneflower", "cosmos", "delphinium", "foxglove", "gardenia", "gerberadaisy",
      "honeysuckle", "jasmine", "magnolia", "petunia", "rhododendron", "sweetwilliam", "zinnia"
    ]
  ],
  // Name a mythical creature
  47: [
    [
      "dragon", "ghost", "unicorn", "vampire", "werewolf", "zombie"
    ],
    [
      "griffin", "phoenix"
    ],
    [
      "bigfoot", "centaur", "cyclops", "elf", "fairy", "gnome", "goblin", "hydra", "kraken", "mermaid",
      "minotaur", "ogre", "pegasus", "sphinx", "troll"
    ],
    [
      "banshee", "basilisk", "behemoth", "cerberus", "chimera", "chupacabra", "harpy", "kelpie", "kitsune", "leviathan",
      "manticore", "satyr", "selkie", "siren", "tengu", "wendigo"
    ]
  ],
  // Name a US city
  48: [
    [
      "atlanta", "bonnersferry", "boston", "chicago", "coloradosprings", "dallas", "dc", "denver", "elpaso", "fruitland",
      "ftlauderdale", "ftworth", "grangeville", "kellogg", "la", "lasvegas", "losangeles", "mesa", "newyork", "newyorkcity",
      "nola", "nyc", "orofino", "philadelphia", "philly", "phoenix", "priestriver", "rupert", "sanantonio", "sandiego",
      "sanfran", "sanfrancisco", "sanjuan", "sf", "vegas", "victor", "wallace"
    ],
    [
      "albuquerque", "anaheim", "anchorage", "arlington", "aurora", "austin", "bakersfield", "baltimore", "buffalo", "charlotte",
      "cincinnati", "cleveland", "columbus", "corpuschristi", "detroit", "fortworth", "fresno", "greensboro", "henderson", "honolulu",
      "houston", "indianapolis", "irvine", "jacksonville", "kansascity", "lexington", "longbeach", "louisville", "memphis", "miami",
      "milwaukee", "minneapolis", "nashville", "newark", "neworleans", "oakland", "oklahomacity", "omaha", "orlando", "pittsburgh",
      "portland", "raleigh", "richmond", "riverside", "sacramento", "saintlouis", "saintpaul", "saltlakecity", "sanjose", "santaana",
      "seattle", "stlouis", "stockton", "stpaul", "tampa", "tucson", "tulsa", "virginiabeach", "washingtondc", "wichita"
    ],
    [
      "akron", "alamosa", "alexandria", "amarillo", "ames", "ammon", "annapolis", "aspen", "atlanticcity", "auburn",
      "augusta", "avon", "barharbor", "basalt", "batonrouge", "bellevue", "bellingham", "bethesda", "bethlehem", "beverlyhills",
      "biloxi", "birmingham", "bisbee", "blackfoot", "bloomington", "boise", "bouldercity", "bowlinggreen", "bozeman", "branson",
      "breckenridge", "bridgeport", "brighton", "broomfield", "brownsville", "buenavista", "bullheadcity", "burley", "burlington", "butte",
      "cairo", "caldwell", "canoncity", "capecoral", "capemay", "carbondale", "carsoncity", "cary", "casper", "castlerock",
      "cedarcity", "champaign", "chandler", "chapelhill", "charleston", "charlottesville", "chattanooga", "chesapeake", "chubbuck", "chulavista",
      "clarksville", "coeurdalene", "columbia", "commercecity", "cooperstown", "corona", "coronado", "cortez", "craig", "creede",
      "cripplecreek", "daytonabeach", "delta", "denton", "desmoines", "destin", "dillon", "dover", "driggs", "dubuque",
      "durango", "durham", "eagle", "edwards", "elkgrove", "emmett", "englewood", "escondido", "estes", "eugene",
      "evans", "evanston", "fairplay", "fayetteville", "flagstaff", "fontana", "fortcollins", "fortlauderdale", "fortmorgan", "fortwayne",
      "fountain", "frankfort", "fredericksburg", "fremont", "frisco", "fruita", "gainesville", "galena", "galveston", "gardencity",
      "gardengrove", "garland", "gatlinburg", "georgetown", "gettysburg", "gilbert", "glendale", "glenwoodsprings", "golden", "grandforks",
      "grandjunction", "grandprairie", "grandrapids", "greatfalls", "greenwich", "greenwoodvillage", "gulfport", "gulfshores", "gunnison", "hailey",
      "harrisburg", "hayden", "hayward", "helena", "hershey", "hialeah", "hilo", "hiltonhead", "hoboken", "hollywood",
      "hotsprings", "huntingtonbeach", "huntsville", "idahofalls", "idahosprings", "iowacity", "irving", "ithaca", "jacksonhole", "jeffersoncity",
      "jerome", "jerseycity", "johnstown", "joliet", "ketchikan", "ketchum", "killeen", "kingman", "knoxville", "kona",
      "kuna", "lagunabeach", "lajolla", "lajunta", "lakehavasucity", "laketahoe", "lakewood", "lamar", "lancaster", "laramie",
      "laredo", "laughlin", "lewiston", "limon", "lincoln", "littlerock", "littleton", "logan", "lonetree", "loveland",
      "lubbock", "lyons", "madison", "malibu", "manitousprings", "mankato", "marfa", "marquette", "mcallen", "mccall",
      "mckinney", "mesquite", "middleton", "midland", "minot", "missoula", "moab", "mobile", "modesto", "monterey",
      "montgomery", "montpelier", "montrose", "morenovalley", "moscow", "mountainhome", "murfreesboro", "myrtlebeach", "mystic", "nantucket",
      "napa", "naperville", "naples", "natchez", "nederland", "newport", "newportbeach", "newportnews", "norfolk", "northglenn",
      "northlasvegas", "oakpark", "oceanside", "ogden", "olathe", "olympia", "ontario", "orem", "overlandpark", "oxford",
      "oxnard", "page", "palisade", "palmbay", "palmdale", "palmsprings", "paloalto", "panamacity", "paonia", "parkcity",
      "parker", "pasadena", "paterson", "payette", "pembrokepines", "pensacola", "peoria", "pierre", "pigeonforge", "plano",
      "plymouth", "pocatello", "pomona", "portsaintlucie", "portstlucie", "postfalls", "poughkeepsie", "prescott", "princeton", "providence",
      "provincetown", "ranchocucamonga", "rapidcity", "rathdrum", "reno", "rexburg", "ridgway", "rifle", "rockford", "roseville",
      "roswell", "saintpetersburg", "salem", "salinas", "salmon", "sanbernardino", "sandpoint", "sanmarcos", "santabarbara", "santaclarita",
      "santacruz", "santamonica", "santarosa", "sarasota", "saratogasprings", "savannah", "schaumburg", "scottsdale", "sedona", "selma",
      "shreveport", "silverthorne", "siouxcity", "siouxfalls", "sitka", "skokie", "snowmassvillage", "sonoma", "southlaketahoe", "southpadreisland",
      "spokane", "springfield", "star", "statecollege", "staugustine", "stcloud", "sterling", "stillwater", "stowe", "stpetersburg",
      "sunnyvale", "superior", "surprise", "syracuse", "tacoma", "tallahassee", "taos", "telluride", "tempe", "thornton",
      "toledo", "tombstone", "traversecity", "tunis", "tupelo", "twinfalls", "urbana", "vail", "vancouver", "vicksburg",
      "visalia", "waco", "walsenburg", "weiser", "wheatridge", "whiteplains", "williamsburg", "windsor", "winstonsalem", "winterpark",
      "wisconsindells", "woodlandpark", "worcester", "wray", "yonkers", "yuma"
    ],
    [
      "aberdeen", "abilene", "afton", "aguilar", "albany", "albenifalls", "albion", "allen", "allentown", "alma",
      "alpharetta", "ameliaisland", "americanfalls", "anaconda", "anacortes", "annarbor", "anniston", "antioch", "antonito", "apalachicola",
      "arco", "arriba", "arvada", "asheville", "ashland", "ashton", "astoria", "athens", "athol", "ault",
      "avondale", "bailey", "bakercity", "bandon", "barrow", "battlementmesa", "bayfield", "baystlouis", "beaufort", "beaumont",
      "beaver", "beaverton", "bend", "bennett", "bentonville", "berkeley", "berthoud", "beulah", "bigsky", "billings",
      "bismarck", "blackforest", "blackhawk", "blacksburg", "blanding", "bliss", "blueriver", "bluff", "bluffton", "bocaraton",
      "boone", "boulder", "bovill", "boyntonbeach", "brockton", "brokenarrow", "brookings", "browning", "brush", "buckeye",
      "burbank", "burns", "calhan", "cambridge", "camden", "cannonbeach", "canton", "carey", "carlsbad", "carmel",
      "carmelbythesea", "carrollton", "cascade", "cashmere", "castledale", "cedaredge", "cedarkey", "cedarrapids", "centennial", "center",
      "centralcity", "challis", "chelan", "cheyenne", "cheyennewells", "chico", "chincoteague", "choteau", "citrusheights", "clarkfork",
      "clearwater", "cleelum", "clinton", "clovis", "coalville", "cocoabeach", "cody", "cokedale", "collbran", "collegestation",
      "columbiafalls", "colville", "como", "concord", "conifer", "conroe", "coosbay", "coppermountain", "coralsprings", "corvallis",
      "costamesa", "cottonwood", "council", "crawford", "crestedbutte", "cupertino", "cusick", "cutbank", "dacono", "dalycity",
      "danville", "dauphinisland", "davenport", "davie", "dayton", "deadwood", "dearborn", "deary", "debeque", "decatur",
      "declo", "deertrail", "delhi", "delnorte", "delraybeach", "deltona", "devilslake", "dickinson", "dillonmontana", "dinosaur",
      "divide", "dodgecity", "dolores", "donnelly", "dothan", "douglas", "doveridaho", "downey", "dubois", "duluth",
      "eads", "eaglecolorado", "eaton", "edinburg", "edison", "edmond", "elcajon", "eldoradosprings", "elgin", "elizabeth",
      "elko", "elkriver", "ellensburg", "elmonte", "ely", "encampment", "erie", "escalante", "estespark", "eufaula",
      "eureka", "eurekamontana", "eurekasprings", "evansville", "everett", "evergreen", "fairbanks", "fairfield", "fairhope", "falcon",
      "fallriver", "fargo", "federalheights", "federalway", "firestone", "fishers", "flagler", "fleming", "flint", "florence",
      "florissant", "forks", "fortbenton", "fortgarland", "fortlupton", "fortmyers", "fortpierce", "fortsmith", "fortwaltonbeach", "fowler",
      "fraser", "frederick", "fridayharbor", "fullerton", "gadsden", "gardiner", "gary", "gastonia", "genesee", "genoa",
      "georgetownidaho", "gilcrest", "gillette", "glasgow", "glendive", "glennsferry", "glenrock", "goldbeach", "gooding", "goodyear",
      "gothic", "granby", "grandisland", "grandlake", "grantspass", "greeley", "greenbay", "greenleaf", "greenriverutah", "greenville",
      "gresham", "gypsum", "hamilton", "hammond", "hampton", "hanover", "harrison", "harrisonburg", "hartford", "haswell",
      "hattiesburg", "havre", "haxtun", "haydenlake", "hebercity", "hermiston", "hesperia", "heyburn", "highpoint", "hillsboro",
      "holly", "holyoke", "homedale", "hoodriver", "hooper", "hope", "horseshoebend", "hotchkiss", "hotsulphursprings", "houma",
      "hudson", "hugo", "hurricane", "idahocity", "ignacio", "independence", "independencepass", "inglewood", "ione", "islamorada",
      "islandpark", "jackson", "jamestown", "johnday", "johnsoncity", "jonesboro", "julesburg", "juliaetta", "juneau", "jupiter",
      "jurupavalley", "kailua", "kalispell", "kamas", "kamiah", "kanab", "kansascitykansas", "kearney", "keenesburg", "kemmerer",
      "kendrick", "kennebunkport", "kennewick", "kent", "kersey", "keylargo", "keystone", "keywest", "kim", "kingsport",
      "kiowa", "kirkland", "kitcarson", "kittyhawk", "klamathfalls", "kootenai", "kremmling", "laconner", "lafayette", "lagrande",
      "lahaina", "lajara", "lakecharles", "lakecity", "lakeland", "lakeview", "lander", "lansing", "lasalle", "lasanimas",
      "lascruces", "lavahotsprings", "laverkin", "laveta", "lawrence", "lawton", "leadville", "leaguecity", "leavenworth", "leesburg",
      "leessummit", "lewes", "lewistown", "lewisville", "libby", "livingston", "livonia", "longbeachwashington", "longmont", "longview",
      "lowell", "lufkin", "lynchburg", "lynn", "mackay", "mackinawcity", "macon", "madras", "maladcity", "manassas",
      "manchester", "mancos", "mandeville", "manhattan", "manila", "manzanola", "marathon", "marble", "marcoisland", "marietta",
      "marsing", "mccammon", "mead", "medford", "medora", "meeker", "melba", "melbourne", "menifee", "menlopark",
      "meridian", "metalinefalls", "mexicanhat", "miamigardens", "midway", "milescity", "milliken", "minturn", "moffat", "monroe",
      "montevista", "monticello", "montpelieridaho", "monument", "morrison", "mosca", "mountainview", "mountainvillage", "mtcrestedbutte", "murrieta",
      "muscleshoals", "nacogdoches", "nagshead", "nampa", "naplesflorida", "nathrop", "naturita", "newbedford", "newbraunfels", "newcastle",
      "newhaven", "newmeadows", "newportoregon", "niagarafalls", "nome", "norman", "northcharleston", "norwalk", "norwood", "notus",
      "nucla", "nunn", "oakcreek", "oakley", "oceancity", "oceansprings", "odessa", "okanogan", "omak", "opelika",
      "ophir", "orange", "orangebeach", "ordway", "osburn", "ouray", "outerbanks", "pagosasprings", "palmcoast", "palmerlake",
      "panguitch", "parachute", "parisidaho", "parma", "passchristian", "paul", "pearland", "pendleton", "penrose", "peyton",
      "philipsburg", "pierce", "pinedale", "platteville", "plummer", "polson", "pompanobeach", "ponderay", "portangeles", "portlandmaine",
      "portsmouth", "porttownsend", "potlatch", "preston", "price", "prineville", "provo", "pueblo", "pueblowest", "puntagorda",
      "quincy", "rangely", "rawlins", "reading", "redding", "redlodge", "redmond", "redstone", "redwoodcity", "rehobothbeach",
      "renton", "republic", "rialto", "richardson", "richfield", "rico", "rigby", "riorancho", "riverton", "roanoke",
      "rochester", "rocksprings", "rockyford", "rockymount", "rogers", "roosevelt", "roseburg", "roslyn", "roundrock", "rye",
      "sagle", "saguache", "saintgeorge", "salida", "salina", "sanangelo", "sandpointidaho", "sandysprings", "sanluis", "sanluisobispo",
      "sanmateo", "santaclara", "santafe", "santamaria", "santefe", "saratoga", "sausalito", "sawpit", "scranton", "seaside",
      "security", "seibert", "sequim", "severance", "shelley", "sheridan", "sheridanlake", "shoshone", "sidney", "silt",
      "silvercliff", "silverton", "simivalley", "simla", "sisters", "slidell", "snowmass", "sodasprings", "somerville", "southbend",
      "southfulton", "sparks", "spartanburg", "spiritlake", "spokanevalley", "springdale", "stamford", "stanley", "stanthony", "starvalley",
      "steamboatsprings", "sterlingheights", "stevensville", "stgeorge", "stmaries", "strasburg", "stratton", "stsimonsisland", "sturgis", "suffolk",
      "sugarcity", "sugarland", "sundance", "sunvalley", "swanvalley", "swink", "temecula", "teton", "texarkana", "thedalles",
      "thermopolis", "thibodaux", "thousandoaks", "tillamook", "timnath", "tomsriver", "tonopah", "tooele", "topeka", "torrance",
      "torrey", "torrington", "tracy", "trenton", "trinidad", "troy", "tuscaloosa", "twinlakes", "twisp", "tybeeisland",
      "tyler", "utica", "utqiagvik", "vacaville", "valdosta", "vallejo", "ventura", "vernal", "verobeach", "victorville",
      "virginiacity", "virginiacitymontana", "wailuku", "walden", "wallawalla", "walsh", "ward", "warren", "waterbury", "wellington",
      "wenatchee", "wendell", "wendover", "westcliffe", "westcovina", "westjordan", "westminster", "westpalmbeach", "westvalleycity", "westyellowstone",
      "wheatland", "whitefish", "whitesulphursprings", "wichitafalls", "widefield", "wilder", "williston", "wilmington", "winchester", "winnemucca",
      "winthrop", "wolfpoint", "woodbridge", "woodstock", "worland", "worley", "yakima", "yampa", "youngstown"
    ]
  ],
  // Name a Star Wars character
  49: [
    [
      "c3po", "chewbacca", "darthvader", "hansolo", "leia", "lukeskywalker", "obiwankenobi", "r2d2", "yoda"
    ],
    [
      "bobafett", "grogu"
    ],
    [
      "bb8", "darthmaul", "finn", "jabba", "kyloren", "lando", "padme", "palpatine", "poedameron", "rey"
    ],
    [
      "admiralackbar", "ahsokatano", "asajjventress", "cadbane", "cassianandor", "countdooku", "ezrabridger", "generalgrievous", "grandmofftarkin", "jangofett",
      "kananjarrus", "kitfisto", "macewindu", "quigonjinn", "sabinewren", "thrawn"
    ]
  ],
  // Name a Lord of the Rings character
  50: [
    [
      "aragorn", "frodo", "gandalf", "gollum", "legolas"
    ],
    [
      "bilbo", "sauron"
    ],
    [
      "arwen", "boromir", "elrond", "galadriel", "gimli", "merry", "pippin", "samwise", "saruman"
    ],
    [
      "balin", "denethor", "eomer", "eowyn", "faramir", "radagast", "theoden", "thorin", "thranduil", "tombombadil",
      "treebeard"
    ]
  ],
  // Name a Nintendo character
  51: [
    [
      "bowser", "donkeykong", "kirby", "link", "luigi", "mario", "peach", "pikachu", "toad", "yoshi",
      "zelda"
    ],
    [
      "ganondorf", "waluigi"
    ],
    [
      "boo", "daisy", "diddykong", "foxmccloud", "inkling", "isabelle", "kingdedede", "lucas", "metaknight", "ness",
      "rosalina", "samus", "shyguy", "tomnook", "wario"
    ],
    [
      "birdo", "captainfalcon", "falco", "ike", "kamek", "marth", "mrgameandwatch", "olimar", "palutena", "pauline",
      "pit", "ridley", "rob", "roy", "shulk", "toadette"
    ]
  ],
  // Name a Pixar movie
  52: [
    [
      "cars", "coco", "findingnemo", "insideout", "insideout2", "monstersinc", "ratatouille", "theincredibles", "toystory", "up",
      "walle"
    ],
    [
      "brave", "elemental", "findingdory", "incredibles2", "luca", "monstersuniversity", "soul", "toystory2", "toystory3", "toystory4",
      "turningred"
    ],
    [
      "abugslife", "cars2", "cars3", "elio", "hoppers", "lightyear", "onward", "thegooddinosaur", "toystory5"
    ],
    [
      "coco2", "incredibles3", "zootopia2"
    ]
  ],
  // Name a card game
  53: [
    [
      "blackjack", "gofish", "poker", "solitaire", "uno", "war"
    ],
    [
      "cardsagainsthumanity", "texasholdem"
    ],
    [
      "applestoapples", "bridge", "crazyeights", "cribbage", "euchre", "explodingkittens", "ginrummy", "hearts", "magicthegathering", "oldmaid",
      "rummy", "slapjack", "spades", "speed", "spit"
    ],
    [
      "baccarat", "canasta", "dobble", "monopolydeal", "phase10", "pinochle", "spotit", "sushigo", "tacocatgoatcheesepizza", "unstableunicorns",
      "whist"
    ]
  ],
  // Name a type of music
  54: [
    [
      "blues", "classical", "country", "hiphop", "jazz", "metal", "pop", "rap", "rock"
    ],
    [
      "edm", "kpop"
    ],
    [
      "alternative", "bluegrass", "disco", "dubstep", "electronic", "emo", "folk", "funk", "gospel", "grunge",
      "house", "indie", "jpop", "opera", "punk", "rb", "reggae", "reggaeton", "soul", "techno",
      "trap"
    ],
    [
      "afrobeat", "ambient", "bossanova", "drumandbass", "flamenco", "hardstyle", "hyperpop", "industrial", "lofi", "metalcore",
      "newwave", "salsa", "samba", "shoegaze", "ska", "swing", "trance"
    ]
  ],
  // Name a type of soup
  55: [
    [
      "chickennoodle", "clamchowder", "tomato", "vegetable"
    ],
    [
      "frenchonion", "ramen"
    ],
    [
      "broccolicheddar", "chickenandrice", "chili", "creamofmushroom", "lentil", "minestrone", "miso", "misosoup", "pho", "potato",
      "splitpea", "wonton"
    ],
    [
      "beefbarley", "bisque", "borscht", "consomme", "eggdropsoup", "gazpacho", "hotandsour", "matzoball", "pozole", "tomyum",
      "tortillasoup"
    ]
  ],
  // Name a type of cookie
  56: [
    [
      "chocolatechip", "oatmealraisin", "peanutbutter", "sugar"
    ],
    [
      "macaron", "snickerdoodle"
    ],
    [
      "biscotti", "doublechocolate", "fortunecookie", "gingerbread", "gingersnap", "macaroon", "oreo", "shortbread", "whitechocolatemacadamia"
    ],
    [
      "blackandwhitecookie", "linzer", "madeleine", "pizzelle", "speculoos", "spritz", "stroopwafel", "thumbprint"
    ]
  ],
  // Name a type of dance
  57: [
    [
      "ballet", "hiphop", "salsa", "tango", "tap", "waltz"
    ],
    [
      "breakdance", "macarena"
    ],
    [
      "chacha", "contemporary", "disco", "flamenco", "foxtrot", "jazz", "linedancing", "moonwalk", "robotdance", "rumba",
      "samba", "squaredance", "swing"
    ],
    [
      "bachata", "bellydance", "bollywood", "housedance", "jive", "krumping", "locking", "merengue", "polka", "popping",
      "quickstep", "shuffledance", "voguing", "waacking"
    ]
  ],
  // Name a school subject
  58: [
    [
      "art", "english", "geography", "gym", "history", "math", "music", "pe", "science"
    ],
    [
      "calculus", "philosophy"
    ],
    [
      "algebra", "band", "biology", "chemistry", "choir", "civics", "computerscience", "drama", "economics", "french",
      "geometry", "government", "health", "physics", "psychology", "sociology", "spanish", "statistics"
    ],
    [
      "accounting", "anatomy", "anthropology", "astronomy", "business", "debate", "environmentalscience", "forensics", "geology", "latin",
      "photography", "robotics", "woodshop"
    ]
  ],
  // Name a bone in the human body
  59: [
    [
      "femur", "fibula", "humerus", "rib", "ribs", "skull", "spine", "tibia"
    ],
    [
      "coccyx", "patella"
    ],
    [
      "clavicle", "jaw", "jawbone", "mandible", "pelvis", "radius", "scapula", "sternum", "ulna", "vertebra"
    ],
    [
      "calcaneus", "ilium", "incus", "ischium", "malleus", "maxilla", "metacarpal", "metatarsal", "parietalbone", "phalanges",
      "pubis", "sacrum", "stapes", "talus"
    ]
  ],
  // Name a European country
  60: [
    [
      "france", "germany", "italy", "russia", "spain", "unitedkingdom"
    ],
    [
      "iceland", "liechtenstein", "vaticancity"
    ],
    [
      "austria", "belgium", "denmark", "finland", "greece", "ireland", "netherlands", "norway", "poland", "portugal",
      "sweden", "switzerland", "turkey", "ukraine"
    ],
    [
      "albania", "armenia", "azerbaijan", "belarus", "bosniaandherzegovina", "bulgaria", "croatia", "czechia", "estonia", "georgia",
      "hungary", "kazakhstan", "latvia", "lithuania", "monaco", "romania", "serbia", "slovakia", "slovenia"
    ]
  ],
  // Name an Asian country
  61: [
    [
      "china", "india", "japan", "russia", "southkorea"
    ],
    [
      "mongolia", "northkorea"
    ],
    [
      "afghanistan", "indonesia", "iran", "iraq", "israel", "pakistan", "philippines", "saudiarabia", "thailand", "turkey",
      "vietnam"
    ],
    [
      "armenia", "azerbaijan", "bangladesh", "bhutan", "cambodia", "georgia", "jordan", "kazakhstan", "kuwait", "laos",
      "lebanon", "malaysia", "maldives", "myanmar", "nepal", "oman", "qatar", "singapore", "srilanka", "syria",
      "unitedarabemirates", "uzbekistan", "yemen"
    ]
  ],
  // Name an African country
  62: [
    [
      "egypt", "kenya", "nigeria", "southafrica"
    ],
    [
      "madagascar", "zimbabwe"
    ],
    [
      "algeria", "democraticrepublicofthecongo", "ethiopia", "ghana", "libya", "morocco", "somalia", "sudan", "tanzania", "tunisia",
      "uganda"
    ],
    [
      "angola", "benin", "botswana", "burundi", "cameroon", "chad", "cotedivoire", "djibouti", "eritrea", "liberia",
      "mali", "mauritania", "mozambique", "namibia", "niger", "rwanda", "senegal", "sierraleone", "southsudan", "togo",
      "zambia"
    ]
  ],
  // Name a US state capital
  63: [
    [
      "atlanta", "austin", "boston", "denver", "honolulu", "nashville", "phoenix", "raleigh", "sacramento", "springfield"
    ],
    [
      "albany", "columbus", "indianapolis", "richmond", "saltlakecity", "tallahassee"
    ],
    [
      "annapolis", "batonrouge", "boise", "charleston", "cheyenne", "columbia", "desmoines", "harrisburg", "hartford", "jackson",
      "juneau", "lansing", "lincoln", "littlerock", "madison", "montgomery", "oklahomacity", "olympia", "providence", "saintpaul",
      "salem", "santafe", "stpaul", "topeka", "trenton"
    ],
    [
      "augusta", "bismarck", "carsoncity", "concord", "dover", "frankfort", "helena", "jeffersoncity", "montpelier", "pierre"
    ]
  ],
  // Name a Norse god or being
  64: [
    [
      "loki", "odin", "thor"
    ],
    [
      "fenrir", "jormungandr"
    ],
    [
      "baldur", "freya", "freyr", "frigg", "heimdall", "hel", "sif", "sleipnir", "tyr", "valkyrie"
    ],
    [
      "bragi", "hodr", "idun", "mimir", "njord", "norns", "ratatoskr", "skadi", "surtr", "vali",
      "vidar", "ymir"
    ]
  ],
  // Name a band or music group
  65: [
    [
      "blackpink", "bts", "imaginedragons", "metallica", "nirvana", "queen", "rollingstones", "thebeatles"
    ],
    [
      "ledzeppelin", "pinkfloyd"
    ],
    [
      "acdc", "aerosmith", "arcticmonkeys", "backstreetboys", "bonjovi", "coldplay", "eagles", "falloutboy", "fleetwoodmac", "foofighters",
      "greenday", "gunsnroses", "journey", "kiss", "linkinpark", "maroon5", "mychemicalromance", "newjeans", "nsync", "oasis",
      "onedirection", "panicatthedisco", "radiohead", "redhotchilipeppers", "straykids", "thewho", "twentyonepilots", "twice", "u2"
    ],
    [
      "abba", "ateez", "blacksabbath", "blink182", "blur", "daftpunk", "deeppurple", "evanescence", "genesis", "gorillaz",
      "ironmaiden", "lesserafim", "megadeth", "paramore", "redvelvet", "rush", "seventeen", "slipknot", "systemofadown", "tameimpala",
      "the1975", "thecranberries", "thecure", "thekillers", "thesmiths", "thestrokes", "vampireweekend", "weezer", "yes"
    ]
  ],
  // Name a singer or rapper
  66: [
    [
      "adele", "arianagrande", "beyonce", "brunomars", "burnaboy", "dababy", "drake", "edsheeran", "elvispresley", "eminem",
      "franksinatra", "jayz", "justinbieber", "kanyewest", "katyperry", "ladygaga", "macmiller", "madonna", "michaeljackson", "offset",
      "prince", "quavo", "rihanna", "roddyricch", "shakira", "snoopdogg", "taylorswift", "tylerthecreator", "wizkid", "xxxtentacion",
      "youngthug"
    ],
    [
      "billieeilish", "cardib", "dojacat", "dualipa", "harrystyles", "jenniferlopez", "kendricklamar", "liluzivert", "lizzo", "megantheestallion",
      "nickiminaj", "oliviarodrigo", "postmalone", "sza", "tems", "theweeknd", "travisscott"
    ],
    [
      "21savage", "50cent", "aliciakeys", "angeliquekidjo", "arethafranklin", "badbunny", "biggie", "billyjoel", "blackcoffee", "bobdylan",
      "bobmarley", "bono", "britneyspears", "brucespringsteen", "carrieunderwood", "celinedion", "chrisbrown", "chrisstapleton", "christinaaguilera", "daddyyankee",
      "davidbowie", "davido", "demilovato", "diamondplatnumz", "dianaross", "dollyparton", "drdre", "eltonjohn", "enriqueiglesias", "ericclapton",
      "erykahbadu", "freddiemercury", "future", "garthbrooks", "gunna", "icecube", "janetjackson", "jbalvin", "jcole", "jimihendrix",
      "johnlegend", "johnlennon", "johnnycash", "juicewrld", "karolg", "kellyclarkson", "lanadelrey", "laurynhill", "lilbaby", "lilnasx",
      "lilwayne", "lorde", "luisfonsi", "lukecombs", "mariahcarey", "maryjblige", "mickjagger", "migos", "mileycyrus", "morganwallen",
      "nas", "nelly", "neyo", "notoriousbig", "ozuna", "paulmccartney", "philcollins", "pink", "pitbull", "playboicarti",
      "psy", "raycharles", "rema", "rickymartin", "rodstewart", "samsmith", "selenagomez", "shaniatwain", "shawnmendes", "sia",
      "steviewonder", "sting", "timmcgraw", "tinaturner", "tupac", "tyla", "usher", "whitneyhouston", "willienelson", "youssoundour",
      "zachbryan"
    ],
    [
      "aaliyah", "agustd", "ai", "alanismorissette", "alanjackson", "algreen", "andywilliams", "annielennox", "arijitsingh", "arrahman",
      "ashanti", "atifaslam", "avicii", "ayumihamasaki", "badshah", "baekhyun", "barrymanilow", "barrywhite", "bensonboone", "bibi",
      "billieholiday", "bingcrosby", "bjork", "blakeshelton", "boa", "bradpaisley", "brandy", "calvinharris", "carlysimon", "caroleking",
      "catstevens", "chakakhan", "changkyun", "chanyeol", "chappellroan", "chen", "cher", "choyongpil", "chungha", "ciara",
      "cl", "crush", "curtismayfield", "cyndilauper", "davidguetta", "deadmau5", "dean", "deanmartin", "debbieharry", "dianakrall",
      "diljitdosanjh", "diplo", "do", "doloresoriordan", "donmclean", "donnasummer", "dprian", "dprlive", "ellafitzgerald", "ellalangley",
      "emmylouharris", "enya", "faithhill", "fergie", "fionaapple", "floridageorgialine", "foxybrown", "gdragon", "georgeezra", "georgestrait",
      "gladysknight", "gloriagaynor", "gordonlightfoot", "gracieabrams", "gwenstefani", "hankwilliams", "harrychapin", "heize", "hikaruutada", "hozier",
      "hwasa", "hyuna", "hyungwon", "im", "insooni", "isaachayes", "iu", "jacksonbrowne", "jamesbay", "jamesblunt",
      "jamestaylor", "janisjoplin", "jasonaldean", "jasonisbell", "jaypark", "jellyroll", "jennie", "jessi", "jhope", "jimcroce",
      "jimin", "jin", "jisoo", "joanjett", "johndenver", "jonimitchell", "jooheon", "jungkook", "jungseunghwan", "kaceymusgraves",
      "kai", "kanebrown", "katebush", "keithurban", "kennychesney", "keyshiacole", "kihyun", "kk", "kriskristofferson", "kyuhyun",
      "laineywilson", "latamangeshkar", "layzhang", "leemija", "leeseungchul", "leesunhee", "leonardcohen", "lewiscapaldi", "lilkim", "lindaronstadt",
      "lisa", "lorettalynn", "louisarmstrong", "luhan", "lukebryan", "luthervandross", "marenmorris", "marshmello", "martinamcbride", "marvingaye",
      "meganmoroney", "merlehaggard", "michaelbuble", "minhyuk", "minzy", "mirandalambert", "missyelliott", "monica", "nahoona", "namieamuro",
      "natkingcole", "neildiamond", "neilyoung", "ninasimone", "noahkahan", "norahjones", "orvillepeck", "otisredding", "parkhyoshin", "patbenatar",
      "patsycline", "pattikim", "pattilabelle", "pattismith", "perrycomo", "rain", "rebamcentire", "rm", "rose", "ryeowook",
      "sabrinacarpenter", "samcooke", "sandarapark", "sarahmclachlan", "sehun", "seotaiji", "shreyaghoshal", "sineadoconnor", "skrillex", "smokeyrobinson",
      "soyou", "stevienicks", "sturgillsimpson", "suga", "suho", "sungsikyung", "sunmi", "taeyang", "taeyeon", "taeyeonsnsd",
      "tammywynette", "tao", "tatemcrae", "teddypendergrass", "thomasrhett", "tompetty", "tonybennett", "top", "toriamos", "trishayearwood",
      "tylerchilders", "uditnarayan", "utadahikaru", "v", "vanmorrison", "warrenzevon", "waylonjennings", "wonho", "xiumin", "yesung",
      "yimjaebeom", "yoyohoneysingh", "yui", "zedd", "zico"
    ]
  ],
  // Name a TV show
  67: [
    [
      "911", "abbottelementary", "arcane", "beef", "bigbangtheory", "bluebloods", "bluey", "boardwalkempire", "breakingbad", "bridgerton",
      "chicagopd", "cobrakai", "dexter", "euphoria", "fallout", "familyguy", "friends", "ghosts", "ginnyandgeorgia", "greysanatomy",
      "heartstopper", "howimetyourmother", "invincible", "lawandordersvu", "lost", "modernfamily", "neverhaveiever", "nursejackie", "onepiece", "onlymurders",
      "onlymurdersinthebuilding", "outerbanks", "parksandrecreation", "prisonbreak", "reservationdogs", "seinfeld", "severance", "shogun", "sixfeetunder", "southpark",
      "spongebobsquarepants", "strangerthings", "succession", "tedlasso", "theamazingrace", "thebear", "theboys", "thegoodplace", "thelastofus", "themandalorian",
      "themarvelousmrsmaisel", "theoffice", "thepenguin", "thequeensgambit", "therookie", "theshield", "thesimpsons", "thesopranos", "thewalkingdead", "thewhitelotus",
      "whatwedointheshadows", "yellowjackets", "youngsheldon"
    ],
    [
      "30rock", "arresteddevelopment", "bettercallsaul", "blackmirror", "brooklynninenine", "cheers", "community", "doctorwho", "downtonabbey", "frasier",
      "gameofthrones", "houseofcards", "houseofthedragon", "madmen", "narcos", "newgirl", "ozark", "peakyblinders", "schittscreek", "scrubs",
      "sherlock", "squidgame", "thecrown", "thegoodfight", "thegoodwife", "thewitcher", "twoandahalfmen", "wednesday"
    ],
    [
      "24", "adifferentworld", "adventuretime", "ahsoka", "allinthefamily", "americandad", "americanidol", "americasgottalent", "andor", "archer",
      "arrow", "arthur", "atlanta", "avatarthelastairbender", "barney", "barry", "battlestargalactica", "bewitched", "bigbrother", "billnyethescienceguy",
      "blackadder", "blackbooks", "blackish", "bluesclues", "bobsburgers", "bojackhorseman", "bones", "borgen", "boymeetsworld", "buffythevampireslayer",
      "callmyagent", "castle", "charmed", "chicagofire", "chicagomed", "criminalminds", "csi", "curbyourenthusiasm", "dancingwiththestars", "dannyphantom",
      "dark", "deadwood", "derrygirls", "dexterslaboratory", "diffrentstrokes", "doratheexplorer", "elite", "elministeriodeltiempo", "empire", "entourage",
      "er", "everybodylovesraymond", "familyfeud", "familyties", "fargo", "fatherted", "fauda", "fawltytowers", "firefly", "fleabag",
      "freshprinceofbelair", "fringe", "fullhouse", "futurama", "gavinandstacey", "gilligansisland", "gilmore", "gilmoregirls", "girlfriends", "girls",
      "glee", "godiegogo", "goodtimes", "gossipgirl", "gravityfalls", "growingpains", "hacks", "halfandhalf", "hannibal", "happydays",
      "hellskitchen", "heroes", "heyarnold", "homeimprovement", "homeland", "house", "ilovelucy", "insecure", "jeopardy", "jimmykimmellive",
      "jimmyneutron", "johnnybravo", "justified", "kingofqueens", "kingofthehill", "lastweektonight", "latenight", "lawandorder", "leaveittobeaver", "lineofduty",
      "livingsingle", "loki", "looneytunes", "lostinspace", "loveisland", "lupin", "madeinheaven", "magicschoolbus", "malcolminthemiddle", "marriedwithchildren",
      "martin", "mash", "masterchef", "misfits", "misterrogersneighborhood", "moesha", "moneyheist", "monk", "montypython", "mrbean",
      "ncis", "onetreehill", "onlyfoolsandhorses", "orangeisthenewblack", "outlander", "pawpatrol", "peppapig", "phineasandferb", "power", "powerpuffgirls",
      "prettylittleliars", "psych", "regularshow", "rickandmorty", "riverdale", "rome", "roseanne", "rugrats", "rupaulsdragrace", "sacredgames",
      "sanfordandson", "saturdaynightlive", "savedbythebell", "scoobydoo", "sesamestreet", "sexandthecity", "siliconvalley", "sistersister", "skam", "skins",
      "smallville", "sonsofanarchy", "spongebob", "startrek", "suits", "supergirl", "supernatural", "survivor", "tehran", "teletubbies",
      "that70sshow", "theaddamsfamily", "theamericans", "theandygriffithshow", "thebachelor", "thebachelorette", "thebookofbobafett", "thebradybunch", "thebridge", "thecosbyshow",
      "thedailyshow", "thefairlyoddparents", "theflash", "thegoldengirls", "thegooddoctor", "thegreatbritishbakeoff", "theinbetweeners", "thejeffersons", "thelastkingdom", "thelateshow",
      "thementalist", "themunsters", "thenewsroom", "theoc", "theofficeuk", "theparkers", "thepriceisright", "thethickofit", "thetonightshow", "thetudors",
      "thetwilightzone", "theumbrellaacademy", "thevoice", "thewestwing", "thewiggles", "thewire", "thewonderyears", "thexfiles", "thisisus", "thomasthetankengine",
      "tomandjerry", "topgear", "truedetective", "twinpeaks", "vampirediaries", "veep", "vikings", "wandavision", "weeds", "westworld",
      "wheeloffortune", "xfiles", "yellowstone"
    ],
    [
      "500questions", "8outof10cats", "aliceinborderland", "allofusaredead", "alteredcarbon", "americancrimestory", "americanhorrorstory", "americanninjawarrior", "angel", "autumninmyheart",
      "babylon5", "badsisters", "bakeoff", "banshee", "batesmotel", "beatshazam", "betterthings", "beverlyhills90210", "biglittlelies", "blackbird",
      "blacksails", "bluelights", "bodies", "boysoverflowers", "bridesheadrevisited", "broadchurch", "businessproposal", "cagneyandlacey", "carnivale", "charliesangels",
      "coffeeprince", "columbo", "countdown", "crashlandingonyou", "daejanggeum", "dallas", "darkmatter", "darkwinds", "dawsonscreek", "deadlikeme",
      "dealornodeal", "descendantsofthesun", "detectorists", "dollhouse", "dragrace", "dynasty", "extraordinaryattorneywoo", "falconcrest", "fantasyisland", "farscape",
      "fearfactor", "felicity", "fightmyway", "flowerofevil", "forallmankind", "foundation", "freaksandgeeks", "ghostsuk", "goblin", "haltandcatchfire",
      "happyvalley", "haveigotnewsforyou", "hawaiifiveo", "hellbound", "hillstreetblues", "hospitalplaylist", "hoteldelluna", "iclaudius", "insideno9", "isitcake",
      "itaewonclass", "itsokaytonotbeokay", "jerseyshore", "jewelinthepalace", "keepingupwiththekardashians", "killjoys", "kingdom", "kingtheland", "knightrider", "knotslanding",
      "kojak", "lagunabeach", "littlefireseverywhere", "littlewomen", "lostgirl", "loveisblind", "lovelyrunner", "magnumpi", "maid", "mareofeasttown",
      "matlock", "melroseplace", "miamivice", "midnightdiner", "midnightmass", "millionaire", "mindhunter", "mocktheweek", "moonlighting", "mouse",
      "moving", "mrrobot", "mrsunshine", "murdershewrote", "mylovefromthestar", "myname", "mysocalledlife", "nailedit", "nashville", "ninjawarrior",
      "normalpeople", "onlyconnect", "orphanblack", "ourbelovedsummer", "oz", "pachinko", "partyoffive", "patriot", "peepshow", "pennydreadful",
      "penthouse", "perrymason", "personofinterest", "pointless", "pose", "prisonplaybook", "pushingdaisies", "qi", "quantumleap", "queenoftears",
      "queereye", "racketboys", "ramy", "rectify", "reply1988", "reply1994", "reply1997", "revolution", "roadrules", "roswell",
      "rubicon", "runon", "secretgarden", "sellingsunset", "sharpobjects", "shrinking", "signal", "silo", "skycastle", "slowhorses",
      "smash", "snowdrop", "spaced", "stargatesg1", "starskyandhutch", "startup", "stationeleven", "stelsewhere", "stranger", "strongwomandobongsoon",
      "sweethome", "taskmaster", "terracehouse", "the100", "theafterparty", "theateam", "thechase", "thecircle", "thecurse", "thediplomat",
      "theexpanse", "thefall", "thefloor", "theglory", "thegreatbritishbakingshow", "thehauntingofhillhouse", "theheirs", "thehills", "theitcrowd", "thek2",
      "thekardashians", "theknick", "theleagueofgentlemen", "theleftovers", "theloveboat", "themorningshow", "thenightof", "theoutsider", "thepenthouse", "theprisoner",
      "therealworld", "thesinner", "theterror", "thetraitors", "thirtysomething", "thisisgoingtohurt", "tippingpoint", "toohottohandle", "tunnel", "twentyfivetwentyone",
      "undeclared", "underthebannerofheaven", "universitychallenge", "veronicamars", "vincenzo", "voice", "warrior", "watchmen", "weakestlink", "weakheroclass1",
      "weightliftingfairykimbokjoo", "whatswrongwithsecretarykim", "whenthecamelliablooms", "whowantstobeamillionaire", "wintersonata", "wipeout", "wonderfalls", "wouldilietoyou"
    ]
  ],
  // Name a movie
  68: [
    [
      "achristmasstory", "acrossthespiderverse", "anchorman", "avatar", "avatarthewayofwater", "avengersendgame", "avengersinfinitywar", "barbie", "batman", "blackpantherwakandaforever",
      "bridesmaids", "deadpoolandwolverine", "despicableme", "despicableme4", "doctorstrangemultiverseofmadness", "elemental", "elf", "et", "findingnemo", "forrestgump",
      "frozen", "glassonion", "guardiansofthegalaxyvol3", "harrypotter", "insideout2", "ironman", "jaws", "johnwickchapter4", "kungfupanda4", "legallyblonde",
      "littlewomen", "marypoppins", "meangirls", "miracleon34thstreet", "missionimpossibledeadreckoning", "missionimpossiblefallout", "oppenheimer", "pussinbootsthelastwish", "shrek", "spiderman",
      "spidermanintothespiderverse", "spidermannowayhome", "starwars", "stepbrothers", "talladeganights", "theavengers", "thegreatgatsby", "thegrinch", "thehangover", "thelionking",
      "thematrix", "thesupermariobrosmovie", "thorragnarok", "titanic", "topgun", "topgunmaverick", "toystory", "tropicthunder", "westsidestory", "wonka",
      "zoolander"
    ],
    [
      "alien", "aliens", "backtothefuture", "braveheart", "casablanca", "citizenkane", "diehard", "dirtydancing", "ferrisbuellersdayoff", "fightclub",
      "flashdance", "footloose", "ghostbusters", "gladiator", "gonewiththewind", "goodfellas", "grease", "homealone", "inception", "indianajones",
      "interstellar", "itsawonderfullife", "jurassicpark", "predator", "psycho", "pulpfiction", "raidersofthelostark", "rambo", "rocky", "saturdaynightfever",
      "sixteencandles", "terminator", "thebreakfastclub", "thedarkknight", "thegodfather", "theshawshankredemption", "thewizardofoz"
    ],
    [
      "101dalmatians", "abouttime", "aceventura", "airplane", "akira", "aladdin", "anightmareonelmstreet", "animalhouse", "apollo13", "aquaman",
      "aquietplace", "armageddon", "arrival", "bambi", "beautyandthebeast", "beetlejuice", "big", "bighero6", "blackpanther", "bladerunner",
      "brucealmighty", "caddyshack", "captainamerica", "carrie", "cars", "casinoroyale", "castaway", "cinderella", "cloverfield", "clueless",
      "coco", "coraline", "corpsebride", "crazyrichasians", "crouchingtiger", "crouchingtigerhiddendragon", "deadpool", "deepimpact", "divergent", "djangounchained",
      "doctorstrange", "drivemycar", "dumbanddumber", "dumbo", "dune", "edwardscissorhands", "encanto", "eternalsunshineofthespotlessmind", "everythingeverywhereallatonce", "exmachina",
      "fastandfurious", "finaldestination", "fridaythe13th", "getout", "ghostintheshell", "godzilla", "goldfinger", "gonegirl", "gravity", "groundhogday",
      "guardiansofthegalaxy", "halloween", "hannibal", "her", "hercules", "hereditary", "hero", "houseofflyingdaggers", "howlsmovingcastle", "howtotrainyourdragon",
      "hungergames", "iceage", "independenceday", "inglouriousbasterds", "insideout", "insidious", "irobot", "irongiant", "it", "jamesbond",
      "johnwick", "joker", "justiceleague", "killbill", "kingkong", "kingsman", "knivesout", "knockedup", "kungfupanda", "ladyandthetramp",
      "lalaland", "liarliar", "logan", "lordoftherings", "loveactually", "luca", "madagascar", "madmaxfuryroad", "manofsteel", "mazerunner",
      "meninblack", "midsommar", "minions", "minorityreport", "missionimpossible", "moana", "monstersinc", "montypythonandtheholygrail", "mrsdoubtfire", "mulan",
      "myneighbortotoro", "narnia", "nationallampoonschristmasvacation", "nationaltreasure", "nocountryforoldmen", "nope", "nottinghill", "oldboy", "pacificrim", "paranormalactivity",
      "parasite", "pinocchio", "piratesofthecaribbean", "pocahontas", "poorthings", "prettywoman", "prideandprejudice", "princessmononoke", "ralphbreakstheinternet", "ratatouille",
      "reservoirdogs", "robinhood", "romeoandjuliet", "savingprivateryan", "saw", "schindlerslist", "scream", "se7en", "sevensamurai", "shoplifters",
      "signs", "silenceofthelambs", "sing", "singinintherain", "skyfall", "sleepingbeauty", "sleeplessinseattle", "sleepyhollow", "snowwhite", "soul",
      "spiritedaway", "splash", "suicidesquad", "superbad", "superman", "taken", "tangled", "tarzan", "thebatman", "thebourneidentity",
      "theconjuring", "thedayaftertomorrow", "thedeparted", "theequalizer", "theexorcist", "thegreatestshowman", "thegreenmile", "thegrudge", "thehobbit", "theincredibles",
      "thejunglebook", "thelegomovie", "thelittlemermaid", "themartian", "themask", "themummy", "thenightmarebeforechristmas", "thenotebook", "theothers", "theprincessbride",
      "therevenant", "therewillbeblood", "thering", "thesecretlifeofpets", "theshining", "thesixthsense", "thesocialnetwork", "thesoundofmusic", "thetrumanshow", "thewhale",
      "thewolfofwallstreet", "thor", "totalrecall", "traintobusan", "transformers", "turningred", "twilight", "twister", "up", "us",
      "walle", "waynesworld", "whenharrymetsally", "wonderwoman", "wreckitralph", "xmen", "youvegotmail", "zootopia"
    ],
    [
      "12angrymen", "12monkeys", "1917", "1987whenthedaycomes", "2001aspaceodyssey", "3iron", "812", "abittersweetlife", "aclockworkorange", "afistfulofdollars",
      "allabouteve", "amelie", "americangraffiti", "amoresperros", "anatomyofafall", "anniehall", "apocalypsenow", "argo", "assassination", "ataxidriver",
      "atriptothemoon", "babydriver", "bandofoutsiders", "barrylyndon", "battleshippotemkin", "benhur", "bicyclethieves", "bigtroubleinlittlechina", "blackswan", "bladerunner2049",
      "blazingsaddles", "bluevelvet", "bonnieandclyde", "brazil", "breathless", "bringingupbaby", "broker", "burning", "butchcassidyandthesundancekid", "centralstation",
      "childrenofmen", "chinatown", "chungkingexpress", "cinemaparadiso", "citylights", "cityofgod", "closeencountersofthethirdkind", "contempt", "dasboot", "decisiontoleave",
      "district9", "dogdayafternoon", "doubleindemnity", "downfall", "drive", "drstrangelove", "ducksoup", "dune1984", "dunkirk", "easyrider",
      "edgeoftomorrow", "eraserhead", "erinbrockovich", "escapefrommogadishu", "escapefromnewyork", "exit", "extremejob", "fantasticmrfox", "forafewdollarsmore", "fullmetaljacket",
      "fury", "hacksawridge", "hiddenfigures", "hisgirlfriday", "howgreenwasmyvalley", "hunt", "huntforthewilderpeople", "ikiru", "inthemoodforlove", "isawthedevil",
      "isleofdogs", "ithappenedonenight", "jointsecurityarea", "jojorabbit", "julesandjim", "juno", "ladolcevita", "ladybird", "ladyvengeance", "lahaine",
      "lastrada", "lawrenceofarabia", "lifeisbeautiful", "lifeofpi", "littlemisssunshine", "loganlucky", "looper", "losthighway", "madmax", "manhattan",
      "meanstreets", "memento", "memoriesofmurder", "metropolis", "midnightcowboy", "minari", "miracleincellno7", "moderntimes", "moneyball", "mother",
      "mrsmithgoestowashington", "mulhollanddrive", "mysassygirl", "nakedlunch", "network", "nightcrawler", "northbynorthwest", "nosferatu", "notorious", "oasis",
      "odetomyfather", "okja", "onceuponatimeinthewest", "oneflewoverthecuckoosnest", "onthewaterfront", "pachinko", "paddington2", "panslabyrinth", "papermoon", "pastlives",
      "pathsofglory", "peppermintcandy", "perfectblue", "pierrotlefou", "pieta", "poetry", "prisoners", "ragingbull", "ran", "rashomon",
      "rearwindow", "rebecca", "requiemforadream", "roma", "romeopencity", "runlolarun", "scanners", "secretsunshine", "shutterisland", "silmido",
      "slumdogmillionaire", "snowpiercer", "soundofmetal", "sourcecode", "spartacus", "spotlight", "springsummerfallwinterandspring", "stalker", "sunsetboulevard", "suzume",
      "sympathyformrvengeance", "taegukgi", "taxidriver", "the400blows", "theadmiralroaringcurrents", "thebestyearsofourlives", "thebigshort", "thebirds", "thebridgeontheriverkwai", "thecabinetofdrcaligari",
      "thechaser", "theconversation", "thecuriouscaseofbenjaminbutton", "thedeerhunter", "thedevilsbackbone", "thefisherking", "thefly", "thegeneral", "thegoldrush", "thegoodthebadandtheugly",
      "thegoodthebadtheweird", "thegraduate", "thegrandbudapesthotel", "thegrapesofwrath", "thegreatdictator", "thehandmaiden", "thehelp", "thehost", "theimitationgame", "theironclaw",
      "thekingsspeech", "thelivesofothers", "themaltesefalcon", "themanfromnowhere", "theniceguys", "thephiladelphiastory", "theprestige", "theproducers", "theraid", "theraid2",
      "theroundup", "theroyaltenenbaums", "thesecretintheireyes", "thesting", "thethieves", "thething", "thethirdman", "thewailing", "thewrestler", "theyellowsea",
      "theylive", "thezoneofinterest", "thirst", "throneofblood", "timebandits", "tokyostory", "vertigo", "veteran", "videodrome", "weatheringwithyou",
      "whiplash", "wildatheart", "wildtales", "yojimbo", "youngfrankenstein", "yourname", "ytumamatambien", "zodiac"
    ]
  ],
  // Name an actor or actress
  69: [
    [
      "angelinajolie", "bradpitt", "carygrant", "danaigurira", "denzelwashington", "dwaynejohnson", "emmastone", "gregorypeck", "jamesdean", "jenniferlawrence",
      "jimmystewart", "johnnydepp", "johnwayne", "juliaroberts", "katharinehepburn", "leonardodicaprio", "lupitanyongo", "marilynmonroe", "marlonbrando", "merylstreep",
      "morganfreeman", "nicolekidman", "piercebrosnan", "robertdowneyjr", "ryanreynolds", "samuelljackson", "sandrabullock", "scarlettjohansson", "timotheechalamet", "tomcruise",
      "tomhanks", "tomholland", "willsmith", "zendaya"
    ],
    [
      "alpacino", "anthonyhopkins", "benaffleck", "chrisevans", "chrishemsworth", "chrispine", "chrispratt", "clinteastwood", "danielcraig", "dustinhoffman",
      "georgeclooney", "harrisonford", "jackiechan", "jacknicholson", "judygarland", "keanureeves", "markwahlberg", "mattdamon", "robertdeniro", "rogermoore",
      "seanconnery"
    ],
    [
      "adamsandler", "amyadams", "andrewgarfield", "annehathaway", "anyataylorjoy", "arnoldschwarzenegger", "audreyhepburn", "awkwafina", "benedictcumberbatch", "benstiller",
      "bradleycooper", "brucelee", "brucewillis", "camerondiaz", "cateblanchett", "chadwickboseman", "charlizetheron", "chrisrock", "christianbale", "colinfirth",
      "courteneycox", "danielradcliffe", "davebautista", "devpatel", "drewbarrymore", "eddiemurphy", "eddieredmayne", "elijahwood", "elizabetholsen", "elizabethtaylor",
      "emmathompson", "emmawatson", "florencepugh", "galgadot", "garyoldman", "gemmachan", "genehackman", "gracekelly", "haileesteinfeld", "halleberry",
      "heathledger", "helenmirren", "hughgrant", "hughjackman", "humphreybogart", "ianmckellen", "idriselba", "jakegyllenhaal", "jamiefoxx", "jasonmomoa",
      "jasonstatham", "jeanclaudevandamme", "jennaortega", "jenniferaniston", "jessicachastain", "jetli", "jimcarrey", "joaquinphoenix", "johnboyega", "johntravolta",
      "jonahhill", "judelaw", "judidench", "katewinslet", "keiraknightley", "kevinbacon", "kevincostner", "kevinhart", "kristenstewart", "liamneeson",
      "lisakudrow", "maggiesmith", "margotrobbie", "michaelbjordan", "michaeldouglas", "michelleyeoh", "milliebobbybrown", "natalieportman", "nicolascage", "octaviaspencer",
      "orlandobloom", "patrickstewart", "paulnewman", "paulrudd", "rachelmcadams", "ralphfiennes", "reesewitherspoon", "richardgere", "rizahmed", "robertpattinson",
      "robertredford", "rupertgrint", "russellcrowe", "ryangosling", "sadiesink", "saoirseronan", "sarahjessicaparker", "seanbean", "sethrogen", "simuliu",
      "songkangho", "stevecarell", "stevemcqueen", "sydneysweeney", "sylvesterstallone", "tobeymaguire", "tomhiddleston", "tommyleejones", "tonyleung", "viggomortensen",
      "vindiesel", "violadavis", "vivienleigh", "willferrell", "zoesaldana"
    ],
    [
      "aliabhatt", "amypoehler", "andylau", "annakarina", "antoniobanderas", "audreytautou", "avagardner", "azizansari", "baedoona", "baesuzy",
      "barbarastanwyck", "belalugosi", "beniciodeltoro", "bettedavis", "bettywhite", "billmurray", "bongjoonho", "boriskarloff", "brigittebardot", "busterkeaton",
      "carolburnett", "catherinedeneuve", "chaeunwoo", "charliechaplin", "chaseungwon", "chevychase", "choiminsik", "chowyunfat", "clarabow", "clarkgable",
      "claudettecolbert", "danaykroyd", "deborahkerr", "deepikapadukone", "dhanush", "diegoluna", "donnieyen", "dorisday", "douglasfairbanks", "eddieizzard",
      "edwardjamesolmos", "errolflynn", "evagreen", "fahadhfaasil", "fredastaire", "gaelgarciabernal", "garycooper", "genekelly", "giannajun", "ginalollobrigida",
      "gingerrogers", "gongyoo", "gretagarbo", "hansohee", "haroldlloyd", "henryfonda", "hyunbin", "ingridbergman", "irrfankhan", "isabellehuppert",
      "iu", "jackblack", "jangdonggun", "jasonbateman", "javierbardem", "jeanharlow", "jeannemoreau", "jenniferconnelly", "jichangwook", "joancrawford",
      "joanfontaine", "johnleguizamo", "joinsung", "juliettebinoche", "junghaein", "junghoyeon", "junjihyun", "kangdongwon", "kimdami", "kimgoeun",
      "kimsoohyun", "kimtaehee", "kimyunjin", "kristenwiig", "lanaturner", "laurenbacall", "leaseydoux", "leebyunghun", "leejongsuk", "leeminho",
      "leeyoungae", "lesliecheung", "lonchaney", "lucilleball", "lukewilson", "maewest", "marioncotillard", "marisatomei", "marlenedietrich", "marypickford",
      "masaminagasawa", "maxvonsydow", "melissamccarthy", "mindykaling", "mirasorvino", "naseeruddinshah", "oliviadehavilland", "oscarisaac", "owenwilson", "parkbogum",
      "parkchanwook", "parkeunbin", "parkhaesoo", "parkminyoung", "parkseojoon", "parkshinhye", "pedropascal", "penelopecruz", "peterlorre", "priyankachopra",
      "ramcharan", "rebelwilson", "ritahayworth", "ritamoreno", "robinwilliams", "rosalindrussell", "rudolphvalentino", "ryoyoshizawa", "salmahayek", "satomiishihara",
      "seoinguk", "shabanaazmi", "shinhyesun", "shunoguri", "sojisub", "songhyekyo", "songjoongki", "sonyejin", "sophialoren", "spencertracy",
      "stephenchow", "stevemartin", "susansarandon", "suzy", "takeshikitano", "tinafey", "toshiromifune", "vincevaughn", "wihajoon", "wonbin",
      "yooahin", "yoonyuhjung", "younyuhjung", "yukotakeuchi", "zachgalifianakis"
    ]
  ],
  // Name a cartoon character
  70: [
    [
      "astroboy", "bartsimpson", "charliebrown", "crayonshinchan", "daffyduck", "daphne", "donaldduck", "fredflintstone", "giant", "goofy",
      "hellokitty", "homersimpson", "jerry", "keroppi", "kuromi", "mickeymouse", "minniemouse", "mushishi", "mymelody", "nami",
      "po", "popeye", "porkypig", "principalskinner", "sailormoon", "scoobydoo", "shaggy", "snoopy", "spongebobsquarepants", "suneo",
      "tom", "tweety", "vegeta", "velma", "wileecoyote", "winniethepooh", "yosemitesam", "zoro"
    ],
    [
      "apu", "barneygumble", "bender", "bobbelcher", "bobbyhill", "briangriffin", "bugsbunny", "cartman", "chiefwiggum", "fry",
      "garfield", "haku", "hankhill", "kenny", "krustytheclown", "kyle", "leela", "lisasimpson", "loisgriffin", "maggiesimpson",
      "margesimpson", "milhouse", "moe", "mortysmith", "mrburns", "mrkrabs", "nedflanders", "patrickstar", "petergriffin", "plankton",
      "ricksanchez", "roger", "sandycheeks", "sideshowbob", "squidward", "stanmarsh", "stansmith", "stewiegriffin"
    ],
    [
      "aang", "amethyst", "anais", "angelica", "animal", "anpanman", "appa", "apriloneil", "arnold", "ashketchum",
      "bammbamm", "bandit", "barneyrubble", "benson", "bert", "bettyboop", "bettyrubble", "bigbird", "billcipher", "bingo",
      "blossom", "bluey", "bluto", "bmo", "boboiboy", "booboo", "bowser", "bubbles", "bumblebee", "buttercup",
      "candace", "carlwheezer", "caseyjones", "chase", "chhotabheem", "chihiro", "chilli", "chuckie", "cindyvortex", "cookiemonster",
      "cosmo", "countvoncount", "courage", "crashbandicoot", "daddypig", "dannyphantom", "darwin", "deedee", "detectiveconan", "dexter",
      "dil", "dipperpines", "donatello", "donkeykong", "doraemon", "dougfunnie", "drdoofenshmirtz", "dreggman", "dudleydoright", "edd",
      "eddy", "elmerfudd", "elmo", "ernie", "eustace", "everest", "felixthecat", "ferb", "filburt", "finn",
      "foghornleghorn", "foxmccloud", "fozziebear", "fredjones", "garnet", "georgepig", "gerald", "gonzo", "grover", "grunklestan",
      "gumball", "hagemaru", "heffer", "helga", "heman", "howl", "huckleberryhound", "iceking", "inspectorgadget", "isabella",
      "jakethedog", "jimmyneutron", "johnnybravo", "katara", "kermitthefrog", "kiki", "kirby", "knuckles", "korra", "larva",
      "leonardo", "lilo", "link", "lolabunny", "luigi", "mabelpines", "marceline", "mario", "marshall", "marvinthemartian",
      "megaman", "megatron", "michelangelo", "mightymouse", "misspiggy", "mojojojo", "molang", "momo", "mordecai", "motupatlu",
      "mspacman", "mummypig", "muriel", "naruto", "nobita", "oliveoyl", "onepiece", "optimusprime", "oscarthegrouch", "pacman",
      "pawpatrol", "pearl", "pebbles", "pepelepew", "peppapig", "perrytheplatypus", "phineas", "pikachu", "pinkpanther", "ponyo",
      "pops", "pororo", "princessbubblegum", "princesspeach", "pucca", "quickdrawmcgraw", "raphael", "rayman", "ren", "rigby",
      "roadrunner", "rocko", "rocky", "rockyandbullwinkle", "rowlf", "rubble", "ryder", "sammanson", "samus", "sandy",
      "scrump", "sheen", "shera", "shinchan", "shizuka", "shredder", "skeletor", "skips", "skye", "snagglepuss",
      "sokka", "sonic", "speedygonzales", "splinter", "spyro", "statler", "stevenuniverse", "stimpy", "stitch", "sylvester",
      "tails", "taz", "teenagemutantninjaturtles", "thundercats", "timmyturner", "toad", "tommypickles", "topcat", "toph", "totoro",
      "tracker", "transformers", "tuckerfoley", "uncleiroh", "underdog", "upinandipin", "vicky", "voltron", "waldorf", "wanda",
      "wilmaflintstone", "woodywoodpecker", "yogibear", "yoshi", "zelda", "zuko", "zuma"
    ],
    [
      "abu", "aladdin", "apeach", "archie", "astro", "atomant", "augiedoggie", "autocat", "babyhuey", "babypuss",
      "babyshark", "badtzmaru", "bananaman", "battleoftheplanets", "bedrock", "betty", "bheem", "bheemthemighty", "birdman", "blackjack",
      "bobthebuilder", "booniebears", "boss", "bravewu", "brown", "candycandy", "captaincaveman", "captainharlock", "casper", "cattanoogacats",
      "chopper", "cinnamoroll", "cogswell", "conanedogawa", "cony", "countduckula", "crane", "dangermouse", "daveyandgoliath", "dickdastardly",
      "dingaling", "dino", "doggiedaddy", "droopalong", "drzin", "edward", "edwardelric", "elroyjetson", "firemansam", "frankensteinjr",
      "frodo", "gazoo", "georgejetson", "gforce", "gigantor", "gohan", "goku", "greatgazoo", "gromit", "gudetama",
      "gumby", "hadji", "hairbearbunch", "hardyharhar", "heidi", "hellojadoo", "herculoids", "hermanandkatnip", "hokeywolf", "hongkongphooey",
      "hoppy", "hotstuff", "jabberjaw", "james", "janejetson", "jayg", "johnnyquest", "jonnyquest", "journeytothewest", "judyjetson",
      "jughead", "kakaofriends", "kimba", "kimbathewhitelion", "krillin", "krishna", "linefriends", "lippythelion", "littlelulu", "littlemy",
      "littletwinstars", "luffy", "magillagorilla", "mantis", "mashimaro", "mastershifu", "maui", "mazingerz", "moana", "monkey",
      "monkeyking", "moomin", "moominmamma", "moon", "moroccomole", "morph", "motormouse", "mrjinks", "mrslate", "mrspacely",
      "mulan", "mushmouse", "muttley", "muzi", "neo", "nezha", "noddy", "oggy", "paddington", "penelopepitstop",
      "pengsoo", "peterpotamus", "piccolo", "pinkfong", "pixieanddixie", "pochacco", "pokey", "pompompurin", "pororothelittlepenguin", "postmanpat",
      "princeoftennis", "punkinpuss", "racebates", "richierich", "ricochetrabbit", "rilakkuma", "robocarpoli", "rollno21", "rosietherobot", "rupertbear",
      "ryan", "sailorjupiter", "sailormars", "sailormercury", "sailorvenus", "sally", "sanrio", "sasuke", "scoobydum", "scrappydoo",
      "secretsquirrel", "shaun", "shaunthesheep", "snooperandblabber", "snufkin", "spaceghost", "speedbuggy", "speedracer", "speedracerx", "squiddlydiddly",
      "sumikkogurashi", "sunwukong", "tayo", "tayothelittlebus", "theflintstones", "thejetsons", "tigress", "tomterrific", "toucheturtle", "tube",
      "tuxedomask", "ultraman", "veronica", "virtherobotboy", "wackyraces", "wallace", "wallaceandgromit", "wallygator", "wendy", "yakkydoodle",
      "zigandsharko"
    ]
  ],
  // Name a Disney character
  71: [
    [
      "anna", "donaldduck", "elsa", "goofy", "mickeymouse", "minniemouse", "pluto", "simba", "stitch"
    ],
    [
      "genie", "scar"
    ],
    [
      "aladdin", "ariel", "aurora", "bambi", "belle", "buzzlightyear", "captainhook", "cinderella", "dumbo", "hercules",
      "jafar", "jasmine", "maleficent", "moana", "mufasa", "mulan", "nala", "olaf", "peterpan", "pinocchio",
      "pocahontas", "pumbaa", "rapunzel", "snowwhite", "tarzan", "tiana", "timon", "tinkerbell", "ursula", "woody"
    ],
    [
      "abu", "alice", "baymax", "bruno", "cheshirecat", "cogsworth", "flounder", "gaston", "heihei", "hiro",
      "iago", "judyhopps", "kronk", "kuzco", "lilo", "lumiere", "madhatter", "maui", "mirabel", "mrspotts",
      "mushu", "nickwilde", "ralph", "robinhood", "sebastian", "tefiti", "vanellope", "yzma"
    ]
  ],
  // Name a video game character
  72: [
    [
      "bowser", "donkeykong", "kirby", "link", "luigi", "mario", "pikachu", "princesspeach", "sonic", "zelda"
    ],
    [
      "creeper", "pacman", "steve"
    ],
    [
      "charizard", "chunli", "cloudstrife", "crashbandicoot", "doomguy", "eevee", "ganondorf", "geralt", "knuckles", "kratos",
      "laracroft", "masterchief", "megaman", "ryu", "samus", "sans", "scorpion", "solidsnake", "sora", "subzero",
      "tails", "toad", "waluigi", "wario", "yoshi"
    ],
    [
      "2b", "agent47", "altair", "arthurmorgan", "banjo", "birdo", "boo", "byleth", "chell", "clank",
      "drybones", "ellie", "epona", "ezio", "foxmccloud", "frisk", "glados", "gordonfreeman", "ike", "joel",
      "johnmarston", "kamek", "kazooie", "kingdedede", "marth", "metaknight", "navi", "ness", "olimar", "papyrus",
      "pauline", "ratchet", "sackboy", "sephiroth", "shulk", "spyro", "tifa", "toadette"
    ]
  ],
  // Name a bird
  73: [
    [
      "chicken", "crow", "duck", "eagle", "goose", "hawk", "owl", "parrot", "penguin", "pigeon",
      "robin", "sparrow", "swan", "turkey"
    ],
    [
      "dodo", "kiwi", "ostrich"
    ],
    [
      "baldeagle", "bluejay", "canary", "cardinal", "crane", "emu", "falcon", "finch", "flamingo", "goldeneagle",
      "heron", "hummingbird", "magpie", "peacock", "pelican", "raven", "seagull", "stork", "vulture", "woodpecker"
    ],
    [
      "albatross", "cassowary", "cockatiel", "cockatoo", "condor", "cormorant", "grebe", "grouse", "ibis", "kestrel",
      "kingfisher", "loon", "macaw", "mockingbird", "nightingale", "osprey", "parakeet", "pheasant", "puffin", "quail",
      "sandpiper", "secretarybird", "spoonbill", "starling", "swallow", "toucan", "woodcock"
    ]
  ],
  // Name a sea creature
  74: [
    [
      "crab", "dolphin", "jellyfish", "lobster", "octopus", "seaturtle", "shark", "starfish", "whale"
    ],
    [
      "blobfish", "narwhal"
    ],
    [
      "anglerfish", "clam", "clownfish", "coral", "eel", "manatee", "mussel", "orca", "oyster", "pufferfish",
      "seahorse", "seal", "sealion", "shrimp", "squid", "stingray", "swordfish", "walrus"
    ],
    [
      "anchovy", "barracuda", "beluga", "bluewhale", "cuttlefish", "giantsquid", "hammerheadshark", "krill", "mantaray", "marlin",
      "morayeel", "nautilus", "sardine", "seacucumber", "seaurchin", "tuna", "whaleshark"
    ]
  ],
  // Name an insect or bug
  75: [
    [
      "ant", "bee", "beetle", "butterfly", "cricket", "fly", "grasshopper", "ladybug", "mosquito", "spider"
    ],
    [
      "prayingmantis", "stickinsect"
    ],
    [
      "bumblebee", "caterpillar", "centipede", "cockroach", "dragonfly", "earwig", "firefly", "flea", "fruitfly", "gnat",
      "moth", "termite", "tick", "wasp", "worm"
    ],
    [
      "aphid", "assassinbug", "caddisfly", "cicada", "dobsonfly", "dungbeetle", "katydid", "lacewing", "leafhopper", "leafinsect",
      "mayfly", "scarab", "silverfish", "stagbeetle", "stonefly", "waterstrider", "weevil"
    ]
  ],
  // Name a reptile or amphibian
  76: [
    [
      "alligator", "crocodile", "frog", "lizard", "snake", "toad", "turtle"
    ],
    [
      "axolotl", "komododragon"
    ],
    [
      "anaconda", "ballpython", "boaconstrictor", "chameleon", "cobra", "gecko", "iguana", "newt", "python", "rattlesnake",
      "salamander", "tadpole", "tortoise", "treefrog"
    ],
    [
      "beardeddragon", "boxturtle", "bullfrog", "caiman", "copperhead", "coralsnake", "cottonmouth", "gartersnake", "gharial", "kingcobra",
      "leopardgecko", "monitorlizard", "poisondartfrog", "redearedslider", "skink", "snappingturtle", "tuatara"
    ]
  ],
  // Name a clothing item
  77: [
    [
      "coat", "dress", "hat", "jacket", "jeans", "pants", "shirt", "shoes", "shorts", "skirt",
      "socks", "sweater", "tshirt", "underwear"
    ],
    [
      "hoodie", "poncho"
    ],
    [
      "belt", "blazer", "bra", "cardigan", "gloves", "leggings", "overalls", "pajamas", "scarf", "sweatpants",
      "swimsuit", "tanktop", "tie", "uniform", "vest"
    ],
    [
      "anorak", "bodysuit", "camisole", "cape", "cloak", "cravat", "jumpsuit", "kilt", "kimono", "leotard",
      "parka", "romper", "sari", "tuxedo", "windbreaker"
    ]
  ],
  // Name a type of shoe
  78: [
    [
      "boots", "flats", "flipflops", "heels", "sandals", "slippers", "sneakers"
    ],
    [
      "clogs", "crocs"
    ],
    [
      "basketballshoe", "cleats", "converse", "cowboyboots", "highheels", "loafers", "moccasins", "nike", "oxford", "rainboots",
      "runningshoes", "tennisshoe", "vans", "wedges"
    ],
    [
      "balletflats", "boatshoes", "brogues", "chelseaboots", "combatboots", "derby", "espadrilles", "hikingboots", "kittenheels", "monkstrap",
      "mules", "stilettos"
    ]
  ],
  // Name a type of hat
  79: [
    [
      "baseballcap", "beanie", "cowboyhat", "sombrero", "tophat"
    ],
    [
      "beret", "fedora"
    ],
    [
      "bowlerhat", "buckethat", "crown", "flatcap", "helmet", "hood", "newsboycap", "panamahat", "partyhat", "santahat",
      "sunhat", "visor", "witchhat"
    ],
    [
      "balaclava", "boater", "bonnet", "cloche", "fascinator", "fez", "hardhat", "trilby", "turban", "ushanka"
    ]
  ],
  // Name a body part
  80: [
    [
      "arm", "back", "chest", "ear", "elbow", "eye", "finger", "foot", "hand", "head",
      "knee", "leg", "mouth", "neck", "nose", "shoulder", "stomach", "toe"
    ],
    [
      "appendix", "bellybutton"
    ],
    [
      "ankle", "bone", "brain", "calf", "cheek", "chin", "eyebrow", "eyelash", "eyelid", "forehead",
      "hair", "heart", "heel", "hip", "jaw", "kidney", "lip", "liver", "lung", "muscle",
      "palm", "skin", "thigh", "thumb", "tongue", "tooth", "wrist"
    ],
    [
      "achillestendon", "bladder", "clavicle", "colon", "cornea", "diaphragm", "esophagus", "gallbladder", "iris", "pancreas",
      "patella", "pupil", "rectum", "retina", "scapula", "spleen", "sternum", "trachea"
    ]
  ],
  // Name a job or profession
  81: [
    [
      "chef", "dentist", "doctor", "engineer", "farmer", "firefighter", "lawyer", "nurse", "pilot", "policeofficer",
      "teacher"
    ],
    [
      "astronaut"
    ],
    [
      "accountant", "actor", "architect", "artist", "athlete", "author", "baker", "barber", "carpenter", "cashier",
      "coach", "constructionworker", "driver", "electrician", "janitor", "journalist", "librarian", "mechanic", "pharmacist", "photographer",
      "plumber", "programmer", "scientist", "softwareengineer", "soldier", "therapist", "vet", "waiter", "writer"
    ],
    [
      "actuary", "anthropologist", "audiologist", "biologist", "blacksmith", "cartographer", "economist", "florist", "forensicscientist", "geologist",
      "graphicdesigner", "interpreter", "landscapearchitect", "locksmith", "machinist", "occupationaltherapist", "optometrist", "orthodontist", "paralegal", "roofer",
      "tailor", "translator", "urbanplanner", "welder"
    ]
  ],
  // Name a holiday
  82: [
    [
      "christmas", "easter", "fourthofjuly", "halloween", "independenceday", "newyearsday", "newyearseve", "thanksgiving", "valentinesday"
    ],
    [
      "aprilfoolsday", "groundhogday"
    ],
    [
      "columbusday", "diwali", "eid", "fathersday", "hanukkah", "juneteenth", "kwanzaa", "laborday", "lunarnewyear", "martinlutherkingday",
      "memorialday", "mothersday", "presidentsday", "stpatricksday", "veteransday"
    ],
    [
      "ashwednesday", "boxingday", "cincodemayo", "constitutionday", "dayofthedead", "epiphany", "goodfriday", "holi", "palmsunday", "passover",
      "ramadan", "roshhashanah", "vesak", "yomkippur"
    ]
  ],
  // Name a tool
  83: [
    [
      "axe", "drill", "hammer", "pliers", "rake", "saw", "screwdriver", "shovel", "wrench"
    ],
    [
      "allenwrench", "chainsaw"
    ],
    [
      "chisel", "circularsaw", "clamp", "hoe", "jigsaw", "knife", "ladder", "level", "mallet", "nails",
      "paintbrush", "ratchet", "ruler", "scissors", "screws", "tablesaw", "tapemeasure", "wirecutters"
    ],
    [
      "anglegrinder", "bandsaw", "beltsander", "benchgrinder", "caliper", "crowbar", "impactdriver", "impactwrench", "lathe", "mitersaw",
      "orbitalsander", "plane", "prybar", "rasp", "reciprocatingsaw", "scrollsaw", "torquewrench"
    ]
  ],
  // Name a piece of furniture
  84: [
    [
      "bed", "bookshelf", "cabinet", "chair", "couch", "desk", "dresser", "shelf", "table"
    ],
    [
      "futon", "ottoman"
    ],
    [
      "armchair", "beanbag", "bench", "bunkbed", "closet", "coffeetable", "entertainmentcenter", "lamp", "loveseat", "mirror",
      "nightstand", "recliner", "rug", "sectional", "stool", "wardrobe"
    ],
    [
      "armoire", "buffet", "chaiselongue", "credenza", "daybed", "divan", "filingcabinet", "hutch", "rockingchair", "sideboard",
      "vanity"
    ]
  ],
  // Name a kitchen item
  85: [
    [
      "bowl", "cup", "fork", "glass", "knife", "microwave", "oven", "pan", "plate", "pot",
      "refrigerator", "spoon", "stove"
    ],
    [
      "airfryer", "spatula"
    ],
    [
      "blender", "bottleopener", "canopener", "colander", "cuttingboard", "dishwasher", "freezer", "grater", "kettle", "ladle",
      "measuringcup", "measuringspoons", "peeler", "rollingpin", "sink", "strainer", "toaster", "tongs", "whisk"
    ],
    [
      "dutchoven", "foodprocessor", "immersionblender", "mandoline", "mortarandpestle", "pastrybrush", "pressurecooker", "ramekin", "ricecooker", "sieve",
      "slowcooker", "standmixer", "thermometer", "waffleiron", "zester"
    ]
  ],
  // Name a type of sandwich
  86: [
    [
      "blt", "grilledcheese", "hamsandwich", "pbandj", "peanutbutterandjelly", "turkeysandwich"
    ],
    [
      "hotdog", "phillycheesesteak"
    ],
    [
      "baconsandwich", "banhmi", "cheeseburger", "cheesesteak", "chickensandwich", "clubsandwich", "cubansandwich", "eggsaladsandwich", "hamandcheese", "hamburger",
      "hoagie", "montecristo", "reuben", "sub", "tunasandwich", "turkeyandcheese"
    ],
    [
      "bolognasandwich", "croquemonsieur", "frenchdip", "meatballsub", "mortadellasandwich", "mozzarellasandwich", "muffuletta", "panini", "pepperonisandwich", "pimentocheesesandwich",
      "poboy", "prosciuttosandwich", "salamisandwich", "sloppyjoe"
    ]
  ],
  // Name a nut
  87: [
    [
      "almond", "cashew", "peanut", "pecan", "walnut"
    ],
    [
      "macadamia", "pistachio"
    ],
    [
      "brazilnut", "chestnut", "coconut", "hazelnut", "pinenut"
    ],
    [
      "acorn", "beechnut", "blackwalnut", "ginkgonut", "heartnut", "hickorynut", "kolanut", "waterchestnut"
    ]
  ],
  // Name a Japanese food
  88: [
    [
      "misosoup", "ramen", "sushi", "tempura", "teriyaki"
    ],
    [
      "mochi", "onigiri"
    ],
    [
      "bento", "edamame", "gyoza", "katsu", "okonomiyaki", "rice", "sashimi", "soba", "soysauce", "takoyaki",
      "tofu", "tonkatsu", "udon", "wasabi", "yakitori"
    ],
    [
      "anpan", "daifuku", "dango", "donburi", "gyudon", "karaage", "katsudon", "matcha", "oden", "omurice",
      "oyakodon", "shabushabu", "sukiyaki", "taiyaki", "tamagoyaki", "unagi", "yakisoba"
    ]
  ],
  // Name a Mexican food
  89: [
    [
      "burrito", "enchilada", "guacamole", "nachos", "quesadilla", "salsa", "taco"
    ],
    [
      "churro", "elote"
    ],
    [
      "barbacoa", "birria", "carneasada", "carnitas", "chiliconqueso", "chimichanga", "empanada", "fajita", "mole", "picodegallo",
      "pozole", "queso", "refriedbeans", "rice", "tamale", "tortilla", "tostada"
    ],
    [
      "aguachile", "alpastor", "chilaquiles", "chilesrellenos", "cochinitapibil", "esquites", "flan", "gordita", "horchata", "menudo",
      "sopes", "tlacoyo", "torta"
    ]
  ],
  // Name an Italian dish
  90: [
    [
      "fettuccinealfredo", "lasagna", "pizza", "ravioli", "spaghetti"
    ],
    [
      "carbonara", "tiramisu"
    ],
    [
      "antipasto", "bolognese", "bruschetta", "calzone", "cannoli", "capresesalad", "chickenalfredo", "chickenparmesan", "eggplantparmesan", "focaccia",
      "garlicbread", "gelato", "gnocchi", "meatballs", "minestrone", "panini", "risotto"
    ],
    [
      "affogato", "aglioeolio", "amatriciana", "arancini", "cacioepepe", "ossobuco", "pannacotta", "panzanella", "polenta", "porchetta",
      "puttanesca"
    ]
  ],
  // Name a Chinese or Asian dish
  91: [
    [
      "chowmein", "dumplings", "eggroll", "friedrice", "lomein", "ramen", "springroll", "sushi"
    ],
    [
      "orangechicken", "padthai"
    ],
    [
      "banhmi", "beefandbroccoli", "bibimbap", "bulgogi", "butterchicken", "curry", "dimsum", "eggdropsoup", "generaltsoschicken", "hotpot",
      "kimchi", "kungpaochicken", "mandu", "mapotofu", "naan", "pekingduck", "pho", "samosa", "sesamechicken", "sweetandsourpork",
      "tandoorichicken", "tikkamasala", "wontonsoup"
    ],
    [
      "baozi", "biryani", "charsiu", "congee", "dal", "dandanmian", "dosa", "gimbap", "idli", "japchae",
      "jiaozi", "laksa", "nasigoreng", "palakpaneer", "rendang", "satay", "somtam", "tomyum", "tteokbokki", "xiaolongbao"
    ]
  ],
  // Name a sauce or condiment
  92: [
    [
      "bbqsauce", "hotsauce", "ketchup", "mayonnaise", "mustard", "ranch", "salsa", "soysauce"
    ],
    [
      "sriracha", "worcestershiresauce"
    ],
    [
      "a1", "alfredo", "buffalosauce", "butter", "dijonmustard", "gravy", "guacamole", "honey", "honeymustard", "jam",
      "jelly", "maplesyrup", "marinara", "oliveoil", "peanutbutter", "pepper", "pesto", "relish", "saladdressing", "salt",
      "steaksauce", "sugar", "syrup", "tartarsauce", "teriyakisauce", "vinegar"
    ],
    [
      "aioli", "bearnaise", "bechamel", "chimichurri", "chutney", "ducksauce", "fishsauce", "gochujang", "harissa", "hoisin",
      "hollandaise", "mirin", "oystersauce", "ponzu", "remoulade", "sambal", "tahini"
    ]
  ],
  // Name a coffee or tea drink
  93: [
    [
      "cappuccino", "coffee", "espresso", "icedcoffee", "latte", "tea"
    ],
    [
      "chai", "matcha"
    ],
    [
      "americano", "blacktea", "chamomile", "coldbrew", "decaf", "earlgrey", "flatwhite", "greentea", "herbaltea", "icedtea",
      "macchiato", "mocha", "pepperminttea", "sweettea"
    ],
    [
      "affogato", "cortado", "frappe", "irishbreakfasttea", "lungo", "oolong", "puerh", "ristretto", "rooibos", "turkishcoffee",
      "vietnamesecoffee", "whitetea", "yerbamate"
    ]
  ],
  // Name a dessert
  94: [
    [
      "brownies", "cake", "cheesecake", "cookies", "cupcake", "icecream", "pie", "pudding"
    ],
    [
      "cremebrulee", "tiramisu"
    ],
    [
      "applepie", "bananasplit", "candy", "cannoli", "chocolate", "cinnamonroll", "cobbler", "custard", "donut", "flan",
      "fudge", "gelato", "macaron", "milkshake", "mochi", "pastry", "sorbet", "sundae"
    ],
    [
      "baklava", "breadpudding", "crepe", "eclair", "pannacotta", "pavlova", "souffle", "stickytoffeepudding", "tresleches", "trifle"
    ]
  ],
  // Name an athlete
  95: [
    [
      "cristianoronaldo", "kobebryant", "lebronjames", "lionelmessi", "michaeljordan", "serenawilliams", "stephencurry", "tigerwoods", "tombrady", "usainbolt"
    ],
    [
      "shaquilleoneal", "simonebiles"
    ],
    [
      "aaronjudge", "baberuth", "conormcgregor", "derekjeter", "erlinghaaland", "floydmayweather", "giannisantetokounmpo", "joshallen", "justinjefferson", "kevindurant",
      "kylianmbappe", "lamarjackson", "lewishamilton", "lukadoncic", "mannypacquiao", "maradona", "michaelphelps", "miketyson", "muhammadali", "naomiosaka",
      "neymar", "novakdjokovic", "patrickmahomes", "pele", "peytonmanning", "rafaelnadal", "rogerfederer", "shoheiohtani", "traviskelce", "waynegretzky"
    ],
    [
      "aaronrodgers", "abbywambach", "alexmorgan", "alexrodriguez", "alleniverson", "arnoldpalmer", "barrybonds", "barrysanders", "billrussell", "brettfavre",
      "brianodriscoll", "carllewis", "davidortiz", "dennisrodman", "dirknowitzki", "drewbrees", "dwyanewade", "fernandoalonso", "hankaaron", "ichiro",
      "jackierobinson", "jacknicklaus", "jerryrice", "jesseowens", "joemontana", "kareemabduljabbar", "katietaylor", "kengriffeyjr", "kevindebruyne", "larrybird",
      "magicjohnson", "maxverstappen", "meganrapinoe", "miahamm", "michaelschumacher", "miketrout", "msdhoni", "ronaldinho", "sachintendulkar", "sandykoufax",
      "sonheungmin", "tedwilliams", "timduncan", "viratkohli", "walterpayton", "williemays", "wiltchamberlain", "xavi", "zinedinezidane"
    ]
  ],
  // Name a landmark
  96: [
    [
      "bigben", "buckinghampalace", "capitolbuilding", "christtheredeemer", "dogespalace", "easterisland", "eiffeltower", "empirestatebuilding", "galapagos", "goldengate",
      "goldengatebridge", "grandcanyon", "greatwallofchina", "leaningtowerofpisa", "lincolnmemorial", "machupicchu", "mountrushmore", "niagarafalls", "pentagon", "pyramids",
      "pyramidsofgiza", "statueofliberty", "stmarksbasilica", "stonehenge", "sydneyoperahouse", "tajmahal", "toweroflondon", "washingtonmonument", "whitehouse"
    ],
    [
      "acropolis", "colosseum", "duomo", "greatpyramidofgiza", "pantheon", "parthenon", "rialtobridge", "romanforum", "sistinechapel", "spanishsteps",
      "sphinx", "stpetersbasilica", "trevifountain", "vatican"
    ],
    [
      "abusimbel", "ajantacaves", "alcatraz", "alhambra", "angelfalls", "angkorwat", "arcdetriomphe", "ayersrock", "bagan", "berlinwall",
      "blarneycastle", "bluemosque", "borobudur", "brandenburggate", "burjalarab", "burjkhalifa", "casabatllo", "casbah", "champselysees", "charlesbridge",
      "checkpointcharlie", "chichenitza", "cliffsofmoher", "colognecathedral", "copacabana", "edinburghcastle", "elloracaves", "forbiddencity", "fushimiinari", "gatewayarch",
      "giantscauseway", "greatbarrierreef", "gyeongbokgung", "hagiasophia", "harbourbridge", "hassaniimosque", "hermitage", "himejicastle", "hollywoodsign", "housesofparliament",
      "hydepark", "iguazufalls", "independencehall", "karnak", "kilimanjaro", "kinkakuji", "kremlin", "lalibela", "libertybell", "lochness",
      "londoneye", "louvre", "marinabaysands", "meenakshitemple", "merlion", "milfordsound", "montsaintmichel", "moulinrouge", "mountfuji", "nazcalines",
      "neuschwansteincastle", "notredame", "nseoultower", "operahousesydney", "palmjumeirah", "parkguell", "petra", "petronastowers", "piccadillycircus", "potalapalace",
      "pradomuseum", "praguecastle", "redsquare", "reichstag", "sacrecoeur", "sagradafamilia", "serengeti", "sigiriya", "skytower", "spaceneedle",
      "stbasilscathedral", "stpaulscathedral", "sugarloafmountain", "tablemountain", "templeofheaven", "teotihuacan", "terracottaarmy", "timbuktu", "tokyoskytree", "tokyotower",
      "topkapipalace", "towerbridge", "trafalgarsquare", "tulum", "uluru", "valleyofthekings", "versailles", "victoriafalls", "westminsterabbey", "winterpalace"
    ],
    [
      "acropolisofathens", "akshardham", "aksum", "alcazarofseville", "aleppocitadel", "amberfort", "angkorthom", "annefrankhouse", "arcdetriompheducarrousel", "ashokapillar",
      "atomicbombdome", "atomium", "baalbek", "bagantemples", "bahaitemple", "banauericeterraces", "banff", "banpobridge", "bayon", "belemtower",
      "bellagiofountains", "bledcastle", "bodhgaya", "bongeunsa", "brancastle", "brihadisvaratemple", "brooklynbridge", "bryggen", "bukchonhanokvillage", "bulguksa",
      "cappadocia", "carcassonne", "casamila", "castelsantangelo", "caveofaltamira", "centralpark", "chandbaori", "changdeokgung", "changgyeonggung", "charminar",
      "chateaufrontenac", "chefchaouen", "cheonggyecheonstream", "cheonjiyeonfalls", "chorachurch", "christiansborg", "cinqueterre", "cntower", "coex", "crazyhorse",
      "deoksugung", "derinkuyu", "devilstower", "dmz", "domeoftherock", "dongdaemundesignplaza", "drachenfels", "dubrovnikwalls", "durhamcathedral", "edfutemple",
      "elcastillo", "elephantacaves", "elescorial", "ephesus", "erechtheion", "fatehpursikri", "fortwilliam", "gamcheonculturevillage", "gangnam", "gateofindia",
      "gaudi", "goldentemple", "goreeisland", "greatmosqueofdjenne", "greatmosqueofmecca", "greatzimbabwe", "guggenheimbilbao", "gwangallibridge", "gwanghwamun", "hadrianswall",
      "haeinsa", "haeundae", "hagiairene", "hallgrimskirkja", "hampi", "hawamahal", "heidelbergcastle", "hiroshimapeacememorial", "hofburg", "hooverdam",
      "hoovertower", "humayunstomb", "hwaseongfortress", "incheonbridge", "independencepalace", "insadong", "itaewon", "itsukushimashrine", "jaisalmerfort", "jantarmantar",
      "jejuisland", "jeonjuhanokvillage", "jogyesa", "jokhangtemple", "kaaba", "karlskirche", "khajuraho", "khaophingkan", "kilwakisiwani", "kiyomizudera",
      "kronborgcastle", "lakelouise", "lasvegasstrip", "leptismagna", "leshangiantbuddha", "lotteworldtower", "lotustemple", "louvrepyramid", "lucernechapelbridge", "manjanggul",
      "mehrangarh", "meijishrine", "mesaverde", "meteora", "mezquita", "montblanc", "montealban", "mountathos", "mountkilimanjaro", "mountsinai",
      "myeongdongcathedral", "namsantower", "nanmadol", "narapark", "nemrut", "newgrange", "notredamedeparis", "odusanunificationobservatory", "oia", "oldfaithful",
      "oneworldtradecenter", "orvieto", "osakacastle", "palaceofknossos", "palenque", "panmunjom", "parliamenthill", "peggyscove", "robbenisland", "rockefellercenter",
      "sensoji", "seokguram", "seongsanilchulbong", "seoulforest", "shibuyacrossing", "summerpalace", "thebund", "tiananmensquare", "timessquare", "tiwanaku",
      "todaiji", "worldcupstadium", "yellowstone", "yosemite"
    ]
  ],
  // Name a city
  97: [
    [
      "abuja", "accra", "amsterdam", "bangkok", "barcelona", "beijing", "berlin", "birmingham", "boston", "bulawayo",
      "cairo", "chicago", "cologne", "glasgow", "gweru", "hongkong", "istanbul", "lasvegas", "liverpool", "london",
      "losangeles", "madrid", "manchester", "maseru", "mexicocity", "miami", "moscow", "mumbai", "nampula", "newyork",
      "paris", "petra", "quelimane", "riodejaneiro", "rome", "sanfrancisco", "seattle", "singapore", "sydney", "tokyo",
      "toronto", "venice"
    ],
    [
      "abudhabi", "aksum", "arusha", "athens", "baghdad", "bangalore", "budapest", "capetown", "chennai", "copenhagen",
      "delhi", "dhaka", "doha", "dubai", "dublin", "edinburgh", "hanoi", "helsinki", "hochiminhcity", "hyderabad",
      "jakarta", "jerusalem", "johannesburg", "karachi", "kolkata", "krakow", "kualalumpur", "kyoto", "lagos", "lahore",
      "manila", "marrakech", "newdelhi", "osaka", "oslo", "phnompenh", "prague", "riyadh", "saigon", "seoul",
      "shanghai", "stockholm", "taipei", "tehran", "telaviv", "vienna", "warsaw"
    ],
    [
      "abidjan", "adelaide", "aden", "agadir", "agra", "ahmedabad", "aleppo", "algiers", "almaty", "amman",
      "amritsar", "anchorage", "antananarivo", "aqaba", "ashgabat", "asmara", "astana", "atlanta", "auckland", "austin",
      "baku", "bali", "baltimore", "bamako", "bandarseribegawan", "bandung", "bangui", "banjul", "basra", "batumi",
      "beitlahm", "belgrade", "berbera", "bishkek", "bissau", "blantyre", "bogota", "brasilia", "brazzaville", "brisbane",
      "bruges", "brussels", "bucharest", "buenosaires", "bujumbura", "bukhara", "busan", "calgary", "caracas", "casablanca",
      "cebucity", "chengdu", "chiangrai", "chongqing", "cleveland", "colombo", "conakry", "constantine", "cotonou", "cusco",
      "dakar", "dallas", "damascus", "danang", "daressalaam", "davao", "denver", "detroit", "djibouticity", "dubrovnik",
      "dushanbe", "erbil", "fez", "fiji", "florence", "francistown", "frankfurt", "freetown", "fukuoka", "gaborone",
      "galle", "garowe", "geneva", "goa", "guangzhou", "hamburg", "hangzhou", "harare", "harbin", "hargeisa",
      "havana", "hiroshima", "honolulu", "houston", "incheon", "isfahan", "islamabad", "jaipur", "jeddah", "jeonju",
      "juba", "kampala", "kanazawa", "kandy", "kanpur", "kansascity", "kaohsiung", "kathmandu", "khartoum", "kigali",
      "kinshasa", "kochi", "kunming", "kuwaitcity", "kyiv", "lapaz", "libreville", "lima", "lisbon", "lome",
      "luanda", "luangprabang", "lucknow", "lusaka", "lyon", "macau", "makassar", "malabo", "male", "manama",
      "mandalay", "maputo", "marseille", "maun", "mecca", "medan", "medellin", "medina", "meknes", "melbourne",
      "memphis", "milan", "minneapolis", "mogadishu", "mombasa", "monaco", "monastir", "monrovia", "montevideo", "montreal",
      "mosul", "munich", "muscat", "mwanza", "nagoya", "nairobi", "nanjing", "naples", "nashville", "naypyidaw",
      "ndjamena", "neworleans", "niamey", "nice", "ningbo", "okinawa", "omdurman", "oran", "orlando", "ottawa",
      "ouagadougou", "oujda", "panamacity", "perth", "philadelphia", "phoenix", "phuket", "pittsburgh", "portland", "portlouis",
      "porto", "portonovo", "pretoria", "pune", "quanzhou", "quebeccity", "queenstown", "quito", "ramallah", "reykjavik",
      "samarkand", "sanaa", "sanantonio", "sandiego", "sanjose", "sanjuan", "santiago", "saopaulo", "sapporo", "semarang",
      "sendai", "seville", "sfax", "shenzhen", "shiraz", "siemreap", "sofia", "sousse", "stlouis", "stpetersburg",
      "surabaya", "suzhou", "tabriz", "taichung", "tainan", "tangier", "tbilisi", "thimphu", "thiruvananthapuram", "tripoli",
      "tunis", "ulsan", "urumqi", "valencia", "vancouver", "varanasi", "victoria", "vientiane", "washingtondc", "wellington",
      "windhoek", "wuhan", "wuxi", "xiamen", "xian", "yangon", "yaounde", "yerevan", "yogyakarta", "zagreb",
      "zanzibarcity", "zurich"
    ],
    [
      "aarhus", "addisababa", "alexandria", "alicesprings", "alo", "antigua", "antiguaguatemala", "apia", "arequipa", "asuncion",
      "aswan", "ayutthaya", "bagan", "barranquilla", "beirut", "belem", "belmopan", "benghazi", "benincity", "bergen",
      "bridgetown", "bucaramanga", "cairns", "calabar", "cali", "canberra", "cartagena", "castries", "cebu", "chiangmai",
      "christchurch", "cochabamba", "cordoba", "cuenca", "curitiba", "daegu", "daejeon", "darwin", "dili", "dunedin",
      "eldoret", "encarnacion", "fortaleza", "funafuti", "georgetown", "goiania", "gothenburg", "granada", "guayaquil", "gwangju",
      "gyeongju", "hagatna", "hobart", "hoian", "honiara", "hue", "ibadan", "iquitos", "jeju", "jos",
      "kabul", "kaesong", "kandahar", "kano", "kharkiv", "kingston", "kingstown", "kisumu", "kobe", "koror",
      "kotakinabalu", "kotor", "kuching", "kumasi", "laceiba", "lae", "lautoka", "leon", "lhasa", "ljubljana",
      "luxor", "lviv", "majuro", "malacca", "malmo", "managua", "mardelplata", "mekele", "mendoza", "minsk",
      "mostar", "mounthagen", "nadi", "nagasaki", "naha", "nara", "noumea", "nukualofa", "odense", "odessa",
      "palikir", "papeete", "paramaribo", "penang", "podgorica", "pokhara", "portauprince", "portharcourt", "portmoresby", "portoalegre",
      "portofspain", "portvila", "pyongyang", "quetzaltenango", "rarotonga", "recife", "riga", "rosario", "saipan", "salvador",
      "sanpedrosula", "sansalvador", "santaana", "santacruz", "santiagodeloscaballeros", "santodomingo", "sarajevo", "sekonditakoradi", "skopje", "split",
      "stgeorges", "sucre", "suva", "suwon", "tallinn", "tamale", "tarawa", "tashkent", "tegucigalpa", "timbuktu",
      "tirana", "tromso", "trondheim", "trujillo", "ulaanbaatar", "uppsala", "vilnius", "yap", "yokohama", "zanzibar"
    ]
  ],
  // Name a king or queen
  98: [
    [
      "cleopatra", "henryviii", "kingcharles", "kingtut", "queenelizabeth", "queenvictoria"
    ],
    [
      "kingarthur", "marieantoinette"
    ],
    [
      "alexanderthegreat", "augustus", "catherinethegreat", "juliuscaesar", "kingdavid", "kingedward", "kinggeorge", "kingjames", "kingjohn", "kinglouis",
      "kingrichard", "kingsolomon", "napoleon", "nero", "peterthegreat", "queenanne", "queenmary"
    ],
    [
      "akhenaten", "ashoka", "charlemagne", "cyrusthegreat", "darius", "frederickthegreat", "genghiskhan", "hatshepsut", "ivantheterrible", "kublaikhan",
      "mansamusa", "nefertiti", "williamtheconqueror"
    ]
  ],
  // Name a war or battle
  99: [
    [
      "civilwar", "koreanwar", "revolutionarywar", "vietnamwar", "worldwar1", "worldwar2"
    ],
    [
      "battleofgettysburg", "warof1812"
    ],
    [
      "afghanistanwar", "battleofhastings", "battleofthebulge", "battleofwaterloo", "coldwar", "crusades", "dday", "gulfwar", "hundredyearswar", "iraqwar",
      "mexicanamericanwar", "pearlharbor", "spanishamericanwar", "trojanwar"
    ],
    [
      "battleofantietam", "battleofbritain", "battleofbunkerhill", "battleoflexingtonandconcord", "battleofmarathon", "battleofmidway", "battleofstalingrad", "battleofthermopylae", "battleofthesomme", "battleofverdun",
      "battleofyorktown", "boerwar", "crimeanwar", "peloponnesianwar", "punicwars", "sevenyearswar", "thirtyyearswar"
    ]
  ],
  // Name a toy
  100: [
    [
      "actionfigure", "barbie", "doll", "hotwheels", "lego", "playdoh", "puzzle", "teddybear"
    ],
    [
      "rubikscube", "slinky"
    ],
    [
      "ball", "beaniebabies", "bicycle", "blocks", "etchasketch", "fidgetspinner", "frisbee", "furby", "jumprope", "kite",
      "matchboxcars", "mrpotatohead", "nerf", "nerfgun", "scooter", "skateboard", "stuffedanimal", "tamagotchi", "tonkatruck", "trainset",
      "transformers", "tricycle", "watergun", "yoyo"
    ],
    [
      "bratz", "knex", "lincolnlogs", "magic8ball", "meccano", "pollypocket", "spirograph", "viewmaster"
    ]
  ],
  // Name a clothing brand
  101: [
    [
      "adidas", "chanel", "gap", "gucci", "levis", "louisvuitton", "nike", "oldnavy", "prada"
    ],
    [
      "balenciaga", "lululemon"
    ],
    [
      "abercrombie", "americaneagle", "calvinklein", "carhartt", "champion", "converse", "forever21", "hm", "hollister", "northface",
      "patagonia", "puma", "ralphlauren", "reebok", "skims", "supreme", "tommyhilfiger", "underarmour", "uniqlo", "urbanoutfitters",
      "vans", "zara"
    ],
    [
      "bananarepublic", "brooksbrothers", "burberry", "coach", "dickies", "dior", "everlane", "fendi", "hermes", "jcrew",
      "katespade", "lacoste", "michaelkors", "moncler", "pacsun", "stoneisland", "stussy", "versace", "vuori", "wrangler"
    ]
  ],
  // Name a social media app or streaming service
  102: [
    [
      "facebook", "instagram", "netflix", "snapchat", "spotify", "tiktok", "twitter", "youtube"
    ],
    [
      "discord", "reddit"
    ],
    [
      "amazonprime", "applemusic", "appletvplus", "crunchyroll", "disneyplus", "hbomax", "hulu", "linkedin", "paramountplus", "peacock",
      "pinterest", "telegram", "threads", "tumblr", "twitch", "whatsapp"
    ],
    [
      "bluesky", "dailymotion", "deezer", "kakaotalk", "line", "mastodon", "naver", "plutotv", "signal", "soundcloud",
      "tidal", "tubi", "wechat", "weibo"
    ]
  ],
  // Name a novel or book
  103: [
    [
      "animalfarm", "breakingdawn", "catchingfire", "charlottesweb", "eclipse", "fourthwing", "goodnightmoon", "greeneggsandham", "hamlet", "harrypotter",
      "harrypotterandthechamberofsecrets", "harrypotterandthegobletoffire", "harrypotterandtheprisonerofazkaban", "harrypotterandthesorcerersstone", "holes", "ironflame", "itendswithus", "lookingforalaska", "lordoftheflies", "macbeth",
      "matilda", "mobydick", "mockingjay", "newmoon", "prideandprejudice", "romeoandjuliet", "stardust", "thebible", "thebookthief", "thecatcherintherye",
      "thecatinthehat", "thefaultinourstars", "thefellowshipofthering", "thegirlwiththedragontattoo", "thegiver", "thegivingtree", "thegreatgatsby", "thehateugive", "thehelp", "thehobbit",
      "thehouseintheceruleansea", "thehousemaid", "thehungergames", "thelightningthief", "thelordoftherings", "themidnightlibrary", "theoceanattheendofthelane", "theoutsiders", "thepercyjacksonseries", "theperksofbeingawallflower",
      "thereturnoftheking", "thesevenhusbandsofevelynhugo", "thesilentpatient", "thesummeriturnedpretty", "thetwotowers", "tokillamockingbird", "twilight", "verity", "wherethecrawdadssing", "wherethewildthingsare",
      "wonder"
    ],
    [
      "1984", "achristmascarol", "aliceinwonderland", "anneofgreengables", "ataleoftwocities", "davidcopperfield", "dracula", "frankenstein", "greatexpectations", "gulliverstravels",
      "huckleberryfinn", "janeeyre", "littlewomen", "olivertwist", "peterpan", "redwhiteandroyalblue", "robinsoncrusoe", "sherlockholmes", "theadventuresofhuckleberryfinn", "theadventuresoftomsawyer",
      "thehoundofthebaskervilles", "thelittleprince", "thepictureofdoriangray", "thesongofachilles", "throughthelookingglass", "tomsawyer", "treasureisland", "wutheringheights"
    ],
    [
      "aclashofkings", "aclockworkorange", "adancewithdragons", "afarewelltoarms", "afeastforcrows", "agameofthrones", "alittleprincess", "americangods", "angelsanddemons", "annakarenina",
      "artemisfowl", "asilaydying", "astormofswords", "atomichabits", "awrinkleintime", "babysittersclub", "becoming", "beloved", "beowulf", "blackbeauty",
      "bravenewworld", "bridgetoterabithia", "brownbearbrownbear", "canneryrow", "canterburytales", "captainunderpants", "catch22", "circe", "countingby7s", "crimeandpunishment",
      "curiousgeorge", "diaryofawimpykid", "divergent", "doctorzhivago", "dogman", "donquixote", "dune", "eastofeden", "educated", "endersgame",
      "eragon", "fahrenheit451", "fiftyshadesofgrey", "forwhomthebelltolls", "foundation", "gonegirl", "goodomens", "goosebumps", "gotellitonthemountain", "hardyboys",
      "hatchet", "hortonhearsawho", "invisibleman", "islandofthebluedolphins", "juniebjones", "lesmiserables", "lifeofpi", "lolita", "loveinthetimeofcholera", "madamebovary",
      "magictreehouse", "midnightschildren", "mistborn", "nancydrew", "nativeson", "neuromancer", "numberthestars", "ofmiceandmen", "ohtheplacesyoullgo", "oneflewoverthecuckoosnest",
      "onehundredyearsofsolitude", "ontheroad", "outofmymind", "paddington", "paradiselost", "percyjackson", "persepolis", "ramonaquimby", "readyplayerone", "seasonofmigrationtothenorth",
      "slaughterhousefive", "snowcrash", "solongaletter", "stuartlittle", "sweetvalleyhigh", "theaeneid", "thealchemist", "thebelljar", "theborrowers", "thebrotherskaramazov",
      "thecallofthewild", "thecityandthecity", "thecolorpurple", "thecountofmontecristo", "thedavincicode", "thedivinecomedy", "theeyeoftheworld", "thefinalempire", "thefouragreements", "thegirlonthetrain",
      "thegodofsmallthings", "thegrapesofwrath", "thegraveyardbook", "thegreathunt", "thegrinch", "thehandmaidstale", "thehitchhikersguidetothegalaxy", "thehunchbackofnotredame", "theiliad", "theinvisiblelifeofaddielarue",
      "theireyeswerewatchinggod", "thejunglebook", "thekiterunner", "theliesoflockelamora", "thelittleenginethatcould", "thelorax", "themartian", "themazerunner", "themetamorphosis", "thenameoftherose",
      "thenameofthewind", "theodyssey", "theoldmanandthesea", "thephantomtollbooth", "theplague", "thepolarexpress", "theprioryoftheorangetree", "theroad", "thesecretgarden", "thesoundandthefury",
      "thestranger", "thesubtleartofnotgivingafck", "thesunalsorises", "thetaleofpeterrabbit", "thethreebodyproblem", "thethreemusketeers", "thetrial", "thevelveteenrabbit", "theveryhungrycaterpillar", "thewayofkings",
      "thewestinggame", "thewindinthewillows", "thewisemansfear", "thingsfallapart", "thinkandgrowrich", "walktwomoons", "warandpeace", "whitefang", "winniethepooh", "wordsofradiance"
    ],
    [
      "absalomabsalom", "aconfederacyofdunces", "adventuresofaugiemarch", "afinebalance", "alittlelife", "allquietonthewesternfront", "americanpastoral", "americanpsycho", "anamericantragedy", "ancillaryjustice",
      "angelasashes", "annaandthefrenchkiss", "aprayerforowenmeany", "aseparatepeace", "athousandsplendidsuns", "atlasshrugged", "atonement", "beautifulworldwhereareyou", "biglittlelies", "bleakhouse",
      "bloodmeridian", "bridesheadrevisited", "brightonrock", "callitsleep", "catchmeifyoucan", "catscradle", "childrenoftime", "ciderhouserules", "clockworkorange", "cloudatlas",
      "coldmountain", "confederacyofdunces", "conversationswithfriends", "danielderonda", "darkplaces", "daskapital", "deliverance", "dhalgren", "disgrace", "dunemessiah",
      "eatpraylove", "emma", "ethanfrome", "everythingisilluminated", "fearandloathinginlasvegas", "finneganswake", "flowersforalgernon", "gilead", "glassbeadgame", "goldenson",
      "gravitysrainbow", "hardtimes", "heartofdarkness", "herzog", "houseofleaves", "howlsmovingcastle", "hyperion", "ifwewerevillains", "infinitejest", "invisiblecities",
      "jaws", "jonathanstrangeandmrnorrell", "journeytothecenteroftheearth", "jurassicpark", "kidnapped", "kim", "kimjiyoungborn1982", "kindred", "kontiki", "ladychatterleyslover",
      "lonesomedove", "lordjim", "magpiemurders", "mainstreet", "middlemarch", "mrsdalloway", "myantonia", "nakedlunch", "nausea", "neverwhere",
      "normalpeople", "nostromo", "oldmanswar", "orlando", "pachinko", "palefire", "parableofthesower", "perfume", "persuasion", "piranesi",
      "pnin", "portnoyscomplaint", "possession", "projecthailmary", "rabbitrun", "rebecca", "redrising", "revolutionaryroad", "richdadpoordad", "rosemarysbaby",
      "sapiens", "seaoftranquility", "senseandsensibility", "sharpobjects", "siddhartha", "sophieschoice", "stationeleven", "steppenwolf", "sula", "tenderisthenight",
      "theageofinnocence", "theamazingadventuresofkavalierandclay", "thebonfireofthevanities", "thecorrections", "thecouplenextdoor", "thecryingoflot49", "thecuckooscalling", "thedayofthelocust", "thedispossessed", "theenglishpatient",
      "theexpanseleviathanwakes", "thefifthseason", "theforeverwar", "thefountainhead", "thegoldennotebook", "thegoldfinch", "theheartisalonelyhunter", "theidiot", "thejoyluckclub", "thelefthandofdarkness",
      "theleopard", "thelottery", "themagicmountain", "themasterandmargarita", "thenakedandthedead", "thenamesake", "theobeliskgate", "theoverstory", "thesecrethistory", "thesevendeathsofanevelynhardcastle",
      "theshining", "thestand", "thestonesky", "thethursdaymurderclub", "thevegetarian", "thewhitetiger", "thewomaninthewindow", "tomorrowandtomorrowandtomorrow"
    ]
  ],
  // Name an author or writer
  104: [
    [
      "agathachristie", "annebronte", "charlesdickens", "charlottebronte", "cslewis", "dhlawrence", "drseuss", "edgarallanpoe", "emilybronte", "ernesthemingway",
      "fscottfitzgerald", "georgeeliot", "georgeorwell", "grahamswift", "harperlee", "homer", "irismurdoch", "janeausten", "jkrowling", "johnsteinbeck",
      "jrrtolkien", "julianbarnes", "marktwain", "mayaangelou", "murielspark", "roalddahl", "shakespeare", "stephenking", "tolkien", "tonimorrison",
      "williamshakespeare"
    ],
    [
      "aamilne", "arthurconandoyle", "beatrixpotter", "beverlycleary", "bramstoker", "emilydickinson", "ericcarle", "hgwells", "jmbarrie", "judyblume",
      "julesverne", "kennethgrahame", "langstonhughes", "lewiscarroll", "maryshelley", "mauricesendak", "oscarwilde", "penelopefitzgerald", "robertfrost", "robertlouisstevenson",
      "rudyardkipling", "shelsilverstein", "sylviaplath", "thomashardy", "waltwhitman"
    ],
    [
      "aeschylus", "albertcamus", "aleksandrsolzhenitsyn", "alexanderpushkin", "alexandredumas", "alicewalker", "alismith", "amaataaidoo", "amytan", "annerice",
      "antonchekhov", "aristophanes", "aristotle", "arthurcclarke", "arundhatiroy", "barbaracartland", "barbarapym", "benokri", "bertoltbrecht", "borispasternak",
      "brandonsanderson", "catherinecookson", "cervantes", "chimamandangoziadichie", "chinuaachebe", "clivebarker", "danbrown", "danieldefoe", "daniellesteel", "dante",
      "dantealighieri", "daphnedumaurier", "dashiellhammett", "deankoontz", "dorislessing", "dorothylsayers", "douglasadams", "edgarriceburroughs", "elenaferrante", "euripides",
      "frankherbert", "franzkafka", "fyodordostoevsky", "gabrielgarciamarquez", "geoffreychaucer", "georgerrmartin", "georgetteheyer", "goethe", "guntergrass", "gustaveflaubert",
      "harukimurakami", "hermannhesse", "hilarymantel", "hplovecraft", "ianfleming", "ianmcewan", "isaacasimov", "isabelallende", "italocalvino", "ivanturgenev",
      "jackiecollins", "jamesbaldwin", "jamesjoyce", "jamesmcain", "jamespatterson", "jeanpaulsartre", "jhumpalahiri", "jillycooper", "jmcoetzee", "joannatrollope",
      "johngreen", "johngrisham", "johnlecarre", "johnmilton", "jonathanswift", "jorgeluisborges", "josephinetey", "junotdiaz", "kazuoishiguro", "kenzaburooe",
      "khaledhosseini", "leechild", "lemonysnicket", "leotolstoy", "louislamour", "maevebinchy", "marcelproust", "margaretatwood", "margeryallingham", "mariovargasllosa",
      "michaelcrichton", "migueldecervantes", "moliere", "nadinegordimer", "neilgaiman", "ngaiomarsh", "ngugiwathiongo", "nicholassparks", "nikolaigogol", "noraroberts",
      "octaviabutler", "octaviopaz", "ovid", "pabloneruda", "patriciahighsmith", "paulocoelho", "pdjames", "philipkdick", "philippagregory", "plato",
      "rabindranathtagore", "ralphellison", "raybradbury", "raymondchandler", "richardwright", "rickriordan", "rlstine", "robertludlum", "rosamundepilcher", "ruthrendell",
      "salmanrushdie", "samuelbeckett", "sandracisneros", "sarahwaters", "seamusheaney", "simonedebeauvoir", "sophocles", "stepheniemeyer", "suzannecollins", "terrypratchett",
      "thomasmann", "tomclancy", "tsitsidangarembga", "umbertoeco", "ursulakleguin", "veronicaroth", "victorhugo", "virgil", "virginiawoolf", "vladimirnabokov",
      "voltaire", "wbyeats", "wolesoyinka", "yukiomishima", "zadiesmith", "zanegrey", "zoranealehurston"
    ],
    [
      "alanmoore", "alfredlordtennyson", "alicemunro", "ambrosebierce", "amitavghosh", "anaisnin", "angelacarter", "annecarson", "annesexton", "anthonyburgess",
      "anthonytrollope", "arthurmiller", "augustenburroughs", "aynrand", "baesuah", "bajin", "bananayoshimoto", "barbarakingsolver", "bernardcornwell", "billbryson",
      "breteastonellis", "carolannduffy", "carsonmccullers", "chonamjoo", "chosehui", "christinarossetti", "chuckpalahniuk", "cormacmccarthy", "daveeggers", "davidfosterwallace",
      "davidmitchell", "dondelillo", "donnatartt", "dylanthomas", "edithwharton", "ednastvincentmillay", "eileenchang", "elizabethbarrettbrowning", "elizabethgaskell", "elmoreleonard",
      "ezrapound", "fannyburney", "flanneryoconnor", "gaoxingjian", "gerardmanleyhopkins", "gertrudestein", "gorevidal", "hankang", "hanyongun", "haruki",
      "henryfielding", "hiromikawakami", "huntersthompson", "hwangsokyong", "hwangsunwon", "jackkerouac", "jacklondon", "jamesfenimorecooper", "jeanettewinterson", "jeanrhys",
      "jeffreyeugenides", "jenniferegan", "jeongyoujeong", "jinyong", "johnirving", "johnkeats", "johnupdike", "jonathanfranzen", "jonathansafranfoer", "josephconrad",
      "josephheller", "joycecaroloates", "junichirotanizaki", "keigohigashino", "kimhyejin", "kimjiyoung", "kimsooyoung", "kimsowol", "kimtongni", "kimyoungha",
      "kimyujeong", "koun", "kurtvonnegut", "laoshe", "laurencesterne", "lionelshriver", "liucixin", "lordbyron", "lorriemoore", "louischa",
      "louiseerdrich", "luxun", "maheshdattani", "margaretmitchell", "mariaedgeworth", "marilynnerobinson", "martinamis", "matsuobasho", "michaelchabon", "miekokawakami",
      "moyan", "nathanielhawthorne", "natsumesoseki", "normanmailer", "osamudazai", "parkwansuh", "patconroy", "paulauster", "paultheroux", "percyshelley",
      "philiplarkin", "philiproth", "qianzhongshu", "ralphwaldoemerson", "raycarver", "raymondcarver", "richardrusso", "robertbrowning", "robertburns", "rupertbrooke",
      "ryumurakami", "ryunosukeakutagawa", "samuelrichardson", "samueltaylorcoleridge", "saulbellow", "sayakamurata", "seojeongju", "shermanalexie", "shinkyungsook", "siegfriedsassoon",
      "sirwalterscott", "sohnwonpyung", "stephencrane", "susansontag", "tedhughes", "thackeray", "tobiassmollett", "tseliot", "walterscott", "whauden",
      "wilfredowen", "wilkiecollins", "williamblake", "williammakepeacethackeray", "williamwordsworth", "xiaohong", "yasunarikawabata", "yikwangsu", "yimunyol", "yisang",
      "yisanghwa", "yokoogawa", "yuhua", "yundongju"
    ]
  ],
  // Name a type of vehicle
  105: [
    [
      "airplane", "bicycle", "boat", "bus", "car", "helicopter", "motorcycle", "ship", "train", "truck"
    ],
    [
      "limousine", "submarine"
    ],
    [
      "ambulance", "atv", "bulldozer", "camper", "deliveryvan", "firetruck", "foodtruck", "forklift", "golfcart", "icecreamtruck",
      "jet", "mailtruck", "movingtruck", "policecar", "rocket", "rv", "scooter", "skateboard", "snowplow", "spaceship",
      "subway", "suv", "taxi", "tractor", "van"
    ],
    [
      "airboat", "airportshuttle", "armoredtruck", "backhoe", "concretepumptruck", "crane", "dumptruck", "excavator", "funicular", "gondola",
      "hovercraft", "monorail", "rickshaw", "segway", "streetsweeper", "tram", "trolley", "tuktuk", "unicycle"
    ]
  ],
  // Name a type of weather
  106: [
    [
      "cloudy", "fog", "foggy", "rain", "snow", "storm", "sun", "sunny", "thunderstorm", "windy"
    ],
    [
      "hail", "sleet"
    ],
    [
      "blizzard", "clear", "cold", "dew", "drizzle", "freezingrain", "frost", "heatwave", "hot", "humid",
      "hurricane", "lightning", "mist", "overcast", "thunder", "tornado"
    ],
    [
      "downburst", "duststorm", "freezingfog", "graupel", "icestorm", "microburst", "monsoon", "sandstorm", "squall", "thundersnow",
      "virga", "waterspout", "whiteout"
    ]
  ],
  // Name a constellation or zodiac sign
  107: [
    [
      "aquarius", "aries", "cancer", "capricorn", "gemini", "leo", "libra", "pisces", "sagittarius", "scorpio",
      "taurus", "virgo"
    ],
    [
      "bigdipper", "orion"
    ],
    [
      "andromeda", "cassiopeia", "centaurus", "crux", "cygnus", "draco", "littledipper", "lyra", "pegasus", "ursamajor",
      "ursaminor"
    ],
    [
      "aquila", "auriga", "bootes", "canismajor", "canisminor", "carina", "cepheus", "corvus", "delphinus", "hercules",
      "hydra", "ophiuchus", "pavo", "perseus", "scorpius", "vela"
    ]
  ],
  // Name a fabric or material
  108: [
    [
      "cotton", "denim", "leather", "nylon", "polyester", "silk", "wool"
    ],
    [
      "cashmere", "velvet"
    ],
    [
      "canvas", "corduroy", "felt", "flannel", "fleece", "fur", "hemp", "lace", "linen", "mesh",
      "rayon", "satin", "spandex", "suede", "terrycloth", "tweed"
    ],
    [
      "acrylic", "brocade", "chiffon", "damask", "gingham", "jersey", "kevlar", "lyocell", "modal", "muslin",
      "neoprene", "organza", "poplin", "taffeta", "tulle", "viscose"
    ]
  ],
  // Name a shape
  109: [
    [
      "circle", "diamond", "heart", "oval", "rectangle", "square", "star", "triangle"
    ],
    [
      "rhombus", "trapezoid"
    ],
    [
      "cone", "crescent", "cube", "cylinder", "decagon", "ellipse", "heptagon", "hexagon", "nonagon", "octagon",
      "parallelogram", "pentagon", "prism", "pyramid", "semicircle", "sphere"
    ],
    [
      "annulus", "dodecagon", "dodecahedron", "ellipsoid", "frustum", "hyperbola", "icosahedron", "kite", "octahedron", "parabola",
      "sector", "tetrahedron", "torus"
    ]
  ],
  // Name a unit of measurement
  110: [
    [
      "centimeter", "foot", "gram", "inch", "kilogram", "kilometer", "meter", "mile", "millimeter", "ounce",
      "pound", "yard"
    ],
    [
      "lightyear", "mole"
    ],
    [
      "ampere", "bit", "byte", "celsius", "cup", "day", "degree", "fahrenheit", "gallon", "gigabyte",
      "hertz", "hour", "joule", "kelvin", "liter", "megabyte", "minute", "newton", "pascal", "pint",
      "quart", "second", "ton", "volt", "watt"
    ],
    [
      "acre", "angstrom", "atmosphere", "bar", "calorie", "candela", "coulomb", "decibel", "dyne", "erg",
      "farad", "hectare", "henry", "knot", "lumen", "nauticalmile", "ohm", "parsec", "tesla", "torr",
      "weber"
    ]
  ],
  // Name a movie genre
  111: [
    [
      "action", "comedy", "drama", "fantasy", "horror", "romance", "sciencefiction", "thriller"
    ],
    [
      "documentary", "western"
    ],
    [
      "actioncomedy", "actionthriller", "adventure", "animation", "biopic", "blackcomedy", "crime", "crimedrama", "historical", "legaldrama",
      "musical", "mystery", "romanticcomedy", "romanticdrama", "satire", "supernaturalhorror", "war"
    ],
    [
      "bodyhorror", "comingofage", "cosmichorror", "courtroomdrama", "folkhorror", "mockumentary", "neonoir", "politicalthriller", "psychologicalthriller", "roadmovie",
      "slapstickcomedy", "slasher", "spythriller"
    ]
  ],
  // Name a natural disaster
  112: [
    [
      "earthquake", "flood", "hurricane", "tornado", "tsunami", "volcaniceruption", "wildfire"
    ],
    [
      "avalanche", "landslide"
    ],
    [
      "blizzard", "bushfire", "cyclone", "drought", "extremecold", "extremeheat", "flashflood", "forestfire", "grassfire", "heatwave",
      "rockfall", "stormsurge", "typhoon"
    ],
    [
      "debrisflow", "duststorm", "groundcollapse", "icestorm", "lahar", "landsubsidence", "limniceruption", "mudslide", "pyroclasticflow"
    ]
  ],
  // Name a spacecraft or space mission
  113: [
    [
      "apollo11", "artemis", "internationalspacestation", "spaceshuttle"
    ],
    [
      "hubblespacetelescope", "voyager1"
    ],
    [
      "apollo13", "challengershuttle", "columbiashuttle", "curiosity", "discoveryshuttle", "jameswebbspacetelescope", "marsrover", "opportunityrover", "perseverance", "spacexdragon",
      "spiritrover", "voyager2"
    ],
    [
      "apollo1", "apollo10", "apollo12", "apollo14", "apollo15", "apollo16", "apollo17", "apollo7", "apollo8", "apollo9",
      "atlantisshuttle", "cassini", "endeavourshuttle", "enterpriseshuttle", "galileo", "huygens", "insightlander", "juno", "mariner4", "marspathfinder",
      "newhorizons", "philae", "phoenixlander", "pioneer10", "pioneer11", "rosetta", "sojournerrover", "viking1", "viking2"
    ]
  ],
  // Name a country with an A in its name
  114: [
    [
      "australia", "brazil", "canada", "china", "france", "germany", "india", "italy", "japan", "russia",
      "southkorea", "spain", "unitedstates"
    ],
    [
      "iceland", "madagascar", "newzealand", "northkorea", "vaticancity"
    ],
    [
      "afghanistan", "argentina", "austria", "colombia", "cuba", "denmark", "finland", "indonesia", "iran", "iraq",
      "ireland", "israel", "netherlands", "norway", "pakistan", "poland", "portugal", "saudiarabia", "southafrica", "switzerland",
      "thailand", "ukraine", "vietnam"
    ],
    [
      "albania", "algeria", "armenia", "azerbaijan", "bahamas", "bangladesh", "belarus", "bhutan", "bolivia", "bosniaandherzegovina",
      "bulgaria", "cambodia", "costarica", "croatia", "czechia", "democraticrepublicofthecongo", "dominicanrepublic", "ecuador", "elsalvador", "estonia",
      "ethiopia", "georgia", "ghana", "guatemala", "haiti", "honduras", "hungary", "jamaica", "jordan", "kazakhstan",
      "kenya", "kuwait", "laos", "latvia", "lebanon", "libya", "lithuania", "malaysia", "maldives", "monaco",
      "mongolia", "myanmar", "nepal", "nicaragua", "nigeria", "oman", "panama", "paraguay", "qatar", "romania",
      "samoa", "serbia", "singapore", "slovakia", "slovenia", "somalia", "srilanka", "sudan", "syria", "tanzania",
      "tunisia", "uganda", "unitedarabemirates", "uruguay", "uzbekistan", "venezuela", "zimbabwe"
    ]
  ],
  // Name a country with an E in its name
  115: [
    [
      "france", "germany", "mexico", "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "iceland", "liechtenstein", "newzealand", "northkorea"
    ],
    [
      "argentina", "belgium", "chile", "denmark", "egypt", "greece", "indonesia", "ireland", "israel", "netherlands",
      "peru", "philippines", "sweden", "switzerland", "turkey", "ukraine", "vietnam"
    ],
    [
      "algeria", "armenia", "azerbaijan", "bangladesh", "belarus", "bosniaandherzegovina", "czechia", "democraticrepublicofthecongo", "dominicanrepublic", "ecuador",
      "elsalvador", "estonia", "ethiopia", "georgia", "guatemala", "kenya", "lebanon", "maldives", "nepal", "nigeria",
      "serbia", "singapore", "slovenia", "unitedarabemirates", "uzbekistan", "venezuela", "yemen", "zimbabwe"
    ]
  ],
  // Name a country with an R in its name
  116: [
    [
      "australia", "brazil", "france", "germany", "russia", "southkorea"
    ],
    [
      "madagascar", "northkorea"
    ],
    [
      "argentina", "austria", "denmark", "greece", "iran", "iraq", "ireland", "israel", "netherlands", "norway",
      "peru", "portugal", "saudiarabia", "southafrica", "switzerland", "turkey", "ukraine"
    ],
    [
      "algeria", "armenia", "azerbaijan", "belarus", "bosniaandherzegovina", "bulgaria", "costarica", "croatia", "democraticrepublicofthecongo", "dominicanrepublic",
      "ecuador", "elsalvador", "georgia", "honduras", "hungary", "jordan", "morocco", "myanmar", "nicaragua", "nigeria",
      "paraguay", "qatar", "romania", "serbia", "singapore", "srilanka", "syria", "unitedarabemirates", "uruguay"
    ]
  ],
  // Name a country with an O in its name
  117: [
    [
      "mexico", "southkorea", "unitedkingdom"
    ],
    [
      "northkorea"
    ],
    [
      "colombia", "indonesia", "norway", "poland", "portugal", "southafrica"
    ],
    [
      "bolivia", "bosniaandherzegovina", "cambodia", "costarica", "croatia", "democraticrepublicofthecongo", "dominicanrepublic", "ecuador", "elsalvador", "estonia",
      "ethiopia", "georgia", "honduras", "jordan", "laos", "lebanon", "monaco", "mongolia", "morocco", "oman",
      "romania", "samoa", "singapore", "slovakia", "slovenia", "somalia"
    ]
  ],
  // Name a country with no A in its name
  118: [
    [
      "mexico", "unitedkingdom"
    ],
    [
      "liechtenstein"
    ],
    [
      "belgium", "chile", "egypt", "greece", "peru", "philippines", "sweden", "turkey"
    ],
    [
      "fiji", "morocco", "yemen"
    ]
  ],
  // Name a country starting with a vowel
  119: [
    [
      "australia", "india", "italy", "unitedkingdom", "unitedstates"
    ],
    [
      "iceland"
    ],
    [
      "afghanistan", "argentina", "austria", "egypt", "indonesia", "iran", "iraq", "ireland", "israel", "ukraine"
    ],
    [
      "albania", "algeria", "armenia", "azerbaijan", "ecuador", "elsalvador", "estonia", "ethiopia", "oman", "uganda",
      "unitedarabemirates", "uruguay", "uzbekistan"
    ]
  ],
  // Name a country ending in A
  120: [
    [
      "australia", "canada", "china", "india", "russia", "southkorea"
    ],
    [
      "northkorea"
    ],
    [
      "argentina", "austria", "colombia", "cuba", "indonesia", "saudiarabia", "southafrica"
    ],
    [
      "albania", "algeria", "armenia", "bolivia", "bosniaandherzegovina", "bulgaria", "cambodia", "costarica", "croatia", "czechia",
      "estonia", "ethiopia", "georgia", "ghana", "guatemala", "jamaica", "kenya", "latvia", "libya", "lithuania",
      "malaysia", "mongolia", "nicaragua", "nigeria", "panama", "romania", "samoa", "serbia", "slovakia", "slovenia",
      "somalia", "srilanka", "syria", "tanzania", "tunisia", "uganda", "venezuela"
    ]
  ],
  // Name a country ending in N
  121: [
    [
      "japan", "spain"
    ],
    [
      "liechtenstein"
    ],
    [
      "afghanistan", "iran", "pakistan", "sweden"
    ],
    [
      "azerbaijan", "bhutan", "jordan", "kazakhstan", "lebanon", "oman", "sudan", "uzbekistan", "yemen"
    ]
  ],
  // Name a country with 5 or 6 letters
  122: [
    [
      "brazil", "canada", "china", "france", "india", "italy", "japan", "mexico", "russia", "spain"
    ],
    [
    ],
    [
      "chile", "egypt", "greece", "israel", "norway", "poland", "sweden", "turkey"
    ],
    [
      "bhutan", "ghana", "haiti", "jordan", "kenya", "kuwait", "latvia", "libya", "monaco", "nepal",
      "panama", "qatar", "samoa", "serbia", "sudan", "syria", "uganda", "yemen"
    ]
  ],
  // Name a country with a repeated letter
  123: [
    [
      "australia", "canada", "india", "japan", "russia", "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "liechtenstein", "madagascar", "newzealand", "northkorea", "vaticancity"
    ],
    [
      "afghanistan", "argentina", "austria", "colombia", "finland", "greece", "indonesia", "netherlands", "pakistan", "philippines",
      "saudiarabia", "southafrica", "sweden", "thailand"
    ],
    [
      "albania", "algeria", "armenia", "azerbaijan", "bahamas", "bangladesh", "bolivia", "bosniaandherzegovina", "bulgaria", "cambodia",
      "costarica", "croatia", "czechia", "democraticrepublicofthecongo", "dominicanrepublic", "elsalvador", "ethiopia", "fiji", "georgia", "ghana",
      "guatemala", "haiti", "jamaica", "kazakhstan", "latvia", "lebanon", "lithuania", "malaysia", "monaco", "mongolia",
      "morocco", "myanmar", "nicaragua", "nigeria", "panama", "paraguay", "qatar", "romania", "samoa", "slovakia",
      "somalia", "srilanka", "tanzania", "tunisia", "uganda", "unitedarabemirates", "uruguay", "venezuela", "yemen", "zimbabwe"
    ]
  ],
  // Name a country with at least 10 letters
  124: [
    [
      "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "liechtenstein", "madagascar", "newzealand", "northkorea", "vaticancity"
    ],
    [
      "afghanistan", "netherlands", "philippines", "saudiarabia", "southafrica", "switzerland"
    ],
    [
      "azerbaijan", "bangladesh", "bosniaandherzegovina", "democraticrepublicofthecongo", "dominicanrepublic", "elsalvador", "kazakhstan", "unitedarabemirates", "uzbekistan"
    ]
  ],
  // Name a country with a star on its flag
  125: [
    [
      "australia", "brazil", "china", "unitedstates"
    ],
    [
      "newzealand", "northkorea"
    ],
    [
      "chile", "cuba", "israel", "pakistan", "philippines", "turkey", "vietnam"
    ],
    [
      "algeria", "azerbaijan", "bosniaandherzegovina", "democraticrepublicofthecongo", "ethiopia", "ghana", "honduras", "jordan", "libya", "malaysia",
      "morocco", "myanmar", "panama", "paraguay", "samoa", "singapore", "slovenia", "somalia", "syria", "tunisia",
      "uzbekistan", "venezuela", "zimbabwe"
    ]
  ],
  // Name a country with horizontal stripes on its flag
  126: [
    [
      "germany", "india", "russia", "spain", "unitedstates"
    ],
    [
      "liechtenstein", "madagascar", "northkorea"
    ],
    [
      "argentina", "austria", "colombia", "cuba", "egypt", "greece", "indonesia", "iran", "iraq", "israel",
      "netherlands", "philippines", "poland", "thailand", "ukraine"
    ],
    [
      "armenia", "azerbaijan", "bahamas", "belarus", "bolivia", "bulgaria", "cambodia", "costarica", "czechia", "ecuador",
      "elsalvador", "estonia", "ethiopia", "ghana", "haiti", "honduras", "hungary", "jordan", "kenya", "kuwait",
      "laos", "latvia", "lebanon", "libya", "lithuania", "malaysia", "monaco", "myanmar", "nicaragua", "oman",
      "paraguay", "serbia", "singapore", "slovakia", "slovenia", "sudan", "syria", "uganda", "unitedarabemirates", "uruguay",
      "uzbekistan", "venezuela", "yemen", "zimbabwe"
    ]
  ],
  // Name a country with vertical stripes on its flag
  127: [
    [
      "canada", "france", "italy", "mexico"
    ],
    [
      "madagascar", "vaticancity"
    ],
    [
      "belgium", "ireland", "pakistan", "peru", "portugal"
    ],
    [
      "algeria", "guatemala", "mongolia", "nigeria", "oman", "romania", "srilanka", "unitedarabemirates"
    ]
  ],
  // Name a country with a triangle on its flag
  128: [
    [
    ],
    [
    ],
    [
      "cuba", "philippines", "southafrica"
    ],
    [
      "bahamas", "bosniaandherzegovina", "czechia", "jamaica", "jordan", "nepal", "sudan", "zimbabwe"
    ]
  ],
  // Name a country with a sun or crescent moon on its flag
  129: [
    [
      "japan"
    ],
    [
    ],
    [
      "argentina", "pakistan", "philippines", "turkey"
    ],
    [
      "algeria", "azerbaijan", "bangladesh", "ecuador", "kazakhstan", "libya", "malaysia", "maldives", "nepal", "singapore",
      "tunisia", "uruguay", "uzbekistan"
    ]
  ],
  // Name a country with green as a main flag color
  130: [
    [
      "brazil", "india", "italy", "mexico"
    ],
    [
      "madagascar"
    ],
    [
      "iran", "iraq", "ireland", "pakistan", "portugal", "saudiarabia", "southafrica"
    ],
    [
      "algeria", "azerbaijan", "bangladesh", "belarus", "bolivia", "bulgaria", "ethiopia", "ghana", "hungary", "jamaica",
      "jordan", "kenya", "kuwait", "lebanon", "libya", "lithuania", "maldives", "morocco", "myanmar", "nigeria",
      "oman", "srilanka", "sudan", "syria", "tanzania", "unitedarabemirates", "uzbekistan", "zimbabwe"
    ]
  ],
  // Name a country with no land borders
  131: [
    [
      "australia", "japan"
    ],
    [
      "iceland", "madagascar", "newzealand"
    ],
    [
      "cuba", "philippines"
    ],
    [
      "bahamas", "fiji", "jamaica", "maldives", "samoa", "singapore", "srilanka"
    ]
  ],
  // Name a country crossed by the Equator (land or waters)
  132: [
    [
      "brazil"
    ],
    [
    ],
    [
      "colombia", "indonesia"
    ],
    [
      "democraticrepublicofthecongo", "ecuador", "kenya", "maldives", "somalia", "uganda"
    ]
  ],
  // Name a country smaller than Ireland (by area)
  133: [
    [
    ],
    [
      "liechtenstein", "vaticancity"
    ],
    [
      "belgium", "denmark", "israel", "netherlands", "switzerland"
    ],
    [
      "albania", "armenia", "bahamas", "bhutan", "bosniaandherzegovina", "costarica", "croatia", "dominicanrepublic", "elsalvador", "estonia",
      "fiji", "georgia", "haiti", "jamaica", "kuwait", "latvia", "lebanon", "lithuania", "maldives", "monaco",
      "qatar", "samoa", "singapore", "slovakia", "slovenia", "srilanka"
    ]
  ],
  // Name a country with an animal on its flag (including arms)
  134: [
    [
      "mexico", "spain"
    ],
    [
    ],
    [
      "austria", "egypt", "peru"
    ],
    [
      "albania", "bhutan", "bolivia", "croatia", "ecuador", "fiji", "guatemala", "kazakhstan", "paraguay", "serbia",
      "srilanka", "uganda", "zimbabwe"
    ]
  ],
  // Name an element named after a place on Earth
  135: [
    [
    ],
    [
    ],
    [
      "copper", "magnesium"
    ],
    [
      "gallium", "manganese", "strontium"
    ]
  ],
  // Name an animal beginning with S
  136: [
    [
      "shark", "sheep", "snake", "spider", "squirrel"
    ],
    [
      "scorpion", "sloth", "starfish"
    ],
    [
      "seal", "shrimp", "skunk"
    ],
    [
      "salamander", "sawshark", "scottishterrier", "seabass", "seahorse", "shetlandpony", "siamesecat", "siberianhusky", "smelt", "stickinsect",
      "stingray", "stork", "swordfish"
    ]
  ],
  // Name a language that uses a right-to-left script
  137: [
    [
      "arabic", "hebrew"
    ],
    [
      "persian", "urdu"
    ],
    [
    ],
    [
      "balochi", "malay", "punjabi", "yiddish"
    ]
  ],
  // Name a country in South America
  138: [
    [
      "brazil"
    ],
    [
      "argentina", "chile", "colombia", "peru"
    ],
    [
      "ecuador", "uruguay", "venezuela"
    ],
    [
      "bolivia", "guyana", "paraguay", "suriname"
    ]
  ],
  // Name a country in North America (including Central America and the Caribbean)
  139: [
    [
      "canada", "mexico", "unitedstates"
    ],
    [
      "cuba", "jamaica"
    ],
    [
    ],
    [
      "bahamas", "costarica", "dominicanrepublic", "elsalvador", "guatemala", "haiti", "honduras", "nicaragua", "panama"
    ]
  ],
  // Name a country in Oceania
  140: [
    [
      "australia"
    ],
    [
      "newzealand"
    ],
    [
    ],
    [
      "fiji", "papuanewguinea"
    ]
  ],
  // Name a country starting with B
  141: [
    [
      "brazil"
    ],
    [
      "belgium"
    ],
    [
      "bangladesh", "belarus", "bulgaria"
    ],
    [
      "bahamas", "bahrain", "belize", "bhutan", "bolivia", "bosniaandherzegovina", "botswana", "burundi"
    ]
  ],
  // Name a country starting with M
  142: [
    [
      "mexico"
    ],
    [
      "madagascar"
    ],
    [
    ],
    [
      "malaysia", "maldives", "monaco", "mongolia", "morocco", "myanmar"
    ]
  ],
  // Name a country starting with S
  143: [
    [
      "southkorea", "spain", "sweden"
    ],
    [
      "southafrica", "switzerland"
    ],
    [
      "saudiarabia"
    ],
    [
      "samoa", "serbia", "singapore", "slovakia", "slovenia", "somalia", "srilanka", "sudan", "syria"
    ]
  ],
  // Name a Canadian province or territory
  144: [
    [
      "britishcolumbia", "ontario", "quebec"
    ],
    [
      "alberta", "manitoba", "novascotia"
    ],
    [
      "newbrunswick", "newfoundlandandlabrador", "saskatchewan"
    ],
    [
      "princeedwardisland", "yukon"
    ]
  ],
  // Name a traditional county on the island of Ireland
  145: [
    [
      "cork", "dublin", "galway", "kerry"
    ],
    [
      "antrim", "donegal", "down", "limerick", "mayo", "waterford"
    ],
    [
      "clare", "derry", "kildare", "kilkenny", "louth", "meath", "sligo", "tipperary", "wexford", "wicklow"
    ],
    [
      "armagh", "carlow", "cavan", "fermanagh", "laois", "monaghan", "offaly", "roscommon", "tyrone", "westmeath"
    ]
  ],
  // Name a Korean dish
  146: [
    [
      "bibimbap", "bulgogi", "gimbap", "kimchi", "koreanfriedchicken", "tteokbokki"
    ],
    [
      "bingsu", "galbi", "hotteok", "japchae", "jjajangmyeon", "kimchijjigae", "koreanramyeon", "mandu", "samgyeopsal"
    ],
    [
      "bossam", "budaejjigae", "dakgalbi", "doenjangjjigae", "eomuk", "gamjatang", "gyeranjjim", "jjambbong", "jokbal", "kalguksu",
      "naengmyeon", "patbingsu", "samgyetang", "seolleongtang", "sundubujjigae", "tteokguk"
    ],
    [
      "dakgangjeong", "dotorimuk", "dubujorim", "gopchang", "gyeranmari", "haemulpajeon", "juk", "kimchijeon", "kongnamulguk", "makguksu",
      "miyeokguk", "songpyeon", "sujebi", "sundae", "yakgwa", "yukgaejang", "yukhoe"
    ]
  ],
  // Name a letter of the Greek alphabet
  147: [
    [
      "alpha", "beta", "delta", "gamma", "omega"
    ],
    [
      "lambda", "mu", "phi", "pi", "sigma", "theta"
    ],
    [
      "chi", "epsilon", "eta", "kappa", "psi", "rho", "tau", "zeta"
    ],
    [
      "iota", "nu", "omicron", "upsilon", "xi"
    ]
  ],
  // Name a chemical element with atomic number 1 to 30
  148: [
    [
      "carbon", "helium", "hydrogen", "iron", "nitrogen", "oxygen"
    ],
    [
      "neon"
    ],
    [
      "aluminium", "argon", "calcium", "chlorine", "copper", "fluorine", "lithium", "magnesium", "nickel", "phosphorus",
      "potassium", "silicon", "sodium", "sulfur", "zinc"
    ],
    [
      "beryllium", "boron", "chromium", "cobalt", "manganese", "titanium"
    ]
  ],
  // Name a chemical element with a one-letter symbol
  149: [
    [
      "carbon", "hydrogen", "nitrogen", "oxygen"
    ],
    [
      "uranium"
    ],
    [
      "fluorine", "iodine", "phosphorus", "potassium", "sulfur"
    ],
    [
      "boron", "tungsten"
    ]
  ],
  // Name a US state starting with M or N
  150: [
    [
      "nevada", "newyork"
    ],
    [
      "massachusetts", "michigan", "newjersey", "northcarolina"
    ],
    [
      "maine", "maryland", "minnesota", "mississippi", "missouri", "montana", "nebraska", "newmexico"
    ],
    [
      "newhampshire", "northdakota"
    ]
  ],
  // Name a musical instrument that has strings
  151: [
    [
      "guitar", "piano", "violin"
    ],
    [
    ],
    [
      "banjo", "cello", "harp", "ukulele", "viola"
    ],
    [
      "erhu", "lute", "mandolin", "oud", "sitar", "zither"
    ]
  ],
  // Name a marsupial
  152: [
    [
      "kangaroo", "koala", "opossum"
    ],
    [
      "quokka", "wombat"
    ],
    [
      "bandicoot", "sugarglider", "tasmaniandevil", "wallaby"
    ],
    [
      "bilby", "commonbrushtailpossum", "commonringtailpossum", "numbat", "pademelon", "quoll"
    ]
  ],
  // Name a five-letter English word starting with S and ending in E
  153: [
    [
      "scale", "scare", "scene", "score", "shake", "shame", "shape", "share", "shine", "slice",
      "slide", "smile", "snake", "space", "stage", "state", "stone", "store", "style"
    ],
    [
      "slime", "spice"
    ],
    [
      "sauce", "scope", "seize", "sense", "serve", "shade", "shave", "shone", "shore", "shove",
      "since", "skate", "slate", "slave", "slope", "smoke", "snipe", "snore", "solve", "spade",
      "spare", "spike", "spine", "spite", "spoke", "stake", "stale", "stare", "stove", "suede",
      "suite", "swipe", "swore"
    ],
    [
      "sable", "sabre", "salve", "saute", "scone", "shale", "shire", "sidle", "siege", "sieve",
      "snare", "snide", "souse", "spate", "spire", "spore", "spree", "stoke", "surge", "swale",
      "swine"
    ]
  ],
  // Name a six-letter English word starting and ending with the same letter
  154: [
    [
      "agenda", "anemia", "asthma", "azalea", "clinic", "cosmic", "critic", "danced", "dashed", "decked",
      "demand", "denied", "depend", "dipped", "dodged", "doomed", "dumped", "edible", "emerge", "empire",
      "enable", "encore", "engage", "engine", "ensure", "entice", "entire", "enzyme", "equine", "escape",
      "estate", "evolve", "excite", "excuse", "expose", "giving", "health", "lawful", "lethal", "medium",
      "museum", "napkin", "nation", "notion", "ranger", "rather", "reader", "repair", "richer", "robber",
      "roller", "rubber", "runner", "series", "shapes", "shares", "sharks", "sheets", "shells", "shirts",
      "shocks", "shoots", "shorts", "skills", "smells", "smiles", "snacks", "snakes", "sounds", "speeds",
      "spells", "sports", "stairs", "starts", "states", "status", "sticks", "stocks", "stones", "stores",
      "storms", "stress", "swears", "sweets", "swells", "swings", "swords", "tablet", "talent", "target",
      "taught", "teapot", "thirst", "threat", "throat", "ticket", "tidbit", "toilet", "truant", "turret",
      "typist", "tyrant", "willow", "window", "yearly"
    ],
    [
      "cystic", "gazing", "hurrah", "shouts", "slaves", "spaces", "stages", "thrust"
    ],
    [
      "darted", "deemed", "defend", "devoid", "dotted", "endure", "excise", "render", "sabers", "saints",
      "scenes", "scouts", "senses", "sepsis", "serves", "shafts", "shores", "skirts", "sparks", "spasms",
      "speaks", "spoils", "spores", "stains", "stalls", "stands", "strips"
    ],
    [
      "angina", "armada", "ataxia", "damned", "dawned", "defied", "dimmed", "donned", "draped", "dubbed",
      "ducked", "dulled", "dusted", "elapse", "emigre", "evince", "gaping", "laurel", "magnum", "neuron",
      "ranker", "rapier", "reaper", "redder", "rumour", "salons", "scalds", "scales", "scores", "scraps",
      "seizes", "shades", "shawls", "shreds", "sights", "sleeps", "slopes", "smiths", "smokes", "spines",
      "sprees", "stacks", "staffs", "stakes", "stamps", "stiles", "stools", "straps", "stumps", "suites",
      "swamps", "tenant", "tumult"
    ]
  ],
  // Name a five-letter English word containing a double letter
  155: [
    [
      "added", "agree", "alley", "allow", "annoy", "apple", "array", "arrow", "asset", "attic",
      "belly", "berry", "bleed", "bliss", "blood", "bloom", "bluff", "books", "boost", "boots",
      "booty", "breed", "brook", "broom", "buddy", "buggy", "bully", "bunny", "carry", "cells",
      "cheek", "cheer", "chess", "chill", "class", "cliff", "comma", "cross", "curry", "daddy",
      "dizzy", "dress", "drill", "dummy", "error", "essay", "ferry", "filly", "fleet", "flood",
      "floor", "fluff", "foggy", "folly", "fully", "funny", "fuzzy", "glass", "gloom", "gloss",
      "goofy", "goose", "grass", "green", "groom", "gross", "guess", "gummy", "happy", "hello",
      "hobby", "hurry", "igloo", "inner", "issue", "jelly", "jolly", "kazoo", "kitty", "kneel",
      "knees", "leech", "lobby", "loose", "mamma", "marry", "merry", "messy", "muddy", "mummy",
      "nanny", "needy", "occur", "offer", "otter", "penny", "petty", "pizza", "puffy", "puppy",
      "queen", "rally", "reefs", "rooms", "roomy", "ruddy", "runny", "sassy", "savvy", "seems",
      "shall", "sheep", "sheer", "sheet", "shell", "shook", "shoot", "silly", "skill", "skull",
      "sleek", "sleep", "sleet", "small", "smell", "sniff", "snoop", "snuff", "soggy", "sorry",
      "speed", "spell", "spill", "spoof", "spook", "spoon", "staff", "stall", "steel", "steep",
      "steer", "stiff", "still", "stood", "stool", "stoop", "stuff", "sunny", "sweep", "sweet",
      "swell", "swoon", "taboo", "tally", "teddy", "teeth", "three", "tools", "tooth", "trees",
      "troop", "tummy", "tweed", "tweet", "upper", "utter", "villa", "walls", "weeks", "wheel",
      "whiff", "witty", "woods", "worry", "yummy"
    ],
    [
      "apply", "balls", "bells", "bills", "doors", "feels", "goods", "hills", "knoll", "looks",
      "mills", "needs", "press", "proof"
    ],
    [
      "bless", "brass", "calls", "deeds", "dwell", "falls", "fatty", "fills", "fools", "freed",
      "geese", "greet", "gully", "heels", "hoofs", "keeps", "loops", "polls", "queer", "roofs",
      "roots", "tells", "wills"
    ],
    [
      "abbey", "abyss", "adder", "allay", "aloof", "amiss", "baggy", "barre", "brood", "cooks",
      "crass", "creed", "creek", "creep", "cuffs", "droop", "ennui", "erred", "femme", "foods",
      "frill", "giddy", "gruff", "halls", "harry", "kills", "levee", "masse", "meets", "moods",
      "motto", "peers", "pills", "pools", "puffs", "putty", "quell", "quill", "reeds", "salle",
      "sally", "scoop", "seeds", "seedy", "seeks", "seers", "sloop", "sneer", "spree", "wells",
      "yells"
    ]
  ],
  // Name a five-letter English word containing exactly three vowels (A E I O U)
  156: [
    [
      "about", "above", "acute", "again", "agree", "aisle", "alien", "alive", "alone", "anime",
      "arise", "aside", "canoe", "cause", "eagle", "email", "equal", "gauge", "goose", "house",
      "ideal", "igloo", "issue", "juice", "kazoo", "leave", "loose", "media", "mouse", "movie",
      "ocean", "olive", "onion", "pause", "peace", "piano", "piece", "queen", "quiet", "quite",
      "quote", "radio", "route", "sauce", "suede", "suite", "taboo", "union", "usual", "vague",
      "value", "video", "voice", "waive"
    ],
    [
      "ahead", "alike", "areas", "arose", "avoid", "aware", "cease", "eager", "gauze", "ideas",
      "noise", "raise", "seize", "tibia", "unite", "urine"
    ],
    [
      "abuse", "aided", "aides", "aimed", "aloud", "amuse", "angio", "aorta", "argue", "avail",
      "await", "awake", "awoke", "eaten", "ensue", "exile", "faire", "geese", "guide", "guise",
      "idiot", "naive", "neuro", "niece", "odour", "opera", "opium", "ounce", "outer", "queer",
      "ratio", "rouse", "siege", "undue", "usage"
    ],
    [
      "abate", "abide", "abode", "adore", "agate", "agile", "aloof", "amour", "apace", "arena",
      "atone", "axiom", "azure", "baize", "cameo", "deuce", "elite", "elope", "ennui", "equip",
      "evade", "evoke", "exude", "fugue", "gouge", "heave", "image", "lease", "levee", "mania",
      "ovoid", "oxide", "quasi", "quota", "rogue", "saute", "tease", "ukase", "venue", "vogue",
      "voila", "weave"
    ]
  ],
  // Name a four-letter English word with A as the second letter and E as the last
  157: [
    [
      "bake", "bare", "base", "cage", "cake", "came", "care", "case", "cave", "dare",
      "date", "face", "fake", "fate", "game", "gate", "gave", "hate", "have", "lake",
      "late", "made", "make", "mate", "maze", "name", "page", "pale", "race", "rare",
      "rate", "safe", "same", "save", "take", "tape", "vase", "wage", "wake", "wave"
    ],
    [
      "ease", "hare", "male", "pace", "sake"
    ],
    [
      "fame", "gaze", "lace", "lane", "mane", "rage", "sale", "tale"
    ],
    [
      "babe", "bade", "cane", "cape", "dale", "dame", "fade", "fare", "gage", "gale",
      "gape", "haze", "lame", "mare", "pane", "rake", "rape", "sage", "ware"
    ]
  ],
  // Name an English word ending in LESS (6 to 9 letters)
  158: [
    [
      "careless", "clueless", "endless", "fearless", "harmless", "homeless", "hopeless", "useless"
    ],
    [
      "flawless", "priceless"
    ],
    [
      "ageless", "aimless", "childless", "cloudless", "colorless", "cordless", "countless", "faceless", "guiltless", "hairless",
      "headless", "heartless", "helpless", "jobless", "lawless", "lifeless", "limitless", "loveless", "luckless", "mindless",
      "nameless", "needless", "painless", "pointless", "powerless", "reckless", "restless", "ruthless", "seamless", "selfless",
      "senseless", "shameless", "sleepless", "timeless", "unless", "wireless", "worthless"
    ],
    [
      "airless", "baseless", "bloodless", "boundless", "cashless", "ceaseless", "classless", "doubtless", "fruitless", "godless",
      "guileless", "hapless", "humorless", "keyless", "landless", "legless", "listless", "meatless", "merciless", "meritless",
      "odorless", "paperless", "peerless", "penniless", "pitiless", "rootless", "scoreless", "shapeless", "tailless", "tasteless",
      "tearless", "voiceless", "wordless"
    ]
  ],
  // Name an English word ending in TION (6 to 8 letters)
  159: [
    [
      "action", "fiction", "nation", "option", "question", "solution", "station", "vacation"
    ],
    [
      "potion", "tuition"
    ],
    [
      "addition", "adoption", "ambition", "auction", "aviation", "caption", "caution", "citation", "creation", "deletion",
      "devotion", "donation", "duration", "edition", "election", "emotion", "eruption", "faction", "fraction", "friction",
      "function", "ignition", "junction", "location", "lotion", "mention", "motion", "mutation", "notation", "notion",
      "petition", "portion", "position", "reaction", "relation", "rotation", "section", "taxation"
    ],
    [
      "ablation", "audition", "bastion", "demotion", "diction", "dilation", "dilution", "ejection", "elation", "equation",
      "exertion", "fixation", "fruition", "gumption", "inaction", "ligation", "munition", "negation", "oration", "ovation",
      "ration", "sanction", "sedation", "sedition", "suction", "traction", "vocation"
    ]
  ],
  // Name an English word that rhymes with LIGHT (not light itself)
  160: [
    [
      "appetite", "bite", "bright", "copyright", "daylight", "delight", "dynamite", "excite", "fight", "flashlight",
      "flight", "height", "highlight", "insight", "invite", "kite", "knight", "midnight", "might", "moonlight",
      "night", "parasite", "polite", "quite", "right", "satellite", "sight", "site", "slight", "spite",
      "sunlight", "tight", "tonight", "twilight", "website", "white", "write"
    ],
    [
      "despite", "unite"
    ],
    [
      "foresight", "fortnight", "fright", "outright", "plight", "upright"
    ],
    [
      "alight", "alright", "birthright", "overnight", "recite", "rite", "skylight", "tripartite", "wight", "wright"
    ]
  ],
  // Name a breed of cat
  161: [
    [
      "mainecoon", "persian", "siamese"
    ],
    [
      "bengal", "sphynx"
    ],
    [
      "americanshorthair", "britishshorthair", "munchkin", "ragdoll", "russianblue", "savannah", "scottishfold", "siberian"
    ],
    [
      "abyssinian", "americanbobtail", "americanwirehair", "balinese", "bombay", "burmese", "exoticshorthair", "himalayan", "lykoi", "norwegianforestcat",
      "peterbald", "ragamuffin", "snowshoe", "toyger"
    ]
  ],
  // Name a type of freshwater fish
  162: [
    [
      "bass", "carp", "catfish", "goldfish", "trout"
    ],
    [
      "betta", "piranha"
    ],
    [
      "bluegill", "crappie", "guppy", "koi", "perch", "pike", "salmon", "sturgeon", "tilapia", "walleye"
    ],
    [
      "angelfish", "arowana", "burbot", "discus", "gar", "loach", "molly", "muskellunge", "neontetra", "oscar",
      "plecostomus"
    ]
  ],
  // Name a type of mushroom (edible or poisonous)
  163: [
    [
      "buttonmushroom", "portobello", "shiitake"
    ],
    [
      "lionsmane", "morel"
    ],
    [
      "chanterelle", "cremini", "deathcap", "enoki", "flyagaric", "oystermushroom", "porcini"
    ],
    [
      "chickenofthewoods", "hedgehogmushroom", "kingoystermushroom", "maitake", "puffball", "shaggymane", "woodear"
    ]
  ],
  // Name a type of cake
  164: [
    [
      "birthdaycake", "carrotcake", "cheesecake", "chocolatecake", "vanillacake"
    ],
    [
      "icecreamcake", "redvelvetcake"
    ],
    [
      "angelfoodcake", "blackforestcake", "coffeecake", "germanchocolatecake", "lemoncake", "marblecake", "poundcake", "spongecake", "treslechescake"
    ],
    [
      "battenbergcake", "bundtcake", "chiffoncake", "fruitcake", "genoise", "operacake", "victoriasponge"
    ]
  ],
  // Name a type of pie
  165: [
    [
      "applepie", "blueberrypie", "cherrypie", "chickenpotpie", "keylimepie", "lemonmeringuepie", "peachpie", "pecanpie", "pumpkinpie"
    ],
    [
      "mississippimudpie", "shepherdspie"
    ],
    [
      "bananacreampie", "banoffeepie", "blackberrypie", "chocolatepie", "coconutcreampie", "cottagepie", "custardpie", "fishpie", "friedpie", "huckleberrypie",
      "meatpie", "mincepie", "porkpie", "rhubarbpie", "strawberryrhubarbpie", "sweetpotatopie"
    ],
    [
      "buttermilkpie", "chesspie", "fidgetpie", "flipperpie", "grapehullpie", "greengrapepie", "guapplepie", "homitypie", "hornazo", "indianpotatopie",
      "shooflypie", "steakandkidneypie", "tourtiere"
    ]
  ],
  // Name a dish made with rice
  166: [
    [
      "friedrice", "ricepudding", "risotto", "sushi"
    ],
    [
      "biryani", "paella"
    ],
    [
      "arrozconpollo", "bibimbap", "congee", "jambalaya", "kimbap", "mangostickyrice", "omurice", "onigiri", "stuffedpeppers"
    ],
    [
      "arancini", "dolma", "gyudon", "jollofrice", "katsudon", "kedgeree", "khaopad", "khichdi", "nasigoreng", "ochazuke",
      "oyakodon", "takikomigohan", "thieboudienne"
    ]
  ],
  // Name a type of salad
  167: [
    [
      "caesarsalad", "chickensalad", "coleslaw", "eggsalad", "fruitsalad", "gardensalad", "greeksalad", "pastasalad", "potatosalad", "tunasalad"
    ],
    [
      "capresesalad", "waldorfsalad"
    ],
    [
      "ambrosiasalad", "avocadosalad", "beansalad", "chefsalad", "cobbsalad", "crablouie", "cucumbersalad", "macaronisalad", "quinoasalad", "ramensalad",
      "rojak", "seaweedsalad", "sevenlayersalad", "shirazisalad", "spinachsalad", "tabbouleh", "tacosalad"
    ],
    [
      "cookiesalad", "dressedherring", "fattoush", "fiambre", "glorifiedrice", "larb", "nicoisesalad", "oliviersalad", "panzanella", "pasembur",
      "pecel", "pittsburghsalad", "piyaz", "raheb", "rosolli", "sabichsalad", "serbiansalad", "shopskasalad", "snowwhitesalad", "somtam",
      "sunomono"
    ]
  ],
  // Name a type of bean or lentil
  168: [
    [
      "blackbean", "chickpea", "greenbean", "greenpea", "kidneybean", "pintobean", "soybean"
    ],
    [
      "blackeyedpea", "mungbean"
    ],
    [
      "brownlentil", "cannellinibean", "favabean", "greatnorthernbean", "greenlentil", "limabean", "navybean", "pigeonpea", "redlentil", "runnerbean",
      "yellowlentil"
    ],
    [
      "adzukibean", "blacklentil", "borlottibean", "hyacinthbean", "lupinbean", "teparybean", "uridbean"
    ]
  ],
  // Name a household appliance
  169: [
    [
      "airconditioner", "airfryer", "blender", "clothesdryer", "coffeemaker", "dishwasher", "electricfan", "freezer", "hairdryer", "iron",
      "microwave", "oven", "refrigerator", "toaster", "vacuumcleaner", "washingmachine"
    ],
    [
      "ricecooker", "robotvacuum", "wafflemaker"
    ],
    [
      "breadmaker", "dehumidifier", "electriccanopener", "electrickettle", "foodprocessor", "garbagedisposal", "humidifier", "inductioncooktop", "juicer", "pressurecooker",
      "slowcooker", "spaceheater", "standmixer", "waterheater"
    ],
    [
      "electricgriddle", "fooddehydrator", "garmentsteamer", "icecreammaker", "steamcleaner", "vacuumsealer", "yogurtmaker"
    ]
  ],
  // Name an office or school supply
  170: [
    [
      "binder", "calculator", "eraser", "folder", "gluestick", "highlighter", "marker", "mechanicalpencil", "notebook", "paper",
      "paperclip", "pen", "pencil", "pencilsharpener", "rubberband", "ruler", "scissors", "stapler", "stickynote", "tape",
      "whiteboard"
    ],
    [
      "correctionfluid", "protractor", "stapleremover"
    ],
    [
      "bookend", "clipboard", "compass", "envelope", "filedivider", "graphpaper", "holepunch", "indexcard", "labelmaker", "letteropener",
      "pushpin", "sheetprotector", "tracingpaper"
    ],
    [
      "carbonpaper", "draftingtriangle", "selfhealingcuttingmat", "tsquare"
    ]
  ],
  // Name a type of bag
  171: [
    [
      "backpack", "handbag", "lunchbag", "paperbag", "plasticbag", "shoppingbag", "suitcase", "teabag", "totebag", "trashbag"
    ],
    [
      "doctorsbag", "fannypack", "saddlebag"
    ],
    [
      "beachbag", "briefcase", "camerabag", "clutch", "coolerbag", "crossbodybag", "diaperbag", "drawstringbag", "duffelbag", "garmentbag",
      "gymbag", "makeupbag", "messengerbag", "satchel", "shoulderbag", "toolbag"
    ],
    [
      "bindle", "carpetbag", "drybag", "weekender"
    ]
  ],
  // Name a piece of jewelry
  172: [
    [
      "bracelet", "chain", "earring", "engagementring", "necklace", "pendant", "ring", "watch", "weddingband"
    ],
    [
      "anklet", "choker", "tiara"
    ],
    [
      "bangle", "brooch", "charmbracelet", "cufflink", "earcuff", "hairpin", "handchain", "hoopearring", "lapelpin", "locket",
      "navelring", "nosering", "septumring", "studearring", "tieclip", "toering", "tonguepiercing"
    ],
    [
      "armlet", "bodychain", "circlet", "fobchain", "signetring"
    ]
  ],
  // Name a piece of exercise equipment
  173: [
    [
      "barbell", "dumbbell", "exercisebike", "jumprope", "pullupbar", "resistanceband", "treadmill", "yogamat"
    ],
    [
      "abwheel", "kettlebell", "medicineball"
    ],
    [
      "ankleweight", "battlerope", "boxingbag", "cablemachine", "dipbars", "ellipticaltrainer", "exercisebench", "foamroller", "legpressmachine", "powerrack",
      "rowingmachine", "stabilityball", "stepplatform", "weightplate", "wristweight"
    ],
    [
      "balanceboard", "bosuball", "latpulldownmachine", "plyobox", "preachercurlbench", "suspensiontrainer", "trapbar", "weightedsled"
    ]
  ],
  // Name a kind of rock
  174: [
    [
      "granite", "limestone", "marble", "sandstone"
    ],
    [
      "obsidian", "pumice"
    ],
    [
      "basalt", "chalk", "coal", "conglomerate", "flint", "gneiss", "quartzite", "schist", "shale", "slate"
    ],
    [
      "andesite", "breccia", "chert", "diorite", "gabbro", "pegmatite", "peridotite", "rhyolite", "scoria", "serpentinite",
      "tuff"
    ]
  ],
  // Name a percussion instrument
  175: [
    [
      "drum"
    ],
    [
      "triangle"
    ],
    [
      "xylophone"
    ],
    [
      "bongo", "celesta", "conga", "marimba", "tambourine", "timpani"
    ]
  ],
  // Name a video game console or handheld
  176: [
    [
      "nintendods", "nintendoswitch", "nintendowii", "playstation2", "playstation3", "playstation4", "playstation5", "xbox360", "xboxone", "xboxseriesx"
    ],
    [
      "nintendoswitchlite", "virtualboy", "wiiu"
    ],
    [
      "atari2600", "atari7800", "gameboy", "gameboyadvance", "gameboycolor", "gamecube", "gamegear", "magnavoxodyssey", "nintendo3ds", "nintendo64",
      "nintendoentertainmentsystem", "originalxbox", "playstation", "playstationportable", "playstationvita", "segadreamcast", "segagenesis", "segamastersystem", "segasaturn", "steamdeck",
      "supernintendo", "xboxseriess"
    ],
    [
      "atarihomepong", "atarijaguar", "atarilynx", "colecotelstar", "colecovision", "fairchildchannelf", "intellivision", "magnavoxodyssey2", "neogeo", "ngage",
      "nintendocolortvgame", "playdate", "turbografx16"
    ]
  ],
  // Name a sport played with a ball
  177: [
    [
      "baseball", "basketball", "golf", "soccer", "tennis", "volleyball"
    ],
    [
      "cricket", "pickleball"
    ],
    [
      "bowling", "lacrosse", "rugby", "softball", "tabletennis"
    ],
    [
      "fieldhockey", "handball", "netball", "polo", "racquetball", "squash", "waterpolo"
    ]
  ],
  // Name an MLB team (2025 season)
  178: [
    [
      "atlantabraves", "bostonredsox", "chicagocubs", "losangelesdodgers", "newyorkmets", "newyorkyankees", "sanfranciscogiants"
    ],
    [
      "arizonadiamondbacks", "coloradorockies"
    ],
    [
      "athletics", "baltimoreorioles", "chicagowhitesox", "cincinnatireds", "clevelandguardians", "detroittigers", "houstonastros", "kansascityroyals", "losangelesangels", "miamimarlins",
      "milwaukeebrewers", "minnesotatwins", "philadelphiaphillies", "pittsburghpirates", "sandiegopadres", "seattlemariners", "stlouiscardinals", "texasrangers", "torontobluejays"
    ],
    [
    ]
  ],
  // Name an NHL team (2025–26 season)
  179: [
    [
      "bostonbruins", "chicagoblackhawks", "detroitredwings", "edmontonoilers", "montrealcanadiens", "newyorkrangers", "pittsburghpenguins", "torontomapleleafs"
    ],
    [
      "seattlekraken", "vegasgoldenknights"
    ],
    [
      "anaheimducks", "calgaryflames", "carolinahurricanes", "coloradoavalanche", "dallasstars", "floridapanthers", "losangeleskings", "minnesotawild", "newjerseydevils", "newyorkislanders",
      "philadelphiaflyers", "sanjosesharks", "stlouisblues", "tampabaylightning", "utahmammoth", "vancouvercanucks", "washingtoncapitals"
    ],
    [
      "buffalosabres", "nashvillepredators", "ottawasenators", "winnipegjets"
    ]
  ],
  // Name a soccer club
  180: [
    [
      "arsenal", "barcelona", "chelsea", "liverpool", "manchestercity", "manchesterunited", "realmadrid"
    ],
    [
      "intermiami", "parissaintgermain"
    ],
    [
      "acmilan", "ajax", "alnassr", "astonvilla", "atleticomadrid", "bayernmunich", "benfica", "borussiadortmund", "celtic", "everton",
      "intermilan", "juventus", "lagalaxy", "napoli", "newcastleunited", "porto", "rangers", "roma", "sevilla", "tottenhamhotspur"
    ],
    [
      "alhilal", "atlantaunited", "austinfc", "bocajuniors", "clubamerica", "coloradorapids", "crystalpalace", "fenerbahce", "flamengo", "fulham",
      "galatasaray", "leicestercity", "lyon", "marseille", "monaco", "newyorkcityfc", "newyorkredbulls", "nottinghamforest", "portlandtimbers", "riverplate",
      "santos", "seattlesounders", "sportingcp", "valencia", "westhamunited"
    ]
  ],
  // Name a type of boat or ship
  181: [
    [
      "canoe", "cruiseship", "ferry", "kayak", "sailboat", "speedboat", "submarine", "yacht"
    ],
    [
      "aircraftcarrier", "hovercraft"
    ],
    [
      "barge", "battleship", "cargoship", "catamaran", "containership", "destroyer", "dinghy", "fishingboat", "gondola", "houseboat",
      "icebreaker", "jetski", "longship", "oiltanker", "pontoonboat", "raft", "rowboat", "tugboat"
    ],
    [
      "airboat", "brig", "cabincruiser", "corvette", "dragonboat", "fireboat", "frigate", "galleon", "galley", "inflatableboat",
      "jetboat", "landingcraft", "lifeboat", "paddlesteamer", "patrolboat", "riverboat", "schooner", "trimaran"
    ]
  ],
  // Name a type of craft or art technique
  182: [
    [
      "crochet", "drawing", "knitting", "painting", "photography", "pottery", "sculpting", "sewing", "watercolor"
    ],
    [
      "glassblowing", "origami", "papermache"
    ],
    [
      "bookbinding", "calligraphy", "charcoaldrawing", "collage", "crossstitch", "embroidery", "jewelrymaking", "leatherworking", "mosaic", "quilting",
      "screenprinting", "stainedglass", "weaving", "woodburning", "woodcarving"
    ],
    [
      "decoupage", "etching", "felting", "linocut", "macrame", "marquetry", "printmaking", "quilling"
    ]
  ],
  // Name a type of building
  183: [
    [
      "apartmentbuilding", "bank", "castle", "church", "factory", "garage", "hospital", "hotel", "house", "library",
      "movietheater", "museum", "officebuilding", "postoffice", "restaurant", "school", "shoppingmall", "stadium", "store"
    ],
    [
      "lighthouse", "observatory", "skyscraper"
    ],
    [
      "airportterminal", "barn", "cathedral", "courthouse", "firestation", "greenhouse", "hangar", "mosque", "palace", "planetarium",
      "policestation", "powerstation", "prison", "synagogue", "temple", "trainstation", "warehouse"
    ],
    [
      "abbey", "boathouse", "conservatory", "depot", "foundry", "granary", "mausoleum", "monastery"
    ]
  ],
  // Name a type of puzzle
  184: [
    [
      "crossword", "jigsawpuzzle", "maze", "riddle", "sudoku", "wordsearch"
    ],
    [
      "crypticcrossword", "rubikscube"
    ],
    [
      "anagram", "brainteaser", "chesspuzzle", "cryptogram", "kenken", "logicpuzzle", "magicsquare", "mahjongsolitaire", "matchstickpuzzle", "mechanicalpuzzle",
      "nonogram", "pegsolitaire", "rebus", "rushhour", "slidingpuzzle", "spotthedifference", "tangram", "towerofhanoi", "wordladder", "wordle"
    ],
    [
      "acrostic", "akari", "fillomino", "hashiwokakero", "hitori", "kakuro", "nurikabe", "shikaku", "skyscrapers", "slitherlink",
      "sokoban"
    ]
  ],
  // Name a kind of shark
  185: [
    [
      "bullshark", "greatwhiteshark", "hammerheadshark", "tigershark"
    ],
    [
      "goblinshark", "whaleshark"
    ],
    [
      "baskingshark", "blacktipshark", "blueshark", "greenlandshark", "lemonshark", "makoshark", "nurseshark", "threshershark"
    ],
    [
      "crocodileshark", "frilledshark", "leopardshark", "megamouthshark", "oceanicwhitetipshark", "porbeagleshark", "salmonshark", "sandtigershark", "whitetipreefshark"
    ]
  ],
  // Name a fruit with a fuzzy, hairy or prickly outer skin
  186: [
    [
      "peach", "pineapple"
    ],
    [
      "durian"
    ],
    [
      "apricot", "coconut", "kiwi"
    ],
    [
      "jackfruit", "lychee", "rambutan", "reddurian", "soursop", "spinygourd"
    ]
  ],
  // Name a profession where drawing is a regular part of the work
  187: [
    [
      "animator", "architect", "artist", "cartoonist", "fashiondesigner", "graphicdesigner", "illustrator", "tattooartist"
    ],
    [
      "forensicsketchartist", "storyboardartist"
    ],
    [
      "artteacher", "caricaturist", "comicbookartist", "conceptartist", "drafter", "gameartist", "industrialdesigner", "interiordesigner", "jewelrydesigner", "landscapearchitect",
      "muralist", "productdesigner", "setdesigner", "technicalillustrator", "textiledesigner"
    ],
    [
      "accessorydesigner", "advertisingdesigner", "archaeologicalillustrator", "architecturalillustrator", "automotivedesigner", "backgroundartist", "botanicalillustrator", "characterdesigner", "comicinker", "costumedesigner",
      "courtroomsketchartist", "exhibitiondesigner", "furnituredesigner", "mangaartist", "mapillustrator", "marinedesigner", "medicalillustrator", "patternmaker", "penciller", "productiondesigner",
      "scientificillustrator"
    ]
  ],
  // Name a type of political or administrative land division
  188: [
    [
      "city", "country", "county", "district", "province", "state", "territory"
    ],
    [
      "duchy", "principality"
    ],
    [
      "borough", "canton", "commune", "department", "federaldistrict", "kingdom", "municipality", "parish", "prefecture", "region",
      "republic", "town", "township", "village", "ward"
    ],
    [
      "autonomousregion", "emirate", "governorate", "metropolitandistrict", "oblast", "okrug", "protectorate", "sultanate"
    ]
  ],
  // Name something a sports scoreboard can display
  189: [
    [
      "fouls", "inning", "period", "playername", "quarter", "score", "teamname", "timeremaining"
    ],
    [
      "possessionarrow", "shotclock"
    ],
    [
      "ballposition", "balls", "conversions", "down", "errors", "extras", "gameswon", "hits", "lapnumber", "outs",
      "overs", "overtime", "penalties", "pitchclock", "pitchspeed", "playernumber", "pointswon", "raceposition", "redcards", "roundnumber",
      "runnersonbase", "runs", "setswon", "shotsongoal", "strikes", "timeofday", "timeoutsremaining", "tries", "wickets", "yardstogo",
      "yellowcards"
    ],
    [
      "aggregatescore", "averagespeed", "batsmanscore", "battingaverage", "bonusindicator", "breakpoint", "challengeremaining", "currentbatter", "currentbowler", "distancetofinish",
      "fastestlap", "fieldgoalpercentage", "gaptoleader", "goaldifference", "lapsbehind", "lastwicket", "matchpoint", "oppositiontotal", "outoftownscores", "oversremaining",
      "penaltytime", "pitchcount", "powerplaytime", "relaysplit", "requiredrunrate", "runrate", "serveindicator", "setpoint", "teamfouls"
    ]
  ],
  // Name a device that commonly contains a microphone
  190: [
    [
      "earbuds", "headset", "laptop", "smartphone", "smartspeaker", "tablet", "webcam"
    ],
    [
      "babymonitor", "walkietalkie"
    ],
    [
      "bluetoothspeaker", "conferencespeakerphone", "dashcam", "digitalcamera", "doorbellcamera", "gamecontroller", "handheldradio", "hearingaid", "intercom", "karaokemachine",
      "landlinephone", "securitycamera", "smarttv", "smartwatch", "videocamera", "voicerecorder", "vrheadset"
    ],
    [
      "actioncamera", "bodycamera", "dictationmachine", "digitalstethoscope", "electronicmegaphone", "electronictranslator", "smartglasses", "soundlevelmeter", "telephoneansweringmachine", "videoconferencingbar",
      "voiceactivatedremote"
    ]
  ],
  // Name a brand founded in Japan that sells products internationally
  191: [
    [
      "canon", "honda", "nintendo", "nissan", "panasonic", "sony", "toyota", "yamaha"
    ],
    [
      "sega", "uniqlo"
    ],
    [
      "acura", "asics", "bandai", "casio", "epson", "fujifilm", "hitachi", "infiniti", "isuzu", "kawasaki",
      "lexus", "mazda", "mitsubishi", "mizuno", "muji", "nikon", "sanrio", "seiko", "sharp", "subaru",
      "suzuki", "toshiba"
    ],
    [
      "bridgestone", "calbee", "daihatsu", "daikin", "denso", "hino", "kikkoman", "komatsu", "kubota", "nissin",
      "olympus", "pioneer", "pocky", "ricoh", "shiseido", "tamiya", "yakult", "yokohama"
    ]
  ],
  // Name a wild member of the cat or dog family (no domestic breeds)
  192: [
    [
      "cheetah", "coyote", "fox", "jaguar", "leopard", "lion", "tiger", "wolf"
    ],
    [
      "fennecfox", "snowleopard"
    ],
    [
      "africanwilddog", "arcticfox", "bobcat", "cloudedleopard", "dingo", "eurasianlynx", "grayfox", "jackal", "ocelot", "puma",
      "redfox", "serval"
    ],
    [
      "blackfootedcat", "caracal", "dhole", "jaguarundi", "manedwolf", "margay", "pallascat", "raccoondog", "sandcat"
    ]
  ],
  // Name an animal with webbed feet or webbed toes
  193: [
    [
      "duck", "frog", "goose", "penguin", "swan"
    ],
    [
      "capybara", "platypus"
    ],
    [
      "albatross", "alligator", "beaver", "cormorant", "crocodile", "flamingo", "hippopotamus", "loon", "mallard", "otter",
      "pelican", "polarbear", "puffin", "seagull"
    ],
    [
      "africanclawedfrog", "bullfrog", "canadagoose", "mink", "muskrat", "muskturtle", "muteswan", "nutria", "paintedturtle", "redearedslider",
      "riverotter", "seaotter", "snappingturtle", "snowgoose", "wateropossum"
    ]
  ],
  // Name a company or studio that develops or publishes video games
  194: [
    [
      "activision", "electronicarts", "epicgames", "nintendo", "rockstargames", "sonyinteractiveentertainment", "ubisoft", "valve", "xboxgamestudios"
    ],
    [
      "fromsoftware", "mojang"
    ],
    [
      "2kgames", "bandainamco", "bethesdagamestudios", "blizzardentertainment", "capcom", "cdprojektred", "gamefreak", "insomniacgames", "king", "konami",
      "naughtydog", "riotgames", "robloxcorporation", "sega", "squareenix", "supercell", "taketwointeractive"
    ],
    [
      "annapurnainteractive", "atlus", "bioware", "devolverdigital", "focusentertainment", "gameloft", "hallaboratory", "idsoftware", "infinityward", "koeitecmo",
      "monolithsoft", "neteasegames", "nexon", "paradoxinteractive", "platinumgames", "respawnentertainment", "sledgehammergames", "snk", "spikechunsoft", "team17",
      "tencentgames", "treyarch", "wayforward"
    ]
  ],
  // Name a single-word food or drink containing consecutive identical letters
  195: [
    [
      "broccoli", "butter", "cheese", "coffee", "cookie", "egg", "noodles", "pizza"
    ],
    [
      "cappuccino", "spaghetti"
    ],
    [
      "batter", "beef", "beer", "beet", "blackberry", "blueberry", "burrito", "carrot", "cheddar", "cheesecake",
      "cinnamon", "curry", "espresso", "gnocchi", "hummus", "jelly", "latte", "lettuce", "lollipop", "macaroon",
      "marshmallow", "mozzarella", "muffin", "mutton", "naan", "penne", "pepper", "pepperoni", "porridge", "pudding",
      "raspberry", "scallop", "smoothie", "strawberry", "toffee", "tortilla", "vanilla", "waffle", "zucchini"
    ],
    [
      "baguette", "biscotti", "burrata", "cannelloni", "cappelletti", "ciabatta", "cioppino", "dukkah", "fettuccine", "focaccia",
      "halloumi", "kibbeh", "molasses", "orecchiette", "paella", "pappardelle", "ricotta", "saffron", "tabbouleh", "tagliatelle",
      "taleggio", "tortellini"
    ]
  ],
  // Name a sport in which intentionally kicking the ball is legal
  196: [
    [
      "soccer", "volleyball"
    ],
    [
    ],
    [
      "arenafootball", "canadianfootball", "fiveasidefootball", "indoorsoccer", "rugby", "sevenasidefootball", "streetfootball"
    ],
    [
      "amputeefootball", "blindfootball", "cerebralpalsyfootball", "foottennis", "internationalrulesfootball", "jorkyball", "rollersoccer", "sixasidefootball", "swampfootball", "threesidedfootball",
      "walkingfootball"
    ]
  ],
  // Name a country where elephants are found in the wild
  197: [
    [
      "china", "india", "kenya", "southafrica"
    ],
    [
      "srilanka", "thailand"
    ],
    [
      "indonesia", "vietnam"
    ],
    [
      "bangladesh", "bhutan", "cambodia", "democraticrepublicofthecongo", "ethiopia", "ghana", "laos", "malaysia", "myanmar", "nepal",
      "nigeria", "somalia", "tanzania", "uganda", "zimbabwe"
    ]
  ],
  // Name a form in which medicine can be administered
  198: [
    [
      "capsule", "cream", "injection", "ointment", "syrup", "tablet"
    ],
    [
      "suppository", "transdermalpatch"
    ],
    [
      "chewabletablet", "eardrops", "effervescenttablet", "emulsion", "eyedrops", "gargle", "gel", "granules", "inhaler", "liquidsolution",
      "lotion", "lozenge", "mouthwash", "nasalspray", "oralsuspension", "powder", "sachet", "spray"
    ],
    [
      "buccaltablet", "drypowderinhaler", "enema", "entericcoatedtablet", "extendedreleasetablet", "implant", "medicatedfoam", "medicatedplaster", "medicatedshampoo", "nebulizersolution",
      "oralfilm", "orallydisintegratingtablet", "rectalfoam", "softgel", "sublingualtablet", "vaginalpessary", "vaginalring"
    ]
  ],
  // Name a country whose second letter is A (English short name)
  199: [
    [
      "canada", "japan", "saudiarabia"
    ],
    [
      "madagascar", "vaticancity"
    ],
    [
      "pakistan"
    ],
    [
      "bahamas", "bangladesh", "cambodia", "haiti", "jamaica", "kazakhstan", "laos", "latvia", "malaysia", "maldives",
      "panama", "paraguay", "qatar", "samoa", "tanzania"
    ]
  ]
};
