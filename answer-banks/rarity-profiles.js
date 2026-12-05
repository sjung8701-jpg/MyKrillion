// U.S. high-school familiarity baseline, second review.
// Four familiar tiers; unlisted valid answers default to Deep Cut.
// Existing published administrator replacement rows take precedence.
// Classifications are curated estimates, not player response frequencies.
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
      "apricot", "asianpear", "avocado", "blackberry", "blueberry", "cantaloupe", "cherry", "clementine", "coconut", "cranberry",
      "dates", "donutpeach", "fuji", "gala", "goji", "gojiberry", "grannysmith", "grannysmithapple", "grapefruit", "greenapple",
      "honeycrisp", "honeydew", "kiwi", "lime", "mandarin", "melon", "nectarine", "pinklady", "plum", "plumcot",
      "pomegranate", "raspberry", "reddelicious", "tangerine", "whitepeach"
    ],
    [
      "acai", "anjou", "aprium", "bartlett", "blackcurrant", "blackraspberry", "bloodorange", "bosc", "boysenberry", "braeburn",
      "breadfruit", "crabapple", "currant", "custardapple", "date", "elderberry", "fig", "goldendelicious", "gooseberry", "guava",
      "huckleberry", "jackfruit", "keylime", "kumquat", "loganberry", "lychee", "marionberry", "mcintosh", "mulberry", "papaya",
      "pawpaw", "persimmon", "plantain", "pomelo", "pricklypear", "quince", "rambutan", "redcurrant", "redraspberry", "satsuma",
      "soursop", "tangelo", "ugli", "uglifruit", "yuzu"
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
      "greece", "indonesia", "iran", "iraq", "ireland", "israel", "korea", "koreanorth", "korearepublic", "netherlands",
      "norway", "pakistan", "palestine", "peru", "philippines", "poland", "portugal", "russiafederation", "saudiarabia", "southafrica",
      "sweden", "switzerland", "taiwan", "tanzaniaunitedrepublic", "thailand", "turkey", "ukraine", "vietnam"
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
      "bear", "beetle", "bird", "bull", "cat", "chicken", "cow", "crow", "dog", "duck",
      "elephant", "fish", "fly", "goat", "goose", "hen", "horse", "lion", "monkey", "mosquito",
      "mouse", "ox", "pig", "pigeon", "pony", "rabbit", "rooster", "shark", "sheep", "snail",
      "snake", "squirrel", "swan", "tiger", "whale", "worm"
    ],
    [
      "aardvark", "anglerfish", "axolotl", "blobfish", "capybara", "narwhal", "platypus", "quokka"
    ],
    [
      "africanwilddog", "albatross", "alligator", "alligatorgar", "ant", "antelope", "arcticfox", "baboon", "baldeagle", "ballpython",
      "bandicoot", "barnacle", "barnowl", "barracuda", "baskingshark", "bass", "bat", "beaver", "bedbug", "bee",
      "beluga", "belugawhale", "betta", "bison", "blackbear", "blackbird", "blackcrappie", "blacktipshark", "blackwidow", "bluebird",
      "bluecatfish", "bluegill", "bluejay", "blueshark", "bluewhale", "boaconstrictor", "botfly", "boxturtle", "brooktrout", "brownbear",
      "browntrout", "budgie", "buffalo", "bullshark", "bulltrout", "bumblebee", "burmesepython", "butterfly", "camel", "canadagoose",
      "canadalynx", "canary", "cardinal", "carp", "carpenterant", "carpenterbee", "carpetbeetle", "catbird", "caterpillar", "catfish",
      "channelcatfish", "cheetah", "chickadee", "chimpanzee", "chipmunk", "clam", "cloudedleopard", "cockatiel", "cockroach", "cod",
      "coral", "cornsnake", "cowbird", "crab", "crane", "crappie", "crawfish", "crayfish", "crestedgecko", "cricket",
      "crocodile", "cuckoo", "cutthroattrout", "damselfly", "deer", "dingo", "dodo", "dolphin", "donkey", "dove",
      "dragonfly", "eagle", "earthworm", "earwig", "eel", "egret", "elephantseal", "falcon", "finch", "fireant",
      "firefly", "firesalamander", "flatheadcatfish", "flea", "flounder", "fox", "freshwaterturtle", "frog", "fruitfly", "furseal",
      "gazelle", "giantotter", "gilamonster", "giraffe", "gnat", "goldeneagle", "goldentrout", "goldfinch", "goldfish", "gopher",
      "gorilla", "grackle", "grasshopper", "grayfox", "graywhale", "graywolf", "greathornedowl", "greatwhiteshark", "greenanaconda", "greenanole",
      "greeniguana", "greenlandshark", "greenseaturtle", "greentreepython", "grizzlybear", "groundhog", "guineapig", "gull", "guppy", "gypsymoth",
      "halibut", "hammerheadshark", "hamster", "harborseal", "hawk", "hedgehog", "hermitcrab", "herring", "hippo", "hippopotamus",
      "honeybee", "hornet", "horsefly", "housefly", "housegecko", "hummingbird", "humpbackwhale", "impala", "jackal", "jaguar",
      "jellyfish", "kangaroo", "kingcobra", "koala", "koi", "ladybug", "largemouthbass", "lark", "leech", "lemonshark",
      "leopard", "leopardcat", "leopardseal", "lizard", "lobster", "locust", "lovebird", "macaw", "mackerel", "magpie",
      "mahimahi", "makoshark", "mallard", "mandrill", "mantaray", "mantis", "meadowlark", "mealworm", "mole", "monarchbutterfly",
      "mongoose", "moose", "morayeel", "moth", "mountaingoat", "mourningdove", "muddauber", "mussel", "nurseshark", "nuthatch",
      "octopus", "opossum", "orangutan", "oriole", "otter", "owl", "oyster", "paintedturtle", "panda", "panther",
      "paperwasp", "parakeet", "parrot", "partridge", "peafowl", "penguin", "peregrinefalcon", "piranha", "pitviper", "polarbear",
      "prawn", "puffin", "puma", "raccoon", "rainbowtrout", "rat", "rattlesnake", "raven", "redfox", "redpanda",
      "redtailedhawk", "redwolf", "rhino", "roadrunner", "robin", "salmon", "sanddollar", "sandhillcrane", "scallop", "seaanemone",
      "seagull", "seal", "sealion", "seaotter", "seasponge", "seastar", "seaturtle", "seaurchin", "shieldbug", "shrew",
      "shrimp", "skunk", "sloth", "slug", "smallmouthbass", "snappingturtle", "snowleopard", "sole", "sparrow", "spermwhale",
      "spider", "spidermonkey", "sponge", "squid", "squirrelmonkey", "stinkbug", "sturgeon", "surgeonfish", "tadpole", "termite",
      "tern", "threshershark", "thrush", "tick", "tigershark", "tilapia", "timberrattlesnake", "toad", "tortoise", "toucan",
      "treefrog", "trout", "tuna", "turkey", "turtle", "viper", "vulture", "walkingstick", "walleye", "walrus",
      "warbler", "warthog", "wasp", "waterboatman", "waterbuffalo", "weasel", "whaleshark", "whippoorwill", "whoopingcrane", "wildcat",
      "wildebeest", "wolf", "woodduck", "woodpecker", "wren", "yellowjacket", "zebra"
    ],
    [
      "africanclawedfrog", "africangoldenwolf", "africangrey", "africanwildcat", "agama", "alpaca", "americanblackduck", "americanwigeon", "anaconda", "anchovy",
      "andeanmountaincat", "angelfish", "angelshark", "anhinga", "anole", "anteater", "antlion", "aphid", "arapaima", "archerfish",
      "arcticchar", "argentineant", "argentinetegu", "armadillo", "armyant", "arowana", "assassinbug", "atlasmoth", "avocet", "bactriancamel",
      "basilisk", "batearedfox", "beadedlizard", "beardeddragon", "beeeater", "belugasturgeon", "bengalfox", "bichir", "bigeyethreshershark", "bilby",
      "birdofparadise", "bittern", "blackbackedjackal", "blackbullhead", "blackfootedcat", "blackmamba", "blowfish", "bluecrab", "blueringedoctopus", "bluetonguedskink",
      "bluewingedteal", "bluntnosesixgillshark", "bobcat", "bonnetheadshark", "booby", "boomslang", "bottlenosedolphin", "bowerbird", "bowfin", "boxelderbug",
      "boxfish", "boxjellyfish", "broadnosesevengillshark", "brownbullhead", "brownsnake", "bufflehead", "bulletant", "bullfrog", "bullsnake", "burbot",
      "bushdog", "butterflyfish", "caddisfly", "caiman", "canvasback", "caracal", "carpetpython", "cassowary", "cecropiamoth", "centipede",
      "chameleon", "chub", "chuckwalla", "cicada", "cicadakiller", "cinnamonteal", "cisco", "civet", "clownfish", "coati",
      "cobra", "cockatoo", "coconutcrab", "coelacanth", "collaredlizard", "colossalsquid", "commonbrushtailpossum", "commoneider", "commonmerganser", "commonopossum",
      "commonringtailpossum", "conch", "condor", "conure", "cookiecuttershark", "coot", "copperhead", "coralsnake", "cormorant", "corsacfox",
      "cottonmouth", "coyote", "crabeatingfox", "crocodileshark", "crownedcrane", "cuttlefish", "dace", "danio", "daygecko", "deathadder",
      "desertiguana", "dhole", "diamondback", "discus", "dobsonfly", "dollyvarden", "draco", "dromedary", "dugong", "dungbeetle",
      "dungenesscrab", "duskyshark", "easterngreykangaroo", "echidna", "eclectus", "eider", "electriceel", "emperormoth", "emu", "epauletteshark",
      "ethiopianwolf", "europeanperch", "eyelashviper", "fencelizard", "fennecfox", "ferret", "fiddlercrab", "figwasp", "firebrat", "fishfly",
      "fishingcat", "flamingo", "floridagar", "flyingdragon", "flyingfrog", "freshwaterdrum", "frigatebird", "frilledlizard", "frilledshark", "fulmar",
      "gaboonviper", "galah", "galapagosshark", "gallwasp", "gannet", "gar", "gartersnake", "gecko", "gharial", "giantclam",
      "giantisopod", "giantpacificoctopus", "giantsquid", "giantwaterbug", "giantweta", "glasscatfish", "glasslizard", "goblinshark", "goldenjackal", "gophersnake",
      "gourami", "grayling", "greatauk", "greaterbilby", "grebe", "greenmamba", "greensunfish", "greylaggoose", "grouper", "grouse",
      "guanaco", "guillemot", "haddock", "harrier", "harvesterant", "hawkmoth", "hawksbillturtle", "heron", "hoaryfox", "hoatzin",
      "hognosesnake", "hoopoe", "hornbill", "hornedlizard", "hornedtoad", "hornshark", "horseshoecrab", "hummingbirdmoth", "hyena", "iberianlynx",
      "ibex", "ibis", "ichneumonwasp", "iguana", "indigosnake", "inlandtaipan", "islandfox", "jabiru", "jacksonschameleon", "jaguarundi",
      "jesuslizard", "jewelbeetle", "junglecat", "kaka", "kakapo", "katydid", "kea", "kestrel", "killdeer", "kingcrab",
      "kingfisher", "kingsnake", "kinkajou", "kissingbug", "kite", "kitfox", "kiwi", "komododragon", "kookaburra", "krait",
      "krill", "lacewing", "langoustine", "lanternfly", "leafcutterant", "leafhopper", "leafinsect", "leafyseadragon", "leatherbackturtle", "leglesslizard",
      "lemur", "leopardgecko", "leopardshark", "lionfish", "llama", "loach", "loggerheadturtle", "loon", "lorikeet", "lunamoth",
      "lynx", "lyrebird", "manatee", "manedwolf", "marabou", "margay", "marineiguana", "marineotter", "marlin", "mayfly",
      "mealybug", "meerkat", "megamouthshark", "merganser", "milksnake", "milkweedbug", "mink", "mockingbird", "molamola", "molly",
      "moloch", "monarch", "monitorlizard", "moonjelly", "moorhen", "morpho", "mourningcloak", "muscovyduck", "muskellunge", "muskrat",
      "muskturtle", "muteswan", "nautilus", "neontetra", "newt", "nightingale", "nightjar", "nilemonitor", "nudibranch", "numbat",
      "oarfish", "oceanicwhitetipshark", "ocelot", "okapi", "olm", "orca", "oscar", "osprey", "ostrich", "pacificnurseshark",
      "paddlefish", "pademelon", "paintedlady", "pallascat", "pangolin", "pantherchameleon", "parrotfish", "passengerpigeon", "pavementant", "peacock",
      "pelagicthreshershark", "pelican", "perch", "petrel", "pharaohant", "pheasant", "pike", "plecostomus", "plover", "poisondartfrog",
      "polyphemusmoth", "porbeagleshark", "porcupine", "porpoise", "portjacksonshark", "portuguesemanowar", "possum", "prayingmantis", "puffadder", "pufferfish",
      "pygmyshark", "python", "quail", "quetzal", "quoll", "raccoondog", "racer", "rail", "ratsnake", "razorbill",
      "redadmiral", "redearedslider", "redkangaroo", "reticulatedpython", "rhea", "rhinocerosbeetle", "rhinocerosiguana", "ribbonsnake", "riverotter", "roach",
      "rudd", "rustyspottedcat", "sable", "sailfish", "salamander", "salmonshark", "sandcat", "sandpiper", "sandtigershark", "sardine",
      "savannahmonitor", "sawfly", "scarab", "scarletibis", "scorpion", "scoter", "seaangel", "seacucumber", "seahare", "seahorse",
      "seanettle", "seapen", "seaslug", "seasnake", "secretarybird", "serval", "shearwater", "shoebill", "sidestripedjackal", "sidewinder",
      "silkyshark", "silverfish", "siphonophore", "skate", "skimmer", "skink", "skua", "skylark", "slothbear", "slowloris",
      "slowworm", "smalleyehammerhead", "snapper", "snipe", "snowgoose", "snowshoehare", "snowyowl", "spectacledbear", "spidercrab", "spinydogfish",
      "spoonbill", "springbok", "springtail", "stagbeetle", "starfish", "starling", "stickinsect", "stingray", "stoat", "stonefish",
      "stonefly", "stork", "stormpetrel", "sugarglider", "sunbear", "sundacloudedleopard", "sunfish", "swallow", "swallowtail", "swift",
      "swiftfox", "swordfish", "taipan", "tanager", "tapir", "tarantula", "tasmaniandevil", "tegu", "tench", "thornydevil",
      "tibetanfox", "tigersnake", "tokaygecko", "trapjawant", "triggerfish", "trogon", "trumpeterswan", "tuatara", "uromastyx", "veiledchameleon",
      "velvetant", "viceroy", "vicuna", "vinesnake", "wallaby", "watermonitor", "wateropossum", "watersnake", "waterstrider", "weaverant",
      "weedyseadragon", "weevil", "whipsnake", "whitefly", "whitetipreefshark", "wobbegong", "wombat", "woodcock", "yak", "zebrashark"
    ]
  ],
  // Name a color
  3: [
    [
      "black", "blue", "brown", "darkblue", "darkgray", "darkgreen", "gray", "green", "lightblue", "lightgray",
      "lightgreen", "orange", "pink", "purple", "red", "white", "yellow"
    ],
    [
      "chartreuse", "cyan", "magenta"
    ],
    [
      "amber", "aqua", "babyblue", "babypink", "beige", "bronze", "charcoal", "copper", "coral", "cream",
      "crimson", "emerald", "forestgreen", "gold", "hotpink", "indigo", "ivory", "jade", "lavender", "lilac",
      "lime", "limegreen", "maroon", "midnightblue", "mint", "mustard", "navy", "navyblue", "olive", "peach",
      "plum", "rose", "royalblue", "ruby", "rust", "sapphire", "scarlet", "seagreen", "silver", "skyblue",
      "tan", "teal", "turquoise", "violet"
    ],
    [
      "amethyst", "aquamarine", "azure", "burgundy", "cerulean", "champagne", "cobalt", "ecru", "eggshell", "fuchsia",
      "indigoblue", "khaki", "mahogany", "malachite", "mauve", "ochre", "offwhite", "onyx", "opal", "orchid",
      "periwinkle", "salmon", "sienna", "slate", "steelblue", "taupe", "terracotta", "thistle", "topaz", "umber",
      "vermilion", "wisteria"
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
      "americanfootball", "archery", "badminton", "beachvolleyball", "bmx", "bodybuilding", "bowling", "canoeing", "cheerleading", "climbing",
      "crossfit", "cycling", "discus", "dodgeball", "esports", "f1", "fencing", "figureskating", "flagfootball", "formula1",
      "gymnastics", "icehockey", "iceskating", "javelin", "karate", "kayaking", "kickball", "kickboxing", "lacrosse", "marathon",
      "mixedmartialarts", "motocross", "nascar", "parkour", "pool", "powerlifting", "racing", "rollerskating", "rowing", "rugby",
      "running", "sailing", "shooting", "skateboarding", "skating", "skiing", "snooker", "snowboarding", "softball", "surfing",
      "tabletennis", "track", "wrestling"
    ],
    [
      "australianrulesfootball", "biathlon", "bobsled", "bocce", "capoeira", "croquet", "decathlon", "discgolf", "diving", "dragonboatracing",
      "equestrian", "fieldhockey", "footgolf", "futsal", "gaelicfootball", "handball", "iceclimbing", "jaialai", "judo", "kendo",
      "luge", "muaythai", "netball", "orienteering", "pentathlon", "polo", "racewalking", "racquetball", "rollerderby", "rounders",
      "rugbyleague", "rugbysevens", "rugbyunion", "skeleton", "squash", "sumo", "taekwondo", "triathlon", "ultimatefrisbee", "waterpolo",
      "weightlifting"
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
      "baconbits", "bananapeppers", "basil", "bbqchicken", "beef", "bellpepper", "blackolive", "blackolives", "broccoli", "canadianbacon",
      "cheddar", "chicken", "extracheese", "feta", "garlic", "greenolives", "greenpepper", "grilledchicken", "groundbeef", "hothoney",
      "jalapeno", "jalapenos", "meatball", "meatballs", "mozzarella", "oregano", "parmesan", "redonion", "redpepper", "redpepperflakes",
      "roastedgarlic", "roastedredpeppers", "spinach", "sweetcorn", "tomato"
    ],
    [
      "artichoke", "arugula", "bulgogi", "burrata", "caper", "chorizo", "corn", "egg", "falafel", "fig",
      "goatcheese", "guanciale", "halloumi", "hummus", "kimchi", "paneer", "pear", "pesto", "potato", "prosciutto",
      "ricotta", "salami", "shawarma", "shrimp", "smokedsalmon", "tandoorichicken", "teriyakichicken", "tikka", "truffle", "tuna"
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
      "accordion", "bagpipe", "bagpipes", "banjo", "bass", "bassdrum", "bassguitar", "bongos", "cello", "chime",
      "clarinet", "cowbell", "cymbal", "cymbals", "doublebass", "gong", "handbells", "harmonica", "harp", "jinglebells",
      "keyboard", "maracas", "oboe", "organ", "shaker", "sleighbells", "snaredrum", "synthesizer", "trombone", "tuba",
      "ukulele", "viola", "voice", "windchimes", "xylophone"
    ],
    [
      "appalachiandulcimer", "autoharp", "balalaika", "bassoon", "bongo", "castanets", "celesta", "claves", "conga", "contrabassoon",
      "didgeridoo", "djembe", "dulcimer", "erhu", "euphonium", "frenchhorn", "glockenspiel", "guzheng", "harpsichord", "kalimba",
      "koto", "lute", "lyre", "mandolin", "marimba", "ocarina", "otamatone", "oud", "panflute", "piccolo",
      "shamisen", "sitar", "sousaphone", "steelpan", "tabla", "taiko", "tambourine", "theremin", "timpani", "vibraphone",
      "woodblock", "zither"
    ]
  ],
  // Name a vegetable
  7: [
    [
      "beans", "broccoli", "carrot", "celery", "corn", "cucumber", "greenbeans", "lettuce", "onion", "peas",
      "pepper", "potato", "spinach", "tomato"
    ],
    [
      "artichoke", "eggplant"
    ],
    [
      "acornsquash", "asparagus", "bean", "beet", "bellpepper", "brusselssprout", "butternutsquash", "cabbage", "cauliflower", "collardgreens",
      "edamame", "garlic", "ginger", "greenbean", "greencabbage", "greenpepper", "jalapeno", "kale", "mushroom", "pea",
      "pumpkin", "radish", "redcabbage", "redonion", "redpepper", "scallion", "seaweed", "shallot", "snappeas", "snowpeas",
      "spaghettisquash", "squash", "sweetcorn", "sweetpotato", "turnip", "yam", "zucchini"
    ],
    [
      "arugula", "bambooshoots", "bittermelon", "bokchoy", "brusselssprouts", "carolinareaper", "cassava", "cayenne", "celeriac", "chard",
      "daikon", "endive", "fennel", "habanero", "jicama", "kohlrabi", "leek", "lotusroot", "okra", "parsnip",
      "pimiento", "plantain", "radicchio", "rhubarb", "rutabaga", "scotchbonnet", "serrano", "swisschard", "taro", "thaichili",
      "watercress"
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
      "acura", "alfa", "astonmartin", "benz", "buick", "byd", "cadillac", "chrysler", "dodge", "generalmotors",
      "gm", "gmc", "hyundai", "infiniti", "jaguar", "jeep", "kia", "landrover", "lexus", "lincoln",
      "lucid", "mazda", "porsche", "ram", "rangerover", "smart", "subaru", "volkswagen", "volvo"
    ],
    [
      "alfaromeo", "austin", "bentley", "fiat", "fisker", "geely", "genesis", "koenigsegg", "lotus", "mahindra",
      "maserati", "mclaren", "mercury", "mg", "mini", "mitsubishi", "nio", "oldsmobile", "pagani", "peugeot",
      "plymouth", "polestar", "pontiac", "renault", "rivian", "rollsroyce", "rover", "saab", "skoda", "suzuki",
      "tata", "vauxhall", "vinfast"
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
      "akita", "americanbulldog", "australianshepherd", "bassethound", "bordercollie", "bostonterrier", "boxer", "bullterrier", "cardiganwelshcorgi", "chowchow",
      "cockerspaniel", "collie", "dachshund", "dalmatian", "doberman", "englishbulldog", "foxterrier", "frenchbulldog", "greatdane", "greatpyrenees",
      "greyhound", "irishwolfhound", "jackrussell", "maltese", "mastiff", "pembrokewelshcorgi", "pitbull", "pitbullterrier", "pointer", "pomeranian",
      "ratterrier", "retriever", "rottweiler", "schnauzer", "setter", "shepherd", "shihtzu", "spaniel", "terrier", "westie",
      "yorkshireterrier"
    ],
    [
      "afghanhound", "airedale", "basenji", "belgianmalinois", "bernesemountaindog", "bichonfrise", "bloodhound", "borzoi", "cavalierkingcharlesspaniel", "havanese",
      "irishsetter", "italiangreyhound", "komondor", "lhasaapso", "malamute", "miniatureschnauzer", "newfoundland", "papillon", "pharaohhound", "puli",
      "rhodesianridgeback", "saintbernard", "saluki", "samoyed", "sharpei", "standardpoodle", "toypoodle", "vizsla", "weimaraner", "whippet"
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
      "arduino", "bash", "blockly", "csharp", "gdscript", "go", "kotlin", "logo", "lua", "php",
      "powershell", "r", "ruby", "rust", "sql", "swift", "typescript", "vba", "visualbasic", "visualbasicnet"
    ],
    [
      "abap", "apex", "applescript", "assembly", "awk", "clojure", "cobol", "commonlisp", "dart", "delphi",
      "fortran", "fsharp", "graphql", "groovy", "haskell", "json", "jsx", "julia", "latex", "lisp",
      "markdown", "mathematica", "matlab", "objectivec", "octave", "perl", "processing", "sas", "scala", "sed",
      "tcl", "tsx", "verilog", "vhdl", "xml", "yaml"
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
      "ceres", "charon", "deimos", "enceladus", "eris", "hyperion", "janus", "kepler22b", "mimas", "oberon",
      "pandora", "phobos", "phoebe", "proximab", "titania", "trappist1e", "triton"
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
      "atlas", "chaos", "cronus", "cupid", "demeter", "eros", "gaia", "hephaestus", "heracles", "hestia",
      "jupiter", "mars", "neptune", "saturn", "uranus", "venus"
    ],
    [
      "amphitrite", "atropos", "bacchus", "calliope", "ceres", "clio", "clotho", "deimos", "diana", "erato",
      "euterpe", "faunus", "harmonia", "hecate", "helios", "hyperion", "iapetus", "iris", "janus", "juno",
      "lachesis", "leto", "liber", "maia", "mercury", "minerva", "mors", "nemesis", "nereus", "nike",
      "nox", "nyx", "oceanus", "pan", "phobos", "pluto", "proteus", "selene", "somnus", "tethys",
      "theia", "thetis", "triton", "vesta", "vulcan"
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
      "aggravation", "applestoapples", "backgammon", "battleship", "bingo", "blokus", "boggle", "candyland", "cardsagainsthumanity", "chutesandladders",
      "cluedo", "connect4", "connectfour", "cranium", "dominoes", "dungeonsanddragons", "gameoflife", "guesswho", "hungryhippos", "jenga",
      "kerplunk", "life", "mastermind", "mousetrap", "operation", "othello", "ouija", "payday", "perfection", "pictionary",
      "scattergories", "snakesandladders", "sorry", "stratego", "taboo", "telestrations", "tickettoride", "trivialpursuit", "trouble", "twister",
      "yahtzee"
    ],
    [
      "azul", "balderdash", "carcassonne", "carrom", "codenames", "cribbage", "dominion", "gloomhaven", "go", "mahjong",
      "mancala", "munchkin", "pandemic", "passthepigs", "reversi", "root", "rummikub", "sequence", "sevenwonders", "smallworld",
      "terraformingmars", "twilightimperium", "wingspan"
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
      "botticelli", "diegorivera", "edvardmunch", "georgiaokeeffe", "grantwood", "hokusai", "kahlo", "klimt", "matisse", "michelangelo",
      "munch", "pollock", "raphael", "rembrandt", "warhol"
    ],
    [
      "banksy", "basquiat", "bruegel", "caravaggio", "cezanne", "chagall", "constable", "degas", "dekooning", "elgreco",
      "frankenthaler", "gauguin", "goya", "hockney", "hopper", "kandinsky", "magritte", "manet", "mondrian", "okeeffe",
      "renoir", "rothko", "rubens", "seurat", "titian", "turner", "vandyck", "velazquez", "vermeer", "whistler"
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
      "banana", "birthdaycake", "blackcherry", "blueberry", "brownie", "butterpecan", "cakebatter", "caramel", "caramelswirl", "cherry",
      "chocolatechip", "chocolatefudgebrownie", "chocolatepeanutbutter", "cinnamon", "coconut", "coffee", "coffeechip", "cookie", "cookieandcream", "darkchocolate",
      "doublechocolate", "frenchvanilla", "fudge", "fudgebrownie", "fudgeripple", "hazelnut", "honey", "lemon", "mango", "matcha",
      "mint", "mintchip", "mocha", "neapolitan", "orange", "orangesherbet", "oreo", "peach", "peanutbutter", "pistachio",
      "pralinesandcream", "rainbowsherbet", "raspberry", "rumraisin", "saltedcaramel", "whitechocolate"
    ],
    [
      "blackraspberry", "blacksesame", "bubblegum", "butterbrickle", "cheesecake", "cottoncandy", "eggnog", "ginger", "greentea", "honeycomb",
      "lavender", "lychee", "moosetracks", "redbean", "taro", "tiramisu", "ube"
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
      "ampere", "archimedes", "bell", "bohr", "boyle", "carlsagan", "celsius", "copernicus", "dalton", "ellenochoa",
      "euclid", "faraday", "fleming", "franklin", "galen", "gregormendel", "hertz", "hippocrates", "janegoodall", "joule",
      "kelvin", "kepler", "maejemison", "marconi", "mariecurie", "maxwell", "mendel", "mendeleev", "morse", "ohm",
      "pasteur", "pauling", "pythagoras", "rutherford", "salk", "turing", "volta", "watt", "wright", "wrightbrothers"
    ],
    [
      "aristotle", "avicenna", "avogadro", "benz", "crick", "cvraman", "diesel", "fermi", "feynman", "goodall",
      "heisenberg", "hooke", "hubble", "lavoisier", "leeuwenhoek", "linnaeus", "lovelace", "oppenheimer", "pavlov", "planck",
      "ptolemy", "rosalindfranklin", "sagan", "schrodinger", "siemens", "tuyouyou", "watson", "westinghouse"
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
      "bowtie", "elbowmacaroni", "elbows", "fettucine", "fettucini", "fusilli", "glassnoodles", "gnocchi", "lasagne", "linguine",
      "orzo", "ramen", "ricenoodles", "rigatoni", "rotini", "shells", "soba", "spirals", "tortellini", "udon",
      "wagonwheels", "ziti"
    ],
    [
      "agnolotti", "bucatini", "cannelloni", "capellini", "cavatappi", "conchiglie", "ditalini", "gemelli", "manicotti", "mostaccioli",
      "orecchiette", "paccheri", "pappardelle", "pastina", "pennerigate", "radiatori", "rotelle", "tagliatelle", "tortelloni", "vermicelli"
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
      "asyoulikeit", "caesar", "dream", "henryv", "juliuscaesar", "kinglear", "lear", "merchant", "midsummernight", "muchado",
      "muchadoaboutnothing", "richardiii", "romeo", "shrew", "themerchantofvenice", "thetamingoftheshrew", "titus", "twelfthnight", "wintertale"
    ],
    [
      "antonyandcleopatra", "coriolanus", "cymbeline", "loveslabourslost", "measureformeasure", "pericles", "thecomedyoferrors", "thewinterstale", "titusandronicus", "troilusandcressida"
    ]
  ],
  // Name a breakfast food
  20: [
    [
      "bacon", "bread", "cereal", "egg", "eggs", "jam", "milk", "oatmeal", "orangejuice", "pancakes",
      "toast", "waffles"
    ],
    [
      "breakfastburrito", "frenchtoast"
    ],
    [
      "bagel", "biscuit", "boiledegg", "breakfastpotatoes", "breakfasttacos", "butter", "chiapudding", "donut", "eggsandtoast", "eggsandwich",
      "englishmuffin", "englishmuffinsandwich", "friedpotatoes", "fruit", "fruitsalad", "granola", "grits", "hash", "hashbrowns", "homefries",
      "juice", "muffin", "omelet", "overeasyeggs", "overmediumeggs", "overnightoats", "poachedegg", "poptarts", "sandwich", "sausage",
      "sausagebiscuit", "sausagegravyandbiscuits", "sausagelinks", "sausagepatty", "scrambledeggs", "steelcutoats", "sunnysideupeggs", "yogurt"
    ],
    [
      "acaibowl", "breakfastsandwich", "chapati", "congee", "croissant", "eggsbenedict", "eggsroyale", "frittata", "huevosrancheros", "lox",
      "muesli", "quiche", "roti", "shakshuka", "steamedbuns", "tamale"
    ]
  ],
  // Name a US president
  21: [
    [
      "abe", "abraham", "abrahamlincoln", "barack", "barackobama", "biden", "donald", "donaldjtrump", "donaldtrump", "franklindroosevelt",
      "franklinroosevelt", "georgewashington", "honestabe", "jackkennedy", "jefferson", "joebiden", "johnfkennedy", "johnkennedy", "josephbiden", "josephrbiden",
      "kennedy", "roosevelt", "theodoreroosevelt", "thomasjefferson", "trump"
    ],
    [
      "grovercleveland", "taft", "williamhowardtaft", "williamtaft"
    ],
    [
      "adams", "andrewjackson", "bill", "billclinton", "bush", "bushjr", "bushsr", "calvin", "carter", "cleveland",
      "clinton", "dubya", "dwight", "dwightdeisenhower", "dwighteisenhower", "ford", "georgebush", "georgehwbush", "georgewbush", "gerald",
      "geraldford", "gwb", "gwbush", "harding", "harrystruman", "harrytruman", "herbert", "herberthoover", "hoover", "hst",
      "jackson", "jamesearlcarter", "jameskpolk", "jamesmadison", "jamesmonroe", "jimmy", "jimmycarter", "jimmycarterjr", "joe", "johnadams",
      "johnson", "lyndon", "lyndonbjohnson", "lyndonjohnson", "madison", "monroe", "nixon", "reagan", "richard", "richardnixon",
      "ronald", "ronaldreagan", "teddy", "theodore", "truman", "ulysses", "ulyssessgrant", "warrenharding", "wilson", "woodrow",
      "woodrowwilson"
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
      "aquaman", "batgirl", "batwoman", "blackpanther", "blackwidow", "captainmarvel", "cyclops", "doctorstrange", "elastigirl", "falcon",
      "frozone", "gambit", "greenlantern", "groot", "hawkeye", "humantorch", "invincible", "kamalakhan", "mrfantastic", "mrincredible",
      "msmarvel", "punisher", "redhood", "redrobin", "robin", "rocket", "rogue", "scarletwitch", "shangchi", "shazam",
      "starlord", "storm", "superboy", "supergirl", "thething", "vision", "wasp", "wolverine"
    ],
    [
      "americachavez", "beastboy", "blackcanary", "blade", "bluebeetle", "boostergold", "cyborg", "daredevil", "doctorfate", "ghostrider",
      "greenarrow", "hellboy", "ironfist", "jessicajones", "kamenrider", "lukecage", "missmartian", "moonknight", "nightwing", "plasticman",
      "powergirl", "raven", "sailormoon", "silversurfer", "spawn", "starfire", "steel", "sunspot", "ultraman", "zatanna"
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
      "101dalmatians", "aliceinwonderland", "brave", "cars", "coco", "encanto", "fantasia", "findingnemo", "hercules", "incredibles",
      "insideout", "junglebook", "ladyandthetramp", "liloandstitch", "littlemermaid", "luca", "monstersinc", "mulan", "peterpan", "pinocchio",
      "pocahontas", "ratatouille", "raya", "robinhood", "sleepingbeauty", "snowwhite", "soul", "tangled", "tarzan", "theincredibles",
      "thejunglebook", "thelittlemermaid", "toystory", "turningred", "up", "walle", "wish", "zootopia"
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
      "airbnb", "applemaps", "applemusic", "bereal", "bumble", "canva", "capcut", "chatgpt", "doordash", "duolingo",
      "ebay", "etsy", "excel", "facetime", "gmail", "googledocs", "googledrive", "googlemaps", "googlephotos", "googlesheets",
      "googleslides", "googletranslate", "hinge", "imessage", "linkedin", "lyft", "messenger", "microsoftword", "myspace", "outlook",
      "paypal", "peacock", "pinterest", "powerpoint", "quizlet", "roblox", "shazam", "soundcloud", "steam", "tinder",
      "tumblr", "uber", "venmo", "vine", "vsco", "weatherchannel", "whatsapp", "wikipedia", "zoom"
    ],
    [
      "baidu", "bandcamp", "clubhouse", "coursera", "crunchyroll", "desmos", "disneyplus", "dropbox", "figma", "geogebra",
      "github", "gojek", "goodreads", "grab", "hulu", "itchio", "kakao", "khanacademy", "letterboxd", "mercadolibre",
      "naver", "notion", "onedrive", "parler", "photomath", "rakuten", "signal", "slack", "stackoverflow", "teams",
      "telegram", "trello", "twitch", "wechat", "yandex"
    ]
  ],
  // Name a candy
  25: [
    [
      "hersheybar", "hersheysbar", "hersheyskisses", "jellybeans", "kitkat", "lollipop", "mandms", "reeses", "reesespeanutbuttercup", "skittles",
      "snickers", "starburst", "twix"
    ],
    [
      "jollyrancher", "nerds"
    ],
    [
      "airheads", "airheadsxtremes", "babybottlepop", "butterfinger", "candycorn", "candynecklace", "chocolatebar", "crunchbar", "dots", "dovebar",
      "gobstopper", "gummybears", "gummyworms", "heathbar", "hersheys", "hottamales", "jawbreaker", "juniormints", "laffytaffy", "licorice",
      "lifesavers", "mikeandike", "milkduds", "milkyway", "nerdsgummyclusters", "nerdsrope", "payday", "pez", "poprocks", "pushpop",
      "redvines", "reesespieces", "ringpop", "rockcandy", "rolo", "smarties", "sourpatchkids", "swedishfish", "sweettarts", "tootsiepop",
      "tootsieroll", "twizzlers", "warheads"
    ],
    [
      "100grand", "3musketeers", "almondjoy", "babyruth", "bitohoney", "charlestonchew", "dovechocolate", "hichew", "koalasmarch", "kopiko",
      "mounds", "neccowafers", "peeps", "pocky", "raisinets", "skorbar", "werthers", "whiterabbit", "whiterabbitcandy", "whoppers"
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
      "5guys", "arbys", "buffalowildwings", "canes", "caneschicken", "cava", "chipotle", "churchschicken", "cookout", "dairyqueen",
      "dominos", "dunkin", "dunkindonuts", "firehouse", "firehousesubs", "fiveguys", "freddysfrozencustard", "innoutburger", "jackinthebox", "kentuckyfriedchicken",
      "krispykreme", "littlecaesars", "moes", "moessouthwestgrill", "noodlesandcompany", "pandaexpress", "panera", "panerabread", "papajohns", "pizzahut",
      "popeyes", "portillos", "potbelly", "qdoba", "shakeshack", "sheetz", "sonic", "starbucks", "sweetgreen", "tacojohns",
      "timhortons", "wawa", "whataburger", "whichwich"
    ],
    [
      "blimpie", "bojangles", "bonchon", "carlsjr", "checkers", "cocoichibanya", "culvers", "deltaco", "elpolloloco", "hardees",
      "jerseymikes", "jimmyjohns", "jollibee", "longjohnsilvers", "pjscoffee", "pollocampero", "quiznos", "rallys", "steaknshake", "whitecastle",
      "wingstop", "yoshinoya", "zaxbys"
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
      "abra", "arcanine", "blastoise", "caterpie", "charmeleon", "decidueye", "dragonite", "dratini", "eelektross", "espeon",
      "flareon", "fuecoco", "garchomp", "gardevoir", "gastly", "gengar", "glaceon", "greninja", "grookey", "growlithe",
      "gyarados", "haunter", "hooh", "incineroar", "ivysaur", "jigglypuff", "jolteon", "leafeon", "litten", "lucario",
      "lugia", "lunala", "machop", "magnemite", "marowak", "meowth", "mew", "mimikyu", "necrozma", "ninetales",
      "oddish", "pidgey", "popplio", "porygon", "primarina", "psyduck", "quaxly", "raichu", "rattata", "rhyhorn",
      "rowlet", "scorbunny", "slowpoke", "sobble", "solgaleo", "sprigatito", "sylveon", "togepi", "umbreon", "vaporeon",
      "venusaur", "vulpix", "wartortle", "weedle", "zubat", "zygarde"
    ],
    [
      "aerodactyl", "alakazam", "arbok", "arceus", "articuno", "beedrill", "bellsprout", "butterfree", "celebi", "chansey",
      "chespin", "chikorita", "chimchar", "clefable", "clefairy", "cloyster", "cubone", "cyndaquil", "dewgong", "dialga",
      "diglett", "dodrio", "doduo", "dragonair", "drowzee", "dugtrio", "ekans", "electabuzz", "electrode", "exeggcute",
      "exeggutor", "farfetchd", "fennekin", "froakie", "geodude", "giratina", "gloom", "golbat", "goldeen", "golduck",
      "golem", "graveler", "grimer", "groudon", "hitmonchan", "hitmonlee", "horsea", "hypno", "jirachi", "jynx",
      "kabuto", "kabutops", "kadabra", "kakuna", "kangaskhan", "kingler", "koffing", "krabby", "kyogre", "kyurem",
      "lapras", "lickitung", "machamp", "machoke", "magmar", "magneton", "mankey", "metapod", "moltres", "mrmime",
      "mudkip", "muk", "omanyte", "omastar", "onix", "oshawott", "palkia", "paras", "parasect", "persian",
      "pidgeot", "pidgeotto", "pinsir", "piplup", "poliwag", "poliwhirl", "poliwrath", "ponyta", "primeape", "rapidash",
      "raticate", "rayquaza", "reshiram", "rhydon", "sandshrew", "sandslash", "scyther", "seadra", "seaking", "seel",
      "shellder", "slowbro", "snivy", "starmie", "staryu", "tangela", "tauros", "tentacool", "tentacruel", "tepig",
      "torchic", "totodile", "treecko", "turtwig", "venomoth", "venonat", "victreebel", "vileplume", "voltorb", "weepinbell",
      "weezing", "wigglytuff", "zapdos", "zekrom"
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
      "2048", "angrybirds", "animalcrossing", "animalcrossingnewhorizons", "apexlegends", "brawlstars", "callofdutymobile", "callofdutywarzone", "candycrushsaga", "clashofclans",
      "clashroyale", "donkeykong", "donkeykongbananza", "dota", "easportsfc", "eldenring", "fallguys", "fallout", "fifa", "fifa23",
      "flappybird", "fortnitebattleroyale", "freefire", "fruitninja", "grandtheftautov", "guitarhero", "halo", "justdance", "kirby", "leagueoflegends",
      "maddennfl", "mariokart", "mariokart8", "mariokartworld", "marioparty", "mobilelegends", "nba2k", "osu", "overwatch", "palworld",
      "pokemonblue", "pokemongo", "pokemongold", "pokemonred", "pokemonscarlet", "pokemonviolet", "pubgmobile", "reddeadredemption", "reddeadredemption2", "rocketleague",
      "skyrim", "sonic", "splatoon", "stardewvalley", "stumbleguys", "subnautica", "subwaysurfers", "supermariobros", "supermarioodyssey", "supermariowonder",
      "supersmashbrosultimate", "tearsofthekingdom", "templerun", "terraria", "thesims", "undertale", "wiifit", "wiisports", "wordle"
    ],
    [
      "aceattorney", "animalwell", "assassinscreedshadows", "balatro", "banjokazooie", "battlefield6", "bindingofisaac", "bioshock", "bloodborne", "borderlands4",
      "castlevania", "celeste", "chronotrigger", "civilization", "counterstrike", "cuphead", "cyberpunk2077", "darksouls", "deadcells", "deathstranding2",
      "diablo", "discoelysium", "doom", "dota2", "earthbound", "enterthegungeon", "factorio", "finalfantasy", "finalfantasyvii", "fireemblem",
      "firewatch", "ghostofyotei", "hades", "halflife", "helldivers2", "hollowknight", "humanfallflat", "inscryption", "ittakestwo", "jakanddaxter",
      "kingdomcomedeliverance", "kingdomhearts", "lethalcompany", "megaman", "metroid", "monsterhunterwilds", "outerwilds", "overcooked", "persona5", "persona5royal",
      "portal", "ratchetandclank", "rimworld", "riskofrain2", "seaofthieves", "sekiro", "shovelknight", "silenthillf", "slaythespire", "slycooper",
      "splitfiction", "spyro", "starcraft", "superhot", "teamfortress2", "theouterworlds2", "thestanleyparable", "unpacking", "whatremainsofedithfinch", "witcher3",
      "worldofwarcraft"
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
      "agedcheddar", "american", "babybel", "brie", "camembert", "cheddarjack", "cheesecurds", "cheesewhiz", "colby", "colbyjack",
      "cottagecheese", "feta", "freshmozzarella", "gouda", "gruyere", "mildcheddar", "montereyjack", "muenster", "pepperjack", "provolone",
      "queso", "quesoblanco", "ricotta", "romano", "sharpcheddar", "smokedgouda", "stringcheese", "velveeta", "whitecheddar"
    ],
    [
      "agedgouda", "asadero", "asiago", "bocconcini", "burrata", "cotija", "danishblue", "edam", "emmental", "fontina",
      "gorgonzola", "granapadano", "halloumi", "havarti", "jarlsberg", "labneh", "manchego", "mascarpone", "munster", "oaxaca",
      "paneer", "pecorino", "pecorinoromano", "quesofresco", "ricottasalata", "roquefort", "stilton"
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
      "allosaurus", "ankylosaurus", "brontosaurus", "dilophosaurus", "dimetrodon", "diplodocus", "gallimimus", "parasaurolophus", "plesiosaurus", "pteranodon",
      "pterodactyl"
    ],
    [
      "albertosaurus", "apatosaurus", "archaeopteryx", "argentinosaurus", "baryonyx", "camarasaurus", "carnotaurus", "ceratosaurus", "coelophysis", "compsognathus",
      "corythosaurus", "deinonychus", "dracorex", "dreadnoughtus", "edmontosaurus", "giganotosaurus", "iguanodon", "maiasaura", "megalosaurus", "microraptor",
      "mosasaurus", "nigersaurus", "oviraptor", "pachycephalosaurus", "patagotitan", "plateosaurus", "protoceratops", "styracosaurus", "tarbosaurus", "therizinosaurus",
      "troodon", "utahraptor"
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
      "aragog", "argusfilch", "arthur", "arthurweasley", "bellatrix", "buckbeak", "cedric", "cho", "crabbe", "crookshanks",
      "dudley", "fawkes", "filch", "fred", "fredweasley", "fudge", "george", "georgeweasley", "ginny", "goyle",
      "grindelwald", "hedwig", "james", "lily", "lockhart", "lucius", "luna", "lupin", "mcgonagall", "molly",
      "mollyweasley", "moody", "nagini", "narcissa", "neville", "ollivander", "percyweasley", "pettigrew", "petunia", "petuniadursley",
      "quirrell", "scabbers", "umbridge", "vernon", "vernondursley"
    ],
    [
      "aberforth", "ariana", "bagman", "bill", "billweasley", "binns", "charlie", "charlieweasley", "corneliusfudge", "crouch",
      "fang", "fenrirgreyback", "filiusflitwick", "firenze", "fleur", "flitwick", "gellert", "gellertgrindelwald", "grawp", "greyback",
      "griphook", "hooch", "kingsley", "kingsleyshacklebolt", "kreacher", "krum", "norbert", "peeves", "percy", "pince",
      "pomfrey", "pomonasprout", "regulus", "riddle", "ritaskeeter", "scrimgeour", "shacklebolt", "skeeter", "slughorn", "sprout",
      "sybilltrelawney", "tonks", "trelawney", "winky", "xenophilius"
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
      "apple", "ash", "aspen", "beech", "blackwalnut", "bluespruce", "cedar", "cherry", "coastredwood", "coconutpalm",
      "cottonwood", "douglasfir", "elm", "fig", "fir", "giantsequoia", "hazel", "holly", "japanesemaple", "lemon",
      "magnolia", "mangrove", "mulberry", "olive", "orange", "paperbirch", "peachtree", "pecan", "ponderosapine", "redcedar",
      "redmaple", "redoak", "silverbirch", "spruce", "sugarmaple", "sycamore", "walnut", "weepingwillow", "whiteoak", "whitepine",
      "yew"
    ],
    [
      "acacia", "alder", "arborvitae", "balsamfir", "banyan", "baobab", "boxelder", "bristleconepine", "cedaroflebanon", "chestnut",
      "corkoak", "cypress", "dawnredwood", "dogwood", "easternhemlock", "eucalyptus", "fraserfir", "ginkgo", "hawthorn", "hemlock",
      "hickory", "italiancypress", "jacaranda", "juniper", "kapok", "larch", "linden", "locust", "lodgepolepine", "mahogany",
      "neem", "norwaymaple", "norwayspruce", "poplar", "riverbirch", "sandalwood", "sassafras", "sequoia", "shagbarkhickory", "silvermaple",
      "tamarack", "teak", "westernhemlock", "westernredcedar", "yellowbirch"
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
      "agate", "aquamarine", "blackopal", "coral", "garnet", "hematite", "jade", "pearl", "peridot", "pyrite",
      "quartz", "rosequartz", "smokyquartz", "tigerseye", "topaz", "turquoise"
    ],
    [
      "alexandrite", "amber", "azurite", "beryl", "bloodstone", "calcite", "carnelian", "citrine", "fluorite", "iolite",
      "jadeite", "jasper", "jet", "kunzite", "labradorite", "lapislazuli", "malachite", "moldavite", "moonstone", "morganite",
      "obsidian", "onyx", "redberyl", "sodalite", "spinel", "sunstone", "tanzanite", "tourmaline", "zircon"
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
      "americium", "antimony", "arsenic", "barium", "beryllium", "bismuth", "boron", "bromine", "cadmium", "californium",
      "cerium", "cesium", "chromium", "cobalt", "einsteinium", "europium", "francium", "gallium", "germanium", "indium",
      "iridium", "krypton", "lanthanum", "manganese", "molybdenum", "neodymium", "niobium", "nobelium", "oganesson", "osmium",
      "palladium", "plutonium", "polonium", "radium", "radon", "rubidium", "rutherfordium", "scandium", "selenium", "strontium",
      "technetium", "tellurium", "thorium", "titanium", "tungsten", "vanadium", "xenon", "yttrium", "zirconium"
    ]
  ],
  // Name a type of bread
  35: [
    [
      "baguette", "rye", "sourdough", "wheat", "wheatbread", "white", "whitebread"
    ],
    [
      "naan", "pita"
    ],
    [
      "bagel", "bananabread", "breadstick", "brioche", "bun", "ciabatta", "cornbread", "corntortilla", "crescentrolls", "croissant",
      "dinnerroll", "dinnerrolls", "flatbread", "flourtortilla", "focaccia", "frenchbread", "garlicbread", "hamburgerbun", "hawaiianrolls", "hoagieroll",
      "hotdogbun", "milkbread", "monkeybread", "muffin", "multigrain", "potatobread", "pretzel", "pretzelbread", "pumpernickel", "pumpkinbread",
      "roll", "ryebread", "sandwichbread", "softpretzel", "subroll", "texastoast", "wholegrain", "wholewheat", "wonderbread", "zucchinibread"
    ],
    [
      "anpan", "arepa", "bannock", "bao", "bhatura", "bialy", "biscuit", "bolillo", "challah", "chapati",
      "englishmuffin", "frybread", "injera", "irishsodabread", "johnnycake", "kaiserroll", "khachapuri", "lavash", "matzo", "melbatoast",
      "oatmealbread", "pandebono", "paratha", "parkerhouserolls", "puri", "roti", "tortilla"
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
      "7up", "arizonatea", "aw", "awrootbeer", "bajablast", "barqs", "bubly", "canadadry", "cherrycoke", "cherrysoda",
      "clubsoda", "codered", "cokezero", "cola", "creamsoda", "crush", "dietcoke", "dietdrpepper", "dietpepsi", "drpeppercherry",
      "fantaorange", "faygo", "gingerale", "gingerbeer", "grapecrush", "grapesoda", "icedtea", "jarritos", "lacroix", "lemonade",
      "lemonlime", "melloyello", "minutemaid", "mrpibb", "mugrootbeer", "orangecrush", "orangesoda", "pepsimax", "pepsizero", "polar",
      "seltzer", "sevenup", "sierramist", "snapple", "sparklingwater", "spindrift", "spritezero", "squirt", "starry", "sunkist",
      "sunkistorange", "sweettea", "tonicwater", "vanillacoke"
    ],
    [
      "bigred", "birchbeer", "bundaberg", "cheerwine", "chinotto", "dadsrootbeer", "fevertree", "fresca", "incakola", "inkakola",
      "irnbru", "kvass", "lucozade", "misttwst", "moxie", "orangina", "sarsaparilla", "schweppes", "seagrams", "shasta",
      "slice", "solo", "sprecher", "surge", "thumsup", "ting", "vernors", "virgils"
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
      "applecinnamoncheerios", "applejacks", "berrykix", "booberry", "branflakes", "capncrunchs", "chex", "chocolatecheerios", "chocolatechex", "cinnamonchex",
      "cinnamonlife", "cocoakrispies", "cocoapebbles", "cocoapuffs", "cookiecrisp", "cornchex", "cornpops", "countchocula", "creamofwheat", "crunchberries",
      "frankenberry", "frostedcheerios", "frostedminiwheats", "fruitypebbles", "goldencrisp", "granola", "honeybunches", "honeybunchesofoats", "honeynutcheerios", "honeynutchex",
      "honeysmacks", "kelloggskrave", "kix", "life", "lifecereal", "miniwheats", "multigraincheerios", "oopsallberries", "peanutbuttercrunch", "pebbles",
      "postraisinbran", "quakerlife", "quakeroats", "raisinbran", "ricechex", "ricekrispies", "shreddedwheat", "smacks", "trix", "wheatchex"
    ],
    [
      "allbran", "alphabits", "cracklinoatbran", "fruitbrute", "goldengrahams", "goldenoreoos", "grapenuts", "greatgrains", "honeycomb", "kokopops",
      "maltomeal", "marshmallowfrootloops", "muesli", "oatmealsquares", "postsugarcrisp", "puffedrice", "puffins", "shreddies", "specialk", "sugarpops",
      "sugarsmacks", "wafflecrisp", "weetabix", "weetabixminis", "weetbix", "wheaties"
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
      "amsterdam", "ankara", "athens", "baghdad", "bangkok", "beijing", "belfast", "brasilia", "brussels", "buenosaires",
      "cairo", "cardiff", "copenhagen", "damascus", "dublin", "edinburgh", "guatemalacity", "hanoi", "helsinki", "jakarta",
      "kiev", "kingston", "kualalumpur", "kuwaitcity", "kyiv", "lisbon", "madrid", "manila", "mexicocity", "monaco",
      "montevideo", "moscow", "newdelhi", "oslo", "panamacity", "prague", "pyongyang", "quito", "riyadh", "seoul",
      "singapore", "stockholm", "taipei", "tehran", "vaticancity", "vienna", "warsaw"
    ],
    [
      "abudhabi", "abuja", "accra", "addisababa", "algiers", "amman", "andorralavella", "astana", "baku", "beirut",
      "belgrade", "bern", "bogota", "bratislava", "bucharest", "budapest", "capetown", "caracas", "chisinau", "colombo",
      "dakar", "daressalaam", "dhaka", "djibouti", "doha", "harare", "havana", "islamabad", "jerusalem", "juba",
      "kabul", "kampala", "kathmandu", "khartoum", "kigali", "lima", "ljubljana", "lusaka", "luxembourg", "male",
      "manama", "minsk", "muscat", "nairobi", "naypyitaw", "nursultan", "phnompenh", "portmoresby", "pretoria", "pristina",
      "rabat", "reykjavik", "riga", "sanaa", "sanmarino", "santiago", "sarajevo", "skopje", "sofia", "tallinn",
      "tashkent", "tbilisi", "tirana", "tripoli", "tunis", "ulaanbaatar", "vientiane", "vilnius", "wellington", "yerevan",
      "zagreb"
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
      "grandteton", "halfdome", "matterhorn", "montblanc", "mountelbrus", "mountetna", "mountrainier", "mountrushmore", "mountsthelens", "mountvesuvius",
      "mountwhitney", "olympus", "pikespeak"
    ],
    [
      "aconcagua", "annapurna", "aoraki", "bennevis", "chimborazo", "chooyu", "cotopaxi", "dhaulagiri", "eiger", "fitzroy",
      "haleakala", "jungfrau", "kangchenjunga", "krakatoa", "lhotse", "makalu", "manaslu", "maunakea", "maunaloa", "mountararat",
      "mountcook", "mounthood", "mountkenya", "mountlogan", "mountshasta", "mountsinai", "mountwashington", "nangaparbat", "popocatepetl", "snowdon",
      "stromboli", "tablemountain", "vinson"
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
      "baht", "bitcoin", "chineseyuan", "ether", "franc", "hongkongdollar", "japaneseyen", "koreanwon", "krona", "philippinepeso",
      "rand", "real", "ruble", "singaporedollar", "thaibaht", "won"
    ],
    [
      "bolivar", "boliviano", "colon", "dinar", "dirham", "dong", "forint", "hryvnia", "indonesianrupiah", "koruna",
      "krone", "kuna", "lev", "lira", "malaysianringgit", "naira", "newtaiwandollar", "northkoreanwon", "pakistanirupee", "quetzal",
      "rial", "ringgit", "riyal", "rupiah", "shekel", "shilling", "sol", "taiwandollar", "taka", "tenge",
      "tugrik", "vietnamesedong", "zloty"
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
      "americanenglish", "americansignlanguage", "ancientgreek", "belarusian", "bosnian", "brazilianportuguese", "britishenglish", "bulgarian", "cantonese", "castilian",
      "cherokee", "creole", "croatian", "dutch", "estonian", "greek", "hawaiian", "hebrew", "hindi", "indonesian",
      "italian", "klingon", "kurdish", "latvian", "lithuanian", "macedonian", "maori", "modernhebrew", "navajo", "ojibwe",
      "polish", "portuguese", "quechua", "serbian", "signlanguage", "slovak", "slovenian", "spanglish", "swedish", "tagalog",
      "thai", "turkish", "ukrainian", "vietnamese"
    ],
    [
      "afrikaans", "akan", "amazigh", "amharic", "aramaic", "assamese", "balinese", "basque", "bengali", "berber",
      "breton", "burmese", "catalan", "cebuano", "czech", "danish", "dari", "dothraki", "dzongkha", "elvish",
      "esperanto", "fijian", "filipino", "finnish", "franglais", "galician", "gujarati", "haitiancreole", "hakka", "hausa",
      "hinglish", "hmong", "hokkien", "hungarian", "icelandic", "igbo", "ilocano", "inuktitut", "irish", "jamaicanpatois",
      "javanese", "kannada", "khmer", "kinyarwanda", "kyrgyz", "lao", "lingala", "louisianacreole", "malagasy", "malay",
      "malayalam", "marathi", "mongolian", "nepali", "norwegian", "odia", "oromo", "pashto", "patois", "persian",
      "pidgin", "punjabi", "romanian", "samoan", "sanskrit", "scots", "scottishgaelic", "shanghainese", "shona", "sindhi",
      "singlish", "sinhalese", "somali", "sundanese", "swahili", "taglish", "tahitian", "taiwanese", "tajik", "tamil",
      "telugu", "tibetan", "tokpisin", "tongan", "turkmen", "twi", "urdu", "uyghur", "welsh", "wolof",
      "wu", "xhosa", "yiddish", "yoruba", "zulu"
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
      "bayleaf", "blackpepper", "cajunseasoning", "cayenne", "cayennepepper", "chiliflakes", "chilipowder", "chipotle", "chives", "cilantro",
      "cloves", "coriander", "crushedredpepper", "cumin", "currypowder", "dill", "garlicpowder", "ginger", "italianseasoning", "lavender",
      "mint", "mustard", "nutmeg", "oldbay", "onionpowder", "parsley", "peppermint", "redpepperflakes", "rosemary", "sage",
      "smokedpaprika", "spearmint", "sweetpaprika", "thyme", "whitepepper"
    ],
    [
      "achiote", "aleppopepper", "allspice", "anchochili", "anise", "berbere", "caraway", "cardamom", "chaatmasala", "fennel",
      "fenugreek", "garammasala", "gochugaru", "guajillo", "harissa", "herbesdeprovence", "lemongrass", "mace", "madrascurry", "marjoram",
      "pasilla", "raselhanout", "saffron", "staranise", "sumac", "tamarind", "tandoorimasala", "tarragon", "vanilla", "zaatar"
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
      "anemone", "babysbreath", "begonia", "buttercup", "callalily", "carnation", "cherryblossom", "chrysanthemum", "crocus", "dahlia",
      "dandelion", "daylily", "easterlily", "forgetmenot", "geranium", "gladiolus", "hibiscus", "hollyhock", "hyacinth", "hydrangea",
      "iris", "lavender", "lilac", "lilyofthevalley", "marigold", "morningglory", "pansy", "peony", "poppy", "primrose",
      "snapdragon", "sweetpea", "tigerlily", "violet", "waterlily", "wisteria"
    ],
    [
      "allium", "amaranth", "azalea", "bachelorbutton", "birdofparadise", "blackeyedsusan", "blanketflower", "bleedingheart", "bluebell", "bougainvillea",
      "camellia", "coneflower", "coreopsis", "cosmos", "cowslip", "delphinium", "echinacea", "foxglove", "frangipani", "gardenia",
      "gerberadaisy", "grapehyacinth", "gypsophila", "honeysuckle", "jasmine", "lupine", "magnolia", "moonflower", "petunia", "plumeria",
      "protea", "rhododendron", "rudbeckia", "snowdrop", "stargazerlily", "sweetwilliam", "ylangylang", "zinnia"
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
      "bigfoot", "centaur", "cyclops", "dwarf", "elf", "fairy", "foxspirit", "gargoyle", "genie", "ghoul",
      "gnome", "goblin", "golem", "hydra", "imp", "kraken", "leprechaun", "lich", "medusa", "mermaid",
      "minotaur", "monkeyking", "mothman", "mummy", "nymph", "ogre", "pegasus", "pixie", "skinwalker", "sphinx",
      "sunwukong", "troll", "wraith", "wyvern", "yeti"
    ],
    [
      "anansi", "azuredragon", "banshee", "basilisk", "behemoth", "cerberus", "chimera", "chupacabra", "cockatrice", "fenghuang",
      "fenrir", "foodog", "fudog", "harpy", "hulijing", "jiangshi", "jormungandr", "kappa", "kelpie", "kitsune",
      "leviathan", "manticore", "moonrabbit", "oni", "qilin", "roc", "satyr", "selkie", "siren", "tanuki",
      "tengu", "thunderbird", "wendigo", "whitetiger"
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
      "bb8", "bokatan", "bossk", "calkestis", "captainphasma", "captainrex", "darthmaul", "dindjarin", "ewok", "finn",
      "greedo", "herasyndulla", "hux", "jabba", "jarjarbinks", "jynerso", "k2so", "kyloren", "lando", "mazkanata",
      "moffgideon", "monmothma", "padme", "palpatine", "poedameron", "rey", "rosetico", "snoke", "watto", "wedgeantilles",
      "wicket"
    ],
    [
      "4lom", "admiralackbar", "ahsokatano", "asajjventress", "bailorgana", "berulars", "cadbane", "cassianandor", "chopper", "cobbvanth",
      "countdooku", "dengar", "draphra", "ezrabridger", "fennecshand", "generalgrievous", "grandmofftarkin", "greefkarga", "ig88", "jangofett",
      "kananjarrus", "kitfisto", "kuiil", "macewindu", "maxrebo", "niennunb", "nutegunray", "owenlars", "previzsla", "qira",
      "quigonjinn", "quinlanvos", "sabinewren", "salaciouscrumb", "savageopress", "sawgerrera", "shmiskywalker", "thrawn", "zeb", "zuckuss"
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
      "arwen", "balrog", "bard", "beorn", "boromir", "elrond", "galadriel", "gimli", "isildur", "merry",
      "nazgul", "pippin", "samwise", "saruman", "shelob", "smaug", "tauriel", "witchking", "wormtongue"
    ],
    [
      "balin", "beren", "bifur", "bofur", "bombur", "celeborn", "celebrimbor", "denethor", "dori", "dwalin",
      "eomer", "eowyn", "faramir", "feanor", "fili", "gilgalad", "gloin", "glorfindel", "goldberry", "gothmog",
      "haldir", "kili", "luthien", "nori", "oin", "ori", "radagast", "theoden", "thorin", "thranduil",
      "tombombadil", "treebeard"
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
      "banjo", "bobomb", "boo", "bowserjr", "cappy", "chainchomp", "daisy", "darksamus", "diddykong", "epona",
      "foxmccloud", "goomba", "iceclimbers", "impa", "inkling", "isabelle", "kazooie", "kingdedede", "koopatroopa", "lakitu",
      "littlemac", "lucas", "metaknight", "navi", "ness", "pikmin", "piranhaplant", "rosalina", "samus", "shyguy",
      "tomnook", "villager", "waddledee", "wario"
    ],
    [
      "bayonetta", "birdo", "captainfalcon", "cloud", "falco", "hero", "ike", "incineroar", "joker", "kamek",
      "ken", "krystal", "marth", "megaman", "midna", "mrgameandwatch", "mythra", "olimar", "pacman", "palutena",
      "pauline", "peppy", "piranha", "pit", "professoregadd", "pyra", "richter", "ridley", "rob", "roy",
      "ryu", "sephiroth", "sheik", "shulk", "simonbelmont", "slippy", "sora", "steve", "terrybogard", "tingle",
      "toadette", "wolfodonnell"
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
      "applestoapples", "bridge", "bs", "crazyeights", "cribbage", "egyptianratscrew", "euchre", "explodingkittens", "fivecarddraw", "freecell",
      "ginrummy", "hearts", "klondike", "magicthegathering", "oldmaid", "omaha", "pokemoncards", "president", "pyramid", "rummy",
      "sevencardstud", "skipbo", "slapjack", "snap", "spades", "speed", "spidersolitaire", "spit", "spoons", "tarot",
      "yugioh"
    ],
    [
      "baccarat", "briscola", "canasta", "casino", "dobble", "durak", "mahjong", "monopolydeal", "nertz", "ohhell",
      "phase10", "pinochle", "pitch", "pounce", "rook", "schnapsen", "scopa", "skat", "spotit", "sushigo",
      "tacocatgoatcheesepizza", "teenpatti", "unstableunicorns", "whist"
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
      "alternative", "americana", "bachata", "blackmetal", "bluegrass", "bollywood", "celtic", "citypop", "cumbia", "deathmetal",
      "disco", "dubstep", "electronic", "emo", "folk", "funk", "gospel", "grunge", "hardcore", "heavymetal",
      "house", "indie", "indiepop", "indierock", "jpop", "latin", "merengue", "opera", "polka", "poppunk",
      "progressiverock", "psychedelicrock", "punk", "rb", "reggae", "reggaeton", "soul", "synthwave", "tango", "techno",
      "thrashmetal", "trap"
    ],
    [
      "afrobeat", "afrobeats", "amapiano", "ambient", "bhangra", "bossanova", "carnatic", "dangdut", "drumandbass", "enka",
      "fado", "filmi", "flamenco", "gamelan", "ghazal", "hardstyle", "hindustaniclassical", "honkytonk", "hyperpop", "industrial",
      "lofi", "mathrock", "metalcore", "newwave", "phonk", "postrock", "qawwali", "rockabilly", "salsa", "samba",
      "shoegaze", "ska", "soukous", "swing", "trance", "triphop", "zydeco"
    ]
  ],
  // Name a type of soup
  55: [
    [
      "chickennoodle", "chickensoup", "clamchowder", "tomato", "tomatosoup", "vegetable"
    ],
    [
      "frenchonion", "ramen"
    ],
    [
      "alphabetsoup", "broccolicheddar", "butternutsquashsoup", "carrotsoup", "chickenandrice", "chickendumpling", "chickentortilla", "chickenwildrice", "chili", "cornchowder",
      "creamofchicken", "creamofmushroom", "eggdrop", "gumbo", "hotandsoursoup", "italianweddingsoup", "lentil", "lentilsoup", "lobsterbisque", "matzoballsoup",
      "minestrone", "miso", "misosoup", "pho", "potato", "potatoleek", "potatosoup", "pumpkinsoup", "splitpea", "tomatobasil",
      "tortilla", "vegetablesoup", "weddingsoup", "wonton", "wontonsoup"
    ],
    [
      "avgolemono", "beefbarley", "bisque", "borscht", "bouillabaisse", "cioppino", "consomme", "eggdropsoup", "gazpacho", "goulash",
      "harira", "hotandsour", "laksa", "matzoball", "menudo", "mulligatawny", "oxtail", "pastaefagioli", "peaandham", "pozole",
      "ribollita", "sancocho", "sinigang", "tomkha", "tomyum", "tortillasoup", "udonsoup", "vichyssoise"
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
      "biscoff", "biscotti", "blackandwhite", "buttercookie", "buttercookies", "chipsahoy", "dosidos", "doublechocolate", "famousamos", "fortunecookie",
      "gingerbread", "gingersnap", "keebler", "lemon", "macadamia", "macaroon", "molasses", "nutterbutter", "oatmeal", "oreo",
      "samoas", "shortbread", "tagalongs", "thinmints", "timtam", "trefoils", "whitechocolatemacadamia", "whoopiepie"
    ],
    [
      "alfajor", "alfajores", "amaretti", "anzac", "blackandwhitecookie", "cantucci", "florentine", "hermit", "lebkuchen", "linzer",
      "maamoul", "madeleine", "mexicanwedding", "mooncake", "pfeffernusse", "pizzelle", "polvoron", "rugelach", "russianteacake", "sesamesnaps",
      "speculaas", "speculoos", "spritz", "stroopwafel", "thumbprint"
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
      "ballroom", "cancan", "chacha", "chachaslide", "charleston", "conga", "contemporary", "dab", "disco", "electricslide",
      "flamenco", "floss", "foxtrot", "gangnamstyle", "hula", "irishstep", "jazz", "jitterbug", "limbo", "lindyhop",
      "linedance", "linedancing", "lyrical", "modern", "moonwalk", "poledancing", "riverdance", "robotdance", "rumba", "samba",
      "squaredance", "swing", "therobot", "theworm", "twerk", "twist", "vogue", "zumba"
    ],
    [
      "bachata", "bellydance", "bhangra", "bharatanatyam", "bollywood", "capoeira", "cossack", "dabke", "dandiya", "garba",
      "haka", "housedance", "jive", "kathak", "krump", "krumping", "locking", "mashedpotato", "merengue", "pasodoble",
      "polka", "popping", "quickstep", "shuffledance", "voguing", "waacking", "whirlingdervish"
    ]
  ],
  // Name a school subject
  58: [
    [
      "art", "english", "geography", "gym", "history", "math", "music", "pe", "reading", "science",
      "socialstudies", "ushistory", "worldhistory", "writing"
    ],
    [
      "calculus", "philosophy"
    ],
    [
      "algebra", "band", "biology", "ceramics", "chemistry", "choir", "civics", "coding", "computerscience", "drama",
      "drawing", "driversed", "earthscience", "economics", "ethics", "french", "geometry", "german", "government", "graphicdesign",
      "health", "homeeconomics", "homeroom", "journalism", "literature", "nutrition", "orchestra", "painting", "physics", "pottery",
      "precalculus", "psychology", "recess", "religion", "sculpture", "shop", "sociology", "spanish", "spelling", "statistics",
      "studyhall", "theater", "trigonometry", "webdesign", "yearbook"
    ],
    [
      "accounting", "anatomy", "anthropology", "archaeology", "astronomy", "botany", "business", "debate", "environmentalscience", "forensics",
      "geology", "latin", "linguistics", "mediastudies", "meteorology", "microbiology", "oceanography", "pharmacology", "photography", "publichealth",
      "religiousstudies", "robotics", "woodshop", "zoology"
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
      "carpals", "cervical", "clavicle", "cranium", "hipbone", "jaw", "jawbone", "lumbar", "mandible", "metacarpals",
      "metatarsals", "nasalbone", "pelvis", "phalanx", "radius", "scapula", "sternum", "tarsals", "thoracic", "ulna",
      "vertebra"
    ],
    [
      "atlas", "axis", "calcaneus", "cuboid", "ethmoid", "falserib", "floatingrib", "frontal", "hyoid", "ilium",
      "incus", "ischium", "lacrimal", "malleus", "manubrium", "maxilla", "metacarpal", "metatarsal", "navicular", "occipital",
      "occipitalbone", "parietal", "parietalbone", "phalanges", "pubis", "sacrum", "scaphoid", "sphenoid", "stapes", "talus",
      "temporal", "temporalbone", "truerib", "zygomatic"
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
      "afghanistan", "indonesia", "iran", "iraq", "israel", "pakistan", "palestine", "philippines", "saudiarabia", "taiwan",
      "thailand", "turkey", "vietnam"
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
      "angola", "benin", "botswana", "burkinafaso", "burundi", "caboverde", "cameroon", "centralafricanrepublic", "chad", "comoros",
      "cotedivoire", "djibouti", "equatorialguinea", "eritrea", "eswatini", "gabon", "gambia", "guinea", "guineabissau", "lesotho",
      "liberia", "malawi", "mali", "mauritania", "mauritius", "mozambique", "namibia", "niger", "republicofthecongo", "rwanda",
      "senegal", "seychelles", "sierraleone", "southsudan", "togo", "zambia"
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
      "baldur", "freya", "freyr", "frigg", "heimdall", "hel", "mjolnir", "sif", "sleipnir", "tyr",
      "valkyrie", "valkyries", "yggdrasil"
    ],
    [
      "aegir", "angrboda", "bragi", "forseti", "gungnir", "hermod", "hodr", "huginn", "idun", "magni",
      "mani", "mimir", "modi", "muninn", "nanna", "nidhogg", "njord", "norns", "ran", "ratatoskr",
      "sigyn", "skadi", "sol", "surtr", "svadilfari", "ullr", "vali", "vidar", "ymir"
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
      "acdc", "aerosmith", "aespa", "aha", "aliceinchains", "arcticmonkeys", "babymonster", "backstreetboys", "beegees", "bigbang",
      "blondie", "bonjovi", "boston", "chicago", "coldplay", "creedenceclearwaterrevival", "defleppard", "depechemode", "destinyschild", "duranduran",
      "eagles", "earthwindandfire", "enhypen", "exo", "falloutboy", "fleetwoodmac", "foofighters", "foreigner", "fun", "girlsgeneration",
      "greenday", "gunsnroses", "heart", "ive", "journey", "joydivision", "judaspriest", "kansas", "kingsofleon", "kiss",
      "korn", "linkinpark", "lynyrdskynyrd", "maroon5", "motleycrue", "motorhead", "mumfordandsons", "muse", "mychemicalromance", "newjeans",
      "neworder", "nodoubt", "nsync", "oasis", "onedirection", "panicatthedisco", "pantera", "pearljam", "pixies", "poison",
      "radiohead", "rageagainstthemachine", "ramones", "redhotchilipeppers", "rem", "scorpions", "sexpistols", "shinee", "slayer", "soundgarden",
      "spicegirls", "straykids", "styx", "sublime", "tearsforfears", "thebeachboys", "thechainsmokers", "theclash", "thedoors", "thejackson5",
      "thejonasbrothers", "thelumineers", "themonkees", "theoffspring", "thepolice", "thesupremes", "thewhitestripes", "thewho", "tlc", "tool",
      "toto", "twentyonepilots", "twice", "twistedsister", "txt", "u2", "vanhalen", "walkthemoon", "wham", "zztop"
    ],
    [
      "abba", "anthrax", "ateez", "blacksabbath", "blink182", "blur", "cheaptrick", "cocteautwins", "daftpunk", "deeppurple",
      "evanescence", "genesis", "gorillaz", "incubus", "ironmaiden", "koolandthegang", "lesserafim", "megadeth", "mgmt", "neutralmilkhotel",
      "paramore", "passenger", "phoenix", "pulp", "quietriot", "redvelvet", "reospeedwagon", "rush", "seventeen", "slipknot",
      "slowdive", "suede", "systemofadown", "tameimpala", "the1975", "thebangles", "theblackkeys", "thecranberries", "thecure", "thegogos",
      "thekillers", "thepretenders", "thesmiths", "thestoneroses", "thestrokes", "thetemptations", "vampireweekend", "weezer", "whitesnake", "wondergirls",
      "yes"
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
      "aladdin", "antonio", "ariel", "aurora", "bagheera", "baloo", "bambi", "belle", "boo", "bopeep",
      "bruce", "bullseye", "buzzlightyear", "camilo", "captainhook", "carlfredricksen", "chiefbogo", "chip", "cinderella", "coco",
      "cruelladevil", "crush", "dante", "dochudson", "dolores", "dory", "drfacilier", "dug", "dumbo", "eric",
      "esmeralda", "eve", "fixitfelix", "flash", "flower", "flynnrider", "forky", "frollo", "geppetto", "gill",
      "hades", "hamm", "hans", "hector", "hercules", "isabela", "jafar", "jane", "jasmine", "jessie",
      "jiminycricket", "kaa", "kevin", "kinglouie", "kristoff", "lady", "lightningmcqueen", "linguini", "lotso", "luisa",
      "maleficent", "marlin", "marshmallow", "mater", "maximus", "megara", "merida", "miguel", "mikewazowski", "moana",
      "mothergothel", "mowgli", "mrpotatohead", "mrspotatohead", "mufasa", "mulan", "nala", "nemo", "olaf", "pascal",
      "peterpan", "ping", "pinocchio", "po", "pocahontas", "princecharming", "princephillip", "pua", "pumbaa", "quasimodo",
      "queenofhearts", "rafiki", "rajah", "randall", "rapunzel", "remy", "rex", "russell", "sally", "shang",
      "sherekhan", "slinky", "snowwhite", "sully", "sultan", "sven", "tamatoa", "tarzan", "thebeast", "thumper",
      "tiana", "timon", "tinkerbell", "tramp", "ursula", "walle", "wendy", "whiterabbit", "woody", "zazu"
    ],
    [
      "abu", "alice", "archimedes", "baymax", "bruno", "cheshirecat", "clopin", "cogsworth", "flounder", "gaston",
      "heihei", "hiro", "iago", "judyhopps", "kronk", "kuzco", "lilo", "lumiere", "madammim", "madhatter",
      "maui", "merlin", "mirabel", "mrspotts", "mushu", "nickwilde", "ralph", "robinhood", "sebastian", "tefiti",
      "vanellope", "yzma"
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
      "aerith", "aloy", "alphys", "alyxvance", "amyrose", "asgore", "ash", "bigthecat", "blue", "bowserjr",
      "bulbasaur", "callie", "captainfalcon", "chara", "charizard", "chunli", "cloudstrife", "crankykong", "crashbandicoot", "cream",
      "cuphead", "daisy", "darkpit", "daxter", "diddykong", "dixiekong", "doomguy", "doomslayer", "dreggman", "dva",
      "eevee", "falco", "flowey", "franklinclinton", "funkykong", "ganondorf", "geralt", "goomba", "greninja", "iceclimbers",
      "inkling", "isabelle", "ivysaur", "jak", "jigglypuff", "kingboo", "kingkrool", "kkslider", "knuckles", "koopatroopa",
      "kratos", "laracroft", "littlemac", "lucario", "lucas", "lucina", "marina", "masterchief", "megaman", "metalsonic",
      "mettaton", "mewtwo", "michaeldesanta", "mrgameandwatch", "mugman", "napstablook", "nathandrake", "palutena", "piranhaplant", "pit",
      "rayman", "red", "rob", "robin", "rosalina", "rougethebat", "roy", "ryu", "samus", "sans",
      "scorpion", "shadowthehedgehog", "shyguy", "silver", "slycooper", "solidsnake", "sora", "squirtle", "subzero", "sully",
      "tails", "toad", "tomnook", "toriel", "trevorphilips", "undyne", "villager", "waluigi", "wario", "wheatley",
      "yoshi"
    ],
    [
      "2b", "agent3", "agent47", "altair", "arthurmorgan", "banjo", "bayonetta", "bentley", "birdo", "boo",
      "byleth", "carmelita", "chell", "chloefrazer", "ciri", "clank", "dandelion", "drybones", "elenafisher", "ellie",
      "epona", "ezio", "foxmccloud", "frisk", "glados", "globox", "gordonfreeman", "goromajima", "hollowknight", "hornet",
      "ike", "joel", "johnmarston", "kamek", "kazooie", "kazumakiryu", "kingdedede", "madeline", "makotonijima", "marth",
      "metaknight", "murray", "navi", "ness", "olimar", "ori", "papyrus", "pauline", "peppy", "ratchet",
      "sackboy", "sephiroth", "shantae", "shovelknight", "shulk", "slippy", "sparx", "spyro", "tifa", "toadette",
      "triss", "vesemir", "yennefer"
    ]
  ],
  // Name a bird
  73: [
    [
      "chicken", "crow", "duck", "eagle", "goose", "hawk", "owl", "parrot", "penguin", "pigeon",
      "robin", "sparrow", "swan", "turkey"
    ],
    [
      "dodo", "kakapo", "kiwi", "ostrich", "shoebill"
    ],
    [
      "baldeagle", "barnowl", "blackbird", "bluebird", "bluejay", "budgie", "canadagoose", "canary", "cardinal", "catbird",
      "chickadee", "cowbird", "crane", "cuckoo", "dove", "egret", "emu", "falcon", "finch", "flamingo",
      "goldeneagle", "goldfinch", "grackle", "greathornedowl", "gull", "heron", "hummingbird", "lark", "lovebird", "magpie",
      "mallard", "meadowlark", "mourningdove", "nuthatch", "oriole", "partridge", "peacock", "peafowl", "pelican", "peregrinefalcon",
      "raven", "redtailedhawk", "roadrunner", "sandhillcrane", "seagull", "snowyowl", "stork", "swift", "tern", "thrush",
      "vulture", "warbler", "whippoorwill", "whoopingcrane", "woodduck", "woodpecker", "wren"
    ],
    [
      "africangrey", "albatross", "beeeater", "birdofparadise", "bittern", "booby", "bowerbird", "cassowary", "cockatiel", "cockatoo",
      "condor", "conure", "coot", "cormorant", "crownedcrane", "eclectus", "frigatebird", "galah", "gannet", "greatauk",
      "grebe", "grouse", "guillemot", "harrier", "hoatzin", "hoopoe", "hornbill", "ibis", "jabiru", "kaka",
      "kea", "kestrel", "killdeer", "kingfisher", "kite", "kookaburra", "loon", "lorikeet", "lyrebird", "macaw",
      "marabou", "mockingbird", "monarch", "moorhen", "nightingale", "nightjar", "osprey", "parakeet", "passengerpigeon", "pheasant",
      "plover", "puffin", "quail", "quetzal", "rail", "razorbill", "rhea", "sandpiper", "scarletibis", "secretarybird",
      "skimmer", "snipe", "spoonbill", "starling", "swallow", "tanager", "toucan", "trogon", "woodcock"
    ]
  ],
  // Name a sea creature
  74: [
    [
      "crab", "dolphin", "jellyfish", "lobster", "octopus", "seaturtle", "shark", "starfish", "whale"
    ],
    [
      "anglerfish", "blobfish", "narwhal"
    ],
    [
      "angelfish", "barnacle", "barracuda", "bass", "belugawhale", "blowfish", "bluecrab", "bottlenosedolphin", "bullshark", "carp",
      "catfish", "clam", "clownfish", "cod", "conch", "coral", "crawfish", "crayfish", "dungenesscrab", "eel",
      "elephantseal", "fiddlercrab", "flounder", "furseal", "goldfish", "graywhale", "greatwhiteshark", "greenseaturtle", "grouper", "haddock",
      "halibut", "harborseal", "hermitcrab", "herring", "horseshoecrab", "humpbackwhale", "kingcrab", "koi", "leatherbackturtle", "leopardseal",
      "lionfish", "loggerheadturtle", "mackerel", "mahimahi", "manatee", "morayeel", "mussel", "orca", "otter", "oyster",
      "parrotfish", "penguin", "perch", "pike", "piranha", "porpoise", "prawn", "pufferfish", "salmon", "sanddollar",
      "scallop", "seaanemone", "seahorse", "seal", "sealion", "seaotter", "seasnake", "seasponge", "seastar", "seaurchin",
      "shrimp", "snail", "snapper", "sole", "spermwhale", "sponge", "squid", "stingray", "sunfish", "surgeonfish",
      "swordfish", "tigershark", "tilapia", "trout", "walrus"
    ],
    [
      "anchovy", "beluga", "blueringedoctopus", "bluewhale", "boxfish", "boxjellyfish", "butterflyfish", "coconutcrab", "coelacanth", "colossalsquid",
      "cookiecuttershark", "cuttlefish", "dugong", "electriceel", "frilledshark", "giantclam", "giantisopod", "giantpacificoctopus", "giantsquid", "goblinshark",
      "hammerheadshark", "hawksbillturtle", "krill", "langoustine", "leafyseadragon", "mantaray", "marineiguana", "marlin", "molamola", "moonjelly",
      "nautilus", "nudibranch", "oarfish", "portuguesemanowar", "sailfish", "sardine", "seaangel", "seacucumber", "seahare", "seanettle",
      "seapen", "seaslug", "siphonophore", "skate", "spidercrab", "stonefish", "triggerfish", "tuna", "weedyseadragon", "whaleshark"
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
      "bedbug", "botfly", "bumblebee", "carpenterant", "carpenterbee", "carpetbeetle", "caterpillar", "centipede", "cockroach", "damselfly",
      "dragonfly", "earwig", "fireant", "firefly", "flea", "fruitfly", "gnat", "gypsymoth", "honeybee", "hornet",
      "horsefly", "housefly", "locust", "lunamoth", "mealworm", "monarch", "monarchbutterfly", "moth", "muddauber", "paperwasp",
      "shieldbug", "stinkbug", "swallowtail", "termite", "tick", "walkingstick", "wasp", "waterboatman", "worm", "yellowjacket"
    ],
    [
      "antlion", "aphid", "argentineant", "armyant", "assassinbug", "atlasmoth", "boxelderbug", "bulletant", "caddisfly", "cecropiamoth",
      "cicada", "cicadakiller", "dobsonfly", "dungbeetle", "emperormoth", "figwasp", "firebrat", "fishfly", "gallwasp", "giantwaterbug",
      "giantweta", "harvesterant", "hawkmoth", "hummingbirdmoth", "ichneumonwasp", "jewelbeetle", "katydid", "kissingbug", "lacewing", "lanternfly",
      "leafcutterant", "leafhopper", "leafinsect", "mayfly", "mealybug", "milkweedbug", "morpho", "mourningcloak", "paintedlady", "pavementant",
      "pharaohant", "polyphemusmoth", "redadmiral", "rhinocerosbeetle", "sawfly", "scarab", "silverfish", "springtail", "stagbeetle", "stonefly",
      "trapjawant", "velvetant", "viceroy", "waterstrider", "weaverant", "weevil", "whitefly"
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
      "anaconda", "ballpython", "blackmamba", "bluetonguedskink", "boaconstrictor", "burmesepython", "chameleon", "cobra", "cornsnake", "crestedgecko",
      "diamondback", "firesalamander", "frilledlizard", "gecko", "gilamonster", "greenanaconda", "greenanole", "greeniguana", "greenseaturtle", "greentreepython",
      "hognosesnake", "hornedlizard", "hornedtoad", "housegecko", "iguana", "kingsnake", "marineiguana", "milksnake", "newt", "paintedturtle",
      "pitviper", "python", "ratsnake", "rattlesnake", "reticulatedpython", "salamander", "seasnake", "seaturtle", "sidewinder", "tadpole",
      "timberrattlesnake", "tortoise", "treefrog", "viper"
    ],
    [
      "agama", "anole", "argentinetegu", "basilisk", "beadedlizard", "beardeddragon", "boomslang", "boxturtle", "brownsnake", "bullfrog",
      "bullsnake", "caiman", "carpetpython", "chuckwalla", "collaredlizard", "copperhead", "coralsnake", "cottonmouth", "daygecko", "deathadder",
      "desertiguana", "draco", "eyelashviper", "fencelizard", "flyingdragon", "gaboonviper", "gartersnake", "gharial", "glasslizard", "gophersnake",
      "greenmamba", "indigosnake", "inlandtaipan", "jacksonschameleon", "jesuslizard", "kingcobra", "krait", "leglesslizard", "leopardgecko", "moloch",
      "monitorlizard", "nilemonitor", "olm", "pantherchameleon", "poisondartfrog", "puffadder", "racer", "redearedslider", "rhinocerosiguana", "ribbonsnake",
      "savannahmonitor", "skink", "slowworm", "snappingturtle", "taipan", "tegu", "thornydevil", "tigersnake", "tokaygecko", "tuatara",
      "uromastyx", "veiledchameleon", "vinesnake", "watermonitor", "watersnake", "whipsnake"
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
      "apron", "bandana", "bathrobe", "beanie", "belt", "bermudashorts", "bikini", "blazer", "blouse", "boardshorts",
      "bomberjacket", "bowtie", "boxers", "bra", "briefs", "cap", "capris", "cardigan", "cargopants", "chinos",
      "coveralls", "croptop", "denimjacket", "earmuffs", "flannel", "fleece", "gloves", "gown", "headband", "henley",
      "jersey", "joggers", "khakis", "labcoat", "leatherjacket", "leggings", "mittens", "nightgown", "onesie", "overalls",
      "pajamas", "pantyhose", "peacoat", "polo", "pullover", "raincoat", "robe", "sarong", "scarf", "scrubs",
      "shawl", "stockings", "suit", "sundress", "suspenders", "sweatpants", "swimsuit", "swimtrunks", "tanktop", "thong",
      "tie", "tights", "trenchcoat", "tunic", "turtleneck", "tutu", "uniform", "vest", "wetsuit", "wrap"
    ],
    [
      "abaya", "anorak", "aodai", "bodysuit", "bolero", "camisole", "cape", "cassock", "cheongsam", "churidar",
      "cloak", "codpiece", "cravat", "culottes", "cummerbund", "dashiki", "dhoti", "dirndl", "doublet", "hanbok",
      "hanfu", "jumpsuit", "kaftan", "kebaya", "kilt", "kimono", "lederhosen", "lehenga", "leotard", "lungi",
      "parka", "qipao", "romper", "salwarkameez", "sari", "shalwarkameez", "thobe", "tuxedo", "windbreaker", "yukata"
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
      "adidas", "airforce1", "airmax", "allbirds", "ankleboots", "asics", "balletslippers", "basketballshoe", "birkenstocks", "bowlingshoes",
      "brooks", "chacos", "cleats", "converse", "cowboyboots", "danceshoes", "docmartens", "galoshes", "gladiatorsandals", "golfshoes",
      "heydudes", "highheels", "hokas", "jazzshoes", "jellyshoes", "jordans", "keds", "kneehighboots", "loafers", "maryjanes",
      "moccasins", "newbalance", "nike", "onrunning", "oxford", "oxfords", "platforms", "pointeshoes", "puma", "pumps",
      "rainboots", "reebok", "ridingboots", "runningshoes", "saucony", "skechers", "sliders", "slides", "snowboots", "spikes",
      "steeltoeboots", "tapshoes", "tennisshoe", "teva", "thighhighboots", "timberland", "toms", "uggboots", "vans", "waders",
      "watershoes", "wedges", "workboots", "yeezy"
    ],
    [
      "aquasocks", "balletflats", "boatshoes", "brogues", "chelseaboots", "chukkaboots", "combatboots", "derby", "desertboots", "espadrilles",
      "geta", "hikingboots", "huaraches", "juttis", "kittenheels", "mojaris", "monkstrap", "mules", "stilettos", "tabiboots",
      "zori"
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
      "bandana", "bowlerhat", "buckethat", "captainshat", "chefhat", "conehat", "conicalhat", "coonskincap", "crown", "deerstalker",
      "derby", "doorag", "duncecap", "durag", "earflaphat", "flatcap", "floppyhat", "graduationcap", "hairnet", "headband",
      "headscarf", "helmet", "hijab", "hood", "jesterhat", "kippah", "mortarboard", "newsboycap", "nightcap", "panamahat",
      "partyhat", "piratehat", "pompomhat", "propellerbeanie", "sailorhat", "santahat", "sherlockhat", "showercap", "skimask", "skullcap",
      "snapback", "stetson", "stockingcap", "strawhat", "sunhat", "sweatband", "swimcap", "tengallonhat", "tiara", "trapperhat",
      "truckerhat", "visor", "watchcap", "witchhat", "yarmulke"
    ],
    [
      "balaclava", "balmoral", "bearskin", "bicorne", "boater", "bolerohat", "bonnet", "booniehat", "busby", "campaignhat",
      "circlet", "cloche", "coronet", "dastar", "diadem", "fascinator", "fez", "glengarry", "hardhat", "homburg",
      "keffiyeh", "kepi", "kufi", "laurelwreath", "mobcap", "pillboxhat", "pithhelmet", "porkpiehat", "safarihat", "shako",
      "smokeybearhat", "tamoshanter", "toboggan", "toque", "tricorn", "trilby", "tuque", "turban", "ushanka"
    ]
  ],
  // Name a body part
  80: [
    [
      "arm", "back", "chest", "ear", "elbow", "eye", "face", "finger", "fingernail", "foot",
      "hand", "head", "knee", "leg", "mouth", "neck", "nose", "rib", "shoulder", "skull",
      "spine", "stomach", "throat", "toe", "toenail", "waist"
    ],
    [
      "appendix", "bellybutton"
    ],
    [
      "abs", "alveolus", "ankle", "aorta", "arch", "armpit", "artery", "atrium", "balloffoot", "bicep",
      "bone", "brain", "bronchus", "buttocks", "calf", "cartilage", "cheek", "chin", "coccyx", "collarbone",
      "cuticle", "delts", "eardrum", "earlobe", "eyebrow", "eyelash", "eyelid", "femur", "fibula", "forearm",
      "forehead", "glute", "groin", "gums", "hair", "hamstring", "heart", "heel", "hip", "humerus",
      "instep", "intestine", "jaw", "kidney", "kneecap", "knuckle", "larynx", "lats", "ligament", "lip",
      "liver", "lung", "muscle", "nape", "nerve", "nostril", "palm", "pecs", "pelvis", "quad",
      "radius", "scalp", "septum", "shin", "shoulderblade", "sinus", "skin", "sole", "tailbone", "temple",
      "tendon", "thigh", "thumb", "tibia", "tongue", "tonsil", "tooth", "traps", "tricep", "ulna",
      "uvula", "vein", "venacava", "ventricle", "vertebra", "webbing", "windpipe", "wrist"
    ],
    [
      "achillestendon", "adenoid", "aorticvalve", "bladder", "bronchiole", "clavicle", "colon", "columella", "cornea", "diaphragm",
      "duodenum", "epiglottis", "esophagus", "gallbladder", "glottis", "hallux", "ileum", "iris", "jejunum", "lunula",
      "mitralvalve", "opticnerve", "pancreas", "patella", "pericardium", "pharynx", "philtrum", "pleura", "pollex", "pupil",
      "rectum", "retina", "scapula", "spleen", "sternum", "trachea"
    ]
  ],
  // Name a job or profession
  81: [
    [
      "builder", "busdriver", "cashier", "chef", "cleaner", "dentist", "doctor", "engineer", "farmer", "firefighter",
      "lawyer", "mailman", "nurse", "pilot", "policeofficer", "postalworker", "teacher", "waiter"
    ],
    [
      "astronaut"
    ],
    [
      "accountant", "actor", "airtrafficcontroller", "anesthesiologist", "archaeologist", "architect", "artist", "astronomer", "athlete", "author",
      "bailiff", "baker", "banker", "barber", "barista", "bartender", "botanist", "bouncer", "bricklayer", "butcher",
      "captain", "cardiologist", "carpenter", "ceo", "chemicalengineer", "chemist", "chiropractor", "clown", "coach", "comedian",
      "communityhealthworker", "constructionworker", "counselor", "custodian", "dancer", "dataanalyst", "deliverydriver", "dermatologist", "designer", "detective",
      "developer", "driver", "editor", "electricalengineer", "electrician", "esthetician", "fashiondesigner", "fisher", "fisherman", "flightattendant",
      "garbagecollector", "gardener", "glassblower", "hairdresser", "herbalist", "hygienist", "insuranceagent", "janitor", "jeweler", "journalist",
      "judge", "juggler", "landscaper", "librarian", "lifeguard", "magician", "makeupartist", "manager", "marinebiologist", "mason",
      "massagetherapist", "mechanic", "mechanicalengineer", "midwife", "miner", "model", "musician", "nailtechnician", "neurologist", "notary",
      "ophthalmologist", "painter", "paramedic", "parkranger", "pediatrician", "personaltrainer", "pharmacist", "photographer", "physicist", "plumber",
      "potter", "professor", "programmer", "prosecutor", "psychiatrist", "psychologist", "rancher", "realestateagent", "realtor", "receptionist",
      "referee", "reporter", "sailor", "salesperson", "scientist", "seamstress", "secretary", "securityguard", "server", "singer",
      "socialworker", "softwaredeveloper", "softwareengineer", "soldier", "spy", "stockbroker", "stylist", "surgeon", "therapist", "trader",
      "trainer", "truckdriver", "tutor", "umpire", "vet", "weaver", "writer", "zookeeper"
    ],
    [
      "actuary", "anthropologist", "audiologist", "beekeeper", "biologist", "blacksmith", "cartographer", "coroner", "economist", "embalmer",
      "entomologist", "farrier", "florist", "forensicscientist", "geologist", "graphicdesigner", "hydrologist", "interpreter", "landscapearchitect", "linguist",
      "locksmith", "luthier", "machinist", "mathematician", "medicalexaminer", "occupationaltherapist", "optometrist", "orthodontist", "paralegal", "patentattorney",
      "phlebotomist", "podiatrist", "prosthetist", "radiographer", "radiologist", "roofer", "seismologist", "sonographer", "surveyor", "tailor",
      "translator", "urbanplanner", "welder"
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
      "arborday", "autumnequinox", "blackfriday", "carnival", "chinesenewyear", "christmaseve", "columbusday", "cybermonday", "diadelosmuertos", "diwali",
      "earthday", "eid", "eidaladha", "eidalfitr", "electionday", "fathersday", "fattuesday", "flagday", "fridaythe13th", "hanukkah",
      "inaugurationday", "juneteenth", "kwanzaa", "laborday", "leapday", "lent", "lunarnewyear", "mardigras", "martinlutherkingday", "memorialday",
      "mlkday", "mothersday", "patriotsday", "pearlharborday", "piday", "presidentsday", "springbreak", "springequinox", "starwarsday", "stpatricksday",
      "summersolstice", "superbowlsunday", "taxday", "veteransday", "wintersolstice"
    ],
    [
      "advent", "allsaintsday", "allsoulsday", "anzacday", "armisticeday", "ascensionday", "ashwednesday", "australiaday", "bastilleday", "bonfirenight",
      "boxingday", "burnsnight", "canadaday", "chuseok", "cincodemayo", "constitutionday", "dayofthedead", "dragonboatfestival", "epiphany", "goldenweek",
      "goodfriday", "guyfawkesnight", "holi", "lanternfestival", "mayday", "midautumnfestival", "midsummer", "navratri", "nowruz", "obon",
      "oktoberfest", "palmsunday", "passover", "pentecost", "purim", "qingming", "rakshabandhan", "ramadan", "remembranceday", "roshhashanah",
      "saintgeorgesday", "saintnicholasday", "samhain", "seollal", "songkran", "sukkot", "tanabata", "tet", "threekingsday", "vesak",
      "victoriaday", "yomkippur", "yule"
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
      "adjustablewrench", "ballpeenhammer", "blowtorch", "boltcutters", "chalkline", "channellocks", "chisel", "circularsaw", "clamp", "clawhammer",
      "cordlessdrill", "drillpress", "ducttape", "electricaltape", "file", "fishingnet", "flatheadscrewdriver", "gluegun", "hacksaw", "hammerdrill",
      "handsaw", "harpoon", "heatgun", "hoe", "jigsaw", "knife", "ladder", "laserlevel", "level", "loom",
      "machete", "mallet", "monkeywrench", "mortarandpestle", "multimeter", "nailgun", "nails", "needlenosepliers", "paintbrush", "painterstape",
      "paintroller", "phillipsscrewdriver", "pickaxe", "pipewrench", "planer", "powerdrill", "ratchet", "router", "ruler", "sandpaper",
      "scissors", "screws", "scythe", "sickle", "sledgehammer", "socketwrench", "solderingiron", "spade", "square", "staplegun",
      "studfinder", "tablesaw", "tapemeasure", "trowel", "utilityknife", "visegrips", "voltagetester", "welder", "wirecutters", "wirestrippers",
      "woodchisel", "xactoknife", "ziptie"
    ],
    [
      "adze", "anglegrinder", "awl", "bandsaw", "beltsander", "benchgrinder", "caliper", "centerpunch", "combinationsquare", "copingsaw",
      "crowbar", "distaff", "framinghammer", "gouge", "impactdriver", "impactwrench", "jointer", "keyholesaw", "lathe", "micrometer",
      "mitersaw", "nailset", "orbitalsander", "plane", "plumbbob", "pruningsaw", "prybar", "punch", "rasp", "reamer",
      "reciprocatingsaw", "scrollsaw", "speedsquare", "spindle", "spokeshave", "tackhammer", "tinsnips", "torquewrench", "torx", "wreckingbar"
    ]
  ],
  // Name a piece of furniture
  84: [
    [
      "bed", "bedframe", "bookshelf", "cabinet", "chair", "couch", "desk", "deskchair", "diningtable", "dresser",
      "kitchentable", "shelf", "table"
    ],
    [
      "futon", "ottoman"
    ],
    [
      "adirondackchair", "armchair", "barcart", "barstool", "beanbag", "bench", "blanketchest", "bookcase", "bunkbed", "bureau",
      "canopy", "cardtable", "chaiselounge", "chinacabinet", "closet", "coatrack", "coffeetable", "consoletable", "cot", "counterstool",
      "crib", "deckchair", "displaycase", "endtable", "entertainmentcenter", "filecabinet", "foldingchair", "foldingscreen", "foldingtable", "footrest",
      "footstool", "fourposterbed", "hammock", "hatstand", "headboard", "highchair", "lamp", "lawnchair", "loveseat", "mattress",
      "mediaconsole", "mirror", "murphybed", "nightstand", "officechair", "pew", "picnictable", "platformbed", "recliner", "roomdivider",
      "rug", "screen", "sectional", "shoerack", "sidetable", "sleighbed", "sofabed", "stool", "throne", "toychest",
      "trunk", "tvstand", "umbrellastand", "wardrobe"
    ],
    [
      "armoire", "buffet", "canape", "chaiselongue", "chesterfield", "credenza", "curiocabinet", "davenport", "daybed", "divan",
      "faintingcouch", "filingcabinet", "hassock", "highboy", "hopechest", "hutch", "kotatsu", "lowboy", "pouf", "rockingchair",
      "shoji", "sideboard", "tallboy", "tansu", "tatami", "tuffet", "vanity"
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
      "aluminumfoil", "apron", "bakingsheet", "blender", "bottleopener", "cakepan", "canopener", "carafe", "casseroledish", "castironskillet",
      "champagneflute", "coaster", "coffeegrinder", "coffeemaker", "colander", "cookbook", "cookiesheet", "corkscrew", "crockpot", "cuttingboard",
      "dishrack", "dishsoap", "dishtowel", "dishwasher", "freezer", "frenchpress", "fryingpan", "garlicpress", "grater", "handmixer",
      "instantpot", "kettle", "ladle", "loafpan", "lunchbox", "measuringcup", "measuringspoons", "mixingbowl", "muffintin", "mug",
      "napkins", "ovenmitt", "paninipress", "papertowels", "parchmentpaper", "peeler", "peppermill", "piedish", "pintglass", "pitcher",
      "pizzacutter", "pizzastone", "placemat", "plasticwrap", "potatomasher", "potholder", "roastingpan", "rollingpin", "saltshaker", "saucepan",
      "saucer", "shotglass", "sink", "skillet", "spicerack", "sponge", "stockpot", "strainer", "tablecloth", "teacup",
      "teakettle", "teapot", "thermos", "tinfoil", "toaster", "toasteroven", "tongs", "trivet", "tumbler", "tupperware",
      "waterbottle", "waxpaper", "whisk", "wineglass", "wok"
    ],
    [
      "bamboosteamer", "benchscraper", "claypot", "comal", "dutchoven", "foodprocessor", "immersionblender", "karahi", "mandoline", "microplane",
      "molcajete", "mortarandpestle", "pastrybrush", "pressurecooker", "ramekin", "ricecooker", "saladspinner", "sieve", "slowcooker", "standmixer",
      "tagine", "tandoor", "thermometer", "tortillapress", "waffleiron", "wokspatula", "zester"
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
      "baconeggandcheese", "baconsandwich", "banhmi", "bbqsandwich", "biscuitsandwich", "breakfastsandwich", "brisketsandwich", "cheeseburger", "cheesesteak", "chickenparmesansub",
      "chickenparmsandwich", "chickensaladsandwich", "chickensandwich", "clubsandwich", "cornedbeefsandwich", "crabroll", "cubansandwich", "cucumbersandwich", "doner", "eggmcmuffin",
      "eggsaladsandwich", "eggsandwich", "falafelsandwich", "filetofish", "fingersandwich", "fishsandwich", "fluffernutter", "friedchickensandwich", "grinder", "gyro",
      "hamandcheese", "hamburger", "hero", "hoagie", "italiansub", "jamsandwich", "jellysandwich", "kebab", "lobsterroll", "montecristo",
      "openfacedsandwich", "pastramisandwich", "pattymelt", "peanutbuttersandwich", "pulledporksandwich", "reuben", "roastbeefsandwich", "roll", "shawarma", "spicychickensandwich",
      "sub", "teasandwich", "tunamelt", "tunasalad", "tunasandwich", "turkeyandcheese", "turkeyclub", "wrap"
    ],
    [
      "arepasandwich", "baconbutty", "bolognasandwich", "cemita", "chipbutty", "choripan", "croquemadame", "croquemonsieur", "cubano", "dagwood",
      "elvissandwich", "frenchdip", "jibarito", "katsusando", "marmitesandwich", "meatballsub", "medianoche", "mortadellasandwich", "mozzarellasandwich", "muffuletta",
      "oysterpoboy", "pambazo", "panini", "pepperonisandwich", "pimentocheesesandwich", "ploughmans", "poboy", "prosciuttosandwich", "salamisandwich", "shrimppoboy",
      "sloppyjoe", "souvlaki", "torta", "vegemitesandwich"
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
      "almonds", "brazilnut", "brazilnuts", "chestnut", "coconut", "englishwalnut", "groundnut", "hazelnut", "hickory", "mixednuts",
      "monkeynut", "peanuts", "pignoli", "pinenut"
    ],
    [
      "acorn", "arecanut", "beechnut", "betelnut", "blackwalnut", "buckeye", "butternut", "candlenut", "cobnut", "gingkonut",
      "ginkgonut", "heartnut", "hickorynut", "horsechestnut", "jordanalmonds", "kolanut", "kukuinut", "lotusseed", "marconaalmond", "pilinut",
      "shagbarkhickory", "sheanut", "tigernut", "waterchestnut"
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
      "bento", "californiaroll", "chickenkatsu", "chirashi", "dragonroll", "ebi", "edamame", "gyoza", "hamachi", "hibachi",
      "ika", "ikura", "inarisushi", "japanesecheesecake", "japanesecurry", "katsu", "katsucurry", "maguro", "maki", "matchaicecream",
      "misoramen", "mochiicecream", "nigiri", "okonomiyaki", "philadelphiaroll", "pocky", "rainbowroll", "rice", "sake", "sashimi",
      "shioramen", "shoyuramen", "soba", "soysauce", "spicytunaroll", "tako", "takoyaki", "tamago", "temaki", "teppanyaki",
      "tobiko", "tofu", "tonkatsu", "tonkotsuramen", "toro", "udon", "unagidon", "uni", "wasabi", "yakiniku",
      "yakitori"
    ],
    [
      "agedashitofu", "amaebi", "anago", "anmitsu", "anpan", "champon", "chawanmushi", "daifuku", "dango", "donburi",
      "dorayaki", "futomaki", "gunkan", "gyudon", "hiyashichuka", "hosomaki", "hotate", "inari", "kaisendon", "kakigori",
      "kani", "karaage", "katsudon", "katsusando", "korokke", "kushikatsu", "kushiyaki", "manju", "matcha", "melonpan",
      "monjayaki", "nabe", "natto", "oden", "odenstew", "omurice", "onsentamago", "oyakodon", "saba", "shabushabu",
      "somen", "sukiyaki", "tai", "taiyaki", "tamagoyaki", "tekkadon", "tendon", "tsukemen", "tsukune", "umeboshi",
      "unadon", "unagi", "uramaki", "yakisoba", "yakisobapan", "yokan"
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
      "aguafresca", "arrozconleche", "arrozrojo", "barbacoa", "birria", "birriatacos", "bunuelos", "carneasada", "carnitas", "chamoy",
      "chilerelleno", "chiliconqueso", "chimichanga", "chorizo", "concha", "empanada", "enchiladas", "fajita", "fajitas", "flauta",
      "frijolesrefritos", "huevosrancheros", "lengua", "machaca", "mangonada", "margarita", "mexicanrice", "mezcal", "migas", "mole",
      "molepoblano", "paleta", "pandemuerto", "pasteldetresleches", "picodegallo", "polloasado", "pozole", "queso", "refriedbeans", "rice",
      "sopadetortilla", "sopapillas", "streetcorn", "tajin", "tamal", "tamale", "tamales", "tamarindo", "taquito", "tequila",
      "tortilla", "tostada", "tresleches"
    ],
    [
      "aguachile", "alpastor", "atole", "cabeza", "campechano", "capirotada", "cemita", "champurrado", "chilaquiles", "chilesennogada",
      "chilesrellenos", "cochinitapibil", "dorilocos", "eloteasado", "enchiladassuizas", "enfrijoladas", "esquites", "flan", "gordita", "gringa",
      "helado", "horchata", "huarache", "huevosdivorciados", "jamaica", "menudo", "michelada", "mollete", "nieve", "paloma",
      "pambazo", "pulque", "raspado", "roscadereyes", "sincronizada", "sopadelima", "sope", "sopes", "suadero", "tepache",
      "tlacoyo", "tlayuda", "torta", "tortaahogada", "tostilocos", "tripas"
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
      "antipasto", "bakedziti", "bolognese", "bruschetta", "cacciatore", "caesarsalad", "calamari", "calamarifritti", "calzone", "cannelloni",
      "cannoli", "caprese", "capresesalad", "chickenalfredo", "chickenmarsala", "chickenparmesan", "chickenpiccata", "eggplantparmesan", "focaccia", "garlicbread",
      "gelato", "gnocchi", "lasagnebolognese", "linguinewithclams", "manicotti", "margheritapizza", "meatballs", "minestrone", "neapolitanpizza", "panini",
      "parmigiana", "pasta", "pastaefagioli", "pastaprimavera", "penneallavodka", "pepperoniroll", "pesto", "piccata", "primavera", "risotto",
      "sausageandpeppers", "shrimpscampi", "sicilianpizza", "spaghettiandmeatballs", "spaghettibolognese", "spaghetticarbonara", "stromboli", "stuffedshells", "tortellini", "tortellinisoup",
      "vealmarsala", "vealparmesan", "weddingsoup", "zuppatoscana"
    ],
    [
      "affogato", "aglioeolio", "agnolotti", "amatriciana", "arancini", "bisteccafiorentina", "braciole", "burrataandtomato", "cacioepepe", "carpaccio",
      "crostini", "frittomisto", "gnocchiallasorrentina", "grandmapie", "insalatamista", "involtini", "ossobuco", "pannacotta", "panzanella", "pappaalpomodoro",
      "pastaallagricia", "pastaallanorma", "pastaalpesto", "pastaamatriciana", "pastafazool", "pastaputtanesca", "pennearrabbiata", "pestogenovese", "piadina", "pinsa",
      "polenta", "polpette", "porchetta", "prosciuttoandmelon", "puttanesca", "ribollita", "romanapizza", "saltimbocca", "spaghettiaglioeolio", "spaghettiallevongole",
      "stracciatella", "suppli", "tortellinienbrodo", "vitellotonnato"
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
      "adobo", "banhmi", "bao", "baobuns", "beefandbroccoli", "bibimbap", "bulgogi", "butterchicken", "chickentikkamasala", "chopsuey",
      "chowfun", "crabrangoon", "curry", "dimsum", "eggdropsoup", "eggfooyoung", "eggrolls", "eggtart", "generaltsoschicken", "greencurry",
      "hotandsoursoup", "hotpot", "katsucurry", "kimchi", "kimchifriedrice", "kungpaochicken", "lumpia", "mandu", "mangopudding", "mapotofu",
      "massamancurry", "mooncake", "mooshupork", "naan", "padseeew", "pancit", "pekingduck", "pho", "potstickers", "redcurry",
      "roastduck", "roastpork", "samosa", "scallionpancake", "scallionpancakes", "sesamechicken", "soymilk", "springrolls", "steamedbuns", "sweetandsourchicken",
      "sweetandsourpork", "tandoorichicken", "tikkamasala", "wontons", "wontonsoup", "yakisoba"
    ],
    [
      "baozi", "biangbiangnoodles", "biryani", "blackbeansauce", "centuryegg", "charsiu", "charsiubao", "cheungfun", "congee", "congyoubing",
      "dal", "dandanmian", "dandannoodles", "dongpopork", "dosa", "douhua", "drunkenchicken", "fishfragrantpork", "garliceggplant", "gimbap",
      "guotie", "hainanesechickenrice", "hargow", "idli", "japchae", "jianbing", "jiaozi", "jook", "laksa", "lanzhoubeefnoodles",
      "lionsheadmeatballs", "malatang", "malaxiangguo", "mantou", "nasigoreng", "palakpaneer", "rendang", "saltandpeppersquid", "satay", "shengjianbao",
      "sisig", "siumai", "somtam", "sweetandsourfish", "tangyuan", "teaegg", "tofupudding", "tomyum", "tteokbokki", "turnipcake",
      "twicecookedpork", "whitecutchicken", "xiaolongbao", "youtiao", "yuxiangeggplant", "zhajiangmian"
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
      "a1", "adobo", "alfredo", "alfredosauce", "applecidervinegar", "balsamicglaze", "balsamicvinegar", "bluecheesedressing", "bolognese", "buffalosauce",
      "butter", "caesardressing", "chilicrisp", "chilioil", "cholula", "cocktailsauce", "crystalhotsauce", "dijonmustard", "dukes", "enchiladasauce",
      "franksredhot", "garlicaioli", "gravy", "guacamole", "heinz", "hellmanns", "hoisinsauce", "honey", "honeymustard", "horseradish",
      "hothoney", "hummus", "italiandressing", "jam", "jelly", "kewpie", "louisianahotsauce", "maplesyrup", "marinara", "mintsauce",
      "miraclewhip", "miso", "mole", "nachocheese", "oliveoil", "peanutbutter", "pepper", "pesto", "picklerelish", "picodegallo",
      "pizzasauce", "plumsauce", "queso", "redwinevinegar", "relish", "ricevinegar", "russiandressing", "saladdressing", "salsaverde", "salt",
      "sourcream", "spicybrownmustard", "steaksauce", "sugar", "sweetbabyrays", "sweetchilisauce", "syrup", "tabasco", "tacosauce", "tacoseasoning",
      "tapatio", "tartarsauce", "teriyaki", "teriyakisauce", "texaspete", "thousandisland", "tomatosauce", "tzatziki", "valentina", "vinaigrette",
      "vinegar", "vodkasauce", "wasabi", "whitevinegar", "wholegrainmustard", "yellowmustard"
    ],
    [
      "aioli", "arrabbiata", "babaganoush", "bearnaise", "bechamel", "berbere", "chermoula", "chimichurri", "chutney", "doenjang",
      "ducksauce", "englishmustard", "espagnole", "fishsauce", "germanmustard", "gochujang", "harissa", "hoisin", "hollandaise", "kecapmanis",
      "maltvinegar", "mirin", "nuoccham", "oystersauce", "ponzu", "puttanesca", "remoulade", "sambal", "sambaloelek", "sherryvinegar",
      "tahini", "veloute", "zhug"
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
      "americano", "arnoldpalmer", "blacktea", "boba", "brownsugarmilktea", "bubbletea", "cafeaulait", "cafemocha", "caramelmacchiato", "chailatte",
      "chamomile", "coldbrew", "dalgonacoffee", "decaf", "dirtychai", "dripcoffee", "earlgrey", "englishbreakfast", "flatwhite", "frappuccino",
      "frenchpresscoffee", "greentea", "halfandhalf", "herbaltea", "hibiscustea", "icedamericano", "icedlatte", "icedmatcha", "icedtea", "instantcoffee",
      "jasminemilktea", "jasminetea", "lemongingertea", "londonfog", "macchiato", "masalachai", "matchalatte", "milktea", "minttea", "mocha",
      "nitrocoldbrew", "oolongtea", "pepperminttea", "pourover", "psl", "pumpkinspicelatte", "redeye", "suntea", "sweettea", "taromilktea",
      "thaiicedtea", "thaitea", "vanillalatte", "vietnameseicedcoffee"
    ],
    [
      "aeropress", "affogato", "bandung", "bulletproofcoffee", "buttertea", "cafebombon", "cafecito", "cafeconleche", "caffefreddo", "caphesuada",
      "cascara", "colddrip", "cortado", "cubancoffee", "doppio", "eggcoffee", "espressotonic", "frappe", "goldenmilk", "greekcoffee",
      "guayusa", "hojichalatte", "hongkongmilktea", "irishbreakfasttea", "irishcoffee", "ketocoffee", "kombucha", "kopi", "lungo", "mate",
      "mokapotcoffee", "moroccanminttea", "oolong", "percolatorcoffee", "puerh", "ristretto", "rooibos", "tehtarik", "turkishcoffee", "turkishtea",
      "turmericlatte", "vietnamesecoffee", "whitetea", "yerbamate", "yuanyang"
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
      "angelfoodcake", "applecrisp", "applecrumble", "applepie", "appleturnover", "bananacreampie", "bananapudding", "bananasplit", "beignets", "berrycrumble",
      "blackberrycobbler", "blackforestcake", "blueberrypie", "bostoncreampie", "bundtcake", "butterscotchpudding", "candy", "cannoli", "carrotcake", "cherrypie",
      "chocolate", "chocolatecake", "chocolatecreampie", "chocolatemousse", "chocolatepudding", "churros", "cinnamonroll", "cobbler", "coconutcreampie", "coffeecake",
      "creampuff", "custard", "donut", "flan", "float", "frieddough", "friedicecream", "froyo", "frozenyogurt", "fudge",
      "fudgesicle", "funnelcake", "gelato", "germanchocolatecake", "icecreamcake", "icecreamsandwich", "italianice", "keylimepie", "lemoncake", "lemonmeringuepie",
      "macaron", "malt", "milkshake", "mochi", "mousse", "mudpie", "pastry", "peachcobbler", "peachcrisp", "pecanpie",
      "popsicle", "poundcake", "pumpkinpie", "redvelvetcake", "ricepudding", "rootbeerfloat", "shavedice", "sherbet", "snowcone", "sorbet",
      "strawberryshortcake", "sundae", "sweetpotatopie", "tapiocapudding", "vanillacake"
    ],
    [
      "bakedalaska", "baklava", "basbousa", "breadpudding", "creamhorn", "crepe", "eclair", "etonmess", "gulabjamun", "halva",
      "jalebi", "kanafeh", "kheer", "kulfi", "kunafa", "lokum", "loukoum", "malasadas", "millefeuille", "mooncake",
      "napoleon", "pannacotta", "pavlova", "profiteroles", "rasgulla", "shooflypie", "souffle", "stickytoffeepudding", "tresleches", "trifle",
      "zeppole"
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
      "aarondonald", "aaronjudge", "albertpujols", "allysonfelix", "alyraisman", "andymurray", "baberuth", "bobgibson", "brunofernandes", "bukayosaka",
      "caelebdressel", "calripkenjr", "carlosalcaraz", "charlesbarkley", "chrispaul", "christianmccaffrey", "claytonkershaw", "colepalmer", "conormcgregor", "danicapatrick",
      "danmarino", "davidbeckham", "declanrice", "deionsanders", "derekjeter", "derrickhenry", "elimanning", "emmittsmith", "erlinghaaland", "fernandotorres",
      "floydmayweather", "gabbydouglas", "garethbale", "giannisantetokounmpo", "harrykane", "jalenhurts", "jamesharden", "janniksinner", "jimbrown", "jjwatt",
      "joeburrow", "joedimaggio", "johnelway", "jonjones", "joshallen", "justinjefferson", "katieledecky", "kevindurant", "kevingarnett", "khabibnurmagomedov",
      "kylianmbappe", "lamarjackson", "lawrencetaylor", "lewishamilton", "lougehrig", "luissuarez", "lukadoncic", "mannypacquiao", "maradona", "markmcgwire",
      "martinodegaard", "michaelphelps", "mickeymantle", "miguelcabrera", "miketyson", "mohamedsalah", "muhammadali", "naomiosaka", "neymar", "nolanryan",
      "novakdjokovic", "patrickmahomes", "pedromartinez", "pele", "peytonmanning", "philfoden", "philmickelson", "rafaelnadal", "randyjohnson", "randymoss",
      "reggiewhite", "robgronkowski", "robinvanpersie", "rodri", "rogerclemens", "rogerfederer", "rondarousey", "rorymcilroy", "russellwestbrook", "ryanlochte",
      "sammysosa", "saquonbarkley", "scottiescheffler", "shaunwhite", "shoheiohtani", "tonyhawk", "tonyromo", "traviskelce", "trentalexanderarnold", "tycobb",
      "tyreekhill", "venuswilliams", "virgilvandijk", "waynegretzky", "waynerooney"
    ],
    [
      "aaronrodgers", "abbywambach", "alanshearer", "alexmorgan", "alexrodriguez", "alissonbecker", "alleniverson", "arnoldpalmer", "ashleycole", "barrybonds",
      "barrysanders", "bernardosilva", "billrussell", "brettfavre", "brianodriscoll", "carllewis", "cescfabregas", "davidortiz", "dennisbergkamp", "dennisrodman",
      "didierdrogba", "dirknowitzki", "drewbrees", "dwyanewade", "edenhazard", "ederson", "eliudkipchoge", "ericcantona", "faithkipyegon", "fernandoalonso",
      "franklampard", "hankaaron", "ianwright", "ichiro", "jackierobinson", "jacknicklaus", "jamievardy", "jerryrice", "jesseowens", "joemontana",
      "johnterry", "kareemabduljabbar", "katietaylor", "kengriffeyjr", "kevindebruyne", "larrybird", "magicjohnson", "maxverstappen", "meganrapinoe", "miahamm",
      "michaelschumacher", "miketrout", "mofarah", "msdhoni", "nemanjavidic", "ngolokante", "patrickvieira", "paulscholes", "petrcech", "rioferdinand",
      "ronaldinho", "roykeane", "ryangiggs", "sachintendulkar", "sandykoufax", "sergioaguero", "sonheungmin", "stevengerrard", "tedwilliams", "timduncan",
      "viratkohli", "walterpayton", "waydevanniekerk", "williemays", "wiltchamberlain", "xavi", "yayatoure", "zinedinezidane"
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
      "alexanderthegreat", "alfredthegreat", "augustus", "bloodymary", "catherinethegreat", "juliuscaesar", "kingalfred", "kingcharlesii", "kingcharlesiii", "kingdavid",
      "kingedward", "kinggeorge", "kinggeorgeiii", "kinggeorgevi", "kinghenryii", "kinghenryv", "kinghenryvii", "kingjames", "kingjohn", "kinglouis",
      "kinglouisxiv", "kinglouisxv", "kinglouisxvi", "kingrichard", "kingrichardiii", "kingsolomon", "maryqueenofscots", "napoleon", "nero", "peterthegreat",
      "queenanne", "queencamilla", "queencharlotte", "queenelizabethi", "queenelizabethii", "queenmary", "queenmaryi", "queenofhearts", "richardthelionheart", "sunking"
    ],
    [
      "akhenaten", "ashoka", "charlemagne", "cnut", "cyrusthegreat", "darius", "empressmatilda", "frederickthegreat", "genghiskhan", "haileselassie",
      "hatshepsut", "ivantheterrible", "kingcanute", "kingedwardi", "kingedwardvii", "kingedwardviii", "kinggeorgev", "kingharold", "kinglouisix", "kingphilipii",
      "kingstephen", "kingwilliam", "kublaikhan", "ladyjanegrey", "mansamusa", "menelikii", "nefertiti", "queencaroline", "queenjane", "queenmatilda",
      "queennzinga", "ramsesii", "shakazulu", "williamtheconqueror"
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
      "afghanistanwar", "alamo", "americanrevolution", "battleofbullrun", "battleoffortsumter", "battleofhastings", "battleofneworleans", "battleofnormandy", "battleofsaratoga", "battleofshiloh",
      "battleofthealamo", "battleofthebulge", "battleoftrenton", "battleofvicksburg", "battleofwaterloo", "boxerrebellion", "coldwar", "crusades", "dday", "englishcivilwar",
      "francoprussianwar", "frenchandindianwar", "frenchrevolution", "gulfwar", "hundredyearswar", "indianwars", "iraqwar", "kingphilipswar", "mexicanamericanwar", "napoleonicwars",
      "opiumwars", "pearlharbor", "persianwars", "russojapanesewar", "shermansmarch", "spanishamericanwar", "texasrevolution", "trojanwar", "warofindependence", "waroftheroses",
      "waronterror", "warsoftheroses"
    ],
    [
      "battleofagincourt", "battleofantietam", "battleofbritain", "battleofbunkerhill", "battleofcannae", "battleofchancellorsville", "battleofcoldharbor", "battleofelalamein", "battleoffredericksburg", "battleofgallipoli",
      "battleofiwojima", "battleofkursk", "battleoflepanto", "battleoflexingtonandconcord", "battleofmarathon", "battleofmidway", "battleofokinawa", "battleofredcliffs", "battleofsanjacinto", "battleofsekigahara",
      "battleofstalingrad", "battleofthermopylae", "battleofthesomme", "battleofthewilderness", "battleoftours", "battleoftrafalgar", "battleofverdun", "battleofyorktown", "battleofzama", "blackhawkwar",
      "boerwar", "crimeanwar", "gallicwars", "peloponnesianwar", "pequotwar", "punicwars", "seminolewars", "sevenyearswar", "siegeofpetersburg", "thirtyyearswar",
      "waroftheaustriansuccession", "warofthespanishsuccession"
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
      "americangirldoll", "babyalive", "ball", "barbiedreamhouse", "beaniebabies", "beyblade", "bicycle", "blocks", "cabbagepatch", "cabbagepatchkids",
      "carebears", "cupandball", "dollhouse", "dreidel", "easybakeoven", "etchasketch", "fidgetspinner", "fisherprice", "frisbee", "furby",
      "gijoe", "heman", "hotwheelstrack", "jackinthebox", "jacks", "jumprope", "kendama", "kineticsand", "kite", "litebrite",
      "littletikes", "magicthegathering", "magnatiles", "mancala", "marbles", "matchboxcars", "micromachines", "mrpotatohead", "mylittlepony", "nerf",
      "nerfgun", "paperdoll", "paperkite", "playskool", "pokemoncards", "popit", "porcelaindoll", "powerrangers", "ragdoll", "raggedyann",
      "rainbowbrite", "rccar", "remotecontrolcar", "scooter", "skateboard", "slime", "spinningtop", "squishmallows", "starwarsfigures", "strawberryshortcake",
      "stuffedanimal", "supersoaker", "tamagotchi", "teenagemutantninjaturtles", "ticklemeelmo", "tinkertoys", "tonkatruck", "top", "trainset", "transformers",
      "tricycle", "trolldolls", "trolls", "watergun", "woodentop", "yoyo", "yugiohcards"
    ],
    [
      "bopit", "bratz", "diabolo", "erectorset", "knex", "lincolnlogs", "magic8ball", "meccano", "pollypocket", "spirograph",
      "stretcharmstrong", "viewmaster"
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
      "abercrombie", "aerie", "aloyoga", "americaneagle", "anntaylor", "anthropologie", "arcteryx", "armani", "asics", "athleta",
      "bape", "basspro", "bottegaveneta", "brooks", "buckle", "cabelas", "calvinklein", "canadagoose", "carhartt", "celine",
      "champion", "chicos", "columbia", "converse", "diesel", "dolceandgabbana", "duluthtrading", "eddiebauer", "emporioarmani", "express",
      "fabletics", "forever21", "freepeople", "fruitoftheloom", "givenchy", "guess", "gymshark", "hanes", "hm", "hoka",
      "hollister", "hugoboss", "jockey", "landsend", "lanebryant", "lee", "llbean", "loewe", "loft", "madewell",
      "marmot", "newbalance", "northface", "offwhite", "on", "palace", "patagonia", "pendleton", "pink", "primark",
      "puma", "ralphlauren", "reebok", "rei", "rockrevival", "saintlaurent", "salomon", "savagexfenty", "skims", "spanx",
      "supreme", "talbots", "tillys", "timberland", "tommyhilfiger", "torrid", "truereligion", "underarmour", "uniqlo", "urbanoutfitters",
      "valentino", "vans", "victoriassecret", "woolrich", "yvessaintlaurent", "zara", "zumiez"
    ],
    [
      "acnestudios", "aquascutum", "bananarepublic", "barbour", "bata", "batashoes", "bershka", "brooksbrothers", "burberry", "coach",
      "commedesgarcons", "decathlon", "dickies", "dior", "everlane", "fendi", "filson", "hermes", "jcrew", "katespade",
      "lacoste", "mango", "massimodutti", "michaelkors", "moncler", "mountainhardwear", "muji", "outdoorvoices", "oysho", "pacsun",
      "paulsmith", "pullandbear", "reiss", "rickowens", "stoneisland", "stradivarius", "stussy", "sweatybetty", "tedbaker", "versace",
      "vuori", "whitehouseblackmarket", "wrangler"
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
      "amazonprime", "amongus", "applemusic", "appletvplus", "battlenet", "bereal", "clubhouse", "crunchyroll", "disneyplus", "epicgames",
      "facetime", "flickr", "fortnite", "gofundme", "goodreads", "googlemeet", "googleplus", "hangouts", "hbo", "hbomax",
      "houseparty", "hulu", "imdb", "imessage", "kickstarter", "kik", "lemon8", "letterboxd", "linkedin", "medium",
      "messenger", "metacritic", "minecraft", "myspace", "nextdoor", "nintendoswitchonline", "onlyfans", "pandora", "paramountplus", "patreon",
      "peacock", "pinterest", "playstationnetwork", "quora", "roblox", "rottentomatoes", "showtime", "skype", "slack", "starz",
      "steam", "substack", "teams", "telegram", "threads", "tripadvisor", "truthsocial", "tumblr", "twitch", "vine",
      "vsco", "webex", "whatsapp", "xboxlive", "yelp", "yikyak", "zoom"
    ],
    [
      "500px", "acorntv", "amcplus", "baidu", "bilibili", "bluesky", "britbox", "dailymotion", "deezer", "douyin",
      "epix", "eventbrite", "foursquare", "friendster", "gab", "gog", "iqiyi", "itchio", "kakaotalk", "kuaishou",
      "line", "mastodon", "meerkat", "meetup", "mgmplus", "mubi", "naver", "odnoklassniki", "origin", "orkut",
      "parler", "periscope", "plutotv", "qq", "signal", "soundcloud", "tidal", "tubi", "untappd", "uplay",
      "viber", "vk", "wechat", "weibo", "whisper", "youku"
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
      "airplane", "bicycle", "boat", "bus", "car", "helicopter", "motorcycle", "pickuptruck", "schoolbus", "sedan",
      "ship", "train", "truck"
    ],
    [
      "limousine", "submarine"
    ],
    [
      "18wheeler", "aircraftcarrier", "airliner", "ambulance", "armoredcar", "atv", "barge", "battleship", "biplane", "blimp",
      "bulldozer", "bullettrain", "cablecar", "caboose", "camper", "canoe", "cementmixer", "coach", "convertible", "coupe",
      "cruiseship", "deliveryvan", "destroyer", "doubledecker", "drone", "dunebuggy", "electriccar", "ferry", "firetruck", "foodtruck",
      "forklift", "fourwheeler", "freighter", "freighttrain", "garbagetruck", "glider", "gokart", "golfcart", "grader", "hatchback",
      "hearse", "hotairballoon", "houseboat", "hoverboard", "humvee", "hybrid", "icecreamtruck", "jeep", "jet", "jetski",
      "kayak", "locomotive", "mailtruck", "minibus", "minivan", "moped", "motorhome", "movingtruck", "musclecar", "paddleboat",
      "paddywagon", "policecar", "pontoon", "privatejet", "quadbike", "racecar", "raft", "rocket", "rowboat", "rv",
      "sailboat", "scooter", "seaplane", "semitruck", "shuttle", "skateboard", "snowmobile", "snowplow", "spaceship", "spaceshuttle",
      "speedboat", "sportscar", "stationwagon", "steamroller", "steamtrain", "streetcar", "subway", "suv", "tank", "tanker",
      "taxi", "towtruck", "tractor", "trailer", "tricycle", "tugboat", "van", "warship", "yacht", "zeppelin"
    ],
    [
      "airboat", "airportshuttle", "amphibiousvehicle", "armoredtruck", "autorickshaw", "backhoe", "catamaran", "concretepumptruck", "crane", "daladala",
      "dumptruck", "excavator", "funicular", "gondola", "hovercraft", "hydrofoil", "jeepney", "maglev", "matatu", "monorail",
      "rickshaw", "segway", "streetsweeper", "tram", "trimaran", "trolley", "tuktuk", "unicycle"
    ]
  ],
  // Name a type of weather
  106: [
    [
      "clearskies", "cloudy", "fog", "foggy", "heavyrain", "lightrain", "mostlysunny", "partlycloudy", "rain", "snow",
      "storm", "sun", "sunny", "thunderstorm", "windy"
    ],
    [
      "hail", "sleet"
    ],
    [
      "aurora", "balllightning", "balmy", "barometricpressure", "blackice", "blizzard", "blueskies", "breeze", "brisk", "chilly",
      "clear", "cloudburst", "cold", "coldfront", "coldsnap", "crisp", "cyclone", "dew", "dewpoint", "doublerainbow",
      "downpour", "drizzle", "drought", "dustdevil", "elnino", "flashflood", "flood", "flurries", "forecast", "freezingrain",
      "frigid", "frost", "gale", "grayskies", "gust", "haze", "heatindex", "heatlightning", "heatwave", "highpressure",
      "hot", "humid", "humidity", "hurricane", "isolatedshowers", "jetstream", "lakeeffectsnow", "lanina", "lightning", "lowpressure",
      "mild", "mist", "mostlycloudy", "muggy", "noreaster", "northernlights", "overcast", "partlysunny", "pleasant", "polarvortex",
      "rainbow", "rainshowers", "scatteredshowers", "scorching", "smog", "snowflurries", "snowsquall", "sticky", "sunshower", "sweltering",
      "temperate", "temperature", "thunder", "tornado", "tropicaldepression", "tropicalstorm", "typhoon", "warmfront", "wildfiresmoke", "windchill"
    ],
    [
      "bora", "chinook", "derecho", "dogdays", "downburst", "duststorm", "foehn", "freezingfog", "funnelcloud", "graupel",
      "haboob", "harmattan", "hoarfrost", "icestorm", "indiansummer", "microburst", "mistral", "monsoon", "rime", "sandstorm",
      "sheetlightning", "sirocco", "squall", "thundersnow", "virga", "waterspout", "whiteout"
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
      "aquila", "auriga", "bereniceshair", "bootes", "canesvenatici", "canismajor", "canisminor", "carina", "cepheus", "cetus",
      "comaberenices", "coronaaustralis", "coronaborealis", "corvus", "delphinus", "eridanus", "hercules", "hydra", "leominor", "lupus",
      "lynx", "monoceros", "ophiuchus", "pavo", "perseus", "phoenix", "scorpius", "serpens", "triangulum", "vela"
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
      "alpaca", "angora", "bamboo", "burlap", "cableknit", "canvas", "carbonfiber", "cheesecloth", "corduroy", "fauxfur",
      "fauxsuede", "felt", "fiberglass", "flannel", "fleece", "fur", "gauze", "goretex", "hemp", "herringbone",
      "houndstooth", "jute", "lace", "linen", "merino", "mesh", "microfiber", "mohair", "moleskin", "mylar",
      "paisley", "patentleather", "plaid", "pleather", "rayon", "satin", "shearling", "sherpa", "spandex", "suede",
      "tarp", "tarpaulin", "tartan", "terrycloth", "tweed", "twill", "velour", "vinyl"
    ],
    [
      "acetate", "acrylic", "batik", "batting", "boucle", "brocade", "chambray", "charmeuse", "chenille", "chiffon",
      "crepe", "crinoline", "damask", "duckcloth", "flannelette", "frenchterry", "gabardine", "georgette", "gingham", "ikat",
      "interfacing", "interlock", "jacquard", "jersey", "kente", "kevlar", "lyocell", "madras", "modal", "muslin",
      "neoprene", "nomex", "nubuck", "oilcloth", "organza", "oxfordcloth", "percale", "poplin", "ribbedknit", "ripstop",
      "sailcloth", "sateen", "seersucker", "serge", "taffeta", "tencel", "toweling", "tulle", "tyvek", "velveteen",
      "viscose", "voile", "waffleknit"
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
      "acuteangle", "acutetriangle", "angle", "arrow", "bar", "bellcurve", "capsule", "cloud", "cone", "crescent",
      "crescentmoon", "cross", "cube", "cylinder", "decagon", "ellipse", "equilateraltriangle", "figureeight", "fractal", "helix",
      "hemisphere", "heptagon", "hexagon", "hexagonalprism", "hexagram", "histogram", "infinity", "isoscelestriangle", "lightningbolt", "line",
      "mobiusstrip", "nonagon", "normaldistribution", "obtuseangle", "obtusetriangle", "octagon", "octagram", "parallelogram", "pentagon", "pentagonalpyramid",
      "pentagram", "plus", "polygon", "prism", "pyramid", "quadrilateral", "quartercircle", "racetrack", "ray", "rectangularprism",
      "rightangle", "righttriangle", "ring", "roundedrectangle", "sawtooth", "scalenetriangle", "semicircle", "sinewave", "sphere", "spiral",
      "squarepyramid", "squarewave", "stadium", "starofdavid", "straightangle", "teardrop", "trianglewave", "triangularprism", "triangularpyramid", "wave",
      "wedge", "zigzag"
    ],
    [
      "annulus", "arc", "cardioid", "catenary", "chord", "cycloid", "dodecagon", "dodecahedron", "ellipsoid", "fleurdelis",
      "frustum", "hyperbola", "hyperboloid", "hypercube", "icosahedron", "kite", "kleinbottle", "kochsnowflake", "lemniscate", "limacon",
      "lune", "mandelbrot", "octahedron", "parabola", "paraboloid", "penrosetriangle", "quatrefoil", "reuleauxtriangle", "rosecurve", "sector",
      "segment", "sierpinskitriangle", "squircle", "superellipse", "tesseract", "tetrahedron", "torus", "trefoil", "triquetra", "vesicapiscis"
    ]
  ],
  // Name a unit of measurement
  110: [
    [
      "centimeter", "foot", "gram", "inch", "kilogram", "kilometer", "meter", "mile", "milliliter", "millimeter",
      "ounce", "pound", "tablespoon", "teaspoon", "yard"
    ],
    [
      "lightyear", "mole"
    ],
    [
      "amp", "ampere", "astronomicalunit", "barrel", "bit", "btu", "bushel", "byte", "carat", "celsius",
      "cubicfoot", "cubicinch", "cubicmeter", "cup", "day", "degree", "fahrenheit", "fluidounce", "gallon", "gigabyte",
      "gigahertz", "gigawatt", "grain", "hertz", "horsepower", "hour", "joule", "kelvin", "kilobyte", "kilocalorie",
      "kilohertz", "kilowatt", "kilowatthour", "kph", "liter", "mach", "megabyte", "megahertz", "megawatt", "metricton",
      "microgram", "micrometer", "milligram", "minute", "mph", "nanometer", "newton", "pascal", "peck", "pint",
      "psi", "quart", "radian", "second", "squarefoot", "squaremeter", "squaremile", "stone", "terabyte", "ton",
      "troyounce", "volt", "watt"
    ],
    [
      "acre", "angstrom", "atmosphere", "bar", "becquerel", "calorie", "candela", "chain", "coulomb", "cubit",
      "decibel", "dram", "dyne", "ell", "erg", "farad", "fathom", "furlong", "gauss", "gray",
      "hand", "hectare", "henry", "hundredweight", "knot", "league", "link", "lumen", "lux", "mmhg",
      "nauticalmile", "ohm", "pace", "parsec", "petabyte", "rankine", "rod", "sievert", "span", "tesla",
      "torr", "weber"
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
      "actioncomedy", "actionthriller", "adventure", "alieninvasion", "animation", "biographical", "biopic", "blackcomedy", "childrens", "courtroom",
      "crime", "crimedrama", "cyberpunk", "darkcomedy", "disaster", "dystopian", "epic", "family", "filmnoir", "foundfootage",
      "foundfootagehorror", "gothichorror", "hardsciencefiction", "heist", "historical", "kungfu", "legaldrama", "martialarts", "medicaldrama", "monster",
      "monsterhorror", "musical", "mystery", "paranormal", "political", "postapocalyptic", "psychologicalhorror", "romanticcomedy", "romanticdrama", "satire",
      "shortfilm", "silentfilm", "spaceopera", "sports", "spy", "superhero", "supernatural", "supernaturalhorror", "survivalhorror", "teen",
      "vampirehorror", "war", "zombiehorror"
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
      "blizzard", "bushfire", "coastalflood", "cyclone", "drought", "extremecold", "extremeheat", "firestorm", "flashflood", "forestfire",
      "grassfire", "hailstorm", "heatwave", "iceavalanche", "riverflood", "rockfall", "sinkhole", "snowavalanche", "stormsurge", "stormtide",
      "thunderstorm", "tropicalstorm", "typhoon", "urbanflood", "volcanicashfall", "volcaniclandslide", "volcanictsunami"
    ],
    [
      "debrisflow", "drylightningstorm", "duststorm", "glacialflood", "groundcollapse", "icejamflood", "icestorm", "lahar", "landsubsidence", "limniceruption",
      "mudslide", "peatfire", "phreaticeruption", "pyroclasticflow", "pyroclasticsurge", "rainonsnowflood", "slabavalanche", "volcanicgasrelease", "wetavalanche"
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
      "apollo13", "artemisi", "challengershuttle", "columbiashuttle", "crewdragon", "curiosity", "discoveryshuttle", "gemini", "jameswebbspacetelescope", "keplerspacetelescope",
      "marsrover", "mercury", "mir", "opportunityrover", "osirisrex", "parkersolarprobe", "perseverance", "skylab", "soyuz", "spacexdragon",
      "spiritrover", "sputnik1", "starliner", "voyager2"
    ],
    [
      "apollo1", "apollo10", "apollo12", "apollo14", "apollo15", "apollo16", "apollo17", "apollo7", "apollo8", "apollo9",
      "atlantisshuttle", "bepicolombo", "cassini", "chandraxrayobservatory", "chandrayaan3", "change4", "dawnspacecraft", "deepimpact", "dragonflymission", "endeavourshuttle",
      "enterpriseshuttle", "euclidtelescope", "europaclipper", "exomars", "fermigammarayspacetelescope", "gaiaspacecraft", "galileo", "genesisspacecraft", "hayabusa", "hayabusa2",
      "hopemarsmission", "huygens", "insightlander", "iras", "juice", "juno", "lucyspacecraft", "luna2", "magellanspacecraft", "mariner4",
      "marsexpress", "marsodyssey", "marspathfinder", "messenger", "newhorizons", "philae", "phoenixlander", "pioneer10", "pioneer11", "planckspacecraft",
      "rosalindfranklinrover", "rosetta", "salyut", "sojournerrover", "solarorbiter", "sputnik2", "sputnik3", "stardust", "tess", "tiangong",
      "venera7", "venera9", "viking1", "viking2", "vostok1", "vostok6", "wise"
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
      "ireland", "israel", "netherlands", "norway", "pakistan", "palestine", "poland", "portugal", "saudiarabia", "southafrica",
      "switzerland", "taiwan", "thailand", "ukraine", "vietnam"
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
      "palestine", "peru", "philippines", "sweden", "switzerland", "turkey", "ukraine", "vietnam"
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
      "afghanistan", "iran", "pakistan", "sweden", "taiwan"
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
      "chile", "egypt", "greece", "israel", "norway", "poland", "sweden", "taiwan", "turkey"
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
      "afghanistan", "argentina", "austria", "colombia", "finland", "greece", "indonesia", "netherlands", "pakistan", "palestine",
      "philippines", "saudiarabia", "southafrica", "sweden", "taiwan", "thailand"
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
      "netherlands", "palestine", "philippines", "poland", "thailand", "ukraine"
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
      "cuba", "palestine", "philippines", "southafrica"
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
      "argentina", "pakistan", "philippines", "taiwan", "turkey"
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
      "iran", "iraq", "ireland", "pakistan", "palestine", "portugal", "saudiarabia", "southafrica"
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
      "cuba", "philippines", "taiwan"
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
      "belgium", "denmark", "israel", "netherlands", "palestine", "switzerland", "taiwan"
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
      "americium", "californium", "europium", "francium", "gallium", "germanium", "manganese", "polonium", "scandium", "strontium",
      "yttrium"
    ]
  ],
  // Name an animal beginning with S
  136: [
    [
      "shark", "sheep", "snail", "snake", "spider", "squirrel"
    ],
    [
      "scorpion", "sloth", "starfish"
    ],
    [
      "salmon", "sanddollar", "sandhillcrane", "scallop", "seaanemone", "seagull", "seal", "sealion", "seaotter", "seasponge",
      "seaturtle", "seaurchin", "shrew", "shrimp", "skunk", "slug", "smallmouthbass", "snappingturtle", "snowleopard", "sole",
      "sparrow", "spermwhale", "spidermonkey", "sponge", "squid", "squirrelmonkey", "stinkbug", "sturgeon", "surgeonfish", "swan"
    ],
    [
      "sable", "sailfish", "salamander", "salmonshark", "sandcat", "sandpiper", "sandtigershark", "sardine", "savannahmonitor", "sawfly",
      "sawshark", "scarab", "scarletibis", "scoter", "scottishterrier", "seaangel", "seabass", "seacucumber", "seahare", "seahorse",
      "seanettle", "seapen", "seaslug", "seasnake", "secretarybird", "serval", "shearwater", "shetlandpony", "shoebill", "siamesecat",
      "siberianhusky", "sidestripedjackal", "sidewinder", "silkyshark", "silverfish", "siphonophore", "skate", "skimmer", "skink", "skua",
      "skylark", "slothbear", "slowloris", "slowworm", "smalleyehammerhead", "smelt", "snapper", "snipe", "snowgoose", "snowshoehare",
      "snowyowl", "spectacledbear", "spidercrab", "spinydogfish", "spoonbill", "springbok", "springtail", "stagbeetle", "starling", "stickinsect",
      "stingray", "stoat", "stonefish", "stonefly", "stork", "stormpetrel", "sugarglider", "sunbear", "sundacloudedleopard", "sunfish",
      "swallow", "swallowtail", "swift", "swiftfox", "swordfish"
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
      "aramaic", "balochi", "dari", "hausa", "javanese", "kashmiri", "kazakh", "kurdish", "kyrgyz", "malay",
      "pashto", "punjabi", "sindhi", "sundanese", "uyghur", "wolof", "yiddish"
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
      "beryllium", "boron", "chromium", "cobalt", "manganese", "titanium", "vanadium"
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
      "boron", "tungsten", "vanadium"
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
      "banjo", "bassguitar", "cello", "doublebass", "harp", "ukulele", "viola"
    ],
    [
      "autoharp", "balalaika", "dulcimer", "erhu", "guzheng", "harpsichord", "koto", "lute", "lyre", "mandolin",
      "oud", "shamisen", "sitar", "zither"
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
      "bilby", "commonbrushtailpossum", "commonopossum", "commonringtailpossum", "easterngreykangaroo", "greaterbilby", "numbat", "pademelon", "quoll", "redkangaroo"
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
      "sauce", "scope", "segue", "seize", "sense", "serve", "shade", "shave", "shone", "shore",
      "shove", "since", "singe", "skate", "slate", "slave", "slope", "smite", "smoke", "smote",
      "snipe", "snore", "solve", "spade", "spare", "spike", "spine", "spite", "spoke", "stake",
      "stale", "stare", "stole", "stove", "suave", "suede", "suite", "swipe", "swore"
    ],
    [
      "sable", "sabre", "salve", "saute", "scape", "scone", "scree", "sedge", "seine", "serge",
      "shale", "shire", "sidle", "siege", "sieve", "skive", "slake", "snare", "snide", "souse",
      "spake", "spate", "spire", "spore", "spree", "spume", "stave", "stele", "stile", "stoke",
      "surge", "swage", "swale", "swede", "swine"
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
      "abuzz", "affix", "afoot", "allot", "alloy", "amass", "annex", "beech", "beefs", "beefy",
      "beeps", "beers", "beets", "belle", "bless", "bobby", "booby", "booed", "booms", "booth",
      "booze", "boozy", "brass", "buffs", "bulls", "butts", "calls", "canny", "catty", "cooed",
      "cools", "crook", "dally", "deeds", "ditto", "dolls", "dooms", "dwell", "eerie", "egged",
      "emcee", "falls", "fatty", "feeds", "fella", "fills", "flees", "fools", "freed", "freer",
      "frees", "furry", "fussy", "gamma", "geeks", "geese", "golly", "goody", "gooey", "goofs",
      "goons", "greed", "greet", "grill", "gully", "heeds", "heels", "hilly", "hoods", "hoofs",
      "hooks", "hoops", "hoots", "hubby", "jazzy", "jeers", "jetty", "jiffy", "keels", "keeps",
      "kooky", "leeks", "looms", "loons", "loops", "loopy", "melee", "moody", "moons", "moose",
      "mossy", "noons", "noose", "oddly", "offal", "oomph", "oozed", "oozes", "palls", "pally",
      "peeks", "peels", "peeps", "polls", "poofs", "poops", "queer", "reeks", "reels", "roofs",
      "roots", "seeps", "sells", "sissy", "skeet", "snoot", "sooth", "sooty", "spool", "steed",
      "swill", "swoop", "taffy", "teens", "teeny", "tells", "terry", "thees", "tills", "trill",
      "troll", "truss", "tubby", "tutti", "tween", "veers", "wally", "weeds", "weedy", "weeps",
      "whoop", "wills", "willy", "woody", "woofs", "wools", "woozy", "zooms"
    ],
    [
      "abbey", "abbot", "abyss", "adder", "allay", "aloof", "amiss", "annum", "assay", "baggy",
      "barre", "basso", "boors", "brood", "chaff", "cooks", "crass", "creed", "creek", "creep",
      "croon", "cuffs", "deems", "dippy", "ditty", "droop", "dross", "ebbed", "ennui", "erred",
      "fanny", "femme", "foods", "frill", "galls", "gauss", "giddy", "gruff", "gunny", "halls",
      "harry", "hooch", "idyll", "kills", "knell", "kooks", "leery", "levee", "manna", "masse",
      "meets", "moods", "motto", "ninny", "peers", "pills", "pools", "puffs", "putty", "quell",
      "quill", "reeds", "reedy", "repps", "salle", "sally", "scoff", "scoop", "scoot", "seeds",
      "seedy", "seeks", "seers", "sheen", "sloop", "sneer", "spree", "sully", "tabby", "teems",
      "wells", "wooed", "wooer", "yells"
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
      "ageless", "aimless", "armless", "backless", "beardless", "blameless", "bodiless", "boneless", "brainless", "braless",
      "brandless", "charmless", "cheerless", "childless", "cloudless", "colorless", "cordless", "costless", "countless", "dateless",
      "dreamless", "dustless", "earless", "edgeless", "eyeless", "faceless", "faithless", "fatless", "faultless", "fireless",
      "fleshless", "footless", "formless", "gainless", "glassless", "goalless", "guiltless", "gutless", "hairless", "handless",
      "headless", "heartless", "heedless", "helpless", "hornless", "horseless", "houseless", "jobless", "joyless", "kindless",
      "kingless", "lawless", "leafless", "lidless", "lifeless", "lightless", "limbless", "limitless", "lossless", "loveless",
      "luckless", "massless", "mindless", "nameless", "needless", "painless", "pointless", "powerless", "reckless", "restless",
      "roofless", "ruthless", "seamless", "seedless", "selfless", "senseless", "shameless", "shirtless", "shoeless", "skinless",
      "sleepless", "smokeless", "soulless", "spineless", "spotless", "stainless", "starless", "stateless", "sunless", "tactless",
      "thankless", "timeless", "tireless", "toneless", "toothless", "topless", "treeless", "unless", "valueless", "waterless",
      "windless", "wireless", "witless", "worthless"
    ],
    [
      "airless", "artless", "aweless", "baseless", "bloodless", "bootless", "boundless", "brakeless", "briefless", "brimless",
      "cashless", "causeless", "ceaseless", "chinless", "classless", "crestless", "cureless", "dauntless", "deathless", "doubtless",
      "ductless", "echoless", "egoless", "errorless", "fadeless", "forceless", "fruitless", "godless", "gormless", "graceless",
      "guileless", "hapless", "heelless", "humorless", "hurtless", "jawless", "jointless", "keyless", "landless", "legless",
      "linerless", "listless", "meatless", "merciless", "meritless", "mirthless", "odorless", "paperless", "pathless", "peerless",
      "penniless", "pitiless", "rootless", "scentless", "scoreless", "shapeless", "shiftless", "sightless", "spaceless", "stemless",
      "stoneless", "tailless", "tasteless", "tearless", "trackless", "voiceless", "wordless"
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
      "abortion", "adaption", "addition", "adoption", "aeration", "ambition", "auction", "aviation", "caption", "caution",
      "citation", "creation", "curation", "deletion", "devotion", "donation", "duration", "edition", "election", "emotion",
      "erection", "eruption", "eviction", "faction", "fraction", "friction", "function", "ideation", "ignition", "junction",
      "location", "lotion", "mention", "motion", "mutation", "notation", "notion", "petition", "portion", "position",
      "reaction", "relation", "rotation", "section", "taxation", "vexation"
    ],
    [
      "ablation", "ablution", "audition", "bastion", "cation", "cooption", "demotion", "diction", "dilation", "dilution",
      "ejection", "elation", "equation", "exaction", "exertion", "fixation", "flection", "fruition", "gumption", "gyration",
      "inaction", "laxation", "libation", "ligation", "locution", "munition", "negation", "novation", "oration", "ovation",
      "ration", "sanction", "sedation", "sedition", "suction", "traction", "venation", "vocation", "volition", "zonation"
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
      "abyssinian", "americanbobtail", "americancurl", "americanwirehair", "balinese", "birman", "bombay", "burmese", "chartreux", "cornishrex",
      "devonrex", "egyptianmau", "exoticshorthair", "havanabrown", "himalayan", "japanesebobtail", "korat", "lykoi", "manx", "norwegianforestcat",
      "ocicat", "orientalshorthair", "peterbald", "ragamuffin", "selkirkrex", "singapura", "snowshoe", "somali", "tonkinese", "toyger",
      "turkishangora", "turkishvan"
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
      "alligatorgar", "blackcrappie", "bluecatfish", "bluegill", "brooktrout", "browntrout", "bulltrout", "channelcatfish", "crappie", "cutthroattrout",
      "flatheadcatfish", "goldentrout", "guppy", "koi", "largemouthbass", "perch", "pike", "rainbowtrout", "salmon", "smallmouthbass",
      "sturgeon", "tilapia", "walleye"
    ],
    [
      "angelfish", "arapaima", "archerfish", "arcticchar", "arowana", "belugasturgeon", "bichir", "blackbullhead", "bowfin", "brownbullhead",
      "burbot", "chub", "cisco", "dace", "danio", "discus", "dollyvarden", "europeanperch", "floridagar", "freshwaterdrum",
      "gar", "glasscatfish", "gourami", "grayling", "greensunfish", "loach", "molly", "muskellunge", "neontetra", "oscar",
      "paddlefish", "plecostomus", "roach", "rudd", "tench"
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
      "blackmorel", "blueoystermushroom", "caesarsmushroom", "cauliflowermushroom", "chickenofthewoods", "commonpuffball", "destroyingangel", "hedgehogmushroom", "kingoystermushroom", "lobstermushroom",
      "maitake", "puffball", "reishi", "shaggymane", "shimeji", "turkeytail", "woodear"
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
      "angelfoodcake", "bananacake", "blackforestcake", "coconutcake", "coffeecake", "fudgecake", "germanchocolatecake", "gooeybuttercake", "hotmilkcake", "japanesecottoncheesecake",
      "lemoncake", "marblecake", "matcharollcake", "moltenchocolatecake", "mooncake", "poundcake", "spongecake", "strawberryshortcake", "swissroll", "treslechescake",
      "upsidedowncake"
    ],
    [
      "basbousa", "battenbergcake", "baumkuchen", "bibingka", "bienenstich", "bundtcake", "cassata", "cassavacake", "castella", "chiffoncake",
      "dacquoise", "financier", "flancake", "fondantfancy", "fruitcake", "genoise", "hummingbirdcake", "kladdkaka", "kransekake", "lamington",
      "madeiracake", "madeleine", "operacake", "sachertorte", "victoriasponge"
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
      "arrozconpollo", "bibimbap", "chickenandrice", "congee", "dirtyrice", "hainanesechickenrice", "hoppinjohn", "jambalaya", "kimbap", "kimchifriedrice",
      "locomoco", "mangostickyrice", "omurice", "onigiri", "redbeansandrice", "riceandpeas", "ricepilaf", "stuffedpeppers"
    ],
    [
      "arancini", "arrozcongandules", "arrozdoce", "dalbhat", "dolma", "gyudon", "jeerarice", "jollofrice", "kabsa", "katsudon",
      "kedgeree", "khaopad", "kheer", "khichdi", "kiribath", "kushari", "lomaigai", "mandi", "nasigoreng", "nasilemak",
      "nurungji", "ochazuke", "oyakodon", "pabelloncriollo", "pongal", "ricenoodleroll", "tahdig", "takikomigohan", "thieboudienne"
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
      "cookiesalad", "dressedherring", "fattoush", "fiambre", "gadogado", "glorifiedrice", "larb", "nicoisesalad", "oliviersalad", "panzanella",
      "pasembur", "pecel", "pittsburghsalad", "piyaz", "raheb", "rosolli", "sabichsalad", "saladelyonnaise", "serbiansalad", "shopskasalad",
      "snowwhitesalad", "somtam", "sunomono"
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
      "adzukibean", "blacklentil", "borlottibean", "hyacinthbean", "lupinbean", "marrowfatpea", "teparybean", "uridbean", "wingedbean"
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
      "electricfonduepot", "electricgriddle", "fooddehydrator", "garmentsteamer", "icecreammaker", "sousvidecooker", "steamcleaner", "vacuumsealer", "yogurtmaker"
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
      "andesite", "arkose", "breccia", "chert", "claystone", "coquina", "diatomite", "diorite", "dolostone", "gabbro",
      "granodiorite", "kimberlite", "lignite", "mudstone", "pegmatite", "peridotite", "phyllite", "rhyolite", "scoria", "serpentinite",
      "siltstone", "travertine", "tuff"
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
      "bassdrum", "chime", "cowbell", "cymbal", "gong", "handbells", "maracas", "shaker", "snaredrum", "xylophone"
    ],
    [
      "agogo", "berimbau", "bodhran", "bongo", "cabasa", "cajon", "carillon", "castanets", "celesta", "chimebar",
      "chinacymbal", "clapper", "clapstick", "claves", "conga", "crashcymbal", "darbuka", "djembe", "guiro", "marimba",
      "steelpan", "tabla", "talkingdrum", "tambourine", "timpani", "tubularbells", "vibraphone", "woodblock"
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
      "3do", "atarihomepong", "atarijaguar", "atarilynx", "colecotelstar", "colecovision", "fairchildchannelf", "intellivision", "magnavoxodyssey2", "neogeo",
      "ngage", "nintendocolortvgame", "philipscdi", "playdate", "turbografx16"
    ]
  ],
  // Name a sport played with a ball
  177: [
    [
      "americanfootball", "baseball", "basketball", "dodgeball", "golf", "kickball", "soccer", "tennis", "volleyball"
    ],
    [
      "cricket", "pickleball"
    ],
    [
      "beachvolleyball", "bowling", "lacrosse", "pool", "rugby", "snooker", "softball", "tabletennis"
    ],
    [
      "australianrulesfootball", "bocce", "croquet", "fieldhockey", "futsal", "gaelicfootball", "handball", "netball", "polo", "racquetball",
      "rounders", "squash", "waterpolo"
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
      "tampabayrays", "washingtonnationals"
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
      "buffalosabres", "columbusbluejackets", "nashvillepredators", "ottawasenators", "winnipegjets"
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
      "acmilan", "ajax", "alittihad", "alnassr", "astonvilla", "atleticomadrid", "bayernmunich", "benfica", "borussiadortmund", "celtic",
      "cfmontreal", "charlottefc", "chicagofire", "chivas", "columbuscrew", "dcunited", "everton", "fccincinnati", "fcdallas", "houstondynamo",
      "intermilan", "juventus", "lagalaxy", "minnesotaunited", "monterrey", "napoli", "nashvillesc", "newcastleunited", "newenglandrevolution", "orlandocity",
      "philadelphiaunion", "porto", "rangers", "realsaltlake", "roma", "sandiegofc", "sanjoseearthquakes", "sevilla", "sportingkansascity", "stlouiscitysc",
      "tigresuanl", "torontofc", "tottenhamhotspur", "vancouverwhitecaps"
    ],
    [
      "alahly", "alduhail", "alhilal", "alsadd", "anderlecht", "atalanta", "atlantaunited", "atleticomineiro", "atleticonacional", "augsburg",
      "austinfc", "auxerre", "bayerleverkusen", "besiktas", "bocajuniors", "bologna", "borussiamonchengladbach", "botafogo", "bournemouth", "brentford",
      "burnley", "celtavigo", "clubamerica", "colocolo", "coloradorapids", "corinthians", "cruzeiro", "crystalpalace", "dinamozagreb", "eintrachtfrankfurt",
      "espanyol", "fenerbahce", "feyenoord", "fiorentina", "flamengo", "fluminense", "freiburg", "fulham", "galatasaray", "genoa",
      "getafe", "girona", "granada", "gremio", "hellasverona", "hoffenheim", "internacional", "ipswichtown", "lazio", "leicestercity",
      "lens", "lille", "lutontown", "lyon", "mainz05", "mallorca", "marseille", "monaco", "newyorkcityfc", "newyorkredbulls",
      "nice", "nottinghamforest", "olympiacos", "osasuna", "palmeiras", "parma", "portlandtimbers", "psveindhoven", "rbleipzig", "realbetis",
      "realsociedad", "rennes", "riverplate", "sampdoria", "santos", "sassuolo", "schalke04", "seattlesounders", "shakhtardonetsk", "sheffieldunited",
      "southampton", "sportingcp", "sunderland", "torino", "udinese", "unionberlin", "valencia", "vascodagama", "villarreal", "watford",
      "werderbremen", "westhamunited", "wolfsburg", "wolverhamptonwanderers"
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
      "hydroplane", "icebreaker", "jetski", "longboat", "longship", "oiltanker", "paddleboat", "pontoonboat", "raft", "rowboat",
      "tugboat"
    ],
    [
      "airboat", "brig", "brigantine", "cabincruiser", "caravel", "cog", "corvette", "cutter", "dhow", "dory",
      "dragonboat", "driftboat", "felucca", "fireboat", "frigate", "galleon", "galley", "hydrofoil", "inflatableboat", "jetboat",
      "junk", "landingcraft", "lifeboat", "narrowboat", "outriggercanoe", "paddlesteamer", "patrolboat", "pram", "punt", "reedboat",
      "rigidhulledinflatableboat", "riverboat", "rollonrolloffship", "sampan", "schooner", "scow", "sloop", "trimaran", "yawl"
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
      "acrostic", "akari", "arrowsudoku", "battleshipspuzzle", "bogglepuzzle", "codeword", "crossnumber", "cryptarithm", "diagonalsudoku", "einsteinspuzzle",
      "einsteinsriddle", "fillomino", "fourfours", "foxgooseandbagofbeanspuzzle", "hashiwokakero", "hitori", "jigsawsudoku", "kakuro", "killersudoku", "knightsandknaves",
      "knightstour", "knotpuzzle", "latinsquare", "logicgridpuzzle", "mastermind", "megaminx", "mirrorcube", "ninedotspuzzle", "nurikabe", "octordle",
      "pentomino", "puzzlebox", "pyraminx", "quordle", "rivercrossingpuzzle", "rubiksclock", "rubiksmagic", "samuraisudoku", "shikaku", "skewb",
      "skyscrapers", "slitherlink", "snakecube", "sokoban", "somacube", "wirepuzzle"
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
      "angelshark", "bonnetheadshark", "cookiecuttershark", "crocodileshark", "duskyshark", "epauletteshark", "frilledshark", "galapagosshark", "hornshark", "leopardshark",
      "megamouthshark", "oceanicwhitetipshark", "porbeagleshark", "portjacksonshark", "pygmyshark", "salmonshark", "sandtigershark", "silkyshark", "spinydogfish", "whitetipreefshark",
      "wobbegong", "zebrashark"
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
      "breadfruit", "jackfruit", "lychee", "pricklypear", "rambutan", "reddurian", "soursop", "spinygourd"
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
      "borough", "canton", "colony", "commune", "constituency", "department", "federaldistrict", "federalstate", "kingdom", "municipality",
      "overseasterritory", "parish", "prefecture", "region", "republic", "shire", "subdistrict", "town", "township", "village",
      "ward"
    ],
    [
      "arrondissement", "autonomousprovince", "autonomousregion", "barony", "circuit", "civilparish", "dependency", "emirate", "governorate", "metropolitandistrict",
      "oblast", "okrug", "protectorate", "regency", "ruraldistrict", "subprefecture", "sultanate", "viceroyalty"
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
      "acura", "asics", "audiotechnica", "bandai", "casio", "epson", "fujifilm", "glico", "hitachi", "ibanez",
      "infiniti", "isuzu", "kawasaki", "kewpie", "lexus", "makita", "mazda", "meiji", "mitsubishi", "mizuno",
      "muji", "nikon", "pearl", "pentel", "pilot", "roland", "ryobi", "sanrio", "seiko", "sharp",
      "shimano", "subaru", "suzuki", "tiger", "tombow", "toshiba", "zojirushi"
    ],
    [
      "ajinomoto", "bridgestone", "calbee", "daihatsu", "daikin", "daiwa", "denso", "dhc", "fujiya", "hario",
      "hikoki", "hino", "kalita", "kikkoman", "kinto", "komatsu", "korg", "kose", "kubota", "kuretake",
      "maxell", "midori", "mizkan", "montbell", "morinaga", "nissin", "olympus", "onitsukatiger", "onkyo", "pentax",
      "pioneer", "platinumpen", "pocky", "ricoh", "sailor", "sbfoods", "shiseido", "sigma", "snowpeak", "tama",
      "tamiya", "tamron", "tokai", "tokina", "toyotires", "wacoal", "yakult", "yokohama"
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
      "africanwilddog", "arcticfox", "bobcat", "canadalynx", "cloudedleopard", "dingo", "eurasianlynx", "grayfox", "jackal", "leopardcat",
      "ocelot", "puma", "redfox", "redwolf", "serval", "wildcat"
    ],
    [
      "africangoldenwolf", "africanwildcat", "andeanmountaincat", "batearedfox", "bengalfox", "blackbackedjackal", "blackfootedcat", "bushdog", "caracal", "corsacfox",
      "crabeatingfox", "dhole", "ethiopianwolf", "fishingcat", "goldenjackal", "hoaryfox", "iberianlynx", "islandfox", "jaguarundi", "japaneseraccoondog",
      "junglecat", "kitfox", "manedwolf", "margay", "pallascat", "raccoondog", "rustyspottedcat", "sandcat", "sidestripedjackal", "sundacloudedleopard",
      "swiftfox", "tibetanfox"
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
      "albatross", "alligator", "beaver", "cormorant", "crocodile", "flamingo", "freshwaterturtle", "giantotter", "hippopotamus", "loon",
      "mallard", "otter", "pelican", "polarbear", "puffin", "seagull", "woodduck"
    ],
    [
      "africanclawedfrog", "americanblackduck", "americanwigeon", "anhinga", "avocet", "bluewingedteal", "booby", "bufflehead", "bullfrog", "canadagoose",
      "canvasback", "cinnamonteal", "commoneider", "commonmerganser", "eider", "fishingcat", "flyingfrog", "frigatebird", "fulmar", "gannet",
      "greylaggoose", "marineotter", "merganser", "mink", "muscovyduck", "muskrat", "muskturtle", "muteswan", "nutria", "paintedturtle",
      "petrel", "redearedslider", "riverotter", "scoter", "seaotter", "shearwater", "skimmer", "skua", "snappingturtle", "snowgoose",
      "stormpetrel", "tern", "trumpeterswan", "wateropossum"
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
      "2kgames", "343industries", "amazongames", "arkanestudios", "bandainamco", "bethesdagamestudios", "blizzardentertainment", "bungie", "capcom", "cdprojektred",
      "codemasters", "coffeestainstudios", "concernedape", "creativeassembly", "criteriongames", "deepsilver", "doublefine", "firaxisgames", "frontierdevelopments", "gamefreak",
      "gearboxsoftware", "ghostshipgames", "hellogames", "insomniacgames", "intelligentsystems", "king", "konami", "krafton", "larianstudios", "machinegames",
      "maxis", "mediatonic", "mihoyo", "naughtydog", "obsidianentertainment", "playgroundgames", "quanticdream", "rare", "relogic", "remedyentertainment",
      "retrostudios", "riotgames", "robloxcorporation", "saberinteractive", "scopely", "sega", "squareenix", "supercell", "supergiantgames", "taketwointeractive",
      "teamcherry", "telltalegames", "thqnordic", "turn10studios"
    ],
    [
      "11bitstudios", "3drealms", "annapurnainteractive", "arcsystemworks", "atlus", "bigfishgames", "bilibili", "bioware", "blooberteam", "bohemiainteractive",
      "bullfrogproductions", "devolverdigital", "digitaleclipse", "dontnodentertainment", "embracergroup", "falcom", "focusentertainment", "gameloft", "hallaboratory", "idsoftware",
      "infinityward", "infocom", "inticreates", "iointeractive", "kleientertainment", "koeitecmo", "level5", "lookingglassstudios", "marvelous", "microprose",
      "monolithsoft", "moonstudios", "nacon", "ncsoft", "neteasegames", "netmarble", "nexon", "nightdivestudios", "paradoxinteractive", "perfectworld",
      "platinumgames", "playtika", "psygnosis", "rebelliondevelopments", "respawnentertainment", "sierraonline", "sledgehammergames", "snk", "spikechunsoft", "sunsoft",
      "taito", "tangogameworks", "team17", "tencentgames", "thecoalition", "treyarch", "vanillaware", "wayforward", "westwoodstudios"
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
      "batter", "beef", "beer", "beet", "blackberry", "blueberry", "burrito", "buttermilk", "butterscotch", "carrot",
      "casserole", "cheddar", "cheesecake", "churro", "cinnamon", "curry", "eggnog", "espresso", "farfalle", "fusilli",
      "ghee", "gnocchi", "hummus", "jelly", "latte", "lettuce", "lollipop", "macaroon", "marshmallow", "mozzarella",
      "muffin", "mutton", "naan", "penne", "pepper", "pepperoni", "persimmon", "porridge", "pudding", "raspberry",
      "scallop", "smoothie", "spaghettini", "strawberry", "succotash", "taffy", "toffee", "tortilla", "vanilla", "waffle",
      "zucchini"
    ],
    [
      "agnolotti", "appam", "baccala", "baguette", "biscotti", "bitterballen", "bottarga", "bouillabaisse", "burrata", "cannelloni",
      "cappelletti", "casarecce", "cavatelli", "chicharron", "chikki", "ciabatta", "cioppino", "dukkah", "fazzoletti", "fettuccine",
      "finocchiona", "focaccia", "garganelli", "gemelli", "halloumi", "harissa", "kibbeh", "lassi", "molasses", "mostaccioli",
      "moussaka", "orecchiette", "paella", "panettone", "pappardelle", "phyllo", "pizzelle", "poffertjes", "puttu", "ricotta",
      "rillettes", "rooibos", "saffron", "sassafras", "sfogliatella", "soppressata", "stracciatella", "strozzapreti", "tabbouleh", "tagliatelle",
      "taleggio", "tamarillo", "tortellini", "zeppole"
    ]
  ],
  // Name a sport in which intentionally kicking the ball is legal
  196: [
    [
      "americanfootball", "kickball", "soccer", "volleyball"
    ],
    [
    ],
    [
      "arenafootball", "beachsoccer", "beachvolleyball", "canadianfootball", "fiveasidefootball", "futsal", "indoorsoccer", "rugby", "rugbyleague", "rugbysevens",
      "rugbyunion", "sevenasidefootball", "streetfootball"
    ],
    [
      "amputeefootball", "australianrulesfootball", "blindfootball", "bossaball", "calciostorico", "cerebralpalsyfootball", "chinlone", "cuju", "footbag", "footgolf",
      "foottennis", "footvolley", "freestylefootball", "gaelicfootball", "internationalrulesfootball", "jorkyball", "kemari", "rollersoccer", "sepakraga", "sepaktakraw",
      "sixasidefootball", "swampfootball", "teqball", "threesidedfootball", "walkingfootball"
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
      "angola", "bangladesh", "benin", "bhutan", "botswana", "burkinafaso", "cambodia", "cameroon", "centralafricanrepublic", "chad",
      "democraticrepublicofthecongo", "equatorialguinea", "eswatini", "ethiopia", "gabon", "ghana", "guinea", "ivorycoast", "laos", "liberia",
      "malawi", "malaysia", "mali", "mozambique", "myanmar", "namibia", "nepal", "niger", "nigeria", "republicofthecongo",
      "rwanda", "senegal", "sierraleone", "somalia", "southsudan", "tanzania", "togo", "uganda", "zambia", "zimbabwe"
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
      "buccaltablet", "drypowderinhaler", "enema", "entericcoatedtablet", "extendedreleasetablet", "implant", "medicatedchewinggum", "medicatedfoam", "medicatedplaster", "medicatedshampoo",
      "nebulizersolution", "oralfilm", "orallydisintegratingtablet", "rectalfoam", "softgel", "sublingualtablet", "vaginalpessary", "vaginalring"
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
      "bahamas", "bahrain", "bangladesh", "barbados", "caboverde", "cambodia", "cameroon", "gabon", "gambia", "haiti",
      "jamaica", "kazakhstan", "laos", "latvia", "malawi", "malaysia", "maldives", "mali", "malta", "marshallislands",
      "mauritius", "namibia", "nauru", "palestine", "panama", "papuanewguinea", "paraguay", "qatar", "saintlucia", "samoa",
      "sanmarino", "taiwan", "tajikistan", "tanzania", "vanuatu", "zambia"
    ]
  ]
};
