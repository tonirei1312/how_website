// Inhalte an einer Stelle. Werte mit "TODO" sind noch nicht bestätigt.

export const site = {
  name: 'House of Worship',
  short: 'H.O.W',
  claim: 'The art of taking time.',
  email: 'info@house-of-worship.com',
  instagram: 'house__of__worship',
  demoUrl: 'https://how-roomie-demo.max-e44.workers.dev/',
};

export const roomie = {
  kind: 'Active two-way loudspeaker',
  intro: [
    'Roomie won’t disappear into corners. It will stay visible, holding space, and giving it back through sound.',
    'It was built to be present. In its size, in its shape, in its tone. Designed with clarity and care, Roomie doesn’t ask for attention, but invites it, gently.',
  ],
  // TODO: Werte bestätigen. Live-Seite/Booklet und Roomie-Demo widersprechen sich
  // (Hochtöner, Verstärker, Maße). Hier stehen vorerst die Werte aus der Demo.
  specs: [
    ['System', 'Active two-way'],
    ['High frequencies', '18Sound ND1090, waxed cast concrete horn'],
    ['Mid / low frequencies', '12” Beyma 12LX60V2'],
    ['Amplifier / DSP', 'Hypex FusionAmp FA123'],
    ['Enclosure', 'Valchromat, rear-ported bass reflex'],
    ['Stand', 'Black powder-coated steel or stainless steel'],
    ['Size (W × H × D)', '400 × 951 × 357 mm'],
  ],
  // TODO: Preis bestätigen (Booklet: 8.799 € / Paar, Live-Seite: upon request).
  price: 'Price on request',
  colors: [
    { name: 'White', img: 'color-white' },
    { name: 'Red', img: 'color-red' },
    { name: 'Black', img: 'color-black' },
    { name: 'Grey', img: 'color-grey' },
  ],
};
