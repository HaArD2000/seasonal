# Seasonal Decorations

A userscript that adds a winter scene to the websites you choose: falling snow that piles up along the bottom of the screen, a grumpy snow shoveler who clears it, Santa's sleigh flying past, and holiday touches from many traditions.

Everything is drawn in code. The script makes no network requests and collects no data.

## What you'll see

- **Snow** that falls, drifts in the wind and piles up at the bottom of the screen. Scrolling clears it.
- **The snow shoveler.** When the pile gets deep, he walks across clearing it, stopping now and then to grumble (in censored symbols). He has a few surprises in store too.
- **Santa and his nine reindeer**, led by Rudolph, flying past now and then in December. He sometimes drops a present. After Christmas he flies home tired with an empty sack, and he makes extra flights for Orthodox Christmas on January 6–7.
- **Scenery:** occasional northern lights, frost creeping in from the corners when the snow is deep, and a snowman who slowly builds himself.
- **Holidays and observances**, each of which can be turned off:
  - Hanukkah: a menorah that lights one more candle each night
  - Kwanzaa: a kinara that lights one more candle each day
  - Diwali: diyas on a rangoli, a marigold garland and fireworks
  - Ramadan and Eid al-Fitr: a crescent moon, lanterns and a garland
  - Bodhi Day: a bodhi tree with lights
  - Lunar New Year: red lanterns, the Fu sign, firecrackers and a lion dance
  - Winter solstice: a full day of northern lights
  - New Year's: fireworks all day on December 31 and January 1, with a countdown at midnight

Decorations sit in the empty space at the sides of the page. They're slightly see-through, move out of the way when your mouse comes near, and fade out while you scroll.

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the install link: **[Install Seasonal Decorations](https://raw.githubusercontent.com/HaArD2000/seasonal/main/seasonal-decorations.user.js)**
3. Your script manager will show the script. Click **Install**.

## Choose your sites (required)

The script doesn't run anywhere until you tell it which sites to decorate.

Add your sites in your script manager, **not** in the script itself. Changes made inside the script are erased whenever it updates.

- **Tampermonkey:** open the dashboard, click the script, go to the **Settings** tab, and add each site under **User matches**.
- **Violentmonkey:** open the dashboard, click the script's settings, and add your own `@match` rules there.

Write each site like this: `https://www.example.org/*` (the `*` covers every page on that site).

## Settings

The `CONFIG` section at the top of the script has settings for nearly everything: how much snow falls, how fast the shoveler works, how often Santa flies, and an on/off switch for each holiday.

Two settings worth knowing:

- `contentWidthRatio` tells the script how much of the screen width the site's main content takes up, so decorations go in the empty space on either side. It's set to `0.5` (half the screen). Lower it for sites with a narrow content column, raise it for wide ones.
- `previewDate` lets you see any date's decorations right now. For example, `'2026-12-31 23:59:40'` shows the New Year countdown. Set it back to `''` afterwards.

**Note:** setting changes are also erased when the script updates, so keep a note of anything you change.

## Updates

The script checks this page for new versions automatically through your script manager.

## License

Public domain. Do whatever you want with it.
