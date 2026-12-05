// Preserve all pre-expansion rarity assignments exactly.
// Only answers added by the expansion use the reviewed high-school familiarity ratings.
// Unlisted answers default to Deep Cut. Published admin overrides retain precedence.
const HIGH_SCHOOL_RARITIES = {
  // Name a fruit
  0: [
    [
      "apple", "apricot", "aprium", "banana", "blackberry", "blueberry", "cantaloupe", "cherry", "coconut", "donutpeach",
      "grape", "grapefruit", "honeydew", "kiwi", "lemon", "lime", "mango", "nectarine", "orange", "peach",
      "pear", "pineapple", "plum", "plumcot", "pomegranate", "raspberry", "strawberry", "watermelon", "whitepeach"
    ],
    [
      "cranberry", "date", "dragonfruit", "fig", "guava", "papaya", "passionfruit", "plantain"
    ],
    [
      "acai", "aguaje", "ambarella", "amla", "anjou", "anjoupear", "araza", "aronia", "asianpear", "atemoya",
      "avocado", "bael", "baobab", "baobabfruit", "barbadoscherry", "bartlett", "bartlettpear", "bergamot", "bittermelon", "bitterorange",
      "blackcurrant", "blackmulberry", "blackraspberry", "bloodorange", "bosc", "boscpear", "boysenberry", "braeburn", "bramble", "breadfruit",
      "buddhahand", "buddhashand", "buriti", "cagaita", "calafate", "calamansi", "capulin", "caracaraorange", "carob", "casabamelon",
      "citron", "clementine", "cloudberry", "cocona", "comicepear", "crabapple", "crenshawmelon", "currant", "custardapple", "damson",
      "dates", "davidsonplum", "dekopon", "desertlime", "dewberry", "dlangsat", "duhat", "elderberry", "etrog", "fingerlime",
      "fuji", "fujiapple", "gala", "galaapple", "galiamelon", "giantgranadilla", "goji", "gojiberry", "goldendelicious", "gooseberry",
      "granadilla", "grannysmith", "grannysmithapple", "greenapple", "greengage", "groundcherry", "grumichama", "hassaku", "honeycrisp", "honeydewmelon",
      "hornedmelon", "huckleberry", "icecreambean", "iyokan", "jamun", "jonagold", "kabosu", "kaffirlime", "kamias", "karonda",
      "keylime", "kiwano", "limequat", "loganberry", "lulo", "mabolo", "mamey", "mameysapote", "mandarin", "mandarinorange",
      "mangaba", "marionberry", "matoa", "mayapple", "maypop", "mcintosh", "melon", "meyerlemon", "mikan", "mirabelle",
      "murtilla", "muskmelon", "naranjilla", "natsumikan", "navelorange", "noni", "olallieberry", "ortanique", "pacay", "pawpaw",
      "pepino", "persianlime", "pineberry", "pinklady", "pluot", "pricklypear", "quenepa", "rambai", "rangpur", "redcurrant",
      "reddelicious", "redmulberry", "redraspberry", "roseapple", "rosehip", "rukam", "safou", "salmonberry", "saskatoon", "satsuma",
      "sevilleorange", "sloe", "snakefruit", "soursop", "starapple", "strawberryguava", "sudachi", "sugarapple", "sweetgranadilla", "sweetsop",
      "sycamorefig", "tamarillo", "tangelo", "tangerine", "tangor", "tayberry", "tejocote", "thimbleberry", "tucuma", "ugli",
      "uglifruit", "umbu", "uvilla", "valenciaorange", "velvettamarind", "waterapple", "whitemulberry", "wildstrawberry", "wineberry", "youngberry"
    ],
    [
      "abiu", "acerola", "ackee", "babaco", "bambangan", "bananapassionfruit", "barberry", "bayberry", "beachplum", "bearberry",
      "ber", "bignay", "bilberry", "bilimbi", "binjai", "birdcherry", "blackcherry", "bokbunja", "borojo", "buffaloberry",
      "cainito", "camucamu", "cashewapple", "ceylongooseberry", "cheonhyehyang", "cherimoya", "cherryplum", "chileanguava", "chinesedate", "chokeberry",
      "chokecherry", "cocoplum", "corneliancherry", "crowberry", "cupuacu", "curryberry", "curuba", "daechu", "dangam", "durian",
      "eggfruit", "emblic", "feijoa", "foxgrape", "gamnamupersimmon", "gandaria", "genip", "guarana", "gubinge", "hackberry",
      "hallabong", "hawthorn", "hongsi", "irishpeachapple", "jackfruit", "jambolan", "japaneseapricot", "jellypalm", "jocote", "jujube",
      "keiapple", "kingcoconut", "koreanmelon", "koreanpear", "koreanplum", "koreanraspberry", "koreanwildgrape", "kumquat", "lillypilly", "lingonberry",
      "longan", "loquat", "lucuma", "lychee", "maesil", "malayroseapple", "mammee", "mamoncillo", "mangosteen", "maqui",
      "maquiberry", "mayhaw", "medlar", "miraclefruit", "monsterafruit", "mortino", "mulberry", "muscadine", "najupear", "nance",
      "omija", "oregongrape", "partridgeberry", "peachpalm", "pepinomelon", "pequi", "persimmon", "phalsa", "physalis", "pili",
      "pitanga", "pomelo", "quince", "rambutan", "riberry", "rowan", "rowanberry", "russianolive", "sansuyu", "sapodilla",
      "seabuckthorn", "seacoconut", "seagrape", "serviceberry", "sharonfruit", "shinemuscat", "shipova", "silverberry", "sorb", "sourcherry",
      "spanishlime", "starfruit", "tamarind", "toyon", "ugni", "ume", "wampee", "waxapple", "whitebeam", "yangmei",
      "yoshinocherry", "yuja", "yuzu"
    ]
  ],
  // Name a country
  1: [
    [
      "australia", "brazil", "canada", "china", "france", "germany", "india", "italy", "japan", "korea",
      "korearepublic", "mexico", "russia", "russiafederation", "southkorea", "spain", "unitedkingdom", "unitedstates"
    ],
    [
      "argentina", "austria", "belgium", "chile", "colombia", "cuba", "denmark", "egypt", "finland", "greece",
      "indonesia", "ireland", "israel", "koreanorth", "netherlands", "newzealand", "northkorea", "norway", "pakistan", "peru",
      "philippines", "poland", "portugal", "saudiarabia", "southafrica", "sweden", "switzerland", "thailand", "turkey", "ukraine",
      "vietnam"
    ],
    [
      "afghanistan", "algeria", "bangladesh", "belarus", "bulgaria", "cambodia", "costarica", "croatia", "czechia", "dominicanrepublic",
      "ecuador", "ethiopia", "ghana", "guatemala", "haiti", "hungary", "iceland", "iran", "iraq", "jamaica",
      "kazakhstan", "kenya", "madagascar", "malaysia", "mongolia", "morocco", "nepal", "nigeria", "palestine", "panama",
      "qatar", "romania", "serbia", "singapore", "srilanka", "syria", "taiwan", "tanzania", "tanzaniaunitedrepublic", "tunisia",
      "unitedarabemirates", "uruguay", "venezuela", "zimbabwe"
    ],
    [
      "albania", "angola", "armenia", "azerbaijan", "bahamas", "bahrain", "belize", "bhutan", "bolivia", "bosniaandherzegovina",
      "botswana", "burundi", "cameroon", "chad", "cotedivoire", "cyprus", "democraticrepublicofthecongo", "elsalvador", "estonia", "fiji",
      "georgia", "guinea", "guyana", "honduras", "jordan", "kosovo", "kuwait", "kyrgyzstan", "laos", "latvia",
      "lebanon", "liberia", "libya", "lithuania", "luxembourg", "malawi", "maldives", "mali", "malta", "moldova",
      "monaco", "montenegro", "mozambique", "myanmar", "namibia", "nicaragua", "niger", "northmacedonia", "oman", "papuanewguinea",
      "paraguay", "republicofthecongo", "rwanda", "senegal", "slovakia", "slovenia", "somalia", "southsudan", "sudan", "suriname",
      "tajikistan", "togo", "trinidadandtobago", "turkmenistan", "uganda", "uzbekistan", "vaticancity", "yemen", "zambia"
    ]
  ],
  // Name an animal
  2: [
    [
      "ant", "armyant", "ballpython", "bear", "bird", "bumblebee", "burmesepython", "butterfly", "carpenterant", "cat",
      "chicken", "colugo", "cornsnake", "cow", "desman", "dog", "duck", "elephant", "fireant", "fish",
      "goat", "greenanaconda", "grizzlybear", "horse", "lion", "monkey", "moonrat", "mouse", "parrot", "pig",
      "polarbear", "prayingmantis", "rabbit", "ratsnake", "reticulatedpython", "shark", "sheep", "spider", "squirrel", "stickinsect",
      "tiger", "treeshrew", "whale"
    ],
    [
      "deer", "dolphin", "eagle", "fox", "frog", "giraffe", "hippo", "kangaroo", "koala", "octopus",
      "owl", "penguin", "rhino", "snake", "turtle", "wolf", "zebra"
    ],
    [
      "addax", "africanelephant", "agouti", "albatross", "alligator", "alligatorgar", "alpaca", "anaconda", "anchovy", "angelfish",
      "anoa", "anole", "antelope", "aphid", "arcticfox", "arcticwolf", "asianelephant", "baboon", "bactriancamel", "baldeagle",
      "bandicoot", "banteng", "barnacle", "barnowl", "barracuda", "bass", "bat", "beardeddragon", "beaver", "bedbug",
      "bee", "beetle", "belugawhale", "betta", "bettong", "bighornsheep", "bison", "blackbear", "blackbird", "blackbuck",
      "blackcrappie", "blackmamba", "blackrhino", "blacktipshark", "blackwidow", "bluebird", "bluecatfish", "bluegill", "bluejay", "blueshark",
      "bluewhale", "boa", "boaconstrictor", "bobcat", "botfly", "bottlenosedolphin", "boxturtle", "brooktrout", "brownbear", "brownrecluse",
      "browntrout", "budgie", "buffalo", "bull", "bullfrog", "bullshark", "bulltrout", "burrowingowl", "bushdog", "buzzard",
      "caecilian", "caiman", "camel", "canadagoose", "canadalynx", "canary", "canetoad", "caracal", "cardinal", "caribou",
      "carp", "carpenterbee", "carpetbeetle", "catbird", "caterpillar", "catfish", "centipede", "chameleon", "channelcatfish", "cheetah",
      "chickadee", "chimpanzee", "chipmunk", "chiru", "chital", "cicada", "civet", "clam", "cloudedleopard", "clownfish",
      "coati", "cobra", "cockatiel", "cockroach", "cod", "condor", "copperhead", "coral", "coralsnake", "cormorant",
      "cottonmouth", "cowbird", "coyote", "coypu", "crab", "crane", "crappie", "crawfish", "crayfish", "crestedgecko",
      "cricket", "crocodile", "crocodileshark", "crow", "cuckoo", "cuscus", "cutthroattrout", "damselfly", "degu", "dhole",
      "dikdik", "dingo", "dodo", "donkey", "dove", "dragonfly", "dromedary", "earthworm", "earwig", "eel",
      "egret", "electriceel", "elephantseal", "elephantshrew", "elk", "emu", "falcon", "fallowdeer", "fennecfox", "finch",
      "firefly", "firesalamander", "fisher", "fishingcat", "flamingo", "flatheadcatfish", "flea", "flounder", "fly", "flyingfox",
      "flyingsquirrel", "freshwaterturtle", "fruitbat", "fruitfly", "galago", "galapagostortoise", "gannet", "gartersnake", "gaur", "gazelle",
      "gecko", "gelada", "genet", "gerenuk", "giantotter", "giantpanda", "giantsalamander", "gianttortoise", "gibbon", "gnat",
      "gnu", "goldeneagle", "goldenmole", "goldentrout", "goldfinch", "goldfish", "goose", "gopher", "gorilla", "grackle",
      "grasshopper", "grayfox", "graysquirrel", "graywhale", "graywolf", "greathornedowl", "greatwhite", "greatwhiteshark", "grebe", "greenanole",
      "greeniguana", "greenseaturtle", "greentreepython", "grizzly", "groundhog", "groundsquirrel", "grouper", "grouse", "guanaco", "guineafowl",
      "guineapig", "gull", "guppy", "gypsymoth", "haddock", "halibut", "hammerheadshark", "hamster", "harborseal", "harpyeagle",
      "hawk", "hedgehog", "hen", "hermitcrab", "heron", "herring", "hippopotamus", "honeybadger", "honeybee", "hornet",
      "horsefly", "housefly", "housegecko", "hummingbird", "humpback", "humpbackwhale", "hutia", "hyena", "ibis", "iguana",
      "impala", "irrawaddydolphin", "jackdaw", "jaguar", "jaguarundi", "jay", "jellyfish", "jumpingspider", "katydid", "kestrel",
      "kiang", "kingcobra", "kingfisher", "kingsnake", "kinkajou", "koi", "komododragon", "krill", "ladybug", "langur",
      "largemouthbass", "lark", "leatherbackturtle", "leech", "lemonshark", "lemur", "leopard", "leopardcat", "lightningbug", "lizard",
      "llama", "lobster", "locust", "loon", "louse", "lovebird", "lungfish", "macaque", "macaw", "mackerel",
      "maggot", "magpie", "mahimahi", "mako", "makoshark", "mallard", "mamba", "manedwolf", "manta", "mantaray",
      "mantis", "mara", "margay", "marlin", "marten", "meadowlark", "mealworm", "milksnake", "mink", "minkewhale",
      "minnow", "mite", "mockingbird", "mole", "monarch", "monarchbutterfly", "mongoose", "monitorlizard", "moose", "morayeel",
      "mosquito", "moth", "mountaingoat", "mountaingorilla", "mourningdove", "muddauber", "mule", "muledeer", "muskrat", "mussel",
      "newt", "nightingale", "nilgai", "nurseshark", "nuthatch", "olm", "onager", "opossum", "orangutan", "oriole",
      "oryx", "osprey", "ostrich", "otter", "ox", "oyster", "paca", "pacificnurseshark", "pademelon", "paintedturtle",
      "pallasscat", "panda", "pandabear", "panther", "paperwasp", "parakeet", "partridge", "peacock", "peafowl", "pelican",
      "perch", "pheasant", "pigeon", "pike", "pilotwhale", "piranha", "pitviper", "plankton", "plover", "poisondartfrog",
      "polecat", "pony", "porbeagleshark", "porcupine", "porpoise", "possum", "prairiedog", "prawn", "przewalskishorse", "pudu",
      "pufferfish", "puffin", "python", "quail", "raccoon", "raccoondog", "rainbowtrout", "rat", "rattlesnake", "raven",
      "ray", "redfox", "redpanda", "redsquirrel", "redwolf", "reindeer", "rhea", "rhinoceros", "riverdolphin", "riverotter",
      "roadrunner", "robin", "roedeer", "rook", "rooster", "sable", "sailfish", "salamander", "salmon", "salmonshark",
      "sambar", "sandcat", "sanddollar", "sandpiper", "sardine", "scallop", "scorpion", "seaanemone", "seacucumber", "seagull",
      "seal", "sealion", "seaotter", "seasponge", "seaturtle", "serval", "shieldbug", "shrew", "shrimp", "siamang",
      "skate", "skink", "skunk", "skylark", "slug", "smallmouthbass", "snail", "snapper", "snappingturtle", "snowleopard",
      "snowyowl", "sole", "sparrow", "spermwhale", "spinnerdolphin", "sponge", "spoonbill", "springbok", "springhare", "squid",
      "starfish", "starling", "stingray", "stinkbug", "stoat", "stork", "stripedhyena", "sturgeon", "sunbear", "surgeonfish",
      "swallow", "swan", "swift", "swordfish", "tadpole", "tamandua", "tayra", "termite", "tern", "thrush",
      "thylacine", "tick", "tigershark", "tilapia", "timberrattlesnake", "timberwolf", "toad", "tortoise", "toucan", "treefrog",
      "trout", "tuna", "turkey", "urchin", "vampirebat", "vicuna", "viper", "vole", "vulture", "walkingstick",
      "wallaroo", "walleye", "walrus", "wapiti", "warbler", "wasp", "waterboatman", "waterbuffalo", "weasel", "whaleshark",
      "whippoorwill", "whiterhino", "whitetaileddeer", "whitetipreefshark", "wildcat", "wildebeest", "wolfspider", "woodduck", "woodpecker", "worm",
      "wren", "yak", "yellowjacket", "zebu"
    ],
    [
      "aardvark", "aardwolf", "africanclawedfrog", "africangoldenwolf", "africangrey", "africangreyparrot", "africanwildcat", "africanwilddog", "agama", "americanblackduck",
      "americanwigeon", "andeanmountaincat", "anemone", "anglerfish", "angwantibo", "anhinga", "anteater", "antlion", "arabiancarpetshark", "arapaima",
      "archerfish", "arcticchar", "arctichare", "argentineant", "argentinetegu", "armadillo", "arowana", "assassinbug", "atlanticsharpnoseshark", "atlasmoth",
      "auk", "australiansharpnoseshark", "australianweaselshark", "avocet", "axolotl", "ayeaye", "babirusa", "badger", "barbarymacaque", "basilisk",
      "batearedfox", "beadedlizard", "beeeater", "beluga", "belugasturgeon", "bengalfox", "bichir", "bigeyesandtiger", "bigeyethreshershark", "bilby",
      "birdofparadise", "bittern", "blackbackedjackal", "blackbullhead", "blackfootedcat", "blesbok", "blindshark", "blobfish", "blowfish", "bluecrab",
      "bluegreycarpetshark", "bluetonguedskink", "bluewingedteal", "bluntnosesixgillshark", "bongo", "bonnetheadshark", "bonobo", "booby", "boomslang", "borneobroadfinshark",
      "bowerbird", "bowfin", "boxelderbug", "boxfish", "braziliansharpnoseshark", "broadfinshark", "broadnosesevengillshark", "brownbullhead", "brownsnake", "bufflehead",
      "bulletant", "bullsnake", "burbot", "burmesebambooshark", "bushbaby", "bushbuck", "bustard", "butterflyfish", "caddisfly", "canvasback",
      "capebuffalo", "capuchin", "capuchinmonkey", "capybara", "caribbeansharpnoseshark", "carpetpython", "cassowary", "cecropiamoth", "chamois", "chinchilla",
      "chub", "chuckwalla", "cicadakiller", "cinnamonteal", "cisco", "cockatoo", "coconutcrab", "coelacanth", "collaredlizard", "colobus",
      "commonbrushtailpossum", "commoneider", "commonmerganser", "commonopossum", "commonringtailpossum", "conch", "conure", "cookiecuttershark", "coot", "corsacfox",
      "crabeatingfox", "crownedcrane", "cuttlefish", "dace", "daggernoseshark", "danio", "daygecko", "deathadder", "deserthedgehog", "desertiguana",
      "diamondback", "dianamonkey", "discus", "dobsonfly", "dollyvarden", "douclangur", "draco", "drill", "duiker", "dungbeetle",
      "dungenesscrab", "duskyshark", "easterngreykangaroo", "echidna", "eclectus", "eider", "eland", "emperormoth", "emperorpenguin", "epauletteshark",
      "ethiopianwolf", "europeanperch", "eyelashviper", "fencelizard", "fennec", "ferret", "fiddlercrab", "figwasp", "firebrat", "fishfly",
      "flatheadedcat", "floridagar", "flyingdragon", "flyingfrog", "freshwaterdrum", "frigatebird", "frilledlizard", "fulmar", "gaboonviper", "galah",
      "galapagosbullheadshark", "galapagosshark", "gallwasp", "gar", "gavial", "geladababoon", "gemsbok", "gerbil", "gharial", "giantanteater",
      "giantarmadillo", "giantisopod", "giantpacificoctopus", "giantwaterbug", "giantweta", "gilamonster", "glasscatfish", "glassfrog", "glasslizard", "goldenjackal",
      "gophersnake", "gourami", "grayling", "greatauk", "greatblueheron", "greaterbilby", "greenmamba", "greensunfish", "greybambooshark", "greylaggoose",
      "greysharpnoseshark", "grison", "guenon", "guillemot", "gundi", "gymnure", "hagfish", "hamadryasbaboon", "hammerhead", "harrier",
      "hartebeest", "harvesterant", "hasseltsbambooshark", "hawkmoth", "hawksbillturtle", "hellbender", "hirola", "hoaryfox", "hoatzin", "hognosesnake",
      "hooktoothshark", "hoopoe", "hornbill", "hornedlizard", "hornedtoad", "hornshark", "horseshoecrab", "howlermonkey", "hummingbirdmoth", "hyrax",
      "iberianlynx", "ibex", "ichneumonwasp", "indigosnake", "indri", "inlandtaipan", "irishhare", "irishstoat", "islandfox", "jabiru",
      "jackal", "jackrabbit", "jacksonschameleon", "japanesemacaque", "jesuslizard", "jewelbeetle", "junglecat", "kaka", "kea", "killdeer",
      "kingcrab", "kingpenguin", "kissingbug", "kite", "kitfox", "kiwi", "kiwibird", "klipspringer", "kookaburra", "krait",
      "kudu", "lacewing", "lamprey", "langoustine", "lanternfly", "leafcutterant", "leafhopper", "leafinsect", "lechwe", "leglesslizard",
      "leopardgecko", "lionfish", "liontailedmacaque", "loach", "loggerheadturtle", "longearedhedgehog", "lorikeet", "loris", "lunamoth", "lynx",
      "lyrebird", "manatee", "mandrill", "mangabey", "marabou", "marineiguana", "marineotter", "markhor", "marmoset", "marmot",
      "mayfly", "mealybug", "meerkat", "merganser", "mexicanhornshark", "milkshark", "milkweedbug", "mithun", "molamola", "molly",
      "moloch", "monamonkey", "monitodelmonte", "moorhen", "morpho", "mountainzebra", "mourningcloak", "mouselemur", "muntjac", "muriqui",
      "muscovyduck", "muskellunge", "muskox", "muskturtle", "muteswan", "narwhal", "nautilus", "neontetra", "newguineasingingdog", "nightjar",
      "nilemonitor", "nudibranch", "nyala", "oarfish", "oceanicwhitetipshark", "ocelot", "omanbullheadshark", "orca", "oribi", "oscar",
      "pacarana", "pacificsharpnoseshark", "pacificspadenoseshark", "paddlefish", "paintedlady", "pallascat", "pantherchameleon", "parrotfish", "passengerpigeon", "patasmonkey",
      "pavementant", "peccary", "pelagicthreshershark", "pentailedtreeshrew", "peregrinefalcon", "petrel", "pharaohant", "piedtamarin", "pigtailedmacaque", "pika",
      "plainszebra", "platypus", "plecostomus", "polyphemusmoth", "portjacksonshark", "portuguesemanowar", "potoroo", "potto", "proboscismonkey", "ptarmigan",
      "puffadder", "puku", "puma", "pygmyhippo", "pygmyloris", "pygmymarmoset", "pygmyshark", "pygmytarsier", "quetzal", "quokka",
      "quoll", "racer", "rail", "ratel", "razorbill", "redadmiral", "redearedslider", "redkangaroo", "redtailedhawk", "rhesusmonkey",
      "rhinocerosbeetle", "rhinocerosiguana", "ribbonsnake", "ringtailedlemur", "roach", "roanantelope", "rockhyrax", "rudd", "ruffedlemur", "rustyspottedcat",
      "sableantelope", "saki", "sandhillcrane", "sandtigershark", "saola", "savannahmonitor", "sawfly", "scarab", "scarletibis", "scarletmacaw",
      "scoter", "seahare", "seahorse", "seanettle", "seapen", "seaslug", "seasnake", "seastar", "seaurchin", "secretarybird",
      "shearwater", "shoebill", "shorttailnurseshark", "sicklefinlemonshark", "sidestripedjackal", "sidewinder", "sifaka", "silkyshark", "silverfish", "siphonophore",
      "sitatunga", "skimmer", "skua", "slenderbambooshark", "sliteyeshark", "sloth", "slothbear", "slowloris", "slowworm", "smalleyehammerhead",
      "smalltoothsandtiger", "snipe", "snowcrab", "snowgoose", "snowshoehare", "spadenoseshark", "speartoothshark", "spectacledbear", "spidercrab", "spidermonkey",
      "spinydogfish", "sportivelemur", "springtail", "squirrelmonkey", "stagbeetle", "steenbok", "stonefish", "stonefly", "stormpetrel", "sugarglider",
      "sundacloudedleopard", "sunfish", "swallowtail", "swiftfox", "taipan", "takin", "tamarin", "tanager", "tapir", "tarantula",
      "tardigrade", "tarsier", "tasmaniandevil", "tawnynurseshark", "tegu", "teledu", "tench", "tenrec", "thornydevil", "threetoedsloth",
      "tibetanfox", "tigersnake", "titi", "tokaygecko", "topi", "trapjawant", "treehyrax", "treekangaroo", "triggerfish", "trogon",
      "trumpeterswan", "tuatara", "tucotuco", "turkeyvulture", "uakari", "uromastyx", "vaquita", "veiledchameleon", "velvetant", "vervetmonkey",
      "viceroy", "vinesnake", "viscacha", "wallaby", "warthog", "waterbuck", "watermonitor", "wateropossum", "watersnake", "waterstrider",
      "weaverant", "weedyseadragon", "weevil", "whipsnake", "whitefly", "whitenoseshark", "whitespottedbullheadshark", "whoopingcrane", "wildboar", "wisent",
      "wobbegong", "wolverine", "wombat", "woodcock", "woollyspidermonkey", "yapok", "zebrabullheadshark", "zorilla"
    ]
  ],
  // Name a color
  3: [
    [
      "black", "blue", "brown", "gray", "green", "orange", "orchid", "pink", "purple", "red",
      "sapphire", "thistle", "white", "wisteria", "yellow"
    ],
    [
      "beige", "cyan", "gold", "lavender", "magenta", "maroon", "navy", "silver", "teal", "turquoise"
    ],
    [
      "amber", "amethyst", "apricot", "aqua", "aubergine", "azure", "babyblue", "babypink", "banana", "brick",
      "bronze", "burgundy", "butter", "camel", "canary", "charcoal", "cherry", "chestnut", "chocolate", "cocoa",
      "coffee", "copper", "coral", "cornflower", "cream", "crimson", "darkblue", "darkgray", "darkgreen", "denim",
      "eggplant", "eggshell", "emerald", "fern", "forestgreen", "graphite", "hazel", "hotpink", "hunter", "indigo",
      "indigoblue", "ivory", "jade", "khaki", "lemon", "lightblue", "lightgray", "lightgreen", "lilac", "lime",
      "limegreen", "mint", "moss", "mustard", "navyblue", "offwhite", "olive", "peach", "pearl", "pewter",
      "pine", "platinum", "plum", "rose", "royalblue", "ruby", "rust", "sage", "salmon", "sand",
      "scarlet", "seafoam", "seagreen", "skyblue", "slate", "steelblue", "tan", "tangerine", "terracotta", "topaz",
      "violet", "walnut", "wine"
    ],
    [
      "absinthe", "alabaster", "amaranth", "aquamarine", "bisque", "buff", "byzantium", "carmine", "carnelian", "celadon",
      "cerise", "champagne", "cinnabar", "citron", "cobalt", "cochineal", "coquelicot", "cornsilk", "ebony", "egyptianblue",
      "eucalyptus", "fawn", "firebrick", "flax", "fluorescentgreen", "fuchsia", "gainsboro", "gamboge", "garnet", "goldenrod",
      "hanblue", "hanpurple", "harlequin", "heliotrope", "henna", "indigodye", "jasmine", "lapis", "lapislazuli", "linen",
      "mahogany", "maize", "malachite", "malachitegreen", "mauve", "ochre", "onyx", "opal", "orangered", "periwinkle",
      "razzmatazz", "russet", "saffron", "sepia", "sienna", "smaragdine", "tomato", "tyrian", "tyrianpurple", "ultramarine",
      "umber", "verdigris", "vermillion"
    ]
  ],
  // Name a sport
  4: [
    [
      "baseball", "basketball", "bowling", "boxing", "bungeejumping", "canyoneering", "football", "footballsoccer", "golf", "hockey",
      "iceclimbing", "iceskating", "racewalking", "rappelling", "running", "soccer", "swimming", "tennis", "trackandfield", "volleyball",
      "ziplining"
    ],
    [
      "badminton", "cricket", "cycling", "gymnastics", "mixedmartialarts", "rugby", "skiing", "surfing", "taichi", "wrestling"
    ],
    [
      "3x3basketball", "abseiling", "airsoft", "americanfootball", "aquathlon", "archery", "armwrestling", "artisticswimming", "aussierules", "australianrulesfootball",
      "barrelracing", "basejumping", "beachvolleyball", "beerpong", "billiards", "birling", "bmx", "boccia", "bodyboarding", "bodybuilding",
      "bouldering", "bowls", "boxlacrosse", "broomball", "bullriding", "cabertoss", "canyoning", "capoeira", "caving", "cheerleading",
      "cliffdiving", "climbing", "coasteering", "cornhole", "crosscountry", "crossfit", "darts", "discgolf", "discus", "diving",
      "dodgeball", "dragonboatracing", "dressage", "duathlon", "equestrian", "f1", "fellrunning", "fencing", "fieldhockey", "fieldlacrosse",
      "figureskating", "fishing", "flagfootball", "flipcup", "floorball", "footbag", "formula1", "frisbee", "frisbeegolf", "futsal",
      "gaelicfootball", "goalball", "hackysack", "hammerthrow", "handball", "highdiving", "highjump", "highlandgames", "hiking", "horseball",
      "horseracing", "horseriding", "hunting", "hurdles", "icehockey", "indoorclimbing", "inlinehockey", "javelin", "jiujitsu", "judo",
      "jumprope", "karate", "kendo", "kickball", "kickboxing", "kitesurfing", "kravmaga", "lacrosse", "lawnbowls", "logrolling",
      "longjump", "marathon", "minigolf", "modernpentathlon", "motocross", "mountaineering", "muaythai", "nascar", "openwaterswimming", "padel",
      "paintball", "paragliding", "parkour", "pencaksilat", "pentathlon", "pickleball", "pool", "powerlifting", "racing", "rafting",
      "relay", "ringette", "rockclimbing", "rodeo", "rollerhockey", "rollerskating", "rounders", "rowing", "rugbyleague", "rugbyunion",
      "sailing", "sanda", "scubadiving", "sevenasiderugby", "showjumping", "shuffleboard", "sittingvolleyball", "skateboarding", "skating", "skijumping",
      "skydiving", "sledding", "sledgehockey", "snooker", "snorkeling", "snowboarding", "softball", "spelunking", "sportclimbing", "sprinting",
      "standuppaddleboarding", "steeplechase", "stickball", "streethockey", "strongman", "sumo", "tabletennis", "taekwondo", "tball", "teamhandball",
      "tentpegging", "tetherball", "toboggan", "touchfootball", "touchrugby", "track", "trailrunning", "triathlon", "triplejump", "tugofwar",
      "ultramarathon", "underwaterhockey", "unihockey", "wakeboarding", "wakesurfing", "wallyball", "waterpolo", "waterskiing", "weightlifting", "wheelchairbasketball",
      "wheelchairrugby", "whitewaterrafting", "wiffleball", "wushu"
    ],
    [
      "aikido", "alpineskiing", "apnea", "baduk", "beachsoccer", "biathlon", "bobsled", "bobsleigh", "bocce", "bossaball",
      "boules", "brazilianjiujitsu", "camogie", "candlepinbowling", "canoeing", "canoepolo", "carrom", "chinlone", "claypigeonshooting", "competitivedancing",
      "croquet", "crosscountryskiing", "crossminton", "curling", "cycleball", "cyclepolo", "dambe", "decathlon", "dogsledding", "dragonboat",
      "duckpin", "duckpinbowling", "esports", "fistball", "flyfishing", "footgolf", "footvolley", "freediving", "freestyleskiing", "gaelichandball",
      "gisaengdo", "go", "gungdo", "hanggliding", "hapkido", "heptathlon", "horseshoes", "iaido", "icecrossdownhill", "icedancing",
      "icesailing", "jaialai", "jegichagi", "jetskiing", "jokgu", "kabaddi", "kayaking", "khokho", "kiteboarding", "kokboru",
      "kuksoolwon", "kumdo", "kurash", "kyudo", "laamb", "landsailing", "leagueoflegends", "lethwei", "luge", "lumberjack",
      "mallakhamb", "mogulskiing", "mountedarchery", "naginata", "netball", "ninepins", "nordiccombined", "nordicskiing", "orienteering", "paddleboarding",
      "pehlwani", "pelota", "pesapallo", "petanque", "platformtennis", "polevault", "polo", "polocrosse", "quidditch", "racketlon",
      "racquetball", "realtennis", "roadbowling", "rugbysevens", "sambo", "savate", "sculling", "sepakraga", "shooting", "shorttrack",
      "shotput", "silambam", "sirum", "skeetshooting", "skeleton", "skicross", "skijoring", "skimountaineering", "skittles", "skyrunning",
      "snowboardcross", "snowshoeing", "soccertennis", "spearfishing", "speedball", "speedminton", "speedskating", "squash", "ssireum", "starcraft",
      "stoolball", "subak", "taekkyeon", "tangsoodo", "tchoukball", "telemark", "teqball", "tobogganing", "trapshooting", "tuho",
      "ultimatefrisbee", "underwaterrugby", "windsurfing", "wingfoil", "wingsuitflying", "yachting", "yutnori"
    ]
  ],
  // Name a pizza topping
  5: [
    [
      "bacon", "bellpepper", "biltong", "blackolive", "cheese", "guanciale", "ham", "mozzarella", "mushroom", "olive",
      "onion", "pepper", "pepperoni", "pineapple", "sausage", "shrimp", "smokedsalmon"
    ],
    [
      "anchovy", "basil", "beef", "chicken", "garlic", "jalapeno", "meatball", "roastedgarlic", "spinach", "tomato"
    ],
    [
      "ackee", "alfredo", "americancheese", "anchovies", "artichokehearts", "baconbits", "bananapeppers", "bbqchicken", "bbqsauce", "blackolives",
      "blackpudding", "bluecheese", "broccoli", "broccolini", "buffalochicken", "buffalosauce", "bulgogi", "canadianbacon", "capicola", "caramelizedonion",
      "caramelizedonions", "cheddar", "cherrytomato", "chili", "chives", "chorizo", "cilantro", "clams", "corn", "creamcheese",
      "cremini", "currypotato", "eggplant", "extracheese", "falafel", "feta", "freshtomatoes", "galbi", "gochujangchicken", "gouda",
      "greenolive", "greenolives", "greenonion", "greenpepper", "greenpeppers", "grilledchicken", "groundbeef", "halloumi", "harissa", "hotdog",
      "hothoney", "hotpeppers", "hotsauce", "hummus", "italiansausage", "jalapenos", "jerkchicken", "kalamata", "kalamataolives", "kimchi",
      "koreanbarbecuebeef", "meatballs", "mushrooms", "oliveoil", "onions", "oregano", "paneer", "paneertikka", "parmesan", "parsley",
      "pepperjack", "pepperoncini", "peppers", "periperichicken", "pesto", "phillysteak", "plantain", "portobello", "pulledpork", "ranch",
      "redonion", "redonions", "redpepper", "redpepperflakes", "redpeppers", "roastedredpepper", "roastedredpeppers", "roma", "romatomatoes", "scallions",
      "shawarma", "shawarmachicken", "shiitake", "soppressata", "sourcream", "spicysausage", "steak", "sumac", "sundriedtomato", "sundriedtomatoes",
      "sweetcorn", "swiss", "tandoorichicken", "teriyakichicken", "tikka", "tikkamasala", "tomatoes", "tuna", "whitepudding", "whitesauce",
      "zucchini"
    ],
    [
      "almonds", "apple", "artichoke", "arugula", "asparagus", "balsamic", "balsamicglaze", "boar", "bologna", "bresaola",
      "burrata", "calamari", "caper", "capocollo", "caramelizedfennel", "chestnut", "clam", "coleslaw", "crab", "cranberry",
      "dates", "duck", "duckconfit", "egg", "fig", "figjam", "fontina", "fries", "frisee", "goatcheese",
      "gochujang", "gorgonzola", "gorgonzolaandpear", "guacamole", "honey", "hotsoppressata", "kale", "lamb", "lobster", "macandcheese",
      "manchego", "mascarpone", "mortadella", "mussels", "nachos", "octopus", "oyster", "peach", "pear", "pecorino",
      "pheasant", "pinenuts", "pistachio", "porcini", "potato", "potatochips", "prosciutto", "prosciuttocotto", "provolone", "pumpkin",
      "radicchio", "raisins", "rapini", "refriedbeans", "ricotta", "rosemary", "salami", "salsa", "sardine", "sesame",
      "spam", "speck", "squid", "sriracha", "stracciatella", "tacomeat", "truffle", "truffleoil", "walnut", "watercress"
    ]
  ],
  // Name a musical instrument
  6: [
    [
      "appalachiandulcimer", "autoharp", "bass", "belltree", "drum", "flute", "guitar", "jinglebells", "keyboard", "marktree",
      "piano", "saxophone", "sleighbells", "trumpet", "vielle", "violin", "windchimes"
    ],
    [
      "accordion", "banjo", "cello", "clarinet", "harmonica", "harp", "mbira", "oboe", "trombone", "tuba",
      "ukulele", "viola", "xylophone"
    ],
    [
      "acousticguitar", "agogo", "altoflute", "altohorn", "altorecorder", "altosax", "altosaxophone", "antara", "anvil", "archlute",
      "bagpipe", "bagpipes", "bajosexto", "balaban", "balafon", "bandolim", "bandoneon", "banjolele", "baritone", "baritonehorn",
      "baritonesax", "baritonesaxophone", "baritoneukulele", "bassclarinet", "bassdrum", "bassetclarinet", "bassethorn", "bassflute", "bassguitar", "bassrecorder",
      "basssaxophone", "basstrombone", "bells", "bendir", "berimbau", "bongo", "bongos", "bouzouki", "bugle", "cabasa",
      "carillon", "castanets", "cavaquinho", "celeste", "charango", "chime", "chimebar", "chimes", "chinacymbal", "clapper",
      "claves", "clavichord", "clavinet", "concertina", "conga", "congas", "contrabassbassoon", "contrabassclarinet", "contrabassflute", "contrabassoon",
      "cornet", "cornett", "cowbell", "crashcymbal", "cretanlyra", "crotales", "crumhorn", "cuatro", "cuica", "cymbal",
      "cymbals", "darbuka", "digitalpiano", "djembe", "dobro", "doublebass", "doublecontrabassflute", "drumkit", "drumset", "dulcian",
      "electricbass", "electricguitar", "electricorgan", "electricpiano", "englishhorn", "euphonium", "fiddle", "fife", "flageolet", "flexatone",
      "floortom", "flugelhorn", "fortepiano", "framedrum", "frenchhorn", "fujara", "gaida", "gayageum", "gemshorn", "geomungo",
      "ghatam", "gong", "grandpiano", "guiro", "guitarron", "guzheng", "hammereddulcimer", "hammondorgan", "handbells", "hangdrum",
      "harpsichord", "hawaiianguitar", "heckelphone", "highlandbagpipes", "hihat", "horn", "irishbouzouki", "irishwhistle", "jawharp", "jewsharp",
      "jug", "kettledrum", "keytar", "kickdrum", "kithara", "kora", "koto", "krummhorn", "laouto", "lapsteel",
      "liuqin", "lyre", "mandola", "maracas", "marimba", "mellophone", "mellotron", "melodica", "mizmar", "moog",
      "mouthharp", "mridangam", "musicalsaw", "nativeamericanflute", "ney", "noseflute", "oboedamore", "oceandrum", "ondesmartenot", "ophicleide",
      "organ", "pakhavaj", "pandeiro", "panflute", "panpipes", "pedalsteel", "piccolo", "piccolotrumpet", "pipa", "pipeorgan",
      "psaltery", "qanun", "quena", "rackett", "rainstick", "ratchet", "recorder", "recorderflute", "repinique", "requinto",
      "resonatorguitar", "rhodes", "ridecymbal", "sackbut", "sarod", "sarrusophone", "saz", "serpent", "shaker", "shakuhachi",
      "shamisen", "shawm", "shehnai", "siku", "siren", "slapstick", "slideguitar", "slidewhistle", "smallpipes", "snaredrum",
      "sopilka", "sopranorecorder", "sopranosax", "sopranosaxophone", "spinet", "splashcymbal", "spoons", "steeldrum", "steelpan", "subcontrabassflute",
      "surdo", "swaneewhistle", "synthesizer", "tabla", "taiko", "talkingdrum", "tambour", "tambourine", "tamtam", "tanpura",
      "templeblocks", "tenorbanjo", "tenorhorn", "tenorrecorder", "tenorsax", "tenorsaxophone", "tenorukulele", "thumbpiano", "thundersheet", "timbales",
      "timpani", "timple", "tinwhistle", "tiple", "tomtom", "tonguedrum", "toypiano", "tres", "triangle", "tubularbells",
      "twelvestringguitar", "uilleannpipes", "uprightpiano", "veena", "vibraphone", "vibraslap", "vihuela", "virginal", "voice", "wagnertuba",
      "washboard", "waterphone", "whip", "whistle", "woodblock", "wurlitzer", "yangqin", "zampona", "zurna"
    ],
    [
      "accordina", "accordola", "acmesiren", "adufe", "adungu", "aeolianharp", "afoxe", "afuche", "agida", "agogobells",
      "agung", "airhorn", "alboka", "alfaia", "algaita", "alphorn", "anbau", "angklung", "antranh", "apito",
      "arghul", "ashiko", "atabaque", "atenteben", "atumpan", "aulochrome", "aulos", "axatse", "aztecdeathwhistle", "babendil",
      "baglama", "balalaika", "bamboula", "bandura", "bangu", "banhu", "bansuri", "bassoon", "batadrum", "bawu",
      "bayan", "begena", "berimbaudebarriga", "bianzhong", "bifora", "biniou", "binzasara", "birbyne", "biwa", "blul",
      "bodhran", "bombard", "bombarde", "bonang", "boomwhacker", "buccina", "bucium", "buk", "bukkehorn", "bullroarer",
      "bungkaka", "buttonaccordion", "cabaza", "cajon", "calliope", "calung", "candombedrums", "carnyx", "caxixi", "celesta",
      "celticharp", "chajchas", "chalumeau", "chenda", "chimta", "ching", "ciaramella", "cimpoi", "cittern", "clapstick",
      "clarytone", "cocktaildrum", "concertharp", "conch", "congadrum", "contraaltoclarinet", "contrabassoonophone", "contrabassophone", "contraforte", "cornamuse",
      "cornu", "cromorne", "crwth", "crystalbaschet", "crystallophone", "cultrun", "dabakan", "daegeum", "daf", "damaru",
      "danbau", "danso", "darkhuang", "davul", "daxophone", "dayereh", "dhimay", "dhol", "dholak", "didgeridoo",
      "didjeribone", "dilruba", "diple", "dizi", "djembedrum", "djembefola", "djundjun", "dombra", "domra", "doumbek",
      "dulcimer", "dulzaina", "dundun", "dungdkar", "dunun", "dutar", "dvoyanka", "eflatclarinet", "ekwe", "elathalam",
      "erxian", "esraj", "ferrinho", "flabiol", "flumpet", "flutina", "folgerphone", "frula", "gabbang", "gaita",
      "gambang", "gamelan", "gandingan", "gangsa", "ganza", "gaohu", "gayageumzither", "gender", "ghungroo", "glassarmonica",
      "glockenspiel", "gogona", "gongue", "gralla", "grancassa", "guayo", "gudugudu", "guira", "guqin", "gusli",
      "haegeum", "handchime", "handpan", "hang", "hano", "hardangerfiddle", "harmoneon", "harmonium", "helicon", "heligonka",
      "hichiriki", "hne", "horagai", "hosho", "hotchiku", "hulusi", "hyoshigi", "idakka", "inci", "jamblock",
      "janggu", "jing", "jouhikko", "kabosy", "kagul", "kagurabue", "kakko", "kalaleng", "kalimba", "kamancheh",
      "kanjira", "kankles", "kantele", "kanun", "karinding", "kaval", "kawala", "kayamb", "kazoo", "kebero",
      "kecer", "kemanak", "kempul", "kendang", "kenong", "keyedbugle", "khene", "khlui", "khol", "khongwong",
      "kkwaenggwari", "klongyao", "kokle", "kompang", "koncovka", "kortholt", "kpanlogo", "krar", "kuhlohorn", "kulintang",
      "kuzhal", "lali", "lambegdrum", "langeleik", "launeddas", "leverharp", "likembe", "limbe", "lituus", "lokole",
      "lujon", "lur", "lute", "madal", "mandolin", "marovany", "masenqo", "mazhar", "melodeon", "morinhuur",
      "morinkhuur", "mukkuri", "musette", "nadaswaram", "nagara", "nailviolin", "naqareh", "ngoni", "nyatiti", "nyckelharpa",
      "ocarina", "octoban", "octobass", "octobassoon", "odaiko", "okedodaiko", "omnichord", "otamatone", "otsuzumi", "pahu",
      "pakhawaj", "pandero", "parai", "patola", "pattala", "pedalharp", "pianoaccordion", "piffero", "pin", "piri",
      "ponglang", "qilaut", "quijada", "rabab", "ranatek", "rebab", "rebana", "rebec", "reyong", "riq",
      "rototoms", "ruan", "rubab", "rudraveena", "sabar", "saenghwang", "samulnori", "santoor", "santur", "sanxian",
      "sanza", "sarangi", "saron", "saung", "semantron", "setar", "shekere", "sheng", "sho", "shofar",
      "sihu", "singingbowl", "sistrum", "sitar", "slenthem", "sogo", "songloan", "sopraninosaxophone", "sousaphone", "stylophone",
      "subcontrabasssax", "suona", "talempong", "talharpa", "tamborim", "tanbur", "tar", "tarogato", "teponaztli", "thavil",
      "theremin", "tinflute", "tingsha", "tombak", "tomtoms", "tovshuur", "trembita", "tsuzumi", "tubax", "tumbak",
      "txalaparta", "udu", "valiha", "veuze", "viol", "violadagamba", "violadamore", "vuvuzela", "washint", "xiao",
      "xun", "yanggeumdulcimer", "yatga", "yuka", "zabumba", "zampogna", "zarb", "zhongruan", "zhuiqin", "zill",
      "zither"
    ]
  ],
  // Name a vegetable
  7: [
    [
      "bellpepper", "bitterleaf", "broccoli", "carolinareaper", "carrot", "cayenne", "celery", "corn", "cucumber", "ewedu",
      "greenbean", "lettuce", "mushroom", "onion", "pepper", "pimiento", "potato", "pumpkin", "scotchbonnet", "spinach",
      "sweetpotato", "thaichili", "tomato"
    ],
    [
      "asparagus", "beet", "cabbage", "cauliflower", "eggplant", "garlic", "greencabbage", "kale", "pea", "radish",
      "squash", "turnip", "zucchini"
    ],
    [
      "acornsquash", "alfalfa", "amaranthleaves", "anaheim", "anise", "artichoke", "arugula", "ashgourd", "bamboo", "bambooshoots",
      "bananaflower", "bananapepper", "bean", "beans", "beansprouts", "beetgreens", "belgianendive", "bibblettuce", "bittermelon", "blackbeans",
      "blackradish", "bostonlettuce", "bottlegourd", "broadbeans", "broccolirabe", "brusselssprout", "brusselssprouts", "burdockroot", "butterlettuce", "butternutsquash",
      "calabash", "calabaza", "cassava", "cassavaleaves", "celosia", "chanterelle", "chickpeas", "chicory", "chilipepper", "chinesebroccoli",
      "chinesechives", "chive", "chives", "chrysanthemumgreens", "cipollini", "cleome", "cocoyam", "collardgreens", "collards", "cremini",
      "dandelion", "dandeliongreens", "delicata", "delicatasquash", "drumstick", "dulse", "edamame", "egusi", "enoki", "escarole",
      "favabeans", "flutedpumpkin", "frisee", "fuki", "gardenegg", "garlicchives", "garlicscape", "garlicscapes", "gherkin", "ghostpepper",
      "ginger", "gourd", "greenpepper", "habanero", "heartsofpalm", "hubbardsquash", "huitlacoche", "iceberg", "ivygourd", "jalapeno",
      "kabocha", "kangkong", "kelp", "kidneybeans", "kinome", "komatsuna", "kombu", "koreancabbage", "leaflettuce", "lentils",
      "limabeans", "loofah", "lotusroot", "lotusstem", "microgreens", "morel", "moringaleaves", "mustardgreens", "mustardroot", "myoga",
      "nagaimo", "napacabbage", "nettle", "nori", "orache", "padron", "pattypansquash", "pearlonion", "peas", "perilla",
      "pickle", "pintobeans", "plantain", "poblano", "pointedgourd", "porcini", "portobello", "purplecauliflower", "purslane", "radicchio",
      "rainbowchard", "ramp", "redcabbage", "redonion", "redpepper", "renkon", "rhubarb", "ridgegourd", "romaine", "savoycabbage",
      "scallion", "scentleaf", "seabeans", "seaweed", "serrano", "shallot", "shiitake", "shiso", "snakegourd", "snappea",
      "snappeas", "snowpea", "snowpeas", "soybeans", "spaghettisquash", "spiderplant", "sprouts", "stringbean", "sugarsnap", "sukumawiki",
      "sweetcorn", "sweetonion", "swisschard", "takana", "taro", "tomatillo", "truffle", "turnipgreens", "udo", "ugu",
      "vidaliaonion", "wakame", "wallawalla", "warabi", "waterchestnut", "waterspinach", "whiteasparagus", "whiteonion", "wildgarlic", "wingedbeans",
      "wintermelon", "yam", "yamaimo", "yardlongbeans", "yellowonion", "yellowsquash", "yuchoy"
    ],
    [
      "agretti", "amaranth", "amaranthgreens", "arracacha", "balloonflowerroot", "beefsteaktomato", "bittergourd", "bokchoy", "bracken", "breadfruit",
      "broccolini", "callaloo", "celtuce", "chamnamul", "chard", "chayote", "cherrytomato", "chinesecabbage", "chioggiabeet", "chonggakradish",
      "choysum", "chwinamul", "crosne", "culantro", "daikon", "dallae", "dasheen", "deodeok", "doraji", "dureup",
      "eddoe", "endive", "fennel", "fenugreekleaves", "fiddlehead", "fiddleheadfern", "gailan", "galangal", "gobo", "goldenbeet",
      "gondre", "gosari", "grapetomato", "groundnut", "gumbo", "heirloomtomato", "holybasil", "hopniss", "horseradish", "japaneseeggplant",
      "jicama", "juteleaves", "jutesmallow", "kaffirlime", "kailan", "kohlrabi", "konjac", "koreanangelica", "koreanradish", "koreanzucchini",
      "leek", "lemongrass", "longbean", "maca", "malanga", "mangelwurzel", "mashua", "minari", "mitsuba", "molokhia",
      "mooli", "mugwort", "naengi", "napa", "nasu", "nopales", "okra", "pandan", "parsleyroot", "parsnip",
      "perillaleaves", "plumtomato", "purplecarrot", "ramps", "rapini", "raumuong", "redradish", "romatomato", "rutabaga", "samphire",
      "scorzonera", "seabeet", "seafennel", "seakale", "shepherdspurse", "shishito", "shungiku", "skirret", "sorrel", "ssuk",
      "sunchoke", "tannia", "taroleaves", "thaibasil", "thaieggplant", "turmericroot", "ulluco", "wasabi", "watercress", "watermelonradish",
      "wildchive", "wingedbean", "yacon", "yardlongbean", "yautia"
    ]
  ],
  // Name a car brand
  8: [
    [
      "ariel", "audi", "bentley", "bmw", "cadillac", "chevrolet", "dodge", "donkervoort", "ferrari", "ford",
      "honda", "hyundai", "jeep", "kia", "lamborghini", "lexus", "mazda", "mercedes", "nissan", "porsche",
      "rimac", "subaru", "tesla", "toyota", "volkswagen", "volvo", "vwgroup"
    ],
    [
      "saic"
    ],
    [
      "abarth", "acura", "aion", "alfa", "alfaromeo", "aptera", "astonmartin", "austin", "baic", "benz",
      "bugatti", "buick", "byd", "canoo", "changan", "chery", "chrysler", "daimler", "dr", "ds",
      "ducati", "fiat", "fisker", "gac", "geely", "generalmotors", "genesis", "gm", "gmc", "greatwallmotors",
      "harley", "hennessey", "infiniti", "iveco", "jaguar", "karma", "kawasaki", "kenworth", "landrover", "liauto",
      "lincoln", "lordstown", "lotus", "lucid", "lynkandco", "mack", "mahindra", "marutisuzuki", "maserati", "mclaren",
      "mg", "mgmotor", "mini", "minicooper", "mitsubishi", "moskvich", "nikola", "nio", "perodua", "peterbilt",
      "peugeot", "polestar", "polonez", "proton", "ram", "rangerover", "renault", "roewe", "rollsroyce", "rover",
      "saleen", "scania", "scion", "shelby", "skoda", "smart", "ssc", "suzuki", "tank", "tata",
      "vauxhall", "vinfast", "xpeng", "yamaha"
    ],
    [
      "alpine", "ambassador", "ashokleyland", "asiamotors", "bajaj", "baojun", "brilliance", "caterham", "citroen", "cupra",
      "dacia", "daewoo", "daihatsu", "datsun", "delage", "delahaye", "delorean", "dongfeng", "dsautomobiles", "faw",
      "foton", "fso", "gaz", "greatwall", "haval", "hero", "hindustan", "hindustanmotors", "hino", "hispanosuiza",
      "holden", "hongqi", "hsv", "hummer", "irankhodro", "isuzu", "jac", "lada", "lancia", "leapmotor",
      "lifan", "lynkco", "maruti", "maybach", "mercury", "mitsuoka", "morgan", "moskvitch", "oldsmobile", "opel",
      "ora", "oullimmotors", "pagani", "paykan", "plymouth", "pontiac", "protomotors", "renaultkorea", "rivian", "royalenfield",
      "saab", "saipa", "saturn", "seat", "simca", "singer", "spyker", "ssangyong", "studebaker", "talbot",
      "tatra", "trabant", "tvr", "tvs", "uaz", "volga", "wartburg", "wuling", "yugo", "zastava",
      "zeekr", "zil"
    ]
  ],
  // Name a dog breed
  9: [
    [
      "beagle", "boxer", "bulldog", "cardiganwelshcorgi", "chihuahua", "corgi", "dachshund", "dalmatian", "germanshepherd", "goldenretriever",
      "greatdane", "husky", "labrador", "lhasaapso", "pembrokewelshcorgi", "pitbull", "pomeranian", "poodle", "pug", "rottweiler",
      "shihtzu"
    ],
    [
      "akita", "australianshepherd", "bordercollie", "cockerspaniel", "collie", "doberman", "maltese", "shibainu"
    ],
    [
      "airedale", "alaskankleekai", "americanbulldog", "americanenglishcoonhound", "americanleopardhound", "anatolian", "appenzeller", "aussiedoodle", "australiancattledog", "bassethound",
      "beardedcollie", "bedlington", "belgianmalinois", "bernese", "bernesemountaindog", "bichonfrise", "bloodhound", "bluehealer", "boerboel", "borderterrier",
      "bostonterrier", "bouvier", "brittany", "bullmastiff", "bullterrier", "cairn", "canecorso", "caravanhound", "cavalierkingcharlesspaniel", "cavapoo",
      "chowchow", "cockapoo", "doguedebordeaux", "dutchshepherd", "dutchsmoushond", "easteuropeanshepherd", "englishbulldog", "englishmastiff", "englishsetter", "englishspringerspaniel",
      "entlebucher", "foxterrier", "frenchbulldog", "germanshorthairedpointer", "germanwirehairedpointer", "giantschnauzer", "goldendoodle", "gordonsetter", "greatpyrenees", "greyhound",
      "groenendael", "havanese", "heeler", "indianpariahdog", "irishredandwhitesetter", "irishsetter", "irishterrier", "irishwolfhound", "italiangreyhound", "jackrussell",
      "japanesechin", "japanesespitz", "kangal", "kelpie", "kerrybeagle", "kerryblue", "kingcharles", "kingcharlesspaniel", "kombai", "labradoodle",
      "lakeland", "lhasa", "malamute", "maltipoo", "mastiff", "miniatureamericanshepherd", "miniaturepinscher", "miniaturepoodle", "miniatureschnauzer", "minipoodle",
      "minpin", "mutt", "neapolitanmastiff", "newfoundland", "oldenglishsheepdog", "papillon", "pekingese", "pharaohhound", "pitbullterrier", "pointer",
      "polishhound", "portuguesesheepdog", "puggle", "ratterrier", "retriever", "rhodesianridgeback", "roughcollie", "russianspaniel", "saintbernard", "samoyed",
      "schnauzer", "schnoodle", "scottishdeerhound", "scottishterrier", "setter", "sharpei", "sheltie", "shepherd", "shetlandsheepdog", "siberianhusky",
      "silky", "softcoatedwheatenterrier", "spaniel", "springerspaniel", "staffordshire", "staffy", "standardpoodle", "standardschnauzer", "terrier", "tibetanspaniel",
      "tibetanterrier", "toypoodle", "weimaraner", "welshterrier", "westie", "yorkshireterrier"
    ],
    [
      "affenpinscher", "afghanhound", "africanis", "aidi", "akitainu", "aksaraymalaklisi", "alanoespanol", "alapahabluebloodbulldog", "alopekis", "alpinedachsbracke",
      "americanbully", "americanfoxhound", "americanpitbullterrier", "americanstaffordshireterrier", "americanwaterspaniel", "anatolianshepherd", "andalusianterrier", "anglofrancaisdepetitevenerie", "ariegepointer", "basenji",
      "belgiantervuren", "bergamasco", "bergamascoshepherddog", "blackandtancoonhound", "bluetickcoonhound", "bohemianspotteddog", "borzoi", "boykin", "boykinspaniel", "briard",
      "canaandog", "carolinadog", "catahoula", "centralasianshepherd", "ceskyterrier", "chesapeakebayretriever", "chinook", "chippiparai", "chonqingdog", "clumberspaniel",
      "coonhound", "cotondetulear", "curlycoatedretriever", "danishspitz", "denmarkfeist", "dikkulak", "dogoargentino", "dogosardesco", "doguebrasileiro", "donggyeongi",
      "drever", "dunker", "ecuadorianhairlessdog", "englishfoxhound", "englishtoyspaniel", "erbitxakur", "estonianhound", "estrelmountaindog", "fieldspaniel", "filabrasileiro",
      "flatcoatedretriever", "floridacrackercur", "formosanmountaindog", "foxhound", "gauchosheepdog", "georgianshepherd", "germanpointer", "germanroughhairedpointer", "germanspaniel", "glenofimaal",
      "glenofimaalterrier", "harrier", "ibizanhound", "indianpariah", "irishwaterspaniel", "jejudog", "kaikadi", "kamchatkasleddog", "karakachan", "karelofinnishlaika",
      "kars", "keeshond", "khala", "kintamani", "kokoni", "komondor", "koolie", "kromfohrlander", "kuchi", "kunma",
      "kurdishmastiff", "kuvasz", "lagottoromagnolo", "lai", "laizhouhong", "landseer", "langqing", "leonberger", "levrierosardo", "liangshandog",
      "lithuanianhound", "lobitoherreno", "lowchen", "lucasterrier", "lundehund", "lupoitaliano", "macedonianshepherddog", "mackenzieriverhusky", "mahrattahound", "maneto",
      "mantiqueirashepherd", "markiesje", "miniaturebullterrier", "mudholhound", "mudi", "norfolkterrier", "norwichterrier", "novascotiaducktollingretriever", "parsonrussellterrier", "plotthound",
      "podencocanario", "podencovalenciano", "poitevin", "pontaudemerspaniel", "porcelaine", "portuguesepodengo", "portuguesepointer", "portuguesewaterdog", "posavachound", "pudelpointer",
      "puli", "pumi", "pungsan", "pyreneanshepherd", "rafeirodoalentejo", "rampurgreyhound", "rastreadorbrasileiro", "ratoneromurciano", "redbonecoonhound", "rizekoyun",
      "romanianmioriticshepherddog", "romanianravenshepherddog", "russoeuropeanlaika", "ryukyu", "saintmiguelcattledog", "saintusugespaniel", "saluki", "sapsali", "sarabi", "sarailhound",
      "sardinianshepherddog", "schapendoes", "schillerstovare", "schipperke", "spanishwaterdog", "spinone", "staffordshirebullterrier", "sussexspaniel", "taiwandog", "thaibangkaew",
      "thaibangkaewdog", "tibetanmastiff", "toller", "tosa", "treeingwalkercoonhound", "vizsla", "welshspringer", "welshspringerspaniel", "whippet", "wirefoxterrier"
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
      "c", "csharp", "css", "html", "java", "javascript", "mumps", "python", "sql"
    ],
    [
      "clojure", "cplusplus", "dart", "elm", "fsharp", "go", "groovy", "julia", "kotlin", "lua",
      "matlab", "objectivec", "php", "ruby", "rust", "scala", "swift", "typescript", "visualbasic", "visualbasicnet"
    ],
    [
      "abap", "algol", "apex", "applescript", "arduino", "awk", "bash", "basic", "blockly", "carbon",
      "chapel", "chezscheme", "commonlisp", "crystal", "deluge", "factor", "gdscript", "gleam", "graphql", "guile",
      "haxe", "hy", "io", "janet", "json", "jsx", "labview", "latex", "logo", "logtalk",
      "markdown", "mathematica", "mojo", "nim", "octave", "odin", "perl", "pl1", "pony", "powershell",
      "processing", "purescript", "qbasic", "r", "racket", "raku", "reasonml", "rebol", "regex", "rescript",
      "rexx", "roc", "sas", "scratch", "sed", "shen", "spss", "stata", "tcl", "tsx",
      "vala", "vba", "verilog", "vhdl", "wasm", "webassembly", "wolfram", "xml", "yaml", "zig"
    ],
    [
      "ada83", "ada95", "algol58", "algol60", "algol68", "assembly", "bcpl", "bliss", "cmake", "cobol",
      "coffeescript", "delphi", "eiffel", "elixir", "erlang", "fish", "fishshell", "fortran", "freepascal", "haskell",
      "hcl", "hope", "jai", "jq", "lisp", "makefile", "miranda", "modula2", "modula3", "nix",
      "oberon", "oberon2", "objectpascal", "occam", "pascal", "pli", "plm", "plsql", "prolog", "reason",
      "sather", "scheme", "self", "simula", "smalltalk80", "snobol", "spitbol", "terraform", "tsql", "turbopascal",
      "unicon", "vlang", "zsh"
    ]
  ],
  // Name a planet or moon
  12: [
    [
      "earth", "jupiter", "mars", "mercury", "moon", "neptune", "pluto", "saturn", "uranus", "venus"
    ],
    [
      "callisto", "europa", "ganymede", "io", "titan"
    ],
    [
      "belinda", "bianca", "caliban", "ceres", "charon", "cordelia", "cressida", "deimos", "desdemona", "enceladus",
      "eris", "hyperion", "janus", "juliet", "kepler22b", "ophelia", "pandora", "phobos", "phoebe", "portia",
      "prospero", "proximab", "puck", "rosalind", "sycorax", "thebe", "trappist1e", "trappist1f", "trappist1g", "triton"
    ],
    [
      "adrastea", "amalthea", "ananke", "ariel", "carme", "dione", "dysnomia", "elara", "epimetheus", "galatea",
      "gonggong", "halimede", "haumea", "himalia", "iapetus", "leda", "lysithea", "metis", "mimas", "miranda",
      "naiad", "nereid", "oberon", "orcus", "pan", "prometheus", "proteus", "quaoar", "rhea", "sedna",
      "setebos", "sinope", "stephano", "tethys", "titania", "trinculo", "umbriel"
    ]
  ],
  // Name a Greek or Roman god
  13: [
    [
      "anteros", "aphrodite", "apollo", "ares", "artemis", "athena", "hades", "hera", "hermes", "jupiter",
      "mars", "neptune", "poseidon", "pothos", "venus", "zeus"
    ],
    [
      "demeter", "dionysus", "eros", "hephaestus", "hestia", "persephone"
    ],
    [
      "amphitrite", "ate", "atropos", "bacchus", "calliope", "chaos", "clio", "clotho", "cronus", "cupid",
      "deimos", "diana", "dike", "dione", "eirene", "erato", "euterpe", "gaia", "harmonia", "helios",
      "heracles", "himeros", "hyperion", "iapetus", "juno", "lachesis", "leto", "liber", "maia", "melpomene",
      "mercury", "metis", "minerva", "mors", "nereus", "nox", "oceanus", "pan", "phobos", "pluto",
      "polyhymnia", "proteus", "psyche", "saturn", "somnus", "terpsichore", "tethys", "thalia", "theia", "thetis",
      "triton", "urania", "uranus", "vulcan"
    ],
    [
      "aeolus", "aether", "aristaeus", "asclepius", "asteria", "atlas", "aurora", "bellona", "boreas", "carna",
      "ceres", "coeus", "concordia", "crius", "dispater", "eos", "erebus", "eris", "faunus", "fides",
      "flora", "fortuna", "glaucus", "hebe", "hecate", "hemera", "hypnos", "iris", "janus", "juventas",
      "libitina", "luna", "mithras", "mnemosyne", "morpheus", "nemesis", "nike", "nyx", "ops", "orcus",
      "pales", "pallas", "pax", "pomona", "pontus", "priapus", "prometheus", "quirinus", "salus", "selene",
      "sol", "spes", "sylvanus", "tartarus", "tellus", "thanatos", "themis", "tyche", "vertumnus", "vesta",
      "victoria", "zephyrus"
    ]
  ],
  // Name a board game
  14: [
    [
      "battleship", "checkers", "chess", "clue", "jenga", "kolowisawale", "monopoly", "morabaraba", "risk", "scrabble",
      "sorry"
    ],
    [
      "azul", "carcassonne", "codenames", "connectfour", "othello", "tickettoride"
    ],
    [
      "7wonders", "7wondersduel", "aggravation", "applestoapples", "arkhamhorror", "avalon", "axisandallies", "backgammon", "balderdash", "bananagrams",
      "bang", "bao", "battleline", "battleshipjunior", "betrayal", "betrayalathouseonthehill", "bingo", "boggle", "bohnanza", "bopit",
      "brassbirmingham", "calico", "candyland", "carcassonnehuntersandgatherers", "cardsagainsthumanity", "carrom", "castlesofburgundy", "catanjunior", "charades", "chinesecheckers",
      "chroniclesofcrime", "chutesandladders", "chutesandladdersjunior", "cluedo", "connect4", "connectfourjunior", "cootie", "cosmicencounter", "coup", "cranium",
      "cribbage", "dama", "decrypto", "diplomacy", "dobble", "dominion", "dominoes", "draughts", "dungeonsanddragons", "dutchblitz",
      "eldritchhorror", "escaperoomthegame", "exitthegame", "explodingkittens", "farkle", "fluxx", "forbiddendesert", "forbiddenisland", "frustration", "gameoflife",
      "ghostblitz", "go", "greatwesterntrail", "guesswho", "guesswhoextra", "halma", "hanabi", "hangman", "headbanz", "herdmentality",
      "hotels", "hungryhippos", "hungryhungryhippos", "janggi", "jengatetris", "justone", "kerplunk", "kingoftokyo", "labyrinth", "liarsdice",
      "life", "loveletter", "mafia", "mahjong", "makruk", "mancala", "mansionsofmadness", "mastermind", "monopolydeal", "monopolygamerjunior",
      "monopolyjunior", "mousetrap", "munchkin", "munchkinzombies", "mysterium", "onenightultimatewerewolf", "onenightwerewolf", "operation", "operationjunior", "ouija",
      "outburst", "oware", "pandemic", "pandemicreignofcthulhu", "passthepigs", "payday", "perfection", "perudo", "phase10", "pictionary",
      "pieface", "qbitz", "raceforthegalaxy", "resistance", "reversi", "risklegacy", "rummikub", "rushhour", "santorini", "scattergories",
      "scrabblejunior", "secrethitler", "sequence", "settlersofcatan", "sevenwonders", "sheriffofnottingham", "simon", "skipbo", "skullking", "skyjo",
      "smallworld", "snakesandladders", "sorryjunior", "spotit", "stratego", "sushigoparty", "tablut", "taboo", "tacocatgoatcheesepizza", "telestrations",
      "themind", "theresistance", "throwthrowburrito", "tickettoridejunior", "ticktacktoe", "tictactoe", "trivia", "trivialpursuit", "trouble", "tsuro",
      "twister", "unlock", "uno", "unstableunicorns", "upwords", "warhammer", "warofthering", "wavelength", "werewolf", "witsandwagers",
      "yahtzee", "yahtzeejunior", "zombicide"
    ],
    [
      "abalone", "abande", "advancedsquadleader", "ageofsteam", "agricola", "alquerque", "amazons", "americanmahjong", "arimaa", "arknova",
      "ashtachamma", "baolakiswahili", "battletech", "blokus", "bloodbowl", "brasslancashire", "breakthrough", "burmesechess", "carromboard", "cascadia",
      "caverna", "caylus", "chakkayer", "chaturanga", "connect6", "corintho", "crokinole", "dakon", "dayakattai", "descent",
      "dixit", "duneimperium", "dvonn", "empireofthesun", "everdell", "fidchell", "foodchainmagnate", "foxandgeese", "frosthaven", "gaiaproject",
      "gipf", "gloomhaven", "goa", "goita", "gomoku", "gonu", "hanafuda", "hansa", "havannah", "hereistand",
      "heroquest", "hex", "hive", "hnefatafl", "imperialassault", "ingenious", "jaipur", "jankenpon", "kalah", "kingdomino",
      "koikoi", "konane", "latrunculi", "linesofaction", "lordsofwaterdeep", "lostcities", "ludo", "makrukthaichess", "mehen", "ninemensmorris",
      "nyout", "onitama", "orleans", "pallanguzhi", "pandemiclegacy", "panzergeneral", "parcheesi", "patchwork", "pathsofglory", "patolli",
      "pente", "powergrid", "puertorico", "quoridor", "qwirkle", "railroadtycoon", "riichimahjong", "root", "royalgameofur", "sagrada",
      "schottentotten", "scythe", "seasons", "senet", "shisima", "shogi", "shutthebox", "sittuyin", "spacehulk", "spiritisland",
      "splendor", "squadleader", "sungka", "sushigo", "tak", "takenoko", "talisman", "teenpatti", "terraformingmars", "terramystica",
      "threekingdomschess", "throughtheages", "tigrisandeuphrates", "troyes", "tsoro", "twilightimperium", "twilightstruggle", "twixt", "tzolkin", "urgame",
      "viticulture", "warhammerquest", "wingspan", "wyrmspan", "xiangqi", "yinsh", "yutnori", "zertz", "zigzag"
    ]
  ],
  // Name a painter
  15: [
    [
      "dali", "davinci", "dekooning", "frankenthaler", "krasner", "michelangelo", "monet", "motherwell", "picasso", "pollock",
      "rembrandt", "vangogh", "warhol"
    ],
    [
      "botticelli", "edvardmunch", "kahlo", "matisse", "mfhussain", "munch", "raphael"
    ],
    [
      "abindranathtagore", "artemisia", "augusterenoir", "balthus", "basquiat", "bellini", "benton", "bierstadt", "blake", "bonnard",
      "braque", "bronzino", "burnejones", "caillebotte", "canaletto", "candidoportinari", "caravaggio", "cezanne", "chagall", "constable",
      "corot", "correggio", "daumier", "david", "degas", "derain", "diebenkorn", "diegorivera", "duchamp", "eakins",
      "edgardegas", "edouardmanet", "edwardhopper", "ernst", "fraangelico", "franciscogoya", "fuseli", "gainsborough", "gauguin", "gentileschi",
      "georgesseurat", "georgiaokeeffe", "gericault", "giacometti", "giorgione", "goya", "grantwood", "hartley", "hogarth", "hokusai",
      "homer", "hopper", "ingres", "jaminiroy", "jeanmichelbasquiat", "johns", "joseclementeorozco", "kandinsky", "klimt", "landseer",
      "lautrec", "leger", "magritte", "manet", "mantegna", "marcchagall", "markrothko", "michelangelobuonarroti", "millais", "mondrian",
      "morisot", "murillo", "okeeffe", "oswaldoguayasamin", "parmigianino", "paulgauguin", "pietmondrian", "pissarro", "pontormo", "remington",
      "renemagritte", "renoir", "reynolds", "ribera", "rockwell", "rossetti", "rothko", "rousseau", "rubens", "sandrobotticelli",
      "seurat", "signac", "sisley", "stubbs", "tiepolo", "titian", "toulouselautrec", "turner", "twombly", "tyebmehta",
      "uccello", "vandyck", "velazquez", "vermeer", "vigee", "vlaminck", "vuillard", "wassilykandinsky", "waterhouse", "wyeth",
      "zurbaran"
    ],
    [
      "aiweiwei", "angyeon", "arp", "banksy", "baselitz", "basilblackshaw", "benenwonwu", "bosch", "boucher", "bruegel",
      "carracci", "cassatt", "chardin", "chunkyungja", "church", "claude", "cole", "colinmiddleton", "courbet", "delacroix",
      "domenichino", "durer", "elanatsui", "elgreco", "emin", "eviehone", "fragonard", "francisbacon", "gerarddillon", "giotto",
      "girodet", "gorky", "greuze", "gros", "guardi", "guercino", "guoxi", "haring", "hiroshige", "hirst",
      "hockney", "holbein", "hughieodonoghue", "hunt", "irmastern", "jackbyeats", "jangseungeop", "jeongseon", "johnlavery", "kehindewiley",
      "kiefer", "kimdeuksin", "kimhongdo", "kimtschangyeul", "kimwhanki", "klee", "kline", "koons", "kusama", "labille",
      "lebrun", "leejungseob", "leeufan", "lichtenstein", "lorrain", "louislebrocquy", "lowry", "mainiejellett", "maryswanzy", "masaccio",
      "millet", "miro", "modigliani", "moran", "mucha", "nahyeseok", "nanoreid", "nash", "newman", "norahmcguinness",
      "parksookeun", "patrickscott", "paulhenry", "pierodellafrancesca", "polke", "poussin", "qibaishi", "raeburn", "rauschenberg", "reni",
      "richter", "rodericoconor", "romney", "ruscha", "russell", "sargent", "schiele", "seankeating", "shinsaimdang", "shinyunbok",
      "stella", "still", "sutherland", "takashimurakami", "tanguy", "thiebaud", "tintoretto", "utagawahiroshige", "vasari", "veronese",
      "watteau", "whistler", "williamleech", "williamorpen", "yayoikusama"
    ]
  ],
  // Name an ice cream flavor
  16: [
    [
      "butterpecan", "chocolate", "cookiedough", "cookiesandcream", "mintchocolatechip", "neapolitan", "rockyroad", "strawberry", "vanilla"
    ],
    [
      "blackcherry", "caramel", "coffee", "matcha", "pistachio", "rumraisin"
    ],
    [
      "almond", "andesmint", "applepie", "baileys", "banana", "bananafoster", "bananasplit", "birthdaycake", "biscoff", "blackraspberry",
      "blueberry", "bluemoon", "brownbreadicecream", "brownie", "browniebatter", "bubblegum", "butterbrickle", "butterfinger", "butterscotch", "butterscotchripple",
      "cakebatter", "campfire", "candycane", "caramelswirl", "cheesecake", "cherry", "cherrychocolatechunk", "cherrygarcia", "cherryvanilla", "chocolatechip",
      "chocolatechipcookiedough", "chocolatefudgebrownie", "chocolatemint", "chocolatepeanutbutter", "chunkymonkey", "churro", "cinnamon", "cinnamonroll", "coconut", "coffeechip",
      "coffeetoffee", "confetti", "cookie", "cookieandcream", "cookiebutter", "cookiemonster", "cottoncandy", "darkchocolate", "doublechocolate", "eggnog",
      "espresso", "falooda", "frenchvanilla", "frozenyogurt", "fudge", "fudgebrownie", "fudgeripple", "funfetti", "gelato", "ginger",
      "gingerbread", "grahamcracker", "grasshopper", "greentea", "gulabjamun", "hazelnut", "heathbar", "honey", "honeycomb", "honeylavender",
      "injeolmi", "irishcream", "jackfruit", "javachip", "kesarpista", "keylimepie", "kitkat", "koreanmelon", "kulfi", "lavender",
      "lemon", "lemonsorbet", "limesherbet", "mandm", "mango", "mangosorbet", "mangostickyrice", "maple", "maplewalnut", "marshmallow",
      "mint", "mintchip", "mintoreo", "mocha", "mochaalmondfudge", "moosetracks", "orange", "orangesherbet", "oreo", "paan",
      "peach", "peanutbutter", "peanutbuttercup", "peanutbutterfudge", "peanutbutterswirl", "pecan", "peppermint", "phishfood", "pinacolada", "pineapplesherbet",
      "pralinesandcream", "pumpkin", "rainbow", "rainbowsherbet", "raspberry", "raspberrysherbet", "redbean", "reeses", "roastedsoybean", "saltedcaramel",
      "seasaltandcaramel", "sherbet", "sitaphal", "smores", "snickers", "sorbet", "sprinkles", "strawberrycheesecake", "superman", "sweetcream",
      "sweetredbean", "tendercoconut", "tiramisu", "toffee", "toffeecrunch", "tuttifrutti", "twix", "ubecheesecake", "vanillabean", "walnut",
      "whitechocolate"
    ],
    [
      "amarena", "applecider", "avocado", "bacio", "bacon", "baklava", "balsamicstrawberry", "basil", "beet", "blackcurrant",
      "blackgarlic", "bourbon", "cajeta", "calamansi", "cardamom", "carrot", "carrotcake", "cassata", "cola", "cornflake",
      "creamsoda", "cucumber", "dates", "dondurma", "dulcedeleche", "durian", "earlgrey", "elderflower", "fig", "genmaicha",
      "gianduja", "goatcheese", "goatcheeseandfig", "grape", "guava", "halva", "hibiscus", "horchata", "huckleberry", "jasmine",
      "lavenderhoney", "lemongrass", "lychee", "maltedmilk", "mastic", "mazapan", "mochi", "nocciola", "oliveoil", "orangeblossom",
      "pandan", "papaya", "passionfruit", "peargorgonzola", "pomegranate", "pumpkinpie", "queso", "rootbeer", "rose", "rosemary",
      "rosewater", "saffron", "sakura", "soursop", "spumoni", "stracciatella", "sweetcorn", "sweetpotato", "tahini", "tamarind",
      "taro", "tartufo", "tequilalime", "thyme", "wasabi", "yuzu", "zuppainglese"
    ]
  ],
  // Name a scientist
  17: [
    [
      "avicenna", "curie", "darwin", "edison", "einstein", "franklin", "galen", "galileo", "hawking", "hippocrates",
      "newton", "tesla"
    ],
    [
      "archimedes", "bohr", "faraday", "kepler", "mariecurie", "mendel", "pasteur"
    ],
    [
      "akirayoshino", "aldrin", "alexanderfleming", "alhazen", "ampere", "antoinelavoisier", "aristotle", "armstrong", "averroes", "bell",
      "benjaminfranklin", "benz", "born", "boyle", "brahe", "burnell", "carlsagan", "carver", "cassini", "celsius",
      "copernicus", "cvraman", "dalton", "democritus", "diesel", "dirac", "dmitrimendeleev", "edwinhubble", "ellenochoa", "eratosthenes",
      "ernestwalton", "erwinschrodinger", "euclid", "fermi", "feynman", "fleming", "gagarin", "gellmann", "georgeboole", "goddard",
      "goodall", "gregormendel", "halley", "heisenberg", "herschel", "hertz", "hidekiyukawa", "higgs", "hipparchus", "hubble",
      "ivanpavlov", "jagadishchandrabose", "jamesclerkmaxwell", "janegoodall", "jemison", "johanneskepler", "johntyndall", "jonassalk", "joule", "kelvin",
      "korolev", "lavoisier", "leavitt", "lovelace", "maejemison", "marconi", "maxplanck", "maxwell", "mendeleev", "messier",
      "morse", "nicolauscopernicus", "ohm", "oppenheimer", "pauli", "pauling", "pavlov", "penrose", "planck", "ptolemy",
      "pythagoras", "richardfeynman", "robertboyle", "robertoppenheimer", "rubin", "rutherford", "sagan", "salk", "sallyride", "schrodinger",
      "siemens", "thales", "thorne", "turing", "tuyouyou", "tychobrahe", "volta", "vonbraun", "watson", "watt",
      "weinberg", "wernerheisenberg", "westinghouse", "williamrowanhamilton", "williamthomson", "wright", "wrightbrothers"
    ],
    [
      "abdussalam", "agassiz", "audubon", "avogadro", "barish", "berzelius", "cannon", "cantor", "carson", "cavendish",
      "chandrasekhar", "choisoondal", "crick", "davy", "dawkins", "dionysiuslardner", "dobzhansky", "euler", "fedelmundo", "feifeili",
      "fermat", "fibonacci", "fisher", "gauss", "georgejohnstonestoney", "georgewashingtoncarver", "godel", "gould", "haldane", "hantaronagaoka",
      "harvey", "heojun", "hidekishirakawa", "hideyonoguchi", "hilbert", "hodgkin", "homibhabha", "hooke", "hopper", "humboldt",
      "hutton", "huxley", "huygens", "hwangwoosuk", "hypatia", "jangyeongsil", "jenner", "johnjoly", "johnstewartbell", "katherinejohnson",
      "kathleenlonsdale", "khwarizmi", "kikunaeikeda", "kimvnarry", "kitasatoshibasaburo", "lamarck", "lamarr", "landau", "leesanghee", "leeuwenhoek",
      "leoesaki", "linnaeus", "lister", "lovelock", "lyell", "maathai", "makotokobayashi", "margulis", "mariaorosa", "maryward",
      "masatoshikoshiba", "mayr", "mcclintock", "meghnadsaha", "meitner", "muir", "nicholascallan", "nobellaureatetuyouyou", "noether", "noguchi",
      "normanborlaug", "oberth", "omarkhayyam", "osamushimomura", "payne", "pierrecurie", "poincare", "priestley", "rachelcarson", "ramanujan",
      "razi", "riemann", "rosalindfranklin", "ryojinoyori", "sakharov", "salimali", "sanger", "satoshiomura", "satyendranathbose", "schwinger",
      "shinyayamanaka", "sinitirotomonaga", "subrahmanyanchandrasekhar", "subrahmanyanchandrashekhar", "suhnampyo", "susumutonegawa", "syukuromanabe", "takaakikajita", "tomonaga", "toshihidemaskawa",
      "umetarosuzuki", "verghesekurien", "vesalius", "vincentbarry", "wegener", "weiss", "williamparsons", "woojangchoon", "yoshinoriohsumi"
    ]
  ],
  // Name a type of pasta
  18: [
    [
      "fettuccine", "fusilli", "lasagna", "linguine", "macaroni", "penne", "ravioli", "sacchettoni", "sorrentinos", "spaghetti",
      "tufoli"
    ],
    [
      "angelhair", "farfalle", "gnocchi", "orzo", "rigatoni", "tortellini"
    ],
    [
      "acinidipepe", "agnolini", "agnolotti", "alfabeto", "alphabetpasta", "anolini", "bavette", "canederli", "cannelloni", "capellini",
      "cappellacci", "cappelletti", "caramelle", "cascatelli", "casoncelli", "castellane", "cavatappi", "cellentani", "cellophanenoodles", "chitarra",
      "conchiglie", "conchiglioni", "coralli", "corallini", "culurgioni", "dandannoodles", "ditali", "ditalini", "eggnoodles", "elbowmacaroni",
      "elbows", "fagottini", "farfalline", "fazzoletti", "fettuccelle", "fettucine", "fettucini", "fideo", "fideos", "filini",
      "fregula", "funghini", "fusillibucati", "fusillilunghi", "gemelli", "glassnoodles", "gomiti", "gramigna", "hokkiennoodles", "japchae",
      "laksanoodles", "lasagne", "lasagnette", "linguettine", "mafaldine", "manicotti", "margheritine", "meegoreng", "mezzelune", "mezzemaniche",
      "mi", "mostaccioli", "noodles", "occhidipernice", "paccheri", "pansotti", "passatelli", "pastina", "pennelisce", "pennericce",
      "pennerigate", "pho", "phonoodles", "piombi", "pizzoccheri", "ptitim", "quadrefiore", "quadrettini", "radiatori", "ramen",
      "ravioloni", "riccioli", "ricenoodles", "rotelle", "rotini", "sacchetti", "sedani", "sedanini", "shells", "soba",
      "spaghettialchitarra", "spaghettini", "spaghettoni", "spatzle", "spirali", "spirals", "stelle", "tagliarini", "tagliatelle", "testaroli",
      "tonnarelli", "torchio", "tortelli", "tortelloni", "tortiglioni", "trottole", "tubetti", "tubettini", "tuffoli", "udon",
      "vermicelli", "wagonwheels", "ziti"
    ],
    [
      "anelli", "anellini", "barbine", "bauletti", "bigoli", "boccoli", "bombolotti", "bowtie", "bucatini", "busiate",
      "caccavelle", "calamarata", "calamaratadup", "campanelle", "candele", "cappellidachef", "cavatelli", "cavatellidup", "cencioni", "chowmein",
      "cicioneddos", "cjarsons", "corzetti", "couscous", "crestedigallo", "crestidigallo", "culurgiones", "ditalone", "fagioloni", "fedelini",
      "ferrazzuoli", "festoni", "fileja", "fiorentine", "fiori", "fregola", "garganelli", "gnocchisardi", "gnudi", "jiaozi",
      "jumboshells", "khinkali", "kluski", "lagane", "lanterne", "lasagnotte", "lomein", "lumache", "lumaconi", "maccheroncelli",
      "maccheroni", "mafalde", "malloreddus", "maltagliati", "mandala", "manti", "marille", "marubini", "matriciani", "meepok",
      "mezzani", "mezzepenne", "mezzibombardoni", "nuvole", "occhidilupo", "orecchiette", "orecchiettedipuglia", "paccheridup", "padthainoodles", "pansoti",
      "pappardelle", "pastaalceppo", "pelmeni", "pennoni", "perciatelli", "picagge", "picchiarelli", "pierogi", "pillus", "pipe",
      "quadrucci", "reginette", "rustiche", "sagnarelle", "sagne", "sagneapezzi", "sagnencannulate", "scialatelli", "scialatielli", "shirataki",
      "somen", "spaetzle", "spaghettialla", "spaghettiallachitarra", "stelline", "stringozzi", "strozzapreti", "sufilindeu", "tagliolini", "tajarin",
      "tortellacci", "trenette", "tripoline", "trofiette", "umbricelli", "wonton", "zitidup"
    ]
  ],
  // Name a Shakespeare play
  19: [
    [
      "hamlet", "macbeth", "othello", "romeoandjuliet"
    ],
    [
      "amidsummernightsdream", "juliuscaesar", "kinglear", "lear", "thetempest", "twelfthnight"
    ],
    [
      "antonyandcleopatra", "asyoulikeit", "caesar", "coriolanus", "dream", "henryv", "merchant", "midsummernight", "muchado", "muchadoaboutnothing",
      "richardiii", "romeo", "shrew", "themerchantofvenice", "thetamingoftheshrew", "thewinterstale", "titus", "titusandronicus", "wintertale"
    ],
    [
      "allswellthatendswell", "henry4", "henry5", "henry6", "henry8", "henryiv", "henryivpart1", "henryivpart2", "henryvi", "henryviii",
      "henryvipart1", "henryvipart2", "henryvipart3", "kingjohn", "loveslabourslost", "measureformeasure", "merrywivesofwindsor", "richard2", "richard3", "richardii",
      "thecomedyoferrors", "themerrywivesofwindsor", "thetwogentlemenofverona", "troilusandcressida", "twogentlemenofverona"
    ]
  ],
  // Name a breakfast food
  20: [
    [
      "bacon", "bagel", "cereal", "egg", "eggs", "eggsencocotte", "eggsroyale", "fruit", "muffin", "oatmeal",
      "pancakes", "sausage", "toast", "waffles", "yogurt"
    ],
    [
      "boiledegg", "boxty", "breakfastburrito", "eggsandtoast", "frenchtoast", "fullirishbreakfast", "granola", "hashbrowns", "omelet", "sodabread"
    ],
    [
      "acaibowl", "alooparatha", "avocadotoast", "baconeggandcheese", "bagelandlox", "baghrir", "bananabread", "baozi", "barmbrack", "bearclaw",
      "biscuit", "biscuits", "biscuitsandgravy", "blueberrymuffin", "boiledeggs", "bread", "breakfastpizza", "breakfastpotatoes", "breakfastsandwich", "breakfasttaco",
      "breakfasttacos", "buburayam", "butter", "canadianbacon", "champorado", "chapati", "chiapudding", "chocolatemilk", "cinnamonroll", "cinnamontoast",
      "coffee", "coffeecake", "congee", "cornedbeefhash", "cottagecheese", "creamcheese", "crepes", "croissant", "croquemadame", "croquemonsieur",
      "danish", "dimsum", "donut", "donutholes", "doughnut", "eggbake", "eggmcmuffin", "eggsandwich", "eggsbenedict", "eggsflorentine",
      "englishmuffin", "englishmuffinsandwich", "foul", "friedegg", "friedeggs", "friedpotatoes", "fruitsalad", "fryup", "fulmedames", "granolabar",
      "grapefruit", "greekyogurt", "grits", "gyeranbap", "gyeranppang", "ham", "hardboiledeggs", "hash", "hashbrown", "hashbrownpatty",
      "homefries", "honey", "hotchocolate", "injera", "irishbreakfastbap", "irishporridge", "irishpotatocakes", "jam", "jianbing", "jook",
      "juice", "kayatoast", "khachapuri", "khinkali", "koreanstreettoast", "labneh", "manakish", "mantou", "maplesyrup", "mcmuffin",
      "migas", "milk", "msemen", "muesli", "nasilemak", "nutella", "omelette", "orangejuice", "overeasy", "overeasyeggs",
      "overmediumeggs", "overnightoats", "painauchocolat", "pandesal", "pandulce", "parfait", "pastries", "pastry", "peanutbutter", "peanutbuttertoast",
      "poachedegg", "poptart", "poptarts", "porridge", "potatofarl", "proteinshake", "roti", "sandwich", "sausagebiscuit", "sausagegravy",
      "sausagegravyandbiscuits", "sausagelinks", "sausagepatty", "scone", "scrambledeggs", "smoothie", "smoothiebowl", "spam", "steakandeggs", "steamedbuns",
      "steelcutoats", "stickybun", "sunnysideup", "sunnysideupeggs", "syrup", "tamale", "tatertots", "tea", "toasterstrudel", "ulsterfry",
      "waakye", "zaatarbread"
    ],
    [
      "aebleskiver", "arepa", "arepadehuevo", "atole", "baconbap", "baconbutty", "bakedbeans", "beansontoast", "beignets", "birchermuesli",
      "blackpudding", "blintz", "blintzes", "breakfastcasserole", "breakfastenchiladas", "breakfasttostada", "bubbleandsqueak", "centuryeggcongee", "champurrado", "chickenandwaffles",
      "chilaquiles", "churros", "conchas", "congeewithcenturyegg", "congyoubing", "danbing", "dhokla", "doenjangjjigae", "dosa", "doujiang",
      "dutchbaby", "eggsinpurgatory", "eggtoast", "eggybread", "ensaymada", "frittata", "fullbreakfast", "fullenglish", "gamjajorim", "germanpancakes",
      "gimbap", "goetta", "gukbap", "gyeranjjim", "gyeranmari", "haejangguk", "halfboiledeggs", "hobakjuk", "hoecakes", "huevosdivorciados",
      "huevosrancheros", "idli", "jeonbokjuk", "johnnycakes", "juk", "kedgeree", "kimchifriedrice", "kippers", "latkes", "lecheflan",
      "lox", "loxbagel", "marmitetoast", "mazamorra", "meduvada", "menemen", "misalpav", "miyeokguk", "mollete", "natto",
      "painperdu", "pancontomate", "pannekoek", "paratha", "poachedeggs", "poffertjes", "poha", "pooribhaji", "puto", "puttu",
      "quiche", "riceporridge", "roticanai", "roujiamo", "scrapple", "shakshuka", "shengjianbao", "siopao", "smokedsalmon", "smokedsalmonbagel",
      "smorrebrod", "softboiledeggs", "soymilk", "ssalbap", "strata", "stroopwafel", "stuffedparatha", "sundaegukbap", "tamagoyaki", "tamales",
      "thepla", "toadinthehole", "toastgil", "tostada", "tteok", "tteokguk", "upma", "uttapam", "vegemitetoast", "whitepudding",
      "xiaolongbao", "yachaegimbap", "youtiao", "yukgaejang"
    ]
  ],
  // Name a US president
  21: [
    [
      "biden", "bush", "clinton", "jefferson", "kennedy", "reagan", "roosevelt", "trump"
    ],
    [
      "adams", "carter", "ford", "madison", "nixon", "truman"
    ],
    [
      "abe", "abraham", "abrahamlincoln", "andrewjackson", "andrewjohnson", "andrewjohnsonjr", "barack", "barackhobama", "barackhusseinobama", "barackobama",
      "bill", "billclinton", "bush41", "bush43", "bushjr", "bushsr", "calvin", "calvincoolidge", "cleveland", "coolidge",
      "donald", "donaldjohntrump", "donaldjtrump", "donaldtrump", "dubya", "dwight", "dwightdavideisenhower", "dwightdeisenhower", "dwighteisenhower", "franklindroosevelt",
      "franklinroosevelt", "georgebush", "georgebushjr", "georgebushsr", "georgehwbush", "georgewashington", "georgewbush", "gerald", "geraldford", "geraldrford",
      "gwb", "gwbush", "harrison", "harrystruman", "harrytruman", "herbert", "herbertclarkhoover", "herberthoover", "hiramulyssesgrant", "honestabe",
      "hoover", "hst", "jackkennedy", "jackson", "jamesearlcarter", "jamesmadison", "jamesmonroe", "jimmy", "jimmycarter", "jimmycarterjr",
      "joe", "joebiden", "johnadams", "johncalvincoolidge", "johnfitzgeraldkennedy", "johnfkennedy", "johnkennedy", "johnqadams", "johnquincyadams", "johnson",
      "josephbiden", "josephrbiden", "jqadams", "lyndon", "lyndonbainesjohnson", "lyndonbjohnson", "lyndonjohnson", "mckinley", "monroe", "richard",
      "richardmnixon", "richardnixon", "ronald", "ronaldreagan", "ronaldwilsonreagan", "ronaldwreagan", "taft", "teddy", "thebushes", "theodore",
      "theodoreroosevelt", "thomasjefferson", "thomaswoodrowwilson", "ulysses", "ulyssessgrant", "williamhowardtaft", "williamjclinton", "williamjeffersonclinton", "williamtaft", "wilson",
      "woodrow", "woodrowwilson"
    ],
    [
      "arthur", "benharrison", "benjaminharrison", "buchanan", "fillmore", "franklinpierce", "garfield", "grover", "grovercleveland", "harding",
      "hayes", "jamesabramgarfield", "jamesagarfield", "jamesbuchanan", "jamesgarfield", "jameskpolk", "johntyler", "pierce", "rutherford", "rutherfordbhayes",
      "rutherfordhayes", "stephengrovercleveland", "taylor", "tyler", "vanburen", "warrengharding", "warrenharding", "williamharrison", "williamhenryharrison", "williammckinley"
    ]
  ],
  // Name a superhero
  22: [
    [
      "americachavez", "batman", "blackpanther", "captainamerica", "deadpool", "flash", "hulk", "ironman", "spiderman", "superman",
      "thor", "wolverine", "wonderwoman"
    ],
    [
      "animalman", "antman", "aquaman", "batwoman", "blackwidow", "bluemarvel", "captainmarvel", "doctorstrange", "elastigirl", "frozone",
      "greenlantern", "hawkeye", "humantorch", "missmartian", "mrfantastic", "mrincredible", "powergirl", "redhood", "redrobin", "robin",
      "spoiler", "steel", "storm", "sunspot", "superboy", "thething", "vision", "wasp"
    ],
    [
      "batgirl", "beastboy", "cloak", "cyclops", "dagger", "daredevil", "falcon", "firestar", "gambit", "ghostrider",
      "globherman", "groot", "hellboy", "hellcat", "hulkling", "invincible", "justice", "kamalakhan", "kamenrider", "kazar",
      "mockingbird", "moongirl", "namorita", "nightthrasher", "nightwing", "patriot", "photon", "prodigy", "punisher", "quasar",
      "raven", "rescue", "rocket", "rogue", "sailormoon", "scarletwitch", "shangchi", "shannatheshedevil", "shazam", "spawn",
      "speed", "speedball", "starfire", "starlord", "stature", "supergirl", "tokusatsuheroes", "ultraman", "usagent", "warmachine",
      "whitetiger", "wiccan"
    ],
    [
      "alanscott", "atom", "atomsmasher", "blackcanary", "blade", "bluebeetle", "bluedevil", "boostergold", "cable", "captainvietnam",
      "colossus", "cyborg", "cyclone", "damage", "deadman", "doctorfate", "doctormidnite", "domino", "elektra", "elongatedman",
      "firestorm", "greenarrow", "havok", "hawkman", "hourman", "iceman", "icon", "ironfist", "ironheart", "jaimereyes",
      "jaygarrick", "jessequick", "jessicajones", "jubilee", "krrish", "libertybelle", "lukecage", "metamorpho", "milesmorales", "moonknight",
      "msmarvel", "namor", "nightcrawler", "nova", "obsidian", "phantomstranger", "plasticman", "psylocke", "ragman", "raypalmer",
      "ryanchoi", "shaktimaan", "silversurfer", "spidergwen", "squirrelgirl", "starman", "staticshock", "swampthing", "tedkord", "wildcat",
      "zatanna"
    ]
  ],
  // Name a Disney movie
  23: [
    [
      "aladdin", "bambi", "beautyandthebeast", "cinderella", "dumbo", "findingnemo", "frozen", "littlemermaid", "moana", "pinocchio",
      "tarzan", "thelionking", "thelittlemermaid", "toystory", "up"
    ],
    [
      "coco", "encanto", "hercules", "liloandstitch", "mulan", "pocahontas", "tangled"
    ],
    [
      "101dalmatians", "aliceinwonderland", "bighero6", "bolt", "brave", "brotherbear", "cars", "fantasia", "hunchbackofnotredame", "incredibles",
      "insideout", "junglebook", "ladyandthetramp", "luca", "monstersinc", "peterpan", "ratatouille", "raya", "sleepingbeauty", "snowwhite",
      "soul", "theincredibles", "thejunglebook", "turningred", "walle", "wish", "wreckitralph", "zootopia"
    ],
    [
      "aristocats", "atlantis", "blackcauldron", "chickenlittle", "emperorsnewgroove", "foxandthehound", "greatmousedetective", "homeontherange", "robinhood", "swordinthestone",
      "treasureplanet"
    ]
  ],
  // Name an app or website
  24: [
    [
      "amazon", "applemaps", "canva", "capcut", "chatgpt", "discord", "dropbox", "excel", "facebook", "facetime",
      "gmail", "google", "googledocs", "googledrive", "googlephotos", "googlesheets", "googleslides", "googletranslate", "imessage", "instagram",
      "microsoftword", "netflix", "notion", "onedrive", "outlook", "powerpoint", "reddit", "snapchat", "spotify", "teams",
      "tiktok", "twitter", "viu", "weatherchannel", "whatsapp", "wikipedia", "youtube"
    ],
    [
      "alltrails", "archiveorg", "asana", "bitbucket", "brainly", "calm", "coursera", "desmos", "duolingo", "edx",
      "evernote", "figma", "fitbit", "forest", "geogebra", "github", "gitlab", "goodreads", "headspace", "imdb",
      "jira", "khanacademy", "komoot", "linkedin", "metacritic", "miro", "mondaycom", "myfitnesspal", "obsidian", "photomath",
      "pinterest", "projectgutenberg", "quizlet", "roblox", "rottentomatoes", "stackoverflow", "strava", "telegram", "ticktick", "todoist",
      "trello", "udemy", "wolframalpha", "zoom"
    ],
    [
      "advertsie", "airbnb", "anpostapp", "applemusic", "arxiv", "baemin", "baidu", "boardsie", "bookingcom", "breakingnewsie",
      "bubbleforjypnation", "bugsmusic", "bumble", "careem", "citymapper", "codecademy", "codepen", "codewars", "coupang", "coupangeats",
      "daftie", "daum", "deliveroo", "devpost", "disneyplus", "donedeal", "doordash", "ebay", "etsy", "exercism",
      "expedia", "flightradar24", "freecodecamp", "gasbuddy", "geniemusic", "geocaching", "gojek", "googlemaps", "grab", "grubhub",
      "hackernews", "hackerrank", "hinge", "hotstar", "hulu", "imo", "imomessenger", "instacart", "iqiyi", "jiocinema",
      "joara", "jsfiddle", "justeat", "kakao", "kakaomap", "kakaopay", "kakaot", "karrot", "kayak", "leaptopup",
      "leetcode", "linemanga", "lyft", "melon", "mercadolibre", "messenger", "meteireannapp", "moovit", "munpia", "musinsa",
      "myhomeie", "nate", "naver", "naverblog", "navercafe", "navermap", "olx", "openstreetmap", "opentable", "papago",
      "paypal", "peacock", "producthunt", "rakuten", "replit", "resy", "ridi", "rome2rio", "rteplayer", "semanticscholar",
      "shazam", "signal", "skyscanner", "slack", "snow", "soundcloud", "steam", "storyful", "thejournalie", "tinder",
      "toss", "transit", "tripadvisor", "tumblr", "tving", "twitch", "uber", "venmo", "ventusky", "vlive",
      "w3schools", "watcha", "wavve", "wechat", "weverse", "windy", "worldmapper", "yandex", "yogiyo", "zee5",
      "zepeto"
    ],
    [
      "anghami", "antennapod", "bandcamp", "bandlab", "bereal", "bilibili", "bluesky", "boardgamearena", "boomplay", "chesscom",
      "clubhouse", "crunchyroll", "dailymotion", "deezer", "diaspora", "digg", "douyin", "dstv", "flickr", "foundryvtt",
      "friendica", "friendster", "gab", "gamejolt", "hoopla", "imslp", "itchio", "jiosaavn", "kakaotalk", "kbin",
      "kik", "letterboxd", "libby", "lichess", "line", "mastodon", "moddb", "musescore", "mxplayer", "myspace",
      "nexusmods", "niconico", "overcast", "parler", "peertube", "periscope", "pixelfed", "pocketcasts", "raindropio", "roll20",
      "rumble", "showmax", "storygraph", "tabletopia", "threads", "ultimateguitar", "viber", "vimeo", "vine", "vk",
      "vsco", "weibo", "writefreely", "wynk", "yikyak", "youku"
    ]
  ],
  // Name a candy
  25: [
    [
      "botanricecandy", "hersheys", "jellybeans", "jollyrancher", "kitkat", "koalasmarch", "lollipop", "mandms", "nerds", "reeses",
      "skittles", "snickers", "starburst", "twix", "whiterabbitcandy"
    ],
    [
      "airheads", "butterfinger", "dovechocolate", "gummybears", "milkyway", "sourpatchkids", "tootsieroll"
    ],
    [
      "100grand", "3musketeers", "abcchocolate", "aftereight", "airheadsxtremes", "almondjoy", "altoids", "andesmints", "apollochocolate", "atomicfireball",
      "babybottlepop", "babyruth", "baklava", "bigleaguechew", "blacklicorice", "blowpop", "breathsavers", "brittle", "bubblegum", "bubblicious",
      "butterscotch", "butterscotchdiscs", "cajeta", "candybuttons", "candycane", "candycigarettes", "candycorn", "candynecklace", "caramel", "certs",
      "chikki", "chocolatebar", "chocopie", "cinnamonbears", "circuspeanuts", "cottoncandy", "crunchbar", "datecandy", "dots", "doublemint",
      "dovebar", "dulcedelechecandy", "dumdums", "everlastinggobstopper", "fudge", "fundip", "ghanachocolate", "gobstoppers", "goobers", "gulabjamun",
      "gummyworms", "hadjibeyturkishdelight", "halva", "heathbar", "hersheybar", "hersheysbar", "hersheyskisses", "hottamales", "hubbabubba", "icebreakers",
      "jalebi", "jawbreaker", "juicyfruit", "jujubees", "jujubes", "juniormints", "kopiko", "laffytaffy", "licorice", "lifesavers",
      "lokum", "malangcow", "mars", "marshmallow", "meijichocolate", "mentos", "mikeandike", "milkduds", "mounds", "mychew",
      "nerdsgummyclusters", "nerdsrope", "nougat", "nowandlater", "orbitz", "payday", "peanutbrittle", "peanutmms", "peeps", "peppermint",
      "peppermintpatty", "pez", "pixiestix", "pixystix", "poprocks", "pushpop", "raisinets", "redvines", "reesespeanutbuttercup", "reesespeanutbuttercups",
      "reesespieces", "ringpop", "rockcandy", "rolo", "runts", "saltwatertaffy", "sesamesnaps", "skorbar", "smarties", "snocaps",
      "swedishfish", "sweetarts", "sweettarts", "taffy", "tamarindcandy", "thinmints", "tictac", "toffee", "tootsiepop", "trident",
      "twizzlers", "warheads", "waxlips", "werthers", "whiterabbit", "whoppers", "wrigleys", "yorkpeppermintpatty"
    ],
    [
      "aero", "aerobar", "aniseedballs", "bonbon", "bounty", "cadbury", "cadburycremeegg", "cadburydairymilk", "cajetalollipop", "caramello",
      "cherryheads", "cherryripe", "chupachups", "cremeegg", "crunch", "crunchie", "curlywurly", "dairymilk", "dasik", "delarosa",
      "dragee", "ferrerorocher", "flake", "fruitpastilles", "galaxy", "gangjeong", "ghirardelli", "gobstopper", "godiva", "haribo",
      "heath", "hichew", "hodugwaja", "honeybutterchips", "humbugs", "jellybabies", "kinder", "kinderbueno", "kinderegg", "kinderjoy",
      "kindersurprise", "kkwabaegi", "krackel", "lemonheads", "lindor", "lindt", "liquoriceallsorts", "maltesers", "marsbar", "marzipan",
      "mazapan", "meiji", "mrgoodbar", "nestlecrunch", "ohhenry", "pannedalmonds", "patedefruit", "peardrops", "pepero", "pocky",
      "praline", "pulparindo", "redhots", "sherbetlemons", "skor", "sourbelts", "sourgummyworms", "sourworms", "timtam", "toblerone",
      "toxicwaste", "trolli", "tunnocks", "tunnocksteacake", "turkishdelight", "violetcrumble", "winegums", "wispa", "yakgwa", "yeot",
      "yeotgangjeong", "yorkie", "yugwa"
    ]
  ],
  // Name a fast food restaurant
  26: [
    [
      "burgerking", "chickfila", "dominos", "dunkin", "kentuckyfriedchicken", "mcdonalds", "pizzahut", "starbucks", "subway", "tacobell",
      "wendys"
    ],
    [
      "5guys", "chipotle", "firehouse", "fiveguys", "innout", "pandaexpress", "popeyes", "quiznos", "shakeshack", "sonic"
    ],
    [
      "abrakebabra", "apachepizza", "arbys", "aubonpain", "auntieannes", "baskinrobbins", "blazepizza", "blimpie", "bojangleschicken", "bonchon",
      "bongoussebapburger", "boojum", "bostonmarket", "brueggers", "buffalowildwings", "camilethai", "canes", "caneschicken", "carlsjr", "carvel",
      "cava", "checkers", "cheogajipchicken", "churchschicken", "cicis", "cinnabon", "cocoichibanya", "coldstone", "cookout", "culvers",
      "dairyqueen", "deltaco", "dunkindonuts", "eddierockets", "eggdrop", "einsteinbros", "elpolloloco", "fazolis", "firehousesubs", "fourstarpizza",
      "freddysfrozencustard", "godfatherspizza", "goldenchick", "goldencorral", "goldstarchili", "hansot", "hardees", "hillbillysfamilyrestaurants", "hungryhowies", "hungrylion",
      "innoutburger", "isaactoast", "itsu", "jackinthebox", "jambajuice", "jawstteokbokki", "jerseymikes", "jetspizza", "jimmyjohns", "johnnyrockets",
      "krispykreme", "krystal", "leon", "littlecaesars", "marcos", "marcospizza", "modpizza", "moes", "moessouthwestgrill", "nobrandburger",
      "noodlesandcompany", "orangejulius", "panera", "panerabread", "papajohns", "papamurphys", "peiwei", "pelicanachicken", "pfchangs", "pieology",
      "pjscoffee", "pollocampero", "portillos", "potbelly", "pretamanger", "qdoba", "raisingcanes", "ritas", "roundtablepizza", "runza",
      "sbarropizza", "schlotzskys", "sheetz", "sinjeontteokbokki", "skylinechili", "smoothieking", "sukiya", "supermacs", "sweetgreen", "tacojohns",
      "tgifridays", "timhortons", "tropicalsmoothie", "wasabi", "wawa", "wetzelspretzels", "whataburger", "whichwich", "whitecastle", "wingstop",
      "yoshinoya", "yupdduk", "zaxbys"
    ],
    [
      "aandw", "andysfrozencustard", "aw", "backyardburgers", "bbqchicken", "beefys", "bhc", "bigboy", "bobsburgers", "bojangles",
      "braums", "bucees", "burgerkingkorea", "captaind", "captainds", "chatime", "chickenexpress", "chowking", "churchs", "cicispizza",
      "crackerbarrel", "dennys", "dennysjapan", "dintaifung", "fatburger", "firstkitchen", "freddys", "freshnessburger", "fuddruckers", "godfathers",
      "gongcha", "goobne", "gotoking", "greenwich", "greggs", "gusto", "gyukaku", "habitburger", "haidilao", "hamazushi",
      "hanamaruudon", "harveys", "hidakaya", "huddlehouse", "ichiran", "ihop", "ippudo", "jacks", "koi", "krystalburgers",
      "kurasushi", "kyochon", "longjohnsilvers", "lotteriajapan", "maidrite", "manginasal", "manginaw", "marrybrown", "marugameseimen", "matsuya",
      "maxs", "mcdonaldskorea", "momstouch", "nandos", "nathans", "nathansfamous", "nenechicken", "oldchangkee", "ootoya", "parisbaguette",
      "pelicana", "pepperlunch", "pollotropical", "pret", "rallys", "redribbon", "ringerhut", "royalhost", "saizeriya", "sbarro",
      "smashburger", "sonicdrivein", "steaknshake", "sushiro", "swisschalet", "tacobueno", "tacocabana", "tacotime", "tenya", "teriyakimadness",
      "texaschicken", "tigersugar", "touslesjours", "tubbys", "wafflehouse", "whataburgerjr", "wimpy", "zippys"
    ]
  ],
  // Name a Pokemon
  27: [
    [
      "arbok", "beedrill", "bellsprout", "bulbasaur", "butterfree", "charizard", "charmander", "clefable", "clefairy", "cloyster",
      "dewgong", "diglett", "dodrio", "doduo", "dragonair", "drowzee", "dugtrio", "eevee", "ekans", "electabuzz",
      "electrode", "exeggcute", "exeggutor", "farfetchd", "gloom", "golbat", "goldeen", "golduck", "golem", "graveler",
      "grimer", "hitmonchan", "hitmonlee", "horsea", "hypno", "jigglypuff", "jynx", "kabutops", "kadabra", "kakuna",
      "kangaskhan", "kingler", "krabby", "lickitung", "machoke", "magmar", "magneton", "mankey", "meowth", "metapod",
      "mewtwo", "mrmime", "muk", "omastar", "paras", "parasect", "persian", "pidgeot", "pidgeotto", "pikachu",
      "pinsir", "poliwag", "poliwhirl", "poliwrath", "primeape", "rapidash", "raticate", "rhydon", "sandshrew", "sandslash",
      "seadra", "seaking", "seel", "shellder", "slowbro", "snorlax", "squirtle", "starmie", "staryu", "tangela",
      "tauros", "tentacool", "tentacruel", "venomoth", "venonat", "victreebel", "vileplume", "voltorb", "weepinbell", "weezing",
      "wigglytuff"
    ],
    [
      "absol", "aggron", "altaria", "ampharos", "aron", "azumarill", "bagon", "banette", "bayleef", "beldum",
      "blastoise", "blaziken", "braixen", "breloom", "brionne", "buizel", "buneary", "camerupt", "carvanha", "charmeleon",
      "chesnaught", "chespin", "chikorita", "chimchar", "cinderace", "combee", "combusken", "crocalor", "croconaw", "cyndaquil",
      "dartrix", "delphox", "dewott", "ditto", "dragonite", "drizzile", "dusclops", "dusknoir", "duskull", "electivire",
      "emboar", "empoleon", "espeon", "feebas", "fennekin", "feraligatr", "flaaffy", "floatzel", "floragato", "flygon",
      "froakie", "frogadier", "froslass", "fuecoco", "gabite", "gallade", "garchomp", "gengar", "gible", "glalie",
      "gliscor", "greninja", "grookey", "grotle", "groudon", "grovyle", "gyarados", "hariyama", "heracross", "houndoom",
      "houndour", "infernape", "inteleon", "ivysaur", "kingdra", "kirlia", "kyogre", "lairon", "larvitar", "latias",
      "latios", "leafeon", "litten", "lopunny", "lucario", "luxio", "luxray", "magikarp", "magmortar", "makuhita",
      "mamoswine", "mareep", "marill", "marshtomp", "mawile", "medicham", "meganium", "meowscarada", "metagross", "metang",
      "mew", "milotic", "monferno", "mudkip", "numel", "oshawott", "pignite", "piplup", "popplio", "prinplup",
      "psyduck", "pupitar", "quagsire", "quaquaval", "quaxly", "quaxwell", "quilava", "quilladin", "raboot", "raichu",
      "ralts", "regice", "regirock", "registeel", "rillaboom", "riolu", "roselia", "roserade", "rotom", "rowlet",
      "sableye", "salamence", "samurott", "sceptile", "scizor", "scorbunny", "serperior", "servine", "sharpedo", "shelgon",
      "shinx", "shroomish", "shuppet", "skarmory", "skeledirge", "slaking", "slakoth", "sneasel", "snivy", "snorunt",
      "sobble", "spiritomb", "sprigatito", "staraptor", "steelix", "sudowoodo", "swablu", "swampert", "tepig", "thwackey",
      "togekiss", "torchic", "torkoal", "torracat", "torterra", "totodile", "trapinch", "treecko", "turtwig", "typhlosion",
      "tyranitar", "umbreon", "venusaur", "vespiquen", "vibrava", "vigoroth", "wailmer", "wailord", "wartortle", "weavile",
      "wooper"
    ],
    [
      "abomasnow", "abra", "aerodactyl", "aipom", "alakazam", "ambipom", "anorith", "arcanine", "arceus", "ariados",
      "armaldo", "articuno", "azelf", "azurill", "baltoy", "barboach", "bastiodon", "beautifly", "bellossom", "bibarel",
      "bidoof", "blissey", "bonsly", "bronzong", "bronzor", "budew", "burmy", "cacnea", "cacturne", "carnivine",
      "cascoon", "castform", "caterpie", "chansey", "chatot", "cherrim", "cherubi", "chimecho", "chinchou", "chingling",
      "clamperl", "claydol", "cleffa", "corphish", "corsola", "cradily", "cranidos", "crawdaunt", "cresselia", "croagunk",
      "crobat", "cubone", "decidueye", "delcatty", "delibird", "donphan", "drapion", "dratini", "drifblim", "drifloon",
      "dunsparce", "dustox", "elekid", "entei", "exploud", "flareon", "forretress", "furret", "gardevoir", "gastly",
      "gastrodon", "geodude", "girafarig", "glaceon", "glameow", "gorebyss", "granbull", "growlithe", "grumpig", "gulpin",
      "happiny", "haunter", "heatran", "hippopotas", "hippowdon", "hitmontop", "honchkrow", "hooh", "hoothoot", "hoppip",
      "huntail", "igglybuff", "illumise", "incineroar", "jolteon", "jumpluff", "kabuto", "kecleon", "koffing", "kricketot",
      "kricketune", "lanturn", "lapras", "ledian", "ledyba", "lickilicky", "lileep", "linoone", "lombre", "lotad",
      "loudred", "ludicolo", "lugia", "lunatone", "luvdisc", "machamp", "machop", "magby", "magcargo", "magnemite",
      "mantine", "mantyke", "marowak", "masquerain", "meditite", "mesprit", "mightyena", "miltank", "mimejr", "mimikyu",
      "minun", "misdreavus", "mismagius", "moltres", "mothim", "murkrow", "natu", "nincada", "ninetales", "ninjask",
      "noctowl", "nosepass", "nuzleaf", "octillery", "oddish", "omanyte", "onix", "pachirisu", "pelipper", "phanpy",
      "phione", "pichu", "pidgey", "piloswine", "pineco", "plusle", "ponyta", "poochyena", "porygon", "porygon2",
      "porygonz", "primarina", "probopass", "purugly", "qwilfish", "raikou", "rampardos", "rattata", "rayquaza", "regigigas",
      "relicanth", "remoraid", "rhyhorn", "rhyperior", "scyther", "sealeo", "seedot", "sentret", "seviper", "shedinja",
      "shellos", "shieldon", "shiftry", "shuckle", "silcoon", "skiploom", "skitty", "skorupi", "skuntank", "slowpoke",
      "slugma", "smeargle", "smoochum", "snover", "snubbull", "solrock", "spheal", "spinarak", "spinda", "spoink",
      "stantler", "staravia", "starly", "stunky", "suicune", "sunflora", "sunkern", "surskit", "swalot", "swellow",
      "swinub", "sylveon", "taillow", "tangrowth", "teddiursa", "togepi", "toxicroak", "tropius", "tyrogue", "unown",
      "ursaring", "uxie", "vaporeon", "volbeat", "vulpix", "walrein", "weedle", "whiscash", "whismur", "wingull",
      "wobbuffet", "wormadam", "wurmple", "wynaut", "xatu", "yanma", "yanmega", "zangoose", "zapdos", "zigzagoon",
      "zubat"
    ],
    [
      "accelgor", "amoonguss", "archen", "archeops", "audino", "axew", "beartic", "bisharp", "blitzle", "boldore",
      "bouffalant", "braviary", "carracosta", "celebi", "chandelure", "cinccino", "cobalion", "cofagrigus", "conkeldurr", "cottonee",
      "crustle", "cubchoo", "darkrai", "darmanitan", "darumaka", "deerling", "deino", "deoxys", "dialga", "drilbur",
      "druddigon", "ducklett", "duosion", "dwebble", "eelektrik", "eelektross", "emolga", "escavalier", "eternatus", "excadrill",
      "ferroseed", "ferrothorn", "foongus", "fraxure", "frillish", "galvantula", "garbodor", "genesect", "gigalith", "giratina",
      "golett", "golurk", "gothita", "gothitelle", "gothorita", "gurdurr", "haxorus", "herdier", "hydreigon", "jellicent",
      "jirachi", "joltik", "karrablast", "keldeo", "klang", "klink", "klinklang", "koraidon", "krokorok", "krookodile",
      "kyurem", "lampent", "landorus", "larvesta", "leavanny", "liepard", "lilligant", "lillipup", "litwick", "lunala",
      "lycanroc", "manaphy", "mandibuzz", "meloetta", "mienfoo", "mienshao", "minccino", "miraidon", "munna", "musharna",
      "necrozma", "palkia", "palpitoad", "panpour", "pansage", "pansear", "patrat", "pawniard", "petilil", "pidove",
      "purrloin", "reshiram", "reuniclus", "roggenrola", "rufflet", "sandile", "sawk", "sawsbuck", "scolipede", "scrafty",
      "scraggy", "seismitoad", "sewaddle", "shaymin", "shelmet", "sigilyph", "simipour", "simisage", "simisear", "solgaleo",
      "solosis", "stoutland", "swadloon", "swanna", "swoobat", "terrakion", "throh", "thundurus", "timburr", "tirtouga",
      "tornadus", "tranquill", "trubbish", "tympole", "tynamo", "unfezant", "vanillish", "vanillite", "vanilluxe", "venipede",
      "victini", "virizion", "volcarona", "vullaby", "watchog", "whimsicott", "whirlipede", "woobat", "xerneas", "yamask",
      "yveltal", "zacian", "zamazenta", "zebstrika", "zekrom", "zoroark", "zorua", "zweilous", "zygarde"
    ]
  ],
  // Name a video game
  28: [
    [
      "amongus", "animalcrossingnewhorizons", "assassinscreedshadows", "battlefield6", "borderlands4", "callofduty", "callofdutymodernwarfare", "callofdutywarzone", "deathstranding2", "donkeykongbananza",
      "easportsfc", "eldenring", "fallguys", "fifa", "fifa23", "fortnite", "fortnitebattleroyale", "ghostofyotei", "grandtheftautov", "gta",
      "halo", "helldivers2", "justdance", "kingdomcomedeliverance", "leagueoflegends", "lethalcompany", "maddennfl", "mario", "mariokart8", "mariokartworld",
      "marioparty", "minecraft", "monsterhunterwilds", "nba2k", "overwatch", "pacman", "palworld", "pokemon", "pokemonblue", "pokemongo",
      "pokemongold", "pokemonred", "pokemonscarlet", "pokemonviolet", "reddeadredemption", "reddeadredemption2", "roblox", "seaofthieves", "silenthillf", "skyrim",
      "sonic", "splitfiction", "subnautica", "supermariowonder", "supersmashbrosultimate", "tearsofthekingdom", "tetris", "thelegendofzelda", "theouterworlds2", "valorant",
      "wiifit", "wiisports", "zelda"
    ],
    [
      "animalcrossing", "candycrushsaga", "linksawakening", "linktothepast", "pokemoncrystal", "pokemondiamond", "pokemonemerald", "pokemonlegendsarceus", "pokemonruby", "pokemonsapphire",
      "pokemonsilver", "pokemonyellow", "skywardsword", "stardewvalley", "supermariobros", "supermarioodyssey", "terraria", "twilightprincess", "windwaker"
    ],
    [
      "2048", "8ballpool", "adventurecapitalist", "afkarena", "agario", "ageofempires", "aion", "alanwake", "alanwake2", "altosadventure",
      "angrybirds", "animalcrossingpocketcamp", "apexlegends", "archeage", "asphalt9", "assassinscreed", "assassinscreedbrotherhood", "assassinscreedii", "assassinscreedodyssey", "assassinscreedvalhalla",
      "asteroids", "astrobot", "auditiononline", "awayout", "baldursgate3", "battlefield", "bayonetta", "bejeweled", "bioshock", "bitlife",
      "blackdesertonline", "blackmythwukong", "bladeandsoul", "blockblast", "bloodborne", "boombeach", "borderlands", "borderlands2", "borderlands3", "brawlhalla",
      "brawlstars", "breathofthewild", "browndust", "burnout", "callofdutymobile", "castlevania", "celeste", "centipede", "citiesskylines", "civilization",
      "clairobscurexpedition33", "clashmini", "clashofclans", "clashroyale", "closers", "coinmaster", "colorswitch", "commandandconquer", "contra", "control",
      "cookieclicker", "cookierun", "cookierunkingdom", "cookierunovenbreak", "counterstrike", "crazyarcade", "crossyroad", "csrracing", "cuttherope", "cyberpunk2077",
      "dancedancerevolution", "darksouls", "darksouls2", "darksouls3", "davethediver", "deadcells", "deadspace", "deathstranding", "destiny2", "devilmaycry",
      "devilmaycry5", "diablo", "diabloimmortal", "djmaxrespect", "donkeykong", "doodlejump", "doom", "dota", "dota2", "dragonage",
      "dragonballlegends", "dragonquest", "dreamleaguesoccer", "dungeonfighteronline", "eafcmobile", "egginc", "elderscrolls", "elsword", "epicseven", "eveonline",
      "evony", "ez2onrebootr", "factorio", "fallout", "fallout3", "fallout4", "falloutnewvegas", "farcry", "farcry3", "farcry5",
      "fategrandorder", "fifamobile", "finalfantasy", "finalfantasy14", "finalfantasy16", "finalfantasy7remake", "finalfantasyviiiremake", "fireemblemheroes", "fishdom", "flappybird",
      "flowfree", "forza", "freefire", "frogger", "fruitninja", "gachaclub", "gachalife", "gardenscapes", "gearsofwar", "genshinimpact",
      "geometrydash", "ghostoftsushima", "ghostrecon", "godofwar", "godofwarragnarok", "golfclash", "grandchase", "grandtheftauto", "grandtheftauto3", "grandtheftautoiv",
      "grandtheftautosanandreas", "grandtheftautovicecity", "granturismo", "guardiantales", "guildwars2", "guitarhero", "hades", "hades2", "halflife", "halo2",
      "halo3", "halo4", "hayday", "hearthstone", "helixjump", "hillclimbracing", "hogwartslegacy", "holeio", "hollowknight", "hollowknightsilksong",
      "homescapes", "honkaiimpact", "honkaistarrail", "honorofkings", "horizonzerodawn", "idleminer", "ittakestwo", "jakanddaxter", "jetpackjoyride", "kartrider",
      "kartriderdrift", "kingdomhearts", "kirby", "lanoire", "lastwar", "left4dead", "legendsofruneterra", "libraryofruina", "limbuscompany", "lineage",
      "lineageii", "lobotomycorporation", "lordsmobile", "luigismansion", "mabinogi", "madden", "maddenmobile", "mafia", "mafia2", "magictiles",
      "mahjong", "mariokart", "mariokarttour", "marvelsnap", "masseffect", "megabonk", "megaman", "mergedragons", "mergemansion", "metalgearsolid",
      "metalgearsolid3", "metroid", "mobcontrol", "mobilelegends", "monsterhunter", "monsterhunterrise", "monsterhunterworld", "monsterlegends", "monumentvalley", "mortalkombat",
      "mytalkingtom", "nba2kmobile", "needforspeed", "needforspeednolimits", "nierautomata", "nomanssky", "o2jam", "oblivion", "oldschoolrunescape", "overcooked",
      "oxygennotincluded", "paperio", "papermario", "papersplease", "persona", "persona5", "persona5royal", "pianotiles", "planetcoaster", "plantsvszombies",
      "pokemonmasters", "pokemonpearl", "pokemonplatinum", "pokemontcgpocket", "pokemonunite", "pong", "popthelock", "portal", "pou", "pubg",
      "pubgmobile", "pumpitup", "quake", "ragnarokmeternallove", "ragnarokonline", "raidshadowlegends", "rainbowsixsiege", "ratchetandclank", "realracing3", "residentevil",
      "residentevil2", "residentevil4", "residentevilvillage", "returnal", "rimworld", "riseofkingdoms", "riskofrain2", "rockband", "rocketleague", "royalmatch",
      "runescape", "saintsrow", "sanabi", "satisfactory", "schedule1", "sekiro", "sevenknights", "silenthill", "silenthill2", "simcity",
      "simsfreeplay", "skultheheroslayer", "slaythespire", "sleepingdogs", "slitherio", "smashbros", "solitaire", "sonicthehedgehog", "soulcalibur", "soulworker",
      "spaceinvaders", "spiderman", "splatoon", "splintercell", "starcraft", "starfield", "stateofsurvival", "stellarblade", "streetfighter", "stumbleguys",
      "subwaysurfers", "suddenattack", "sudoku", "summonerswar", "supermariorun", "supersmashbros", "talesofarise", "talkingtom", "teamfortress2", "tekken",
      "templerun", "tera", "theelderscrollsonline", "thefirstdescendant", "thelastofus", "thesims", "thesimsmobile", "thewitcher", "thewitcher3", "thiswarofmine",
      "tocaboca", "tonyhawk", "toonblast", "totalwar", "township", "treeofsavior", "twodots", "uncharted", "undertale", "vampiresurvivors",
      "vindictus", "warframe", "warzone", "watchdogs", "whiteoutsurvival", "wildrift", "witcher3", "wordle", "wordscapes", "wordsofwonders",
      "wordswithfriends", "worldofwarcraft", "worldofwarcraftclassic", "xcom", "zombietsunami"
    ],
    [
      "1942", "7daystodie", "999", "abzu", "aceattorney", "advancewars", "afterburner", "alchemyclassic", "alexkidd", "alteredbeast",
      "amongusvr", "animalwell", "antichamber", "archero", "arenaofvalor", "arksurvivalevolved", "armoredcore", "ashorthike", "babaisyou", "badland",
      "balatro", "balloonfight", "banjokazooie", "banjotooie", "batenkaitos", "battlezone", "beatsaber", "berzerk", "beyondtwosouls", "bindingofisaac",
      "bloonstd6", "bloonstowerdefense", "bomberman", "bonk", "bosconian", "braid", "breathoffire", "bubblebobble", "burgertime", "chronocross",
      "chronotrigger", "citizensleeper", "clucluland", "comixzone", "commando", "conker", "crashbandicoot", "crazytaxi", "cultofthelamb", "cuphead",
      "danganronpa", "darius", "darkestdungeon", "darkpictures", "daytonausa", "dayz", "deadtrigger", "deathsdoor", "defender", "detroitbecomehuman",
      "device6", "devilscrush", "digdug", "discoelysium", "donkeykongjr", "dontstarve", "doodlegod", "dorfromantik", "dragonslair", "drawsomething",
      "driveahead", "duckhunt", "earthbound", "earthwormjim", "eccothedolphin", "elderscrollsonline", "elitedangerous", "enterthegungeon", "excitebike", "fantasyzone",
      "farmville", "fearandhunger", "fez", "fifasoccer", "finalfantasyxiv", "fireemblem", "fireemblemawakening", "firewatch", "flicksoccer", "flipdiving",
      "fruitmerge", "fruitninjahalfbrick", "ftl", "ftlfasterthanlight", "fzero", "galaga", "gauntlet", "gettingoverit", "ghostsngoblins", "ghosttrick",
      "ghoulsnghosts", "goldenaxe", "goldeneye007", "goldensun", "gonehome", "gorillatag", "gradius", "grandia2", "greenhell", "gris",
      "guildofdungeoneering", "gungeon", "gunstarheroes", "halflifealyx", "hangon", "harrypotterwizardsunite", "haydaypop", "headsup", "heavyrain", "hellblade",
      "hifirush", "hitwicket", "hoteldusk", "houseofthedead", "humanfallflat", "hyperlightdrifter", "iceclimber", "idleheroes", "iffound", "illusionofgaia",
      "ingress", "inscryption", "inside", "intothebreach", "jellydefense", "jetforcegemini", "jetpack", "jetsetradio", "jobsimulator", "journey",
      "joust", "judgment", "jumpking", "jurassicworldalive", "katamari", "kentuckyroutezero", "kerbalspaceprogram", "kidicarus", "kingdomrush", "kirbyairride",
      "kirbysuperstar", "legendofmana", "liesofp", "lifeforce", "lifeisstrange", "likeadragon", "limbo", "limbomobile", "littlealchemy", "littlenightmares",
      "lostark", "lufia", "lunarlander", "machinarium", "majorasmask", "maplestory", "mappy", "marblemadness", "mariobros", "metaphorrefantazio",
      "metroiddread", "metroidprime", "minimetro", "missilecommand", "moderncombat", "monsterhunternow", "nightinthewoods", "nightsintodreams", "noita", "norco",
      "okami", "oriandtheblindforest", "oriandthewillofthewisps", "outerwilds", "outrun", "oxenfree", "pacman256", "paperboy", "papertoss", "parasiteeve",
      "pathofexile", "pathologic2", "peggle", "peglin", "pentiment", "perfectcream", "perfectdark", "persona3reload", "phantasystar", "pikmin",
      "pilotwings", "pizzatower", "plagueinc", "poleposition", "popeye", "professorlayton", "projectzomboid", "psychonauts", "punchout", "qbert",
      "quizup", "rainworld", "rallyx", "rampage", "rayman", "realboxing", "realcricket", "recroom", "reigns", "returnoftheobradinn",
      "riskofrain", "robotron", "rodeostampede", "roguelegacy", "rollingthunder", "rtype", "runsausagerun", "rushroyale", "ruzzle", "salamander",
      "samusreturns", "scorehero", "secretofevermore", "secretofmana", "segarally", "shadowgun", "shenmue", "shiningforce", "shinobi", "shovelknight",
      "skiesofarcadia", "skyforce", "slycooper", "smashbrosmelee", "songpop", "sonicdash", "sonicforces", "sonsoftheforest", "spaceharrier", "spaceteam",
      "spelunky", "spyro", "starcitizen", "starfox", "starfox64", "stargate", "starocean", "stickmanhook", "streetsofrage", "suikagame",
      "suikoden", "superhot", "superliminal", "supermeatboy", "supermetroid", "survivorio", "tacticsogre", "talesofsymphonia", "talesofvesperia", "telltalewalkingdead",
      "tempest", "terranigma", "tetrisblitz", "tetrismobile", "thebindingofisaac", "thecaseofthegoldenidol", "thedarksidedetective", "thedarksidedetectiveafumbleinthedark", "thedivision", "theforest",
      "thelittleacre", "thelongdark", "themessenger", "theroom", "thestanleyparable", "thetalosprinciple", "thewitness", "thewolfamongus", "theworldendswithyou", "threes",
      "thunderforce", "timesplitters", "tinytower", "tinywings", "toejamandearl", "tombofthemask", "topeleven", "toweroffantasy", "triviacrack", "tron",
      "tunic", "unpacking", "untildawn", "untitledgoosegame", "valheim", "valkyrieprofile", "vectorman", "viewtifuljoe", "virtuacop", "virtuafighter",
      "vrchat", "warioland", "warioware", "watermelongame", "waverace", "whatremainsofedithfinch", "wildarms", "wonderboy", "wordbrain", "wordfeud",
      "wutheringwaves", "xenoblade", "xevious", "yakuza", "yoshisisland", "yoshisstory", "ys", "zeldaocarinaoftime", "zenlesszonezero", "zeroescape",
      "zuma"
    ]
  ],
  // Name a cheese
  29: [
    [
      "cheddar", "cottagecheese", "creamcheese", "mozzarella", "parmesan", "pepperjack", "provolone", "swiss"
    ],
    [
      "bluecheese", "brie", "camembert", "feta", "gouda", "gruyere", "montereyjack", "ricotta"
    ],
    [
      "agedcheddar", "agedgouda", "akkawi", "american", "anthotyro", "asadero", "asiago", "babybel", "bocconcini", "bra",
      "brillatsavarin", "brynza", "cambozola", "canastra", "cancoillotte", "canestrato", "casciottadurbino", "cashelblue", "castelmagno", "chaumes",
      "cheddarjack", "cheesecurds", "cheesewhiz", "chihuahuacheese", "ciliegine", "coalho", "colby", "colbyjack", "cornishyarg", "cotija",
      "coulommiers", "crescenza", "danishblue", "derby", "dubliner", "edam", "emmental", "fioresardo", "fontina", "fourmedambert",
      "freshmozzarella", "fromageblanc", "goatcheese", "gorgonzola", "granapadano", "graviera", "havarti", "idiazabal", "irishcheddar", "jarlsberg",
      "kashkaval", "kasseri", "kefalotyri", "leerdammer", "maasdam", "manouri", "mascarpone", "mildcheddar", "minascheese", "mizithra",
      "montasio", "morbier", "muenster", "nabulsi", "oaxaca", "ossauiraty", "paneer", "panela", "pecorinoromano", "pecorinosardo",
      "pecorinotoscano", "piave", "pontleveque", "portsalut", "queso", "quesoblanco", "quesofresco", "requeijao", "ricottasalata", "romano",
      "sagederby", "saintagur", "saintalbray", "saintandre", "saintnectaire", "saintpaulin", "samso", "sharpcheddar", "sirene", "smokedgouda",
      "stinkingbishop", "stracciatella", "stringcheese", "sulguni", "toma", "tortadelcasar", "urda", "vasterbotten", "velveeta", "whitecheddar"
    ],
    [
      "aaruul", "abbayedebelloc", "abbayedetamie", "abbayedetimadeuc", "abertam", "acceglio", "affidelice", "allgauer", "alpkase", "ambraditalamello",
      "anari", "appenzeller", "ardrahan", "arseniko", "ballylisktriplerose", "bastardodelgrappa", "batzos", "beaufort", "beemster", "bergkase",
      "beyazpeynir", "bleudebresse", "bleudetermignon", "boerenkaas", "boulettedavesnes", "boursin", "bundz", "burrata", "butterkase", "byaslag",
      "cabecou", "cabrales", "caerphilly", "cahillsirishportercheddar", "caisnatire", "calcagno", "cambazola", "cantal", "carredelest", "carrigaline",
      "casizolu", "casoperuto", "castelrosso", "cathare", "chaource", "chechil", "cheshire", "chevre", "chhena", "chhurpi",
      "civil", "clonmore", "comte", "coolattincheddar", "coolea", "cooleeney", "corleggy", "cotswold", "coutances", "crozierblue",
      "crucolo", "crutin", "danbo", "delicedebourgogne", "dolcelatte", "doublegloucester", "durrus", "epoisses", "esrom", "explorateur",
      "faisselle", "fromagerdaffinois", "fynbo", "galbanino", "galotyri", "gaperon", "gjetost", "gorgonzolapiccante", "grana", "granopadano",
      "gravyera", "gubbeen", "guda", "halloumi", "hegartyscheddar", "hermelin", "imeretian", "kalaadi", "kalari", "katikidomokou",
      "kaymak", "killeengoatcheese", "knockanore", "kopanisti", "kostromskoy", "kurut", "labneh", "ladotyri", "lancashire", "langres",
      "limburger", "liptauer", "livarot", "lor", "mahon", "majorero", "manchego", "maroilles", "metsovone", "milleens",
      "mimolette", "montdescats", "morlaccodelgrappa", "munster", "nadughi", "niva", "oldamsterdam", "olivetcendre", "olomouckesyrecky", "padraccio",
      "parmigianoreggiano", "pavedauge", "pecorino", "pecorinodicarmasciano", "pecorinosiciliano", "picon", "provatura", "provolonedelmonaco", "quargel", "quark",
      "quartirololombardo", "quesodebola", "raclette", "reblec", "reblochon", "redleicester", "ricottaforte", "robiola", "rochebarron", "roncal",
      "roquefort", "rosacamuna", "roucoulons", "rubing", "rushan", "saganaki", "salva", "sbrinz", "scamorza", "sfela",
      "sheridans15fieldscheddar", "shropshireblue", "silter", "skyr", "stilton", "sttola", "taleggio", "teifi", "teleme", "templegall",
      "tetedemoine", "tilsit", "tomedarles", "tomme", "tommedesavoie", "tommedesbauges", "tommedujura", "tommedurevard", "tulum", "vacherin",
      "vacherinfribourgeois", "vacherinmontdor", "valtellinacasera", "venaco", "vieuxboulogne", "wensleydale", "wicklowban", "wicklowblue", "xynomizithra"
    ]
  ],
  // Name a dinosaur
  30: [
    [
      "brachiosaurus", "brontosaurus", "pterodactyl", "stegosaurus", "trex", "triceratops", "tyrannosaurus", "velociraptor"
    ],
    [
      "abelisaurus", "achillobator", "allosaurus", "ankylosaurus", "atrociraptor", "barosaurus", "camarasaurus", "cryolophosaurus", "dicraeosaurus", "diplodocus",
      "edmontonia", "euoplocephalus", "kentrosaurus", "majungasaurus", "mamenchisaurus", "monolophosaurus", "nodosaurus", "parasaurolophus", "pinacosaurus", "polacanthus",
      "rapetosaurus", "saichania", "spinosaurus"
    ],
    [
      "acrocanthosaurus", "albertosaurus", "apatosaurus", "appalachiosaurus", "archaeopteryx", "argentinosaurus", "australovenator", "baryonyx", "becklespinax", "bistahieversor",
      "carcharodontosaurus", "carnotaurus", "ceratosaurus", "compsognathus", "concavenator", "corythosaurus", "daspletosaurus", "deinonychus", "dilong", "dilophosaurus",
      "dimetrodon", "dryptosaurus", "edmontosaurus", "eotyrannus", "fukuiraptor", "gallimimus", "giganotosaurus", "gorgosaurus", "lithronax", "maiasaura",
      "mapusaurus", "megalosaurus", "megaraptor", "meraxes", "microraptor", "mosasaurus", "neovenator", "pachycephalosaurus", "plateosaurus", "plesiosaurus",
      "proceratosaurus", "protoceratops", "pteranodon", "siats", "styracosaurus", "teratophoneus", "troodon", "tyrannotitan", "utahraptor"
    ],
    [
      "aeolosaurus", "alamosaurus", "alioramus", "anchisaurus", "antetonitrus", "atlasaurus", "bagualosaurus", "coelophysis", "dracorex", "dreadnoughtus",
      "eoraptor", "gnathovorax", "guanlong", "herrerasaurus", "iguanodon", "ingentia", "irritator", "jobaria", "koreaceratops", "koreanosaurus",
      "kosmoceratops", "ledumahadi", "lessemsaurus", "lufengosaurus", "malawisaurus", "massospondylus", "melanorosaurus", "nasutoceratops", "nigersaurus", "opisthocoelicaudia",
      "ouranosaurus", "oviraptor", "pachyrhinosaurus", "pantydraco", "patagotitan", "regaliceratops", "saltasaurus", "saturnalia", "sauroposeidon", "shingopana",
      "sinoceratops", "spinophorosaurus", "staurikosaurus", "suchomimus", "supersaurus", "tarbosaurus", "thecodontosaurus", "therizinosaurus", "yunnanosaurus", "yutyrannus"
    ]
  ],
  // Name a Harry Potter character
  31: [
    [
      "draco", "dumbledore", "hagrid", "harry", "hedwig", "hermione", "ron", "snape", "voldemort"
    ],
    [
      "dobby", "fred", "george", "ginny", "luna", "lupin", "neville", "sirius"
    ],
    [
      "aragog", "argusfilch", "arthur", "bellatrix", "bill", "buckbeak", "cedric", "charlie", "cho", "crabbe",
      "crookshanks", "dudley", "fawkes", "filch", "fleur", "fredweasley", "fudge", "gellertgrindelwald", "georgeweasley", "goyle",
      "greyback", "grindelwald", "griphook", "james", "kingsley", "kreacher", "krum", "lily", "lockhart", "lucius",
      "mcgonagall", "molly", "moody", "narcissa", "ollivander", "peeves", "percy", "petunia", "quirrell", "scabbers",
      "slughorn", "tonks", "umbridge", "vernon"
    ],
    [
      "arthurweasley", "bagman", "bane", "billweasley", "binns", "charlieweasley", "crouch", "filiusflitwick", "firenze", "flitwick",
      "grawp", "hooch", "mollyweasley", "nagini", "percyweasley", "pettigrew", "petuniadursley", "pince", "pomfrey", "pomonasprout",
      "ritaskeeter", "skeeter", "sprout", "sybilltrelawney", "trelawney", "vernondursley", "winky", "xenophilius"
    ]
  ],
  // Name a type of tree
  32: [
    [
      "apple", "birch", "blackwalnut", "cedar", "copperbeech", "elm", "europeanbeech", "maple", "oak", "palm",
      "pine", "redwood", "shagbarkhickory", "willow"
    ],
    [
      "ash", "aspen", "beech", "cherry", "fir", "spruce", "sycamore", "walnut"
    ],
    [
      "acacia", "alder", "americanbeech", "americanelm", "americansweetgum", "arborvitae", "atlanticwhitecedar", "balsamfir", "banyan", "blackspruce",
      "blackwillow", "blueatlascedar", "bluespruce", "boxelder", "buroak", "butternut", "butternuthickory", "californiasycamore", "candlenut", "cedaroflebanon",
      "chestnut", "chestnutoak", "chineseelm", "chinesesweetgum", "coastredwood", "concolorfir", "corkoak", "cottonwood", "cypress", "dawnredwood",
      "dogwood", "douglasfir", "easterncottonwood", "easternhemlock", "easternredbud", "easternredcedar", "englishoak", "englishwalnut", "eucalyptus", "fig",
      "fraserfir", "giantsequoia", "grandfir", "greenash", "hawthorn", "hazel", "hemlock", "hickory", "holly", "incensecedar",
      "italiancypress", "jackfruittree", "japanesemaple", "japanesestewartia", "japaneseumbrellapine", "juniper", "kentuckycoffeetree", "koreanpine", "kousadogwood", "larch",
      "lemon", "leylandcypress", "linden", "liveoak", "loblollypine", "locust", "lodgepolepine", "lombardypoplar", "longleafpine", "magnolia",
      "mahogany", "montereycypress", "mountainash", "mulberry", "noblefir", "norfolkislandpine", "northernredoak", "norwaymaple", "norwayspruce", "olive",
      "orange", "paperbirch", "pecan", "peepal", "persianironwood", "pinoak", "pitchpine", "ponderosapine", "poplar", "pussywillow",
      "quakingaspen", "redcedar", "redmaple", "redoak", "redpine", "riverbirch", "sassafras", "scarletoak", "scotspine", "silverbirch",
      "silvermaple", "sitkaspruce", "slipperyelm", "stonepine", "strawberrytree", "sugarmaple", "sugarpine", "tamarack", "teak", "umbrellapine",
      "weepingwillow", "westernhemlock", "westernredbud", "westernredcedar", "whiteash", "whiteoak", "whitepine", "whitespruce", "yellowbirch", "yellowbuckeye",
      "yew"
    ],
    [
      "accoladeelm", "afghanpine", "aleppopine", "americanchestnut", "americanlinden", "anisemagnolia", "apricottree", "argan", "baldcypress", "balsa",
      "bananatree", "baobab", "basswood", "blackcherry", "blackgum", "blacklocust", "blackthorn", "bodhitree", "bottletree", "breadfruit",
      "bristleconepine", "buckeye", "cabbagepalm", "camphor", "canaryislandpine", "carob", "catalpa", "ceiba", "cherryblossom", "chinesetallowtree",
      "coconutpalm", "cootamundrawattle", "crabapple", "datepalm", "deodar", "dragontree", "ebony", "elder", "empresstree", "fanpalm",
      "flametree", "floweringdogwood", "ginkgo", "gumtree", "hedgeapple", "honeylocust", "hornbeam", "horsechestnut", "irishyew", "iroko",
      "ironwood", "jacaranda", "japaneseblackpine", "japaneseredpine", "joshuatree", "kapok", "katsura", "kauri", "koreanash", "koreanboxwood",
      "koreanfir", "koreanhornbeam", "koreanmaple", "koreanmountainash", "koreanspruce", "koreanstewartia", "lignumvitae", "londonplane", "lostfranklinia", "mangrove",
      "mesquite", "mexicanfanpalm", "monkeypuzzle", "moringa", "nankingcherry", "neem", "osageorange", "palmetto", "paloverde", "paulownia",
      "pawpaw", "peachtree", "peartree", "persimmon", "plumtree", "pohutukawa", "poinciana", "prairiefirefloweringcrabapple", "purplefountainweepingbeech", "purpleleafplum",
      "queenpalm", "redbud", "rimu", "rosewood", "rowan", "royalpalm", "rubbertree", "rubyhorsechestnut", "russianolive", "sabalpalm",
      "saltree", "sandalwood", "sawleafzelkova", "scarlethawthorn", "sequoia", "sheatree", "snowdriftcrabapple", "sourwood", "southernmagnolia", "spanishoak",
      "staghornsumac", "starmagnolia", "sugartymecrabapple", "sumac", "sweetgum", "tamarind", "thornlesshoneylocust", "totara", "treeofheaven", "tulippoplar",
      "tuliptree", "tupelo", "weepingbottlebrush", "whitebeam", "yellowwood"
    ]
  ],
  // Name a gemstone
  33: [
    [
      "amethyst", "diamond", "emerald", "opal", "pearl", "ruby", "sapphire", "topaz"
    ],
    [
      "agate", "aquamarine", "garnet", "jade", "peridot", "quartz", "turquoise"
    ],
    [
      "amber", "beryl", "bloodstone", "calcite", "carnelian", "chalcedony", "chrysoberyl", "chrysoprase", "citrine", "coral",
      "dioptase", "fluorite", "hematite", "jasper", "jet", "kunzite", "labradorite", "lapislazuli", "malachite", "moldavite",
      "morganite", "obsidian", "onyx", "pyrite", "rosequartz", "smokyquartz", "sunstone", "tigerseye", "tourmaline"
    ],
    [
      "alexandrite", "apatite", "benitoite", "blackopal", "bytownite", "cancrinite", "cassiterite", "cerussite", "charoite", "cinnabar",
      "demantoid", "diaspore", "dumortierite", "hauyne", "iolite", "jadeite", "kornerupine", "marcasite", "microcline", "millerite",
      "mimetite", "monazite", "moonstone", "nepheline", "neptunite", "oligoclase", "orthoclase", "padparadscha", "paraiba", "poudretteite",
      "redberyl", "rhodolite", "scapolite", "scheelite", "serendibite", "sodalite", "spessartine", "sphene", "spinel", "sugilite",
      "tanzanite", "tsavorite", "ulexite", "vanadinite", "zircon"
    ]
  ],
  // Name a chemical element
  34: [
    [
      "calcium", "carbon", "chlorine", "copper", "gold", "helium", "hydrogen", "iron", "lead", "neon",
      "nitrogen", "oxygen", "silver", "sodium"
    ],
    [
      "aluminum", "lithium", "magnesium", "mercury", "nickel", "platinum", "potassium", "silicon", "sulfur", "tin",
      "uranium", "zinc"
    ],
    [
      "argon", "arsenic", "barium", "beryllium", "boron", "bromine", "cesium", "chromium", "cobalt", "fluorine",
      "iodine", "krypton", "manganese", "phosphorus", "plutonium", "radium", "radon", "thorium", "titanium", "tungsten",
      "xenon"
    ],
    [
      "antimony", "astatine", "bismuth", "cadmium", "cerium", "gallium", "germanium", "hafnium", "indium", "iridium",
      "lanthanum", "molybdenum", "niobium", "osmium", "palladium", "polonium", "rhenium", "rhodium", "rubidium", "ruthenium",
      "scandium", "selenium", "strontium", "tantalum", "technetium", "tellurium", "thallium", "vanadium", "yttrium", "zirconium"
    ]
  ],
  // Name a type of bread
  35: [
    [
      "bagel", "baguette", "epibread", "miche", "naan", "pita", "rosetta", "rye", "sourdough", "wheat",
      "white"
    ],
    [
      "brioche", "cheesenaan", "ciabatta", "cinnamonraisinbread", "cinnamonswirlbread", "cranberrywalnutbread", "focaccia", "garlicnaan", "honeywheatbread", "olivebread",
      "potatobread", "pretzel", "pretzelbread", "pumpernickel", "seededbread", "sevengrainbread", "stuffednaan", "wholeryebread"
    ],
    [
      "anpan", "appam", "arepa", "bammy", "bananabread", "banhmi", "bao", "baozi", "barbari", "batard",
      "batchloaf", "bazlama", "bhakri", "bialy", "birote", "biscuit", "bloomer", "bolillo", "bolodocaco", "borek",
      "borodinsky", "boule", "breadstick", "broa", "broademilho", "bun", "bungeoppang", "cachapa", "challah", "chapati",
      "cobloaf", "cocobread", "concha", "cornbread", "corntortilla", "cottageloaf", "crescentrolls", "croissant", "danpatppang", "dinnerroll",
      "dinnerrolls", "dosa", "dutchcrunch", "englishmuffin", "ensaimada", "ensaymada", "epi", "festivalbread", "ficelle", "flatbread",
      "flourtortilla", "frenchbread", "garlicbread", "gozleme", "grissini", "gyeranppang", "hamburgerbun", "harddoughbread", "hawaiianrolls", "hoagieroll",
      "hoppang", "hotdogbun", "idlibread", "irishbrownbread", "irishsodabread", "irishsodafarl", "kaiserroll", "khachapuri", "khubz", "kifli",
      "kkwabaegi", "koreancreamcheesegarlicbread", "koreanmilkbread", "kulchabread", "langos", "lavash", "laxoox", "lepinja", "malawah", "mantou",
      "matzo", "melbatoast", "milkbread", "missiroti", "monay", "monkeybread", "muffin", "multigrain", "oatmealbread", "painaulevain",
      "painbrie", "paindecampagne", "paindemie", "paindepices", "painperdu", "painviennois", "pampushky", "pandecoco", "pandemuerto", "pandesal",
      "pandeube", "pandulce", "panecarasau", "panedialtamura", "panetoscano", "paoalentejano", "paodemilho", "paodequeijo", "paofrances", "paratha",
      "parkerhouserolls", "parotta", "pide", "pikelet", "pogaca", "prata", "pullmanloaf", "pumpkinbread", "puri", "roll",
      "roti", "rumaliroti", "rusk", "ryebread", "saltbread", "sandwichbread", "sangak", "scallionpancake", "schiacciata", "sevengrain",
      "shotispuri", "simit", "softpretzel", "somun", "ssoboroppang", "steamedbun", "subroll", "taftoon", "taralli", "telera",
      "tennisroll", "texastoast", "thepla", "tigerbread", "tortilla", "waterfordblaa", "wheatbread", "whitebread", "wholegrain", "wholewheat",
      "wonderbread", "youtiao", "zopf", "zucchinibread"
    ],
    [
      "aishbaladi", "akkiroti", "akkirotti", "ambasha", "amritsarikulcha", "babka", "baghrir", "bajraroti", "bakarkhani", "baladi",
      "bap", "barabrith", "barmbrack", "barmcake", "batbout", "bhatura", "brotchen", "castella", "chickpeabread", "chipa",
      "chorek", "christmaswafer", "civraxiu", "cob", "coccoi", "coppiaferrarese", "couronne", "crescentina", "crescia", "crispbread",
      "crumpet", "eishmerahrah", "farinata", "filone", "flatbrod", "fougasse", "harcha", "idli", "jowarroti", "karelianpie",
      "karjalanpiirakka", "kesra", "knackebrod", "korvapuusti", "kulcha", "kulich", "lachhaparatha", "laffa", "lahmacun", "lardycake",
      "laugenbrot", "lavashbread", "lefse", "limpa", "lobiani", "mahamri", "makkidiroti", "malabarparotta", "manakish", "mandazi",
      "markook", "matnakash", "melonpan", "michetta", "msemen", "murtabak", "painauxnoix", "pandoro", "paneguttiau", "panesiciliano",
      "panettone", "paska", "pathiri", "piadaromagnola", "piadina", "pirozhki", "ploughmansloaf", "pulla", "ragiroti", "rieska",
      "roticanai", "rotijala", "rotijohn", "rotiprata", "rugbrd", "rugbrod", "saimairoti", "schuttelbrot", "sfincione", "shaobing",
      "sheermal", "shokupan", "splittin", "stollen", "stottiecake", "svartbrod", "taftan", "tandoorbread", "tannourbread", "teacake",
      "testaroli", "thalipeeth", "tigella", "tinloaf", "tonispuri", "tourte", "tunnbrod", "vinschgauer", "zwieback"
    ]
  ],
  // Name a soft drink
  36: [
    [
      "7up", "appyfizz", "cocacola", "drpepper", "fanta", "gingerale", "mountaindew", "paperboat", "pepsi", "roohafza",
      "sevenup", "sprite"
    ],
    [
      "clubsoda", "creamsoda", "minutemaid", "ramune", "rootbeer", "snapple", "tonicwater"
    ],
    [
      "aguafresca", "aloeveraking", "arizonatea", "aw", "awrootbeer", "bajablast", "bandung", "barqs", "bigred", "bionade",
      "birchbeer", "bissap", "bongbonggrapejuice", "bubly", "bundaberg", "calpico", "calpis", "canadadry", "cheerwine", "cherrycoke",
      "cherrysoda", "chichamorada", "chinotto", "cidona", "clublemon", "clubmate", "cluborange", "clubrockshandy", "codered", "cokezero",
      "cola", "crush", "dadsrootbeer", "demisoda", "dietcoke", "dietdrpepper", "dietpepsi", "drpeppercherry", "fantagrape", "fantalemon",
      "fantaorange", "fantapineapple", "fantashokata", "fantastrawberry", "faygo", "faygoredpop", "fevertree", "finchesorange", "footballspecial", "fresca",
      "gingerbeer", "grapecrush", "grapesoda", "guaranaantarctica", "icedtea", "incakola", "inkakola", "jarritos", "joltcola", "kas",
      "kolachampagne", "kolanutdrink", "kolareal", "kompot", "kvas", "kvass", "lacroix", "lemonade", "lemonlime", "limca",
      "lucozade", "maaza", "malta", "maltagoya", "maltaindia", "materva", "mccol", "melloyello", "milo", "mirinda",
      "misttwst", "morningrice", "mrpibb", "mugrootbeer", "orangecrush", "orangesoda", "oronaminc", "ovaltine", "pepsimax", "pepsizero",
      "pocarisweat", "polar", "postobon", "sacsacorangejuice", "sarsaparilla", "schweppes", "seagrams", "seltzer", "sierramist", "slice",
      "sobolo", "solo", "soyamilk", "sparklingwater", "spindrift", "sprecher", "spritecranberry", "spriteremix", "spritezero", "squirt",
      "starry", "sunkist", "sunkistorange", "surge", "sweettea", "tamarinddrink", "tango", "tanora", "tehbotol", "thumbsup",
      "thumsup", "tingsoda", "tkredlemonade", "vanillacoke", "vault", "virgils", "vita500", "vitasoy", "yakult", "zobo"
    ],
    [
      "ale8one", "aquarius", "bigcola", "bigk", "bitterkas", "bovonto", "boylan", "bubbleup", "cclemon", "cedrata",
      "celray", "chilsungcider", "cocacolalife", "colombiana", "crystalpepsi", "culturepop", "dandelionandburdock", "drbrowns", "eggcream", "estehmanis",
      "fantamelon", "faxekondi", "frooti", "guarana", "gus", "hansens", "hansons", "irnbru", "izze", "jarritosguava",
      "jarritosmandarin", "jarritostamarind", "jonessoda", "josta", "julebrus", "kasnaranja", "lilt", "lottechilsung", "mexicancoke", "milkis",
      "moxie", "olipop", "pepsiblue", "pimento", "poppi", "pran", "rccola", "reeds", "ribena", "royalcrown",
      "sanpellegrinoaranciata", "shasta", "sidralmundet", "sikhye", "solosuper", "spuma", "sucodecaju", "sujeonggwa", "tahitiantreat", "tamarindsoda",
      "ting", "tizer", "vernors", "vimto", "yeos", "zevia"
    ]
  ],
  // Name a breakfast cereal
  37: [
    [
      "applejacks", "cheerios", "cinnamontoastcrunch", "cocoapuffs", "cornflakes", "frootloops", "frostedflakes", "luckycharms", "weetabixminis"
    ],
    [
      "honeybunchesofoats", "raisinbran", "reesespuffs", "ricekrispies"
    ],
    [
      "allbran", "alpen", "applecinnamoncheerios", "berrykix", "booberry", "branflakes", "capncrunch", "capncrunchs", "cerelac", "champorado",
      "chex", "chocolatecheerios", "chocolatechex", "chocos", "cinnamonchex", "cinnamonlife", "cocoakrispies", "cocoapebbles", "cocopops", "congee",
      "cookiecrisp", "cookiecrunch", "cornchex", "cornpops", "countchocula", "cracklinoatbran", "creamofwheat", "crunchberries", "crunchynut", "curiouslycinnamon",
      "farina", "frankenberry", "frootloopsmarshmallow", "frostedcheerios", "frostedkrispies", "frostedminiwheats", "fruitbrute", "fruitypebbles", "goldencrisp", "goldengrahams",
      "goldenmorn", "goldenoreoos", "granola", "grapenuts", "greatgrains", "honeybunches", "honeycomb", "honeynutcheerios", "honeynutchex", "honeysmacks",
      "honeystars", "kelloggskrave", "kix", "kokokrunch", "kokopops", "krave", "life", "lifecereal", "maltomeal", "marshmallowfrootloops",
      "milletporridge", "milocereal", "miniwheats", "muesli", "multigraincheerios", "nesquikcereal", "nestum", "oatmealsquares", "oopsallberries", "peanutbuttercrunch",
      "pebbles", "porridgeoats", "postraisinbran", "postsugarcrisp", "puffedrice", "puffins", "quakerlife", "quakeroats", "ricebubbles", "ricechex",
      "semolinaporridge", "shreddedwheat", "shreddies", "smacks", "specialk", "sugarpops", "sugarsmacks", "trix", "wafflecrisp", "weetabix",
      "weetbix", "weetos", "wheatchex", "wheaties"
    ],
    [
      "alphabits", "applezings", "banananutcheerios", "blueberrycheerios", "catalinacrunch", "champion", "cinnaboncereal", "cinnamongrahams", "cocoablasts", "donutshop",
      "dulcedelechecheerios", "eggocereal", "fiberone", "fruitycheerios", "goldennuggets", "justright", "kaboom", "kashicinnamonharvest", "kashigo", "magicspoon",
      "naturespath", "nesquik", "nutrigrain", "oreoos", "peanutbuttercheerios", "poptartscereal", "product19", "pumpkinspicecheerios", "pumpkinspicecrunch", "pumpkinspicelife",
      "quisp", "readybrek", "shreddiesfrosted", "strawberrycheerios", "sugarcrisp", "sultanabran", "threewishes", "total", "weetabixbanana", "weetabixchocolate",
      "yogurtburstcheerios"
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
      "aden", "beijing", "berlin", "london", "madrid", "moscow", "ottawa", "paris", "rome", "tokyo",
      "washingtondc"
    ],
    [
      "amsterdam", "athens", "brussels", "cairo", "canberra", "oslo", "seoul", "stockholm", "tbilisi", "vienna"
    ],
    [
      "abidjan", "abudhabi", "abuja", "accra", "addisababa", "algiers", "amman", "andorralavella", "ankara", "antananarivo",
      "asmara", "astana", "baghdad", "baku", "bamako", "bangkok", "bangui", "banjul", "basseterre", "beirut",
      "belfast", "belgrade", "belmopan", "bissau", "bloemfontein", "bogota", "brasilia", "brazzaville", "bridgetown", "bucharest",
      "budapest", "buenosaires", "bujumbura", "capetown", "caracas", "cardiff", "castries", "cayenne", "colombo", "conakry",
      "copenhagen", "damascus", "daressalaam", "dhaka", "dili", "djibouti", "djibouticity", "doha", "dublin", "edinburgh",
      "freetown", "gaborone", "guatemalacity", "hanoi", "harare", "havana", "helsinki", "islamabad", "jakarta", "jerusalem",
      "juba", "kabul", "kampala", "kathmandu", "khartoum", "kiev", "kigali", "kingstown", "kinshasa", "kualalumpur",
      "kuwaitcity", "kyiv", "lagos", "libreville", "lima", "lisbon", "lobamba", "luanda", "lusaka", "luxembourg",
      "malabo", "male", "manama", "manila", "maputo", "maseru", "mbabane", "mexicocity", "monaco", "monrovia",
      "moroni", "muscat", "nairobi", "naypyidaw", "naypyitaw", "newdelhi", "niamey", "nouakchott", "nursultan", "ouagadougou",
      "phnompenh", "portauprince", "portlouis", "portmoresby", "portofspain", "portonovo", "prague", "praia", "pretoria", "pristina",
      "putrajaya", "pyongyang", "quito", "rabat", "reykjavik", "riyadh", "roseau", "sanaa", "sanmarino", "santiago",
      "santodomingo", "saotome", "singapore", "sofia", "srijayawardenepurakotte", "stgeorges", "stjohns", "taipei", "tehran", "tripoli",
      "tunis", "vaticancity", "victoria", "vientiane", "warsaw", "wellington", "windhoek", "yaounde", "yerevan", "zagreb"
    ],
    [
      "alofi", "apia", "ashgabat", "asuncion", "avarua", "bairiki", "bern", "bishkek", "bratislava", "charlotteamalie",
      "chisinau", "cotonou", "dakar", "dodoma", "dushanbe", "georgetown", "hagatna", "hamilton", "hargeisa", "honiara",
      "kingston", "lapaz", "lilongwe", "ljubljana", "lome", "majuro", "managua", "melekeok", "minsk", "mogadishu",
      "montevideo", "nassau", "nicosia", "noumea", "oranjestad", "pagopago", "panamacity", "papeete", "paramaribo", "podgorica",
      "portvila", "riga", "roadtown", "saipan", "sanjose", "sanjuan", "sansalvador", "sarajevo", "skopje", "southtarawa",
      "sucre", "suva", "tallinn", "tashkent", "tegucigalpa", "thevalley", "thimphu", "tirana", "ulaanbaatar", "vaduz",
      "valletta", "vilnius", "willemstad", "yaren"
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
      "everest", "mountfuji", "mountkilimanjaro", "mountrushmore"
    ],
    [
      "denali", "k2", "montblanc", "mountelbrus", "mountetna", "mountsthelens", "mountvesuvius", "olympus"
    ],
    [
      "atlasmountains", "bennevis", "carrauntoohil", "chimborazo", "cotopaxi", "croaghpatrick", "drakensberg", "eiger", "errigal", "grandteton",
      "haleakala", "halfdome", "jungfrau", "krakatoa", "lugnaquilla", "matterhorn", "maunakea", "maunaloa", "monterosa", "mountararat",
      "mountbrandon", "mountcameroon", "mountelgon", "mounthood", "mountrainier", "mountshasta", "mountsinai", "mountwashington", "mountwhitney", "pikespeak",
      "popocatepetl", "ruwenzori", "simienmountains", "slievedonard", "snowdon", "stromboli", "tablemountain", "uluru"
    ],
    [
      "aconcagua", "amadablam", "aneto", "annapurna", "aoraki", "baegunsan", "baekdusan", "beenkeragh", "blackelkpeak", "bukhansan",
      "caher", "canigo", "carstenszpyramid", "cerrotorre", "challengerpoint", "chiaksan", "cuilcagh", "culebrapeak", "deogyusan", "dhaulagiri",
      "diamondhill", "dobongsan", "ellingwoodpoint", "emeishan", "finsteraarhorn", "fitzroy", "galeras", "galtymore", "gayasan", "geumgangsan",
      "gwanaksan", "gyejoksan", "gyeryongsan", "hallasan", "hambaeksan", "handiespeak", "hengshan", "hoverla", "huangshan", "huascaran",
      "huashan", "humboldtpeak", "hwangsan", "irazuvolcano", "jangsan", "jirisan", "jiuhuashan", "kangchenjunga", "kebnekaise", "knockmealdown",
      "koyasan", "lhotse", "littlebearpeak", "lushan", "machapuchare", "makalu", "manaslu", "mangertonmountain", "middlepalisade", "missourimountain",
      "mountasama", "mountaso", "mountathabasca", "mountaugusta", "mountbierstadt", "mountcolumbia", "mountcook", "mountdamavand", "mountemei", "mounthaku",
      "mountheng", "mounthiei", "mounthotaka", "mounthua", "mountkailash", "mountkatmai", "mountkenya", "mountkinabalu", "mountkita", "mountkoya",
      "mountlangley", "mountlindsey", "mountlogan", "mountlu", "mountmitchell", "mountmuir", "mountnyiragongo", "mountontake", "mountputuo", "mountqingcheng",
      "mountsaintelias", "mountsakurajima", "mountsherman", "mountsidley", "mountstanley", "mounttai", "mounttakao", "mounttasman", "mounttate", "mounttaylor",
      "mounttsukuba", "mounttyndall", "mountunzen", "mountvictoria", "mountwudang", "mountwutai", "mountyari", "muckish", "mudeungsan", "mulhacen",
      "mweelrea", "naejangsan", "namsan", "nangaparbat", "nephin", "odaesan", "ojosdelsalado", "paektu", "purplemountain", "putuoshan",
      "pyramidpeak", "qingchengshan", "rasdashen", "redcloudpeak", "sanluispeak", "seoraksan", "slievebinnian", "slievegullion", "sobaeksan", "songnisan",
      "songshan", "splitmountain", "sunlightpeak", "taebaeksan", "taishan", "tateyama", "torcmountain", "toubkal", "vinson", "volcanbaru",
      "wetterhornpeak", "wilsonpeak", "wolchulsan", "woraksan", "wudangshan", "wutaishan"
    ]
  ],
  // Name a currency
  43: [
    [
      "dollar", "euro", "peso", "pound", "rupee", "yen", "yuan"
    ],
    [
      "baht", "franc", "krona", "rand", "real", "ruble", "won"
    ],
    [
      "balboa", "birr", "bitcoin", "bolivar", "boliviano", "cedi", "centralafricancfafranc", "cfafranc", "colon", "cordoba",
      "dalasi", "dinar", "dirham", "dong", "dram", "ether", "forint", "franccomorien", "guarani", "hryvnia",
      "koruna", "krone", "kuna", "kwacha", "kyat", "lempira", "leone", "leu", "lev", "liberiandollar",
      "lilangeni", "lira", "loti", "manat", "naira", "pula", "riel", "ringgit", "riyal", "rupiah",
      "shekel", "shilling", "sol", "som", "taka", "tenge", "westafricancfafranc", "zloty"
    ],
    [
      "afghani", "ariary", "armeniandram", "azerbaijanimanat", "bahrainidinar", "bangladeshitaka", "bhutanesengultrum", "bruneidollar", "burmesekyat", "cambodianriel",
      "chineseyuan", "denar", "drachma", "emiratidirham", "escudo", "georgianlari", "guilder", "hongkongdollar", "indonesianrupiah", "iranianrial",
      "iraqidinar", "japaneseyen", "jordaniandinar", "kazakhstanitenge", "kina", "kip", "koreanwon", "kuwaitidinar", "kwanza", "kyrgyzstanisom",
      "laokip", "lari", "lebanesepound", "lek", "macanesepataca", "malaysianringgit", "maldivianrufiyaa", "mark", "mongoliantugrik", "nepaleserupee",
      "nepalirupee", "newtaiwandollar", "ngwee", "northkoreanwon", "omanirial", "paanga", "pakistanirupee", "peseta", "pesophilippine", "philippinepeso",
      "qataririyal", "quetzal", "rial", "rufiyaa", "saudiriyal", "singaporedollar", "somoni", "srilankanrupee", "taiwandollar", "tajikistanisomoni",
      "thaibaht", "toman", "turkmenistanimanat", "uzbekistanisom", "vietnamesedong", "yemenirial"
    ]
  ],
  // Name a language
  44: [
    [
      "arabic", "chinese", "english", "franglais", "french", "german", "hinglish", "japanese", "korean", "mandarin",
      "modernhebrew", "russian", "singlish", "spanglish", "spanish", "taglish"
    ],
    [
      "dutch", "greek", "hebrew", "hindi", "italian", "oromo", "portuguese", "swedish", "turkish"
    ],
    [
      "akan", "akkadian", "amazigh", "americanenglish", "americansignlanguage", "amharic", "ancientgreek", "apache", "aramaic", "asl",
      "assamese", "auslan", "australianenglish", "aymara", "balinese", "belarusian", "bemba", "bengali", "berber", "biblicalhebrew",
      "bislama", "bosnian", "brazilianportuguese", "britishenglish", "britishsignlanguage", "bsl", "bulgarian", "cajunfrench", "canadianfrench", "cantonese",
      "castilian", "cebuano", "chichewa", "classicalarabic", "classicalchinese", "coptic", "cornish", "corsican", "cree", "creole",
      "croatian", "czech", "danish", "dari", "egyptian", "egyptianarabic", "esperanto", "estonian", "europeanportuguese", "faroese",
      "filipino", "finnish", "frenchsignlanguage", "frisian", "fula", "fulani", "gothic", "greenlandic", "gujarati", "gulfarabic",
      "haitiancreole", "hakka", "hausa", "hmong", "hokkien", "hungarian", "icelandic", "igbo", "ilocano", "indianenglish",
      "indonesian", "inuit", "irish", "irishsignlanguage", "jamaicanpatois", "javanese", "kannada", "kikuyu", "kinyarwanda", "kurdish",
      "kyrgyz", "ladino", "lakota", "latin", "latinamericanspanish", "latvian", "levantinearabic", "lingala", "lithuanian", "louisianacreole",
      "luganda", "luxembourgish", "macedonian", "malagasy", "malay", "malayalam", "manx", "marathi", "maya", "mexicanspanish",
      "middleenglish", "mixtec", "ndebele", "neapolitan", "norwegian", "occitan", "odia", "ojibwe", "oldchurchslavonic", "oldenglish",
      "oldnorse", "pali", "papiamento", "pashto", "patois", "persian", "pidgin", "piglatin", "polish", "protoindoeuropean",
      "punjabi", "quebecois", "romanian", "romansh", "sami", "sanskrit", "sardinian", "scots", "scottishgaelic", "serbian",
      "sesotho", "shanghainese", "shelta", "shona", "sicilian", "signlanguage", "sindhi", "sinhalese", "sioux", "slovak",
      "slovenian", "somali", "sotho", "sumerian", "sundanese", "swahili", "tagalog", "tahitian", "taiwanese", "tajik",
      "tamil", "telugu", "thai", "tigrinya", "tokpisin", "tswana", "turkmen", "twi", "ukrainian", "ulsterscots",
      "urdu", "uyghur", "venetian", "vietnamese", "wolof", "wu", "xhosa", "yoruba", "yucatecmaya", "zapotec",
      "zulu"
    ],
    [
      "abkhaz", "acehnese", "afar", "afrikaans", "albanian", "altai", "armenian", "avar", "azerbaijani", "bambara",
      "bashkir", "basque", "bavarian", "bhojpuri", "bodo", "breton", "burmese", "buryat", "catalan", "cham",
      "chechen", "cherokee", "chokwe", "chuvash", "crimeantatar", "dagbani", "darija", "dinka", "dogri", "dothraki",
      "dovahzul", "dzongkha", "efik", "elvish", "ewe", "fijian", "flemish", "fon", "ga", "gagauz",
      "galician", "garo", "georgian", "guarani", "hawaiian", "herero", "highvalyrian", "himba", "huttese", "ido",
      "interlingua", "inuktitut", "isan", "jeju", "jejueo", "kabyle", "kalenjin", "kalmyk", "kamba", "kanuri",
      "karakalpak", "karelian", "karen", "kashmiri", "kashubian", "kazakh", "khakas", "khasi", "khmer", "khoekhoe",
      "kikongo", "kimbundu", "kirundi", "kituba", "klingon", "komi", "konkani", "koreansignlanguage", "kurmanji", "lanna",
      "lao", "lepcha", "limbu", "lojban", "lowgerman", "luba", "luo", "maasai", "magahi", "maithili",
      "makonde", "maltese", "manchu", "mandinka", "manipuri", "maori", "mari", "marwari", "meitei", "mien",
      "minangkabau", "minionese", "mizo", "mon", "mongo", "mongolian", "mordvin", "moroccanarabic", "mossi", "naga",
      "nahuatl", "nama", "navajo", "navi", "nenets", "nepali", "newari", "newspeak", "nuer", "nyamwezi",
      "okinawan", "ossetian", "ovambo", "plattdeutsch", "quechua", "quenya", "rajasthani", "romani", "rusyn", "ryukyuan",
      "sakha", "samoan", "san", "santali", "serer", "shan", "sherpa", "sidamo", "silesian", "simlish",
      "sindarin", "sinhala", "siswati", "soninke", "sorani", "sorbian", "sukuma", "swazi", "swissgerman", "tamazight",
      "tatar", "teke", "teochew", "tharu", "tibetan", "tigre", "tiv", "tokipona", "tongan", "tshivenda",
      "tsonga", "tulu", "tumbuka", "tuvan", "udmurt", "umbundu", "uzbek", "venda", "veps", "walloon",
      "welsh", "yakut", "yao", "yi", "yiddish", "zhuang"
    ]
  ],
  // Name a spice or herb
  45: [
    [
      "achiote", "basil", "cinnamon", "garlic", "oregano", "pepper", "rosemary", "salt", "tamarind", "thyme"
    ],
    [
      "cumin", "dill", "ginger", "mint", "negropepper", "nutmeg", "paprika", "parsley", "peppermint", "spearmint",
      "turmeric"
    ],
    [
      "adobo", "aleppopepper", "alligatorpepper", "allspice", "anchochili", "anise", "aniseed", "baharat", "bayleaf", "berbere",
      "blackcumin", "cajunseasoning", "caraway", "cardamom", "cayenne", "cayennepepper", "celerysalt", "celeryseed", "chaatmasala", "chiliflakes",
      "chilipowder", "chipotle", "chives", "cilantro", "cloves", "coriander", "corianderseed", "creoleseasoning", "crushedredpepper", "cuminseed",
      "currypowder", "drymustard", "dukkah", "everythingbagelseasoning", "fajitaseasoning", "fennel", "fennelseed", "fenugreek", "garammasala", "garlicpowder",
      "garlicsalt", "gochugaru", "grainsofparadise", "guajillo", "harissa", "herbesdeprovence", "italianseasoning", "jerkseasoning", "kalonji", "korarima",
      "lavender", "lemongrass", "lemonpepper", "mace", "madrascurry", "marjoram", "mustard", "mustardpowder", "mustardseed", "oldbay",
      "onionpowder", "onionsalt", "panchphoron", "pasilla", "pimento", "prekese", "ranchseasoning", "raselhanout", "redpepperflakes", "saffron",
      "sage", "sazon", "selimpepper", "smokedpaprika", "staranise", "sumac", "sweetpaprika", "tacoseasoning", "tandoorimasala", "tarragon",
      "uda", "urfabiber", "uziza", "vanilla", "zaatar"
    ],
    [
      "amchur", "angelica", "annatto", "asafoetida", "bayleaves", "blackcardamom", "borage", "cassia", "ceyloncinnamon", "chamomile",
      "chervil", "cinnamonstick", "culantro", "curlyparsley", "curryleaf", "epazote", "filepowder", "flatleafparsley", "garlicchives", "greekoregano",
      "greencardamom", "groundginger", "hibiscus", "hojasanta", "holybasil", "horseradish", "hyssop", "italianparsley", "juniper", "kaffirlimeleaf",
      "kokum", "lemonbalm", "lemonbasil", "lemonthyme", "lemonverbena", "longpepper", "lovage", "makrutlime", "makrutlimeleaf", "mexicanoregano",
      "nigella", "pandan", "papalo", "perilla", "pinkpeppercorn", "purplebasil", "savory", "shichimitogarashi", "sichuanpepper", "sorrel",
      "summersavory", "sweetbasil", "thaibasil", "tonkabean", "vanillabean", "wasabi", "wintersavory"
    ]
  ],
  // Name a flower
  46: [
    [
      "amaranth", "carnation", "daffodil", "daisy", "gypsophila", "lavender", "lily", "rose", "sunflower", "tulip",
      "violet"
    ],
    [
      "africandaisy", "beebalm", "blackeyedsusan", "blanketflower", "coralbells", "coreopsis", "delphinium", "englishdaisy", "foxglove", "gerberadaisy",
      "hibiscus", "iris", "lotus", "marigold", "orchid", "painteddaisy", "peony", "poppy", "purpleconeflower", "shastadaisy",
      "sweetalyssum", "sweetwilliam", "tickseed"
    ],
    [
      "allium", "anemone", "azalea", "babysbreath", "bachelorbutton", "begonia", "birdofparadise", "bleedingheart", "bluebell", "bougainvillea",
      "buttercup", "calendula", "callalily", "camellia", "cardinalclimber", "celosia", "cherryblossom", "chrysanthemum", "cleome", "cockscomb",
      "coneflower", "cowslip", "crocus", "dahlia", "dandelion", "daylily", "easterlily", "echinacea", "floweringtobacco", "forgetmenot",
      "fouroclock", "frangipani", "fuchsia", "gaillardia", "gardenia", "geranium", "gladiolus", "globeamaranth", "gomphrena", "grapehyacinth",
      "hollyhock", "hyacinth", "hydrangea", "impatiens", "jasmine", "kingprotea", "lantana", "lilac", "lilyofthevalley", "loveinamist",
      "lupine", "magnolia", "monarda", "moonflower", "morningglory", "nicotiana", "nigella", "ornamentaltobacco", "pansy", "pelargonium",
      "petunia", "phlox", "plumeria", "primrose", "rudbeckia", "salvia", "sealavender", "sedum", "snapdragon", "snowdrop",
      "spiderflower", "stargazerlily", "statice", "strawflower", "sweetpea", "tigerlily", "waterlily", "wisteria", "ylangylang", "zinnia"
    ],
    [
      "agapanthus", "alstroemeria", "amaryllis", "ammimajus", "anthurium", "appleblossom", "aster", "bishopsflower", "bluebonnet", "bupleurum",
      "checkeredlily", "chicory", "clematis", "clover", "columbine", "cornflower", "corpseflower", "cosmos", "crownimperial", "desertmarigold",
      "drumstickallium", "edelweiss", "eremurus", "fireweed", "foxtaillily", "freesia", "gentian", "gingerlily", "goldenrod", "guineahenflower",
      "heather", "heliconia", "heliotrope", "hellebore", "honeysuckle", "indianpaintbrush", "irishheath", "irishladystresses", "joshuatreeflower", "kniphofia",
      "koreanazalea", "koreanbellflower", "koreanforsythia", "koreanpasqueflower", "laceflower", "larkspur", "lisianthus", "lotusflower", "mugunghwa", "nasturtium",
      "nightbloomingcereus", "oleander", "ornamentalallium", "passionflower", "plumblossom", "pricklypearflower", "protea", "queenanneslace", "queenofthenight", "rafflesia",
      "ranunculus", "redhotpoker", "rhododendron", "saguaroblossom", "sakura", "stephanotis", "stock", "texasbluebonnet", "thistle", "torchlily",
      "trillium", "trumpetvine", "verbena", "veronica", "wallflower", "wildcarrot", "wildrose", "yarrow"
    ]
  ],
  // Name a mythical creature
  47: [
    [
      "dragon", "fairy", "ghost", "goblin", "gumiho", "pontianak", "tikbalang", "unicorn", "vampire", "werewolf",
      "zombie"
    ],
    [
      "centaur", "cyclops", "griffin", "hydra", "inkanyamba", "mermaid", "minotaur", "phoenix"
    ],
    [
      "abada", "anansi", "asanbosam", "azuredragon", "banshee", "bigfoot", "blacktortoise", "boto", "cerberus", "changeling",
      "chimera", "curupira", "dokkaebi", "dragonking", "dullahan", "dwarf", "elf", "fenghuang", "foodog", "foxspirit",
      "fudog", "fujin", "gargoyle", "genie", "ghoul", "gnome", "golem", "grootslang", "harpy", "hulijing",
      "imp", "inugami", "kirin", "kongamato", "kraken", "kuchisakeonna", "leprechaun", "lich", "mamiwata", "mapinguari",
      "medusa", "monkeyking", "moonrabbit", "mummy", "nekomata", "nian", "ningyo", "nopperabo", "nyaminyami", "nymph",
      "ogre", "pangu", "pegasus", "pixie", "popobawa", "puca", "raijin", "rokurokubi", "ryujin", "satyr",
      "siren", "sphinx", "sunwukong", "taotie", "tokoloshe", "troll", "tsukumogami", "umibozu", "vermilionbird", "whitetiger",
      "wraith", "wyvern", "xiezhi", "yeti", "yokai", "yukionna"
    ],
    [
      "abhartach", "ao", "aoguang", "aossi", "apsara", "aswang", "babayaga", "baekho", "baihu", "bailongma",
      "baisuzhen", "baize", "bakeneko", "baku", "ballybog", "bashe", "basilisk", "behemoth", "bifang", "bixi",
      "biyiniao", "bulgae", "bunyip", "canshen", "chaofeng", "cheongryong", "cheonma", "cheonyeogwisin", "chi", "chilmi",
      "chupacabra", "clurichaun", "cockatrice", "dalgyalgwisin", "denglong", "diting", "djinn", "dobharchu", "domovoi", "dragonturtle",
      "eachuisce", "eoduksini", "feardearg", "feargorta", "feilian", "feilong", "fenrir", "firebird", "fomorian", "fuzhu",
      "gancanagh", "gandharva", "garuda", "gongfu", "gui", "gwishin", "gwisin", "hippogriff", "hou", "hundun",
      "huodou", "hyeonmu", "ifrit", "imugi", "inmyeonjo", "jackalope", "jangsanbeom", "jangseung", "jeoseung", "jiangshi",
      "jiaolong", "jinchan", "jingwei", "jinwu", "jiufeng", "jiuweihu", "jormungandr", "jorogumo", "jueyuan", "jujak",
      "kappa", "karakasa", "kelpie", "kitsune", "kitsunefox", "kodama", "koreandragon", "krampus", "kui", "lamassu",
      "leshy", "leviathan", "linggui", "long", "longma", "longmu", "luan", "luduan", "makara", "manticore",
      "merrow", "mireuk", "mogwai", "mothman", "mulgwisin", "naga", "nagini", "ninesonsofthedragon", "nixie", "nue",
      "ogwi", "oni", "ouroboros", "oxheadandhorseface", "panhu", "panlong", "peng", "pixiu", "pulao", "qianlima",
      "qilin", "qinglong", "qingniao", "qiongqi", "qiulong", "rakshasa", "roc", "ruishi", "samjokgu", "selkie",
      "shen", "shenlong", "shennong", "shuihu", "simurgh", "skinwalker", "skyfox", "sleipnir", "sluagh", "suanni",
      "sylph", "tanuki", "taowu", "tatsu", "teng", "tenghuang", "tengu", "thunderbird", "tsuchinoko", "undine",
      "ushioni", "valkyrie", "vetala", "wangliang", "wendigo", "whitedragonhorse", "xiangliu", "xiao", "xiaotianquan", "xingtian",
      "xuanwu", "yaksha", "yaoguai", "yazi", "yeowu", "yongwang", "yurei", "zhenniao", "zhulong", "zhuque",
      "zouyu"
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
      "bb8", "c3po", "chewbacca", "darthvader", "hansolo", "leia", "lukeskywalker", "obiwankenobi", "poedameron", "r2d2",
      "yoda"
    ],
    [
      "baylanskoll", "bd1", "bobafett", "bodeakuna", "carsonteva", "cerejunda", "darthmaul", "finn", "grandinquisitor", "greezdritus",
      "grogu", "kyloren", "logray", "marrok", "merrin", "morganelsbeth", "ninthsister", "palpatine", "pazvizsla", "pelimotto",
      "rey", "secondsister", "shinhati", "teebo", "thearmorer"
    ],
    [
      "admiralackbar", "admiralozzel", "admiralraddus", "ahsokatano", "antocmerrick", "bazemalbus", "bixcaleen", "bodhirook", "bokatan", "bossk",
      "brasso", "cadbane", "calkestis", "captainphasma", "cassianandor", "chirrutimwe", "chopper", "cintakaz", "cody", "countdooku",
      "dedrameero", "dindjarin", "echo", "ezrabridger", "firmuspiett", "galenerso", "generaldodonna", "generalgrievous", "generalmadine", "generalrieekan",
      "generalveers", "grandmofftarkin", "greedo", "herasyndulla", "hux", "jabba", "jangofett", "jarjarbinks", "jynerso", "k2so",
      "kananjarrus", "karisnemik", "kinoloy", "kleyamarki", "lando", "luthenrael", "lyraerso", "maarvaandor", "macewindu", "mazkanata",
      "nutegunray", "orsonkrennic", "padme", "quigonjinn", "rex", "rosetico", "sabinewren", "snoke", "syrilkarn", "thrawn",
      "velsartha", "watto", "wedgeantilles", "wullfyularen", "zeb"
    ],
    [
      "4lom", "aaylasecura", "asajjventress", "aurrasing", "bailorgana", "banemalar", "bastilashan", "berulars", "captainrex", "carthonasi",
      "cobbvanth", "darthmalak", "darthrevan", "dashrendar", "delmeeko", "dengar", "draphra", "embo", "ewok", "exarkun",
      "fennecshand", "galenmarek", "giladpellaeon", "greefkarga", "hk47", "hondoohnaka", "idenversio", "ig88", "janors", "junoeclipse",
      "kitfisto", "kuiil", "kylekatarn", "lattsrazzi", "luminaraunduli", "marajade", "marisbrood", "maxrebo", "missionvao", "moffgideon",
      "monmothma", "niennunb", "owenlars", "plokoon", "previzsla", "princexizor", "proxy", "qira", "quinlanvos", "rahmkota",
      "salaciouscrumb", "savageopress", "sawgerrera", "seripas", "shaakti", "shmiskywalker", "shrivsuurgav", "starkiller", "sugi", "t3m4",
      "talonkarrde", "wicket", "zaalbar", "zuckuss"
    ]
  ],
  // Name a Lord of the Rings character
  50: [
    [
      "aragorn", "frodo", "gandalf", "gimli", "gollum", "legolas", "merry", "pippin", "samwise", "sauron"
    ],
    [
      "arwen", "bilbo", "boromir", "elrond", "galadriel", "saruman"
    ],
    [
      "balin", "balrog", "bard", "beorn", "bifur", "bofur", "bombur", "celeborn", "denethor", "dori",
      "dwalin", "eomer", "eowyn", "faramir", "fili", "gamling", "gloin", "glorfindel", "goldberry", "gothmog",
      "haldir", "isildur", "kili", "lurtz", "nazgul", "nori", "oin", "ori", "radagast", "shelob",
      "smaug", "tauriel", "theoden", "thorin", "thranduil", "tombombadil", "treebeard", "ugluk", "witchking", "wormtongue"
    ],
    [
      "anarion", "barlimanbutterbur", "beren", "billferny", "billthepony", "celebrimbor", "cirdan", "earendil", "elendil", "erkenbrand",
      "farmermaggot", "feanor", "fingolfin", "finrod", "gilgalad", "gwaihir", "hama", "hurin", "idril", "imrahil",
      "lobelia", "luthien", "maedhros", "melkor", "morgoth", "oldmanwillow", "quickbeam", "rosiecotton", "shadowfax", "thingol",
      "tuor", "turin", "ungoliant"
    ]
  ],
  // Name a Nintendo character
  51: [
    [
      "bowser", "donkeykong", "kirby", "link", "luigi", "mario", "peach", "pikachu", "toad", "wario",
      "yoshi", "zelda"
    ],
    [
      "daisy", "foxmccloud", "ganondorf", "inkling", "lucas", "rosalina", "samus", "waluigi"
    ],
    [
      "birdo", "bobomb", "boo", "bowserjr", "cappy", "captainfalcon", "chainchomp", "diddykong", "falco", "goomba",
      "ike", "isabelle", "kamek", "kingdedede", "koopatroopa", "lakitu", "littlemac", "marth", "metaknight", "ness",
      "palutena", "pikmin", "piranhaplant", "pit", "roy", "shulk", "shyguy", "toadette", "tomnook", "villager"
    ],
    [
      "banjo", "bayonetta", "cloud", "darksamus", "epona", "hero", "iceclimbers", "impa", "incineroar", "joker",
      "kazooie", "ken", "krystal", "midna", "mrgameandwatch", "mythra", "navi", "olimar", "pauline", "peppy",
      "professoregadd", "pyra", "richter", "ridley", "rob", "ryu", "sephiroth", "sheik", "simonbelmont", "slippy",
      "sora", "steve", "terrybogard", "tingle", "waddledee", "wolfodonnell"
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
      "blackjack", "crazyeights", "euchre", "gofish", "hearts", "poker", "solitaire", "spades", "texasholdem", "uno",
      "war"
    ],
    [
      "applestoapples", "arkhamhorrorthecardgame", "bridge", "cardsagainsthumanity", "codenamesduet", "cribbage", "dobble", "explodingkittens", "foxintheforest", "ginrummy",
      "herorealms", "lordoftheringsthecardgame", "magicthegathering", "marvelchampions", "monopolydeal", "oldmaid", "rummy", "saboteur", "spotit", "starrealms",
      "sushigo", "tacocatgoatcheesepizza", "themind", "unstableunicorns"
    ],
    [
      "6nimmt", "ascension", "baccarat", "belote", "bohnanza", "bs", "canasta", "cardfightvanguard", "casino", "coup",
      "crewthequestforplanetnine", "digimoncardgame", "don", "durak", "egyptianratscrew", "fivecarddraw", "fleshandblood", "forsale", "fortyfive", "freecell",
      "gostop", "hanabi", "highsociety", "jaipur", "keyforge", "klondike", "lorcana", "lostcities", "loveletter", "mahjong",
      "minhwatu", "nertz", "netrunner", "nothanks", "ohhell", "omaha", "onepiececardgame", "phase10", "pinochle", "pitch",
      "pointsalad", "pokemoncards", "pounce", "preferans", "president", "pyramid", "red7", "regicide", "schnapsen", "scout",
      "seasaltandpaper", "seotda", "sevencardstud", "shadowverseevolve", "skipbo", "skull", "slapjack", "snap", "speed", "spidersolitaire",
      "spit", "spoons", "tarock", "tarot", "teenpatti", "tressette", "whist", "yugioh"
    ],
    [
      "allfours", "authors", "badugi", "baloot", "barbu", "basra", "blacklady", "blackmaria", "bourre", "briscola",
      "buraco", "burako", "canastasamba", "cassino", "cinch", "cinquillo", "clag", "concentration", "cuarenta", "donkey",
      "fantan", "faro", "germanwhist", "golf", "hanafuda", "handandfoot", "judgment", "kemps", "klaberjass", "knockoutwhist",
      "manille", "memory", "millebornes", "mus", "napoleon", "nominationwhist", "pedro", "pig", "pisti", "pitchandcatch",
      "pyramidpoker", "razz", "rook", "scopa", "sevens", "sheepshead", "smear", "spoilfive", "sueca", "tarneeb",
      "threecardpoker", "tichu", "trix", "truco", "twentyfive", "whot", "wizard"
    ]
  ],
  // Name a type of music
  54: [
    [
      "blues", "classical", "country", "disco", "edm", "folk", "funk", "hiphop", "jazz", "kpop",
      "metal", "pop", "punk", "rap", "rb", "reggae", "rock", "soul"
    ],
    [
      "acousticblues", "alternative", "alternativecountry", "alternativepop", "contemporaryjazz", "countryblues", "countrypop", "countryrock", "dubstep", "electricblues",
      "electronic", "emo", "folkpop", "folkrock", "gospel", "grunge", "house", "indie", "indiedance", "indiefolk",
      "indiepop", "jazzfunk", "jazzfusion", "jpop", "latinjazz", "opera", "poppunk", "poprock", "reggaeton", "smoothjazz",
      "swingjazz", "techno"
    ],
    [
      "afrobeat", "afrobeats", "alternativerock", "americana", "artpop", "bachata", "banda", "baroque", "baroquepop", "bedroompop",
      "blackmetal", "bluegrass", "bolero", "cantopop", "celtic", "celticpunk", "celticrock", "citypop", "corrido", "cumbia",
      "dangdut", "deathmetal", "dreampop", "drumandbass", "flamenco", "ghazal", "grupera", "guajira", "hardcore", "hardrock",
      "heavymetal", "hyperpop", "indierock", "indonesianpop", "irishfolk", "irishtraditionalmusic", "janglepop", "latin", "latinpop", "lofi",
      "mandopop", "merengue", "newwave", "noisepop", "norteno", "polka", "progressiverock", "psychedelicrock", "regionalmexican", "romantic",
      "salsa", "seannossinging", "ska", "soncubano", "swing", "synthpop", "synthwave", "tango", "tejano", "thaipop",
      "thrashmetal", "trance", "trap", "tweepop", "vallenato", "vpop"
    ],
    [
      "amapiano", "ambient", "anarchopunk", "animemusic", "arirang", "ashik", "bhangra", "blackgaze", "bluenote", "bollywood",
      "bossanova", "breakcore", "britpop", "cailuong", "cajun", "campursari", "carnatic", "changgeuk", "cityfolk", "cpop",
      "crustpunk", "darkwave", "dbeat", "deathcore", "djent", "doommetal", "doowop", "drill", "enka", "fado",
      "filmi", "folkmetal", "funeraldoom", "gagok", "gamelan", "grime", "grindcore", "gugak", "guzhengmusic", "haehae",
      "hardcorepunk", "highlife", "hindustaniclassical", "honkytonk", "idm", "industrial", "irishdancemusic", "irishrebelmusic", "irishshowbandmusic", "jeongak",
      "jongmyojeryeak", "juju", "jungle", "kdramaost", "keroncong", "khoomei", "kindie", "klezmer", "koreanballad", "koreanhiphop",
      "krautrock", "krb", "krock", "kroncong", "kunqu", "lukthung", "madchester", "mariachi", "mathrock", "melodicdeathmetal",
      "metalcore", "minimalism", "minyo", "morinkhuurmusic", "motown", "mugham", "musiqueconcrete", "nhacvang", "nongak", "opm",
      "outlawcountry", "pansori", "pekingopera", "phonk", "pinoyrock", "posthardcore", "postrock", "powermetal", "powerviolence", "ppop",
      "progressivemetal", "qawwali", "raga", "rai", "riotgrrrl", "rockabilly", "samulnori", "sanjo", "shibuyakei", "shoegaze",
      "sijosinging", "skatepunk", "skiffle", "sludgemetal", "stonermetal", "symphonicmetal", "technicaldeathmetal", "tpop", "triphop", "trot",
      "twostep", "ukgarage", "vaporwave", "visualkei", "vocaloid", "witchhouse", "zydeco"
    ]
  ],
  // Name a type of soup
  55: [
    [
      "broccolicheddar", "chickennoodle", "chili", "clamchowder", "creamofmushroom", "frenchonion", "lentil", "minestrone", "miso", "potato",
      "splitpea", "tomato", "vegetable", "wonton"
    ],
    [
      "beefbarleysoup", "blackbeansoup", "borscht", "chickenanddumplingsoup", "chickenandricesoup", "creamofasparagussoup", "creamofbroccolisoup", "creamofcauliflowersoup", "creamofcelerysoup", "gazpacho",
      "greenlentilsoup", "hamandbeansoup", "misosoup", "pho", "ramen", "redlentilsoup", "turkeynoodlesoup", "whitebeansoup"
    ],
    [
      "acquacotta", "aguaditodepollo", "ajiacosantafereno", "alphabetsoup", "arrozcaldo", "avgolemono", "beefbarley", "beefstew", "birriabroth", "bisque",
      "bouillabaisse", "bugeoguk", "butternutsquash", "butternutsquashsoup", "cabbage", "caldodecamaron", "caldodepescado", "caldodepollo", "caldoderes", "callaloo",
      "carrotginger", "carrotsoup", "chickenandrice", "chickendumpling", "chickennoodlesoup", "chickensoup", "chickentortilla", "chickenwildrice", "chorba", "chowder",
      "chupe", "chupedecamarones", "cioppino", "consomme", "cornchowder", "creamofchicken", "dakgaejang", "dwaejigukbap", "eforiro", "eggdrop",
      "eggdropsoup", "eomukguk", "farinatasoup", "farrosoup", "frenchonionsoup", "fufusoup", "gomtang", "goulash", "goulashsoup", "gumbo",
      "halaszle", "harira", "hotandsour", "hotandsoursoup", "irishbaconandcabbagesoup", "irishleekandpotatosoup", "irishnettlesoup", "irishpotatosoup", "irishseafoodchowder", "irishvegetablesoup",
      "italianweddingsoup", "jjamppong", "kkorigomtang", "laksa", "leekandpotato", "lentilsoup", "lobsterbisque", "locrodepapa", "maafe", "maeuntang",
      "manduguk", "matzoball", "matzoballsoup", "menudo", "moqueca", "mulligatawny", "nkatenkwan", "okrasoup", "oxtail", "pastaececi",
      "pastaefagioli", "peaandham", "pepperpot", "potatoleek", "potatosoup", "pozole", "pozolerojo", "pozoleverde", "pumpkin", "pumpkinsoup",
      "ribollita", "sancocho", "sancochodegallina", "shorba", "shorbatadas", "sogogimuguk", "sopadealbondigas", "sopadefideo", "sopadetortilla", "splitpeasoup",
      "stew", "stracciatellasoup", "sundaeguk", "sundubu", "tomatobasil", "tomatosoup", "tomkha", "tomyum", "tortilla", "tortillasoup",
      "udonsoup", "vegetablesoup", "vichyssoise", "weddingsoup", "wontonsoup", "zoni", "zuppatoscana"
    ],
    [
      "ajiaco", "altang", "ashreshteh", "baechudoenjangguk", "bakkuttehsoup", "bakso", "banhcanh", "birdsnestsoup", "blackchickensoup", "boshintang",
      "brownwindsor", "budaejjigae", "bulalo", "bulalosoup", "bunmam", "bunrieu", "caldoverde", "canhbun", "canhchua", "caolausoup",
      "cawl", "cazuela", "cheonggukjangjjigae", "chueotang", "cockaleekie", "creamofcelery", "cullenskink", "dakgomtang", "doenjangjjigae", "dotorimukguk",
      "doubleboiledsoup", "egusi", "ezogelin", "fasolada", "feijoada", "fishheadsoup", "fishmawsoup", "gaengjued", "gaengsom", "galbitang",
      "gamjatang", "haejangguk", "herbalchickensoup", "hutieu", "jaecheopguk", "jidantong", "kadyosbaboylangka", "kaengliang", "kenchinjiru", "khaosoi",
      "kimchijjigae", "kongnamulguk", "lapazbatchoy", "locro", "lotusrootsoup", "menestra", "mercimek", "mieayam", "miquangsoup", "misoramen",
      "miyeokguk", "mockturtle", "mohinga", "molosoup", "mulhoe", "nilagangbaka", "oinaengguk", "okroshka", "oldfiresoup", "olgaengiguk",
      "ozoni", "pancitmolo", "papayasoup", "pappaalpomodoro", "partanbree", "peppersoup", "porkribsoup", "pottage", "rassolnik", "rawon",
      "samgyetang", "sanlatang", "sayurasem", "sayurlodeh", "scotchbroth", "scouse", "seolleongtang", "sharkfinsoup", "shchi", "shioramen",
      "shirowat", "shoyuramen", "sinigang", "siraegiguk", "solyanka", "sopaazteca", "sopadelima", "sopbuntut", "sopiga", "sotobetawi",
      "sotolamongan", "sourfishsoup", "suanlatang", "sujebi", "sundubujjigae", "sweetcornsoup", "tantanmen", "tarator", "tarhana", "tinola",
      "tinolangmanok", "tomkhagai", "tomsaap", "tomyumgoong", "tongsui", "tonjiru", "tonkotsuramen", "toranguk", "trahana", "tteokguk",
      "ukha", "waterzooi", "wintermelonsoup", "yayla", "yaylacorbas", "yukgaejang"
    ]
  ],
  // Name a type of cookie
  56: [
    [
      "chocchipcookie", "chocolatechip", "gingerbread", "macaron", "oatmealraisin", "peanutbutter", "shortbread", "snickerdoodle", "sugar"
    ],
    [
      "biscotti", "chocolatecrinklecookie", "doublechocolatecookie", "fortunecookie", "lemonshortbread", "lemonsugarcookie", "macaroon", "monstercookie", "oatmealchocolatechip", "oatmealcoconutcookie",
      "oatmealcranberrycookie", "oreo", "peanutbutterblossom", "pumpkinchocolatechipcookie", "pumpkinspicecookie", "whitechocolatemacadamiacookie"
    ],
    [
      "alfajor", "alfajores", "almondcookie", "amaretti", "anzac", "bacididama", "biscoff", "blackandwhite", "blackandwhitecookie", "blacksesamecookie",
      "brookie", "bruttimabuoni", "buttercookie", "canestrelli", "chinesealmondcookie", "chipsahoy", "coconutcreambiscuit", "dasik", "dosidos", "doublechocolate",
      "famousamos", "florentine", "gingersnap", "hamantaschen", "hermit", "hojichacookie", "irishshortbread", "italianrainbowcookie", "italianweddingcookie", "keebler",
      "kimberleybiscuit", "kipferl", "krumkake", "lemon", "lemoncrinkle", "linzer", "linzercookie", "macadamia", "madeleine", "maejakgwa",
      "mandelbrot", "matchacookie", "mexicanwedding", "mexicanweddingcookie", "mikadobiscuit", "molasses", "molassescookie", "nutterbutter", "oatmeal", "peanutbuttercookie",
      "pecansandies", "pizzelle", "polvoron", "redbeancookie", "ricciarelli", "rosettecookie", "rugelach", "russianteacake", "samoas", "speculaas",
      "speculoos", "spritzcookie", "stroopwafel", "sugarcookie", "tagalongs", "thinmints", "thumbprint", "thumbprintcookie", "timtam", "trefoils",
      "walnutcookie", "whitechocolatemacadamia", "whoopiepie", "yakgwa"
    ],
    [
      "aniseedwafer", "aniseplatzchen", "baslerbrunsli", "bennewafers", "bourbonbiscuit", "bredele", "buttercookies", "cantucci", "croquants", "custardcream",
      "digestive", "ensaymada", "fignewton", "financier", "galletasdenata", "garibaldi", "hobnob", "jammiedodger", "joefroggers", "kolaczki",
      "kuesemprit", "ladyfinger", "languedechat", "languesdechat", "lebkuchen", "linzeraugen", "lornadoone", "mailanderli", "mintmilano", "mooncake",
      "nastar", "navettes", "nevaditos", "nicebiscuit", "nillawafer", "oreothins", "paletsbretons", "palmier", "palmiers", "pepperidgefarmmilano",
      "petitbeurre", "pfeffernusse", "pineappletart", "putoseco", "reginelle", "rosettes", "rosquillas", "sable", "sablebreton", "sandbakkels",
      "savoiardi", "sesamesnaps", "snickerdoodles", "spitzbuben", "springerle", "spritz", "tuile", "vanillekipferl", "viennafinger", "zimtsterne"
    ]
  ],
  // Name a type of dance
  57: [
    [
      "ballet", "hiphop", "jazz", "linedancing", "macarena", "salsa", "squaredance", "swing", "tango", "tap",
      "waltz"
    ],
    [
      "breakdance", "breakdancing", "chacha", "chairdance", "commercialdance", "flamenco", "foxtrot", "heelsdance", "hiphopfreestyle", "housedance",
      "krumping", "locking", "lyricaljazz", "moonwalk", "popping", "robotdance", "rumba", "samba", "shuffledance", "streetjazz",
      "voguing", "waacking"
    ],
    [
      "afrodance", "ardah", "azonto", "bachata", "ballroom", "bellydance", "bhangra", "bollywood", "cancan", "capoeira",
      "ceilidance", "chachaslide", "charleston", "conga", "contemporary", "contradance", "coupedecale", "dab", "dancehall", "dervishdance",
      "disco", "electricslide", "floss", "gangnamstyle", "gwaragwara", "hula", "irishhornpipe", "irishjig", "irishreel", "irishsetdance",
      "irishslipjig", "irishstep", "irishstepdance", "jazzfunk", "jitterbug", "jive", "khaleeji", "kompa", "kudurodance", "limbo",
      "lindyhop", "linedance", "lyrical", "makossadance", "mapouka", "merengue", "modern", "moderndance", "ndombolo", "pasodoble",
      "poledancing", "polka", "quickstep", "raqsbaladi", "riverdance", "seannosdance", "semba", "socadance", "soukousdance", "tarraxinha",
      "therobot", "theworm", "twerk", "twist", "urbankiz", "vogue", "whirlingdervish", "zouklove", "zumba"
    ],
    [
      "apsaradance", "baiao", "bailecito", "balboa", "bambuco", "bharatanatyam", "bihu", "bonodori", "brushdance", "buchaechum",
      "buchaedance", "buckdancing", "bump", "bunnyhop", "butoh", "buyo", "cabbagepatch", "carimbo", "carlton", "catira",
      "chacarera", "cheoyongmu", "chhau", "chunaengjeon", "chunaengmu", "clogging", "collegiateshag", "cossack", "cossackdance", "coverdance",
      "cueca", "cupidshuffle", "dandiya", "dougie", "dragondance", "eastcoastswing", "fandance", "fandancing", "flatfooting", "forrouniversitario",
      "frevo", "frug", "ganggangsullae", "garba", "ghoomar", "giddha", "gumboot", "gumbootdance", "haka", "handjive",
      "hanryangmu", "harlemshake", "hitchhiker", "hopak", "hora", "huaynodance", "hustle", "jangguchum", "jerk", "jinjugeommu",
      "joropo", "kabuki", "kagura", "kalbelia", "kathak", "kathakali", "kpopdance", "kuchipudi", "lavani", "lawnmower",
      "likay", "liondance", "locomotion", "madison", "malambo", "manipuri", "maracatu", "marinera", "mashedpotato", "maskdance",
      "maypole", "mohiniyattam", "monkey", "morrisdance", "naenae", "noh", "nongakdance", "odissi", "pantsula", "pasillo",
      "peacockdance", "pericon", "pisadinha", "pointchoreography", "pony", "ramwong", "ribbondance", "robam", "rouf", "runningman",
      "salpuri", "sambadegafieira", "sambaderoda", "samulnoridance", "sattriya", "seungmu", "shag", "sirtaki", "souljaboy", "sprinkler",
      "stankyleg", "stroll", "swim", "taepyeongmu", "talchum", "tinikling", "umteyo", "watusi", "westcoastswing", "whip",
      "wobble", "xote", "yakshagana", "yangko", "zamba"
    ]
  ],
  // Name a school subject
  58: [
    [
      "art", "calculus", "english", "french", "geography", "gym", "history", "math", "music", "pe",
      "science", "spanish"
    ],
    [
      "algebra", "biology", "chemistry", "computerscience", "economics", "geometry", "physics"
    ],
    [
      "anatomy", "astronomy", "band", "choir", "civics", "coding", "drama", "earthscience", "ethics", "german",
      "government", "health", "homeeconomics", "journalism", "latin", "literature", "mediastudies", "orchestra", "philosophy", "photography",
      "psychology", "reading", "religion", "religiousstudies", "robotics", "shop", "socialstudies", "sociology", "spelling", "statistics",
      "theater", "trigonometry", "ushistory", "woodshop", "worldhistory", "writing"
    ],
    [
      "accounting", "ag", "agriculture", "anthropology", "apbiology", "apcalculus", "apchemistry", "aphistory", "aplang", "aplit",
      "apphysics", "arabic", "archaeology", "asl", "autoshop", "botany", "business", "ceramics", "childdevelopment", "classics",
      "constitutionallaw", "culinaryarts", "debate", "differentialequations", "drawing", "driversed", "ecology", "entrepreneurship", "environmentalscience", "forensics",
      "genetics", "geology", "graphicdesign", "homeroom", "horticulture", "italian", "japanese", "korean", "linearalgebra", "linguistics",
      "macroeconomics", "mandarin", "marketing", "metalshop", "meteorology", "microbiology", "microeconomics", "mythology", "nutrition", "oceanography",
      "organicchemistry", "painting", "pharmacology", "politicalscience", "pottery", "precalc", "precalculus", "publichealth", "recess", "russian",
      "sculpture", "signlanguage", "studyhall", "webdesign", "welding", "yearbook", "zoology"
    ]
  ],
  // Name a bone in the human body
  59: [
    [
      "coccyx", "femur", "fibula", "humerus", "jaw", "jawbone", "radius", "rib", "ribs", "skull",
      "spine", "tibia", "ulna", "vertebra"
    ],
    [
      "clavicle", "mandible", "patella", "pelvis", "scapula", "sternum"
    ],
    [
      "atlas", "axis", "calcaneus", "carpals", "cervical", "cranium", "frontal", "hipbone", "ilium", "ischium",
      "lumbar", "maxilla", "metacarpals", "metatarsals", "occipital", "parietal", "phalanges", "pubis", "sacrum", "talus",
      "tarsals", "temporal", "thoracic", "zygomatic"
    ],
    [
      "acromion", "coracoid", "cuneiform", "ethmoid", "falserib", "floatingrib", "foramenmagnum", "glenoid", "greatertrochanter", "hyoid",
      "incus", "inferiornasalconcha", "lacrimal", "malleus", "manubrium", "mastoid", "metacarpal", "metatarsal", "nasalbone", "occipitalbone",
      "olecranon", "palatine", "parietalbone", "phalanx", "pterygoid", "scaphoid", "sellaturcica", "sesamoid", "sphenoid", "stapes",
      "styloid", "temporalbone", "trapezium", "trapezoid", "truerib", "vomer", "xiphoidprocess", "zygomaticarch"
    ]
  ],
  // Name a European country
  60: [
    [
      "france", "germany", "italy", "russia", "spain", "unitedkingdom"
    ],
    [
      "austria", "belgium", "denmark", "finland", "greece", "ireland", "netherlands", "norway", "poland", "portugal",
      "sweden", "switzerland", "turkey", "ukraine"
    ],
    [
      "belarus", "bulgaria", "croatia", "czechia", "hungary", "iceland", "kazakhstan", "romania", "serbia"
    ],
    [
      "albania", "armenia", "azerbaijan", "bosniaandherzegovina", "cyprus", "estonia", "georgia", "kosovo", "latvia", "lithuania",
      "luxembourg", "malta", "moldova", "monaco", "montenegro", "northmacedonia", "slovakia", "slovenia", "vaticancity"
    ]
  ],
  // Name an Asian country
  61: [
    [
      "china", "india", "japan", "russia", "southkorea"
    ],
    [
      "indonesia", "israel", "northkorea", "pakistan", "philippines", "saudiarabia", "thailand", "turkey", "vietnam"
    ],
    [
      "afghanistan", "bangladesh", "cambodia", "iran", "iraq", "kazakhstan", "malaysia", "mongolia", "nepal", "palestine",
      "qatar", "singapore", "srilanka", "syria", "taiwan", "unitedarabemirates"
    ],
    [
      "armenia", "azerbaijan", "bahrain", "bhutan", "cyprus", "georgia", "jordan", "kuwait", "kyrgyzstan", "laos",
      "lebanon", "maldives", "myanmar", "oman", "tajikistan", "turkmenistan", "uzbekistan", "yemen"
    ]
  ],
  // Name an African country
  62: [
    [
    ],
    [
      "egypt", "southafrica"
    ],
    [
      "algeria", "ethiopia", "ghana", "kenya", "madagascar", "morocco", "nigeria", "tanzania", "tunisia", "zimbabwe"
    ],
    [
      "angola", "botswana", "burundi", "cameroon", "chad", "cotedivoire", "democraticrepublicofthecongo", "guinea", "liberia", "libya",
      "malawi", "mali", "mozambique", "namibia", "niger", "republicofthecongo", "rwanda", "senegal", "somalia", "southsudan",
      "sudan", "togo", "uganda", "zambia"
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
      "freya", "jormungandr", "loki", "odin", "sif", "sleipnir", "thor"
    ],
    [
      "baldur", "fenrir", "freyr", "frigg", "heimdall", "tyr"
    ],
    [
      "aegir", "audhumla", "bestla", "bor", "bragi", "buri", "forseti", "gerd", "gullveig", "hermod",
      "huginn", "idun", "magni", "mimir", "modi", "muninn", "nanna", "norns", "ran", "sigyn",
      "surtr", "ullr", "valkyrie", "yggdrasil", "ymir"
    ],
    [
      "angrboda", "dagr", "eir", "fulla", "geirrod", "gleipnir", "gna", "gullinbursti", "hel", "hildisvini",
      "hlin", "hodr", "hrungnir", "jarnsaxa", "jord", "lofn", "mani", "njord", "nott", "rind",
      "saga", "sjofn", "skadi", "skrymir", "snotra", "sol", "svadilfari", "syn", "thrud", "thrym",
      "utgardloki", "vali", "valkyries", "var", "vidar", "vor"
    ]
  ],
  // Name a band or music group
  65: [
    [
      "acdc", "aerosmith", "blackpink", "bts", "coldplay", "eagles", "fleetwoodmac", "imaginedragons", "journey", "kiss",
      "ledzeppelin", "metallica", "nirvana", "pinkfloyd", "queen", "rollingstones", "thebeatles", "thewho", "u2"
    ],
    [
      "arcticmonkeys", "bonjovi", "boyzone", "foofighters", "greenday", "gunsnroses", "linkinpark", "maroon5", "mychemicalromance", "oasis",
      "radiohead", "redhotchilipeppers", "thechieftains", "thecorrs", "thecranberries", "thedubliners", "thescript", "thinlizzy", "twice", "westlife"
    ],
    [
      "3doorsdown", "4minute", "abba", "aha", "aliceinchains", "altan", "anthrax", "ash", "aslan", "babymonster",
      "backstreetboys", "bap", "beegees", "bellx1", "bigbang", "billlie", "blacksabbath", "blink182", "blockb", "blondie",
      "blur", "boston", "btob", "celticthunder", "celticwoman", "cheaptrick", "chicago", "cix", "clannad", "countingcrows",
      "creed", "creedenceclearwaterrevival", "daftpunk", "danu", "deeppurple", "defleppard", "delorentos", "depechemode", "dervish", "destinyschild",
      "dreamtheater", "duranduran", "earthwindandfire", "everglow", "exo", "falloutboy", "fiftyfifty", "fontainesdc", "foreigner", "fun",
      "genesis", "gillaband", "girlsgeneration", "gojira", "googoodolls", "gorillaz", "h1key", "hamsandwich", "heart", "hootieandtheblowfish",
      "hothouseflowers", "incubus", "inhaler", "ioi", "ironmaiden", "izone", "jethrotull", "joydivision", "judaspriest", "justmustard",
      "kansas", "kard", "keane", "kingsofleon", "kissoflife", "kneecap", "kodaline", "koolandthegang", "korn", "lankum",
      "lifehouse", "lunasa", "lynyrdskynyrd", "marillion", "matchboxtwenty", "megadeth", "motleycrue", "motorhead", "mumfordandsons", "muse",
      "newjeans", "neworder", "nickelback", "nodoubt", "nsync", "onedirection", "onewe", "opeth", "panicatthedisco", "pantera",
      "paramore", "passenger", "pearljam", "picturethis", "pillowqueens", "pixies", "planxty", "poison", "pulp", "purplekiss",
      "quietriot", "qwer", "rageagainstthemachine", "ramones", "redvelvet", "rem", "reospeedwagon", "rush", "scorpions", "seventeen",
      "sexpistols", "shinee", "slayer", "slipknot", "snowpatrol", "somethinghappens", "soundgarden", "spicegirls", "sprints", "staind",
      "stifflittlefingers", "straykids", "styx", "sublime", "suede", "systemofadown", "tameimpala", "tara", "tearsforfears", "the1975",
      "theacademic", "thebangles", "thebeachboys", "theblackkeys", "theblizzards", "theboomtownrats", "thebothyband", "thechainsmokers", "theclancybrothers", "theclash",
      "thecoronas", "thecure", "thedivinecomedy", "thedoors", "theframes", "thefray", "thefureys", "thegloaming", "thegogos", "thehighkings",
      "theirishtenors", "thejackson5", "thejonasbrothers", "thekillers", "thelumineers", "themarywallopers", "themonkees", "themurdercapital", "theoffspring", "thepolice",
      "thepretenders", "theriptidemovement", "therubberbandits", "thesawdoctors", "thescratch", "thesmiths", "thestoneroses", "thestrokes", "thestrypes", "thestunning",
      "thesupremes", "thetemptations", "thethrills", "theundertones", "theverve", "thewhitestripes", "thewolfetones", "thirdeyeblind", "tlc", "tool",
      "toto", "train", "travis", "triples", "tvxq", "twentyonepilots", "twistedsister", "vampireweekend", "vanhalen", "walkingoncars",
      "walkthemoon", "wannaone", "weezer", "wham", "whitesnake", "wondergirls", "x1", "yes", "yevagabonds", "youngposse",
      "zztop"
    ],
    [
      "100", "10cm", "24k", "2am", "2ne1", "2pm", "adebisishank", "aespa", "afterschool", "ahouse",
      "air", "akmu", "alltvvins", "andsoiwatchyoufromafar", "aoa", "apink", "april", "arashi", "ateez", "b1a4",
      "babymetal", "babyvox", "badbrains", "badreligion", "badvillain", "basementjaxx", "beast", "belleandsebastian", "beoga", "bestie",
      "bhangraboys", "bicurious", "big", "bitchfalcon", "blackflag", "boardsofcanada", "bolbbalgan4", "boynextdoor", "boysrepublic", "browneyedgirls",
      "builttospill", "bwitched", "can", "cherishtheladies", "cherrybullet", "classy", "clc", "clon", "cnblue", "cocteautwins",
      "cool", "cravity", "crayonpop", "crossgene", "cryingnut", "csr", "dalshabet", "davichi", "day6", "deadkennedys",
      "dedannan", "descendents", "deulgukhwa", "devo", "dia", "dinosaurjr", "djdoc", "dkb", "dream", "dreamcatcher",
      "drunkentiger", "dynamicduo", "emersonlakeandpalmer", "empireofthesun", "enhypen", "epex", "epikhigh", "exid", "explosionsinthesky", "faithless",
      "felakutiandafrica70", "fightlikeapes", "finkl", "flook", "forestella", "fourmenandadog", "fromis9", "ftisland", "futurekingsofspain", "fx",
      "gentlegiant", "gfriend", "gidle", "girlsday", "god", "godspeedyoublackemperor", "goitse", "got7", "grada", "groovearmada",
      "gugudan", "gurriers", "gwsn", "hearts2hearts", "hellovenus", "history", "hot", "huskerdu", "hyukoh", "ikon",
      "illit", "imfact", "infinite", "itzy", "ive", "jambinai", "jannabi", "jaurim", "jedward", "jewelry",
      "jj72", "justice", "kara", "kep1er", "kerbdog", "kiiikiii", "kila", "kimkwangseok", "kingcrimson", "knk",
      "koyote", "kraftwerk", "laboum", "leenalchi", "leessang", "leftfield", "legalaxie", "lesserafim", "liadan", "lightsum",
      "loona", "lovelyz", "lucy", "malimusic", "mamamoo", "massiveattack", "mblaq", "meovv", "mgmt", "mhaol",
      "minorthreat", "misfits", "missa", "mogwai", "monstax", "movinghearts", "mybloodyvalentine", "myname", "nacasaidigh", "nature",
      "nct", "nell", "neu", "neutralmilkhotel", "newdad", "nflying", "ninemuses", "nmixx", "nobrain", "nofx",
      "nuest", "ofmonstersandmen", "ohmygirl", "onlyoneof", "orangecaramel", "orbital", "p1harmony", "pavement", "phoenix", "portishead",
      "pristin", "rainbow", "rancid", "republicofloose", "rescene", "riize", "rocketpunch", "rollerskateskinny", "rollingquartz", "royksopp",
      "sanulrim", "saymyname", "sechskies", "secret", "seeya", "seotaijiandboys", "ses", "shinhwa", "sigurros", "silverbacks",
      "sistar", "six", "slowdive", "socialdistortion", "socksinthefryingpan", "solas", "sonamoo", "sonicyouth", "soran", "souadmassi",
      "spica", "standingegg", "stayc", "stocktonswing", "superjunior", "talkingheads", "tangerinedream", "television", "tempest", "the4ofus",
      "thealteredhours", "theanswer", "theb52s", "thebonnymen", "theboyz", "thebreeders", "thechemicalbrothers", "theclockworks", "thedublincityramblers", "thedublinlegends",
      "thefatladysings", "thefrankandwalters", "thehenrygirls", "thehu", "thekilfenoraceiliband", "theknife", "theolllam", "theprodigy", "theraines", "therapy",
      "therattlingkind", "thereplacements", "thesultansofpingfc", "thetullaceiliband", "thevelvetunderground", "thumper", "treasure", "tribe", "turbo", "turn",
      "tws", "txt", "underworld", "unis", "up10tion", "urbanzakapa", "vav", "victon", "villagers", "vixx",
      "webanjo3", "wecutcorners", "weeekly", "wekimeki", "whippingboy", "winner", "wjsn", "wooah", "x", "xdinaryheroes",
      "xikers", "yoasobi", "zerobaseone"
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
      "anna", "aurora", "buzzlightyear", "cinderella", "donaldduck", "elsa", "genie", "goofy", "mickeymouse", "minniemouse",
      "mufasa", "nala", "olaf", "ping", "pluto", "po", "pocahontas", "scar", "simba", "snowwhite",
      "stitch", "tiana", "woody"
    ],
    [
      "aladdin", "ariel", "belle", "jasmine", "moana", "mulan", "pumbaa", "rapunzel", "timon"
    ],
    [
      "abu", "alice", "am", "anastasia", "anger", "anita", "antonio", "atta", "bagheera", "baloo",
      "bambi", "bashful", "basil", "baymax", "bernard", "bianca", "bingbong", "boo", "bopeep", "briarrose",
      "bruce", "bruno", "bullseye", "calhoun", "camilo", "captainhook", "carlfredricksen", "cheshirecat", "chiefbogo", "chienpo",
      "chip", "coco", "cody", "cogsworth", "copper", "crikee", "cruelladevil", "crush", "dante", "dash",
      "diablo", "disgust", "doc", "dochudson", "dolores", "dopey", "dory", "drizella", "dug", "dumbo",
      "ednamode", "elastigirl", "eric", "esmeralda", "eve", "evilqueen", "fairygodmother", "fauna", "fear", "fixitfelix",
      "flash", "flik", "flora", "flounder", "flower", "flynnrider", "forky", "fred", "frollo", "frozone",
      "gaston", "geppetto", "gill", "gogo", "grumpy", "gus", "hades", "hamm", "hans", "happy",
      "hector", "heihei", "hercules", "hiro", "honeylemon", "hopper", "horace", "iago", "isabela", "jackjack",
      "jafar", "jane", "jaq", "jasper", "jessie", "jiminycricket", "jock", "joy", "judyhopps", "kaa",
      "kevin", "khan", "kida", "kinglouie", "kristoff", "kronk", "kuzco", "lady", "ladytremaine", "lightningmcqueen",
      "lilo", "ling", "linguini", "lishang", "lotso", "lucifer", "lucky", "luisa", "lumiere", "madhatter",
      "maleficent", "marahute", "marlin", "marshmallow", "mater", "maui", "maximus", "megara", "meilee", "merida",
      "merryweather", "miguel", "mikewazowski", "milo", "minglee", "mirabel", "mothergothel", "mowgli", "mrincredible", "mrpotatohead",
      "mrspotatohead", "mrspotts", "mushu", "nemo", "nickwilde", "orville", "pacha", "pascal", "patch", "peg",
      "penny", "perdita", "peterpan", "pinocchio", "pongo", "princecharming", "princeflorian", "princephillip", "pua", "quasimodo",
      "queenofhearts", "rafiki", "rajah", "ralph", "randall", "ratigan", "remy", "rex", "riley", "roger",
      "russell", "sadness", "sally", "sebastian", "shang", "sherekhan", "si", "sleepy", "slinky", "sneezy",
      "stefan", "sully", "sultan", "sven", "syndrome", "tamatoa", "tarzan", "thebeast", "thehuntsman", "thumper",
      "tinkerbell", "tod", "tramp", "trusty", "ursula", "vanellope", "violet", "walle", "wasabi", "wendy",
      "whiterabbit", "yao", "yzma", "zazu"
    ],
    [
      "archdeacon", "athena", "baloobear", "beagleboys", "bloat", "bonkers", "broadway", "bronx", "brooklyn", "bubbles",
      "calliope", "cerberus", "chipanddale", "chipndalerescuerangers", "clio", "clopin", "coral", "daisyduck", "darkwingduck", "deb",
      "demona", "dewey", "djali", "donkarnage", "drfacilier", "elisamaza", "erato", "euterpe", "famulan", "fatcat",
      "felix", "flintheartglomgold", "gadgethackwrench", "gargoyles", "goliath", "gooftroop", "gosalyn", "gummibears", "gurgle", "gusgus",
      "gyrogearloose", "hakon", "hera", "hudson", "huey", "hugo", "hydra", "jaqandgus", "kiara", "kion",
      "kitcloudkicker", "kovu", "launchpadmcquack", "laverne", "lexington", "louie", "magicadespell", "mamacoco", "maxgoof", "meg",
      "megavolt", "mei", "melpomene", "molly", "montereyjack", "negaduck", "nessus", "painandpanic", "peach", "pegasus",
      "peglegpete", "pepita", "persephone", "phil", "philoctetes", "phoebe", "pj", "polyhymnia", "princenaveen", "quackerjack",
      "raja", "rebeccacunningham", "scroogemcduck", "talespin", "tefiti", "teka", "terpsichore", "thalia", "urania", "victor",
      "vitani", "webby", "wildcat", "xanatos", "zeus", "zipper", "zuri"
    ]
  ],
  // Name a video game character
  72: [
    [
      "bowser", "creeper", "donkeykong", "ganondorf", "goromajima", "kirby", "laracroft", "link", "luigi", "makotonijima",
      "mario", "masterchief", "pacman", "pikachu", "princesspeach", "samus", "sonic", "sora", "steve", "zelda"
    ],
    [
      "birdo", "blastoise", "boo", "cloudstrife", "crashbandicoot", "ditto", "dragonite", "drybones", "eevee", "epona",
      "gengar", "geralt", "gyarados", "kamek", "kingdedede", "knuckles", "kratos", "magikarp", "megaman", "meowth",
      "metaknight", "mew", "navi", "onix", "pauline", "psyduck", "sans", "snorlax", "solidsnake", "tails",
      "toad", "toadette", "venusaur", "yoshi"
    ],
    [
      "2b", "abigail", "adewale", "aerith", "agent3", "agent47", "ahri", "alakazam", "alear", "alexios",
      "aloy", "alphys", "altair", "alyxvance", "amyrose", "anderson", "andrewryan", "ankha", "anpanman", "aran",
      "arcanine", "arceus", "arno", "arthurmorgan", "asgore", "ash", "ashley", "atlas", "aveline", "badeline",
      "bandagegirl", "bandanawaddledee", "banjo", "basim", "bayek", "bayonetta", "beedle", "ben", "bentley", "bigdaddy",
      "bigman", "bigsmoke", "bigthecat", "billwilliamson", "blackmage", "blackpearlcookie", "blathers", "blue", "bobomb", "bookerdewitt",
      "bowserjr", "brewster", "brick", "brock", "bulbasaur", "bulletbill", "byleth", "callie", "cappy", "captainfalcon",
      "carljohnson", "carmelita", "cavejohnson", "celeste", "cesar", "chainchomp", "chara", "charginchuck", "charizard", "charlessmith",
      "charmander", "chell", "chilipeppercookie", "chloefrazer", "chrom", "ciri", "cj", "clank", "claptrap", "claude",
      "commandershepard", "connor", "corrin", "crankykong", "cream", "creampuffcookie", "cuphead", "custardcookieiii", "cynthia", "daisy",
      "dandelion", "darkcacaocookie", "darkpit", "darkrai", "darksamus", "daroach", "daruk", "daxter", "decidueye", "demise",
      "desmond", "dialga", "diddykong", "dimitri", "dixiekong", "djoctavio", "doomguy", "doomslayer", "doraemon", "dragonquesthero",
      "dreggman", "duckhuntdog", "dukenukem", "dutchvanderlinde", "dva", "edelgard", "edi", "edwardkenway", "eivor", "elenafisher",
      "elfilin", "eliwood", "elizabeth", "ellie", "espeon", "espressocookie", "evan", "eviefrye", "ezio", "falco",
      "fi", "flareon", "flowey", "foxmccloud", "franklinclinton", "frisk", "frostqueencookie", "frye", "fuecoco", "funkykong",
      "garchomp", "gardevoir", "garrus", "ghirahim", "gingerbrave", "giovanni", "giratina", "glados", "globox", "goldencheesecookie",
      "gooey", "goomba", "gordonfreeman", "greninja", "grunt", "guybrushthreepwood", "hammerbro", "handsomejack", "harbinger", "hector",
      "herbcookie", "hestu", "hollowknight", "hollyberrycookie", "honglu", "hooh", "hornet", "hoseamatthews", "iceclimbers", "ike",
      "impa", "incineroar", "inkling", "isaac", "isabelle", "ivysaur", "jack", "jackmarston", "jacob", "jacobfrye",
      "jak", "javierescuella", "jett", "jigglypuff", "jinsakai", "joel", "johnmarston", "joker", "jolteon", "kaidan",
      "kappn", "karen", "kassandra", "kasumi", "kazooie", "kendl", "kenrosenberg", "kicks", "kingbobomb", "kingboo",
      "kingkrool", "kingrauru", "kkslider", "knightcookie", "koopaparatroopa", "koopatroopa", "korok", "kraid", "label", "lakitu",
      "lancevance", "lapras", "larrylaffer", "lattecookie", "legion", "lenny", "leonardodavinci", "liara", "licoricecookie", "lilith",
      "littlemac", "littlesister", "louie", "lucario", "lucas", "lucina", "lugia", "luma", "luminous", "lyn",
      "mabel", "machamp", "madeleinecookie", "madeline", "magolor", "marcuskincaid", "marie", "marina", "marshal", "marth",
      "marx", "maxpayne", "meatboy", "mercedes", "metalsonic", "mettaton", "meursault", "mewtwo", "micahbell", "michaeldesanta",
      "midna", "miifighter", "mimikyu", "mineru", "minmin", "mintchococookie", "mio", "mipha", "miranda", "misty",
      "montymole", "moonlightcookie", "mordecai", "mordin", "motherbrain", "mrgameandwatch", "mugman", "murray", "n", "nabbit",
      "naoe", "napstablook", "nathandrake", "ness", "nia", "nikobellic", "noah", "oatchi", "olimar", "ori",
      "outis", "palkia", "palutena", "pancakecookie", "papyrus", "paula", "pbody", "pearl", "peppy", "peteypiranha",
      "phantom", "phoenixwright", "pichu", "pinkbean", "piranhaplant", "pit", "pitayadragoncookie", "poo", "princesscookie", "professoregadd",
      "professoroak", "purah", "purevanillacookie", "quaxly", "quirrel", "raichu", "ratchet", "rayman", "raymond", "rayquaza",
      "red", "redd", "redvelvetcookie", "resetti", "revali", "rex", "richterbelmont", "ridley", "riju", "rob",
      "robin", "roland", "rosalina", "rougethebat", "rowlet", "roy", "ryder", "ryoshu", "sable", "sackboy",
      "sadieadler", "samara", "samfisher", "saren", "seafairycookie", "sean", "sekiro", "shadowthehedgehog", "shay", "shinchan",
      "shiver", "shovelknight", "shyguy", "sidon", "silver", "simonbelmont", "skullkid", "slippy", "slycooper", "sonia",
      "sonnyforelli", "sovereign", "sparx", "sprigatito", "spyro", "squallleonhart", "squirtle", "stardustcookie", "strawberrycookie", "sully",
      "susie", "sweet", "sylveon", "tali", "taranza", "tatl", "thane", "theillusiveman", "thekid", "theknight",
      "tidus", "tifa", "timmy", "tingle", "tinytina", "togepi", "tommy", "tommyvercetti", "tomnook", "toriel",
      "trevorphilips", "triss", "tulin", "udina", "umbreon", "uncle", "undyne", "urbosa", "vaporeon", "vesemir",
      "villager", "waddledee", "waddledoo", "waluigi", "wander", "wario", "wart", "wheatley", "whitelilycookie", "wiggler",
      "wiifittrainer", "wizardcookie", "wolfodonnell", "woozie", "wrex", "yasuke", "yennefer", "yisang", "yuna", "yunobo",
      "zaeed", "zoroark"
    ],
    [
      "9s", "adammalkovich", "adeleine", "aerithgainsborough", "agent4", "agent8", "agitha", "akira", "akuma", "alisabosconovitch",
      "alm", "alph", "amaterasu", "andross", "annawilliams", "anthonyhiggs", "apollojustice", "armorking", "arven", "asukakazama",
      "ayane", "azucena", "azura", "baiken", "balrog", "baraka", "barret", "bayman", "blackknight", "blanka",
      "boney", "boomboom", "brighid", "brittany", "bruceirvin", "bryanfury", "bulborb", "buzzybeetle", "caitsith", "camilla",
      "cammy", "candykong", "captaincharlie", "captaincuttlefish", "celica", "celicaamercury", "christie", "chunkykong", "chunli", "cidhighwind",
      "claudio", "claus", "cliverosfield", "craigmarduk", "crazyhand", "daisymae", "danhibiki", "darkmatter", "deviljin", "dhalsim",
      "dharkon", "dorrie", "dudley", "dunban", "duster", "eddygordo", "ehonda", "eirika", "emmi", "emperorbulblax",
      "ephraim", "eunie", "fahkumram", "faust", "fawful", "fectoelfilis", "fei", "feilong", "fengwei", "fiora",
      "flick", "galactaknight", "galeem", "ganryu", "geesehoward", "generalpepper", "geno", "gigas", "giygas", "gladion",
      "goombella", "goro", "greatdekutree", "groose", "guile", "gulliver", "guzma", "haohmaru", "happymasksalesman", "harmony",
      "harriet", "hatkid", "hayabusa", "hayate", "heihachimishima", "hitomi", "hwoarang", "ibuki", "ichibankasuga", "iggykoopa",
      "ioriyagami", "jade", "jannlee", "jax", "jeffandonuts", "jin", "jinkazama", "johnnycage", "josierizal", "judd",
      "juliachang", "junkazama", "kano", "kass", "katarina", "kattmonroe", "kazumakiryu", "kazumi", "kazuyamishima", "ken",
      "kiddykong", "king", "kingdorephan", "kingofredlions", "kitana", "klonoa", "klump", "kohga", "koops", "koraidon",
      "kracko", "kritter", "krystal", "ku", "kuma", "kumatora", "kyokusanagi", "lance", "lankykong", "lanz",
      "larrykoopa", "larsalexandersson", "law", "leechaolan", "leif", "leiwulong", "lemmykoopa", "leo", "leon", "leonpowalski",
      "leroysmith", "lidia", "lili", "liljudd", "lillie", "linebeck", "liukang", "lottie", "luckychloe", "ludwigvonkoopa",
      "lusamine", "maishiranui", "makar", "makoto", "mallow", "malon", "malos", "marin", "marshalllaw", "masterhand",
      "may", "mbison", "medli", "meiling", "melia", "micaiah", "mido", "miguel", "mileena", "milesedgeworth",
      "miraidon", "morphoknight", "mortonkoopajr", "moss", "mrgrizz", "mythra", "necoarc", "nemona", "ninawilliams", "noki",
      "noobsaibot", "octoling", "ogerpon", "okami", "olivia", "panda", "panthercaroso", "pascal", "paulphoenix", "paya",
      "peepa", "penny", "persona5joker", "pianta", "pigmadengar", "plessie", "pompom", "poppi", "porkyminch", "professorbirch",
      "professorelm", "professorjuniper", "professorkukui", "professorlayton", "professormagnolia", "professorrowan", "professorsada", "professorsycamore", "professorturo", "pyra",
      "queensectonia", "ragnathebloodedge", "raiden", "ramlethal", "ravenbeak", "ravio", "raz", "redxiii", "reina", "reptile",
      "reyn", "ribbon", "riki", "robbie", "roger", "rover", "roykoopa", "ryoma", "ryu", "ryuhayabusa",
      "sagat", "sakura", "saria", "sax", "scorpion", "seliph", "sena", "sephiroth", "shaheen", "shangtsung",
      "shantae", "shaokahn", "sheldon", "shulk", "sigurd", "snifit", "solbadguy", "sonyablade", "sooga", "sothis",
      "spike", "stevefox", "stevenstone", "subzero", "sylux", "taion", "takumi", "taokaka", "terapagos", "terrybogard",
      "tharja", "tifalockhart", "tiki", "tinykong", "tora", "vaati", "vega", "victor", "vincentvalentine", "vivian",
      "wallace", "wendyokoopa", "whispywoods", "wrinklykong", "xander", "xiaoyu", "yoshimitsu", "yuffie", "yuga", "zackfair",
      "zafina", "zangief", "zant", "zeke"
    ]
  ],
  // Name a bird
  73: [
    [
      "bluejay", "cardinal", "chicken", "crow", "duck", "eagle", "flamingo", "goose", "hawk", "hummingbird",
      "jacamar", "owl", "parrot", "pelican", "penguin", "pigeon", "robin", "seagull", "sparrow", "swan",
      "turkey", "woodpecker"
    ],
    [
      "baldeagle", "canary", "dodo", "emu", "falcon", "finch", "goldeneagle", "kiwi", "magpie", "ostrich",
      "raven", "vulture"
    ],
    [
      "africangrey", "albatross", "allenshummingbird", "andeancondor", "annashummingbird", "barnowl", "barredowl", "beeeater", "beehummingbird", "birdofparadise",
      "bittern", "blackbird", "blackchinnedhummingbird", "blackvulture", "bluebird", "booby", "bowerbird", "broadbill", "broadtailedhummingbird", "budgie",
      "burrowingowl", "californiacondor", "calliopehummingbird", "cassowary", "catbird", "chickadee", "cockatiel", "cockatoo", "condor", "conure",
      "coopershawk", "coot", "cormorant", "costashummingbird", "cowbird", "crane", "crownedcrane", "cuckoo", "demoisellecrane", "dove",
      "eagleowl", "eclectus", "egret", "fisheagle", "frigatebird", "galah", "gannet", "goldfinch", "grackle", "greatauk",
      "greatgreenmacaw", "greathornedowl", "grebe", "grouse", "guillemot", "gull", "gyrfalcon", "hammerkop", "harrier", "heron",
      "hoopoe", "hornbill", "ibis", "jabiru", "kaka", "kea", "kestrel", "killdeer", "kingfisher", "kite",
      "lark", "loon", "lorikeet", "lovebird", "macaw", "marabou", "meadowlark", "merlin", "mockingbird", "moorhen",
      "mourningdove", "nightingale", "nightjar", "noddy", "nuthatch", "oriole", "oropendola", "osprey", "parakeet", "partridge",
      "passengerpigeon", "peacock", "peafowl", "peregrinefalcon", "pheasant", "pitta", "plover", "ptarmigan", "puffbird", "puffin",
      "pukeko", "quail", "rail", "razorbill", "redbelliedmacaw", "redtailedhawk", "rhea", "roadrunner", "roller", "rubythroatedhummingbird",
      "rufoushummingbird", "saddlebilledstork", "sandhillcrane", "sandpiper", "saruscrane", "sawwhetowl", "scarletibis", "screechowl", "seaeagle", "sharpshinnedhawk",
      "skimmer", "snailkite", "snipe", "snowyowl", "spixsmacaw", "spoonbill", "starling", "stork", "swallow", "swallowtailedkite",
      "swift", "takahe", "tanager", "tawnyowl", "tern", "thrush", "tinamou", "toucan", "trogon", "tui",
      "turkeyvulture", "warbler", "weka", "whippoorwill", "whoopingcrane", "woodcock", "wren"
    ],
    [
      "anhinga", "ani", "antbird", "antilleancrestedhummingbird", "antpitta", "astrapia", "avocet", "babbler", "barbet", "barnaclegoose",
      "bateleur", "beardedvulture", "bellbird", "blackbelliedhummingbird", "blackkite", "blackswan", "blackthroatedmango", "blakistonsfishowl", "bluechinnedsapphire", "blueheadedhummingbird",
      "boobook", "brahminykite", "brambling", "brant", "broadbilledhummingbird", "brownvioletear", "bufflehead", "bufftailedcoronet", "bulbul", "bumblebeehummingbird",
      "bustard", "butcherbird", "canadagoose", "canvasback", "caracara", "carolinaparakeet", "chestnutbreastedcoronet", "chough", "cinereousvulture", "cockoftherock",
      "coly", "copperrumpedhummingbird", "corncrake", "cotinga", "coucal", "courser", "crownedeagle", "cubanemerald", "curlew", "currawong",
      "darter", "divingpetrel", "dotterel", "drongo", "dunlin", "egyptiangoose", "egyptianvulture", "eider", "elephantbird", "elfowl",
      "europeanstormpetrel", "fairywren", "fantail", "fieldfare", "finfoot", "firefinch", "flycatcher", "frogmouth", "fulmar", "gadwall",
      "goawaybird", "godwit", "goldeneye", "goshawk", "greatskua", "greylaggoose", "griffonvulture", "groundhornbill", "haastseagle", "harlequinduck",
      "harpyeagle", "helmetedhornbill", "hoatzin", "hobby", "honeyeater", "honeyguide", "houbara", "huia", "jacana", "jackdaw",
      "jaeger", "jamaicanmango", "kagu", "kakawahie", "kingbird", "kingvulture", "kiwibird", "knot", "koel", "kokako",
      "kookaburra", "koreanbushwarbler", "koreanmagpie", "lammergeier", "lannerfalcon", "lappetfacedvulture", "lapwing", "laughingthrush", "limpkin", "littleowl",
      "littletern", "longtailedduck", "lyrebird", "magpiegoose", "mallard", "manakin", "mandarinduck", "manxshearwater", "maraboustork", "martialeagle",
      "merganser", "mexicanvioletear", "minivet", "moa", "monarch", "morepork", "motmot", "mousebird", "muscovyduck", "muteswan",
      "mynah", "nene", "nutcracker", "oilbird", "ovenbird", "owletnightjar", "oystercatcher", "paradiseflycatcher", "paradisewhydah", "pardalote",
      "petrel", "pewee", "phalarope", "philippineeagle", "phoebe", "pintail", "pitohui", "potoo", "pratincole", "prion",
      "purplethroatedcarib", "quetzal", "redbilledquelea", "redbilledstreamertail", "redgrouse", "redhead", "redkite", "rhinoceroshornbill", "riflebird", "rifleman",
      "roseatetern", "rubytopazhummingbird", "ruddyduck", "ruff", "rufousbootedrackettail", "rufousbreastedhermit", "saddleback", "sakerfalcon", "sanderling", "sandgrouse",
      "satinbowerbird", "scaup", "scoter", "screamer", "secretarybird", "seriema", "serin", "shearwater", "shoebill", "shoveler",
      "sicklebill", "skua", "smew", "snowgoose", "sociableweaver", "sparklingvioletear", "spinetail", "stellersseaeagle", "stilt", "stitchbird",
      "stormpetrel", "stripetailedhummingbird", "sugarbird", "sunbird", "sunbittern", "sungrebe", "superbbirdofparadise", "swallowtailedhummingbird", "swangoose", "swiftlet",
      "tapaculo", "teal", "thornbill", "tit", "touraco", "treeswift", "tristramsbunting", "tropicbird", "trumpeter", "trumpeterswan",
      "tuftedduck", "tundraswan", "turaco", "turnstone", "tyrantflycatcher", "umbrellabird", "vermilionflycatcher", "vervainhummingbird", "violetcrownedhummingbird", "volcanohummingbird",
      "weaverbird", "wheatear", "whimbrel", "whipbird", "whiteeye", "whiteneckedjacobin", "whitetailedhummingbird", "whooperswan", "widowbird", "wigeon",
      "woodcreeper", "woodduck", "woodhoopoe", "wryneck", "yellowthroatedbunting"
    ]
  ],
  // Name a sea creature
  74: [
    [
      "clownfish", "crab", "dolphin", "eel", "jellyfish", "lobster", "narwhal", "octopus", "seal", "sealion",
      "seaturtle", "shark", "shrimp", "starfish", "swordfish", "whale"
    ],
    [
      "manatee", "orca", "seahorse", "squid", "stingray", "walrus"
    ],
    [
      "anchovy", "angelfish", "anglerfish", "barnacle", "barracuda", "baskingshark", "bass", "beluga", "belugawhale", "blowfish",
      "bluecrab", "bluewhale", "bottlenosedolphin", "boxfish", "boxjellyfish", "brittlestar", "bullshark", "butterflyfish", "carp", "catfish",
      "clam", "coconutcrab", "cod", "colossalsquid", "conch", "congereel", "cookiecuttershark", "coral", "crawfish", "crayfish",
      "crocodileshark", "cuttlefish", "dugong", "dungenesscrab", "electriceel", "elephantseal", "featherstar", "fiddlercrab", "flounder", "frilledshark",
      "furseal", "gar", "giantsquid", "goblinshark", "goldfish", "graywhale", "greatwhiteshark", "greenlandshark", "greenseaturtle", "grouper",
      "guitarfish", "haddock", "hagfish", "halibut", "hammerheadshark", "harborseal", "hawksbillturtle", "hermitcrab", "herring", "horseshoecrab",
      "humpbackwhale", "kingcrab", "koi", "krill", "lamprey", "langoustine", "leatherbackturtle", "lemonshark", "leopardseal", "lionfish",
      "loggerheadturtle", "mackerel", "mahimahi", "makoshark", "mantaray", "marineiguana", "marlin", "megalodon", "megamouthshark", "molamola",
      "moonjelly", "morayeel", "mussel", "nudibranch", "nurseshark", "otter", "oyster", "pacificnurseshark", "parrotfish", "penguin",
      "perch", "pike", "piranha", "porbeagleshark", "porpoise", "portuguesemanowar", "prawn", "pufferfish", "ray", "remora",
      "sailfish", "salmon", "salmonshark", "sanddollar", "sardine", "sawfish", "scallop", "seaanemone", "seacucumber", "seahare",
      "seanettle", "seaotter", "seaslug", "seasnake", "seasponge", "seastar", "seaurchin", "siphonophore", "skate", "snail",
      "snapper", "sole", "spermwhale", "spidercrab", "sponge", "stonefish", "sturgeon", "sunfish", "surgeonfish", "tarpon",
      "threshershark", "tigershark", "tilapia", "triggerfish", "trout", "tuna", "whaleshark", "whitetipreefshark", "wobbegong", "wrasse"
    ],
    [
      "abalone", "arabiancarpetshark", "argonaut", "atlanticsharpnoseshark", "atlanticwolffish", "australiansharpnoseshark", "australianweaselshark", "barreleye", "barreleyefish", "basketstar",
      "batstar", "bigeyesandtiger", "bigeyethreshershark", "blackswallower", "blindshark", "blobfish", "bloodstar", "bluedragonseaslug", "bluegreycarpetshark", "blueringedoctopus",
      "bluetang", "borneobroadfinshark", "braziliansharpnoseshark", "broadfinshark", "burmesebambooshark", "cannonballjellyfish", "caribbeansharpnoseshark", "chiton", "coelacanth", "combjelly",
      "commonskate", "conesnail", "crownofthornsstarfish", "ctenophore", "daggernoseshark", "doliolid", "dragonfish", "dumbooctopus", "electricray", "europeansprat",
      "fangtooth", "fireflysquid", "galapagosbullheadshark", "geoduck", "giantclam", "giantpacificoctopus", "giantsiphonophore", "gianttubeworm", "glasssquid", "greybambooshark",
      "greysharpnoseshark", "gulpereel", "hasseltsbambooshark", "hatchetfish", "heteropod", "hooktoothshark", "humboldtsquid", "hydrothermalventshrimp", "immortaljellyfish", "irukandji",
      "japaneseflyingsquid", "koreanrockfish", "lanternfish", "limpet", "lionsmanejellyfish", "longspinedurchin", "mexicanhornshark", "milkshark", "mimicoctopus", "mudskipper",
      "murex", "oarfish", "ochrestar", "omanbullheadshark", "pacificsaury", "pacificsharpnoseshark", "pacificspadenoseshark", "papernautilus", "pelagicthreshershark", "pelicaneel",
      "pencilurchin", "piddock", "pteropod", "pycnogonid", "pyrosome", "razorclam", "ribbonfish", "rockboringurchin", "salp", "seaangel",
      "seabutterfly", "seafan", "seafeather", "seagooseberry", "seapen", "seapig", "seapineapple", "seaspider", "seawalnut", "seawhip",
      "serpentstar", "shipworm", "shorttailnurseshark", "sicklefinlemonshark", "slatepencilurchin", "slenderbambooshark", "sliteyeshark", "smalltoothsandtiger", "spadenoseshark", "speartoothshark",
      "sunflowerseastar", "sunstar", "tawnynurseshark", "textilecone", "tritonshell", "tubeworm", "tunshell", "tuskshell", "vampiresquid", "vampyroteuthis",
      "venusgirdle", "viperfish", "whelk", "whitenoseshark", "whitespottedbullheadshark", "yeticrab", "zebrabullheadshark"
    ]
  ],
  // Name an insect or bug
  75: [
    [
      "ant", "bee", "beetle", "butterfly", "caterpillar", "cockroach", "cricket", "firefly", "flea", "fly",
      "grasshopper", "ladybug", "mosquito", "moth", "spider", "tick", "worm"
    ],
    [
      "centipede", "dragonfly", "leafinsect", "termite", "wasp"
    ],
    [
      "acrobatant", "alderfly", "ambrosiabeetle", "antlion", "aphid", "argentineant", "armyant", "armyworm", "asianladybeetle", "assassinbug",
      "atlasmoth", "backswimmer", "bagworm", "barkbeetle", "bedbug", "beefly", "bitingmidge", "blackfly", "blisterbeetle", "blowfly",
      "bollweevil", "botfly", "boxelderbug", "braconidwasp", "bristletail", "bulldogant", "bulletant", "bumblebee", "caddisfly", "carpenterant",
      "carpenterbee", "carpetbeetle", "cecropiamoth", "chalcidwasp", "chinchbug", "cicada", "cicadakiller", "clickbeetle", "clothesmoth", "cockchafer",
      "codlingmoth", "coloradopotatobeetle", "cornborer", "cranefly", "crazyant", "cucumberbeetle", "cutworm", "daddylonglegs", "damselbug", "damselfly",
      "darklingbeetle", "deerfly", "divingbeetle", "dobsonfly", "dungbeetle", "earwig", "emperormoth", "figwasp", "fireant", "firebrat",
      "fireflybeetle", "fishfly", "fleabeetle", "fleshfly", "flowerbeetle", "froghopper", "fruitfly", "fungusgnat", "gallwasp", "ghostant",
      "giantwaterbug", "gnat", "goliathbeetle", "groundbeetle", "gypsymoth", "hangingfly", "harvesterant", "harvestman", "hawkmoth", "herculesbeetle",
      "honeybee", "hornet", "horntail", "hornworm", "horsefly", "housefly", "hoverfly", "hummingbirdmoth", "ichneumonwasp", "inchworm",
      "jackjumperant", "japanesebeetle", "junebug", "katydid", "kissingbug", "lacebug", "lacewing", "lanternfly", "larderbeetle", "leafbeetle",
      "leafcutterant", "leafhopper", "littleblackant", "locust", "longhornbeetle", "lunamoth", "lygusbug", "maybug", "mayfly", "mealworm",
      "mealybug", "measuringworm", "midge", "milkweedbug", "monarch", "morpho", "mosquitohawk", "mourningcloak", "muddauber", "noseeum",
      "odoroushouseant", "paintedlady", "pantrymoth", "paperwasp", "pavementant", "pharaohant", "piratebug", "planthopper", "polyphemusmoth", "powderpostbeetle",
      "prayingmantis", "punkie", "redadmiral", "rhinocerosbeetle", "robberfly", "rosechafer", "rovebeetle", "sandfly", "sapbeetle", "sawfly",
      "scaleinsect", "scarab", "scorpionfly", "shieldbug", "silkworm", "silverfish", "snakefly", "soldierbeetle", "soldierfly", "sphinxmoth",
      "spiderwasp", "springtail", "squashbug", "stablefly", "stagbeetle", "stickinsect", "stinkbug", "stonefly", "swallowtail", "tentcaterpillar",
      "tigerbeetle", "tigermoth", "trapjawant", "treehopper", "tsetsefly", "velvetant", "viceroy", "walkingstick", "waterboatman", "waterscavengerbeetle",
      "waterstrider", "weaverant", "webworm", "weevil", "whirligigbeetle", "whitefly", "woollybear", "yellowjacket"
    ],
    [
      "angelinsect", "assassinbeetle", "barklouse", "birdlouse", "bitinglouse", "bluemorpho", "bodylouse", "bombardierbeetle", "booklouse", "chewinglouse",
      "crablouse", "devilscoachhorse", "diplura", "embiid", "featherlouse", "ghostmantis", "giantstickinsect", "giantweta", "glacierflea", "glowworm",
      "goliathbirdeater", "grylloblattid", "headlouse", "herculesmoth", "icecrawler", "jewelbeetle", "peripatus", "proturan", "psocid", "pubiclouse",
      "queenalexandrasbirdwing", "railroadworm", "rockcrawler", "snowflea", "suckinglouse", "thornbug", "thrips", "titanbeetle", "tortoisebeetle", "velvetworm",
      "webspinner", "wetapunga", "zorapteran"
    ]
  ],
  // Name a reptile or amphibian
  76: [
    [
      "alligator", "chameleon", "crocodile", "frog", "gecko", "iguana", "lizard", "newt", "salamander", "snake",
      "tadpole", "toad", "tortoise", "turtle"
    ],
    [
      "anaconda", "ballpython", "boaconstrictor", "cobra", "komododragon", "python", "rattlesnake", "treefrog"
    ],
    [
      "agama", "aldabratortoise", "alligatorsnappingturtle", "americanalligator", "americancrocodile", "americantoad", "anole", "argentinetegu", "axolotl", "basilisk",
      "beadedlizard", "beardeddragon", "blackcaiman", "blackmamba", "blindsnake", "bluetonguedskink", "boa", "boomslang", "boxturtle", "brownsnake",
      "bullfrog", "bullsnake", "burmesepython", "bushmaster", "caiman", "canetoad", "carpetpython", "chinesealligator", "chuckwalla", "coachwhip",
      "collaredlizard", "commonfrog", "copperhead", "coralsnake", "cornsnake", "cottonmouth", "crestedgecko", "crestednewt", "daygecko", "deathadder",
      "desertiguana", "deserttortoise", "diamondback", "draco", "easternnewt", "eyelashviper", "fencelizard", "ferdelance", "firebelliednewt", "firebelliedtoad",
      "firesalamander", "flatback", "flyingdragon", "fowlerstoad", "frilledlizard", "gaboonviper", "galapagostortoise", "gartersnake", "gilamonster", "glassfrog",
      "glasslizard", "goliathfrog", "gophersnake", "gophertortoise", "greenanaconda", "greenanole", "greeniguana", "greenmamba", "greenseaturtle", "greentreepython",
      "hawksbill", "hermannstortoise", "hognosesnake", "hornedfrog", "hornedlizard", "hornedtoad", "housegecko", "indigosnake", "inlandtaipan", "jacksonschameleon",
      "jesuslizard", "kempsridley", "kingcobra", "kingsnake", "krait", "leatherback", "leglesslizard", "leopardfrog", "leopardgecko", "leopardtortoise",
      "loggerhead", "mamba", "mapturtle", "marineiguana", "milksnake", "moloch", "monitorlizard", "mudpuppy", "mudturtle", "muskturtle",
      "nilecrocodile", "nilemonitor", "oliveridley", "pacmanfrog", "paintedturtle", "pantherchameleon", "pitviper", "poisondartfrog", "puffadder", "pygmychameleon",
      "racer", "racerunner", "ratsnake", "redearedslider", "redeft", "redeyedtreefrog", "reticulatedpython", "rhinocerosiguana", "ribbonsnake", "ringnecksnake",
      "roughskinnednewt", "russiantortoise", "saltwatercrocodile", "savannahmonitor", "sawscaledviper", "seasnake", "seaturtle", "sidewinder", "siren", "skink",
      "slowworm", "smoothnewt", "snappingturtle", "softshellturtle", "spadefoottoad", "spectacledcaiman", "spinytailediguana", "spinytailedlizard", "spottedsalamander", "springpeeper",
      "sulcatatortoise", "surinamtoad", "taipan", "tegu", "thornydevil", "tigersalamander", "tigersnake", "timberrattlesnake", "tokaygecko", "tomatofrog",
      "uromastyx", "veiledchameleon", "vinesnake", "viper", "viviparouslizard", "watermonitor", "watersnake", "whipsnake", "whiptail", "woodfrog",
      "wormsnake"
    ],
    [
      "africanforestturtle", "africansoftshellturtle", "africantenttortoise", "alabamamapturtle", "alabamaredbelliedturtle", "amboinaboxturtle", "anegadaiguana", "annamleafturtle", "arakanforestturtle", "argentinesnakeneckedturtle",
      "arizonamudturtle", "arrauriverturtle", "asianleafturtle", "asianyellowpondturtle", "australianbigheadedturtle", "basilisklizard", "bluetongue", "bobtail", "broadheadedskink", "burmesestartortoise",
      "chinesegiantsalamander", "dwarfcaiman", "dwarfcrocodile", "easternbluetonguedskink", "falsegharial", "fireskink", "fivelinedskink", "frillneckedlizard", "gila", "komodo",
      "koreanbrownfrog", "koreanclawedsalamander", "koreancrevicesalamander", "koreangoldenfrog", "koreansalamander", "koreanwatertoad", "lacegoanna", "lacemonitor", "mangshanpitviper", "mountainyellowleggedfrog",
      "perentie", "pinktongueskink", "prehensiletailedskink", "purplefrog", "satanicleaftailedgecko", "seakraits", "shingleback", "solomonislandskink", "southernalligatorlizard", "stumpytail",
      "suwontreefrog", "terrapin"
    ]
  ],
  // Name a clothing item
  77: [
    [
      "belt", "coat", "dress", "gloves", "hat", "jacket", "jeans", "pajamas", "pants", "scarf",
      "shirt", "shoes", "shorts", "skirt", "socks", "sweater", "tie", "tshirt", "underwear"
    ],
    [
      "blazer", "cardigan", "hoodie", "leggings", "overalls", "vest"
    ],
    [
      "apron", "aransweater", "baeja", "bandana", "bathrobe", "beanie", "bermudashorts", "bikini", "blouse", "boardshorts",
      "bodysuit", "bolero", "bomberjacket", "bowtie", "boxers", "bra", "briefs", "camisole", "cap", "cape",
      "capris", "cargopants", "cheollik", "chinos", "churidar", "cloak", "coveralls", "croptop", "culottes", "cummerbund",
      "dangui", "denimjacket", "earmuffs", "flannel", "fleece", "gown", "headband", "henley", "hwarot", "irishbrat",
      "irishdancingdress", "irishtweedjacket", "jersey", "joggers", "jumpsuit", "kentecloth", "khakis", "kilt", "labcoat", "leatherjacket",
      "leotard", "magoja", "mittens", "nightgown", "onesie", "pantyhose", "parka", "peacoat", "polo", "poncho",
      "pullover", "raincoat", "robe", "romper", "sari", "sarong", "scrubs", "shalwarkameez", "shawl", "sokchima",
      "stockings", "suit", "sundress", "suspenders", "sweatpants", "swimsuit", "swimtrunks", "tanktop", "thong", "tights",
      "trenchcoat", "tunic", "turtleneck", "tutu", "tuxedo", "uniform", "wetsuit", "windbreaker", "wonsam", "wrap"
    ],
    [
      "abaya", "achkan", "agbada", "aobaba", "baji", "bajumelayu", "batikshirt", "beoseon", "bloomers", "boubou",
      "breeches", "burqa", "bustle", "cassock", "changshan", "cheongsam", "chima", "chiton", "choli", "codpiece",
      "corset", "crinoline", "dashiki", "dhoti", "dinnerjacket", "dirndl", "dishdasha", "dopo", "doublet", "dungarees",
      "dupatta", "durumagi", "frockcoat", "gaiters", "garter", "gele", "gho", "gwanbok", "hakama", "hanbok",
      "haori", "happi", "harempants", "hijab", "himation", "hotpants", "jeggings", "jeogori", "jerkin", "jilbab",
      "jinbei", "jodhpurs", "jokduri", "kaftan", "kebaya", "kente", "kira", "knickerbockers", "kurta", "lederhosen",
      "lehenga", "lungi", "malong", "maosuit", "morningcoat", "nehrujacket", "niqab", "nonla", "norigae", "obi",
      "palazzopants", "pantaloons", "pedalpushers", "peplos", "petticoat", "pheran", "plusfours", "puttees", "qipao", "ruff",
      "salwarkameez", "samue", "sherwani", "smokingjacket", "songket", "spats", "sporran", "surcoat", "tabard", "tailcoat",
      "tangsuit", "thobe", "toga", "treggings", "yukata", "zhongshansuit", "zootsuit"
    ]
  ],
  // Name a type of shoe
  78: [
    [
      "boots", "converse", "cowboyboots", "flats", "flipflops", "heels", "highheels", "nike", "rainboots", "runningshoes",
      "sandals", "slippers", "sneakers", "vans"
    ],
    [
      "basketballshoe", "canvassneaker", "clogs", "crocs", "cyclingshoe", "hightopsneaker", "leathersneaker", "loafers", "lowtopsneaker", "moccasins",
      "oxford", "platformsneaker", "roadrunningshoe", "sliponsneaker", "tennisshoe", "trackspike", "trailrunningshoe", "volleyballshoe", "wedges", "weightliftingshoe",
      "wrestlingshoe"
    ],
    [
      "adidas", "airforce1", "airmax", "allbirds", "ankleboots", "aquasocks", "asics", "balletflats", "balletslippers", "birkenstocks",
      "boatloafer", "boatshoes", "bowlingshoes", "brogues", "brooks", "captoeoxford", "chacos", "chelseaboots", "chukkaboots", "cleats",
      "combatboots", "danceshoes", "derby", "derbyshoe", "desertboots", "docmartens", "doublemonkstrap", "drivingloafer", "eveningslipper", "galoshes",
      "ghillies", "gladiatorsandals", "golfshoes", "heydudes", "hikingboots", "hokas", "horsebitloafer", "huaraches", "irishdancinghardshoes", "jazzshoes",
      "jellyshoes", "jordans", "keds", "kittenheels", "kneehighboots", "kolhapurichappals", "maryjanes", "mojaris", "monkstrap", "mules",
      "newbalance", "onrunning", "operapump", "oxfordbrogue", "oxfords", "pennyloafer", "platforms", "pointeshoes", "puma", "pumps",
      "reebok", "ridingboots", "saucony", "skechers", "sliders", "slides", "snowboots", "spikes", "steeltoeboots", "stilettos",
      "tabiboots", "tapshoes", "tasselloafer", "teva", "thighhighboots", "timberland", "toms", "uggboots", "venetianloafer", "waders",
      "watershoes", "wholecutoxford", "wingtipoxford", "workboots", "yeezy"
    ],
    [
      "alpargatas", "aprontoe", "ashida", "babouches", "balmorals", "bastshoes", "batashoes", "belgianloafers", "blockheels", "blucher",
      "bluchers", "boot", "brothelcreepers", "buskins", "caligae", "captoe", "chappal", "chappals", "chelsearainboot", "chopines",
      "coneheels", "cothurnus", "courtshoes", "creepers", "cubanheels", "desertcombatboot", "dorsay", "drainpipe", "drivingmoccasins", "duckboot",
      "engineerboot", "espadrilles", "flatform", "galosh", "geta", "ggotsin", "gibson", "gomusin", "haorigeta", "heel",
      "horsebitloafers", "hwa", "hwahye", "jipsin", "jodhpurboot", "jungleboot", "juttis", "kharaun", "kitten", "kolhapuri",
      "kolhapuris", "linemanboot", "loafer", "loggerboot", "louisheels", "mitsin", "mokhwa", "nagra", "namaksin", "okobo",
      "opanci", "operapumps", "pabuci", "packboot", "paduka", "paratrooperboot", "pattens", "peeptoe", "pennyloafers", "peshawari",
      "pigache", "plaintoe", "platform", "poulaines", "sabots", "saddleshoes", "sandal", "sandalia", "setta", "slingbacks",
      "slipper", "sneaker", "spectators", "splittoe", "spoolheels", "stackheels", "tabi", "taesahye", "tankerboot", "tasselloafers",
      "teddyboy", "tstrap", "twotone", "valenki", "venetianloafers", "waraji", "wedge", "wellieboot", "wholecut", "wingtips",
      "winklepickers", "zori"
    ]
  ],
  // Name a type of hat
  79: [
    [
      "baseballcap", "beanie", "beret", "buckethat", "cowboyhat", "crown", "fedora", "hood", "partyhat", "santahat",
      "sombrero", "tophat", "witchhat"
    ],
    [
      "bowlerhat", "flatcap", "helmet", "newsboycap", "panamahat", "sunhat", "visor"
    ],
    [
      "agal", "akubra", "astrakhan", "balaclava", "balmoral", "bandana", "barretina", "bearskin", "bicorne", "boater",
      "boina", "bolerohat", "bonnet", "booniehat", "busby", "campaignhat", "captainshat", "charrohat", "chefhat", "chullo",
      "circlet", "cloche", "conehat", "conicalhat", "cooliehat", "coonskincap", "cordobes", "corkhat", "coronet", "dashikicap",
      "dastar", "deerstalker", "derby", "diadem", "diggerhat", "donegaltweedcap", "doorag", "dopa", "droverhat", "duncecap",
      "durag", "earflaphat", "eboshi", "fez", "floppyhat", "gat", "gauchohat", "gele", "ghutra", "glengarry",
      "graduationcap", "hairnet", "hanbokhat", "hardhat", "headband", "headscarf", "heukrip", "hijab", "hogeon", "homburg",
      "irishflatcap", "jeongjagwan", "jesterhat", "jobawi", "karakul", "kasa", "keffiyeh", "kepi", "kippah", "kolpak",
      "kufi", "laurelwreath", "manggeon", "marinera", "mobcap", "mortarboard", "nightcap", "nonla", "pagri", "papakha",
      "peci", "pillboxhat", "piratehat", "pithhelmet", "pompomhat", "porkpiehat", "propellerbeanie", "ricehat", "safarihat", "sailorhat",
      "shako", "shemagh", "sherlockhat", "showercap", "skimask", "skullcap", "sleepingcap", "slouchhat", "smokeybearhat", "snapback",
      "sombrerocordobes", "songkok", "stetson", "stockingcap", "strawhat", "sweatband", "swimcap", "tamoshanter", "tanggeon", "taqiyah",
      "tarboosh", "tengallonhat", "tiara", "toboggan", "topi", "toque", "trapperhat", "tricorn", "trilby", "truckerhat",
      "tsunokakushi", "tubeteika", "tuque", "turban", "txapela", "ushanka", "vaquerohat", "watchcap", "yarmulke"
    ],
    [
      "astrakhanhat", "ayam", "barbette", "beonggeoji", "biretta", "blangkon", "bokgeon", "butterflyhennin", "bycocket", "camauro",
      "capofliberty", "causia", "chaekgeol", "chaperon", "coif", "dalgyeol", "destar", "douli", "escoffion", "fangmao",
      "fascinator", "galea", "galero", "gandhicap", "gatgeun", "gorget", "guan", "gulgeon", "hachimaki", "hennin",
      "hwagwan", "jeonlip", "jingasa", "jokduri", "kalansuwa", "kanmuri", "karakulhat", "kopiah", "libertycap", "liripipe",
      "mandarinhat", "miter", "mitre", "nambawi", "paddyhat", "papaltiara", "petasos", "phrygian", "phrygiancap", "pileus",
      "samo", "satgat", "snood", "steeplehennin", "sugegasa", "taomao", "tengai", "triregnum", "udeng", "veil",
      "wimple", "zucchetto"
    ]
  ],
  // Name a body part
  80: [
    [
      "arm", "back", "chest", "ear", "elbow", "eye", "finger", "foot", "hair", "hand",
      "head", "knee", "leg", "mouth", "neck", "nose", "shoulder", "stomach", "toe", "tooth"
    ],
    [
      "ankle", "cheek", "chin", "eyebrow", "eyelash", "eyelid", "forehead", "hip", "jaw", "wrist"
    ],
    [
      "abs", "arch", "armpit", "artery", "balloffoot", "bellybutton", "bicep", "bladder", "bone", "brain",
      "buttocks", "calf", "cartilage", "clavicle", "coccyx", "collarbone", "colon", "cornea", "cuticle", "delts",
      "eardrum", "earlobe", "esophagus", "face", "femur", "fibula", "fingernail", "forearm", "gallbladder", "glute",
      "groin", "gums", "hamstring", "heart", "heel", "humerus", "instep", "intestine", "iris", "kidney",
      "knuckle", "larynx", "lats", "ligament", "lip", "liver", "lung", "lunula", "muscle", "nape",
      "nerve", "nostril", "palm", "pancreas", "patella", "pecs", "pelvis", "pupil", "quad", "radius",
      "retina", "rib", "scalp", "scapula", "shin", "shoulderblade", "skin", "skull", "sole", "spine",
      "spleen", "sternum", "tailbone", "temple", "tendon", "thigh", "throat", "thumb", "tibia", "toenail",
      "tongue", "tonsil", "traps", "tricep", "ulna", "uvula", "vein", "vertebra", "waist", "webbing",
      "windpipe"
    ],
    [
      "achillestendon", "adenoid", "adrenalgland", "alveolus", "amygdala", "anus", "aorta", "aorticvalve", "appendix", "atrium",
      "brainstem", "bronchiole", "bronchus", "capillary", "cardia", "carotid", "cecum", "cerebellum", "cerebrum", "choroid",
      "cochlea", "columella", "conjunctiva", "corpuscallosum", "cortex", "diaphragm", "duodenum", "epiglottis", "eustachiantube", "femoralartery",
      "fovea", "frontallobe", "fundus", "glabella", "glottis", "hallux", "hippocampus", "hypothalamus", "ileum", "incus",
      "jejunum", "jugular", "kneecap", "lacrimalgland", "lens", "macula", "malleus", "medulla", "meniscus", "mesentery",
      "mitralvalve", "nasion", "occipitallobe", "omentum", "opticnerve", "parathyroid", "parietallobe", "pericardium", "peritoneum", "pharynx",
      "pituitary", "pleura", "pollex", "pons", "pulmonaryartery", "pylorus", "rectum", "rotatorcuff", "sciaticnerve", "sclera",
      "septum", "sinus", "sphincter", "spinalcord", "stapes", "temporallobe", "thalamus", "thyroid", "trachea", "vagusnerve",
      "venacava", "ventricle", "vitreous"
    ]
  ],
  // Name a job or profession
  81: [
    [
      "artist", "carpenter", "cashier", "chef", "dentist", "doctor", "driver", "electrician", "engineer", "farmer",
      "firefighter", "lawyer", "mechanic", "nurse", "pilot", "plumber", "policeofficer", "scientist", "soldier", "teacher",
      "waiter", "writer"
    ],
    [
      "accountant", "actor", "architect", "astronaut", "athlete", "author", "baker", "barber", "fisher"
    ],
    [
      "airtrafficcontroller", "archaeologist", "assembler", "astronomer", "aupair", "babysitter", "bailiff", "banker", "barista", "bartender",
      "beekeeper", "bellhop", "biologist", "blacksmith", "botanist", "bouncer", "brewer", "bricklayer", "builder", "busboy",
      "busdriver", "butcher", "butler", "captain", "caterer", "ceo", "chauffeur", "chemicalengineer", "chemist", "chiropractor",
      "cleaner", "clown", "coach", "comedian", "communityhealthworker", "concierge", "constructionworker", "counselor", "courier", "cowboy",
      "craneoperator", "custodian", "dancer", "dataanalyst", "deliverydriver", "designer", "detective", "developer", "diplomat", "dishwasher",
      "distiller", "doorman", "drafter", "economist", "editor", "electricalengineer", "esthetician", "exterminator", "fashiondesigner", "fisherman",
      "flightattendant", "florist", "foreman", "forkliftoperator", "garbagecollector", "gardener", "geologist", "glassblower", "graphicdesigner", "hairdresser",
      "handyman", "herbalist", "historian", "host", "hvactechnician", "hygienist", "imam", "inspector", "insuranceagent", "interpreter",
      "janitor", "jeweler", "journalist", "judge", "juggler", "landscaper", "librarian", "lifeguard", "linecook", "linguist",
      "locksmith", "logger", "lumberjack", "machinist", "magician", "maid", "mailman", "makeupartist", "manager", "mason",
      "massagetherapist", "mathematician", "mayor", "mechanicalengineer", "miner", "missionary", "model", "monk", "musician", "nailtechnician",
      "nanny", "notary", "nun", "optometrist", "painter", "paralegal", "paramedic", "parkranger", "pastor", "personaltrainer",
      "pestcontrol", "pharmacist", "photographer", "physicist", "politician", "porter", "postalworker", "potter", "president", "priest",
      "professor", "programmer", "projectmanager", "prosecutor", "psychologist", "rabbi", "rancher", "realestateagent", "realtor", "receptionist",
      "recycler", "referee", "repairman", "reporter", "roofer", "sailor", "salesperson", "sanitationworker", "seamstress", "secretary",
      "securityguard", "senator", "server", "shepherd", "singer", "socialworker", "softwaredeveloper", "softwareengineer", "sommelier", "spy",
      "stockbroker", "stylist", "surgeon", "surveyor", "tailor", "taxidriver", "technician", "therapist", "trader", "trainer",
      "translator", "truckdriver", "tutor", "uberdriver", "umpire", "valet", "vet", "vintner", "warehouseworker", "welder",
      "zookeeper"
    ],
    [
      "aidworker", "alienist", "anesthesiologist", "anthropologist", "apothecary", "armorer", "assayer", "audiologist", "augur", "bard",
      "boilermaker", "bookbinder", "bowyer", "brazier", "burgher", "cardiologist", "cartographer", "chandler", "chimneysweep", "cobbler",
      "conservationist", "cooper", "cordwainer", "currier", "cutler", "dermatologist", "draper", "dyer", "endocrinologist", "entomologist",
      "ewer", "farrier", "fletcher", "forensicpathologist", "forensicscientist", "fuller", "furrier", "gastroenterologist", "geophysicist", "geriatrician",
      "glazier", "glover", "gynecologist", "haberdasher", "hatter", "hematologist", "hosier", "hydrologist", "ichthyologist", "ironmonger",
      "joiner", "lamplighter", "landscapearchitect", "lorimer", "marinebiologist", "mercer", "midwife", "miller", "milliner", "minstrel",
      "nephrologist", "neurologist", "occupationaltherapist", "oncologist", "ophthalmologist", "ornithologist", "orthodontist", "orthopedist", "otolaryngologist", "page",
      "paleographer", "pargeter", "patentattorney", "pathologist", "pediatrician", "periodontist", "pewterer", "phonetician", "pikeman", "plasterer",
      "podiatrist", "poulterer", "prosthetist", "psychiatrist", "pulmonologist", "radiologist", "ranger", "reeve", "rheumatologist", "ropemaker",
      "saddler", "sadler", "scrivener", "seismologist", "sexton", "shipwright", "signlanguageinterpreter", "skinner", "slater", "smith",
      "spinner", "tanner", "taxonomist", "tiler", "tinker", "towncrier", "turner", "urbanplanner", "urologist", "volcanologist",
      "wainwright", "weaver", "wheelwright", "whitesmith", "winemaker", "woodcarver", "wordsmith"
    ]
  ],
  // Name a holiday
  82: [
    [
      "aprilfoolsday", "birthday", "christmas", "columbusday", "easter", "fathersday", "fourthofjuly", "groundhogday", "halloween", "independenceday",
      "laborday", "martinlutherkingday", "memorialday", "mothersday", "newyearsday", "newyearseve", "presidentsday", "stpatricksday", "thanksgiving", "valentinesday",
      "veteransday"
    ],
    [
      "boxingday", "diwali", "eid", "hanukkah", "kwanzaa", "lunarnewyear"
    ],
    [
      "administrativeprofessionalsday", "advent", "allsaintsday", "allsoulsday", "anzacday", "arborday", "armisticeday", "ascensionday", "ashwednesday", "australiaday",
      "autumnequinox", "bastilleday", "beltane", "blackfriday", "bloomsday", "bonfirenight", "burnsnight", "canadaday", "carnival", "chinesenewyear",
      "christmaseve", "chuseok", "cincodemayo", "citizenshipday", "constitutionday", "constitutiondaykorea", "cybermonday", "dayofthedead", "diadelosmuertos", "dongji",
      "dragonboatfestival", "earthday", "eastermonday", "eidaladha", "eidalfitr", "electionday", "epiphany", "fattuesday", "festivus", "flagday",
      "fridaythe13th", "goldenweek", "goodfriday", "grandparentsday", "guyfawkesnight", "gwangbokjeol", "hansik", "holi", "imbolc", "inaugurationday",
      "juneteenth", "koreanchildrensday", "labordayweekend", "lanternfestival", "leapday", "lent", "litha", "littlechristmas", "loykrathong", "lughnasadh",
      "mabon", "mardigras", "mayday", "midautumnfestival", "midsummer", "midsummereve", "mlkday", "nationaldogday", "nationalpizzaday", "navratri",
      "nowruz", "nyepi", "obon", "oktoberfest", "orangeday", "ostara", "palmsunday", "passover", "patriotsday", "pearlharborday",
      "pentecost", "petday", "piday", "purim", "qingming", "rakshabandhan", "ramadan", "remembranceday", "roshhashanah", "saintandrewsday",
      "saintbrigidsday", "saintgeorgesday", "saintluciaday", "saintnicholasday", "sambok", "samhain", "seollal", "siblingsday", "songkran", "springbreak",
      "springequinox", "starwarsday", "sukkot", "summersolstice", "superbowlsunday", "sweetestday", "talklikeapirateday", "tanabata", "taxday", "teacherappreciationday",
      "tet", "thanksgivingcanada", "threekingsday", "vesak", "victoriaday", "waitangiday", "walpurgisnight", "wintersolstice", "wrenday", "yomkippur",
      "yule"
    ],
    [
      "arbaeen", "asalhapuja", "asarahbtevet", "ashura", "atiatihan", "baisakhi", "bandichhordivas", "bhaidooj", "bonomtouk", "chaharshanbesuri",
      "chhath", "dashain", "deepavali", "doubleninthfestival", "durgapuja", "dussehra", "eidmiladunnabi", "fastofesther", "floresdemayo", "gaecheonjeol",
      "galungan", "ganeshchaturthi", "gawai", "ghadir", "gudipadwa", "gurunanakjayanti", "hariraya", "harirayahaji", "harirayapuasa", "hijrinewyear",
      "holamohalla", "hungryghostfestival", "israandmiraj", "janmashtami", "kaamatan", "karwachauth", "kathina", "khmernewyear", "kitchengodday", "kuningan",
      "labafestival", "lagbaomer", "laylatalqadr", "lohri", "losar", "maghapuja", "mahashivaratri", "makarsankranti", "mawlid", "muharram",
      "nyepiday", "onam", "pahiyas", "panagbenga", "pchumben", "pesta", "pongal", "rathyatra", "saraswatiday", "shavuot",
      "sheminiatzeret", "simbanggabi", "simchattorah", "sinulog", "sizdahbedar", "tahunbaru", "tazaungmon", "teej", "tettrungthu", "thadingyut",
      "thaipusam", "thingyan", "tihar", "tishabav", "tsechu", "tubishvat", "tzomgedaliah", "ugadi", "vaisakhi", "vassa",
      "visakhapuja", "waisak", "wankhaophansa", "wanokphansa", "wesak", "wintersolsticefestival", "yalda"
    ]
  ],
  // Name a tool
  83: [
    [
      "axe", "drill", "hammer", "hoe", "knife", "ladder", "nails", "paintbrush", "pliers", "rake",
      "ruler", "saw", "scissors", "screwdriver", "screws", "shovel", "wrench"
    ],
    [
      "allenwrench", "anglegrinder", "bandsaw", "beltsander", "benchgrinder", "chisel", "circularsaw", "cordlessdrill", "detailsander", "impactdriver",
      "impactwrench", "jigsaw", "level", "mallet", "mitersaw", "mortarandpestle", "orbitalsander", "ratchet", "reciprocatingsaw", "scrollsaw",
      "tablesaw", "tapemeasure"
    ],
    [
      "adjustablespanner", "adjustablewrench", "awl", "ballpeenhammer", "blowtorch", "boltcutter", "boltcutters", "bowsaw", "cabinetscraper", "caliper",
      "cardscraper", "catpaw", "caulkgun", "caulkinggun", "chainsaw", "chalkline", "channellocks", "clamp", "clawhammer", "comealong",
      "copingsaw", "creeper", "crimpingtool", "crowbar", "distaff", "dovetailsaw", "drillpress", "ducttape", "edger", "electricaltape",
      "file", "fishingnet", "flatbar", "flatheadscrewdriver", "float", "floorjack", "flushcutsaw", "framinghammer", "gardenhose", "gluegun",
      "gouge", "hacksaw", "hammerdrill", "handsaw", "harpoon", "heatgun", "hedgetrimmer", "jack", "jackstands", "jointer",
      "jumpercables", "keyholesaw", "lathe", "lawnmower", "leafblower", "loom", "loppers", "lugwrench", "machete", "mattock",
      "maul", "micrometer", "monkeywrench", "multimeter", "nailgun", "nailpuller", "nailset", "needlenosepliers", "oilfilterwrench", "painterstape",
      "paintroller", "paintsprayer", "panelsaw", "phillipsscrewdriver", "pickaxe", "pipewrench", "planer", "plumbbob", "postholedigger", "powerdrill",
      "pruners", "pruningsaw", "prybar", "prytool", "pullsaw", "punch", "puttyknife", "rasp", "router", "sandpaper",
      "scythe", "sickle", "sledge", "sledgehammer", "socketwrench", "solderingiron", "spackle", "spade", "speedsquare", "spindle",
      "splittingwedge", "sprinkler", "square", "staplegun", "studfinder", "tackhammer", "tenonsaw", "tiller", "tinsnips", "tireiron",
      "torquewrench", "torx", "tracksaw", "trimpuller", "trowel", "utilityknife", "visegrips", "voltagetester", "weedwhacker", "welder",
      "wheelbarrow", "wirecutters", "wirenut", "wirestripper", "wirestrippers", "woodchisel", "wreckingbar", "xactoknife", "ziptie"
    ],
    [
      "adze", "auger", "beadingplane", "bevelgauge", "blockplane", "bolo", "brace", "bradawl", "broadaxe", "burnisher",
      "calipers", "canthook", "capechisel", "coldchisel", "combinationsquare", "compassplane", "compasssaw", "coping", "crosscutsaw", "dadoblade",
      "dao", "dibber", "dibble", "dividers", "doweljig", "dremel", "driftpin", "fid", "fishtape", "flarenutwrench",
      "fluxbrush", "foreplane", "framingsquare", "froe", "gimlet", "glasscutter", "grindingwheel", "hacksawblade", "handplane", "hawk",
      "holdfast", "hookandeye", "horihori", "inclinometer", "jackplane", "jointerplane", "katana", "kerf", "keris", "khukuri",
      "knurl", "kris", "kukri", "laserlevel", "linemanspliers", "lockingpliers", "magneticpickup", "markinggauge", "markingknife", "mortisechisel",
      "mortisegauge", "mouldingplane", "nibbler", "nutdriver", "oscillatingtool", "padsaw", "parang", "penknife", "pexto", "pinvise",
      "pipebender", "pipecutter", "pipethreader", "plane", "plasterershawk", "ploughplane", "plumbline", "poprivetgun", "pouncewheel", "punchanddie",
      "rabbetplane", "rivetgun", "rotarytool", "roundingplane", "routerplane", "sawset", "scraper", "scratchawl", "scribe", "scrubplane",
      "sextant", "shaper", "sharpeningstone", "shears", "shoulderplane", "slidingbevel", "smoothingplane", "spiritlevel", "trysquare", "waterlevel",
      "whetstone"
    ]
  ],
  // Name a piece of furniture
  84: [
    [
      "bed", "bench", "bookshelf", "cabinet", "chair", "closet", "couch", "desk", "dresser", "lamp",
      "mirror", "rug", "shelf", "stool", "table", "wardrobe"
    ],
    [
      "armchair", "futon", "loveseat", "nightstand", "ottoman", "recliner", "sectional"
    ],
    [
      "adirondackchair", "airmattress", "armoire", "barcart", "barstool", "bassinet", "beanbag", "bedframe", "blanketchest", "bookcase",
      "buffet", "bunkbed", "bureau", "canape", "canopy", "cardtable", "chaiselounge", "chandelier", "changingtable", "chesterfield",
      "chinacabinet", "coatrack", "coffeetable", "consoletable", "cot", "counterstool", "cradle", "credenza", "crib", "curiocabinet",
      "davenport", "daybed", "deckchair", "deskchair", "desklamp", "diaperpail", "diningtable", "displaycase", "divan", "endtable",
      "entertainmentcenter", "faintingcouch", "filecabinet", "filingcabinet", "floorlamp", "foldingchair", "foldingscreen", "foldingtable", "footrest", "footstool",
      "fourposterbed", "hammock", "hassock", "hatstand", "headboard", "highboy", "highchair", "hopechest", "hutch", "kitchentable",
      "lawnchair", "lowboy", "majlisseating", "manji", "mattress", "mediaconsole", "murphybed", "nightlight", "officechair", "pew",
      "picnictable", "platformbed", "playpen", "pouf", "rockingchair", "roomdivider", "sconce", "screen", "shoerack", "sideboard",
      "sidetable", "sleepingbag", "sleighbed", "sofabed", "tablelamp", "tallboy", "throne", "toychest", "trundlebed", "trunk",
      "tuffet", "tvstand", "umbrellastand", "vanity", "waterbed"
    ],
    [
      "banquette", "bergere", "bombechest", "bonheurdujour", "bowfront", "bracketclock", "buffetadeuxcorps", "bureauplat", "byobu", "cabrioleleg",
      "canterbury", "carverchair", "cassone", "cellaret", "chabudai", "chaiselongue", "chevalmirror", "chiffonier", "commode", "confidante",
      "console", "cornercupboard", "crickettable", "davenportdesk", "diwan", "duchessebrisee", "dumbwaiter", "etagere", "fallfrontdesk", "floorcushion",
      "gatelegtable", "girandole", "gueridon", "halltree", "harvesttable", "hoosiercabinet", "kang", "kneeholedesk", "kotatsu", "lazysusan",
      "lectern", "lowtable", "majlis", "mashrabiyascreen", "moroccanpouf", "morrischair", "nestingtable", "nestingtables", "oakdresser", "pedestaltable",
      "pembroketable", "piertable", "piesafe", "potcupboard", "priedieu", "rolltopdesk", "sabreleg", "safe", "schrank", "secretaire",
      "settle", "sewingtable", "shakerchair", "shakertable", "shoji", "sofatable", "tabouret", "takht", "tambourdesk", "tansu",
      "tatami", "teatable", "tilttoptable", "toletray", "trestletable", "zabuton"
    ]
  ],
  // Name a kitchen item
  85: [
    [
      "blender", "bottleopener", "bowl", "canopener", "cup", "cuttingboard", "dishwasher", "fork", "freezer", "glass",
      "knife", "measuringcup", "measuringspoons", "microwave", "oven", "pan", "plate", "pot", "refrigerator", "sink",
      "spoon", "stove", "strainer", "toaster"
    ],
    [
      "colander", "grater", "ladle", "peeler", "spatula", "tongs", "whisk"
    ],
    [
      "airfryer", "aluminumfoil", "applecorer", "apron", "avocadoslicer", "bainmarie", "bakingsheet", "balti", "bamboosteamer", "baster",
      "boxgrater", "breadknife", "broilerpan", "bundtpan", "butterknife", "cakepan", "carafe", "carvingknife", "casseroledish", "castironskillet",
      "champagneflute", "chefsknife", "cherrypitter", "claypot", "cleaver", "coaster", "coffeegrinder", "coffeemaker", "comal", "cookbook",
      "cookiecutter", "cookiesheet", "coolingrack", "corkscrew", "crepepan", "crockpot", "dishrack", "dishsoap", "dishtowel", "dolsot",
      "doubleboiler", "dutchoven", "eggslicer", "fishspatula", "foodprocessor", "frenchpress", "fryingpan", "funnel", "gamasot", "garlicpress",
      "griddle", "grillpan", "halfsheet", "handmixer", "honingsteel", "icecreamscoop", "idlisteamer", "immersionblender", "instantpot", "karahi",
      "kettle", "kimchirefrigerator", "kitchenscale", "kitchenshears", "knifeblock", "loafpan", "lunchbox", "madeleinepan", "mandoline", "meattenderizer",
      "meatthermometer", "melonballer", "microplane", "mixingbowl", "mixingspoon", "molcajete", "mortarandpestle", "muffintin", "mug", "napkins",
      "nutcracker", "omeletpan", "onggi", "ovenmitt", "paninipress", "papertowels", "parchmentpaper", "paringknife", "pastrybrush", "peppermill",
      "piedish", "pintglass", "pipingbag", "pitcher", "pizzacutter", "pizzapeel", "pizzastone", "placemat", "plasticwrap", "popoverpan",
      "potatomasher", "potholder", "pressurecooker", "quartersheet", "ramekin", "ricecooker", "ricer", "roastingpan", "rollingpin", "saj",
      "saladspinner", "saltshaker", "saucepan", "saucer", "scale", "servingspoon", "sharpener", "sheetpan", "shotglass", "sifter",
      "skillet", "skimmer", "slottedspoon", "slowcooker", "souffledish", "spicerack", "spiderstrainer", "sponge", "springformpan", "standmixer",
      "steakknife", "steamerbasket", "stockpot", "strawberryhuller", "tablecloth", "tandoor", "tartpan", "teacup", "teakettle", "teapot",
      "thermometer", "thermos", "timer", "tinfoil", "toasteroven", "trivet", "ttukbaegi", "tubepan", "tumbler", "tupperware",
      "turner", "waffleiron", "wafflemaker", "waterbottle", "waxpaper", "wineglass", "wineopener", "wok", "wokspatula", "woodenspoon",
      "zester"
    ],
    [
      "appampan", "aspicmold", "babkapan", "banneton", "benchscraper", "biscuitcutter", "boxtygriddle", "brazier", "breadproofingbasket", "butterchurn",
      "buttercurler", "butterdish", "canningjar", "canningrack", "caviarspoon", "cheeseknife", "cheeseplane", "cheeseslicer", "cheesewire", "chinois",
      "chitarra", "chocolatemold", "churn", "cloche", "cocotte", "cookiepress", "couscouspot", "crepespreader", "donabe", "doughhook",
      "doughscraper", "eggpoacher", "eggseparator", "eggtimer", "escargottongs", "fishscaler", "fonduefork", "fonduepot", "grapefruitknife", "grapefruitspoon",
      "gravyboat", "gravyseparator", "herbstripper", "icepick", "irishsodabreadgriddle", "jamfunnel", "jellybag", "juliennepeeler", "kugelhopfmold", "lemonreamer",
      "lobstercracker", "lobsterpick", "marrowspoon", "meatgrinder", "meathook", "meatmallet", "melonknife", "mezzaluna", "milkfrother", "mokapot",
      "mortar", "nutmeggrater", "offsetspatula", "oysterknife", "paellapan", "pastamachine", "pastapot", "pastaroller", "pastryblender", "pastrycutter",
      "pastrywheel", "piebird", "pieweights", "takoyakipan", "tamagoyakipan", "tortillapress"
    ]
  ],
  // Name a type of sandwich
  86: [
    [
      "baconsandwich", "blt", "cheeseburger", "cheesesteak", "chickensandwich", "clubsandwich", "eggsaladsandwich", "grilledcheese", "hamandcheese", "hamburger",
      "hamsandwich", "hoagie", "hotdog", "jellysandwich", "pbandj", "peanutbutterandjelly", "peanutbuttersandwich", "sub", "tunasandwich", "turkeyandcheese",
      "turkeysandwich"
    ],
    [
      "banhmi", "bolognasandwich", "cheeseandpicklesandwich", "coronationchickensandwich", "crabsaladsandwich", "creamcheesesandwich", "cubansandwich", "hamsaladsandwich", "meatloafsandwich", "montecristo",
      "mortadellasandwich", "mozzarellasandwich", "olivesandwich", "pepperonisandwich", "phillycheesesteak", "pimentocheesesandwich", "prosciuttosandwich", "reuben", "salamisandwich", "sausagesandwich",
      "schnitzelsandwich", "shrimpsaladsandwich", "smokedbrisketsandwich", "smokedsalmonsandwich", "smokedturkeysandwich", "steaksandwich"
    ],
    [
      "arepasandwich", "avocadotoastsandwich", "baconator", "baconbutty", "baconeggandcheese", "balikekmek", "bananasandwich", "bap", "barm", "bbqsandwich",
      "beyondburger", "bifana", "bigmac", "biscuitsandwich", "blaasandwich", "blackbeanburger", "bocadillo", "bomber", "breakfastroll", "breakfastsandwich",
      "brisketsandwich", "bun", "burger", "butty", "californiaburger", "capresesandwich", "cemita", "chickenfilletroll", "chickenparmesansub", "chickenparmsandwich",
      "chickensaladsandwich", "chipbutty", "cob", "cornedbeefsandwich", "crabroll", "crispsandwich", "croquemadame", "croquemonsieur", "cubano", "cucumbersandwich",
      "dagwood", "doner", "donersandwich", "doubledouble", "eggbanhmi", "eggmcmuffin", "eggsandwich", "elvissandwich", "falafelsandwich", "filetofish",
      "fingersandwich", "fischbrotchen", "fishsandwich", "fluffernutter", "francesinha", "frenchdip", "friedchickensandwich", "frikadellenbrotchen", "gardensandwich", "gilgeoritoast",
      "grinder", "gyro", "hamandcheesetoastie", "hero", "hummussandwich", "impossibleburger", "isaactoast", "italiansub", "jambonbeurre", "jamsandwich",
      "jucylucy", "juicylucy", "katsusando", "kebab", "koreaneggdropsandwich", "kumru", "leberkasesemmel", "lobsterroll", "marmitesandwich", "meatballsub",
      "medianoche", "mettbrotchen", "muffuletta", "mushroomswissburger", "nutellasandwich", "openfacedsandwich", "oysterpoboy", "pambazo", "panbagnat", "panini",
      "paninoallampredotto", "pastramisandwich", "patty", "pattymelt", "peanutbutterandbacon", "peanutbutterandhoney", "peanutbutterbanana", "pepito", "piadina", "ploughmans",
      "poboy", "porchettasandwich", "prego", "pulledporksandwich", "quarterpounder", "roastbeefsandwich", "rocket", "roll", "sandwich", "sanger",
      "sarnie", "sausageroll", "schiacciata", "serranito", "shawarma", "shrimppoboy", "slider", "sliders", "sloppyjoe", "smashburger",
      "smorgastarta", "souvlaki", "spicychickensandwich", "spuckie", "stottie", "teasandwich", "tomatosandwich", "torpedo", "torta", "tramezzino",
      "trapizzino", "tunamelt", "tunasalad", "turkeyclub", "vegemitesandwich", "veggieburger", "veggiesandwich", "wedge", "whopper", "wrap",
      "zeppelin"
    ],
    [
      "aloosandwich", "andabunkebab", "banhmichaca", "banhmithit", "bauru", "bikini", "bombaysandwich", "bunkebab", "choripan", "completo",
      "croque", "dabeli", "donerkebab", "falafelwrap", "fruitsando", "guabao", "kayatoast", "korokkepan", "lomito", "masalatoast",
      "menchikatsusando", "montadito", "otakotaksandwich", "pancontomate", "paneersandwich", "panino", "roujiamo", "sabichsandwich", "shengjianbao", "souvlakipita",
      "tamagosando", "vadapav", "yakisobapan"
    ]
  ],
  // Name a nut
  87: [
    [
      "almond", "cashew", "hazelnut", "macadamia", "peanut", "pecan", "pistachio", "walnut"
    ],
    [
      "brazilnut", "chestnut", "coconut", "pinenut"
    ],
    [
      "acorn", "almonds", "arecanut", "baru", "beechnut", "betelnut", "blackwalnut", "brazilnuts", "buckeye", "butternut",
      "chufa", "cobnut", "englishwalnut", "ginkgonut", "groundnut", "hickory", "hickorynut", "horsechestnut", "jordanalmonds", "kolanut",
      "lotusseed", "marconaalmond", "mixednuts", "monkeynut", "peanuts", "pignoli", "sheanut", "tigernut", "waterchestnut"
    ],
    [
      "barunut", "bitternuthickory", "bunyanut", "creamnut", "gingkonut", "gingkoseed", "heartnut", "incapeanut", "japanesewalnut", "kaurinut",
      "macadamiaintegrifolia", "manchurianwalnut", "marulanut", "mockernuthickory", "mongongonut", "monkeypot", "paradisenut", "pecanhickory", "pequi", "pignuthickory",
      "sachainchi", "sapucaianut", "shellbarkhickory", "watercaltrop"
    ]
  ],
  // Name a Japanese food
  88: [
    [
      "bento", "katsu", "misosoup", "odenstew", "okonomiyaki", "ramen", "rice", "sashimi", "soysauce", "sushi",
      "tempura", "teriyaki", "tofu", "udon", "wasabi"
    ],
    [
      "edamame", "gyoza", "mochi", "onigiri", "takoyaki", "tonkatsu", "yakitori"
    ],
    [
      "agedashitofu", "amaebi", "anago", "anmitsu", "anpan", "bentobox", "californiaroll", "castella", "champon", "chawanmushi",
      "chickenkatsu", "chirashi", "daifuku", "dango", "dashi", "donburi", "dorayaki", "dragonroll", "ebi", "eggsando",
      "ekiben", "fruitsando", "furikake", "futomaki", "gari", "gunkan", "gyudon", "hamachi", "hamburgsteak", "hibachi",
      "hijiki", "hiyashichuka", "hiyayakko", "hosomaki", "hotate", "ika", "ikura", "inari", "inarisushi", "japanesecheesecake",
      "japanesecurry", "japaneserice", "kaiseki", "kaisendon", "kakigori", "kani", "karaage", "katsucurry", "katsudon", "katsusando",
      "kewpie", "kinpiragobo", "kombu", "konbinisandwich", "korokke", "kushikatsu", "kushiyaki", "maguro", "maki", "manju",
      "matcha", "matchaicecream", "melonpan", "mirin", "misoramen", "mochiicecream", "monjayaki", "nabe", "natto", "nigiri",
      "nori", "nukazuke", "oden", "omurice", "onsentamago", "oyakodon", "panko", "philadelphiaroll", "pickledginger", "pocky",
      "ponzu", "rainbowroll", "robatayaki", "saba", "sake", "shabushabu", "shioramen", "shochu", "shoyuramen", "soba",
      "somen", "spicytunaroll", "stickyrice", "sukiyaki", "sushirice", "tai", "taiyaki", "tako", "takuan", "tamago",
      "tamagoyaki", "tekkadon", "temaki", "tempurabatter", "tendon", "teppanyaki", "tobiko", "tonkatsusauce", "tonkotsuramen", "toro",
      "tsukemen", "tsukemono", "tsukune", "umeboshi", "unadon", "unagi", "unagidon", "uni", "uramaki", "wagashi",
      "wakame", "yakiniku", "yakisoba", "yakisobapan", "yokan", "zarusoba"
    ],
    [
      "aemono", "aji", "ankake", "ankimo", "ayu", "basashi", "battera", "chankonabe", "chikuzenni", "chutoro",
      "curryudon", "ebifry", "engawa", "fugu", "gomaae", "gomokugohan", "goyachampuru", "gunkanmaki", "hakozushi", "hamo",
      "herringroe", "hijikisalad", "hirame", "hitsumabushi", "hoya", "iwashi", "kabayaki", "kakifry", "kamameshi", "kampachi",
      "kanpyomaki", "kappamaki", "karashi", "karasumi", "kasutera", "katsuo", "kayu", "kazunoko", "kinpira", "kiritanpo",
      "kitsuneudon", "konowata", "menchikatsu", "mentaiko", "mitsuba", "mizutaki", "motsunabe", "myoga", "namero", "narezushi",
      "nattomaki", "negitoro", "nikujaga", "nimono", "nuta", "ochazuke", "ohitashi", "ojiya", "okayu", "oshinkomaki",
      "oshizushi", "otoro", "rafute", "sanma", "sansho", "saraudon", "sasazushi", "sekihan", "shichimi", "shiokara",
      "shiraae", "shishamo", "shiso", "sokisoba", "sujiko", "sunomono", "tacorice", "takikomigohan", "tamagokakegohan", "tanukisoba",
      "tarako", "tataki", "tekkamaki", "temarisushi", "togarashi", "torotaku", "umeshiso", "warabimochi", "wasabileaf", "wasabizuke",
      "yuzukosho", "zenzai", "zosui"
    ]
  ],
  // Name a Mexican food
  89: [
    [
      "burrito", "carneasada", "chiliconqueso", "chimichanga", "churro", "empanada", "enchilada", "fajita", "guacamole", "nachos",
      "quesadilla", "queso", "refriedbeans", "rice", "salsa", "taco", "tamale", "tortaahogada", "tortilla"
    ],
    [
      "barbacoa", "birria", "carnitas", "elote", "mole", "picodegallo", "pozole", "tostada"
    ],
    [
      "aguafresca", "albondigas", "alegria", "alpastor", "arrozconleche", "arrozrojo", "arrozverde", "atole", "bajafishtaco", "beanandcheese",
      "birriatacos", "breakfastburrito", "breakfasttaco", "bunuelos", "burritobowl", "cabeza", "cajeta", "calabazaentacha", "caldodepollo", "caldoderes",
      "californiaburrito", "camote", "campechano", "capirotada", "cecina", "cemita", "chalupa", "chalupas", "chamoy", "champurrado",
      "cheesecrisp", "cheesygorditacrunch", "chilaquiles", "chilerelleno", "chilesennogada", "chilesrellenos", "chongoszamoranos", "chorizo", "churros", "cocada",
      "cochinitapibil", "concha", "consome", "corundas", "crispytacos", "crunchwrap", "cuernitos", "dorilocos", "dulcedeleche", "eloteasado",
      "empanadas", "empanadasdecajeta", "enchiladas", "enchiladassuizas", "enfrijoladas", "entomatadas", "esquites", "fajitas", "fishtaco", "flan",
      "flauta", "flautas", "frijolescharros", "frijolesdelaolla", "frijolesrefritos", "gordita", "gorditas", "gringa", "hardshelltaco", "helado",
      "horchata", "huarache", "huaraches", "huevosdivorciados", "huevosrancheros", "jamaica", "lengua", "machaca", "mangonada", "margarita",
      "menudo", "mexicanpizza", "mexicanrice", "mezcal", "michelada", "migas", "missionburrito", "molepoblano", "mollete", "molletes",
      "nieve", "orejas", "palanqueta", "paleta", "paloma", "pambacito", "pambazo", "pandemuerto", "pandulce", "pasteldetresleches",
      "pepitas", "platanosfritos", "polloasado", "polvorones", "pozoleblanco", "pozolerojo", "pozoleverde", "pulque", "quesabirria", "quesarito",
      "raspado", "rolledtacos", "roscadereyes", "shrimptaco", "sincronizada", "smotheredburrito", "softtaco", "sopaazteca", "sopadefideo", "sopapillas",
      "sope", "sopes", "streetcorn", "streettaco", "suadero", "tacopizza", "tacosalad", "tacosalpastor", "tacosdecanasta", "tacosdorados",
      "tajin", "tamal", "tamales", "tamalesoaxaquenos", "tamarindo", "taquito", "taquitos", "tepache", "tequila", "tinga",
      "tlacoyo", "tlayuda", "tlayudas", "torta", "tortas", "tortasahogadas", "tortillasoup", "tostilocos", "tresleches", "tripas",
      "uchepos", "volcan", "wetburrito"
    ],
    [
      "adobo", "aguachile", "ahuautle", "axayacatl", "barbacoadehoyo", "birriadechivo", "brazodeindio", "cabrito", "caldodepavo", "caldodesietemares",
      "caldotlalpeno", "carneseca", "cevicheestilosinaloa", "chaya", "chayatamales", "chayote", "chepil", "chileatole", "chileennogada", "chilesenescabeche",
      "cochinillo", "cochinita", "cochito", "codzitos", "cuitlacoche", "discada", "dzotobichay", "epazote", "escamoles", "flannapolitano",
      "flordecalabaza", "flordecalabazaquesadilla", "flordeizote", "frijolconpuerco", "frijolespuercos", "guaje", "gusanosdemaguey", "habanero", "hojasanta", "hormigaschicatanas",
      "huauzontle", "huitlacoche", "huitlacochequesadilla", "jumiles", "lechon", "lechonalhorno", "longanizadevalladolid", "machacaconhuevo", "manchamanteles", "memela",
      "memelas", "menudoblanco", "menudorojo", "molecoloradito", "molenegro", "moleverde", "molote", "mucbipollo", "nieves", "nopales",
      "nopalitos", "pandecazon", "panuchos", "papadzules", "papalo", "pavoenescabeche", "pescadozarandeado", "pib", "pipian", "pipicha",
      "pitahaya", "pocchuc", "quelites", "quesorelleno", "rajasconcrema", "rellenonegro", "romeritos", "salbutes", "sikilpak", "sopadelima",
      "sopadetortilla", "tacosarabes", "tacosdecabeza", "tacosdecamaron", "tacosdelengua", "tacosdepescado", "tacosdesuadero", "tacosdetripa", "tamalcolado", "tamalesdechaya",
      "tamaloaxaqueno", "tetela", "tikinxic", "tlacoyos", "treslechescake", "tuna", "vaporcitos", "verdolagas", "xcatik", "xnipec",
      "xoconostle"
    ]
  ],
  // Name an Italian dish
  90: [
    [
      "antipasto", "cannoli", "chickenalfredo", "chickenparmesan", "eggplantparmesan", "fettuccinealfredo", "focaccia", "garlicbread", "gnocchi", "lasagna",
      "meatballs", "panini", "pizza", "ravioli", "spaghetti", "tiramisu"
    ],
    [
      "bolognese", "bruschetta", "calzone", "capresesalad", "carbonara", "gelato", "minestrone", "risotto"
    ],
    [
      "affogato", "aglioeolio", "agnolotti", "amaretti", "amatriciana", "arancini", "arrabbiata", "baba", "bakedziti", "biscotti",
      "bisteccaallafiorentina", "bisteccafiorentina", "braciole", "bucatiniallamatriciana", "burrataandtomato", "cacciatore", "cacioepepe", "caesarsalad", "calamari", "calamarifritti",
      "cannelloni", "cannolisiciliani", "cantucci", "caprese", "carciofiallagiudia", "carpaccio", "cassata", "chickenmarsala", "chickenpiccata", "cotolettaallamilanese",
      "crostini", "frittata", "frittomisto", "gnocchiallasorrentina", "grandmapie", "insalatamista", "involtini", "lampredotto", "lasagnebolognese", "lasagneverdi",
      "linguinewithclams", "manicotti", "margheritapizza", "neapolitanpizza", "orecchietteallecimedirapa", "orecchietteconcimedirapa", "orecchiettewithsausageandbroccolirabe", "ossobuco", "ossobucoallamilanese", "pandoro",
      "panettone", "pannacotta", "panzanella", "pappaalpomodoro", "pappardellealcinghiale", "parmigiana", "pasta", "pastaallagricia", "pastaallanorma", "pastaalpesto",
      "pastaamatriciana", "pastaececi", "pastaefagioli", "pastafazool", "pastaprimavera", "pastaputtanesca", "pastiera", "penneallavodka", "pennearrabbiata", "pepperoniroll",
      "pesto", "pestogenovese", "piadina", "piccata", "piciallaglione", "pinsa", "pizzabianca", "polenta", "polpette", "porchetta",
      "primavera", "prosciuttoandmelon", "puttanesca", "ribollita", "rigatoniallacarbonara", "risottoaifunghi", "risottoallamilanese", "risottoalnerodiseppia", "romanapizza", "saltimbocca",
      "saltimboccaallaromana", "sausageandpeppers", "semifreddo", "sfogliatella", "shrimpscampi", "sicilianpizza", "spaghettiaglioeolio", "spaghettiallanerano", "spaghettiallevongole", "spaghettiallimone",
      "spaghettiandmeatballs", "spaghettibolognese", "spaghetticarbonara", "stracciatella", "stromboli", "stuffedshells", "suppli", "tagliatellealragu", "tortacaprese", "tortadellanonna",
      "tortellini", "tortellinienbrodo", "tortellinisoup", "trippaallafiorentina", "trofiealpesto", "vealmarsala", "vealparmesan", "vitellotonnato", "vongole", "weddingsoup",
      "zabaglione", "zeppole", "zuppatoscana"
    ],
    [
      "abbacchio", "agnolottidelplin", "anellettialforno", "arrosticini", "babanapoletano", "baccalaallavicentina", "baccalamantecato", "bagnacauda", "bagnet", "bigoli",
      "bigoliinsalsa", "bollitomisto", "bomboloni", "bottarga", "brasatoalbarolo", "bresaola", "brodetto", "busecca", "cacciucco", "canederli",
      "caponata", "cappelletti", "capponmagro", "casoncelli", "cassatasiciliana", "cassoeula", "cavatelli", "ciambotta", "cicchetti", "cicoriaripassata",
      "cimedirapa", "codaallavaccinara", "coniglioallacacciatora", "corzetti", "cotechino", "crostata", "culurgiones", "faina", "farinata", "farinatadiceci",
      "fegatoallaveneziana", "fioridizucca", "focacciagenovese", "fonduta", "frico", "frittatadispaghetti", "garganelli", "gnocchiallaromana", "guanciale", "gubana",
      "jota", "lardodicolonnata", "linguadivitello", "malloreddus", "mortadella", "mostarda", "mozzarellaincarrozza", "nduja", "orecchiette", "panelle",
      "panissa", "pansoti", "pappaalcinghiale", "pappaalnero", "parmigianadimelanzane", "passatelli", "pastaalforno", "pastaconlesarde", "pastancasciata", "pasticciotto",
      "peara", "pici", "pissaladiera", "polentaconcia", "polentaeosei", "porchettadiariccia", "porcini", "prosciuttodisandaniele", "puccia", "ragunapoletano",
      "rapini", "ricottainfornata", "risiebisi", "rosticciana", "sardeinsaor", "sartu", "seadas", "sfincione", "socca", "speckknodel",
      "strozzapreti", "tajarin", "tartufo", "testaroli", "timballo", "tortapasqualina", "trippaallaromana", "uovaaltartufo", "vitello", "zampone",
      "zuppainglese"
    ]
  ],
  // Name a Chinese or Asian dish
  91: [
    [
      "beefandbroccoli", "chowmein", "curry", "dandanmian", "dimsum", "dumplings", "eggdropsoup", "eggroll", "friedrice", "generaltsoschicken",
      "hotpot", "kungpaochicken", "lomein", "mapotofu", "orangechicken", "pekingduck", "ramen", "sesamechicken", "springroll", "sushi",
      "sweetandsourpork", "tandoorichicken", "tikkamasala", "wontonsoup"
    ],
    [
      "banhmi", "bibimbap", "bulgogi", "butterchicken", "kimchi", "mandu", "naan", "padthai", "pho", "samosa"
    ],
    [
      "adobo", "andongjjimdak", "bakkutteh", "banhxeo", "bao", "baobuns", "baozi", "beggarschicken", "biangbiangnoodles", "bibimnaengmyeon",
      "bindaetteok", "biryani", "blackbeansauce", "boiledfish", "bokkeumbap", "bosseotjeon", "bubbletea", "budaejjigae", "bulgogideopbap", "bunbohue",
      "buncha", "caolau", "chaat", "chanamasala", "charkwayteow", "charsiu", "charsiubao", "cheungfun", "chickentikkamasala", "chilicrab",
      "chongqingnoodles", "chopsuey", "chowfun", "chungmugimbap", "comtam", "congee", "congyoubing", "crabrangoon", "crossingthebridgenoodles", "dakbokkeumtang",
      "dal", "dalmakhani", "dandannoodles", "doenjangjjigae", "donggeurangttaeng", "dongpopork", "dosa", "douhua", "drunkenchicken", "drunkenshrimp",
      "drypot", "dubujorim", "dubukimchi", "dwaejigukbap", "eggfooyoung", "eggrolls", "eggtart", "eomuk", "fishfragranteggplant", "fishfragrantpork",
      "gadogado", "galbi", "galbijjim", "galbitang", "gamjajeon", "gamjatang", "ganjanggejang", "garliceggplant", "goicuon", "gomtang",
      "greencurry", "guotie", "gyeranjjim", "gyeranmari", "gyeranppang", "haejangguk", "hainanesechickenrice", "halohalo", "hargow", "hobakjeon",
      "hoe", "hoppang", "hotandsoursoup", "idli", "injeolmi", "janchiguksu", "japchae", "jeyukbokkeum", "jianbing", "jiaozi",
      "jook", "jumeokbap", "karekare", "katsucurry", "khaopad", "khaosoi", "kimchifriedrice", "kimchijjigae", "kkwabaegi", "kongguksu",
      "kongnamulgukbap", "koreanfriedchicken", "korma", "lagalbi", "laksa", "lanzhoubeefnoodles", "larb", "lechon", "liangpi", "lionsheadmeatballs",
      "lumpia", "makguksu", "malatang", "malaxiangguo", "mangopudding", "mangostickyrice", "mantou", "mapoeggplant", "massamancurry", "mayakgimbap",
      "miegoreng", "miquang", "miyeokguk", "mooncake", "mooshupork", "mulhoe", "mulnaengmyeon", "nakjibokkeum", "nasigoreng", "nasilemak",
      "ojingeobokkeum", "ojingeodeopbap", "okonomiyaki", "padkrapao", "padseeew", "pakora", "palakpaneer", "panangcurry", "pancit", "panipuri",
      "paratha", "pavbhaji", "phobo", "potstickers", "redbeansoup", "redbraisedpork", "redcurry", "rendang", "roastduck", "roastpork",
      "roganjosh", "roticanai", "roujiamo", "saagpaneer", "saltandpeppersquid", "samgyeopsal", "samgyetang", "sannakji", "satay", "scallionpancake",
      "scallionpancakes", "seolleongtang", "shengjianbao", "shuizhuyu", "sichuanhotpot", "sinigang", "sisig", "siumai", "somtam", "songpyeon",
      "sotteoksotteok", "soymilk", "springrolls", "squirrelfish", "steamedbuns", "sundaeguk", "sundubujjigae", "sweetandsourchicken", "sweetandsourfish", "tandoori",
      "tangsuyuk", "tangyuan", "teaegg", "teaeggs", "tofupudding", "tomkhagai", "tomyum", "tonkatsu", "tteokbokki", "tteokgalbi",
      "tteokguk", "tteokkochi", "turnipcake", "twicecookedpork", "vada", "vadapav", "vindaloo", "westlakefish", "whitecutchicken", "wontons",
      "xiaolongbao", "yakgwa", "yakisoba", "yangnyeomgejang", "yellowcurry", "youtiao", "yukgaejang", "yukhoe", "yukjeon", "yuxiangeggplant",
      "yuxiangshreddedpork", "zhajiangmian", "zongzi"
    ],
    [
      "almondtea", "altang", "antsclimbingatree", "ayampenyet", "babaofan", "baekkimchi", "baekseolgi", "bangbangchicken", "banmian", "baramtteok",
      "beefchowfun", "beefnoodlesoup", "beefrendang", "birdsnestsoup", "blackpeppercrab", "blacksesameroll", "boiledfishinchili", "bossamkimchi", "bozaifan", "braisedporkbelly",
      "braisedporkrice", "bubblemilktea", "buchukimchi", "buddhajumpsoverthewall", "bugeoguk", "cantoneseroastgoose", "centuryegg", "chapssaltteok", "cheecheongfun", "cheongfun",
      "cheonggukjangjjigae", "cheongpomuk", "chillicrab", "chonggakkimchi", "chongqingchicken", "choudoufu", "chueotang", "claypot", "claypotrice", "curryfishballs",
      "dakjuk", "daoxiaomian", "dasik", "donganchicken", "dongchimi", "dorajimuchim", "dotorimuk", "doubleskinmilk", "dryfriedgreenbeans", "efunoodles",
      "eggwaffle", "eighttreasurerice", "eomandu", "fourjoymeatballs", "fuqifeipian", "gaidaanjai", "gamjajorim", "ganbiansijidou", "gangjeong", "garaetteok",
      "gatkimchi", "geotjeori", "gimbap", "gingermilkcurd", "gingerscallionlobster", "gogimandu", "gondrebap", "gongbao", "gosarinamul", "gotgamssam",
      "guabao", "guilinggao", "gujeolpan", "gyeranbap", "gyeranjangjorim", "haemulpajeon", "handpullednoodles", "hobakjuk", "hofun", "hokkienmee",
      "hongshaorou", "hotteok", "huiguorou", "hwajeon", "jangajji", "jangjorim", "jatjuk", "jeolpyeon", "jeonbokjuk", "jeungpyeon",
      "jinmichaebokkeum", "jjajangmyeon", "kayapandancake", "kayatoast", "kimchimandu", "kkakdugi", "kkorigomtang", "kkultteok", "kongbijijjigae", "kongjang",
      "kongnamulbap", "kongnamulmuchim", "koushuiji", "kushikatsu", "laing", "lamian", "lapcheong", "laziji", "lionhead", "lobakgo",
      "lomaigai", "lumpiangshanghai", "luosifen", "luroufan", "maejakgwa", "maeuntang", "mangoshavedice", "mayishangshu", "memilmuk", "miljeonbyeong",
      "miso", "miyeokmuchim", "monjayaki", "mujigaetteok", "musaengchae", "myeolchibokkeum", "nabakkimchi", "naengmyeon", "nasicampur", "nasipadang",
      "nasiuduk", "natto", "neobiani", "nurungji", "ogokbap", "oilsplashednoodles", "oimuchim", "oisobagi", "ojingeochaemuchim", "oysteromelet",
      "oysteromelette", "oystervermicelli", "paihuanggua", "pakimchi", "pancitpalabok", "patjuk", "pinakbet", "pineapplebun", "popcornchicken", "pyeonsu",
      "qishannoodles", "redcookedpork", "rotiprata", "salivachicken", "saltbakedchicken", "saltcrispychicken", "sanbeiji", "scallionpancakeroll", "sesamesoup", "sharkfinsoup",
      "shavedice", "sigeumchinamul", "singaporenoodles", "sinseollo", "siraeginamul", "sirutteok", "siumei", "siuyuk", "smashedcucumber", "soysaucechicken",
      "soysauceegg", "ssaljuk", "steamedfish", "stinkytofu", "sukjunamul", "taiwanesesausage", "takoyaki", "tangpyeongchae", "tarakjuk", "teasmokedduck",
      "threecupchicken", "tigerskinpeppers", "tongsui", "tonkotsu", "tsukemono", "tteokmanduguk", "turtlejelly", "ueongjorim", "walnutsoup", "wontonnoodles",
      "yakitori", "yaksik", "yangroupaomo", "yeolmukimchi", "yeongeunjorim", "yeongyangbap", "yeungchowfriedrice", "yimein", "youpomian", "yugwa",
      "yulran", "yuxiang"
    ]
  ],
  // Name a sauce or condiment
  92: [
    [
      "a1", "bagoongalamang", "bagoongisda", "bagoongmonamon", "bagoongterong", "bbqsauce", "buffalosauce", "butter", "honey", "hotsauce",
      "jam", "jelly", "ketchup", "maplesyrup", "mayonnaise", "mustard", "oliveoil", "peanutbutter", "pepper", "ranch",
      "relish", "saladdressing", "salsa", "salt", "sinamak", "soysauce", "steaksauce", "sugar", "syrup", "tartarsauce",
      "toyomansi", "vinegar"
    ],
    [
      "dijonmustard", "honeymustard", "sriracha", "teriyakisauce", "worcestershiresauce"
    ],
    [
      "adobo", "aekjeot", "agave", "agavenectar", "aioli", "alfredo", "alfredosauce", "amchurchutney", "anchovypaste", "applecidervinegar",
      "applesauce", "arrabbiata", "babaganoush", "bagoong", "bagoongbalayan", "bagoonghipon", "bagoongsisi", "ballymaloerelish", "balsamicglaze", "balsamicvinegar",
      "bearnaise", "bechamel", "belacan", "berbere", "bluecheesedressing", "bolognese", "bovril", "branstonpickle", "browngravy", "brownsugar",
      "bulgogimarinade", "caesardressing", "cajunseasoning", "capers", "caramelsauce", "chimichurri", "chocolatesyrup", "chogochujang", "cholula", "chutney",
      "cinnamonsugar", "cocktailsauce", "coolwhip", "cornsyrup", "cranberrysauce", "crystalhotsauce", "doenjang", "dukes", "enchiladasauce", "englishmustard",
      "espagnole", "fishsauce", "franksredhot", "garlicaioli", "garlicsalt", "germanmustard", "gochujang", "goldensyrup", "gravy", "guacamole",
      "harissa", "heinz", "hellmanns", "hoisinsauce", "hollandaise", "horseradish", "hotfudge", "hothoney", "hummus", "irishcurrysauce",
      "italiandressing", "kecapasin", "kewpie", "kimchi", "kimchisauce", "koreanbarbecuesauce", "lemonpepper", "louisianahotsauce", "maltvinegar", "mangochutney",
      "marinara", "marmite", "mintjelly", "mintsauce", "miraclewhip", "miso", "molasses", "mole", "nachocheese", "namjimjaew",
      "namplaprik", "namprikpao", "nutella", "oldbay", "olives", "oystersauce", "patis", "pesto", "piccalilli", "pickledonions",
      "picklerelish", "pickles", "picodegallo", "pizzasauce", "plumsauce", "powderedsugar", "priknampla", "puttanesca", "queso", "rawsugar",
      "redwinevinegar", "remoulade", "ricevinegar", "russiandressing", "salsaverde", "sambal", "sambaloelek", "sambalterasi", "sauerkraut", "seasalt",
      "seasonedsalt", "sherryvinegar", "skhug", "sourcream", "spicybrownmustard", "sprinkles", "ssamjang", "suka", "sundriedtomatopaste", "sweetbabyrays",
      "sweetchilisauce", "sweetrelish", "tabasco", "tacosauce", "tacoseasoning", "tahini", "tapatio", "texaspete", "thousandisland", "tomatopaste",
      "tomatosauce", "toyo", "treacle", "tzatziki", "valentina", "vegemite", "veloute", "vinaigrette", "vodkasauce", "wasabi",
      "whippedcream", "whitevinegar", "wholegrainmustard", "yangnyeomsauce", "yellowmustard"
    ],
    [
      "achaar", "achiotepaste", "adjika", "agrodolce", "ajiamarillo", "ajidegallina", "ajika", "ajiverde", "ajvar", "allioli",
      "amazu", "amba", "amchur", "anchovysauce", "atchara", "bagnacauda", "bagoongfriedrice", "bagoongguisado", "balachaung", "bananaketchup",
      "bangbangsauce", "barbecue", "beanpaste", "blackbeansauce", "bonitoflakes", "bordelaise", "brownsauce", "burgersauce", "campcoffee", "chermoula",
      "chilicrisp", "chilioil", "chilipaste", "chimichurrirojo", "chinkiangvinegar", "chipotlesauce", "choganjang", "chowchow", "cranberryrelish", "crema",
      "cumberlandsauce", "currypaste", "currysauce", "dashi", "demiglace", "douban", "doubanjiang", "ducksauce", "dukkah", "dulcedeleche",
      "epis", "fermentedblackbeans", "fishpaste", "frysauce", "furikake", "ganjang", "garammasala", "garum", "gingerpaste", "glace",
      "gochugaru", "gochujangmayo", "gomadare", "gomashio", "greengoddess", "gremolata", "gribiche", "gukganjang", "harissapaste", "hoisin",
      "horseradishcream", "hotmustard", "jalapenojelly", "jerksauce", "jinganjang", "jus", "karashi", "katsuobushi", "kecapmanis", "kecapsambal",
      "kewpiemayo", "kkanariaekjeot", "koji", "kosho", "laoganma", "lemoncurd", "lingonberryjam", "liquidsmoke", "makjang", "malasauce",
      "mangopickle", "mintchutney", "mirin", "mojo", "mojocriollo", "mojorojo", "mojoverde", "molenegro", "molepoblano", "moleverde",
      "mornay", "mostarda", "muhammara", "mumbosauce", "namjim", "nampla", "namprik", "nuoccham", "nuocmam", "okonomiyakisauce",
      "orangemarmalade", "peanutsauce", "perillaoil", "periperi", "pipian", "piripiri", "ponzu", "ponzushoyu", "raita", "recado",
      "recaito", "romesco", "sake", "salsamacha", "salsaroja", "sambalbelacan", "sambalkecap", "sambalmatah", "sataysauce", "satsebeli",
      "sawsawan", "sesameoil", "shacha", "shito", "skordalia", "sofrito", "suyaspice", "tamarindchutney", "tarator", "tare",
      "tianmianjiang", "tikkasauce", "tkemali", "tonkatsusauce", "toum", "yaji", "yakinikusauce", "yakisobasauce", "yangjoganjang", "yuzukosho",
      "zhoug", "zhug"
    ]
  ],
  // Name a coffee or tea drink
  93: [
    [
      "americano", "blacktea", "caffefreddo", "cappuccino", "chamomile", "coffee", "decaf", "espresso", "greentea", "herbaltea",
      "hotchocolate", "ibrikcoffee", "icedcoffee", "icedtea", "latte", "macchiato", "mocha", "pepperminttea", "sweettea", "tea"
    ],
    [
      "chai", "coldbrew", "cortado", "earlgrey", "flatwhite", "irishbreakfasttea", "matcha"
    ],
    [
      "aeropress", "affogato", "americanomisto", "arnoldpalmer", "assam", "babyccino", "bancha", "bandung", "blackeye", "boba",
      "breve", "brownsugarmilktea", "bubbletea", "bulletproofcoffee", "butterflypeatea", "buttertea", "cafeaulait", "cafebombon", "cafecito", "cafeconleche",
      "cafecubano", "cafemocha", "cafezinho", "cafezinhobrasileiro", "caphesuada", "caramelmacchiato", "cascara", "ceylon", "chailatte", "chrysanthemumtea",
      "colada", "colddrip", "cornsilktea", "cortadito", "cubancoffee", "dahongpao", "darjeeling", "deadeye", "dirtychai", "doppio",
      "dragonwell", "dripcoffee", "dunggullecha", "eggcoffee", "eggnoglatte", "englishbreakfast", "espressotonic", "frappe", "frappuccino", "frenchpresscoffee",
      "gamipcha", "genmaicha", "gibraltar", "gingerbreadlatte", "goldenmilk", "greekcoffee", "guayusa", "gunpowder", "gyokuro", "halfandhalf",
      "hibiscustea", "hojicha", "hojichalatte", "honeytea", "hongkongmilktea", "horchata", "hotcider", "hyeonmicha", "icedamericano", "icedlatte",
      "icedmatcha", "instantcoffee", "irishbreakfast", "irishcoffee", "japaneseicedtea", "jasminemilktea", "jasminetea", "karkade", "keemun", "ketocoffee",
      "kombucha", "kukicha", "kyotostyle", "lapsangsouchong", "lavendertea", "lemongingertea", "lemontea", "londonfog", "longblack", "longislandicedtea",
      "longjing", "lungo", "magic", "marron", "masalachai", "matchalatte", "mate", "memilcha", "milktea", "minttea",
      "misto", "mokapotcoffee", "moroccanminttea", "mugicha", "mulledcider", "nitrocoldbrew", "omijacha", "oolong", "oolongtea", "orangepekoe",
      "peppermintmocha", "percolatorcoffee", "perico", "piccolo", "pourover", "psl", "puerh", "pumpkinspicelatte", "puppuccino", "qishr",
      "redeye", "ristretto", "rooibos", "rosetea", "russiancaravan", "salep", "saltedcaramelmocha", "sencha", "shakerato", "shortblack",
      "silverneedle", "siphoncoffee", "southernsweettea", "ssanghwacha", "suntea", "taromilktea", "tehtarik", "terere", "thaiicedtea", "thaitea",
      "tieguanyin", "tinto", "tisane", "turkishcoffee", "turkishtea", "turmericlatte", "vanillalatte", "vietnamesecoffee", "vietnameseicedcoffee", "wassail",
      "whitemocha", "whitepeony", "whitetea", "yerbamate", "yuanyang", "yuenyeung"
    ],
    [
      "abatanado", "affogatoalcaffe", "aguadejamaica", "atole", "bajigur", "bandrek", "beraskencur", "bica", "bicerin", "boost",
      "boricha", "bournvita", "cafecomcheirinho", "cafeconhielo", "cafecortado", "cafedeltiempo", "cafedeolla", "cafefrappe", "cafemanchado", "cafesolo",
      "cafesombra", "cafetacon", "caffeamericano", "caffecorretto", "caffecrema", "caffediginseng", "caffedorzo", "caffehag", "caffeleccese", "caffeshakerato",
      "carajillo", "carioca", "cezve", "champurrado", "chichamorada", "complan", "corntea", "daechucha", "dalgonacoffee", "dolcelatte",
      "einspanner", "elliniko", "eskopisusu", "estehmanis", "estehtawar", "freddocappuccino", "freddoespresso", "galao", "garoto", "gyeolmyeongjacha",
      "honeybushtea", "horlicks", "hotmilo", "ibrik", "insamcha", "jamu", "kayatoastset", "kopi", "kopic", "kopiguyou",
      "kopikosong", "kopiluwak", "kopio", "kopipeng", "kopisi", "kopisusu", "kopitubruk", "koreancoffeemix", "lecheyleche", "maesilcha",
      "marocchino", "matecocido", "maximcoffee", "mazagran", "meiadeleite", "milodinosaur", "milogodzilla", "mixcoffee", "nokcha", "oksusucha",
      "omijatea", "ovaltine", "pingado", "pozol", "rooiboslatte", "saenggangcha", "sekoteng", "sobacha", "sungnyung", "tascalate",
      "tehc", "tehhalia", "teho", "tehoais", "tehobeng", "tehsi", "tehtalua", "tehtarikmadu", "tejate", "wedangjahe",
      "wedangronde", "wedanguwuh", "yujacha", "yujatea"
    ]
  ],
  // Name a dessert
  94: [
    [
      "applepie", "brownies", "cake", "candy", "cheesecake", "chocolate", "cinnamonroll", "cobbler", "cookies", "cupcake",
      "donut", "fudge", "icecream", "milkshake", "pastry", "pie", "pudding", "sundae"
    ],
    [
      "cannoli", "cremebrulee", "custard", "flan", "mochi", "tiramisu"
    ],
    [
      "alfajores", "angelfoodcake", "applecrisp", "applecrumble", "appleturnover", "babaaurhum", "bakedalaska", "baklava", "bananacreampie", "bananapudding",
      "bananasplit", "barfi", "barmbrack", "basbousa", "beignets", "belgianwaffle", "berrycrumble", "bibingka", "blackberrycobbler", "blackforestcake",
      "blueberrypie", "bonbons", "bostoncreampie", "breadpudding", "brigadeiro", "brittle", "bundtcake", "butterscotchpudding", "candyapple", "canele",
      "caramelapple", "carrageenmosspudding", "carrotcake", "cassata", "chapssaltteok", "cherrypie", "chocolatecake", "chocolatecreampie", "chocolatemousse", "chocolatepudding",
      "chocopie", "churroicecream", "churros", "clafoutis", "coconutcreampie", "coffeecake", "creamhorn", "creampuff", "crepe", "crepessuzette",
      "croquembouche", "dalgona", "dorayaki", "dulcedeleche", "eclair", "falooda", "fifteens", "financier", "float", "frenchtoast",
      "frieddough", "friedicecream", "froyo", "frozenyogurt", "fudgecake", "fudgesicle", "funnelcake", "galaktoboureko", "gelato", "genoise",
      "germanchocolatecake", "gooeybuttercake", "guinnesschocolatecake", "gulabjamun", "halohalo", "halva", "halwa", "hodugwaja", "hotfudgesundae", "hotmilkcake",
      "icecreamcake", "icecreamsandwich", "injeolmibingsu", "irishapplecake", "irishappletart", "irishbreadandbutterpudding", "irishbrownbreadicecream", "irishcoffeecake", "irishcreamcheesecake", "irishoatbiscuits",
      "irishrhubarbcrumble", "irishtrifle", "irishwhiskeycake", "italianice", "jalebi", "kanafeh", "kataifi", "keylimepie", "kheer", "kkwabaegi",
      "knafeh", "kouignamann", "kourabiedes", "kulfi", "kunafa", "kunefe", "ladoo", "lecheflan", "lemoncake", "lemonmeringuepie",
      "lokum", "loukoum", "loukoumades", "macaron", "madeleine", "malasadas", "malt", "mangobingsu", "mangostickyrice", "melomakarona",
      "millefeuille", "mishtidoi", "mochiicecream", "moltenchocolatecake", "mousse", "mudpie", "napoleon", "operacake", "pancakes", "pannacotta",
      "parfait", "parisbrest", "payasam", "peachcobbler", "peachcrisp", "peanutbrittle", "pecanpie", "pishmaniye", "popsicle", "portercake",
      "poundcake", "profiteroles", "pumpkinpie", "rasgulla", "rasmalai", "redvelvetcake", "religieuse", "revani", "ricekrispietreat", "ricepudding",
      "rootbeerfloat", "sahlab", "sainthonore", "sandesh", "sfogliatella", "shavedice", "sherbet", "shooflypie", "smores", "snowcone",
      "sorbet", "souffle", "strawberryshortcake", "stroopwafel", "sutlac", "sweetpotatopie", "taffy", "taiyaki", "tapiocapudding", "tarteaucitron",
      "tartetatin", "toffee", "tresleches", "trifle", "truffles", "tulumba", "turkishdelight", "turon", "ummali", "vanillacake",
      "waffle", "yellowman", "zabaglione", "zeppole"
    ],
    [
      "affogato", "alfajor", "anmitsu", "anzacbiscuit", "apfelstrudel", "applestrudel", "arcticroll", "arrozdoce", "baekseolgi", "bakewelltart",
      "bamyanggaeng", "banoffeepie", "beijinho", "berliner", "bienenstich", "bingsu", "blackbun", "blancmange", "breadandbutterpudding", "bubbleandsqueak",
      "bubblewaffle", "bukkumi", "bungeoppang", "butterkuchen", "butterscotchtart", "cabinetpudding", "castella", "charlotterusse", "chocolatefondant", "chocolatelavacake",
      "christmaspudding", "clootiedumpling", "cranachan", "cremacatalana", "crepes", "cullenskink", "custardtart", "daifuku", "dango", "dasik",
      "dobostorte", "doubleskinmilk", "douhua", "dundeecake", "duteoptteok", "eggtart", "esterhazytorte", "etonmess", "fairycake", "fantacake",
      "figcake", "figgypudding", "flancake", "flapjack", "flummery", "fondantfancy", "fool", "frankfurterkranz", "frogcake", "gangjeong",
      "garashcake", "germknodel", "ghevar", "gooseberryfool", "gotgamssam", "gyeongdan", "gypsytart", "hastypudding", "hevvacake", "hotteok",
      "hwachae", "hwajeon", "injeolmi", "jamrolypoly", "jelly", "jellyandicecream", "jeolpyeon", "jeungpyeon", "jiandui", "kaiserschmarrn",
      "kakigori", "kasekuchen", "kkultteok", "knickerbockerglory", "krapfen", "lamington", "lardycake", "lebkuchen", "lemondrizzlecake", "lemonposset",
      "lemontart", "linzertorte", "maejakgwa", "magiccake", "manchestertart", "mangopudding", "marillenknodel", "marzipan", "matchaicecream", "mazamorra",
      "mikadocake", "mimosacake", "mincepie", "mississippimudpie", "montblanc", "mooncake", "moraviansugarcake", "mujigaetteok", "neapolitan", "omijahwachae",
      "palatschinken", "pasteldenata", "patbingsu", "pavlova", "peachmelba", "pearbellehelene", "pfannkuchen", "pfeffernusse", "pineapplecake", "plumpudding",
      "posset", "printen", "punschkrapfen", "purin", "queenofpuddings", "queijada", "redbeansoup", "rhubarbcrumble", "rolypoly", "sachertorte",
      "sago", "salzburgernockerl", "schwarzwalderkirschtorte", "scone", "sesameballs", "sherrytrifle", "sirutteok", "songpyeon", "spekulatius", "spotteddick",
      "ssuktteok", "stickytoffeepudding", "stollen", "streuselkuchen", "subakhwachae", "summerpudding", "syllabub", "syrupsponge", "tanghulu", "tangyuan",
      "tipsycake", "toadinthehole", "tofupudding", "tongsui", "topfenstrudel", "treacletart", "tteok", "victoriasponge", "wagashi", "welshcake",
      "wimbledoncake", "yakgwa", "yaksik", "yeot", "yokan", "yugwa", "yulelog", "yulran", "zuppainglese"
    ]
  ],
  // Name an athlete
  95: [
    [
      "baberuth", "cristianoronaldo", "derekjeter", "kobebryant", "lebronjames", "lionelmessi", "maradona", "michaeljordan", "michaelphelps", "miketyson",
      "muhammadali", "neymar", "pele", "peytonmanning", "rogerfederer", "serenawilliams", "shaquilleoneal", "simonebiles", "stephencurry", "tigerwoods",
      "tombrady", "usainbolt", "waynegretzky"
    ],
    [
      "aaronjudge", "brianodriscoll", "conormcgregor", "floydmayweather", "katietaylor", "lewishamilton", "mannypacquiao", "msdhoni", "naomiosaka", "novakdjokovic",
      "patrickmahomes", "rafaelnadal", "robbiekeane", "sachintendulkar", "shoheiohtani", "viratkohli"
    ],
    [
      "aarondonald", "aarongillane", "aaronrodgers", "abbywambach", "adamidah", "ahnjunghwan", "aidanoshea", "aidanwalsh", "aifrickeogh", "aishlingmoloney",
      "alainprost", "alanshearer", "albertpujols", "alexanderisak", "alexmorgan", "alexrodriguez", "alissonbecker", "alleniverson", "allysonfelix", "alyraisman",
      "amberbarrett", "amybroadhurst", "anbyeonghun", "andersonsilva", "andreagassi", "andresiniesta", "andrethegiant", "andrewporter", "andrewtrimble", "andylee",
      "andymoran", "andymurray", "annageary", "anseyoung", "anthonygordon", "anthonyjoshua", "aoifeorourke", "apoloohno", "arnoldpalmer", "arthurashe",
      "ashleycole", "ashlingthompson", "austingleeson", "ayrtonsenna", "baejunho", "baekhana", "bangsoohyun", "barrybonds", "barrymcclements", "barrymcguigan",
      "barrysanders", "benhogan", "bernardbrogan", "bernarddunne", "bernardosilva", "bertramallen", "billiejeanking", "billrussell", "bjornborg", "bobgibson",
      "brendancummins", "brettfavre", "brianfenton", "brianhoward", "briegecorkery", "brunofernandes", "bukayosaka", "bundeeaki", "caelandoris", "caelebdressel",
      "calripkenjr", "caoimhinkelleher", "carlframpton", "carllewis", "carlosalcaraz", "cathaldoyle", "catherinamckiernan", "cescfabregas", "chaeyoojung", "chajunhwan",
      "changhyejin", "charlesbarkley", "charleswoodson", "chiedozieogbene", "choguesung", "chohyunwoo", "choiinjeong", "choijiman", "choikyungju", "chosohyun",
      "chrisevert", "chrispaul", "chuningee", "cianhealy", "cianlynch", "cianoconnor", "ciaramageean", "ciarankilkenny", "claudemakelele", "claytonkershaw",
      "colepalmer", "colmcooper", "conocallaghan", "conormurray", "corastaunton", "craigcasey", "dairelynch", "daleearnhardt", "damienduff", "danicapatrick",
      "danielwiffen", "danmarino", "danshanahan", "dansheehan", "darraghkenny", "darrenclarke", "darrenrandolph", "darrensutherland", "davidbeckham", "davidclifford",
      "davidgillick", "davidortiz", "davidreidy", "davidwallace", "davyfitzgerald", "deanrock", "declanosullivan", "declanrice", "deionsanders", "deniseosullivan",
      "denisirwin", "denisleamy", "dennisbergkamp", "dennisrodman", "dervalorourke", "devintoner", "diarmuidbyrnes", "diarmuidconnolly", "didierdrogba", "dirknowitzki",
      "djcarey", "donnchaocallaghan", "drewbrees", "dwyanewade", "eamonncoghlan", "eddiebrennan", "edenhazard", "ederson", "eimearlambe", "elimanning",
      "eliudkipchoge", "ellenwalshe", "emilyhegarty", "emmittsmith", "eoinkelly", "ericcantona", "erlinghaaland", "evanferguson", "faithkipyegon", "fergusmcfadden",
      "fernandoalonso", "fernandotorres", "finlaybealham", "fintanmccarthy", "fionamurtagh", "fionnualamccormack", "florencegriffithjoyner", "franklampard", "franzbeckenbauer", "gabbydouglas",
      "gabrieldossen", "garethbale", "garryringrose", "garyodonovan", "garyplayer", "gavinbazunu", "gearoidhegarty", "gemmaoconnor", "geordanmurphy", "georgeforeman",
      "georgesstpierre", "giannisantetokounmpo", "glennwhelan", "gordondarcy", "graememcdowell", "gubongil", "hailegebrselassie", "hankaaron", "harrykane", "heikeholstein",
      "henryshefflin", "hugokeenan", "hulkhogan", "hwanginbeom", "hwangsunhong", "hwangsunwoo", "hwanguijo", "hyunjunghwa", "iainhenderson", "ianmadigan",
      "ianwright", "imdonghyun", "imsungjae", "jackconan", "jackcrowley", "jackdempsey", "jackiejoynerkersee", "jackierobinson", "jackiestewart", "jacknicklaus",
      "jacobstockdale", "jamesharden", "jameslowe", "jamesmccarthy", "jamesmcclean", "jamesryan", "jamieheaslip", "jamievardy", "jamisongibsonpark", "janniksinner",
      "jasonquigley", "jeffgordon", "jeffhendrick", "jeonhunyoung", "jeonjihee", "jerryrice", "jesseowens", "jessicakurten", "jimbrown", "jimmiejohnson",
      "jimmyconnors", "jimstynes", "jisoyun", "jjwatt", "joebrolly", "joecanning", "joedimaggio", "joefrazier", "joelouis", "joemontana",
      "joeward", "joeycarbery", "johancruyff", "johncena", "johncooney", "johnegan", "johnelway", "johnjoenevin", "johnmcenroe", "johnmullane",
      "johnnygiles", "johnnysexton", "johnoshea", "johnterry", "johntreacy", "jonjones", "joosaehyuk", "jordanspieth", "joshvanderflier", "juanmanuelfangio",
      "jungwooyoung", "kangjungho", "kangminhyuk", "kangsohwi", "kareemabduljabbar", "katieledecky", "katiemccabe", "keithearls", "keithwood", "kellieharrington",
      "kengriffeyjr", "kenmcgrath", "kennethegan", "kevindebruyne", "kevindurant", "kevingarnett", "kevinkilbane", "kevinmcmanamon", "khabibnurmagomedov", "kibobae",
      "kierandonaghy", "kimalang", "kimboreum", "kimchaeyeon", "kimdongmoon", "kimgaeun", "kimheejin", "kimhyojoo", "kimjeonghwan", "kimjinsu",
      "kimjisoo", "kimjiyeon", "kimjoohyung", "kimjunho", "kimkwanghyun", "kimminseok", "kimseiyoung", "kimseunggyu", "kimsiwoo", "kimsoonyung",
      "kimtaeksoo", "kimwoomin", "kimyelim", "kimyeonkoung", "kimyounggwon", "kisungyueng", "koojacheol", "kylehayes", "kylianmbappe", "larcorbett",
      "larrybird", "lawrencetaylor", "leannekiernan", "leedaeho", "leedayeong", "leedonggook", "leegeummin", "leehaein", "leejaesung", "leejaeyeong",
      "leejunseo", "leekeegan", "leeseunghoon", "leeseungyuop", "leesohee", "leetrevino", "leewooseok", "leeyongdae", "leeyoungpyo", "leonamaguire",
      "liambrady", "limsihyeon", "lindseyvonn", "lougehrig", "louisenimhuircheartaigh", "louisequinn", "luissuarez", "lukadoncic", "lukefitzgerald", "mackhansen",
      "magicjohnson", "marcose", "marcusosullivan", "mariasharapova", "marioandretti", "markenglish", "markmcgwire", "markspitz", "martinanavratilova", "martinodegaard",
      "mauricefitzgerald", "maxverstappen", "megancampbell", "meganrapinoe", "miahamm", "michaelawalsh", "michaelcarruth", "michaelconlan", "michaeljohnson", "michaelmurphy",
      "michaelschumacher", "michaelstrahan", "mickclohisey", "mickeymantle", "mickodwyer", "miguelcabrera", "mikaelashiffrin", "mikegibson", "miketrout", "mikeyjohnston",
      "mofarah", "mohamedsalah", "monamcsharry", "monicaseles", "motaebum", "nadiacomaneci", "namhyunhee", "namsuhyeon", "nathancollins", "nemanjavidic",
      "ngolokante", "niallquinn", "niamhfahey", "niamhmcgrath", "nickyenglish", "nikilauda", "noelmcgrath", "nolanryan", "ohhyeongyu", "ohjinhyek",
      "ohsanguk", "ohseunghwan", "oisinmcconville", "oliveloughnane", "olliewatkins", "oscardelahoya", "packiebonner", "paddybarnes", "paddyjackson", "padraigharrington",
      "paidiose", "paikseungho", "parkbyungho", "parkchuyoung", "parkjiwon", "parkseunghi", "parktaehwan", "patrickcollins", "patrickhorgan", "patrickvieira",
      "paudiemaher", "paulgalvin", "paulmcginley", "paulmcgrath", "pauloconnell", "paulodonovan", "paulscholes", "paynestewart", "pedromartinez", "petercanavan",
      "peteromahony", "petesampras", "petrcech", "philfoden", "philhealy", "philipdoyle", "philmickelson", "rakyungmin", "randyjohnson", "randymoss",
      "randysavage", "rayhoughton", "reggiewhite", "renabuckley", "rhasidatadeleke", "rhysmcclenaghan", "ricflair", "richarddunne", "richardpetty", "richardsherman",
      "richiehogan", "rioferdinand", "robertpires", "robheffernan", "robinvanpersie", "robkearney", "rockymarciano", "rodri", "rogerclemens", "ronaldinho",
      "ronaldonazario", "ronankelleher", "ronanogara", "rondarousey", "ronniedelany", "rorybest", "rorymcilroy", "roykeane", "russellwestbrook", "ruudvannistelrooy",
      "ryangiggs", "ryanlochte", "ryuseungmin", "ryusoyeon", "sammieszmodics", "sammysosa", "samprendergast", "samsnead", "sandykoufax", "sanitapuspure",
      "sarahlavin", "scottiescheffler", "seamuscoleman", "seamuspower", "seanfinn", "seanobrien", "sebastianvettel", "seoseungjae", "seoyoungwoo", "sergioaguero",
      "shaneduffy", "shanehorgan", "shanelowry", "shaneodonnell", "shaneryan", "shanesweetnam", "sharlenemawdsley", "shaunwhite", "shaygiven", "shinalam",
      "shinjia", "shinyubin", "simone", "simonzebo", "sonheungmin", "soniaosullivan", "sophiebecker", "steffigraf", "stephaniemeadow", "stephanieroche",
      "stephencluxton", "stephenferris", "stevecollins", "stevengerrard", "stevestaunton", "stonecoldsteveaustin", "stuartmccloskey", "sugarrayleonard", "tadhgbeirne", "tadhgfurlong",
      "tadhgkennelly", "tedwilliams", "therock", "thierryhenry", "thomasbarr", "timduncan", "tjreid", "tomasoleary", "tomasose", "tommybowe",
      "tommywalsh", "tomwatson", "tonycascarino", "tonyhawk", "tonykelly", "tonyoreilly", "tonyromo", "traviskelce", "trentalexanderarnold", "troyparrott",
      "troypolamalu", "tycobb", "tysonfury", "undertaker", "venuswilliams", "viktoran", "virgilvandijk", "walterpayton", "waydevanniekerk", "wayne",
      "waynerooney", "williejohnmcbride", "williemays", "wiltchamberlain", "wonyunjong", "xavi", "yanghyeonjong", "yanghyunjun", "yangyongeun", "yangyoungja",
      "yayatoure", "youyoung", "yunsungbin", "zinedinezidane", "zlatanibrahimovic"
    ],
    [
      "adrianpeterson", "andrewluck", "ansan", "antoniobrown", "antoniogates", "archiemanning", "arthurlaniganokeeffe", "bartstarr", "benroethlisberger", "brendanirvine",
      "brianurlacher", "bronkonagurski", "calvinjohnson", "camnewton", "carsonpalmer", "chabumkun", "choiminjeong", "chooshinsoo", "christianmccaffrey", "colinkaepernick",
      "cooperkupp", "dakprescott", "danfouts", "davanteadams", "dengyaping", "derrickhenry", "donovanmcnabb", "dougflutie", "edreed", "faker",
      "fanzhendong", "frantarkenton", "hidekimatsui", "hideonomo", "hongmyungbo", "hwangdaeheon", "hwangheechan", "ichiro", "ichirosuzuki", "inbeepark",
      "jalenhurts", "janghyejin", "jasonwitten", "jeromebettis", "jimthorpe", "joeburrow", "joeflacco", "joenamath", "johnnyunitas", "joshallen",
      "juliojones", "juniorseau", "justinherbert", "justinjefferson", "keinishikori", "kenstabler", "kimhaseong", "kimjedeok", "kimminjae", "kimwoojin",
      "koheiuchimura", "kojinyoung", "kosukehagino", "kubonchan", "kurtwarner", "ladainiantomlinson", "lamarjackson", "larryfitzgerald", "leechongwei", "leechungyong",
      "leejunghoo", "leekangin", "leesanghwa", "limyohwan", "lina", "lindan", "liuxiang", "lizzielee", "lukekuechly", "lydiako",
      "malong", "manuginobili", "maoasada", "marshallfaulk", "marshawnlynch", "mattryan", "michaelvick", "natalyacoyle", "neerajchopra", "odellbeckhamjr",
      "ohjinhyuk", "ohtanishohei", "ottograham", "pakseri", "parkchanho", "parkjisung", "patrickwillis", "philiprivers", "pvsindhu", "raylewis",
      "redgrange", "rikakoikee", "robgronkowski", "rogerstaubach", "russellwilson", "ryuhyunjin", "sammybaugh", "saquonbarkley", "shimsukhee", "shomauno",
      "steveyoung", "sunyang", "terrellowens", "terrybradshaw", "timtebow", "tonygonzalez", "troyaikman", "tyreekhill", "vinceyoung", "wangliqin",
      "warrenmoon", "yaoming", "yunakim", "yuzuruhanyu", "zhangyining"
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
      "cleopatra", "henryviii", "kingarthur", "kingcharles", "kingdavid", "kingedward", "kinggeorge", "kingjames", "kingjohn", "kinglouis",
      "kingrichard", "kingsolomon", "kingtut", "marieantoinette", "peterthegreat", "queenanne", "queenelizabeth", "queenmary", "queenofhearts", "queenvictoria"
    ],
    [
      "alexanderthegreat", "augustus", "catherinethegreat", "juliuscaesar", "napoleon", "nero"
    ],
    [
      "agamemnon", "akhenaten", "alexanderii", "alfredthegreat", "anneofaustria", "artaxerxes", "ashoka", "ashurbanipal", "bloodymary", "catherinedemedici",
      "charlemagne", "charlesmartel", "cheoljongofjoseon", "cheops", "cleopatravii", "clovis", "cnut", "cyrusthegreat", "darius", "dariusthegreat",
      "djoser", "emperorcharles", "emperorfranzjoseph", "emperornapoleon", "empressanna", "empresscatherine", "empresselizabeth", "empresseugenie", "empressjosephine", "empressmariatheresa",
      "empressmatilda", "empresssisi", "ericthered", "frederickthegreat", "gojongofkorea", "grandduchesscharlotte", "gustavusadolphus", "gyeongjongofjoseon", "haileselassie", "hammurabi",
      "haraldfairhair", "haraldhardrada", "hatshepsut", "heonjongofjoseon", "herodthegreat", "hughcapet", "hyeonjongofjoseon", "hyojongofjoseon", "injoofjoseon", "isabellai",
      "ivantheterrible", "jangsuofgoguryeo", "jeongjoofjoseon", "jumong", "jungjongofjoseon", "kaiser", "kaiserwilhelm", "khufu", "kingagamemnon", "kingalbert",
      "kingalfonso", "kingalfred", "kingbaudouin", "kingcanute", "kingcarl", "kingcarlos", "kingcharlesii", "kingcharlesiii", "kingcharlesx", "kingchristian",
      "kingcyrus", "kingedwardi", "kingedwardvii", "kingedwardviii", "kingerik", "kingezana", "kingfelipevi", "kingferdinand", "kingfrancisi", "kingfrederick",
      "kingfrederik", "kinggeorgeiii", "kinggeorgev", "kinggeorgevi", "kinggeunchogo", "kinggongmin", "kinggustav", "kinggwangjong", "kinghaakon", "kingharald",
      "kingharaldbluetooth", "kingharold", "kinghenriiii", "kinghenriiv", "kinghenryii", "kinghenryv", "kinghenryvii", "kingherod", "kingjinheung", "kingjoao",
      "kingjohnii", "kingjuancarlos", "kingkarl", "kingleonidas", "kingleopold", "kinglouisix", "kinglouisphilippe", "kinglouisxiv", "kinglouisxv", "kinglouisxvi",
      "kinglouisxvii", "kinglouisxviii", "kingludwig", "kingmagnus", "kingmanuel", "kingmenelaus", "kingmunmu", "kingmuryeong", "kingmuyeol", "kingnarmer",
      "kingnebuchadnezzar", "kingodysseus", "kingolav", "kingoscar", "kingotto", "kingpedro", "kingphilip", "kingphilipii", "kingphilippe", "kingramses",
      "kingrichardiii", "kingsebastian", "kingstephen", "kingsweyn", "kingtutankhamun", "kinguija", "kingumberto", "kingvictoremmanuel", "kingvittorioemanuele", "kingwilhelm",
      "kingwillemalexander", "kingwilliam", "kingwilliamiii", "ladyjanegrey", "leonidas", "madamedepompadour", "madamedubarry", "madkingludwig", "mansamusa", "mariedemedici",
      "marietherese", "maryqueenofscots", "menelikii", "menes", "myeongjongofjoseon", "napoleonbonaparte", "napoleoniii", "nebuchadnezzar", "nefertari", "nefertiti",
      "nicholasii", "pepin", "pericles", "philipofmacedon", "princealbert", "princerainier", "princessgrace", "ptolemy", "queenamanirenas", "queenbeatrix",
      "queencamilla", "queencaroline", "queencharlotte", "queenchristina", "queenelizabethi", "queenelizabethii", "queenfabiola", "queenisabella", "queenisabellaii", "queenjane",
      "queenjindeok", "queenjuliana", "queenmargaret", "queenmargrethe", "queenmaryi", "queenmatilda", "queennefertari", "queennzinga", "queenpaola", "queenwilhelmina",
      "ramesses", "ramsesii", "ranavalona", "richardthelionheart", "saintlouis", "sargonofakkad", "sejoofjoseon", "sennacherib", "seongjongofjoseon", "seonjoofjoseon",
      "sneferu", "sukjongofjoseon", "sunjongofkorea", "sunjoofjoseon", "sunking", "sweynforkbeard", "taejongofjoseon", "thutmose", "tsaralexander", "tsarinaalexandra",
      "tsarivan", "tsarnicholas", "williamtheconqueror", "xerxes", "yeongjoofjoseon"
    ],
    [
      "aedfindliath", "akbar", "akihito", "amlaibcuaran", "brianboru", "cixi", "daewongun", "dangun", "diarmaitmaccerbaill", "diarmaitmacmurchada",
      "domnallualochlainn", "domnalluaneill", "emperorakihito", "emperorheisei", "emperorhirohito", "emperorjimmu", "emperormeiji", "emperornaruhito", "emperorpuyi", "emperorshowa",
      "emperortaisho", "empressdowagercixi", "empressjingu", "empressjito", "empresskoken", "empressmasako", "empressmichiko", "empressmyeongseong", "empressshotoku", "empresssuiko",
      "flannsinna", "gojong", "gongmin", "gwanggaeto", "gwanggaetothegreat", "gwanghaegun", "gwangmu", "gyeongmun", "heungseondaewongun", "hirohito",
      "hyojong", "ibnsaud", "injo", "jangsuwang", "jeongjo", "jindeok", "jinheung", "jinseong", "jungjong", "kingabdulaziz",
      "kingabdullah", "kingamanullah", "kinganawrahta", "kingbayinnaung", "kingbhumibol", "kingbirendra", "kingcakobau", "kingcetshwayo", "kingchulalongkorn", "kingdingane",
      "kingfahd", "kingfaisal", "kingfarouk", "kingfuad", "kinggojong", "kinggwanggaeto", "kinggyanendra", "kinghassan", "kinghussein", "kingidris",
      "kingjeongjo", "kingjigme", "kingjigmekhesar", "kingjigmesingyewangchuck", "kingkalakaua", "kingkamehameha", "kingkhalid", "kingkhama", "kingkyansittha", "kingletsie",
      "kinglobengula", "kingmahendra", "kingmindon", "kingmohammedv", "kingmohammedvi", "kingmongkut", "kingmoshoeshoe", "kingmswati", "kingmswatiiii", "kingmzilikazi",
      "kingnaresuan", "kingnorodomsihamoni", "kingnorodomsihanouk", "kingpomare", "kingrama", "kingramaix", "kingramax", "kingramkhamhaeng", "kingsalman", "kingsejongthegreat",
      "kingseretsekhama", "kingshaka", "kingsobhuza", "kingtaejo", "kingtaksin", "kingtaufaahau", "kingthibaw", "kingtupou", "kingyeongjo", "kingzahirshah",
      "krishnadevaraya", "maelsechnaillmacdomnaill", "meiji", "minamotonoyoritomo", "muirchertachuabriain", "munmu", "muryeong", "naruhito", "odanobunaga", "prithvirajchauhan",
      "puyi", "queenemma", "queenhimiko", "queeninhyeon", "queenjang", "queenjinseong", "queenliliuokalani", "queenmin", "queenpomare", "queensalote",
      "queenseondeok", "rajendrachola", "ruaidriuaconchobair", "sargon", "sejong", "sejongthegreat", "seondeok", "seongjong", "seonjo", "shakazulu",
      "shoguntokugawa", "showa", "sitricsilkbeard", "sukjong", "sunjong", "taejo", "taejong", "taejoofgoryeo", "taisho", "tigernanuaruairc",
      "toirdelbachuaconchobair", "tokugawaieyasu", "toyotomihideyoshi", "yeongjo", "yeonsangun", "yihyeong", "yisan", "yiseonggye"
    ]
  ],
  // Name a war or battle
  99: [
    [
      "afghanistanwar", "battleofgettysburg", "battleofthebulge", "civilwar", "crusades", "dday", "gulfwar", "iraqwar", "koreanwar", "mexicanamericanwar",
      "pearlharbor", "revolutionarywar", "trojanwar", "vietnamwar", "waronterror", "worldwar1", "worldwar2"
    ],
    [
      "battleofhastings", "battleofwaterloo", "coldwar", "hundredyearswar", "spanishamericanwar", "warof1812"
    ],
    [
      "alamo", "americanrevolution", "appomattox", "battleof73easting", "battleofactium", "battleofadrianople", "battleofaffane", "battleofagincourt", "battleofantietam", "battleofantrim",
      "battleofanzio", "battleofarklow", "battleofarnhem", "battleofashbourne", "battleofathenry", "battleofaughrim", "battleofausterlitz", "battleofbaekgang", "battleofbaghdad", "battleofballinamuck",
      "battleofballynahinch", "battleofbannockburn", "battleofbelleauwood", "battleofbenburb", "battleofberlin", "battleofblenheim", "battleofbloodyridge", "battleofborodino", "battleofbosworth", "battleofbritain",
      "battleofbullrun", "battleofbunkerhill", "battleofcallann", "battleofcannae", "battleofcaporetto", "battleofcastlebar", "battleofchalons", "battleofchancellorsville", "battleofchangping", "battleofchipyongni",
      "battleofchosinreservoir", "battleofclontarf", "battleofcoldharbor", "battleofcoralsea", "battleofcrecy", "battleofculloden", "battleofcurlewpass", "battleofdannoura", "battleofdienbienphu", "battleofdublin",
      "battleofdunganshill", "battleofdunkirk", "battleofdysertodea", "battleofelalamein", "battleoffallujah", "battleoffaughart", "battleoffortsumter", "battleoffredericksburg", "battleofgallipoli", "battleofgaugamela",
      "battleofglenmalure", "battleofguadalcanal", "battleofgwiju", "battleofhaengju", "battleofhaldighati", "battleofhansanisland", "battleofhattin", "battleofhilleerie", "battleofhue", "battleofhwangsanbeol",
      "battleofiadrang", "battleofiwojima", "battleofjena", "battleofjutland", "battleofkabul", "battleofkalinga", "battleofkhesanh", "battleofkinsale", "battleofknocknanuss", "battleofkosovo",
      "battleofkursk", "battleofleipzig", "battleoflepanto", "battleoflexingtonandconcord", "battleofleytegulf", "battleoflittlebighorn", "battleoflutzen", "battleofmanilabay", "battleofmanzikert", "battleofmarathon",
      "battleofmarengo", "battleofmarstonmoor", "battleofmaryangsan", "battleofmidway", "battleofmohacs", "battleofmontecassino", "battleofmoscow", "battleofmosul", "battleofmountstreetbridge", "battleofmoyrypass",
      "battleofmukden", "battleofmyeongnyang", "battleofnagashino", "battleofnaseby", "battleofneworleans", "battleofnewross", "battleofnormandy", "battleofnoryang", "battleofokinawa", "battleofokpo",
      "battleofoldbaldy", "battleofosan", "battleofoularthill", "battleofpanipat", "battleofpasschendaele", "battleofpharsalus", "battleofphilippi", "battleofplassey", "battleofpoitiers", "battleofportarthur",
      "battleofpusanperimeter", "battleofrathmines", "battleofredcliffs", "battleofrocroi", "battleofsacheon", "battleofsalamis", "battleofsalsu", "battleofsanjacinto", "battleofsanjuanhill", "battleofsaratoga",
      "battleofscarrifholis", "battleofsekigahara", "battleofshiloh", "battleofstalingrad", "battleoftaejon", "battleoftalikota", "battleoftannenberg", "battleofteutoburgforest", "battleofthealamo", "battleoftheatlantic",
      "battleoftheboyne", "battleofthechongchonriver", "battleofthefordofthebiscuits", "battleofthemarne", "battleofthenile", "battleofthepassoftheplumes", "battleofthermopylae", "battleofthesamichonriver", "battleofthesomme", "battleofthewilderness",
      "battleoftorabora", "battleoftours", "battleoftrafalgar", "battleoftrenton", "battleoftsushima", "battleofunsan", "battleofverdun", "battleofvicksburg", "battleofvienna", "battleofvinegarhill",
      "battleofwagram", "battleofwhitehorse", "battleofwhitemountain", "battleofwoundedknee", "battleofyellowford", "battleofyorktown", "battleofypres", "battleofzama", "blackhawkwar", "boerwar",
      "boxerrebellion", "crimeanwar", "desertstorm", "dunkirk", "easterrising", "englishcivilwar", "francoprussianwar", "frenchandindianwar", "frenchrevolution", "gallicwars",
      "goryeokhitanwar", "goryeomongolwar", "imjinwar", "inchonlanding", "indianwars", "irishcivilwar", "irishrebellionof1798", "irishwarofindependence", "kingphilipswar", "napoleonicwars",
      "nineyearswarireland", "operationbarbarossa", "operationdesertstorm", "operationmarketgarden", "operationoverlord", "opiumwars", "peloponnesianwar", "pequotwar", "persianwars", "punicwars",
      "russojapanesewar", "seminolewars", "sevenyearswar", "shermansmarch", "siegeofdrogheda", "siegeofjinju", "siegeofleningrad", "siegeoflimerick", "siegeofpetersburg", "siegeoftobruk",
      "siegeofwexford", "tetoffensive", "texasrevolution", "thirtyyearswar", "warofindependence", "waroftheaustriansuccession", "waroftheroses", "warofthespanishsuccession", "warsoftheroses"
    ],
    [
      "algerianwar", "angloafghanwars", "angloburmesewars", "angloegyptianwar", "anglosikhwars", "anglozuluwar", "angolancivilwar", "bangladeshliberationwar", "battleofaynjalut", "battleofchangsha",
      "battleofisandlwana", "battleofkarbala", "battleofmajubahill", "battleofomdurman", "battleofrorkesdrift", "battleofshanghai", "battleofspionkop", "battleoftaierzhuang", "battleoftrianglehill", "battleofwuhan",
      "biafranwar", "boshinwar", "chacowar", "chinesecivilwar", "congowars", "dunganrevolt", "falklandswar", "indianrebellionof1857", "indopakistaniwar", "iraniraqwar",
      "kargilwar", "koreanwararmistice", "longmarch", "mahdistwar", "maumauuprising", "mozambicancivilwar", "nienrebellion", "panthayrebellion", "paraguayanwar", "rapeofnanking",
      "rhodesianbushwar", "rwandangenocide", "satsumarebellion", "secondsinojapanesewar", "sepoymutiny", "siegeofkimberley", "siegeofladysmith", "siegeofmafeking", "sinoindianwar", "sinojapanesewar",
      "sixdaywar", "sovietafghanwar", "suezcrisis", "taipingrebellion", "warofjenkinsear", "warofthepacific", "warofthetriplealliance", "yomkippurwar", "zuluwar"
    ]
  ],
  // Name a toy
  100: [
    [
      "actionfigure", "ball", "barbie", "bicycle", "blocks", "doll", "frisbee", "hotwheels", "jumprope", "lego",
      "matchboxcars", "nerfgun", "playdoh", "puzzle", "scooter", "skateboard", "stuffedanimal", "teddybear", "tonkatruck", "trainset",
      "tricycle", "watergun"
    ],
    [
      "etchasketch", "kite", "mrpotatohead", "nerf", "rubikscube", "slinky", "yoyo"
    ],
    [
      "americangirldoll", "armymen", "babyalive", "barbiedreamhouse", "beachball", "beaniebabies", "bigwheel", "bopit", "bouncyhouse", "bratz",
      "brio", "bubblewand", "buildingblocks", "cabbagepatch", "cabbagepatchkids", "carebears", "carrera", "cupandball", "diabolo", "diecastcars",
      "dollhouse", "dreidel", "drone", "duplo", "easybakeoven", "erectorset", "fidgetspinner", "fisherprice", "furby", "gak",
      "gijoe", "harmonica", "heman", "hobbyhorse", "hotwheelscity", "hotwheelstrack", "hulahoop", "inflatablepool", "jackinthebox", "jacks",
      "jenga", "junglegym", "kazoo", "kerplunk", "kineticsand", "knex", "lincolnlogs", "lionel", "litebrite", "littlegreenarmymen",
      "littletikes", "magformers", "magic8ball", "magicthegathering", "magnatiles", "mancala", "marblerun", "marbles", "matchbox", "meccano",
      "megabloks", "merrygoround", "micromachines", "modelairplane", "modelcar", "modelrocket", "modeltrains", "monkeybars", "moonsand", "mousetrap",
      "mylittlepony", "operation", "paperdoll", "paperkite", "pickupsticks", "playfood", "playskool", "plusplus", "pogostick", "pokemoncards",
      "pollypocket", "poolnoodle", "popit", "porcelaindoll", "powerrangers", "radioflyer", "ragdoll", "raggedyann", "rainbowbrite", "rccar",
      "recorder", "redwagon", "remotecontrolcar", "rockinghorse", "sandbox", "sandtoys", "scalextric", "seesaw", "sidewalkchalk", "sillyputty",
      "simon", "slide", "slime", "slinkydog", "slipnslide", "spacehopper", "speakandspell", "spinningtop", "spirograph", "sprinkler",
      "squishmallows", "starwarsfigures", "stomprocket", "strawberryshortcake", "swingset", "tamagotchi", "tangle", "teddyruxpin", "teenagemutantninjaturtles", "teetertotter",
      "thomasthetankengine", "ticklemeelmo", "tinkertoys", "toolbench", "top", "toyboat", "toycashregister", "toydrum", "toykitchen", "toyphone",
      "toypiano", "toysoldiers", "toytools", "trampoline", "transformers", "trolldolls", "trolls", "twister", "viewmaster", "wagon",
      "waterballoon", "whistle", "woodentop", "xylophone", "yugiohcards", "yutsticks"
    ],
    [
      "alebrije", "babyborn", "bayblade", "beads", "beyblade", "bionicle", "blythe", "boglins", "bopbag", "buzzlightyear",
      "capsuletoys", "chattycathy", "chewbacca", "cootie", "crossfire", "daruma", "ddakji", "dinkytoys", "dinoriders", "fashionplates",
      "fingerpuppet", "flexi", "flubber", "gashapon", "gloworm", "gobots", "gonggi", "gonggigame", "gundammodel", "gunpla",
      "hanbokdoll", "hanjidoll", "hungryhungryhippos", "inchworm", "intellivision", "jegi", "jegichagi", "kokeshi", "koma", "lasertag",
      "legoarchitecture", "legobricks", "legocity", "legocreator", "legodots", "legoduplo", "legofriends", "legoideas", "legojapan", "legomindstorms",
      "legoninjago", "legosstarwars", "legotechnic", "liccachan", "matryoshkadoll", "mightymax", "mightymorphin", "mousetrapgame", "mrmachine", "mybuddy",
      "mypetmonster", "nanoblock", "neolttwigi", "nestingdoll", "ouija", "paengi", "paengichigi", "pinata", "plarail", "poundpuppies",
      "poundpurries", "puppysurprise", "pushpop", "rilakkuma", "shadowpuppet", "sumikko", "sylvanianfamilies", "takara", "tamiya", "tomica",
      "wayangpuppet", "worrydoll", "yeon", "yeonnal", "yutnori"
    ]
  ],
  // Name a clothing brand
  101: [
    [
      "abercrombie", "adidas", "americaneagle", "calvinklein", "champion", "chanel", "converse", "forever21", "gap", "gucci",
      "hollister", "levis", "louisvuitton", "nike", "northface", "oldnavy", "prada", "ralphlauren", "tommyhilfiger"
    ],
    [
      "hm", "lululemon", "patagonia", "puma", "reebok", "underarmour", "uniqlo", "vans", "zara"
    ],
    [
      "87mm", "8seconds", "abathingape", "adererror", "aerie", "allbirds", "aloyoga", "anderssonbell", "anntaylor", "anthropologie",
      "aquascutum", "aransweatermarket", "arcteryx", "armani", "asics", "asicstiger", "athleta", "avoca", "balenciaga", "bananarepublic",
      "bape", "barbour", "basspro", "batashoes", "beams", "beanpole", "bensherman", "bombas", "bonobos", "bottegaveneta",
      "brooks", "buckle", "burberry", "cabelas", "canadagoose", "carhartt", "carraigdonn", "celine", "celtictweed", "chicos",
      "chuu", "columbia", "commedesgarcons", "covernat", "darntough", "decathlon", "descente", "diesel", "dior", "dolceandgabbana",
      "dubarryofireland", "duluthtrading", "dunnesstores", "eddiebauer", "eenk", "ellesse", "elverys", "emporioarmani", "essentials", "everlane",
      "express", "fabindia", "fabletics", "fearofgod", "fendi", "fila", "filson", "fishermanoutofireland", "folkster", "foxford",
      "fredperry", "freepeople", "fruitoftheloom", "gentlemonster", "givenchy", "goldwin", "gramicci", "guess", "gymcoffee", "gymshark",
      "hanes", "happysocks", "hermes", "hoka", "hugoboss", "ibex", "icebreaker", "inismeain", "irelandseye", "isseymiyake",
      "jcrew", "jockey", "johnhanly", "johnsmedley", "juunj", "kanghyuk", "kappa", "kenzo", "kirsh", "kumkang",
      "lacoste", "landsend", "lanebryant", "lee", "llbean", "lmc", "loewe", "loft", "louiscopeland", "lowclassic",
      "mackweldon", "madewell", "magee1866", "mango", "mardimercredi", "marmot", "massimodutti", "matinkim", "ministryofsupply", "mixxo",
      "mizuno", "moncler", "mountainhardwear", "muji", "musinsastandard", "nanamica", "nerdy", "newbalance", "offwhite", "on",
      "oneills", "onitsukatiger", "outdoorvoices", "oysho", "pacsun", "palace", "paulsmith", "pendleton", "pink", "postarchivefaction",
      "pringle", "prospecs", "recto", "reformation", "rei", "reikenen", "reiss", "rhone", "richardmalone", "rockrevival",
      "roem", "rokh", "rothys", "sacai", "saintlaurent", "salomon", "savagexfenty", "simonerocha", "sineadkeary", "skims",
      "smartwool", "snowpeak", "spanx", "spao", "stance", "stoneisland", "stussy", "stylenanda", "suecommabonnie", "sunspel",
      "supreme", "sweatybetty", "talbots", "tedbaker", "thelandskein", "thenorthfacepurplelabel", "thisisneverthat", "tillys", "timberland", "tommyjohn",
      "topten10", "torrid", "truereligion", "unboundmerino", "uniqloheattech", "unitedarrows", "urbanoutfitters", "valentino", "versace", "victoriassecret",
      "visvim", "vuori", "wackywilly", "warbyparker", "whitehouseblackmarket", "whoau", "woolandprince", "woolrich", "wooyoungmi", "wrangler",
      "yeezy", "yohjiyamamoto", "yvessaintlaurent", "zumiez"
    ],
    [
      "acnestudios", "aeropostale", "alexandermcqueen", "alexanderwang", "americanapparel", "ami", "aninebing", "annasui", "arket", "asos",
      "bally", "balmain", "bershka", "betseyjohnson", "bianca", "boohoo", "brooksbrothers", "brunellocucinelli", "cartier", "coach",
      "colehaan", "cos", "cultgaia", "davidyurman", "debenhams", "dkny", "dolcegabbana", "dsquared2", "eileenfisher", "eres",
      "etro", "fjallraven", "frame", "frye", "hunter", "isabelmarant", "jacquemus", "jilsander", "joesjeans", "juicycouture",
      "katespade", "kipling", "lanvin", "loropiana", "luckybrand", "maje", "marcjacobs", "marksandspencer", "maxmara", "mcm",
      "michaelkors", "missoni", "miumiu", "monki", "mulberry", "nautica", "ninewest", "nudiejeans", "paige", "pepejeans",
      "pierrecardin", "primark", "pullandbear", "quiksilver", "ragandbone", "rebeccaminkoff", "rickowens", "riverisland", "roots", "sandro",
      "sezane", "stellamccartney", "stjohn", "stradivarius", "superdry", "tomford", "tommybahama", "topshop", "toryburch", "viviennewestwood",
      "volcom", "weekday"
    ]
  ],
  // Name a social media app or streaming service
  102: [
    [
      "amazonprime", "applemusic", "discord", "disneyplus", "facebook", "hbomax", "hulu", "instagram", "linkedin", "netflix",
      "pinterest", "snapchat", "spotify", "tiktok", "tumblr", "twitter", "whatsapp", "youtube"
    ],
    [
      "appletvplus", "naver", "paramountplus", "peacock", "reddit", "telegram", "twitch"
    ],
    [
      "500px", "acorntv", "amazonmusic", "amcplus", "amongus", "applefitnessplus", "audible", "babbel", "baidu", "bandcamp",
      "battlenet", "bereal", "bilibili", "bluesky", "britbox", "bugsmusic", "calm", "castbox", "chzzk", "clubhouse",
      "coursera", "crackle", "criterionchannel", "crunchyroll", "dazn", "deezer", "directvstream", "douyin", "duolingo", "epicgames",
      "epix", "espnplus", "eventbrite", "f1tv", "facetime", "fandangoathome", "flickr", "fortnite", "foursquare", "freevee",
      "friendster", "fubo", "funimation", "gaago", "gab", "geniemusic", "gofundme", "gog", "goodreads", "googlemeet",
      "googleplus", "hangouts", "hbo", "headspace", "hidive", "hoopla", "hotstar", "houseparty", "hululive", "iheartradio",
      "imdb", "imessage", "iqiyi", "irishfilminstitutearchiveplayer", "itchio", "jiocinema", "kakaostory", "kakaotalk", "khanacademy", "kickstarter",
      "kik", "kindle", "kuaishou", "lemon8", "letterboxd", "libby", "line", "masterclass", "mastodon", "medium",
      "meerkat", "meetup", "messenger", "metacritic", "mgmplus", "minecraft", "mlbtv", "mubi", "myspace", "naverband",
      "nbaleaguepass", "nextdoor", "nflsundayticket", "nhltv", "nintendoswitchonline", "odnoklassniki", "onlyfans", "origin", "orkut", "overcast",
      "pandora", "parler", "patreon", "peloton", "periscope", "philo", "playstationnetwork", "plutotv", "pocketcasts", "podcasts",
      "qq", "quora", "roblox", "rokuchannel", "rosettastone", "rottentomatoes", "rteplayer", "showtime", "shudder", "signal",
      "siriusxm", "skillshare", "skype", "slack", "slingtv", "snowapp", "soundcloud", "starz", "steam", "stitcher",
      "substack", "teams", "tg4player", "threads", "tidal", "tripadvisor", "truthsocial", "tubi", "tunein", "udemy",
      "untappd", "uplay", "viber", "vine", "virginmediaplayer", "vk", "vlive", "vrv", "vsco", "vudu",
      "webex", "wechat", "weibo", "whisper", "xboxlive", "yelp", "yikyak", "youku", "youtubemusic", "youtubetv",
      "zee5", "zoom"
    ],
    [
      "4chan", "8chan", "afreecatv", "aim", "alipay", "altbalaji", "angelfire", "aolinstantmessenger", "arena", "artstation",
      "askfm", "band", "behance", "blogger", "bubble", "bugs", "bukalapak", "cara", "coupangplay", "dailyhunt",
      "dailymotion", "daum", "delicious", "deviantart", "diablo", "diaspora", "digg", "disneyhotstar", "douban", "dribbble",
      "ello", "farcaster", "fark", "flo", "formspring", "funkwhale", "gaana", "genie", "geocities", "glass",
      "gojek", "grab", "hive", "icq", "instructables", "jiosaavn", "josh", "kbin", "kiwifarms", "koo",
      "lazada", "lemmy", "lens", "livejournal", "mastodonsocial", "melon", "metafilter", "mewe", "minds", "misskey",
      "moj", "msnmessenger", "mxplayer", "napster", "newgrounds", "nostr", "notes", "peertube", "pinboard", "pinduoduo",
      "pixelfed", "pleroma", "postnews", "qzone", "red", "resso", "sharechat", "shopee", "showmax", "slashdot",
      "somethingawful", "sonyliv", "spill", "steemit", "stumbleupon", "t2", "taobao", "tencentvideo", "tokopedia", "traveloka",
      "tribel", "tripod", "tving", "universe", "vero", "vibe", "voot", "watcha", "wavve", "weverse",
      "wordpress", "wynk", "xanga", "xiaohongshu", "zalo", "zepeto", "zhihu"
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
      "airplane", "automobile", "bicycle", "boat", "bus", "car", "helicopter", "limousine", "motorcycle", "policecar",
      "ship", "train", "truck"
    ],
    [
      "airportbus", "airportshuttle", "airporttug", "ambulance", "armoredtruck", "articulatedbus", "concretepumptruck", "deliveryvan", "firetruck", "foodtruck",
      "icecreamtruck", "lowfloorbus", "mailtruck", "movingtruck", "peoplemover", "schoolvan", "scooter", "snowplow", "streetsweeper", "subway",
      "suv", "taxi", "tractor", "van"
    ],
    [
      "18wheeler", "aircraftcarrier", "airliner", "angkot", "armoredcar", "atv", "autorickshaw", "backhoe", "barge", "battleship",
      "bemo", "biplane", "blimp", "bmx", "bodaboda", "bulldozer", "bullettrain", "cablecar", "cablerailway", "caboose",
      "camper", "canoe", "carriage", "cart", "cementmixer", "chairlift", "chapas", "chopper", "coach", "colectivo",
      "collectivo", "combi", "combineharvester", "convertible", "coupe", "crane", "cruiseship", "cyclerickshaw", "daladala", "destroyer",
      "dieselmultipleunit", "dirtbike", "dogsled", "dolmus", "doubledecker", "drone", "dumptruck", "dunebuggy", "electriccar", "electricmultipleunit",
      "erickshaw", "excavator", "ferry", "forklift", "fourwheeler", "freighter", "freighttrain", "garbagetruck", "glider", "gokart",
      "golfcart", "gondola", "gondolalift", "grader", "handcar", "hatchback", "hearse", "horseandbuggy", "hotairballoon", "houseboat",
      "hoverboard", "hovercraft", "humvee", "hybrid", "hydrofoil", "jeep", "jeepney", "jet", "jetski", "kayak",
      "locomotive", "maglevtrain", "marshrutka", "minibus", "minivan", "monorail", "moped", "motorboat", "motorhome", "mototaxi",
      "mountainbike", "musclecar", "okada", "paddleboat", "paddywagon", "palletjack", "pedicab", "pickuptruck", "pontoon", "privatejet",
      "quadbike", "racecar", "rackrailway", "raft", "railbus", "railcar", "reachtruck", "rickshaw", "roadbike", "roadroller",
      "rocket", "rollerskates", "rowboat", "rv", "sailboat", "schoolbus", "seaplane", "sedan", "segway", "semi",
      "semitruck", "shuttle", "sidecar", "skateboard", "skidsteer", "sled", "sleigh", "snowgroomer", "snowmobile", "spaceship",
      "spaceshuttle", "speedboat", "sportscar", "stagecoach", "stationwagon", "steamroller", "steamtrain", "streetcar", "submarine", "tandembike",
      "tank", "tanker", "toboggan", "towtruck", "tracklesstram", "tractortrailer", "trailer", "tram", "tricycle", "trolley",
      "tugboat", "tuktuk", "unicycle", "velotaxi", "vespa", "wagon", "warship", "wheelbarrow", "yacht", "zeppelin"
    ],
    [
      "airboat", "amphibiousbus", "amphibiousvehicle", "articulateddumptruck", "asphaltpaver", "banca", "bangka", "bathyscaphe", "bobsled", "bookmobile",
      "buckettruck", "cableferry", "caravan", "catamaran", "chuckwagon", "clipper", "cograilway", "containerhandler", "coveredwagon", "cutter",
      "dinghy", "dirigible", "dogcart", "draisine", "dray", "dredger", "duckboat", "dugout", "ekranoplan", "fireboat",
      "flatbed", "floatplane", "flyboat", "flyingcar", "forestrymulcher", "forwarder", "funicular", "galleon", "geobukseon", "gig",
      "groundeffectvehicle", "gyrocopter", "hansomcab", "harvester", "haywagon", "hotrod", "humpback", "iceboat", "jitney", "junk",
      "keicar", "landau", "lifeboat", "logloader", "longtailboat", "lunarrover", "maglev", "milkfloat", "minicooper", "mobilityscooter",
      "monowheel", "motorgrader", "motorscooter", "narrowboat", "omnibus", "outrigger", "packetboat", "panokseon", "pennyfarthing", "pinnace",
      "pipelayer", "pirogue", "pram", "pullman", "quadricycle", "raftboat", "reachstacker", "recumbentbicycle", "recumbentbike", "roadheader",
      "roadster", "rover", "skidder", "soilcompactor", "steamcar", "straddlecarrier", "terminaltractor", "treespade", "trencher", "undergroundminingtruck"
    ]
  ],
  // Name a type of weather
  106: [
    [
      "clear", "cloudy", "cold", "fog", "foggy", "hot", "humid", "lightning", "rain", "snow",
      "storm", "sun", "sunny", "thunder", "thunderstorm", "windy"
    ],
    [
      "blizzard", "drizzle", "hail", "hurricane", "overcast", "sleet", "tornado"
    ],
    [
      "arcticblast", "atmosphericriver", "aurora", "balllightning", "balmy", "barometricpressure", "belowzero", "blackice", "blueskies", "bora",
      "breeze", "brickfielder", "brisk", "chilly", "chinook", "clearskies", "cloudburst", "coldfront", "coldsnap", "crisp",
      "cyclone", "derecho", "dew", "dewpoint", "dogdays", "doldrums", "doublerainbow", "downburst", "downpour", "drought",
      "dry", "dustdevil", "duststorm", "elnino", "flashflood", "flood", "flurries", "foehn", "fohn", "forecast",
      "freezing", "freezingfog", "freezingrain", "fremantledoctor", "frigid", "frost", "furiousfifties", "gale", "grayskies", "gust",
      "haboob", "harmattan", "haze", "heatdome", "heatindex", "heatlightning", "heatwave", "heavyrain", "highpressure", "hoarfrost",
      "humidity", "icepellets", "icestorm", "indiansummer", "isolatedshowers", "jetstream", "khamsin", "lakeeffectsnow", "landbreeze", "lanina",
      "levanter", "lightrain", "lowpressure", "microburst", "mild", "mist", "mistral", "misty", "monsoon", "mostlycloudy",
      "mostlysunny", "muggy", "noreaster", "northernlights", "pampero", "partlycloudy", "partlysunny", "pineappleexpress", "pleasant", "polarvortex",
      "rainbow", "rainshowers", "rainy", "rime", "roaringforties", "sandstorm", "santaanawinds", "scatteredshowers", "scorching", "screamingsixties",
      "seabreeze", "sheetlightning", "simoom", "sirocco", "smog", "snowflurries", "snowsquall", "snowy", "southerlybuster", "squall",
      "sticky", "subzero", "sunshower", "sweltering", "temperate", "temperature", "thundersnow", "tradewinds", "tramontane", "tropicaldepression",
      "tropicalstorm", "typhoon", "warmfront", "waterspout", "westerlies", "whiteout", "wildfiresmoke", "williwaw", "windchill", "zonda"
    ],
    [
      "advectionfog", "albertaclipper", "altocumulus", "altostratus", "amihan", "anticyclone", "arcus", "asperitas", "bombcyclone", "bombogenesis",
      "calvus", "capcloud", "capillatus", "castellanus", "cavum", "cirrocumulus", "cirrostratus", "cirrus", "coldpool", "congestus",
      "contrail", "convectiveavailablepotentialenergy", "cumulonimbus", "cumulus", "derechos", "diamonddust", "fallstreakhole", "fractus", "funnelcloud", "habagat",
      "humilis", "incus", "katabaticwind", "kelvinhelmholtz", "lenticular", "mammatus", "mangoshowers", "mediocris", "morningglorycloud", "murus",
      "nacreous", "nimbostratus", "noctilucent", "norwester", "pannus", "parhelion", "pileus", "praecipitatio", "rollcloud", "shelfcloud",
      "stratocumulus", "stratus", "sundog", "supplementaryfeatures", "thundersleet", "tuba", "undulatus", "velum", "virga", "wallcloud"
    ]
  ],
  // Name a constellation or zodiac sign
  107: [
    [
      "aquarius", "aries", "bigdipper", "cancer", "capricorn", "gemini", "leo", "libra", "littledipper", "orion",
      "pisces", "sagittarius", "scorpio", "taurus", "virgo"
    ],
    [
      "andromeda", "cassiopeia", "pegasus", "ursamajor", "ursaminor"
    ],
    [
      "antlia", "aquila", "ara", "auriga", "bereniceshair", "bootes", "camelopardalis", "canesvenatici", "canismajor", "canisminor",
      "centaurus", "cepheus", "cetus", "chamaeleon", "columba", "comaberenices", "coronaaustralis", "coronaborealis", "corvus", "crater",
      "crux", "cygnus", "delphinus", "draco", "eridanus", "hercules", "hydra", "indus", "lacerta", "leominor",
      "lepus", "lupus", "lynx", "lyra", "mensa", "monoceros", "musca", "norma", "octans", "ophiuchus",
      "perseus", "phoenix", "pictor", "puppis", "pyxis", "sagitta", "scorpius", "sculptor", "serpens", "sextans",
      "triangulum", "vela", "volans", "vulpecula"
    ],
    [
      "apus", "carina", "dorado", "greatsquareofpegasus", "grus", "hydrus", "northerncross", "orionsbelt", "pavo", "summertriangle",
      "thesickle", "theteapot", "tucana", "wintertriangle"
    ]
  ],
  // Name a fabric or material
  108: [
    [
      "cashmere", "corduroy", "cotton", "denim", "flannel", "fleece", "lace", "leather", "linen", "mesh",
      "nylon", "polyester", "silk", "terrycloth", "tweed", "wool"
    ],
    [
      "canvas", "mudcloth", "rayon", "satin", "spandex", "suede", "velvet"
    ],
    [
      "acetate", "acrylic", "adire", "alpaca", "angora", "asooke", "awning", "bamboo", "batiste", "batting",
      "blackout", "bogolan", "boucle", "brocade", "broderieanglaise", "buckram", "burlap", "cableknit", "calico", "carrickmacrosslace",
      "chambray", "charmeuse", "cheesecloth", "chenille", "chiffon", "chintz", "crepe", "cretonne", "crinoline", "crochet",
      "damask", "dimity", "donegaltweed", "dottedswiss", "drapery", "duckcloth", "dupioni", "eyelet", "fauxfur", "fauxsuede",
      "felt", "felted", "flannelette", "frenchterry", "fur", "gabardine", "gauze", "georgette", "gingham", "goretex",
      "guipure", "habotai", "hemp", "herringbone", "houndstooth", "ikat", "interfacing", "interlock", "irishcrochetlace", "irishlace",
      "irishlinen", "jacquard", "jersey", "jute", "kenmarelace", "kente", "kevlar", "knit", "knitted", "lawn",
      "limericklace", "lyocell", "macrame", "madras", "merino", "microfiber", "modal", "mohair", "moleskin", "muslin",
      "mylar", "neoprene", "nomex", "nonwoven", "nubuck", "oilcloth", "organza", "oxfordcloth", "paisley", "patentleather",
      "percale", "plaid", "pleather", "pongee", "poplin", "ribbedknit", "ripstop", "sailcloth", "sateen", "seersucker",
      "serge", "shantung", "shearling", "sheers", "sherpa", "songket", "taffeta", "tapacloth", "tarlatan", "tarp",
      "tarpaulin", "tartan", "tencel", "tenun", "ticking", "toile", "toweling", "tulle", "tussah", "twill",
      "tyvek", "upholsteryfabric", "velour", "velveteen", "vinyl", "viscose", "voile", "waffleknit", "woven", "youghallace"
    ],
    [
      "abaca", "aertex", "aizome", "alpacawool", "ansa", "antiquesatin", "barathea", "barkcloth", "batik", "bedfordcord",
      "bengaline", "bombazine", "boro", "broadcloth", "buckskin", "bunting", "calamanco", "callimanco", "cambric", "camlet",
      "carmelite", "cavalrytwill", "challis", "charvet", "cheviot", "chikankari", "chino", "cloque", "coutil", "covert",
      "crash", "crepedechine", "cutch", "denier", "dobby", "donegal", "drill", "drugget", "duffel", "duvetyn",
      "etamine", "faille", "fustian", "gaberdine", "galatea", "gossamer", "grenadine", "grosgrain", "gyeon", "hanji",
      "harristweed", "holland", "huckaback", "indigo", "jaconet", "jamdani", "jeans", "ju", "kantha", "kasuri",
      "kersey", "khaki", "kid", "kilim", "kimonosilk", "lame", "lisle", "loden", "lustring", "marquisette",
      "matelasse", "melton", "mosi", "mousseline", "mull", "myeon", "myeongju", "nainsook", "nankeen", "ninon",
      "nubi", "oilskin", "organdy", "ottoman", "paduasoy", "pashmina", "peaudesoie", "pele", "pilotcloth", "pique",
      "plisse", "ponte", "prunella", "ra", "russet", "sa", "sambe", "samite", "sarcenet", "sarsenet",
      "sashiko", "say", "scarlet", "selvedge", "sharkskin", "shibori", "shotsilk", "sindon", "slub", "spunsilk",
      "stockinette", "suzani", "swansdown", "tabby", "taffetasilk", "tamise", "tammy", "tattersall", "tiffany", "tong",
      "tricot", "tricotine", "tsumugi", "yakwool", "yuzen"
    ]
  ],
  // Name a shape
  109: [
    [
      "circle", "cone", "crescent", "cube", "cylinder", "diamond", "heart", "oval", "pyramid", "rectangle",
      "sphere", "square", "star", "triangle"
    ],
    [
      "hexagon", "mandorla", "octagon", "parallelogram", "pentagon", "rhombus", "trapezoid"
    ],
    [
      "acuteangle", "acutetriangle", "angle", "annulus", "arc", "arrow", "bar", "bellcurve", "capsule", "catenary",
      "chord", "cloud", "crescentmoon", "cross", "cycloid", "decagon", "dodecagon", "dodecahedron", "donutchart", "ellipse",
      "ellipsoid", "equilateraltriangle", "figureeight", "fleurdelis", "fractal", "frustum", "helix", "hemisphere", "heptagon", "hexagonalprism",
      "hexagram", "histogram", "hyperbola", "hyperboloid", "hypercube", "icosahedron", "infinity", "isoscelestriangle", "kite", "kleinbottle",
      "kochsnowflake", "lemniscate", "lightningbolt", "line", "lune", "mandelbrot", "mobiusstrip", "nonagon", "normaldistribution", "obtuseangle",
      "obtusetriangle", "octagram", "octahedron", "parabola", "paraboloid", "penrosetriangle", "pentagonalpyramid", "pentagram", "pie", "plus",
      "polygon", "prism", "pulse", "quadrilateral", "quartercircle", "racetrack", "ray", "rectangularprism", "rightangle", "righttriangle",
      "ring", "rosecurve", "roundedrectangle", "sawtooth", "scalenetriangle", "sector", "segment", "semicircle", "sierpinskitriangle", "sinewave",
      "spiral", "squarepyramid", "squarewave", "squircle", "stadium", "starofdavid", "straightangle", "superellipse", "teardrop", "tesseract",
      "tetrahedron", "torus", "trianglewave", "triangularprism", "triangularpyramid", "triquetra", "vesicapiscis", "wave", "wedge", "zigzag"
    ],
    [
      "antiprism", "apeirogon", "astroid", "bicorn", "bicylinder", "bifolium", "bipyramid", "biscribed", "bowtie", "bulletnose",
      "butterflycurve", "cairopentagon", "cassinioval", "catenoid", "cissoid", "clothoid", "cochleoid", "conchoid", "cubeoctahedron", "cuboctahedron",
      "deltoid", "deltoidalicositetrahedron", "digon", "disdyakisdodecahedron", "dodecagram", "dupincyclide", "ennead", "enneagon", "enneagram", "epicycloid",
      "epitrochoid", "folium", "gomboc", "gyroelongated", "hemicube", "heptagram", "hosohedron", "hypocycloid", "hypotrochoid", "icosidodecahedron",
      "involute", "isohedron", "kapparoid", "kleinian", "lamecurve", "lens", "luneofhippocrates", "monogon", "nephroid", "nonagram",
      "oloid", "ovoid", "pappuschain", "pedalcurve", "pentadecagon", "pentagrammic", "polyhex", "polyiamond", "polyomino", "polytope",
      "pseudosphere", "quatrefoil", "tetradecagon", "trefoil"
    ]
  ],
  // Name a unit of measurement
  110: [
    [
      "celsius", "centimeter", "cup", "day", "degree", "fahrenheit", "foot", "inch", "kilometer", "meter",
      "mile", "millimeter", "pint", "quart", "ton", "yard"
    ],
    [
      "gallon", "gram", "hour", "kilogram", "liter", "minute", "ounce", "pound", "second"
    ],
    [
      "acre", "amp", "ampere", "angstrom", "astronomicalunit", "atmosphere", "bale", "bar", "barrel", "baud",
      "becquerel", "bel", "bit", "btu", "bu", "bushel", "byte", "calorie", "candela", "carat",
      "chain", "chi", "cho", "coulomb", "cubicfoot", "cubicinch", "cubicmeter", "cubit", "cun", "curie",
      "dan", "decibel", "dozen", "dpi", "dram", "ell", "em", "en", "farad", "fathom",
      "fen", "fluidounce", "footcandle", "furlong", "gauss", "gigabyte", "gigahertz", "gigawatt", "grain", "gray",
      "gross", "hand", "hectare", "henry", "hertz", "horsepower", "hundredweight", "joule", "kelvin", "ken",
      "kilobyte", "kilocalorie", "kilohertz", "kilowatt", "kilowatthour", "knot", "kph", "league", "liang", "lightyear",
      "link", "lumen", "lux", "mach", "maund", "megabyte", "megahertz", "megawatt", "metricton", "microgram",
      "micrometer", "milligram", "milliliter", "mmhg", "mole", "mph", "nanometer", "nauticalmile", "newton", "ohm",
      "pace", "parsec", "partspermillion", "pascal", "peck", "percent", "permille", "petabyte", "pica", "pixel",
      "point", "ppi", "ppm", "psi", "quire", "rad", "radian", "rankine", "ream", "rem",
      "ri", "rod", "roentgen", "score", "seer", "sievert", "span", "squarefoot", "squaremeter", "squaremile",
      "steradian", "stone", "tablespoon", "teaspoon", "terabyte", "tesla", "tola", "torr", "troyounce", "tsubo",
      "volt", "watt", "weber"
    ],
    [
      "abampere", "abcoulomb", "abfarad", "abhenry", "abohm", "abvolt", "are", "arshin", "barn", "barye",
      "bohrradius", "boll", "bolt", "brass", "butt", "cable", "cental", "chaldron", "clove", "cord",
      "cran", "doe", "dyne", "erg", "firkin", "fother", "franklin", "frigorie", "geun", "gilbert",
      "gill", "go", "gwan", "hogshead", "hop", "ja", "jang", "jeongbo", "jo", "kan",
      "kilderkin", "kip", "koku", "lambert", "last", "li", "mal", "maxwell", "mickey", "mil",
      "minim", "monme", "morgen", "nyang", "oersted", "pennyweight", "perch", "pin", "pipe", "pole",
      "pood", "poundal", "puncheon", "pyeong", "qian", "quarter", "rood", "sabin", "seom", "shaku",
      "sho", "sun", "tan", "to", "vara", "verst"
    ]
  ],
  // Name a movie genre
  111: [
    [
      "action", "adventure", "comedy", "drama", "fantasy", "horror", "romance", "sciencefiction", "thriller"
    ],
    [
      "actioncomedy", "actionthriller", "animation", "blackcomedy", "bodyhorror", "cosmichorror", "courtroomdrama", "crime", "crimedrama", "documentary",
      "folkhorror", "legaldrama", "medicaldrama", "musical", "mystery", "politicalthriller", "romanticdrama", "satire", "slapstickcomedy", "spythriller",
      "supernaturalhorror", "western"
    ],
    [
      "alieninvasion", "alternatehistory", "biographical", "biopic", "childrens", "comingofage", "courtroom", "cyberpunk", "darkcomedy", "disaster",
      "dystopian", "dystopianfiction", "epic", "family", "foundfootage", "foundfootagehorror", "gangsterfilm", "gothichorror", "hardsciencefiction", "heist",
      "heistfilm", "historical", "kungfu", "martialarts", "mockumentary", "monster", "monsterhorror", "paranormal", "piratefilm", "political",
      "postapocalyptic", "postapocalypticfilm", "prisonfilm", "psychologicalhorror", "psychologicalthriller", "roadmovie", "romanticcomedy", "shortfilm", "silentfilm", "slasher",
      "spaceopera", "sports", "spy", "steampunk", "superhero", "supernatural", "survivalhorror", "swashbuckler", "teen", "timetravelfilm",
      "vampirehorror", "war", "zombiehorror"
    ],
    [
      "acidwestern", "arthouse", "avantgarde", "docudrama", "ecohorror", "elevatedhorror", "experimental", "expressionist", "filmnoir", "gunfu",
      "kaijufilm", "kitchensinkdrama", "kitchensinkrealism", "martialartscomedy", "neonoir", "neorealism", "peplum", "poliziotteschi", "revisionistwestern", "samuraifilm",
      "screwball", "socialrealism", "spaghettiwestern", "surrealist", "technoir", "technothriller", "tokusatsu"
    ]
  ],
  // Name a natural disaster
  112: [
    [
      "earthquake", "flood", "hurricane", "tornado", "tsunami", "volcaniceruption", "wildfire"
    ],
    [
      "avalanche", "blizzard", "bushfire", "coastalflood", "debrisflow", "drought", "extremecold", "extremeheat", "forestfire", "grassfire",
      "groundcollapse", "heatwave", "landslide", "landsubsidence", "riverflood", "rockfall", "stormtide", "urbanflood"
    ],
    [
      "cyclone", "drylightningstorm", "duststorm", "firestorm", "flashflood", "glacialflood", "hailstorm", "iceavalanche", "icejamflood", "icestorm",
      "mudslide", "peatfire", "phreaticeruption", "pyroclasticsurge", "rainonsnowflood", "sinkhole", "slabavalanche", "snowavalanche", "stormsurge", "thunderstorm",
      "tropicalstorm", "typhoon", "volcanicashfall", "volcanicgasrelease", "volcaniclandslide", "volcanictsunami", "wetavalanche"
    ],
    [
      "atmosphericriver", "coastalinundation", "derecho", "lahar", "megadrought", "meteotsunami", "noreaster", "pyroclasticflow", "rockavalanche", "seiche",
      "submarinelandslide", "submarinevolcaniceruption"
    ]
  ],
  // Name a spacecraft or space mission
  113: [
    [
      "apollo11", "artemis", "hubble", "hubblespacetelescope", "internationalspacestation", "jameswebbspacetelescope", "marsrover", "spaceshuttle", "voyager1"
    ],
    [
      "apollo1", "apollo10", "apollo12", "apollo13", "apollo14", "apollo15", "apollo16", "apollo7", "apollo9", "artemisi",
      "atlantisshuttle", "challengershuttle", "columbiashuttle", "curiosity", "discoveryshuttle", "endeavourshuttle", "enterpriseshuttle", "insightlander", "marspathfinder", "opportunityrover",
      "perseverance", "phoenixlander", "sojournerrover", "spacexdragon", "spiritrover", "voyager2"
    ],
    [
      "adityal1", "apollo17", "apollo8", "cassini", "chandrayaan1", "chandrayaan2", "chandrayaan3", "change1", "change2", "change3",
      "change4", "change5", "change6", "cheollian1", "crewdragon", "danuri", "eirsat1", "exomarstracegasorbiter", "galileo", "gemini",
      "gemini10", "gemini11", "gemini12", "gemini3", "gemini4", "gemini5", "gemini6a", "gemini7", "gemini8", "gemini9a",
      "geokompsat2a", "geokompsat2b", "hayabusa", "hopemarsmission", "huygens", "juno", "kaguya", "kitsat1", "kitsat2", "kitsat3",
      "kompsat1", "kompsat2", "kompsat3", "kompsat3a", "kompsat5", "luna2", "mangalyaan", "mariner4", "marsexpress", "marsglobalsurveyor",
      "marsodyssey", "marsreconnaissanceorbiter", "maven", "mercury", "mercuryatlas6", "mercuryatlas7", "mercuryatlas8", "mercuryatlas9", "mercuryredstone3", "mercuryredstone4",
      "mir", "naro1", "newhorizons", "nextsat1", "nextsat2", "nuri", "osirisrex", "parkersolarprobe", "philae", "rosetta",
      "salyut", "skylab", "solarorbiter", "soyuz", "sputnik1", "sputnik2", "sputnik3", "starliner", "stsat1", "stsat2c",
      "stsat3", "tiangong", "tianwen1", "tianwen2", "venera7", "venera9", "viking1", "viking2", "voskhod1", "voskhod2",
      "vostok1", "vostok6"
    ],
    [
      "alouette1", "bepicolombo", "clementine", "comptongammarayobservatory", "dawnspacecraft", "deepimpact", "deepspace1", "deepspace2", "deepspace4", "dragonflymission",
      "einsteinprobe", "europaclipper", "europalander", "exomars", "genesisspacecraft", "giotto", "herschelspaceobservatory", "hipparcos", "ikaros", "juice",
      "lightsail2", "lucyspacecraft", "luna1", "luna10", "luna16", "luna17", "luna20", "luna21", "luna24", "luna3",
      "luna9", "lunarprospector", "lunokhod1", "lunokhod2", "magellanspacecraft", "mariner10", "mariner2", "mariner5", "mariner6", "mariner7",
      "mariner9", "messenger", "nearshoemaker", "phobosgrunt", "pioneer10", "pioneer11", "ranger7", "ranger8", "ranger9", "rosalindfranklinrover",
      "spektrrg", "stardust", "surveyor1", "surveyor3", "surveyor5", "surveyor6", "surveyor7", "tdrs", "venera10", "venera11",
      "venera12", "venera13", "venera14", "venera15", "venera16", "venera4", "venera5", "venera6", "venera8", "zond7"
    ]
  ],
  // Name a country with an A in its name
  114: [
    [
      "australia", "brazil", "canada", "china", "france", "germany", "india", "italy", "japan", "russia",
      "southkorea", "spain", "unitedstates"
    ],
    [
      "argentina", "austria", "colombia", "cuba", "denmark", "finland", "indonesia", "ireland", "israel", "netherlands",
      "newzealand", "northkorea", "norway", "pakistan", "poland", "portugal", "saudiarabia", "southafrica", "switzerland", "thailand",
      "ukraine", "vietnam"
    ],
    [
      "afghanistan", "algeria", "bangladesh", "belarus", "bulgaria", "cambodia", "costarica", "croatia", "czechia", "dominicanrepublic",
      "ecuador", "ethiopia", "ghana", "guatemala", "haiti", "hungary", "iceland", "iran", "iraq", "jamaica",
      "kazakhstan", "kenya", "madagascar", "malaysia", "mongolia", "nepal", "nigeria", "palestine", "panama", "qatar",
      "romania", "serbia", "singapore", "srilanka", "syria", "taiwan", "tanzania", "tunisia", "unitedarabemirates", "uruguay",
      "venezuela", "zimbabwe"
    ],
    [
      "albania", "angola", "armenia", "azerbaijan", "bahamas", "bahrain", "bhutan", "bolivia", "bosniaandherzegovina", "botswana",
      "cameroon", "chad", "democraticrepublicofthecongo", "elsalvador", "estonia", "georgia", "guinea", "guyana", "honduras", "jordan",
      "kuwait", "kyrgyzstan", "laos", "latvia", "lebanon", "liberia", "libya", "lithuania", "malawi", "maldives",
      "mali", "malta", "moldova", "monaco", "mozambique", "myanmar", "namibia", "nicaragua", "northmacedonia", "oman",
      "papuanewguinea", "paraguay", "rwanda", "senegal", "slovakia", "slovenia", "somalia", "southsudan", "sudan", "suriname",
      "tajikistan", "trinidadandtobago", "turkmenistan", "uganda", "uzbekistan", "vaticancity", "zambia"
    ]
  ],
  // Name a country with an E in its name
  115: [
    [
      "france", "germany", "mexico", "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "argentina", "belgium", "chile", "denmark", "egypt", "greece", "indonesia", "ireland", "israel", "netherlands",
      "newzealand", "northkorea", "peru", "philippines", "sweden", "switzerland", "turkey", "ukraine", "vietnam"
    ],
    [
      "algeria", "bangladesh", "belarus", "czechia", "dominicanrepublic", "ecuador", "ethiopia", "guatemala", "iceland", "kenya",
      "nepal", "nigeria", "palestine", "serbia", "singapore", "unitedarabemirates", "venezuela", "zimbabwe"
    ],
    [
      "armenia", "azerbaijan", "belize", "bosniaandherzegovina", "cameroon", "cotedivoire", "democraticrepublicofthecongo", "elsalvador", "estonia", "georgia",
      "guinea", "lebanon", "liberia", "luxembourg", "maldives", "montenegro", "mozambique", "niger", "northmacedonia", "papuanewguinea",
      "republicofthecongo", "senegal", "slovenia", "suriname", "turkmenistan", "uzbekistan", "yemen"
    ]
  ],
  // Name a country with an R in its name
  116: [
    [
      "australia", "brazil", "france", "germany", "russia", "southkorea"
    ],
    [
      "argentina", "austria", "denmark", "greece", "ireland", "israel", "netherlands", "northkorea", "norway", "peru",
      "portugal", "saudiarabia", "southafrica", "switzerland", "turkey", "ukraine"
    ],
    [
      "algeria", "belarus", "bulgaria", "costarica", "croatia", "dominicanrepublic", "ecuador", "hungary", "iran", "iraq",
      "madagascar", "morocco", "nigeria", "qatar", "romania", "serbia", "singapore", "srilanka", "syria", "unitedarabemirates",
      "uruguay"
    ],
    [
      "armenia", "azerbaijan", "bahrain", "bosniaandherzegovina", "burundi", "cameroon", "cotedivoire", "cyprus", "democraticrepublicofthecongo", "elsalvador",
      "georgia", "honduras", "jordan", "kyrgyzstan", "liberia", "luxembourg", "montenegro", "myanmar", "nicaragua", "niger",
      "northmacedonia", "paraguay", "republicofthecongo", "rwanda", "suriname", "trinidadandtobago", "turkmenistan"
    ]
  ],
  // Name a country with an O in its name
  117: [
    [
      "mexico", "southkorea", "unitedkingdom"
    ],
    [
      "colombia", "indonesia", "northkorea", "norway", "poland", "portugal", "southafrica"
    ],
    [
      "cambodia", "costarica", "croatia", "dominicanrepublic", "ecuador", "ethiopia", "mongolia", "morocco", "romania", "singapore"
    ],
    [
      "angola", "bolivia", "bosniaandherzegovina", "botswana", "cameroon", "cotedivoire", "democraticrepublicofthecongo", "elsalvador", "estonia", "georgia",
      "honduras", "jordan", "kosovo", "laos", "lebanon", "luxembourg", "moldova", "monaco", "montenegro", "mozambique",
      "northmacedonia", "oman", "republicofthecongo", "slovakia", "slovenia", "somalia", "southsudan", "togo", "trinidadandtobago"
    ]
  ],
  // Name a country with no A in its name
  118: [
    [
      "mexico", "unitedkingdom"
    ],
    [
      "belgium", "chile", "egypt", "greece", "peru", "philippines", "sweden", "turkey"
    ],
    [
      "morocco"
    ],
    [
      "belize", "burundi", "cotedivoire", "cyprus", "fiji", "kosovo", "luxembourg", "montenegro", "niger", "republicofthecongo",
      "togo", "yemen"
    ]
  ],
  // Name a country starting with a vowel
  119: [
    [
      "australia", "india", "italy", "unitedkingdom", "unitedstates"
    ],
    [
      "argentina", "austria", "egypt", "indonesia", "ireland", "israel", "ukraine"
    ],
    [
      "afghanistan", "algeria", "ecuador", "ethiopia", "iceland", "iran", "iraq", "unitedarabemirates", "uruguay"
    ],
    [
      "albania", "angola", "armenia", "azerbaijan", "elsalvador", "estonia", "oman", "uganda", "uzbekistan"
    ]
  ],
  // Name a country ending in A
  120: [
    [
      "australia", "canada", "china", "india", "russia", "southkorea"
    ],
    [
      "argentina", "austria", "colombia", "cuba", "indonesia", "northkorea", "saudiarabia", "southafrica"
    ],
    [
      "algeria", "bulgaria", "cambodia", "costarica", "croatia", "czechia", "ethiopia", "ghana", "guatemala", "jamaica",
      "kenya", "malaysia", "mongolia", "nigeria", "panama", "romania", "serbia", "srilanka", "syria", "tanzania",
      "tunisia", "venezuela"
    ],
    [
      "albania", "angola", "armenia", "bolivia", "bosniaandherzegovina", "botswana", "estonia", "georgia", "guinea", "guyana",
      "latvia", "liberia", "libya", "lithuania", "malta", "moldova", "namibia", "nicaragua", "northmacedonia", "papuanewguinea",
      "rwanda", "slovakia", "slovenia", "somalia", "uganda", "zambia"
    ]
  ],
  // Name a country ending in N
  121: [
    [
      "japan", "spain"
    ],
    [
      "pakistan", "sweden"
    ],
    [
      "afghanistan", "iran", "kazakhstan", "taiwan"
    ],
    [
      "azerbaijan", "bahrain", "bhutan", "cameroon", "jordan", "kyrgyzstan", "lebanon", "oman", "southsudan", "sudan",
      "tajikistan", "turkmenistan", "uzbekistan", "yemen"
    ]
  ],
  // Name a country with 5 or 6 letters
  122: [
    [
      "brazil", "canada", "china", "france", "india", "italy", "japan", "mexico", "russia", "spain"
    ],
    [
      "chile", "egypt", "greece", "israel", "norway", "poland", "sweden", "turkey"
    ],
    [
      "ghana", "haiti", "kenya", "nepal", "panama", "qatar", "serbia", "syria", "taiwan"
    ],
    [
      "angola", "belize", "bhutan", "cyprus", "guinea", "guyana", "jordan", "kosovo", "kuwait", "latvia",
      "libya", "malawi", "malta", "monaco", "niger", "rwanda", "sudan", "uganda", "yemen", "zambia"
    ]
  ],
  // Name a country with a repeated letter
  123: [
    [
      "australia", "canada", "india", "japan", "russia", "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "argentina", "austria", "colombia", "finland", "greece", "indonesia", "netherlands", "newzealand", "northkorea", "pakistan",
      "philippines", "saudiarabia", "southafrica", "sweden", "thailand"
    ],
    [
      "afghanistan", "algeria", "bangladesh", "bulgaria", "cambodia", "costarica", "croatia", "czechia", "dominicanrepublic", "ethiopia",
      "ghana", "guatemala", "haiti", "jamaica", "kazakhstan", "madagascar", "malaysia", "mongolia", "morocco", "nigeria",
      "palestine", "panama", "qatar", "romania", "srilanka", "taiwan", "tanzania", "tunisia", "unitedarabemirates", "uruguay",
      "venezuela", "zimbabwe"
    ],
    [
      "albania", "angola", "armenia", "azerbaijan", "bahamas", "bahrain", "belize", "bolivia", "bosniaandherzegovina", "botswana",
      "burundi", "cameroon", "cotedivoire", "democraticrepublicofthecongo", "elsalvador", "fiji", "georgia", "guyana", "kosovo", "kyrgyzstan",
      "latvia", "lebanon", "liberia", "lithuania", "luxembourg", "malawi", "malta", "moldova", "monaco", "montenegro",
      "mozambique", "myanmar", "namibia", "nicaragua", "northmacedonia", "papuanewguinea", "paraguay", "republicofthecongo", "rwanda", "senegal",
      "slovakia", "somalia", "southsudan", "tajikistan", "togo", "trinidadandtobago", "turkmenistan", "uganda", "vaticancity", "yemen",
      "zambia"
    ]
  ],
  // Name a country with at least 10 letters
  124: [
    [
      "southkorea", "unitedkingdom", "unitedstates"
    ],
    [
      "netherlands", "newzealand", "northkorea", "philippines", "saudiarabia", "southafrica", "switzerland"
    ],
    [
      "afghanistan", "bangladesh", "dominicanrepublic", "kazakhstan", "madagascar", "unitedarabemirates"
    ],
    [
      "azerbaijan", "bosniaandherzegovina", "cotedivoire", "democraticrepublicofthecongo", "elsalvador", "kyrgyzstan", "luxembourg", "montenegro", "mozambique", "northmacedonia",
      "papuanewguinea", "republicofthecongo", "southsudan", "tajikistan", "trinidadandtobago", "turkmenistan", "uzbekistan", "vaticancity"
    ]
  ],
  // Name a country with a star on its flag
  125: [
    [
      "australia", "brazil", "china", "unitedstates"
    ],
    [
      "chile", "cuba", "israel", "newzealand", "northkorea", "pakistan", "philippines", "turkey", "vietnam"
    ],
    [
      "algeria", "ethiopia", "ghana", "malaysia", "morocco", "panama", "singapore", "syria", "tunisia", "venezuela",
      "zimbabwe"
    ],
    [
      "angola", "azerbaijan", "bosniaandherzegovina", "burundi", "cameroon", "democraticrepublicofthecongo", "honduras", "jordan", "kosovo", "liberia",
      "libya", "mozambique", "myanmar", "papuanewguinea", "paraguay", "senegal", "slovenia", "somalia", "southsudan", "suriname",
      "tajikistan", "togo", "turkmenistan", "uzbekistan"
    ]
  ],
  // Name a country with horizontal stripes on its flag
  126: [
    [
      "germany", "india", "russia", "spain", "unitedstates"
    ],
    [
      "argentina", "austria", "colombia", "cuba", "egypt", "greece", "indonesia", "israel", "netherlands", "northkorea",
      "philippines", "poland", "thailand", "ukraine"
    ],
    [
      "belarus", "bulgaria", "cambodia", "costarica", "czechia", "ecuador", "ethiopia", "ghana", "haiti", "hungary",
      "iran", "iraq", "kenya", "madagascar", "malaysia", "palestine", "serbia", "singapore", "syria", "unitedarabemirates",
      "uruguay", "venezuela", "zimbabwe"
    ],
    [
      "angola", "armenia", "azerbaijan", "bahamas", "bolivia", "botswana", "elsalvador", "estonia", "honduras", "jordan",
      "kuwait", "laos", "latvia", "lebanon", "liberia", "libya", "lithuania", "luxembourg", "malawi", "monaco",
      "myanmar", "nicaragua", "niger", "oman", "paraguay", "rwanda", "slovakia", "slovenia", "southsudan", "sudan",
      "suriname", "tajikistan", "togo", "uganda", "uzbekistan", "yemen"
    ]
  ],
  // Name a country with vertical stripes on its flag
  127: [
    [
      "canada", "france", "italy", "mexico"
    ],
    [
      "belgium", "ireland", "pakistan", "peru", "portugal"
    ],
    [
      "algeria", "guatemala", "madagascar", "mongolia", "nigeria", "romania", "srilanka", "unitedarabemirates"
    ],
    [
      "cameroon", "chad", "cotedivoire", "guinea", "mali", "moldova", "oman", "senegal", "vaticancity"
    ]
  ],
  // Name a country with a triangle on its flag
  128: [
    [
    ],
    [
      "cuba", "philippines", "southafrica"
    ],
    [
      "czechia", "jamaica", "nepal", "palestine", "zimbabwe"
    ],
    [
      "bahamas", "bosniaandherzegovina", "burundi", "guyana", "jordan", "mozambique", "papuanewguinea", "southsudan", "sudan"
    ]
  ],
  // Name a country with a sun or crescent moon on its flag
  129: [
    [
      "japan"
    ],
    [
      "argentina", "pakistan", "philippines", "turkey"
    ],
    [
      "algeria", "bangladesh", "ecuador", "kazakhstan", "malaysia", "nepal", "singapore", "taiwan", "tunisia", "uruguay"
    ],
    [
      "azerbaijan", "kyrgyzstan", "libya", "malawi", "maldives", "namibia", "niger", "northmacedonia", "rwanda", "turkmenistan",
      "uzbekistan"
    ]
  ],
  // Name a country with green as a main flag color
  130: [
    [
      "brazil", "india", "italy", "mexico"
    ],
    [
      "ireland", "pakistan", "portugal", "saudiarabia", "southafrica"
    ],
    [
      "algeria", "bangladesh", "belarus", "bulgaria", "ethiopia", "ghana", "hungary", "iran", "iraq", "jamaica",
      "kenya", "madagascar", "morocco", "nigeria", "palestine", "srilanka", "syria", "tanzania", "unitedarabemirates", "zimbabwe"
    ],
    [
      "azerbaijan", "bolivia", "burundi", "cameroon", "guinea", "guyana", "jordan", "kuwait", "lebanon", "libya",
      "lithuania", "malawi", "maldives", "mali", "mozambique", "myanmar", "namibia", "niger", "oman", "republicofthecongo",
      "rwanda", "senegal", "southsudan", "sudan", "suriname", "tajikistan", "togo", "turkmenistan", "uzbekistan", "zambia"
    ]
  ],
  // Name a country with no land borders
  131: [
    [
      "australia", "japan"
    ],
    [
      "cuba", "newzealand", "philippines"
    ],
    [
      "iceland", "jamaica", "madagascar", "singapore", "srilanka", "taiwan"
    ],
    [
      "bahamas", "bahrain", "cyprus", "fiji", "maldives", "malta", "trinidadandtobago"
    ]
  ],
  // Name a country crossed by the Equator (land or waters)
  132: [
    [
      "brazil"
    ],
    [
      "colombia", "indonesia"
    ],
    [
      "ecuador", "kenya"
    ],
    [
      "democraticrepublicofthecongo", "maldives", "republicofthecongo", "somalia", "uganda"
    ]
  ],
  // Name a country smaller than Ireland (by area)
  133: [
    [
    ],
    [
      "belgium", "denmark", "israel", "netherlands", "switzerland"
    ],
    [
      "costarica", "croatia", "dominicanrepublic", "haiti", "jamaica", "palestine", "qatar", "singapore", "srilanka", "taiwan"
    ],
    [
      "albania", "armenia", "bahamas", "bahrain", "belize", "bhutan", "bosniaandherzegovina", "burundi", "cyprus", "elsalvador",
      "estonia", "fiji", "georgia", "kosovo", "kuwait", "latvia", "lebanon", "lithuania", "luxembourg", "maldives",
      "malta", "moldova", "monaco", "montenegro", "northmacedonia", "rwanda", "slovakia", "slovenia", "togo", "trinidadandtobago",
      "vaticancity"
    ]
  ],
  // Name a country with an animal on its flag (including arms)
  134: [
    [
      "mexico", "spain"
    ],
    [
      "austria", "egypt", "peru"
    ],
    [
      "croatia", "ecuador", "guatemala", "kazakhstan", "serbia", "srilanka", "zimbabwe"
    ],
    [
      "albania", "bhutan", "bolivia", "fiji", "malta", "moldova", "montenegro", "papuanewguinea", "paraguay", "uganda",
      "zambia"
    ]
  ],
  // Name an element named after a place on Earth
  135: [
    [
      "francium"
    ],
    [
      "americium", "californium", "copper", "europium", "germanium", "magnesium", "polonium"
    ],
    [
      "gallium", "scandium", "strontium"
    ],
    [
      "berkelium", "erbium", "manganese", "moscovium", "nihonium", "ruthenium", "tennessine", "terbium", "yttrium"
    ]
  ],
  // Name an animal beginning with S
  136: [
    [
      "shark", "sheep", "spider", "squirrel", "stickinsect"
    ],
    [
      "snake"
    ],
    [
      "sable", "sailfish", "salamander", "salmon", "sambar", "sandcat", "sanddollar", "sandpiper", "sardine", "scallop",
      "scorpion", "seaanemone", "seacucumber", "seagull", "seal", "sealion", "seaotter", "seasponge", "seaturtle", "serval",
      "shrew", "shrimp", "siamang", "skate", "skink", "skunk", "skylark", "slug", "smallmouthbass", "snail",
      "snapper", "snappingturtle", "snowleopard", "snowyowl", "sparrow", "spermwhale", "spinnerdolphin", "sponge", "spoonbill", "springbok",
      "springhare", "squid", "starfish", "starling", "stingray", "stoat", "stork", "stripedhyena", "sunbear", "swallow",
      "swan", "swift", "swordfish"
    ],
    [
      "sableantelope", "saki", "salmonshark", "saltwatercrocodile", "sandhillcrane", "saola", "savannahmonitor", "sawfish", "sawshark", "scarab",
      "scarletmacaw", "scottishterrier", "seabass", "seahorse", "seanettle", "seapen", "seaslug", "seasnake", "seaurchin", "secretarybird",
      "shearwater", "shetlandpony", "shoebill", "siamesecat", "siberianhusky", "sidestripedjackal", "sidewinder", "sifaka", "silkworm", "silverfish",
      "siphonophore", "sitatunga", "skimmer", "skua", "sloth", "slothbear", "slowloris", "slowworm", "smalleyehammerhead", "smelt",
      "snipe", "snowcrab", "snowgoose", "snowshoehare", "sole", "sparrowhawk", "spectacledbear", "spidercrab", "spidermonkey", "sportivelemur",
      "springtail", "squirrelmonkey", "stagbeetle", "steenbok", "stinkbug", "stonefish", "sturgeon", "sugarglider", "sunfish", "swallowtail",
      "swiftfox"
    ]
  ],
  // Name a language that uses a right-to-left script
  137: [
    [
      "arabic", "hebrew", "persian", "urdu"
    ],
    [
      "pashto", "yiddish"
    ],
    [
      "aramaic", "dari", "hausa", "javanese", "kashmiri", "kazakh", "kurdish", "malay", "punjabi", "sindhi",
      "uyghur"
    ],
    [
      "azerbaijani", "balochi", "bambara", "dhivehi", "fulani", "kyrgyz", "ladino", "mandinka", "rohingya", "sundanese",
      "syriac", "uzbek", "wolof"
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
      "cuba"
    ],
    [
      "costarica", "dominicanrepublic", "guatemala", "haiti", "jamaica", "panama"
    ],
    [
      "bahamas", "belize", "elsalvador", "honduras", "nicaragua", "trinidadandtobago"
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
    ],
    [
      "madagascar", "malaysia", "mongolia", "morocco"
    ],
    [
      "malawi", "maldives", "mali", "malta", "moldova", "monaco", "montenegro", "mozambique", "myanmar"
    ]
  ],
  // Name a country starting with S
  143: [
    [
      "southkorea", "spain"
    ],
    [
      "saudiarabia", "southafrica", "sweden", "switzerland"
    ],
    [
      "serbia", "singapore", "srilanka", "syria"
    ],
    [
      "senegal", "slovakia", "slovenia", "somalia", "southsudan", "sudan", "suriname"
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
      "carbon", "copper", "hydrogen", "iron", "nitrogen", "oxygen", "sodium"
    ],
    [
      "aluminium", "calcium", "chlorine", "helium", "lithium", "magnesium", "neon", "potassium", "zinc"
    ],
    [
      "argon", "boron", "chromium", "cobalt", "fluorine", "nickel", "phosphorus", "silicon", "sulfur", "titanium"
    ],
    [
      "beryllium", "manganese", "scandium", "vanadium"
    ]
  ],
  // Name a chemical element with a one-letter symbol
  149: [
    [
      "carbon", "hydrogen", "nitrogen", "oxygen"
    ],
    [
      "iodine", "potassium", "uranium"
    ],
    [
      "boron", "fluorine", "phosphorus", "sulfur"
    ],
    [
      "tungsten", "vanadium"
    ]
  ],
  // Name a US state starting with M or N
  150: [
    [
      "massachusetts", "michigan", "newjersey", "newyork"
    ],
    [
      "minnesota", "missouri", "nevada", "northcarolina"
    ],
    [
      "maine", "maryland", "mississippi", "montana", "nebraska", "newmexico"
    ],
    [
      "newhampshire", "northdakota"
    ]
  ],
  // Name a musical instrument that has strings
  151: [
    [
      "bassguitar", "guitar", "harp", "piano", "ukulele", "violin"
    ],
    [
      "banjo", "cello", "doublebass", "mandolin", "viola"
    ],
    [
      "balalaika", "bouzouki", "dulcimer", "erhu", "guzheng", "harpsichord", "koto", "lute", "lyre", "oud",
      "pipa", "shamisen", "sitar", "zither"
    ],
    [
      "autoharp", "charango", "clavichord", "gayageum", "geomungo", "haegeum", "hurdygurdy", "kora", "nyckelharpa", "santoor",
      "sarod", "veena"
    ]
  ],
  // Name a marsupial
  152: [
    [
      "kangaroo", "koala", "opossum", "wallaby", "wombat"
    ],
    [
      "bandicoot", "quokka", "sugarglider", "tasmaniandevil"
    ],
    [
      "bilby", "commonbrushtailpossum", "commonringtailpossum", "numbat", "pademelon", "quoll", "woylie"
    ],
    [
      "antechinus", "commonopossum", "cuscus", "dunnart", "easterngreykangaroo", "feathertailglider", "greaterbilby", "greaterglider", "honeypossum", "kowari",
      "marsupialmole", "phascogale", "potoroo", "redkangaroo"
    ]
  ],
  // Name a five-letter English word starting with S and ending in E
  153: [
    [
      "sauce", "scale", "scare", "scene", "score", "sense", "shade", "shake", "shape", "share",
      "shine", "since", "skate", "slice", "slide", "slime", "slope", "smile", "smoke", "snake",
      "snipe", "solve", "space", "spare", "spice", "spite", "spoke", "stage", "state", "stone",
      "store", "stove", "style", "suede", "suite", "swipe"
    ],
    [
      "seize", "serve", "shame", "shone", "slave", "spine"
    ],
    [
      "sable", "sabre", "segue", "shore", "siege", "singe", "smite", "smote", "stake", "stoke"
    ],
    [
      "salle", "saute", "scope", "scree", "sedge", "seine", "shave", "shove", "slake", "slate",
      "spade", "spike", "spire", "spore", "spree", "stale", "stare", "stele", "stile", "stole",
      "swore"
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
      "geese", "greet", "gully", "heels", "hoofs", "keels", "keeps", "leeks", "loons", "loops",
      "moose", "mossy", "noons", "offal", "palls", "pally", "peeks", "polls", "poofs", "poops",
      "queer", "reeks", "reels", "roofs", "roots", "seeps", "sissy", "snoot", "sooth", "spool",
      "swill", "teeny", "tells", "thees", "tills", "troll", "truss", "tubby", "tutti", "tween",
      "wally", "weedy", "weeps", "wills", "woody", "woofs", "wools"
    ],
    [
      "abbey", "abyss", "adder", "allay", "aloof", "amiss", "baggy", "barre", "brood", "cooks",
      "crass", "creed", "creek", "creep", "cuffs", "droop", "ennui", "erred", "femme", "foods",
      "frill", "giddy", "gruff", "halls", "harry", "kills", "levee", "masse", "meets", "moods",
      "motto", "ninny", "peers", "pills", "pools", "puffs", "putty", "quell", "quill", "reeds",
      "repps", "salle", "sally", "scoop", "scoot", "seeds", "seedy", "seeks", "seers", "sloop",
      "sneer", "spree", "sully", "wells", "wooer", "yells"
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
      "careless", "clueless", "colorless", "endless", "fearless", "flawless", "harmless", "homeless", "hopeless", "jobless",
      "lifeless", "limitless", "painless", "priceless", "reckless", "restless", "selfless", "timeless", "useless", "wireless"
    ],
    [
      "senseless", "unless"
    ],
    [
      "armless", "backless", "beardless", "blameless", "bloodless", "bodiless", "boneless", "brainless", "braless", "brandless",
      "charmless", "cheerless", "costless", "countless", "dateless", "doubtless", "dreamless", "dustless", "earless", "edgeless",
      "eyeless", "faithless", "fatless", "faultless", "fireless", "fleshless", "footless", "formless", "gainless", "glassless",
      "goalless", "gutless", "handless", "heedless", "helpless", "hornless", "horseless", "houseless", "joyless", "kindless",
      "kingless", "leafless", "lidless", "lightless", "limbless", "listless", "lossless", "massless", "powerless", "roofless",
      "seedless", "shirtless", "shoeless", "sleepless", "starless", "sunless", "toneless", "waterless", "windless", "worthless"
    ],
    [
      "aimless", "artless", "aweless", "bootless", "boundless", "brakeless", "briefless", "brimless", "causeless", "ceaseless",
      "chinless", "cloudless", "crestless", "cureless", "dauntless", "deathless", "ductless", "echoless", "egoless", "errorless",
      "fadeless", "forceless", "fruitless", "gormless", "graceless", "heartless", "heelless", "hurtless", "jawless", "jointless",
      "landless", "lawless", "linerless", "luckless", "merciless", "mirthless", "needless", "pathless", "pitiless", "ruthless",
      "scentless", "shameless", "shapeless", "sightless", "spaceless", "stemless", "stoneless", "tailless", "tearless", "tireless",
      "toothless", "trackless", "treeless", "valueless"
    ]
  ],
  // Name an English word ending in TION (6 to 8 letters)
  159: [
    [
      "action", "addition", "auction", "caption", "caution", "creation", "donation", "election", "fiction", "function",
      "lotion", "motion", "nation", "notion", "option", "portion", "position", "potion", "question", "reaction",
      "relation", "section", "solution", "station", "tuition", "vacation"
    ],
    [
      "emotion", "junction", "ligation", "mention", "petition", "taxation"
    ],
    [
      "adaption", "adoption", "aeration", "ambition", "curation", "devotion", "duration", "edition", "eruption", "eviction",
      "exertion", "faction", "fixation", "friction", "ideation", "location", "sanction", "sedition", "suction", "traction",
      "vexation", "vocation"
    ],
    [
      "ablution", "abortion", "cation", "cooption", "elation", "equation", "erection", "exaction", "flection", "fraction",
      "inaction", "laxation", "libation", "locution", "munition", "negation", "novation", "oration", "ration", "rotation",
      "venation", "volition", "zonation"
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
      "bengal", "britishshorthair", "mainecoon", "persian", "ragdoll", "siamese"
    ],
    [
      "scottishfold", "sphynx"
    ],
    [
      "abyssinian", "americanbobtail", "americanshorthair", "americanwirehair", "balinese", "bombay", "burmese", "exoticshorthair", "himalayan", "lykoi",
      "munchkin", "norwegianforestcat", "peterbald", "ragamuffin", "russianblue", "savannah", "siberian", "snowshoe", "toyger"
    ],
    [
      "aegean", "americancurl", "australianmist", "bambino", "birman", "brazilianshorthair", "burmilla", "chartreux", "colorpointshorthair", "cornishrex",
      "devonrex", "donskoy", "dragonli", "dwelf", "egyptianmau", "europeanshorthair", "germanrex", "havanabrown", "highlander", "japanesebobtail",
      "javanese", "khaomanee", "kurilianbobtail", "manx", "nebelung", "ocicat", "orientallonghair", "orientalshorthair", "pixiebob", "serengeti",
      "sokoke", "tonkinese", "turkishangora", "turkishvan"
    ]
  ],
  // Name a type of freshwater fish
  162: [
    [
      "bass", "betta", "carp", "catfish", "goldfish", "guppy", "koi", "trout"
    ],
    [
      "piranha"
    ],
    [
      "alligatorgar", "angelfish", "blackcrappie", "bluecatfish", "bluegill", "brooktrout", "browntrout", "bulltrout", "channelcatfish", "crappie",
      "cutthroattrout", "discus", "flatheadcatfish", "goldentrout", "largemouthbass", "molly", "neontetra", "oscar", "perch", "pike",
      "rainbowtrout", "salmon", "smallmouthbass", "sturgeon", "tilapia", "walleye"
    ],
    [
      "arapaima", "archerfish", "arcticchar", "arowana", "belugasturgeon", "blackbullhead", "bowfin", "brownbullhead", "chub", "cisco",
      "danio", "dollyvarden", "europeanperch", "floridagar", "freshwaterdrum", "gar", "glasscatfish", "gourami", "grayling", "greensunfish",
      "loach", "muskellunge", "plecostomus", "roach", "tench"
    ]
  ],
  // Name a type of mushroom (edible or poisonous)
  163: [
    [
      "buttonmushroom", "enoki", "oystermushroom", "portobello", "shiitake"
    ],
    [
      "flyagaric", "lionsmane", "morel"
    ],
    [
      "chanterelle", "chickenofthewoods", "cremini", "deathcap", "kingoystermushroom", "maitake", "porcini", "shaggymane"
    ],
    [
      "blackmorel", "blacktrumpet", "blueoystermushroom", "caesarsmushroom", "commonpuffball", "destroyingangel", "hedgehogmushroom", "matsutake", "puffball", "reishi",
      "shaggyparasol", "shimeji", "turkeytail", "woodear"
    ]
  ],
  // Name a type of cake
  164: [
    [
      "birthdaycake", "carrotcake", "cheesecake", "chocolatecake", "icecreamcake", "lemoncake", "spongecake", "vanillacake"
    ],
    [
      "blackforestcake", "redvelvetcake"
    ],
    [
      "angelfoodcake", "bananacake", "bundtcake", "coconutcake", "coffeecake", "financier", "fruitcake", "fudgecake", "genoise", "germanchocolatecake",
      "gooeybuttercake", "hotmilkcake", "japanesecottoncheesecake", "marblecake", "matcharollcake", "moltenchocolatecake", "mooncake", "poundcake", "strawberryshortcake", "swissroll",
      "treslechescake"
    ],
    [
      "basbousa", "battenbergcake", "bibingka", "bienenstich", "cassata", "cassavacake", "castella", "chiffoncake", "dacquoise", "dundeecake",
      "fantacake", "figcake", "flancake", "fondantfancy", "frankfurterkranz", "frogcake", "garashcake", "ghevar", "hevvacake", "hummingbirdcake",
      "kladdkaka", "kransekake", "lamington", "madeiracake", "madeleine", "magiccake", "mikadocake", "mimosacake", "moraviansugarcake", "operacake",
      "sachertorte", "upsidedowncake", "victoriasponge"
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
      "biryani", "friedrice", "ricepudding", "risotto", "sushi"
    ],
    [
      "bibimbap", "onigiri", "paella"
    ],
    [
      "arrozconpollo", "chickenandrice", "congee", "dalbhat", "hoppinjohn", "jambalaya", "jollofrice", "kheer", "kimbap", "kimchifriedrice",
      "kushari", "lemang", "lomaigai", "lontong", "mangostickyrice", "nasigoreng", "nasilemak", "nurungji", "okowa", "pabelloncriollo",
      "redbeansandrice", "riceandpeas", "ricenoodleroll", "ricepilaf", "stuffedpeppers"
    ],
    [
      "arancini", "arrozcongandules", "arrozdoce", "danbauk", "diridjondjon", "dirtyrice", "dolma", "espasol", "goto", "gyudon",
      "hainanesechickenrice", "hainanesecurryrice", "havijpolo", "hsihtamin", "jeerarice", "katsudon", "kedgeree", "khaolam", "khaonapet", "khaopad",
      "khaophatkaphrao", "khaotommat", "khaotompla", "khaoyam", "kharcho", "khichdi", "kiampong", "kiribath", "kongbap", "kuning",
      "kutsinta", "lemper", "lepet", "locomoco", "locrio", "loobiapolo", "mujaddara", "ofadarice", "ogokbap", "omurice",
      "oyakodon", "pakhala", "palitaw", "pastil", "pongal", "ricebath", "rizcasimir", "rizgras", "tahdig", "takikomigohan"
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
      "granite", "limestone", "marble", "sandstone", "slate"
    ],
    [
      "basalt", "obsidian", "pumice"
    ],
    [
      "chalk", "coal", "conglomerate", "flint", "shale"
    ],
    [
      "andesite", "argillite", "bandedironformation", "breccia", "calcarenite", "carbonatite", "charnockite", "chert", "claystone", "coquina",
      "dacite", "diatomite", "diorite", "dolostone", "gabbro", "gneiss", "granodiorite", "greywacke", "gritstone", "ironstone",
      "lamprophyre", "lignite", "monzonite", "mudstone", "norite", "pegmatite", "quartzite", "rhyolite", "schist", "scoria",
      "siltstone", "travertine", "tuff"
    ]
  ],
  // Name a percussion instrument
  175: [
    [
      "cymbal", "drum", "tambourine", "xylophone"
    ],
    [
      "cowbell", "gong", "triangle"
    ],
    [
      "bassdrum", "bongo", "carillon", "castanets", "celesta", "chime", "chimebar", "chinacymbal", "clapper", "clapstick",
      "claves", "conga", "crashcymbal", "djembe", "handbells", "maracas", "marimba", "shaker", "snaredrum", "steelpan",
      "talkingdrum", "timpani", "vibraphone", "woodblock"
    ],
    [
      "agogo", "bodhran", "cabasa", "cajon", "calung", "candombedrums", "caxixi", "chenda", "chimta", "cocktaildrum",
      "crotale", "crystallophone", "dabakan", "daf", "damaru", "darbuka", "davul", "guiro", "logdrum", "tabla",
      "tubularbells"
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
      "americanfootball", "baseball", "basketball", "bowling", "cricket", "dodgeball", "golf", "rugby", "soccer", "softball",
      "tabletennis", "tennis", "volleyball"
    ],
    [
      "croquet", "pickleball", "waterpolo"
    ],
    [
      "australianrulesfootball", "beachvolleyball", "bocce", "fieldhockey", "futsal", "gaelicfootball", "handball", "hurling", "kickball", "lacrosse",
      "netball", "petanque", "polo", "pool", "racquetball", "snooker", "squash"
    ],
    [
      "bandy", "camogie", "floorball", "goalball", "rounders", "sepaktakraw"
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
      "arsenal", "barcelona", "bayernmunich", "chelsea", "juventus", "liverpool", "manchestercity", "manchesterunited", "parissaintgermain", "realmadrid"
    ],
    [
      "ajax", "celtic", "intermiami"
    ],
    [
      "acmilan", "alhilal", "alittihad", "alnassr", "astonvilla", "atleticomadrid", "benfica", "bocajuniors", "borussiadortmund", "cfmontreal",
      "charlottefc", "chicagofire", "clubamerica", "columbuscrew", "dcunited", "everton", "fccincinnati", "fcdallas", "flamengo", "galatasaray",
      "houstondynamo", "intermilan", "lagalaxy", "lyon", "marseille", "minnesotaunited", "monaco", "napoli", "nashvillesc", "newcastleunited",
      "newenglandrevolution", "orlandocity", "philadelphiaunion", "porto", "rangers", "realsaltlake", "riverplate", "roma", "sandiegofc", "sanjoseearthquakes",
      "santos", "sevilla", "sportingcp", "sportingkansascity", "stlouiscitysc", "torontofc", "tottenhamhotspur", "valencia", "vancouverwhitecaps"
    ],
    [
      "alahly", "alduhail", "alsadd", "anderlecht", "atalanta", "atlantaunited", "atleticomineiro", "atleticonacional", "augsburg", "austinfc",
      "auxerre", "bayerleverkusen", "besiktas", "bologna", "borussiamonchengladbach", "botafogo", "bournemouth", "brentford", "burnley", "celtavigo",
      "chivas", "colocolo", "coloradorapids", "corinthians", "cruzeiro", "crystalpalace", "dinamozagreb", "eintrachtfrankfurt", "espanyol", "fenerbahce",
      "feyenoord", "fiorentina", "fluminense", "freiburg", "fulham", "genoa", "getafe", "girona", "granada", "gremio",
      "hellasverona", "hoffenheim", "internacional", "ipswichtown", "lazio", "leicestercity", "lens", "lille", "lutontown", "mainz05",
      "mallorca", "monterrey", "newyorkcityfc", "newyorkredbulls", "nice", "nottinghamforest", "olympiacos", "osasuna", "palmeiras", "parma",
      "portlandtimbers", "psveindhoven", "rbleipzig", "realbetis", "realsociedad", "rennes", "sampdoria", "sassuolo", "schalke04", "seattlesounders",
      "shakhtardonetsk", "sheffieldunited", "southampton", "sunderland", "tigresuanl", "torino", "udinese", "unionberlin", "vascodagama", "villarreal",
      "watford", "werderbremen", "westhamunited", "wolfsburg", "wolverhamptonwanderers"
    ]
  ],
  // Name a type of boat or ship
  181: [
    [
      "canoe", "cruiseship", "ferry", "fishingboat", "kayak", "raft", "rowboat", "sailboat", "speedboat", "submarine",
      "yacht"
    ],
    [
      "aircraftcarrier", "gondola", "hovercraft"
    ],
    [
      "airboat", "barge", "battleship", "brig", "cabincruiser", "cargoship", "catamaran", "containership", "destroyer", "dinghy",
      "dragonboat", "fireboat", "galleon", "galley", "houseboat", "icebreaker", "inflatableboat", "jetboat", "jetski", "landingcraft",
      "lifeboat", "longship", "narrowboat", "oiltanker", "paddleboat", "paddlesteamer", "patrolboat", "pontoonboat", "riverboat", "tugboat"
    ],
    [
      "adirondackguideboat", "bowrider", "caravel", "cog", "coracle", "corvette", "currach", "cutter", "dhoni", "dory",
      "driftboat", "durhamboat", "expresscruiser", "faering", "felucca", "frigate", "greatlakesfreighter", "hydrofoil", "hydroplane", "johnboat",
      "junk", "lngcarrier", "longboat", "longtailboat", "lugger", "outriggercanoe", "pram", "proa", "punt", "reedboat",
      "rigidhulledinflatableboat", "rollonrolloffship", "runabout", "sampan", "schooner", "scow", "shikara", "sloop", "trimaran"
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
      "crossword", "jigsawpuzzle", "maze", "riddle", "spotthedifference", "sudoku", "wordsearch"
    ],
    [
      "crypticcrossword", "rubikscube", "tangram"
    ],
    [
      "acrostic", "anagram", "brainteaser", "chesspuzzle", "cryptogram", "logicpuzzle", "magicsquare", "mahjongsolitaire", "matchstickpuzzle", "mechanicalpuzzle",
      "pegsolitaire", "rebus", "rushhour", "slidingpuzzle", "towerofhanoi", "wordladder", "wordle"
    ],
    [
      "arrowsudoku", "battleshipspuzzle", "bogglepuzzle", "burrpuzzle", "codeword", "crossnumber", "cryptarithm", "diagonalsudoku", "disentanglementpuzzle", "edgematchingpuzzle",
      "eightqueenspuzzle", "einsteinspuzzle", "einsteinsriddle", "fourfours", "foxgooseandbagofbeanspuzzle", "jigsawsudoku", "kakuro", "kenken", "killersudoku", "knightsandknaves",
      "knightstour", "knotpuzzle", "latinsquare", "lockpuzzle", "logicgridpuzzle", "mastermind", "megaminx", "mirrorcube", "ninedotspuzzle", "nonogram",
      "octordle", "pentomino", "puzzlebox", "pyraminx", "quordle", "rivercrossingpuzzle", "rubiksclock", "rubiksmagic", "samuraisudoku", "skewb",
      "skyscrapers", "snakecube", "sokoban", "somacube", "tilingpuzzle", "tpuzzle", "verbalarithmetic", "wirepuzzle"
    ]
  ],
  // Name a kind of shark
  185: [
    [
      "bullshark", "greatwhiteshark", "hammerheadshark", "tigershark"
    ],
    [
      "goblinshark", "makoshark", "whaleshark"
    ],
    [
      "baskingshark", "blacktipshark", "blueshark", "crocodileshark", "greenlandshark", "lemonshark", "leopardshark", "nurseshark", "oceanicwhitetipshark", "pacificnurseshark",
      "porbeagleshark", "salmonshark", "sandtigershark", "threshershark", "whitetipreefshark"
    ],
    [
      "angelshark", "arabiancarpetshark", "atlanticsharpnoseshark", "australiansharpnoseshark", "australianweaselshark", "bigeyesandtiger", "bigeyethreshershark", "blindshark", "bluegreycarpetshark", "bonnetheadshark",
      "borneobroadfinshark", "braziliansharpnoseshark", "broadfinshark", "burmesebambooshark", "caribbeansharpnoseshark", "cookiecuttershark", "daggernoseshark", "duskyshark", "frilledshark", "galapagosbullheadshark",
      "galapagosshark", "greybambooshark", "greysharpnoseshark", "hasseltsbambooshark", "hooktoothshark", "megamouthshark", "mexicanhornshark", "milkshark", "omanbullheadshark", "pacificsharpnoseshark",
      "pacificspadenoseshark", "pelagicthreshershark", "portjacksonshark", "shorttailnurseshark", "sicklefinlemonshark", "silkyshark", "slenderbambooshark", "sliteyeshark", "smalltoothsandtiger", "spadenoseshark",
      "speartoothshark", "spinydogfish", "tawnynurseshark", "whitenoseshark", "whitespottedbullheadshark", "wobbegong", "zebrabullheadshark", "zebrashark"
    ]
  ],
  // Name a fruit with a fuzzy, hairy or prickly outer skin
  186: [
    [
      "durian", "jackfruit", "kiwi", "peach", "pineapple", "rambutan"
    ],
    [
      "pricklypear"
    ],
    [
      "apricot", "breadfruit", "cherimoya", "coconut", "lychee", "soursop"
    ],
    [
      "kiwano", "marang", "pulasan", "reddurian", "rollinia", "salak", "spinygourd", "velvetapple", "yellowdragonfruit"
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
      "autonomousprovince", "autonomousregion", "bailiwick", "barony", "circuit", "civilparish", "colony", "constituency", "dependency", "emirate",
      "federalstate", "governorate", "hundred", "krai", "metropolitandistrict", "oblast", "overseasterritory", "protectorate", "raion", "regency",
      "ruraldistrict", "shire", "subdistrict", "subprefecture", "sultanate", "viceroyalty"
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
      "canon", "honda", "nintendo", "nissan", "panasonic", "sega", "sony", "toyota", "uniqlo", "yamaha"
    ],
    [
      "mitsubishi", "suzuki"
    ],
    [
      "acura", "asics", "bandai", "bridgestone", "calbee", "casio", "daihatsu", "daikin", "denso", "epson",
      "fujifilm", "hino", "hitachi", "infiniti", "isuzu", "kawasaki", "kikkoman", "komatsu", "kubota", "lexus",
      "mazda", "mizuno", "muji", "nikon", "nissin", "pocky", "sanrio", "seiko", "sharp", "shiseido",
      "subaru", "tamiya", "toshiba", "yakult", "yokohama"
    ],
    [
      "ajinomoto", "audiotechnica", "daiwa", "dhc", "glico", "hikoki", "ibanez", "kewpie", "korg", "kose",
      "makita", "maxell", "meiji", "mizkan", "montbell", "morinaga", "nitto", "olympus", "onitsukatiger", "onkyo",
      "pearl", "pentax", "pentel", "pilot", "pioneer", "ricoh", "roland", "ryobi", "sailor", "sbfoods",
      "shimano", "sigma", "snowpeak", "tama", "tamron", "tiger", "tokai", "tokina", "tombow", "toyotires",
      "wacoal", "zojirushi"
    ]
  ],
  // Name a wild member of the cat or dog family (no domestic breeds)
  192: [
    [
      "cheetah", "coyote", "fox", "jaguar", "leopard", "lion", "snowleopard", "tiger", "wolf"
    ],
    [
      "caracal", "fennecfox"
    ],
    [
      "africanwilddog", "arcticfox", "blackfootedcat", "bobcat", "cloudedleopard", "dhole", "dingo", "eurasianlynx", "grayfox", "jackal",
      "manedwolf", "ocelot", "pallascat", "puma", "raccoondog", "redfox", "sandcat", "serval"
    ],
    [
      "africangoldencat", "africangoldenwolf", "africanwildcat", "andeanmountaincat", "asiangoldencat", "batearedfox", "baycat", "bengalfox", "blackbackedjackal", "bushdog",
      "canadalynx", "capefox", "corsacfox", "ethiopianwolf", "fishingcat", "flatheadedcat", "geoffroycat", "goldenjackal", "iberianlynx", "jaguarundi",
      "japaneseraccoondog", "junglecat", "kitfox", "kodkod", "leopardcat", "marbledcat", "margay", "palefox", "pampascat", "redwolf",
      "rustyspottedcat", "sidestripedjackal", "swiftfox", "tibetanfox", "wildcat"
    ]
  ],
  // Name an animal with webbed feet or webbed toes
  193: [
    [
      "beaver", "duck", "frog", "goose", "otter", "penguin", "platypus", "swan"
    ],
    [
      "capybara", "hippopotamus"
    ],
    [
      "africanclawedfrog", "albatross", "alligator", "americanblackduck", "americanwigeon", "bullfrog", "canadagoose", "commoneider", "commonmerganser", "cormorant",
      "crocodile", "flamingo", "freshwaterturtle", "loon", "mallard", "mink", "muscovyduck", "muskrat", "muskturtle", "muteswan",
      "nutria", "paintedturtle", "pelican", "polarbear", "puffin", "redearedslider", "riverotter", "seagull", "seaotter", "snappingturtle",
      "snowgoose", "wateropossum", "woodduck"
    ],
    [
      "anhinga", "avocet", "barnaclegoose", "blackscoter", "bluewingedteal", "booby", "brant", "bufflehead", "cacklinggoose", "canvasback",
      "cinnamonteal", "combduck", "commongoldeneye", "commonpochard", "commonscoter", "commonshelduck", "egyptiangoose", "eider", "emperorgoose", "eurasiandotterel",
      "eurasianwigeon", "falcatedduck", "fishingcat", "flatheadedcat", "flyingfrog", "frigatebird", "fulmar", "fulvouswhistlingduck", "gannet", "greaterwhitefrontedgoose",
      "greateryellowlegs", "greylaggoose", "jaeger", "magpiegoose", "merganser", "mexicanduck", "mottledduck", "northernpintail", "northernshoveler", "petrel",
      "pinkfootedgoose", "redbreastedmerganser", "redhead", "ringneckedduck", "rosssgoose", "ruddyduck", "ruddyshelduck", "scoter", "screamer", "semipalmatedsandpiper",
      "shearwater", "skimmer", "skua", "smew", "stiltsandpiper", "stormpetrel", "tern", "tropicbird", "trumpeterswan", "uplandsandpiper",
      "webbedfootedgecko", "willet"
    ]
  ],
  // Name a company or studio that develops or publishes video games
  194: [
    [
      "activision", "electronicarts", "epicgames", "nintendo", "rockstargames", "sega", "sonyinteractiveentertainment", "ubisoft", "valve", "xboxgamestudios"
    ],
    [
      "fromsoftware", "mojang"
    ],
    [
      "11bitstudios", "2kgames", "3drealms", "acclaimentertainment", "amazongames", "atlus", "bandainamco", "bethesdagamestudios", "bigfishgames", "bilibili",
      "bioware", "blizzardentertainment", "blooberteam", "bohemiainteractive", "bungie", "capcom", "cdprojektred", "devolverdigital", "embracergroup", "gamefreak",
      "gameloft", "hallaboratory", "idsoftware", "insomniacgames", "iointeractive", "king", "koeitecmo", "konami", "krafton", "larianstudios",
      "maxis", "mihoyo", "monolithsoft", "naughtydog", "ncsoft", "neteasegames", "netmarble", "nexon", "obsidianentertainment", "platinumgames",
      "rare", "remedyentertainment", "respawnentertainment", "retrostudios", "riotgames", "robloxcorporation", "scopely", "snk", "squareenix", "supercell",
      "taketwointeractive", "team17", "telltalegames", "tencentgames"
    ],
    [
      "1upstudio", "2kczech", "343industries", "accesssoftware", "aceteam", "acquire", "adhocstudio", "alphadream", "ankama", "annapurnainteractive",
      "arkanestudios", "bigantstudios", "bluebyte", "blumhousegames", "broderbund", "cinemaware", "codemasters", "coffeestainstudios", "coleco", "commodore",
      "compile", "concernedape", "coredesign", "creativeassembly", "criteriongames", "deepsilver", "dontnodentertainment", "doublefine", "eidosinteractive", "falcom",
      "firaxisgames", "fireflystudios", "firesprite", "focusentertainment", "frontierdevelopments", "gamearts", "gamehouse", "gearboxsoftware", "genki", "ghostshipgames",
      "goodgamestudios", "grasshoppermanufacture", "gunghoonlineentertainment", "gust", "hangar13", "hellogames", "ideafactory", "infinityward", "intelligentsystems", "kleientertainment",
      "level5", "machinegames", "marvelous", "maximumgames", "mediatonic", "moonstudios", "nacon", "netdragon", "paradoxinteractive", "perfectworld",
      "playgroundgames", "playtika", "quanticdream", "rebelliondevelopments", "relogic", "saberinteractive", "sledgehammergames", "spikechunsoft", "supergiantgames", "taito",
      "tangogameworks", "teamcherry", "thecoalition", "thqnordic", "treyarch", "tripledotstudios", "turn10studios", "virtuos"
    ]
  ],
  // Name a single-word food or drink containing consecutive identical letters
  195: [
    [
      "beer", "broccoli", "butter", "cheese", "coffee", "cookie", "egg", "muffin", "noodles", "pepper",
      "pizza", "toffee"
    ],
    [
      "burrito", "hummus"
    ],
    [
      "baguette", "batter", "beef", "beet", "biscotti", "blackberry", "blueberry", "butterscotch", "cannelloni", "cappuccino",
      "carrot", "cheddar", "cheesecake", "cinnamon", "curry", "eggnog", "espresso", "farfalle", "fettuccine", "fusilli",
      "ghee", "gnocchi", "jelly", "latte", "lettuce", "lollipop", "macaroon", "marshmallow", "molasses", "mozzarella",
      "mutton", "naan", "penne", "pepperoni", "porridge", "pudding", "raspberry", "saffron", "scallop", "smoothie",
      "spaghetti", "strawberry", "taffy", "tortilla", "vanilla", "waffle", "zucchini"
    ],
    [
      "anelli", "anellini", "bitterballen", "bouillabaisse", "burrata", "buttermilk", "cappelletti", "casserole", "chicharron", "chouquette",
      "churro", "ciabatta", "cioppino", "dukkah", "fazzoletti", "focaccia", "garganelli", "gemelli", "halloumi", "harissa",
      "kibbeh", "lassi", "mezzelune", "moorkop", "mostaccioli", "moussaka", "orecchiette", "paella", "pansotti", "pappardelle",
      "persimmon", "phyllo", "pizzoccheri", "ricotta", "rillettes", "rooibos", "sassafras", "schneeball", "spaghettini", "spaghettoni",
      "succotash", "tabbouleh", "tagliatelle", "taleggio", "tamarillo", "tortell", "tortellini"
    ]
  ],
  // Name a sport in which intentionally kicking the ball is legal
  196: [
    [
      "americanfootball", "australianrulesfootball", "gaelicfootball", "kickball", "rugby", "soccer"
    ],
    [
      "footvolley", "sepaktakraw"
    ],
    [
      "arenafootball", "beachsoccer", "canadianfootball", "fiveasidefootball", "footbag", "footgolf", "futsal", "indoorsoccer", "rugbyleague", "rugbysevens",
      "rugbyunion", "sepakraga", "sevenasidefootball", "streetfootball", "volleyball"
    ],
    [
      "amputeefootball", "beachvolleyball", "blindfootball", "bossaball", "cerebralpalsyfootball", "foottennis", "internationalrulesfootball", "jorkyball", "rollersoccer", "sixasidefootball",
      "swampfootball", "teqball", "threesidedfootball", "walkingfootball"
    ]
  ],
  // Name a country where elephants are found in the wild
  197: [
    [
      "india", "kenya", "southafrica", "srilanka", "tanzania", "thailand", "zimbabwe"
    ],
    [
      "botswana", "namibia"
    ],
    [
      "angola", "bangladesh", "cameroon", "china", "democraticrepublicofthecongo", "ethiopia", "ghana", "indonesia", "malaysia", "mozambique",
      "myanmar", "nepal", "nigeria", "republicofthecongo", "uganda", "zambia"
    ],
    [
      "benin", "bhutan", "burkinafaso", "cambodia", "centralafricanrepublic", "chad", "gabon", "guinea", "ivorycoast", "laos",
      "liberia", "malawi", "mali", "rwanda", "senegal", "sierraleone", "southsudan", "vietnam"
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
      "bangladesh", "canada", "jamaica", "japan", "madagascar", "malaysia", "pakistan", "panama", "qatar", "saudiarabia",
      "taiwan"
    ],
    [
      "nauru", "sanmarino", "vaticancity"
    ],
    [
      "bahamas", "bahrain", "cambodia", "cameroon", "haiti", "kazakhstan", "latvia", "maldives", "malta", "namibia",
      "paraguay", "samoa", "tanzania", "zambia"
    ],
    [
      "barbados", "gabon", "gambia", "laos", "malawi", "mali", "mauritius", "palestine", "papuanewguinea", "saintlucia",
      "tajikistan"
    ]
  ]
};
