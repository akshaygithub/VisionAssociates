// ─────────────────────────────────────────────────────────────
//  "Exteriors to interiors" showcase.
//  - The first tile is the completed building from the PROJECTS list (site.js),
//    so it updates automatically when you replace that photo.
//  - Interior tiles use files in /public/images/interiors:
//      <name>.jpg      full-size image (opens in the viewer)
//      <name>-sm.jpg   smaller copy used in the grid
//  To add or remove a tile, edit the INTERIORS list below.
// ─────────────────────────────────────────────────────────────

import { PROJECTS } from './site.js';

const pic = (file) => `${import.meta.env.BASE_URL}images/interiors/${file}`;
const interior = (file, label, alt, wide = false) => ({
  src: pic(`${file}.jpg`),
  thumb: pic(`${file}-sm.jpg`),
  kind: 'Interior',
  label,
  alt,
  wide,
});

const building = PROJECTS[0];

export const SHOWCASE = {
  exterior: {
    src: building.image,
    thumb: building.image,
    kind: 'Exterior',
    label: building.title,
    alt: `${building.title} completed residence`,
  },
  interiors: [
    interior('living-hall', 'Double-height living hall', 'Double-height living room with timber jali partition and staircase', true),
    interior('kitchen', 'Modular kitchen', 'Modular kitchen with glossy beige cabinets and granite counter'),
    interior('pooja', 'Pooja room', 'Pooja room with carved timber ceiling and jali panels'),
    interior('master-ground', 'Master bedroom', 'Master bedroom in sage green with marble feature wall'),
    interior('guest-ground', 'Guest bedroom', 'Guest bedroom in terracotta with tree wallpaper'),
    interior('master-first', 'Master bedroom, first floor', 'Master bedroom in teal with gold-inlay marble wall'),
    interior('living-tv', 'TV wall & display units', 'Living room marble TV wall with fluted timber and display shelves'),
  ],
};
