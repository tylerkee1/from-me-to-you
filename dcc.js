// Dungeon Crawler Carl, from Dec 28, 2026 on: a few clues in every crossword, and Mondays are a whole word search of it.
// Books 1 and 2 ONLY. She has not read further, so nothing from book 3 or later goes in here until she has.
const DCC_FROM = '2026-12-28', isDcc = d => d >= DCC_FROM && !isXmas(d), dccSearch = d => isDcc(d) && wday(d) === 1;
THEMES.dcc = ['New achievement!', 'Dungeon Crawler Carl, books 1 and 2'];
BANK.dcc = `CARL|Crawler who entered the dungeon with no pants
DONUT|Princess who fires magic missiles
PRINCESS|Donut's title, and don't you forget it
CHONK|Princess Donut the Queen Anne ___
ROYAL|The ___ Court of Princess Donut
BODYGUARD|Carl's royal job title in Donut's party
CRAWLER|Contestant in the World Dungeon
DUNGEON|What Earth got turned into
PERSIAN|Donut's fancy breed
TORTOISE|Donut's coat: ___shell
MONGO|Donut's beloved baby dinosaur
RAPTOR|Mongo's kind of dinosaur, for short
STEED|Mongo's royal position under Donut
VESPA|Giant bug Donut saved Mongo from
CHICK|Pink baby bird that tiny Mongo looked like
CARRIER|Where Mongo sleeps on the go
MORDECAI|Guide from the tutorial guild who becomes Donut's manager
MANAGER|Mordecai's job from the third floor on
INCUBUS|Mordecai's handsome form on the third floor
CHANGELING|Mordecai's race, which is why he keeps looking different
TUTORIAL|Kind of guild Mordecai runs at the start
GUILD|Tutorial ___, where Mordecai is found
BEATRICE|Carl's ex, and Donut's original owner
BEA|Carl's ex, for short
CROCS|Pink shoes Carl was wearing when the world ended
BOXERS|Carl's signature battle wear
HEARTS|Pattern on Carl's famous boxers
BAREFOOT|How Carl fights, to the AI's delight
FEET|The part of Carl the AI cannot stop talking about
TOERING|Jewelry Carl earned by stomping a goblin (2 wds.)
PEDICURE|Enchanted kit that pampers Carl's best weapons
STOMP|Carl's barefoot finishing move
SEATTLE|City where Carl and Donut's story starts
JANUARY|Month the world ended
WINDOW|What Donut jumped out of to start it all
COASTGUARD|Carl's old military branch (2 wds.)
STAIRS|Get to these before the floor collapses
FLOOR|One of eighteen in the dungeon
EIGHTEEN|Number of floors in the dungeon
COLLAPSE|What each floor does when time runs out
ACHIEVEMENT|"New ___!"
LOOTBOX|Prize that comes with an achievement (2 wds.)
BISCUIT|Enhanced pet treat that taught Donut to talk
SEPSIS|Unfortunate word in the name of Donut's tiara
TIARA|Donut's cursed headwear
CHARISMA|Donut's sky-high stat
MISSILE|Magic ___, Donut's go-to spell
SAFEROOM|Place to eat, sleep and shower between fights (2 wds.)
HOARDER|Early neighborhood boss with a cockroach problem
COCKROACH|Bug the Hoarder boss spits out
SWINE|Ball of ___, rolling boss of the first floor
TUSKLINGS|Pig creatures that make up the Ball of Swine
GOBLIN|Small foe with a love of explosives
DYNAMITE|Goblin explosive Carl loves to borrow
LLAMA|Fuzzy first-floor monster that spits lava
KRAKAREN|Its clone is a boss on the second floor
KOBOLD|Little lizardlike dungeon monster
RAGE|___ Elemental, the terror Meadow Lark ran from
MEADOW|___ Lark, home of the crawl's oldest crawlers
IMANI|Caregiver who fought for the Meadow Lark residents
BRANDON|Meadow Lark handyman, brother of Chris
YOLANDA|Brave Meadow Lark nurse
AGATHA|Mysterious old crawler with a shopping cart
MAGGIE|Frank's wife, out for revenge on Carl
FRANK|Maggie My's husband
ZEV|Fishy PR agent in a water-filled helmet
KUATIN|Zev's fishlike species
BORANT|Corporation running the crawl
SYNDICATE|Government of the galaxy
ODETTE|Talk show host with a crab body
CRAB|Odette's lower half on camera
MAESTRO|Rude prince Carl insulted on his own show
SKULL|___ Empire, Prince Maestro's family business
VALTAY|Aliens waiting to collect Borant's debt
LUCIA|Fierce young Mar with two rottweilers
HEKLA|Leader of an all-female party, handy with a crossbow
CROSSBOW|Hekla's weapon
KATIA|Shapeshifting art teacher from Iceland who joins in book 2
ICELAND|Katia's home country
PRIMAL|Race Carl picks on the third floor
ANARCHIST|Compensated ___, Carl's class
ACTOR|Former Child ___, Donut's class
OVERCITY|Ruined setting of the third floor (2 wds.)
SKYFOWL|Eagle-headed folk of the third floor
CIRCUS|Grimaldi's creepy traveling show
GRIMALDI|Ringmaster who became a vine
VINE|What Grimaldi turned into
CLOWN|Circus act turned monster in book 2
LEMURS|Knife-throwing circus critters
HEATHER|Circus bear on roller skates
SKATES|What Heather the bear wears on her paws
SIGNET|Tsarina with living tattoos
TATTOOS|Signet's ink comes alive as these
TSARINA|Signet's royal title
NAIAD|Water nymph half of Signet
QUILL|Miss ___, the skyfowl with a terrible secret
REMEX|Miss Quill's husband
KRASUE|Horror that nested with the lost magistrate
GUMGUM|Over City local with a name like candy
CRYSTAL|Soul ___ inside Carl's most dangerous item
DOOMSDAY|Carl's ___ Scenario, book 2
SCENARIO|Carl's Doomsday ___
XISTERA|Curved scoop Carl uses to hurl explosives
POTION|Mordecai's specialty, by the bottle
MOONSHINE|Rev-Up drink that gets passed around in book 2
CLOCKWORK|Spell that makes mechanical Mongos: ___ Triplicate
DINNIMAN|Matt who wrote Dungeon Crawler Carl`.split('\n').map(l => { const i = l.indexOf('|'); return { w: l.slice(0, i), c: l.slice(i + 1), k: 'dcc' }; });
