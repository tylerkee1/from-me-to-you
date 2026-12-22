// Christmas Eve and Christmas Day, every year: their own words, logic stories, pictures and colors. Every other day ignores this file.
const isXmas = d => /-12-2[45]$/.test(d), xm = () => isXmas(day);
const XWORDS = `SANTA|He checks his list twice
CLAUS|Mr. or Mrs. at the North Pole
RUDOLPH|Reindeer with a very shiny nose
DASHER|First reindeer Santa calls in the poem
DANCER|Reindeer with ballet moves in the name
PRANCER|Reindeer who rhymes with Dancer
VIXEN|Reindeer named like a female fox
COMET|Reindeer named like a streak in the sky
CUPID|Reindeer who sounds ready for Valentine's Day
BLITZEN|Reindeer named after lightning
REINDEER|Sleigh team member
ANTLERS|Reindeer headgear
SLEIGH|Santa's ride
CHIMNEY|Santa's way in
STOCKING|Sock hung for Santa
MANTEL|Shelf over the fireplace
FIREPLACE|Cozy spot below the stockings
YULE|___ log
TINSEL|Shiny strands on a tree
ORNAMENT|Tree trimming on a hook
GARLAND|String of greenery or beads
WREATH|Circle on the front door
HOLLY|Prickly leaves with red berries
IVY|Holly's partner in a carol
MISTLETOE|Kiss below it
POINSETTIA|Red plant sold every December
EVERGREEN|Tree that never goes bare
PINE|Tree with needles and cones
FIR|Fraser ___, popular Christmas tree
ANGEL|Winged tree topper
STAR|Twinkly tree topper
LIGHTS|They twinkle on the tree
CANDLE|Wax light in a window
CAROL|Song sung door to door
CAROLERS|Singers on your doorstep
NOEL|"The First ___"
JOY|"___ to the World"
SILENTNIGHT|Carol where all is calm
JINGLE|"___ Bells"
DRUMMERBOY|"Pa rum pum pum pum" kid
NUTCRACKER|Ballet with a Mouse King
CLARA|Girl who gets a Nutcracker
SUGARPLUM|___ Fairy
BALLET|"The Nutcracker," for one
GINGERBREAD|House you can eat
COOKIES|Santa's plate of snacks
MILK|What Santa washes his snack down with
EGGNOG|Creamy holiday drink with nutmeg
NUTMEG|Spice grated over eggnog
COCOA|Hot drink with marshmallows
CIDER|Hot mulled apple drink
PEPPERMINT|Candy cane flavor
CANDYCANE|Striped hook that hangs on the tree
FRUITCAKE|Much-joked-about holiday loaf
CHESTNUTS|Roasting on an open fire
CRANBERRY|Tart red sauce fruit
PRESENT|Wrapped surprise
GIFTS|They pile up under the tree
RIBBON|It gets curled with scissors
BOW|Topper on a wrapped box
WRAPPING|Paper that ends up all over the floor
TAGS|"To" and "From" labels
TOYS|What Santa's workshop makes
ELF|Santa's little helper
ELVES|Toy makers in pointy shoes
WORKSHOP|Where Santa's helpers clock in
NORTHPOLE|Santa's address
SNOW|White Christmas need
SNOWMAN|Frosty, for one
SNOWFLAKE|No two are alike
SNOWGLOBE|Shake it to start a blizzard
FROSTY|He came to life with an old silk hat
CARROT|Nose for a snowman
COAL|Lump for the naughty
MITTENS|Warm pair without fingers
SCARF|Knitted neck warmer
SWEATER|Knit top that may be ugly on purpose
PAJAMAS|Matching set for a family photo
ICICLE|Frozen spike on the eaves
SLED|Ride down a snowy hill
SKATES|Bladed boots for the rink
WINTER|Season that starts just before Christmas
DECEMBER|Last page of the calendar
ADVENT|Countdown calendar type
GRINCH|Green grump whose heart grew three sizes
WHOVILLE|Town the green grump robbed
CINDYLOU|Little Who who was no more than two
MAX|Dog with a single tied-on antler
OLAF|Snowman with a "Frozen Adventure" of his own
SCOTT|Tim Allen's "Santa Clause" character, ___ Calvin
MAGI|Three travelers with gifts
GOLD|Gift alongside frankincense and myrrh
MYRRH|Fragrant gift from a wise man
MANGER|"Away in a ___"
SHEPHERD|Flock watcher by night
PARTRIDGE|Bird in a pear tree
PEARTREE|Partridge's perch
TURTLEDOVES|Second-day pair in a carol
FRENCHHENS|Third-day trio in a carol
RINGS|Five golden gifts
SWANS|Seven a-swimming
MERRY|Word before "Christmas"
JOLLY|Like old Saint Nick
NICHOLAS|Saint who inspired Santa
NAUGHTY|Opposite of nice, on a list
FAMILY|Folks around the holiday table
FEAST|Big holiday meal
UNWRAP|Tear into a present`.split('\n').map(l => { const [w, c] = l.split('|'); return { w, c }; });
// Her favorite Christmas movies. Every one of them turns up in both days' puzzles.
const XMOVIES = [`DICKENS|Author Gonzo plays in "The Muppet Christmas Carol"
RIZZO|Gonzo's hungry co-narrator in "The Muppet Christmas Carol"
CRATCHIT|Kermit's last name in "The Muppet Christmas Carol"
EMILY|Mrs. Cratchit's first name, as played by Miss Piggy
MARLEYS|Statler and Waldorf, as ghosts in chains
FOZZIWIG|Fozzie's role in "The Muppet Christmas Carol"
CHICKEN|Fozziwig's factory makes rubber ones
TINYTIM|Robin the Frog's role, with a crutch
BEAN|Bunny who sings carols on Scrooge's doorstep
SCROOGE|Michael Caine, among the Muppets
HUMBUG|"Bah!" follower
CAINE|Michael who played it straight with the Muppets
LAMP|"Light the ___, not the rat!"
SLEEP|Kermit sings "One More ___ 'til Christmas"
BELLE|Young Scrooge's lost love
TURKEY|Prize bird Scrooge sends Bean Bunny to buy`,
`KEVIN|McCallister lost in New York
NEWYORK|Where Kevin gets lost in "Home Alone 2"
MIAMI|Where the other McCallisters land in "Home Alone 2"
PLAZA|Hotel Kevin books with Dad's credit card
TALKBOY|Kevin's voice-changing tape recorder
DUNCAN|Toy store owner in "Home Alone 2"
TOYCHEST|Duncan's ___, store in "Home Alone 2"
PIGEONS|The bird lady's flock in Central Park
BIRDSEED|It brings a flock down on Harry and Marv
TURTLEDOVE|Kevin gives one to a friend and keeps the other
STICKY|New name for the Wet Bandits
MARV|Harry's partner in crime
BUZZ|Kevin's obnoxious oldest brother
BRICK|Kevin throws one through the toy store window
CONCIERGE|Tim Curry's nosy job at the Plaza
ROCKEFELLER|Center whose tree reunites Kevin and Mom
LIMO|Kevin's ride, with a cheese pizza inside`,
`MONA|Girl Max brings home in "Mickey's Twice Upon a Christmas"
GOOFY|Dad who embarrasses Max in front of Mona
POPCORN|It fills Goofy's house until it bursts
SKATING|Minnie and Daisy's contest in "Belles on Ice"
MINNIE|Daisy's rival, then partner, on the ice
DAISY|She brings hippos onto the ice as backup skaters
HIPPOS|"Fantasia" animals who skate behind Daisy
HUEY|Brother of Dewey and Louie
LOUIE|Nephew who sneaks into Santa's workshop with Huey and Dewey
NICELIST|What Donald's nephews go north to get on
DUCKBURG|Scrooge McDuck's hometown
PLUTO|He runs off and joins Santa's reindeer
MICKEY|He goes looking for Pluto at Christmas
DOGHOUSE|Where Pluto is sent after wrecking the tree
DONALD|Duck who only wants peace and quiet for Christmas
TWICE|"Mickey's ___ Upon a Christmas"`,
`CLARK|Mr. Griswold
GRISWOLD|"Christmas Vacation" family name
ELLEN|Clark's patient wife
EDDIE|Cousin who parks his RV at the Griswolds'
SNOTS|Eddie's Rottweiler
SQUIRREL|It leaps out of the Griswolds' tree
JELLY|Clark's bonus: a "___ of the Month" club
BETHANY|Aunt who says grace with the Pledge of Allegiance
LEWIS|Uncle whose cigar burns down the tree
CIGAR|Uncle Lewis lights one at the worst time
MARGO|Todd's wife, next door to Clark
RUSTY|Audrey's brother in "Christmas Vacation"
AUDREY|Rusty's sister in "Christmas Vacation"
POOL|What Clark wants to buy with his bonus
BONUS|Check Clark is waiting for
SHIRLEY|Frank, Clark's stingy boss
ATTIC|Where Clark gets stuck watching home movies
CHEVY|Chase who plays Clark`,
`POLAR|"The ___ Express"
EXPRESS|"The Polar ___"
CONDUCTOR|He shouts "All aboard!"
TICKET|The Polar Express conductor punches letters into it
BELIEVE|Word punched on the hero boy's ticket
BILLY|Lonely boy on the Polar Express
HOBO|Ghostly rider on the Polar Express roof
CARIBOU|Herd that blocks the Polar Express
TRAIN|Christmas Eve ride to the North Pole
POCKET|The bell slips through a hole in it
BELL|First gift of Christmas, for the boy on the train
ROBE|The hero boy wears one over his pajamas
HANKS|Tom who plays the conductor and Santa
CHOCOLATE|Hot drink with a song and dance on the Polar Express
ENGINEER|One who drives a locomotive
SARAH|Hero boy's little sister in "The Polar Express"`].map(m => m.split('\n').map(l => { const [w, c] = l.split('|'); return { w, c }; }));
THEMES.xmas = ['Merry Christmas'];
// Each year every list is shuffled and split, so the two days never share a word.
function xmasWords(d) {
  const half = (l, i) => { const a = shuf(l, rng('xmas' + d.slice(0, 4) + i)), h = a.length >> 1; return d.endsWith('24') ? a.slice(0, h) : a.slice(h); };
  const fits = e => e.w.length > 3 && e.w.length < 12, mv = XMOVIES.map(half), gen = half(XWORDS, 9);
  const search = [...mv.map(l => l.find(fits)), ...gen.filter(fits).slice(0, 12)], got = new Set(search.map(e => e.w));
  return { search, mv: mv.map((l, i) => l.filter(e => !got.has(e.w)).map(e => ({ ...e, mv: i + 1 }))), gen: gen.filter(e => !got.has(e.w)) };
}
const low = x => x.toLowerCase();
const XSTORIES = [
  { t: 'Christmas movie night', i: 'each picked one Christmas movie, baked one kind of cookie for Santa, and went to bed at a different time.',
    c: [['Movie', ['Muppet Carol', 'Home Alone 2', 'Twice Upon', 'Vacation', 'Polar Express'], x => `the ${x} watcher`], ['Cookie', ['Sugar', 'Ginger', 'Oatmeal', 'Mint', 'Fudge', 'Lemon'], x => `the ${low(x)} cookie baker`], ['Bedtime', ['7 pm', '8 pm', '9 pm', '10 pm', '11 pm'], x => `the ${x} sleeper`]], lt: 'went to bed earlier than', gap: 'went to bed exactly one hour before' },
  { t: 'Christmas morning', i: 'took turns by the tree. Each opened one gift, wrapped in one kind of paper.',
    c: [['Gift', ['Scarf', 'Teapot', 'Puzzle', 'Slippers', 'Camera', 'Ukulele'], x => `the ${low(x)} getter`], ['Paper', ['Red', 'Green', 'Gold', 'Silver', 'Plaid', 'Striped'], x => `the ${low(x)} paper ripper`], ['Turn', ['1st', '2nd', '3rd', '4th', '5th'], x => `the ${x} opener`]], lt: 'took a turn earlier than', gap: 'took a turn immediately before' },
];
const xs = s => `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
const XA = {
  ornament: xs('<rect x="41" y="8" width="18" height="15" rx="4" fill="#f2b32c" stroke="#8a5a06" stroke-width="3"/><circle cx="50" cy="57" r="37" fill="#d91e3c" stroke="#7d0a20" stroke-width="3"/><path d="M15 50Q50 66 85 50L86 62Q50 80 15 64Z" fill="#fff3c4"/><g fill="#1f8a55"><circle cx="30" cy="63" r="4"/><circle cx="50" cy="67" r="4"/><circle cx="70" cy="63" r="4"/></g><ellipse cx="36" cy="38" rx="9" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 36 38)"/>'),
  tree: xs('<rect x="42" y="80" width="16" height="16" fill="#8a5230" stroke="#4d2a14" stroke-width="3"/><path d="M50 10L72 38H62L82 62H70L90 84H10L30 62H18L38 38H28Z" fill="#1f9a5c" stroke="#0c5230" stroke-width="3" stroke-linejoin="round"/><path d="M50 2l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd23f" stroke="#a86f00" stroke-width="2"/><circle cx="43" cy="46" r="5" fill="#e8203f"/><circle cx="60" cy="58" r="5" fill="#ffd23f"/><circle cx="36" cy="72" r="5" fill="#ff9ccb"/><circle cx="66" cy="76" r="5" fill="#e8203f"/>'),
  star: xs('<path d="M50 5L63 36 96 39 71 61 79 94 50 76 21 94 29 61 4 39 37 36Z" fill="#ffc93a" stroke="#a86f00" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 5L50 54 37 36ZM96 39L50 54 71 61ZM21 94L50 54 50 76Z" fill="#fff" opacity=".45"/>'),
  cane: xs('<path d="M38 92V34a18 18 0 0 1 36 0v6" fill="none" stroke="#8a0f26" stroke-width="22" stroke-linecap="round"/><path d="M38 92V34a18 18 0 0 1 36 0v6" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M38 92V34a18 18 0 0 1 36 0v6" fill="none" stroke="#e8203f" stroke-width="16" stroke-dasharray="11 11"/>'),
  snow: xs('<g fill="none" stroke-linecap="round" stroke-linejoin="round">' + [['#1d6fa8', 12], ['#8fd6ff', 6.5]].map(([c, w]) => `<g stroke="${c}" stroke-width="${w}">${[0, 60, 120, 180, 240, 300].map(r => `<path transform="rotate(${r} 50 50)" d="M50 50V8M38 16L50 27 62 16"/>`).join('')}</g>`).join('') + '</g>'),
  stocking: xs('<path d="M34 24H70V56Q70 66 62 72L40 90Q28 98 18 88 10 78 20 69L34 57Z" fill="#d91e3c" stroke="#7d0a20" stroke-width="3" stroke-linejoin="round"/><path d="M20 69Q10 78 18 88 28 98 40 90 38 74 20 69Z" fill="#1f9a5c" stroke="#0c5230" stroke-width="3"/><rect x="28" y="8" width="48" height="20" rx="8" fill="#fff" stroke="#c9a9b4" stroke-width="3"/>'),
  gift: xs('<rect x="14" y="44" width="72" height="48" rx="4" fill="#1f9a5c" stroke="#0c5230" stroke-width="3"/><rect x="8" y="28" width="84" height="19" rx="4" fill="#28b56e" stroke="#0c5230" stroke-width="3"/><path d="M43 29H57V91H43Z" fill="#e8203f"/><path d="M50 28C30 28 20 14 31 8 41 4 48 16 50 28ZM50 28C70 28 80 14 69 8 59 4 52 16 50 28Z" fill="#ff5470" stroke="#8a0f26" stroke-width="3"/>'),
  ginger: xs('<path d="M50 6a19 19 0 0 1 14 32l22 6a9 9 0 0 1-3 17l-17-2 11 27a9 9 0 0 1-17 7L50 74 40 93a9 9 0 0 1-17-7l11-27-17 2a9 9 0 0 1-3-17l22-6A19 19 0 0 1 50 6Z" fill="#c67a3b" stroke="#6e3a12" stroke-width="3" stroke-linejoin="round"/><path d="M17 48l5 8M78 56l5-8M29 82l11 5M60 87l11-5M41 30q9 7 18 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="43" cy="21" r="3.2" fill="#3a1a06"/><circle cx="57" cy="21" r="3.2" fill="#3a1a06"/><circle cx="50" cy="47" r="4" fill="#e8203f"/><circle cx="50" cy="61" r="4" fill="#1f9a5c"/>'),
  bell: xs('<circle cx="50" cy="86" r="9" fill="#a86f00" stroke="#6b4300" stroke-width="3"/><path d="M50 12C74 12 75 40 78 58 80 70 88 74 90 82H10C12 74 20 70 22 58 25 40 26 12 50 12Z" fill="#ffc93a" stroke="#8a5a06" stroke-width="3.5" stroke-linejoin="round"/><path d="M36 30Q31 42 31 58" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M50 14C36 2 24 4 24 12 24 21 38 20 50 14ZM50 14C64 2 76 4 76 12 76 21 62 20 50 14Z" fill="#e8203f" stroke="#7d0a20" stroke-width="2.5"/>'),
  globe: xs('<path d="M22 78H78L86 95H14Z" fill="#d91e3c" stroke="#7d0a20" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="44" r="38" fill="#cdeeff" stroke="#4d86a8" stroke-width="3"/><path d="M15 58Q50 46 85 58A38 38 0 0 1 15 58Z" fill="#fff"/><path d="M50 16L64 36H58L70 56H30L42 36H36Z" fill="#1f9a5c" stroke="#0c5230" stroke-width="2.5" stroke-linejoin="round"/><g fill="#fff"><circle cx="26" cy="34" r="3"/><circle cx="74" cy="30" r="3"/><circle cx="70" cy="46" r="2.5"/><circle cx="34" cy="20" r="2.5"/><circle cx="24" cy="48" r="2.5"/></g>'),
};
const XTOK = [null, XA.ornament, XA.tree, XA.star, XA.cane, XA.snow, XA.stocking, XA.gift, XA.ginger, XA.bell];
const XNAME = ['', 'ornament', 'tree', 'star', 'candy cane', 'snowflake', 'stocking', 'gift', 'gingerbread', 'bell'];
const XBEDS = ['#f7939b', '#8fd3a6', '#ffe08a', '#bfe6fb', '#ffffff', '#ffc4dd', '#c9b48c', '#5fb8a8', '#d9c6f2'];
const XHAT = '<g stroke="#7d0a20" stroke-width="3" stroke-linejoin="round"><path d="M25 24Q32-8 62-12 82-12 88 8 74 2 71 6 77 14 76 24Z" fill="#e0203e"/><circle cx="88" cy="10" r="8" fill="#fff" stroke="#c9a9b4"/><rect x="19" y="17" width="62" height="13" rx="6.5" fill="#fff" stroke="#c9a9b4"/></g>';
const XGAMES = {
  sudoku: { name: 'Jingle Sudoku', art: XA.cane, c: '#c8203c', s: '#850d24', d: 'Christmas trimmings, or numbers if you like', rule: 'Fill every row, column and box with all nine Christmas trimmings. Tap Pictures to switch to the numbers 1 to 9.' },
  search: { name: 'Santa Search', art: XA.stocking, c: '#1f7a50', s: '#0f4a2e', t: '#fff' },
  cross: { name: 'Merry-Cross', art: XA.star, c: '#ffc44d', s: '#c0821a', t: '#46102f', d: 'Carols, cookies and Christmas movies' },
  pearls: { name: 'Tree Trimmer', art: XA.ornament, c: '#23746b', s: '#124842', d: 'Logic: one ornament in every patch', rule: 'Hang one ornament in every row, every column and every colored patch. Ornaments never touch, not even at the corners. Tap once for ×, twice for an ornament. Drag to mark several ×.' },
  box: { name: 'Gift Box', art: XA.gift, c: '#ff97a6', s: '#c4566a', d: 'Logic: a Christmas mystery', rule: 'Match everyone using the clues. Swipe through the clues at the bottom, and tap one to cross it off. In the grid, tap once for ×, twice for a gift. A gift crosses out the rest of its row and column. Use the tabs to compare any two groups.' },
};
const skin = g => xm() ? { ...g, ...XGAMES[g.id] } : g;
const XHUES = { '#ff8a2b': '#fff8ee', '#d9601a': '#dcc4b4', '#ffc48a': '#ffffff', '#e557ae': '#e0243f', '#b92f87': '#980f28', '#ffb4e0': '#ffb3bd', '#a82a7b': '#d3183f', '#ee6fbd': '#ffffff', '#d146a0': '#c8162f', '#ffb77d': '#2f8f62', '#a94c10': '#d5f0e0', '#b86a10': '#8a5a06' };
const hue = s => xm() ? s.replace(/#[0-9a-f]{6}/g, c => XHUES[c] || c) : s;
const SNOW = `<div class="snow" aria-hidden="true">${[...Array(16)].map((_, i) => `<i style="left:${(i * 37 + 5) % 100}%;--w:${4 + i * 7 % 5}px;animation-duration:${6 + i * 5 % 6}s;animation-delay:-${i * 1.7 % 9}s"></i>`).join('')}</div>`;
