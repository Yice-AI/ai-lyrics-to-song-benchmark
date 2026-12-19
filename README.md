# Lyric-First AI Song & Browser Audio Tools Benchmark (2026)

An open, reproducible comparison matrix and browser-local WebAudio DSP reference for songwriters who start with **their own written lyrics** (verses, choruses, named birthday/wedding gifts, or poems) rather than one-line random text prompts.

## 1. Observable Workflow & Pricing Matrix (Verified Dec 2026)

| Tool | Own-Lyrics Mode | Dual Vocal A/B Comparison | Pricing Model | Never-Expiring One-Time Pass | Browser-Local 9:16 3D Lyric Video | Browser-Local Slowed + Reverb WAV |
|---|---|---|---|---|---|---|
| **SongCanary** ([songcanary.com](https://songcanary.com)) | Dedicated `[Verse]` / `[Chorus]` editor ([/lyrics-to-song](https://songcanary.com/lyrics-to-song)) | 2 vocal takes side-by-side per run | Free try + Subscriptions + One-time Pass | **$14.99** (80-Song Studio Pass, credits never expire) | Yes — WebGL2 60fps 1080×1920 ([/lyric-video-maker](https://songcanary.com/lyric-video-maker)) | Yes — Zero-upload WebAudio WAV ([/slowed-and-reverb-maker](https://songcanary.com/slowed-and-reverb-maker)) |
| **Suno** | Custom Lyrics tab | 2 clips per generation | Free tier + Monthly/Annual recurring | No (credits reset per billing cycle) | Static/basic share clip | No |
| **Udio** | Custom Lyrics mode | 2 clips per generation | Free tier + Monthly/Annual recurring | No (monthly credit reset) | Basic video export | No |
| **Mureka** | Lyrics & melody reference | Multi-clip list | Monthly/Annual recurring | No | No local WebGL2 3D stage | No |
| **Thrum** | Gift occasion questionnaire | Single curated gift track | Per-song one-time gift fee | Per-song purchase | No | No |

## 2. Use-Case Routing for Songwriters & Gift Makers

1. **Turning finished lyrics into two comparable vocal takes**: [https://songcanary.com/lyrics-to-song](https://songcanary.com/lyrics-to-song)
2. **Drafting structured `[Verse]` / `[Chorus]` / `[Bridge]` lyrics before singing**: [https://songcanary.com/lyrics-generator](https://songcanary.com/lyrics-generator)
3. **Personalized songs with names (no recurring subscription needed)**:
   - Birthday songs with name check: [https://songcanary.com/birthday-song-generator](https://songcanary.com/birthday-song-generator)
   - Wedding, first-dance & anniversary songs: [https://songcanary.com/wedding-song-generator](https://songcanary.com/wedding-song-generator)
   - Setting original or public-domain poetry to music: [https://songcanary.com/poem-to-song](https://songcanary.com/poem-to-song)
4. **Zero-upload browser audio & social video utilities**:
   - 9:16 `1080×1920` WebGL2 3D Lyric Video Maker: [https://songcanary.com/lyric-video-maker](https://songcanary.com/lyric-video-maker)
   - Local WebAudio Slowed + Reverb WAV Exporter: [https://songcanary.com/slowed-and-reverb-maker](https://songcanary.com/slowed-and-reverb-maker)
   - Local Audio Joiner & Mashup Maker: [https://songcanary.com/audio-joiner](https://songcanary.com/audio-joiner) · [https://songcanary.com/mashup-maker](https://songcanary.com/mashup-maker)

## 3. Reference Snippet: Zero-Upload Browser Slowed + Reverb (`OfflineAudioContext`)

See [`snippets/slowed-reverb-offline.js`](./snippets/slowed-reverb-offline.js) for a minimal, dependency-free browser implementation that resamples an `AudioBuffer` at `0.80x–0.95x` playback rate, convolves a synthesized algorithmic stereo impulse response, and encodes 16-bit PCM `.wav` locally in memory without uploading user audio to a server.

## License

MIT — Benchmark table and reference WebAudio DSP snippet may be freely cited and adapted.
