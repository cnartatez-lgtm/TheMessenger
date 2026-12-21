# The Messenger

[Play in English](https://cnartatez-lgtm.github.io/TheMessenger/play/) · [Jugar en español](https://cnartatez-lgtm.github.io/TheMessenger/jugar/) · [Download for Windows, macOS or Android](https://cnartatez-lgtm.github.io/TheMessenger/#download)

A mobile-first English landing page with gameplay captures, four interactive 3D models from the game and development artwork. GitHub Pages hosts the site. The download cards link to platform-specific files on GitHub Releases.

Created by Christian Nartatez under the leadership of the pastors of EIC Paris.

## Play in a browser

The first chapter is a work in progress. Turn your phone sideways or use WASD and a mouse. Choose Tutorial to learn the three routes to the Fish Gate. A WebGL 2 browser and a connection to load the game are required. Each language saves Story progress separately in local browser storage. Clearing site data removes your saves.

The folders `play/` and `jugar/` contain the English and Spanish production builds. Preserve the relative asset paths and the separate voice tracks. Keep development files, test recordings and Unity source assets out of the public website.

The English letter uses the [World English Bible](https://ebible.org/study/content/texts/engwebp/EP6.html). The Spanish edition uses Versión Biblia Libre (Free Bible Version), © 2025 Jonathan Gallagher, translated by Jonathan Gallagher and Shelly Barrios de Avila. The Spanish biblical text and its adaptations are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See [Spanish credits and changes](https://cnartatez-lgtm.github.io/TheMessenger/jugar/scripture/creditos.html). Three.js and Cinzel retain their [MIT](assets/vendor/three-LICENSE.txt) and [OFL](play/brand/Cinzel-OFL.txt) notices.

## Preview and update

This is a static site. Run `python -m http.server 8766` in this directory and open `http://localhost:8766/`. GitHub Pages serves the root of `main`. The interactive gallery uses `explorer.js`, `model-stage.js` and a locally bundled copy of Three.js r187 with OrbitControls and GLTFLoader. Its MIT license is in `assets/vendor/`.

To rebuild the viewer dependency with Three.js 0.187.0 and esbuild 0.28.2 installed, run `esbuild tools/three-exhibits.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile=assets/vendor/three-exhibits-r187.min.js`.

For a new APK, create a new release tag, scan that exact file, and update the download URL, file size, version, build date, scan result and SHA-256 together. Never carry a prior scan result over to a different APK. Keep the private Unity project out of this repository.

## Windows demo

The [Windows x64 ZIP](https://github.com/cnartatez-lgtm/TheMessenger/releases/download/windows-demo-20261127/The-Messenger-Windows-x64.zip) contains the portable build of 27 November 2026 (127,866,915 bytes). Extract it, open the `Windows` folder and run `The Messenger.exe` with its accompanying files. The SHA-256 is `e16925ac1b38e94b1f80ec349cf267286e68f90c06924c22bc129b5fb3d39c6e`.

## Mac demo

The [universal macOS ZIP](https://github.com/cnartatez-lgtm/TheMessenger/releases/download/macos-demo-20261204/The-Messenger-macOS-Universal.zip) contains the development build of 4 December 2026 for Apple Silicon and Intel (134,518,497 bytes). Unzip and open The Messenger.app. The build is ad hoc signed and has not been notarized by Apple. SHA-256: `1cb78c3f179d07d04ba4e38ff9957f02afa051c80e6dcc6cda53af2c2110233c`.

## Android demo

- Version: 0.1.0, Free Movement build of 18 November 2026
- File: `TheMessenger-Android.apk`
- Size: 144,572,558 bytes (137.88 MiB)
- Android 7.1+ (API 25), ARM64; English; landscape
- SHA-256: `9d7304249e1724406a2686dfa07d7d2a9fe5f50d49905baec0a145c913d53af9`
- The Android signature passed verification. The installed APK on the Samsung Galaxy Note20 Ultra matched this checksum.
- [VirusTotal report for the previous 16 November build](https://www.virustotal.com/gui/file/d4827796dac684fe29c5d2960a644c5a36b4e7368572e5cd6a36fc0c8f9e6c81)

A malware scan is not a certification, vulnerability audit or guarantee of safety. This is an experimental demo, provided as is. See the site's demo notice.

## Assets and privacy

Game images and character/environment artwork belong to this project and are not offered as a reusable asset pack. `city.webp`, `gameplay.webp`, `rooftops.webp`, `market.webp` and `waterfront.webp` are game captures. `tychicus.webp`, `roman.webp` and `tower.webp` are development artwork. `meshy-house.jpg` is a crop of the actual house model preview in the creator's Meshy workspace.

The self-contained GLBs in `assets/models/` show the rooftop house, Tychicus, a Roman guard and the watchtower. Each has a WebP still rendered from the same model. The two characters have in-place walking loops from the game. Visitors can pause the walk or rotate the model while it plays. The walk starts paused when the visitor has requested reduced motion. Opening a 3D view loads the selected GLB on demand. With the game art available in the adjacent Unity checkout, `blender --background --python tools/prepare-models.py` regenerates the four GLBs.

Cinzel and Lato are served locally; their Open Font License texts are in `assets/`. The page has no analytics, cookies, forms, tracking scripts, external font requests or third-party image embeds. GitHub and VirusTotal have their own service policies.

The website and game are works in progress. Public source availability does not grant a license to redistribute the game's artwork or APK under another identity.
