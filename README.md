# ChessCoach desktop prototype

## Install and run the Windows app

Run the newest setup file from the [latest GitHub release](https://github.com/kaero77/ChessCoach/releases/latest). It includes the UI, local screenshot recognizer and model, and Stockfish 19 Lite engine files. The installer is unsigned, so Windows may show its normal publisher warning.

To rebuild from source, install Node.js and npm, then run `npm install` followed by `npm run dist`. The installer is written to `release/`.

## Features

- Import a board from an image file, clipboard, drag and drop, or a one-frame screen capture. You can also opt in to refreshing the selected screen every 1 or 2 seconds during study. Recognition runs locally.
- Select the side to move and check the detected position. A screenshot cannot recover castling rights or move history.
- Analyze a position, play Stockfish from the shown position, or use scenario mode to control both sides with legal destinations highlighted. Stockfish starts automatically, retries if its worker fails, and candidate lines remain visible while a new analysis runs.
- The MMR slider changes search depth and the number of displayed candidate lines. It is a coaching setting, not a calibrated rating model.

## Set up app updates

The installer is configured to check this repository's GitHub Releases by default. Friends can install the setup file from the [latest release](https://github.com/kaero77/ChessCoach/releases/latest); they do not need to enter a feed URL. In the app, **Check for updates** finds a published version; the user chooses **Download update**, then **Restart and install**. A custom HTTPS feed can still be entered in the app. Plain HTTP is accepted only on localhost.

To publish an update, bump `version` in `package.json`, commit and push the changes to `main`, then create and push a matching version tag such as `v0.5.2`. The GitHub Actions workflow builds the Windows installer, creates a source archive, and publishes the installer, `latest.yml`, and `.blockmap` to a GitHub Release automatically. Keep the update repository under your control because it supplies executable updates.

Screen capture happens only after a manual scan or while **Auto scan** is on. Auto scan reads frames locally at the selected interval using a single in-memory frame, keeps move highlights when the board position is unchanged, and reanalyzes changed positions when auto-analysis is enabled. It does not click or move pieces on the captured screen.

See `THIRD-PARTY-NOTICES.md` for recognition model and Stockfish license details.



