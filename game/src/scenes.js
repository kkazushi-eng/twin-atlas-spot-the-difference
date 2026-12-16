// scenes.js — the six atlas plates: names, story lines and every hidden
// difference (position in the 580x560 panel, hit radius, and what changed).
// Differences are listed roughly easiest-first; a difficulty takes a prefix
// of the list, so Relaxed hunts the bold lies and Expert hunts them all.

export const PANEL_W = 580;
export const PANEL_H = 560;

export const DIFFICULTIES = [
  { id: 'relaxed',  name: 'Relaxed',  diffs: 6,  hints: 5, seconds: 330, blurb: '6 lies · 5 hints · gentle clock' },
  { id: 'standard', name: 'Standard', diffs: 8,  hints: 3, seconds: 270, blurb: '8 lies · 3 hints · a fair hunt' },
  { id: 'expert',   name: 'Expert',   diffs: 10, hints: 2, seconds: 225, blurb: '10 lies · 2 hints · cartographer grade' },
];

const d = (id, x, y, r, label, alt) => ({ id, x, y, r, label, alt: alt || null });

export const SCENES = [
  {
    id: 'port', plate: 'Plate I', title: 'The Clockwork Port',
    line: 'Airships dock at dusk, and the harbour cat keeps the ledger.',
    diffs: [
      d('cat',      118, 478, 36, 'The dock cat has vanished'),
      d('lamp',     498, 128, 38, 'The lighthouse lamp went dark'),
      d('airship',  150, 104, 48, 'The airship changed her stripes'),
      d('gull',     392,  84, 32, 'An extra gull joined the sky'),
      d('sail',     318, 408, 38, 'The sail emblem is a crescent now'),
      d('barrel',   452, 492, 34, 'One barrel too many on the dock'),
      d('crate',    238, 286, 36, 'The crane crate was repainted'),
      d('window',    76, 252, 30, 'A tower window stopped glowing'),
      d('flag',     318, 312, 30, 'The mast flag turned crimson'),
      d('gear',     512, 322, 32, 'The small gear lost its teeth'),
    ],
  },
  {
    id: 'post', plate: 'Plate II', title: 'The Mushroom Post Office',
    line: 'Mail snails carry letters through the firefly hollow.',
    diffs: [
      d('mailflag', 486, 414, 38, 'The mailbox flag dropped'),
      d('capspot',  180, 148, 44, 'A spot fell off the great cap'),
      d('shell',    330, 478, 40, 'The mail snail repainted its shell'),
      d('sign',      92, 392, 36, 'The signpost points the wrong way'),
      d('door',     180, 398, 38, 'The post office door turned plum'),
      d('firefly',  452, 212, 36, 'A whole extra swarm of fireflies'),
      d('shroom',   520, 494, 32, 'A little toadstool went missing'),
      d('window',   392, 330, 32, 'The round window went dark'),
      d('letter',   248, 494, 32, 'The second snail lost its letter'),
      d('moon',     512,  78, 34, 'The crescent moon flipped over'),
    ],
  },
  {
    id: 'desert', plate: 'Plate III', title: 'The Desert Observatory',
    line: 'Astronomers, one fox, and a sky full of small print.',
    diffs: [
      d('scope',    282, 282, 50, 'The great telescope changed colour'),
      d('fox',      452, 470, 40, 'The desert fox slipped away'),
      d('flower',    96, 416, 34, 'The cactus lost its flower'),
      d('domewin',  150, 302, 32, 'A dome window went dark'),
      d('lantern',  512, 452, 32, 'The path lantern burns green now'),
      d('star',     420,  96, 34, 'A new star joined the constellation'),
      d('dish',     478, 302, 38, 'The listening dish turned around'),
      d('rock',     210, 502, 32, 'An extra rock on the path'),
      d('flag',     150, 198, 30, 'The dome flag changed colour'),
      d('moon',      84,  84, 36, 'The moon grew noticeably fuller'),
    ],
  },
  {
    id: 'tram', plate: 'Plate IV', title: 'The Snow Tram Depot',
    line: 'The last tram home, under a string of paper lanterns.',
    diffs: [
      d('scarf',    492, 452, 34, 'The snowman swapped his scarf'),
      d('clock',    290, 150, 38, 'The depot clock tells another time'),
      d('rider',    250, 372, 36, 'A tram passenger got off early'),
      d('treestar',  84, 206, 32, 'The pine lost its star'),
      d('gift',     420, 494, 34, 'The parcel on the bench is gone'),
      d('lantern',  180, 252, 30, 'One lantern changed colour'),
      d('smoke',    452, 178, 34, 'An extra puff of chimney smoke'),
      d('stripe',   330, 432, 38, 'The tram stripe was repainted'),
      d('sign',      96, 452, 32, 'The platform sign flipped'),
      d('nose',     502, 396, 26, 'The snowman lost his carrot nose'),
    ],
  },
  {
    id: 'coral', plate: 'Plate V', title: 'The Coral Lighthouse',
    line: 'Its beam guides turtles, and something glitters below.',
    diffs: [
      d('chest',    466, 482, 44, 'The treasure chest snapped shut'),
      d('turtle',   180, 220, 46, 'The turtle shell pattern changed'),
      d('jelly',    478, 150, 38, 'An extra jellyfish drifted in'),
      d('pearl',    110, 492, 36, 'The clam lost its pearl'),
      d('fish',     330, 150, 36, 'One fish in the school changed colour'),
      d('starfish', 262, 502, 32, 'The starfish turned violet'),
      d('coral',     84, 394, 40, 'A coral branch broke away'),
      d('anchor',   392, 492, 36, 'The old anchor shifted in the sand', { x: 340, y: 492 }),
      d('window',   290, 302, 32, 'A lighthouse window went dark'),
      d('bubbles',  520, 322, 32, 'A new column of bubbles rising'),
    ],
  },
  {
    id: 'market', plate: 'Plate VI', title: 'The Balloon Market',
    line: 'Everything is for sale, including the view from above.',
    diffs: [
      d('balloon',  150, 140, 50, 'The great balloon changed stripes'),
      d('owlhat',   500, 326, 36, 'The market owl lost its hat'),
      d('awning',   180, 398, 44, 'A stall awning was re-dyed'),
      d('bird',     392,  96, 32, 'An extra bird over the market'),
      d('apples',   330, 494, 36, 'Two apples missing from the crate'),
      d('bunting',  290, 262, 32, 'One bunting flag changed colour'),
      d('smalloon', 478, 150, 38, 'A small balloon floated away'),
      d('sign',     452, 430, 34, 'The stall sign is a crescent now'),
      d('basketcat',150, 234, 32, 'The balloon cat climbed out'),
      d('cloud',    302,  68, 36, 'A cloud grew an extra puff'),
    ],
  },
];
