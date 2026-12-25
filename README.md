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

The 0.3.0 installer is configured to check this repository's GitHub Releases by default. Friends can install the setup file from the [latest release](https://github.com/kaero77/ChessCoach/releases/latest); they do not need to enter a feed URL. In the app, **Check for updates** finds a published version; the user chooses **Download update**, then **Restart and install**. A custom HTTPS feed can still be entered in the app. Plain HTTP is accepted only on localhost.

To publish an update, bump `version` in `package.json`, commit and push the changes to `main`, then create and push a matching version tag such as `v0.3.1`. The GitHub Actions workflow builds the Windows installer, creates a source archive, and publishes the installer, `latest.yml`, and `.blockmap` to a GitHub Release automatically. Keep the update repository under your control because it supplies executable updates.

Screenshot images are processed in the app. They are not uploaded. The packaged app does not read or track the Chess.com screen and does not provide live-game assistance.

See `THIRD-PARTY-NOTICES.md` for recognition model and Stockfish license details.

