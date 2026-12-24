# Everything Becomes an Author · 生生

An interactive exhibition in five movements. A branching line becomes a riverbed. Water tunes a forest of strings. A note travels through a kinetic wall and returns as a pattern of light in a garden.

**[Enter in English](https://mindfulserendipity.github.io/everything-becomes-an-author/)** · **[中文展厅](https://mindfulserendipity.github.io/everything-becomes-an-author/#zh)**

### Visiting

Choose **Enter exhibition** to explore in WebGL 2 or **Guided tour** for a 106-second film with stereo sound and English or Chinese captions. Click the circular images on the landing page to jump to a room. The film follows a set path, while the five interactive rooms respond to you in real time.

- Drag to look and scroll or pinch to walk. Use W/A/S/D on a keyboard. In the string forest, drag to play, or hold Shift and drag to look.
- Use the arrows or 1–5 to change rooms. Space activates an artwork when the scene has focus. H hides the controls. Escape returns to the entrance.
- In the fourth room, evolve an expression and open **Field notes** to compare the previous response with the new one.
- Choose **Pass it on** in the garden to leave an initial pattern for the next person using the same browser. Clear saved patterns under **About**.

### What changes

The paper selects among recursively drawn forms. Touch position and form influence the watercourse, which tunes the strings. The notes affect the strength of the input to the kinetic wall. A small genetic programming engine generates and evaluates expressions locally, subject to fixed operators and selection criteria. The garden uses the resulting response to light the canopy. The poem is authored text. Voices are synthesized. The film is a concept visualization of the proposed exhibition.

This work uses no microphone, external AI endpoint or third-party analytics. Only a small set of musical and numeric parameters and formulas are saved in local storage when a visitor passes a pattern on. They are not shared across browsers.

### Run locally

Serve the repository root over HTTP. No build step, dependencies or API keys are required.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser with WebGL 2. The guided film and still gallery are also available when WebGL is unavailable. GitHub Pages serves the root of the main branch.
