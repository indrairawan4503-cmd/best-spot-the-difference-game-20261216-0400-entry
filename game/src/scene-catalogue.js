(() => {
// The Lantern Market Twins — scene catalogue.
// Six market scenes, 52 fair differences in total. Every difference lists
// where it sits in panel coordinates (600x580), how generous its click
// radius is, the toast label shown when it is found, and a vague hint.

const PANEL_W = 600;
const PANEL_H = 580;

function diff(x, y, r, label, hint) {
  return { x, y, r, label, hint };
}

const SCENES = [
  {
    id: 'lantern-row',
    name: 'Lantern Row at Dusk',
    tagline: 'Warm up among the hanging lanterns',
    seconds: 180,
    diffs: [
      diff(86, 96, 46, 'the big gate lantern turned teal', 'A big lantern changed its glow'),
      diff(516, 64, 42, 'the moon took a bite out of itself', 'Look up at the sky'),
      diff(300, 353, 48, 'the TEA sign now reads SEA', 'Read the stall signs'),
      diff(74, 488, 44, 'the crate cat slipped away', 'Something furry is missing'),
      diff(494, 310, 50, 'the right awning turned violet', 'One awning changed colour'),
      diff(428, 186, 40, 'an extra lantern joined the string', 'Count the hanging lights'),
      diff(150, 428, 42, 'two bowls vanished from the stack', 'Check the stacked bowls'),
    ],
  },
  {
    id: 'spice-tea',
    name: 'Spice & Tea Stalls',
    tagline: 'Sacks, jars and one suspicious teapot',
    seconds: 175,
    diffs: [
      diff(106, 353, 50, 'CHILI quietly became CHILL', 'Read the stall signs'),
      diff(250, 502, 46, 'the turmeric mound turned paprika red', 'Check the spice sacks'),
      diff(356, 428, 42, 'the teapot blushed red', 'Something on the counter changed colour'),
      diff(494, 353, 50, 'HERB grew an extra S', 'Read the stall signs again'),
      diff(86, 96, 46, 'the round lantern stretched long', 'A lantern changed shape'),
      diff(472, 498, 44, 'the tall storage jar is gone', 'A big jar is missing'),
      diff(300, 268, 48, 'the parasol swapped stripes for dots', 'Look above the middle stall'),
      diff(196, 412, 40, 'a bunch of chillies fell off the post', 'Check the hanging chillies'),
    ],
  },
  {
    id: 'noodle-cart',
    name: 'Noodle Cart Alley',
    tagline: 'Steam, stools and a very busy cart',
    seconds: 170,
    diffs: [
      diff(300, 398, 52, 'NOODLE lost its last letter', 'Read the cart sign'),
      diff(300, 444, 38, 'the cook swapped to a red hat', 'Check the cook'),
      diff(238, 472, 40, 'the egg halves left the bowl', 'Check the served bowl'),
      diff(192, 356, 42, 'the cart lantern turned green', 'A lantern changed colour'),
      diff(456, 532, 44, 'an extra stool appeared', 'Count the stools'),
      diff(132, 540, 42, 'the alley cat wandered off', 'Something furry is missing'),
      diff(398, 456, 42, 'the menu price jumped 12 to 17', 'Read the menu board'),
      diff(334, 466, 40, 'the chopsticks left the bowl', 'Check the second bowl'),
      diff(522, 262, 40, 'a rooftop window went dark', 'Check the lit windows'),
    ],
  },
  {
    id: 'kite-toy',
    name: 'Kite & Toy Corner',
    tagline: 'Kites above, pinwheels below',
    seconds: 165,
    diffs: [
      diff(138, 112, 48, 'the diamond kite turned blue', 'A kite changed colour'),
      diff(370, 150, 44, 'the fish kite lost a tail bow', 'Count the tail bows'),
      diff(542, 298, 44, 'one balloon floated away', 'Count the balloons'),
      diff(92, 472, 42, 'the pinwheel changed its colours', 'Check the pinwheels'),
      diff(300, 438, 44, 'the toy drum swapped stripes for dots', 'Check the drum pattern'),
      diff(300, 353, 50, 'TOYS now ends with a Z', 'Read the stall signs'),
      diff(302, 150, 42, 'a small kite snuck into the sky', 'Count the kites'),
      diff(472, 428, 42, 'the teddy bear changed its bow', 'Check the teddy bear'),
      diff(204, 214, 42, 'the toy plane flipped direction', 'Check the hanging toys'),
    ],
  },
  {
    id: 'river-boats',
    name: 'Riverfront Festival Boats',
    tagline: 'Lantern boats on black water',
    seconds: 160,
    diffs: [
      diff(140, 404, 46, 'the left sail changed its stripe', 'Check the sails'),
      diff(300, 356, 44, 'the middle mast gained a lantern', 'Count the mast lanterns'),
      diff(484, 338, 42, 'the right boat flag turned gold', 'Check the flags'),
      diff(518, 548, 44, 'the moon reflection broke apart', 'Look at the water'),
      diff(212, 546, 42, 'a third duck joined the pair', 'Count the ducks'),
      diff(106, 300, 50, 'FISH became DISH on the shop sign', 'Read the shop signs'),
      diff(300, 212, 42, 'the bridge lamp went out', 'Check the bridge lamps'),
      diff(66, 438, 42, 'the dock cat left its fish crate', 'Something furry is missing'),
      diff(300, 496, 48, 'LUNA became LUNB on the hull', 'Read the boat names'),
    ],
  },
  {
    id: 'midnight-finale',
    name: 'Midnight Market Finale',
    tagline: 'Fireworks, a dragon, and the last hunt',
    seconds: 165,
    diffs: [
      diff(300, 148, 46, 'the clock hands jumped past midnight', 'Read the clock tower'),
      diff(108, 88, 50, 'a firework burst changed colour', 'Watch the fireworks'),
      diff(138, 486, 46, 'the dragon eye turned gold', 'Check the dragon head'),
      diff(302, 514, 44, 'a spot vanished from the dragon body', 'Count the dragon spots'),
      diff(300, 252, 54, 'the FINALE banner ends in F now', 'Read the banner'),
      diff(516, 112, 46, 'the big lantern letter changed A to B', 'Read the big lantern'),
      diff(66, 58, 40, 'the crescent moon disappeared', 'Look up at the sky'),
      diff(524, 494, 42, 'the drum cat slipped away', 'Something furry is missing'),
      diff(468, 542, 44, 'the festival drum changed pattern', 'Check the drum'),
      diff(189, 192, 38, 'one string lantern turned violet', 'Count the hanging lights'),
    ],
  },
];

const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

window.LMT = Object.assign(window.LMT || {}, { PANEL_W, PANEL_H, SCENES, TOTAL_DIFFS });
})();
