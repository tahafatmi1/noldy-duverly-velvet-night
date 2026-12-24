# Noldy Duverly: Velvet Night prototype

Velvet Night: a night-drive theme with a car radio you tune between songs, and a 16-step beat maker.

Static, responsive prototype of an artist site. Everything is open: full songs, videos, merch, bag, demo checkout and member pass. One of three design directions for client comparison.

## Sample content to replace
- **Songs:** five original instrumentals, generated for this prototype. No vocals, no samples of anyone else's music.
- **Photos and merch:** AI-generated placeholders. The person shown is not Noldy.
- **Song titles, product names, prices and plans:** examples only.

## What is not real yet
Checkout takes no payment, the member pass stays in the visitor's browser, and nothing is sent to a server.

## Run it
No build step. Serve the folder with any static server. Opening `index.html` directly also works, but the visuals will not react to the music.

## Structure
```
index.html
css/base.css    player, bag, dialogs (shared by all three sites)
css/theme.css   this direction's look
js/app.js       player, bag, checkout demo, member pass (shared)
js/site.js      this direction's interactive feature
media/          audio, video, images
fonts/          self-hosted, SIL Open Font License
```

Before launch, remove the `noindex` tag in `index.html` and delete `robots.txt`.
