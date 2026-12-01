# Soda Music Plugin for MyGo Music

[简体中文](README.md) | English

[![Release](https://img.shields.io/github/v/release/lane128/mygo-music-qishui?label=release)](https://github.com/lane128/mygo-music-qishui/releases/latest)
[![License](https://img.shields.io/github/license/lane128/mygo-music-qishui)](LICENSE)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-4b5563)

Use Soda Music (汽水音乐 / Qishui) in [MyGo Music](https://github.com/egoist/mygo-music) to search and play songs, explore recommendations, browse artists and albums, and manage your music library.

Sign in by scanning a QR code with the Soda Music app. Packages are available for macOS, Windows and Linux. On Linux, QR sign-in and the extra verification window are available; catalogue and playback still need the official Linux signing component, which Soda Music does not provide yet.

[Download](https://github.com/lane128/mygo-music-qishui/releases/latest) · [Release Notes](https://github.com/lane128/mygo-music-qishui/releases) · [Report an Issue](https://github.com/lane128/mygo-music-qishui/issues)

If you find this plugin useful, consider giving [the project](https://github.com/lane128/mygo-music-qishui) a ⭐ Star to support future updates and help others discover it.

## Screenshots

![Home discovery](docs/screenshots/home.png)

**Plugin settings**

![The signed-in Soda Music card in plugin settings, showing its version and permissions](docs/screenshots/plugin.png)

**Personalized recommendations**

![A recommended track with controls for familiar and fresh recommendations](docs/screenshots/recommendations.png)

| Artist page | Album page |
| :---: | :---: |
| ![Dua Lipa's albums and the Follow button on her artist page](docs/screenshots/artist.png) | ![Tracks and playback controls on Dua Lipa's live album](docs/screenshots/album.png) |

These screenshots were captured in MyGo Music on macOS. The account nickname has been replaced with “示例用户” (example user). Recommendations and track availability vary by account, region, and membership.

## Highlights

- **Native experience**: Home, recommendations, artists, albums, playlists and Now Playing all use MyGo Music's own interface, with the host handling playback and downloads.
- **Soda catalog**: Search songs, artists, albums and playlists, or browse Home discovery, listening modes and personalized recommendations.
- **Three quality levels**: Pick Standard / High / Lossless Soda sources; AAC-LC plays directly as M4A, while native lossless stays FLAC.
- **Official lyrics**: Line-synced and word-synced lyrics with Chinese translations, falling back to line-synced when word timing is unavailable.
- **Your own library**: Likes, saves, recent plays, and creating, renaming, deleting and reordering your own playlists.

## Features

| Feature | Supported functionality |
| --- | --- |
| Account | QR sign-in, extra verification window, session restoration, sign-out, account details, VIP / SVIP status, and your profile page |
| Search | Search songs, artists, albums, and playlists, with search suggestions |
| Playlists | Browse playlist details and songs, with the playlist creator shown |
| Music discovery | Home discovery, personalized recommendations, familiar / fresh recommendations, listening modes, and continuous radio playback; discovery cards keep their chosen theme across queue restoration |
| Playback and downloads | Standard / High / Lossless quality selection, seeking, dimmed unavailable tracks, song downloads through MyGo Music, and direct M4A / FLAC playback |
| Lyrics | Line-synced lyrics, official word-synced lyrics, and Chinese translations; falls back to line-synced lyrics when word timing is unavailable |
| Artists and albums | Complete artist song and album lists, follow / unfollow artists, album details, and save / unsave albums |
| Music library | Like / unlike songs, liked songs, saved playlists, saved albums, and recently played songs |
| Playlist management | Create, rename, and delete your own regular playlists; add / remove songs and move songs up / down |
| Comments | Browse comments with pagination, like / unlike comments, and post top-level comments |
| Sharing | Copy official Soda Music share links from the song menu |

Follows, likes, saves, and playlist edits use your signed-in Soda Music account. Playlist management is limited to regular playlists that you own and are allowed to edit.

## Installation

Requires **MyGo Music 0.1.20 or later**.

### Install from the repository

On a computer with MyGo Music installed, paste the link below into the browser's address bar and press Enter. It opens MyGo Music, shows its plugin settings and starts the download; confirm to install:

```text
mygo-music://install-plugin?repo=lane128/mygo-music-qishui
```

Or enter the repository URL in MyGo Music under **Settings → Plugins → +**:

```text
https://github.com/lane128/mygo-music-qishui
```

GitHub strips links with custom schemes, so the link is given as text to copy. The browser may ask before opening MyGo Music. MyGo Music automatically selects the package for your operating system and CPU architecture. Use **Check for Updates** in the plugin menu to update later.

> **Network note**: installing or updating downloads the ZIP from GitHub directly. If GitHub is slow or unreachable on your network, the download can sit at "Updating" for a long time or time out; use a proxy that covers MyGo Music (for example a TUN mode), or download the ZIP from the [latest release](https://github.com/lane128/mygo-music-qishui/releases/latest) and import it manually.

### Import a ZIP manually

Download the appropriate package from the [latest release](https://github.com/lane128/mygo-music-qishui/releases/latest), then import it in MyGo Music's plugin settings:

| Device | Package | System requirements |
| --- | --- | --- |
| Apple Silicon Mac (M series) | `plugin-darwin-arm64.zip` | macOS 13+ |
| Intel Mac | `plugin-darwin-amd64.zip` | macOS 13+ |
| Intel / AMD Windows PC | `plugin-windows-amd64.zip` | Windows 10 / 11 x64 |
| ARM Windows PC | `plugin-windows-arm64.zip` | Windows 11 ARM64 with x64 emulation |
| Intel / AMD Linux PC | `plugin-linux-amd64.zip` | glibc-based Linux with WebKitGTK 4.1; QR sign-in and verification window only |
| ARM Linux PC | `plugin-linux-arm64.zip` | glibc-based Linux ARM64 with WebKitGTK 4.1; QR sign-in and verification window only |

## Sign-in and usage

After installation, select **Sign In**, scan the QR code with the Soda Music app, and confirm on your phone. The session is saved in MyGo Music's plugin storage. Scan again when it expires.

If the QR sign-in asks for extra verification (2046), macOS, Windows and Linux open a separate temporary verification window. Scan again there and complete the official check. The window loads the official component as a UTF-8 document and saves the new session only after the account API confirms it; closing the window or failing verification keeps the current account. The window uses the system WebKit on macOS, WebView2 on Windows, and WebKitGTK 4.1 on Linux; no extra Node or browser is needed. Its source is in `native/login`.

> **Linux limitation**: the official Soda Music request-signing component ships only for macOS and Windows. The Linux build supports scanning the QR code and the 2046 verification window, but catalogue, search and playback that need signatures stay unavailable until an official Linux component exists. Use the macOS or Windows build to sign in and play. Real-account QR scanning and 2046 completion on Linux still need real-device acceptance; current checks cover the build, verification window and packaged programs.

- Discover music through **Home**, **Recommendations**, and **Listening Modes**, or search directly for songs, artists, albums, and playlists.
- In **Listening Modes**, white icons with transparent backgrounds are cached locally for legibility in light and dark themes. Photos stay unchanged, and modes without artwork keep the default radio icon.
- Select an artist's name on a song to browse their songs and albums or follow them.
- Find your playlists, saved albums, and playback history in the sidebar. Open your profile page from the account menu.
- Use song, album, and playlist menus to like, save, download, share, and edit playlists.

Some requests and playback operations require the bundled helper. Allow it to run when prompted by MyGo Music if you want to use those features. If a session expires, a rate limit is reached, or additional verification is required, the plugin displays a message and stops the affected operation.

## Audio quality and playback

The plugin maps MyGo Music's three quality settings to Soda Music sources:

| MyGo Music quality | Source preference | Playback format |
| --- | --- | --- |
| Standard | `higher` | AAC-LC M4A |
| High | `highest` → `higher` | AAC-LC M4A |
| Lossless | `lossless` → `highest` → `higher` | Native FLAC, or M4A when falling back |

After decryption, AAC-LC is passed directly to MyGo Music as M4A, while native FLAC is passed through unchanged. Playback no longer uses FFmpeg conversion. M4A does not imply lossless audio. When a lower-quality source is used, the plugin reports the actual source quality to the host.

All settings exclude the `medium` source. Availability depends on your account's membership, region, and authorization from Soda Music. Playback is reported as unavailable when only a preview is authorized, no suitable source is available, or the format is unsupported. Selecting **Lossless** does not guarantee that every song has a lossless source.

## Usage notes

- **Lyrics and translations:** Only official content is displayed. Line-synced lyrics are used when reliable word timing is unavailable. Translations are not generated when none are provided.
- **Unavailable tracks:** Songs with no playable source, or only a preview for the current account, are dimmed in lists; if playback is still unavailable, the plugin explains why.
- **Discovery radios:** A discovery card chosen from Home or Listening Modes continues with that card's theme, including after restoring a saved queue or fetching more songs.
- **Playback history:** Records when a song starts playing, rather than total listening time. The list shows up to 1,000 songs, and cached results may take time to refresh when you return to the page.
- **Comments and library edits:** These actions affect your actual Soda Music account. If posting or editing times out, refresh and check the result before trying again.
- **Playlist ordering:** The current order is checked before changes are submitted. Refresh before editing if another client is modifying the same playlist.
- **Feature limits:** Podcasts, remote device control, comment replies and deletion, and audio gain / peak metadata are not currently supported.

Live-account verification of newly added write operations, full listening checks, and device testing on some platforms remain pending. See the [validation record](VALIDATION.md) for details and the [feature roadmap](TODO.md) for progress. These documents are currently in Chinese.

## Feedback

When reporting a problem in [Issues](https://github.com/lane128/mygo-music-qishui/issues), include:

- Your operating system version, CPU architecture, and MyGo Music and plugin versions.
- Steps to reproduce the problem. For song or page issues, include a Soda Music share link if available.
- Relevant screenshots or error messages with sensitive information removed.

Do not share cookies, QR tokens, or other sign-in credentials. To roll back, download a package for your architecture from an [earlier release](https://github.com/lane128/mygo-music-qishui/releases) and import it again. Rolling back does not undo changes already made to your Soda Music account.

## Development

Requires Node 20+, npm, and Go 1.27+:

```sh
npm ci
npm run build
npm test
npm run test:native
```

Native builds also require the official components and toolchain for the target platform. See the [release process](RELEASE.md) for packaging, validation, and publishing, and the [Windows launcher documentation](native/windows-runner/README) for native isolation details. These documents are currently in Chinese. Runtime packages include the corresponding source code and licenses. Separate validation packages are for development and are not uploaded as installable release assets.

## License

The plugin source is licensed under [AGPL-3.0-only](LICENSE). This is an independent plugin and does not represent Soda Music or MyGo Music.

See [NOTICE.md](NOTICE.md) for third-party component and resource sources and licenses.
