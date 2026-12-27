// The hand-picked path through December 27. Each stop names one entry by year and ship. Notes are mine.
// "snd" sets the wind sound where the entry starts strong and ends calm.
export const WALK = {
  '12-27': [
    { y: 1745, n: 'SAN ANTONIO', lead: ['EXPERIMENTAMOS ESTE DIA MUCHO FRIO'], route: 'sailing out of Buenos Aires' },
    { y: 1753, n: 'PHILADELPHIA', note: [
      'The Philadelphia was a slave ship, on the way from Guinea to Suriname. Two months earlier, the record counted 224 enslaved people aboard.',
      'It doesn’t give this woman’s name. It doesn’t name the three other women who died that December, either.',
      'The handwritten logbook gives the hour, about nine in the morning. The mark beside her is a skull and crossbones.'],
      see: { img: 'img/philadelphia-margin.jpg', w: 660, h: 236, alt: 'Handwriting in brown ink: a small skull and crossbones, then 1 Vrou Slaaf oover Leeden.' } },
    { y: 1759, n: 'ORANGEZAAL', lead: ['LODEN OP DIEPTE VAN 72 VAAM FIJN WIT ZAND MET ZWARTE STIPPELTJES EN ENKELE SCHELPJES.'], note: ['They measured the depth with a lead weight. Its end was sticky, so a little of the sea floor came back up with it. This was about 400 feet down.'] },
    { y: 1760, n: 'DORDREGT', note: ['The entry doesn’t say why.'] },
    { y: 1764, n: 'LANDSKROON', note: ['It is eleven years to the day after the woman died on the Philadelphia. This record kept his full name and his town.'], snd: 6 },
    { y: 1764, n: 'WESTERVELD', note: ['This is the same day as Huybert van der Leeuw, about 2,700 miles to the south.'] },
    { y: 1772, n: 'RESOLUTION', note: ['This is James Cook’s ship, looking for a great southern continent.'] },
    { y: 1773, n: 'RESOLUTION', lead: ['PLEASANT FROSTY WEATHER'], note: ['The same ship, one year later and farther south.'] },
    { y: 1774, n: 'JONGE LIEVE' },
    { y: 1775, n: 'CHATHAM', lead: ['FREEZING EXCESSIVE HARD'], note: ['She was on her way to Nantasket, outside Boston.'] },
    { y: 1783, n: 'EL KAULIKAN', lead: ['OSCURO PERO SIN MALICIA'], note: ['Spanish officers used this phrase often. It meant a dark sky with no threat in it.'] },
    { y: 1783, n: 'UTRECHT', note: ['She was in the southern Indian Ocean, hundreds of miles from the nearest island.'] },
    { y: 1785, n: 'QUEEN CHARLOTTE' },
    { y: 1786, n: 'FRANKENDAAL', note: ['She was a whaler. Three days later, at daybreak, a pilot came aboard to guide her in.'] },
    { y: 1789, n: 'GUARDIAN', route: 'trying to get back to the Cape of Good Hope', note: [
      'Three days earlier, this same log says they saw an island of ice “and struck it.” The next day’s remark is one word: “pumping.”',
      'Edward Riou, who commanded her, kept the broken ship afloat for two more months, and reached Table Bay.'] },
    { y: 1794, n: 'CENTURIAN', note: ['That is the whole remark.'] },
    { y: 1795, n: 'TRIDENT', note: ['Each “sail” is a whole ship, traveling together with her.'] },
    { y: 1812, n: 'ELEPHANT', note: ['The captain is Francis Austen. His sister Jane published Pride and Prejudice one month later.'] },
    { y: 1823, n: 'LYNX', note: ['Deserters are sailors who ran away. The crew bought what they left behind.'] },
    { y: 1837, n: 'HIPPOMENES' },
    { y: 1853, n: 'ESTAFETTE', note: ['This is the last year with a December 27 in these logbooks.'] },
  ],
};

// Notes for single entries on other days: 'MM-DD year SHIP'
const STORM = 'This was the Great Hurricane of 1780, the deadliest Atlantic hurricane on record. It killed an estimated 22,000 people.';
export const NOTES = {
  '10-14 1780 AJAX': [STORM, 'The Ajax met it three days earlier, with “hard gales” and “the sea running very high.” A jury mast or yard is a spare one, put up in place of one that broke.'],
  '10-15 1780 AJAX': [STORM, 'The Ajax had met it four days earlier.'],
  '10-13 1780 AMAZON': [STORM], '10-14 1780 AMAZON': [STORM, 'The next day the Amazon reached Antigua.'], '10-15 1780 AMAZON': [STORM],
};
