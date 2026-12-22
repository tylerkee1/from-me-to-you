// Word + clue bank. One entry per line: ANSWER|clue. Used by the crossword and the word search.
const RAW = {
muppets: `KERMIT|Banjo-playing frog who runs the show
PIGGY|Diva with a mean karate chop
FOZZIE|Bear with a tie, a hat and terrible jokes
GONZO|Daredevil who loves a chicken
ANIMAL|Drummer usually kept on a chain
ROWLF|Piano-playing dog
SCOOTER|Backstage gofer in glasses
CAMILLA|Gonzo's feathered sweetheart
BEAKER|Lab assistant whose vocabulary is "Meep!"
BUNSEN|Dr. Honeydew's first name
HONEYDEW|Melon surname of a Muppet scientist
STATLER|Balcony heckler with a hotel's name
WALDORF|Balcony heckler with a salad's name
RIZZO|Wisecracking rat from New Jersey
PEPE|King prawn, okay?
ROBIN|Kermit's little nephew
JANICE|Mellow lead guitarist of the Electric Mayhem
FLOYD|Bassist Pepper of the Electric Mayhem
ZOOT|Sleepy saxophonist in shades
TEETH|Gold-smiling Dr. who leads the Electric Mayhem
LIPS|Trumpeter of the Electric Mayhem
MAYHEM|The Electric ___, house band
SWEETUMS|Huge, shaggy ogre with a sugary name
SWEDISH|Nationality of a "Bork! Bork!" chef
BORK|Chef's favorite word, said in threes
SAM|Very patriotic Eagle
EAGLE|Sam, for one
LINK|Hogthrob of "Pigs in Space"
HOGTHROB|Captain Link of the Swinetrek
SWINETREK|Spaceship in "Pigs in Space"
CRAZYHARRY|Explosives fan who pops up at the word "dynamite"
LEWZEALAND|He throws a fish, and it comes back
BOOMERANG|Kind of fish Lew Zealand throws
WALTER|Superfan introduced in the 2011 movie
CONSTANTINE|Kermit's criminal double in "Most Wanted"
HENSON|Jim who created the Muppets
JIM|First name of the Muppets' creator
OZ|Frank who first performed Miss Piggy
FRANK|Oz who first performed Fozzie
FELT|Fuzzy fabric associated with puppets
PUPPET|Marionette's cousin
BALCONY|Hecklers' perch
HECKLE|Shout insults from the balcony
WOCKA|Fozzie's punch line, tripled
BANJO|Kermit strums it in the swamp
SWAMP|Kermit's childhood home
RAINBOW|It has a "Connection" in a Kermit song
CONNECTION|"The Rainbow ___"
LILYPAD|Floating seat for a frog
FROG|It's not easy being this green animal
GREEN|What it's not easy being
MAHNAMAHNA|Nonsense song with pink Snowths
SNOWTHS|Pink backup singers of "Mahna Mahna"
MEEP|Beaker's whole vocabulary
HIYA|Miss Piggy's karate cry
KARATE|Miss Piggy's martial art
MOI|Miss Piggy's favorite pronoun
KERMIE|Miss Piggy's pet name for her frog
DIVA|Demanding star, like Miss Piggy
CHEF|Swedish cook in the Muppet kitchen
SCROOGE|Michael Caine's role in a Muppet Christmas
CRATCHIT|Kermit's Dickens role
DICKENS|Author Gonzo plays in the Christmas movie
MARLEY|Name shared by Statler and Waldorf's ghosts
TINYTIM|Robin's role in the Christmas movie
CAINE|Michael who acted opposite Muppets in 1992
TREASURE|Muppet movie "___ Island" (1996)
SMOLLETT|Kermit's captain in "Muppet Treasure Island"
MANHATTAN|"The Muppets Take ___"
CAPER|"The Great Muppet ___"
HOLLYWOOD|Kermit's destination in "The Muppet Movie"
STUDEBAKER|Fozzie's car in "The Muppet Movie"
HOPPER|Doc who chases Kermit to sell frog legs
VAUDEVILLE|Old variety style behind "The Muppet Show"
CURTAIN|It rises when the show starts
BACKSTAGE|Where Scooter calls "15 seconds to curtain!"
DRUMS|Animal's instrument
PIANO|Rowlf's instrument
SAXOPHONE|Zoot's instrument
TRUMPET|Gonzo's instrument at the end of the theme song
CANNON|Gonzo gets shot out of one
STUNT|Gonzo specialty
CHICKEN|Camilla, for one
PRAWN|Pepe insists he's a king one
BEAR|Fozzie, for one
RAT|Rizzo, for one
UNCLE|Kermit, to Robin
DUET|Song for a pig and a frog
CAMEO|Celebrity guest's brief part
TELETHON|Fundraiser in the 2011 Muppet movie
BEAUREGARD|Sweet, slow-moving Muppet Theater janitor
BEAU|Janitor's nickname at the Muppet Theater
HILDA|Early "Muppet Show" wardrobe mistress
UNCLEDEADLY|Spooky blue dragon of the Muppet Theater
FOOFOO|Miss Piggy's little dog
SKEETER|Scooter's sister on "Muppet Babies"
NANNY|Striped-stocking caretaker on "Muppet Babies"
BABIES|"Muppet ___," animated nursery series`,
disney: `EPCOT|Park with a giant geodesic sphere
CASTLE|Cinderella's landmark in Magic Kingdom
CINDERELLA|Princess whose castle is in Florida
FLORIDA|Disney World's state
ORLANDO|Big city near Disney World
WALT|First name in theme parks
ROY|Walt's brother, who got the Florida park open
MONORAIL|It glides right through the Contemporary Resort
CHURRO|Ridged fried dough rolled in cinnamon sugar
DOLEWHIP|Pineapple soft-serve treat
PRETZEL|Salty snack shaped like Mickey
TURKEYLEG|Giant handheld park meat
POPCORN|Snack sold in a collectible bucket
EARS|Mickey headband feature
MICKEY|Mouse in charge
MINNIE|Mouse in polka dots
GOOFY|Tall dog who says "Gawrsh!"
PLUTO|Mickey's pet
DONALD|Duck without pants
DAISY|Donald's sweetheart
CHIP|Dale's partner
DALE|Red-nosed chipmunk
FIGMENT|Purple dragon of Imagination
SPACESHIP|"___ Earth," ride inside the big sphere
SORCERER|Mickey's pointy-hatted "Fantasia" job title
FANTASIA|Film with dancing hippos and enchanted brooms
TIKIROOM|Where the birds sing words and the flowers croon
MANSION|Haunted home of 999 happy haunts
HAUNTED|Like a mansion with stretching walls
DOOMBUGGY|Haunted Mansion vehicle
LEOTA|Madame in a crystal ball
GHOST|Hitchhiking rider, perhaps
HITCHHIKE|Thumb a ride like three famous ghosts
PIRATES|Yo-ho-ing crew of an Adventureland boat ride
CARIBBEAN|"Pirates of the ___"
JUNGLE|Cruise full of puns
CRUISE|Jungle boat trip with punny skippers
SKIPPER|Pun-telling Jungle Cruise guide
TOMORROW|"There's a great big beautiful" one
CAROUSEL|"___ of Progress"
PROGRESS|"Carousel of ___"
DUMBO|Flying elephant with a spinning ride
TEACUPS|Spinning ride at a mad party
PETERPAN|Boy whose flight has very long lines
NEVERLAND|Second star to the right
TINKERBELL|Pixie who flies from the castle
PIXIEDUST|Think happy thoughts and add this
SMALLWORLD|It's this, after all, with "a"
BIGTHUNDER|Runaway mine train mountain
SPACEMOUNTAIN|Indoor coaster in the dark
MOUNTAIN|Space, Big Thunder or Tiana's Bayou, e.g.
EVEREST|Animal Kingdom's yeti mountain
YETI|Shaggy guardian on Expedition Everest
SAFARI|Kilimanjaro truck ride
KILIMANJARO|Name of Animal Kingdom's safaris
PANDORA|World with floating mountains in Animal Kingdom
BANSHEE|Winged creature you ride in Flight of Passage
AVATAR|James Cameron film behind Flight of Passage
TREEOFLIFE|Animal Kingdom's carved icon
TOWER|"The Twilight Zone ___ of Terror"
TERROR|"Tower of ___"
TWILIGHT|"The ___ Zone"
SLINKYDOG|Springy coaster star in Toy Story Land
TOYSTORY|Woody and Buzz's movie
WOODY|Cowboy with a snake in his boot
BUZZ|Lightyear, the space ranger
GALAXY|Star Wars area's "___'s Edge"
FALCON|Millennium ___, a ship for Smugglers Run
WOOKIEE|Chewbacca, for one
SOARIN|Hang-gliding EPCOT ride
TESTTRACK|EPCOT ride for would-be car designers
REMY|Rat with a Ratatouille Adventure
RATATOUILLE|Provençal stew and Pixar film
FROZEN|Movie behind a ride in the Norway pavilion
NORWAY|EPCOT home of Anna and Elsa
MOROCCO|World Showcase pavilion with mosaic tilework
JAPAN|World Showcase pavilion with a five-story pagoda
MEXICO|World Showcase pavilion inside a pyramid
CANADA|World Showcase home of Le Cellier
PAVILION|World Showcase country building
LAGOON|World Showcase surrounds one
FIREWORKS|Nighttime show over the castle
PARADE|Procession down Main Street
MAINSTREET|First stop inside Magic Kingdom, U.S.A.
TOWNSQUARE|Area just inside the Magic Kingdom gates
POLYNESIAN|Resort with a tiki torch vibe
CONTEMPORARY|A-frame resort by Magic Kingdom
GRAND|"___ Floridian," Victorian-style resort
SKYLINER|Gondola system linking resorts and parks
GONDOLA|Skyliner cabin
FERRY|Boat across the Seven Seas Lagoon
FASTPASS|Retired free line-skipping system
QUEUE|Fancy word for a Disney line
PARKHOPPER|Ticket for more than one park a day
CASTMEMBER|Disney park employee
IMAGINEER|Disney ride designer
MAGICBAND|Wristband that opens your hotel room
SOUVENIR|Gift shop take-home
AUTOGRAPH|Princess's signature in a little book
TIANA|Princess with a Bayou Adventure
BAYOU|Tiana's log flume setting
ARIEL|Mermaid with a clamshell-car ride
BELLE|Bookish beauty
GASTON|Belle's conceited suitor, with a tavern in Fantasyland
ENCHANTED|Under a spell, like Belle's rose
POOH|Honey-loving bear with a ride
TIGGER|He's the only one
EEYORE|Gloomy donkey
DWARFS|Seven miners with a coaster
GRUMPY|Least cheerful dwarf
DOPEY|Silent dwarf
SVEN|Kristoff's reindeer
OLAF|Snowman who likes warm hugs`,
shells: `SCALLOP|Fan-shaped shell with dozens of tiny eyes
CONCH|Shell you can blow like a trumpet
WHELK|Large spiral shell; the lightning kind opens on the left
COWRIE|Glossy shell once used as money
ABALONE|Iridescent shell with a row of holes
NAUTILUS|Swimming spiral with chambers
JUNONIA|Spotted prize of Sanibel shellers
SANDDOLLAR|Flat urchin that sounds like cash
STARFISH|Five-armed sea creature that isn't a fish
SEASTAR|Better name for a five-armed echinoderm
OYSTER|Pearl maker
CLAM|Happy bivalve, in a saying
MUSSEL|Blue-black bivalve often steamed
COCKLE|Heart-shaped bivalve that warms the heart
COQUINA|Tiny rainbow-colored clam that burrows in the surf
LIMPET|Cone-hat shell that clings to rock
PERIWINKLE|Small snail, or a purplish blue
AUGER|Skinny, pointy shell named like a drill
OLIVE|Shiny, tube-shaped shell; also a martini garnish
MUREX|Spiny shell that gave ancient purple dye
TURBAN|Rounded shell named like headwear
TRITON|Trumpet shell named for Poseidon's son
CONE|Pretty shell whose snail can be venomous
TULIP|Shell, or a spring flower
TELLIN|Thin, delicate clam also called a sunset shell
ANGELWING|White ribbed shell fit for a cherub
KITTENPAW|Tiny ridged shell that sounds like a cat's foot
MOONSNAIL|Round predator that drills into clams
NERITE|Small, zebra-striped shoreline snail
SPIRAL|Shape of a whelk
WHORL|One full turn of a snail shell
SPIRE|Pointed top of a snail shell
APEX|Very tip of a shell
HINGE|Where two halves of a clam meet
BIVALVE|Creature with a two-part shell
MOLLUSK|Shell maker's group
GASTROPOD|Snail or slug, to a scientist
UNIVALVE|One-piece shell
MANTLE|Mollusk tissue that builds the shell
NACRE|Mother-of-pearl
APERTURE|Opening of a snail shell
OPERCULUM|Little trapdoor on a sea snail
BARNACLE|Crusty ship hitchhiker
URCHIN|Spiny purple sea ball
CORAL|Reef builder
REEF|Underwater city of polyps
ANEMONE|Clownfish's stinging home
SEAHORSE|Fish whose dads carry the babies
MERMAID|Scallop-loving myth
MERMAIDPURSE|Skate's egg case, whimsically
TIDEPOOL|Rocky puddle full of sea life
TIDE|It goes out when the shelling is best
LOWTIDE|Best time to hunt for shells
SEASHELL|She sells it by the seashore
SEASHORE|Where she sells what she sells
SEAGLASS|Bottle bits tumbled frosty by waves
DRIFTWOOD|Beach-found branch
SANIBEL|Florida island famous for shelling
CAPTIVA|Sanibel's neighbor island
STOOP|Sanibel ___, a beachcomber's posture
BEACHCOMB|Search the sand for treasure
LAGUNA|California beach, or Spanish for "lagoon"
SAND|Beach stuff
SANDBAR|Shallow spot exposed when the water drops
SHORE|Land's edge
SURF|Breaking waves
WAVES|Surfers wait for them
FOAM|Froth left by a breaker
SALT|What's left when seawater dries
KELP|Giant brown seaweed
SEAWEED|Sushi wrapper
DUNE|Sandy hill with sea oats
JETTY|Rock wall that juts into the sea
COVE|Small sheltered bay
BAY|Sheltered bit of ocean
ISLE|Small island
GULF|Body of water off Sanibel
OCEAN|Atlantic or Pacific
TURTLE|Reptile with a built-in shell
LOGGERHEAD|Big-headed sea turtle that nests in Florida
CRAB|Sideways walker
HERMIT|Crab that borrows its shell
FIDDLER|Crab with one big claw
OTTER|Shell-cracking swimmer that holds hands
GULL|Beach bird that wants your fries
PELICAN|Bird with a big pouch
SANDPIPER|Little shorebird that runs from waves
HERON|Tall wading bird
DOLPHIN|Playful clicker with a blowhole
MANATEE|Gentle sea cow
OCTOPUS|Mollusk with three hearts
SQUID|Ten-limbed relative of the nautilus
VENUS|Goddess on Botticelli's scallop shell
BOTTICELLI|He painted a goddess on a scallop
CHOWDER|Creamy clam soup
FOSSIL|Ammonite, for one
AMMONITE|Coiled fossil relative of the squid
CALCIUM|Shells are mostly this element's carbonate
PAIL|Sandcastle maker's bucket
FLIPFLOPS|Noisy beach shoes`,
gems: `OPAL|October stone that flashes rainbow fire
RUBY|Red corundum
SAPPHIRE|Blue corundum
EMERALD|Green beryl
AQUAMARINE|Sea-blue beryl
MORGANITE|Peachy pink beryl named for a banker
AMETHYST|Purple quartz
CITRINE|Golden yellow quartz
QUARTZ|Rose or smoky mineral
ROSEQUARTZ|Pink stone of love
AGATE|Banded chalcedony
GEODE|Plain rock with a sparkly inside
CRYSTAL|Healing-shop display piece
DIAMOND|A 10 on the Mohs scale
MOHS|Hardness scale name
TALC|A 1 on the hardness scale
TOPAZ|November stone, often blue or golden
TURQUOISE|Blue-green December stone
TANZANITE|Violet-blue gem found near Kilimanjaro
GARNET|January birthstone
PERIDOT|Lime-green August stone
PEARL|June gem from an oyster
MOONSTONE|Gem with a floating, milky glow
SUNSTONE|Feldspar with coppery glitter
LABRADORITE|Gray stone with peacock flashes
LARIMAR|Sky-blue stone from the Dominican Republic
LAPIS|Deep blue ___ lazuli
LAZULI|"Lapis ___"
JADE|Green stone prized in China
MALACHITE|Green stone with bull's-eye bands
AZURITE|Deep blue copper mineral
ONYX|Black banded stone
JASPER|Opaque, earthy red chalcedony
CARNELIAN|Orange-red chalcedony
OBSIDIAN|Volcanic glass
HEMATITE|Heavy, silvery-black iron ore
PYRITE|Fool's gold
FLUORITE|A 4 on the Mohs scale that can glow under UV
SELENITE|Clear gypsum named for the moon
AMBER|Fossilized tree resin
JET|Black gem made from ancient wood
TOURMALINE|Gem that comes in a "watermelon" variety
WATERMELON|Pink-and-green tourmaline type
ALEXANDRITE|Green by day, red by candlelight
SPINEL|Red gem long mistaken for ruby
ZIRCON|Natural gem, not the cubic fake
BERYL|Mineral family of emerald
CORUNDUM|Mineral family of ruby
AVENTURINE|Green quartz with a sparkle
AMAZONITE|Teal feldspar with a river's name
RHODONITE|Pink stone with black veins
HOWLITE|White veined stone often dyed to look like turquoise
TIGERSEYE|Golden-brown stone with a cat-like flash
BLOODSTONE|Dark green stone flecked with red
CARAT|Gem weight unit
KARAT|Gold purity unit
FACET|Flat face on a cut stone
CABOCHON|Smooth, domed gem cut
MARQUISE|Football-shaped gem cut
PRINCESS|Square, royal-sounding diamond cut
CUSHION|Pillow-like gem cut
PEARCUT|Teardrop gem style named for a fruit
SOLITAIRE|One-stone ring, or a card game
BEZEL|Metal rim that hugs a stone
PRONG|Little claw that holds a stone
SETTING|Metal mount for a gem
NECKLACE|String of beads for the throat
BRACELET|Wrist wear
ANKLET|Beachy jewelry for above the foot
EARRING|Stud or hoop
HOOP|Round earring
STUD|Simple earring
DANGLE|Hang like a long earring
PENDANT|Hanging part of a necklace
CHARM|Tiny trinket on a bracelet
LOCKET|Necklace with a tiny photo inside
CHOKER|Close-fitting necklace
BROOCH|Fancy pin
TIARA|Princess topper
CROWN|Royal headgear
RING|Finger jewelry
CLASP|Necklace closer
LOBSTER|Type of claw clasp
BEAD|Bit on a string
STRAND|A string of pearls
CHAIN|Linked necklace part
WIRE|Wrapped-pendant material
PLIERS|Jewelry maker's gripping tool
LOUPE|Jeweler's little magnifier
STERLING|Silver that is 92.5 percent pure
SILVER|Metal stamped 925
GOLD|Element Au
COPPER|Metal that gives turquoise its blue
BRASS|Copper and zinc alloy
VERMEIL|Gold over sterling silver
PATINA|Green film on old copper
FILIGREE|Lacy wirework
JUMPRING|Small wire loop that connects findings
LAPIDARY|Gem cutter
BIRTHSTONE|Garnet for January, for example
INCLUSION|Tiny flaw inside a gem
SPARKLE|What facets do
LUSTER|Pearl's glow`,
sweets: `CHERRY|Glossy red cake topper
CAKE|Lambeth creation
FROSTING|Beaters-licking reward
ICING|"___ on the cake"
BUTTERCREAM|Rich frosting of fat and sugar
FONDANT|Smooth, rollable cake cover
GANACHE|Chocolate and cream glaze
PIPING|Decorating with a pastry bag
ROSETTE|Swirled frosting flower
SWAG|Draped garland on a cake's side
RUFFLE|Frilly edge
GARLAND|Draped decoration
SPRINKLES|Rainbow bits on a cupcake
CUPCAKE|Dessert for one, in a paper liner
MACARON|French almond sandwich cookie
MACAROON|Coconut cookie
MERINGUE|Whipped egg white topping
ECLAIR|Long cream-filled pastry
TRUFFLE|Fancy chocolate, or a pig's find
CARAMEL|Chewy cooked-sugar candy
VANILLA|Flavor from an orchid
STRAWBERRY|Fruit with seeds on the outside
RASPBERRY|Red fruit, or a rude noise
PEACH|Fuzzy fruit
TANGERINE|Small citrus, or a shade of orange
MANGO|Tropical fruit with a big flat pit
SORBET|Dairy-free frozen scoop
SUNDAE|Ice cream with a cherry on top
GELATO|Italian ice cream
TIRAMISU|Coffee-soaked Italian dessert
DONUT|Homer Simpson's weakness
WAFFLE|Breakfast grid
OVEN|Baker's hot box
WHISK|Wire kitchen tool
APRON|Baker's cover-up
SUGAR|Sweet stuff
HONEY|Bee's product
LEMONADE|What to make when life gives you citrus
TEA|Drink for a party with scones
SCONE|Teatime bake with jam
BOW|Ribbon on a gift
RIBBON|Gift-wrap strip
LACE|Delicate doily fabric
VELVET|Red cake name, or plush fabric
SATIN|Shiny ribbon fabric
SEQUIN|Shiny disk on a party dress
GLITTER|Craft supply you will find forever
LIPSTICK|Kiss-mark maker
MASCARA|Lash darkener
BLUSH|Rosy cheek makeup
MANICURE|Nail salon service
PERFUME|Scent in a pretty bottle
HIBISCUS|Big tropical bloom used in red tea
PEONY|Ruffled spring bloom
DAHLIA|Many-petaled bloom named for a Swedish botanist
ORCHID|Elegant flower, or a pinkish purple
MAGENTA|Hot purplish pink
FUCHSIA|Hard-to-spell pink flower
BOUQUET|Bunch of flowers
PETAL|Flower part plucked in "loves me, loves me not"
GARDEN|Place for posies
BUTTERFLY|Former caterpillar
LADYBUG|Spotted good-luck beetle
MUSHROOM|Toadstool
FOREST|Mossy hiking spot
SUNFLOWER|Tall yellow bloom that tracks light when young
SUNSHINE|Bright weather
SUNSET|Orange and pink sky show
PICNIC|Meal on a blanket
PALM|Tree on a beach postcard
SARONG|Beach wrap
SANDAL|Open summer shoe
PARASOL|Lacy sun umbrella
CANDLE|It gets blown out after a wish
WISH|Silent birthday request
PARTY|Birthday bash
CONFETTI|Paper bits tossed in celebration
BALLOON|Party decoration that might pop
KISS|Hershey's chocolate drop
HUG|Warm squeeze
LOVE|Zero, in tennis
HEART|Valentine shape
IDEA|Lightbulb moment
ERA|Taylor Swift tour unit
OASIS|Desert watering hole
ALOE|Sunburn soother
AREA|Length times width
OREO|Cookie you twist open
ACE|Highest card, often
TAN|Beach day souvenir
SPA|Place for a facial
EGG|Cake recipe need
ICE|Slang for diamonds
PIE|Key lime dessert
JAM|Toast topper
TART|Small open pie, or sour
ZEST|Grated lemon peel
MINT|Mojito herb
PINK|Color of cotton candy
ORANGE|Color nobody can rhyme`
};
const BANK = {}, seenW = new Set();
for (const k in RAW) BANK[k] = RAW[k].split('\n').map(l => { const i = l.indexOf('|'); return { w: l.slice(0, i), c: l.slice(i + 1), k }; })
  .filter(e => /^[A-Z]{2,13}$/.test(e.w) && !seenW.has(e.w) && seenW.add(e.w));
const THEMES = {
  muppets: ['Muppet mania', 'Friends from the balcony to the swamp'],
  disney: ['Disney World', 'Rides, snacks and characters'],
  shells: ['Shell seekers', 'Finds from the tide line'],
  gems: ['Gem show', 'Stones, settings and sparkle'],
  sweets: ['Cherry on top', 'Cake, flowers and girly things'],
};
const FRIENDS = ['Kermit', 'Miss Piggy', 'Fozzie', 'Gonzo', 'Animal', 'Rowlf', 'Scooter', 'Rizzo', 'Pepe', 'Camilla', 'Beaker', 'Janice'];
const SHELLS = ['Scallop', 'Cowrie', 'Whelk', 'Conch', 'Nautilus', 'Junonia', 'Abalone', 'Olive'];
const GEMS = ['Opal', 'Ruby', 'Topaz', 'Garnet', 'Peridot', 'Citrine', 'Emerald', 'Larimar'];
// each category: label, items, noun phrase. The last one is always in order.
const STORIES = [
  { t: 'Low tide treasure', i: 'went beachcombing. Each found one shell and one tumbled stone, and arrived at a different time.',
    c: [['Shell', SHELLS, x => `the ${x.toLowerCase()} finder`], ['Stone', GEMS, x => `the ${x.toLowerCase()} finder`], ['Arrived', ['6 am', '7 am', '8 am', '9 am', '10 am'], x => `the ${x} arrival`]], lt: 'arrived earlier than', gap: 'arrived exactly one hour before' },
  { t: 'A day at Magic Kingdom', i: 'split up at the park. Each rode one ride, ate one snack, and met back at the castle at a different time.',
    c: [['Ride', ['Dumbo', 'Teacups', 'Jungle Cruise', 'Space Mtn', 'Pirates', 'Peter Pan'], x => `the ${x} rider`], ['Snack', ['Churro', 'Dole Whip', 'Pretzel', 'Popcorn', 'Turkey leg', 'Cupcake'], x => `the ${x === 'Dole Whip' ? x : x.toLowerCase()} eater`], ['Back at', ['1 pm', '2 pm', '3 pm', '4 pm', '5 pm'], x => `the ${x} returner`]], lt: 'got back earlier than', gap: 'got back exactly one hour before' },
  { t: 'The necklace swap', i: 'each made a necklace with one charm and one color of bead, and sold it for a different price.',
    c: [['Charm', ['Starfish', 'Cowrie', 'Heart', 'Moon', 'Sun', 'Flower'], x => `the ${x.toLowerCase()} charm maker`], ['Beads', ['Coral', 'Teal', 'Pink', 'Pearl', 'Amber', 'Violet'], x => `the ${x.toLowerCase()} bead maker`], ['Price', ['$20', '$25', '$30', '$35', '$40'], x => `the ${x} seller`]], lt: 'charged less than', gap: 'charged exactly $5 less than' },
  { t: 'Variety show lineup', i: 'each performed one act wearing one gemstone pin, in a different spot in the show.',
    c: [['Act', ['Juggling', 'Banjo', 'Magic', 'Tap dance', 'Comedy', 'Opera'], x => `the ${x.toLowerCase()} act`], ['Pin', GEMS, x => `the ${x.toLowerCase()} pin wearer`], ['Spot', ['1st', '2nd', '3rd', '4th', '5th'], x => `the ${x} performer`]], lt: 'went on earlier than', gap: 'went on immediately before' },
  { t: 'Snacking around EPCOT', i: 'each visited one country, bought one shell trinket, and spent a different amount.',
    c: [['Country', ['Mexico', 'Norway', 'Japan', 'France', 'Canada', 'Italy'], x => `the ${x} visitor`], ['Trinket', SHELLS, x => `the ${x.toLowerCase()} buyer`], ['Spent', ['$10', '$15', '$20', '$25', '$30'], x => `the ${x} spender`]], lt: 'spent less than', gap: 'spent exactly $5 less than' },
  { t: 'The great cake contest', i: 'each entered one cake flavor topped with one sugar gem, and scored a different number of points.',
    c: [['Cake', ['Cherry', 'Lemon', 'Coconut', 'Peach', 'Mocha', 'Vanilla'], x => `the ${x.toLowerCase()} baker`], ['Sugar gem', GEMS, x => `the ${x.toLowerCase()} decorator`], ['Points', ['6', '7', '8', '9', '10'], x => `the ${x}-point scorer`]], lt: 'scored lower than', gap: 'scored exactly one point below' },
  { t: 'Resort check-in', i: 'each checked into one resort with one lucky shell in a pocket, on a different floor.',
    c: [['Resort', ['Polynesian', 'Riviera', 'Pop Century', 'Yacht Club', 'Beach Club', 'Boardwalk'], x => `the ${x} guest`], ['Shell', SHELLS, x => `the ${x.toLowerCase()} carrier`], ['Floor', ['1st', '2nd', '3rd', '4th', '5th'], x => `the ${x}-floor guest`]], lt: 'stayed on a lower floor than', gap: 'stayed exactly one floor below' },
];
// treasure box: name, drawing, colors, fact
const TREASURES = {
  shell: [
    ['Lightning whelk', 'whelk', '#f3b27a', '#b4552d', 'Most snail shells open on the right. This one opens on the left.'],
    ['Scallop', 'scallop', '#ff8a5c', '#d9476b', 'A living scallop watches the world through dozens of tiny blue eyes.'],
    ['Money cowrie', 'cowrie', '#fff3dc', '#c98f4e', 'Cowries were used as money across parts of Africa and Asia.'],
    ['Sand dollar', 'dollar', '#fbf0df', '#c9a98a', 'It is a very flat sea urchin. Alive, it wears a velvety coat of tiny spines.'],
    ['Queen conch', 'whelk', '#ffc4cf', '#e8618c', 'Once in a great while, a queen conch makes a pink pearl.'],
    ['Chambered nautilus', 'moon', '#fff0e0', '#b8542e', 'It adds a new, bigger room as it grows and seals off the old one.'],
    ['Junonia', 'whelk', '#fff1dc', '#7b4025', 'Finding one on Sanibel can get your picture in the local paper.'],
    ['Abalone', 'cowrie', '#7fd6cf', '#7257b8', 'It breathes out through the row of holes along its shell.'],
    ['Sea star', 'star', '#ff9b54', '#d9502f', 'It has no blood. Seawater pumps through its body instead.'],
    ['Moon snail', 'moon', '#e9d8f2', '#8d76b0', 'Those neat round holes in clam shells? Often the work of a moon snail.'],
    ['Coquina', 'scallop', '#ffd1e8', '#a05bc0', 'Florida’s old Spanish fort in St. Augustine is built from coquina stone.'],
    ['Angel wing', 'scallop', '#ffffff', '#e2b9cf', 'This delicate shell belongs to a clam that burrows deep in mud.'],
    ['Lettered olive', 'whelk', '#ead0a4', '#8b5a2f', 'It is the state shell of South Carolina.'],
    ['Royal starfish', 'star', '#a86bdc', '#ff9a3d', 'It really is purple with orange trim, like a tiny royal robe.'],
    ['Tiger cowrie', 'cowrie', '#f4c98a', '#6b3a22', 'Despite the name, it has spots, not stripes.'],
    ['Spiny oyster', 'scallop', '#ff6b4a', '#a81f3f', 'People have made jewelry from its red and orange shell for thousands of years.'],
    ['Calico scallop', 'scallop', '#ffe6d6', '#c0405a', 'No two have quite the same splashes of color.'],
    ['Sundial shell', 'moon', '#f7dcb4', '#96603a', 'Its flat spiral looks like a tiny staircase from below.'],
  ],
  gem: [
    ['Ruby', 'heart', '#d3183f', '', 'Ruby and sapphire are the same mineral, corundum. Traces of chromium make it red.'],
    ['Sapphire', 'pear', '#2f55c9', '', 'Sapphires come in nearly every color except red, because then they are rubies.'],
    ['Emerald', 'emerald', '#12935f', '', 'The little inclusions inside an emerald are nicknamed its “jardin,” or garden.'],
    ['Aquamarine', 'emerald', '#69cfe0', '', 'The name comes from the Latin for seawater.'],
    ['Amethyst', 'hex', '#8d4fc7', '', 'Its Greek name means “not drunk.” People hoped it would keep them sober.'],
    ['Opal', 'round', '#bfe6e4', '', 'Precious opal flashes color because of tiny stacked silica spheres.'],
    ['Peridot', 'cushion', '#a4c639', '', 'Peridot has been found inside meteorites.'],
    ['Topaz', 'marquise', '#ffb02e', '', 'It is an 8 on the Mohs hardness scale.'],
    ['Turquoise', 'round', '#33b8ad', '', 'Copper gives it its famous blue.'],
    ['Garnet', 'hex', '#9c1b36', '', 'The name is linked to the pomegranate, whose seeds it resembles.'],
    ['Moonstone', 'pear', '#d9e2f7', '', 'Light scattering between thin layers makes its floating glow.'],
    ['Tanzanite', 'cushion', '#5a55d6', '', 'It is mined in only one small area, near Mount Kilimanjaro.'],
    ['Rose quartz', 'heart', '#f7a8c4', '', 'Quartz is one of the most common minerals in Earth’s crust.'],
    ['Citrine', 'emerald', '#ffc83d', '', 'Much of the citrine for sale began as amethyst and was heated.'],
    ['Larimar', 'marquise', '#7fd0ea', '', 'This sea-blue stone is known from only the Dominican Republic.'],
    ['Morganite', 'round', '#ffb39c', '', 'It is a pink cousin of emerald, named for banker J. P. Morgan.'],
    ['Alexandrite', 'cushion', '#3c8f7a', '', 'It looks green in daylight and red by candlelight.'],
    ['Labradorite', 'pear', '#4f7f9c', '', 'It was named for Labrador, in Canada.'],
  ]
};
