# Design system

Approved by Dev on 2026-12-18. Source: [design/home.dc.html](design/home.dc.html).

## Colours

| Name | Hex | Use |
|---|---|---|
| Plum | `#3B2036` | Text, borders, dark buttons |
| Marigold | `#F9CF6B` | Main page background, day sky |
| Sand | `#FBE0A0` | Projects background |
| Cream | `#FFF3D6` | Panels, and text on dark backgrounds |
| Sunset | `#F4A86A` | Community background |
| Meadow | `#3F6B3F` | Life background |
| Night | `#3A2145` | Contact background, night sky |
| Road | `#8C5A4A` | Under the street, day |
| Road at night | `#4A2C40` | Under the street, night |
| Truck red | `#C4402F` | Main button, with white text |
| Lamp | `#F2B23A` | Second button |
| Teal | `#2F6F73` | Dog's scarf, focus ring on light backgrounds |

The page moves from day to night as you scroll: marigold, sand, marigold, sunset, meadow, night.

## Type

| Font | Use |
|---|---|
| Jersey 15 | Headings, shop signs and short labels only. Never below 28px |
| Rubik 400 and 500 | Everything else. Body 18px, line height 1.6 |

Pixelify Sans was tried and dropped: "2025" read as "2029" and "fire" as "Are".

## Shapes

- **Pixel border:** four solid 4px shadows in plum (top, right, bottom, left). This leaves the corners notched. No soft shadows and no rounded corners.
- **Buttons:** at least 48px tall, pixel border, flat colour.
- **Page width:** 1180px, with 24px side padding.
- **Section spacing:** 96px above and below.

## Artwork

| File in `public/pixel/` | What |
|---|---|
| `street-day.png`, `street-night.png` | The whole street, 4500 x 510 |
| `sky-day.png`, `sky-dusk.png`, `sky-night.png` | Repeating skies, 900 x 510 |
| `dev-sheet.png` | Dev, 3 frames of 72 x 114 |
| `dog-sheet.png` | Guide dog, 4 frames of 102 x 78: three for walking, one for wagging |
| `strays.png` | 5 street dogs, 78 x 72 each. Row 1 is calm, rows 2 and 3 are happy and make the tail wag |
| `fire-day.png`, `fire-night.png` | Flame frames for the street, 3 of 96 x 96 |
| `steam.png` | Steam for the tea stall, 3 frames of 36 x 66 |
| `campfire-2.png`, `campfire-3.png` | Flame frames laid over `campfire.png` |
| `campfire.png` | Night scene for the contact section |
| `journey.png` | Umerkot to Karachi panorama for the About page |

One art pixel is 3 screen pixels, or 4 in `campfire.png` and `journey.png`. To rebuild (needs Python and Pillow):

```
python brain/design/art/street.py
python brain/design/art/night.py
python brain/design/art/journey.py
```

## Motion

- The visitor causes the motion: walking, petting, changing day to night.
- Small loops: the fires flicker, the chai steams, and tails wag for a few seconds. The loops are CSS, in `globals.css`.
- Petting a street dog shows a real dog photo in a similar colour. Petting it again hides the photo.
- With reduced motion on, walking jumps straight to the stop and loops do not run.

## Voice

Plain, warm, first person. Say what a thing does. No "passionate", "cutting-edge" or "seamless".
