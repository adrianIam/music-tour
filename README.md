# Tempo · A journey through music history

An interactive guided listening tour for adults, with no previous music training required. Eight eras run from Antiquity through contemporary music. Each has four recording guides, a comparison exercise, a listening journal and a short ear test.

## Preview on your computer

Download and extract [the repository ZIP](https://github.com/adrianIam/music-tour/archive/refs/heads/main.zip), or clone this repository. Open a terminal inside the extracted folder and run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -m http.server 8000 --bind 127.0.0.1`. Open [Tempo on localhost](http://127.0.0.1:8000/). Press Ctrl+C in the terminal to stop the server. This serves the tour locally without deploying it. No build or account is required.

Opening index.html directly also lets you read the guide, but YouTube may block embeds without an HTTP referrer. You need an internet connection to stream recordings. If a performance is region-restricted or unavailable, use the player’s direct link or alternative performance search.

## Taking the tour

Choose a period on the timeline or start at the beginning. Allow approximately 40 minutes per era, including a 4-minute introduction, four 8-minute activities and a 4-minute review. Listening times are suggestions. Short examples invite replays and longer performances can be sampled.

Choose **Mark heard & continue** to record progress. At the end of the fourth recording, complete the review to mark the period finished. Use **My journal** to revisit notes. Notes and recording-level progress stay in the current browser profile on the same origin. Clearing site data removes them. Audio quiz examples are original, synthesised locally with Web Audio.

## Sources and scope

The route adapts [Skagit Symphony’s Time Periods in Music History](https://www.skagitsymphony.com/time-periods-in-music-history). It follows the eight periods listed there. The opening chapter includes the eastern Mediterranean and extends Antiquity to 500 CE to cover Greek inscriptions. See [Ancient Music at Oxford](https://ancientmusicoxford.site.ox.ac.uk/programme-notes) for reconstruction methods. Period boundaries overlap and these examples represent selected traditions.

Each player links to the source performance on YouTube. Recordings remain with their respective creators and rights holders. The site loads a YouTube privacy-enhanced embed only after a click.

## Project files

- `index.html` and `style.css` provide the page structure and responsive layout.
- `tour.js` contains historical notes, recording IDs, listening prompts and transitions.
- `app.js` handles navigation, local progress, journal entries and listening tests.
- `illustration.js` draws the original lyre illustration with SVG.
