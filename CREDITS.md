# Credits

All photographs come from **Pexels** and are used under the **Pexels License** (https://www.pexels.com/license/).

## License terms, as read on Dec 1, 2026 (ET)

I opened https://www.pexels.com/license/ during the build and read it. In summary:

- All photos on Pexels can be downloaded and used for free. Commercial use is allowed.
- Attribution is not required, but it is appreciated. This site credits the photographers anyway.
- Modifying photos (cropping, resizing, re-encoding) is allowed.
- Not allowed: selling unaltered copies, redistributing the photos on other stock platforms, using a photo as part of a trademark or business name, implying endorsement by people or brands in the image, or showing identifiable people in a bad light.
- This demo does not do any of those things. It uses each photo as a web image only, resized and re-encoded to AVIF/WebP/JPEG, in a fictional venue concept. No photo shows an identifiable person.

The Unsplash License page (unsplash.com/license) returned HTTP 401 to my requests, so it was not used. Only Pexels photos are in this repo.

Each photo's own Pexels page lists its license as the Pexels License (confirmed from the page data at build time).

## Photos

| File | Photographer | Source page | License | Used for |
|---|---|---|---|---|
| `hero` | Rachel Claire | https://www.pexels.com/photo/banquet-table-with-candles-and-plates-4992827/ | Pexels License | Hero; gallery |
| `beam-hall` | Masood Aslami | https://www.pexels.com/photo/wedding-decoration-on-tables-19351563/ | Pexels License | Space card "The Beam Hall"; gallery |
| `atrium` | Laura Oliveira | https://www.pexels.com/photo/elegant-wedding-reception-venue-with-decor-37989430/ | Pexels License | Space card "The Atrium" |
| `loft` | Max Vakhtbovych | https://www.pexels.com/photo/spacious-hall-in-modern-loft-style-house-7031573/ | Pexels License | Space card "The Loft" |
| `terrace` | Vincent Rivaud | https://www.pexels.com/photo/stylish-rooftop-terrace-with-city-view-28962508/ | Pexels License | Space card "The Terrace" |
| `g-lights` | Jason Villanueva | https://www.pexels.com/photo/black-pendant-lamps-1146568/ | Pexels License | Gallery |
| `g-chairs` | Daniel Richard | https://www.pexels.com/photo/white-folding-chairs-on-brown-wooden-floor-6292987/ | Pexels License | Gallery |
| `g-table` | Hồ Thành | https://www.pexels.com/photo/table-setting-with-flowers-10751441/ | Pexels License | Gallery |
| `g-flowers` | Oleskandra Biliak | https://www.pexels.com/photo/decoration-of-wedding-table-24896798/ | Pexels License | Gallery |
| `g-rustic` | Savia Rocks | https://www.pexels.com/photo/rustic-wooden-table-setup-for-outdoor-event-29139847/ | Pexels License | Gallery |
| `g-stair` | Cencial _ | https://www.pexels.com/photo/sunlit-industrial-loft-interior-with-staircase-36559905/ | Pexels License | Gallery |

Pexels photo pages are the source URLs. The originals were downloaded through images.pexels.com at 2000 px wide (`src-images/`) and resized for the site (`site/img/`).

## Fonts

- Fraunces (variable) by Undercase Type, SIL Open Font License 1.1. Package `@fontsource-variable/fraunces`. License file: `site/fonts/LICENSE-Fraunces.txt`.
- Inter (variable) by Rasmus Andersson, SIL Open Font License 1.1. Package `@fontsource-variable/inter`. License file: `site/fonts/LICENSE-Inter.txt`.

## Not verified

- Pexels cannot guarantee that a photographed interior is not a real, named venue or that private-property releases exist. No signage, logos or people are visible in the chosen photos, and the copy never names or implies a real place. Review again before any real-client use.
