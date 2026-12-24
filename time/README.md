# The Other Shapes of Time

[Enter the exhibition](https://mindfulserendipity.github.io/other-shapes-of-time/) · [中文展览](https://mindfulserendipity.github.io/other-shapes-of-time/zh.html)

Two visitors spend twenty minutes in a gallery. One waits for a flower to open. The other tries to keep up with five screens. Did they spend the same amount of time?

![Light gathering on the wax disc in the darkened gallery](room8.webp)

## Visiting the gallery

Choose **Enter gallery** to walk freely or **Guided tour** for a continuous journey of about 96 seconds. Turn on sound to hear the instruments. On a computer, use WASD to move and drag to look around. On a phone, swipe to turn and use the joystick to walk. Open the map to jump to any work.

| Installation | Experience |
| --- | --- |
| After the Return | A wax disc comes back to its starting point while the stylus moves inwards. |
| Twenty-Four Springs | Twenty-four vessels hold the distance between the calendar and a flowering tree. |
| A Longer Hour in Summer | Compare a steady woodblock with a bell that follows the seasons. |
| Who Sets the Time? | Stamp the same moment in conventional and decimal time. |
| The Future Behind Me | Encounter traces of earlier gestures ahead of you. |
| All the Nows | Focus on one of five streams and watch the others slow down. |
| Time That Never Was | Take home a time ticket with a record of your visit and an imagined past. |

The AI epilogue is a prototype. Local narrative rules combine a visitor’s dwell times with written fragments. The gallery calls no external AI service. The visit record clears when the page reloads. Saving a ticket downloads a PNG to the visitor’s device.

## Running locally

Serve the repository root over HTTP with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). There is no package installation, build step, or API key. Use a browser with WebGL 2 and gzip DecompressionStream support for the 3D gallery. A still-image mode is available on other devices.

## Project files

- `index.html` and `app.js` provide the English experience. `zh.html` and `zh.js` provide the Chinese edition.
- `art.js` draws the opening light field. `space.js` and `shaders.js` render the gallery.
- `hall.bin` contains the compressed geometry. `path.bin` stores camera samples for the guided walk.
- `projection.jpg`, `room*.webp` and `orbit.svg` supply the screen textures, exhibition views and mark.
- `style.css` contains the shared desktop and mobile layouts.

GitHub Pages serves the repository root from the main branch. References for individual works appear in the gallery labels and curatorial note.
