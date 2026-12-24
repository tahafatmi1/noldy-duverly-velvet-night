# Noldy Duverly: Velvet Night homepage prototype

Velvet Night: wine-black and rose-copper, light wide Unbounded type, rounded shapes and a floating player.

A static, responsive homepage prototype for a single-artist music platform (music, music videos and merch; members get a 1-day free trial, then a monthly subscription). One of three design directions made for client comparison.

**Status:** design prototype. All facts the client has not supplied are shown in `[brackets]` (album title, track names, prices, years). Images are placeholders generated for this prototype, and the artist portrait is an empty slot.

## What is in it
- Desktop (1440) and mobile (390) layouts from one responsive page: sticky header on desktop; on small screens a top bar, a docked mini-player and a bottom tab bar (Home, Music, Videos, Shop, Account).
- Sections: hero, latest release with track list and locked tracks, music videos (members), merch (open to everyone), membership (monthly and annual), footer.
- Working demo behaviour: 30-second preview simulation, "members only" dialog on locked tracks and videos, selectable plan cards.

## Run it
It has no build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

## Structure
```
index.html   page, styles and a small script (no dependencies)
assets/      images
fonts/       self-hosted WOFF2 fonts (latin subset)
```

## Before launch
- Replace `[bracketed]` placeholders and the generated images; drop the artist portrait into the hero slot.
- Remove `noindex` from the `<meta name="robots">` tag and delete `robots.txt` when the site goes public.
- Checkout, sign-in and the real audio/video players are not implemented.

Fonts: see each font's licence (SIL Open Font License) from Google Fonts.
