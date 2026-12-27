/* Everything you are likely to change per car lives here. Colours are matched by eye to the brochure; the green also to the photos. */
export const PAINTS = [
  { name: 'Nilgiri Green', finish: 'Matte', base: '#7f8c85', flop: '#58645f', chip: '#a3b0a8', metal: .45, rough: .47, coat: .10, coatRough: .42 },
  { name: 'Arakan Black', finish: 'Gloss', base: '#0b0b0d', flop: '#050506', chip: '#2a2a2d', metal: .45, rough: .34, coat: 1, coatRough: .022 },
  { name: 'Nubra Grey', finish: 'Matte', base: '#4b4e52', flop: '#313438', chip: '#787c81', metal: .42, rough: .50, coat: .10, coatRough: .42 },
  { name: 'Kinnaur Silver', finish: 'Metallic', base: '#8f9396', flop: '#5f6468', chip: '#c9cdd0', metal: .76, rough: .35, coat: 1, coatRough: .028 },
  { name: 'Tawang White', finish: 'Gloss', base: '#c2c5c7', flop: '#a9aeb3', chip: '#ffffff', metal: .05, rough: .44, coat: 1, coatRough: .025 }
];
export const SCENES = {
  hall: { mode: 0, exposure: 1.16, env: 1.08, refl: 1, bloom: .30, shadowTint: [.94, 1.0, 1.10], lightTint: [1.04, 1.0, .95], contrast: 1.10, vignette: .60, saturation: .98 },
  // photo: file prefix. sunAt: bearing in the photograph and height above the horizon, in degrees
  day: { photo: 'day', mode: 1, exposure: 1.22, pale: .58, env: 1.2, refl: 0, bloom: .10, bg: 1.0, bgMax: 9, sunAt: [216, 20.4], clampSun: 40, sun: 3.2, sunColor: '#ffe9cf', shade: [.40, .46, .58], shadowTint: [.96, 1.0, 1.05], lightTint: [1.02, 1.0, .97], contrast: 1.08, vignette: .20, saturation: 1.12, lamps: 1 },
  dusk: { photo: 'dusk', high: 'dawn_high.webp', mode: 2, exposure: 1.18, pale: .8, env: 1.7, refl: .8, bloom: .22, bg: 1.0, bgMax: 14, sunAt: [57.1, 3.6], clampSun: 26, sun: 3.4, sunColor: '#ffa860', shade: [.50, .54, .68], shadowTint: [.94, 1.0, 1.08], lightTint: [1.05, 1.0, .93], contrast: 1.10, vignette: .40, saturation: 1.06, lamps: 1 },
  night: { photo: 'night', mode: 3, exposure: 1.9, env: 6.0, refl: 1, bloom: .17, bg: 1.0, bgMax: 12, sunAt: [0, 40], clampSun: 40, sun: 1.3, sunColor: '#a9c4ff', sunDir: [-.5, .75, .55], shade: [.45, .5, .6], shadowTint: [.94, 1.0, 1.10], lightTint: [1.04, 1.0, .95], contrast: 1.08, vignette: .42, saturation: 1.04, lamps: 2 }
};
/* How far the photographed place is turned round the car, as a fraction of a full circle. This puts the towers behind the car in the opening view. */
export const TURN = .2442;
/* Notes come from the brochure. */
export const SHOTS = {
  front: { label: 'Front', pos: [-5.4, 1.12, 1.7], at: [.25, .86, 0], note: 'Signature grille with six lettered tiles, matrix LED headlamps and LED daytime lights.' },
  wheel: { label: 'Wheel', pos: [-1.7, .72, 3.5], at: [.15, .58, .85], note: 'R20 alloy wheels on 255/55 tyres, with 205 mm of ground clearance.' },
  side: { label: 'Side', pos: [1.45, 1.1, 8.2], at: [1.45, .90, 0], note: '4,785 mm long, 2,006 mm wide and 1,875 mm tall, on a 2,800 mm wheelbase.' },
  rear: { label: 'Rear', pos: [7.6, 1.35, 3.2], at: [2.2, .92, 0], note: 'Octagonal wheel backpack, vertical LED tail lamps and a side-hinged tailgate.' },
  roof: { label: 'Roof', pos: [-2.9, 4.9, 3.95], at: [1.5, .9, 0], note: 'Panoramic sunroof and roof rails.' }
};
