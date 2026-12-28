# Fernhollow

A cozy pixel art farming game that runs in the browser. Grow crops, rebuild the town, wake up an old railway, and find out where it goes.

## Play

Open `index.html` in a browser. The whole game is that one file. It works with a keyboard and mouse, or by touch on a phone.

Your farm saves in the browser you play in. To move it to another device or address, open the gear menu, choose **Back up farm**, copy the text, and load it in the other place.

## Controls

| Key | What it does |
| --- | --- |
| WASD or arrows | Walk |
| Space or E | Use the held item, talk, open, harvest |
| 1 to 0, or mouse wheel | Choose an item |
| F | Eat the held food |
| Shift | Roll |
| J | Journal and ideas for today |
| I | Bag, crafting and friends |
| H | Field book |
| P | Take a postcard |
| R | Ride |
| M | Sound on or off |

## Changing the game

Edit the files in `source/`, not `index.html`, because the build replaces it.

- `source/base.html`: the original game
- `source/mod/`: everything added since, one file per topic
- `source/patches.py`: where each addition joins the original

Then run:

```
python3 source/build.py
```
