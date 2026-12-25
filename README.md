# ChessCoach desktop prototype

## Install and run the Windows app

Run the newest `release/ChessCoach Setup *.exe` to install the app. The Windows installer includes the UI, local screenshot recognizer and model, and Stockfish 19 Lite single-threaded engine files. The installer is unsigned, so Windows may show its normal publisher warning.

To rebuild from source, install Node.js and npm, then run `npm install` followed by `npm run dist`. The installer is written to `release/`.

## Features

- Import a screenshot by file picker, drag and drop, or clipboard paste. Board detection normalizes the board found in the image, so no fixed screenshot dimensions are required.
- Select the side to move and check the detected position. A screenshot cannot recover castling rights or move history.
- Analyze a position or play a legal local game against Stockfish.
- The MMR slider changes search depth and the number of displayed candidate lines. It is a coaching setting, not a calibrated rating model.

## Set up app updates

In the installed app, enter an update feed URL. For GitHub Releases, use `https://github.com/OWNER/REPO/releases/latest/download/`. Upload `latest.yml`, the setup `.exe`, and its `.blockmap` from `release/` to each GitHub release. For a self-hosted feed, put those same files in an HTTPS-served folder and enter its URL. Plain HTTP is accepted only on localhost. Friends need the same feed URL saved in their app.

For each release, bump `version` in `package.json`, run `npm install` and `npm run dist`, then upload the new `latest.yml`, installer, and blockmap. **Check for updates** finds the release; the user chooses **Download update**, then **Restart and install**. Keep the update feed under your control because it supplies executable updates.

Screenshot images are processed in the app. They are not uploaded. The packaged app does not read or track the Chess.com screen and does not provide live-game assistance.

See `THIRD-PARTY-NOTICES.md` for recognition model and Stockfish license details.
