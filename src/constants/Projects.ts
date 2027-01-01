export interface Project {
  name: string
  desc: string
  url?: string
  source?: string
}

export const projectGroups: {
  id: string
  title: string
  projects: Project[]
}[] = [
  {
    id: 'developer-tools',
    title: 'AI and developer tools',
    projects: [
      {
        name: 'Folio',
        desc: 'Publish HTML or Markdown through the CLI or an MCP agent. Share a snapshot or a live link that expires after a set number of views.',
        source: 'https://github.com/anasalqoyyum/folio',
      },
      {
        name: 'pi-durable-subagents',
        desc: 'Run Pi agents in the background, steer them from the terminal, and recover their results after a restart.',
        source: 'https://github.com/anasalqoyyum/pi-durable-subagents',
      },
      {
        name: 'eco-bot',
        desc: 'Start a T3 Code session on one of my machines from Slack. Replies in the same thread go back to the agent.',
        source: 'https://github.com/anasalqoyyum/eco-bot',
      },
      {
        name: 'pi-kenari',
        desc: 'Adds Kenari models to Pi. The extension checks the live catalog for models that support tool calls.',
        source: 'https://github.com/anasalqoyyum/pi-kenari',
      },
      {
        name: 'pi-dalamud',
        desc: 'Talk to a local Pi coding agent in a Final Fantasy XIV chat window through a Dalamud plugin.',
        source: 'https://github.com/anasalqoyyum/pi-dalamud',
      },
      {
        name: 'AI Drew',
        desc: 'Select an element in a running web app and copy its component name, file path, and HTML into a prompt for a coding agent.',
        source: 'https://github.com/anasalqoyyum/ai-drew-toolbar',
      },
      {
        name: 'lazybb',
        desc: 'Browse Bitbucket Cloud repositories and preview open pull requests in the terminal.',
        source: 'https://github.com/anasalqoyyum/lazy-bb',
      },
      {
        name: 'soc-gen',
        desc: 'Experiments with normalizing logs and grouping similar events using Drain3 and sentence embeddings.',
        source: 'https://github.com/anasalqoyyum/soc-gen',
      },
    ],
  },
  {
    id: 'games',
    title: 'Games and music',
    projects: [
      {
        name: 'Stragglers',
        desc: 'A PC tactics game where your soldiers are both your deck and your health. Lose an archer and you might lose your only ranged attack.',
        url: 'https://stragglers.anasalqoyyum.dev',
      },
      {
        name: 'Parabolica',
        desc: 'A desktop music player I built in Rust. You can start playing an album while it indexes the rest of your library.',
        source: 'https://github.com/anasalqoyyum/parabolica',
      },
      {
        name: 'rosecr',
        desc: 'Reads Japanese or English text in a game window with local OCR. A Windows overlay shows the translation over the original text.',
        source: 'https://github.com/anasalqoyyum/rosecr',
      },
      {
        name: 'konasute-autoscener',
        desc: 'Switches OBS scenes over WebSocket during Sound Voltex sessions on arcade cabinets and Konasute.',
        source: 'https://github.com/anasalqoyyum/konasute-autoscener',
      },
      {
        name: 'msr-archiver',
        desc: 'Archives Arknights soundtracks with cover art, lyrics, and track metadata. FFmpeg converts the WAV files to FLAC.',
        source: 'https://github.com/anasalqoyyum/msr-archiver',
      },
      {
        name: 'Hikari',
        desc: 'A web interface for managing rhythm game profiles on an ARTEMiS server.',
        source: 'https://github.com/anasalqoyyum/hikari',
      },
      {
        name: 'The Witcher 3 Modern UI',
        desc: 'A port of the Modern UI mods to The Witcher 3 Remastered, with tools to rebuild the mods.',
        source: 'https://github.com/anasalqoyyum/witcher3-modern-ui-remaster',
      },
    ],
  },
  {
    id: 'desktop',
    title: 'Desktop and browser tools',
    projects: [
      {
        name: 'Vicinae Screenshots',
        desc: 'Find a screenshot by the words in it, then paste the image or the text. OCR runs on your machine.',
        source: 'https://github.com/anasalqoyyum/vicinae-screenshot',
      },
      {
        name: 'vdesk-bar',
        desc: 'Shows virtual desktops on the Windows 11 taskbar. Click a desktop to switch to it.',
        source: 'https://github.com/anasalqoyyum/vdesk-bar',
      },
      {
        name: 'vdesk-wm',
        desc: 'An experimental Windows 11 tiling window manager in Rust. It tracks Win32 events and splits the screen into a tree of tiles.',
        source: 'https://github.com/anasalqoyyum/vdesk-wm',
      },
      {
        name: 'yabai-bar',
        desc: 'Shows every yabai workspace in the macOS menu bar, including empty ones. Switch spaces without granting Accessibility or Screen Recording permissions.',
        source: 'https://github.com/anasalqoyyum/yabai-bar',
      },
      {
        name: 'raindrop-twitter',
        desc: 'Saves posts you bookmark on X to a Raindrop.io collection in Firefox and Chromium browsers.',
        source: 'https://github.com/anasalqoyyum/raindrop-twitter',
      },
      {
        name: 'Save to Google Photos',
        desc: 'Right-click an image in your browser to save the original file and its source URL to Google Photos.',
        source: 'https://github.com/anasalqoyyum/photos-saver',
      },
      {
        name: 'Workstation setup',
        desc: 'My Ansible playbooks install the tools and configuration I use on macOS and Linux.',
        source: 'https://github.com/anasalqoyyum/ansible',
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps and experiments',
    projects: [
      {
        name: 'Dead Simple Notes',
        desc: 'A Markdown notebook for quick notes.',
        url: 'https://note.anasalqoyyum.dev',
        source: 'https://github.com/anasalqoyyum/notes',
      },
      {
        name: 'eco-pdfy',
        desc: 'Merge and compress PDFs in your browser. The files stay on your device.',
        source: 'https://github.com/anasalqoyyum/eco-pdfy',
      },
      {
        name: 'Emoji Garden',
        desc: 'A shared canvas where people place emoji on a million squares. WebSockets send each change to everyone on the canvas.',
        source: 'https://github.com/anasalqoyyum/emoji-garden',
      },
      {
        name: 'B-Mufar',
        desc: 'A memory and quiz game built with React Native.',
        source: 'https://github.com/anasalqoyyum/b-mufar',
      },
      {
        name: 'Inori Prayer',
        desc: 'An Indonesian collection of 25 hadith about women, with sources and notes on authenticity.',
        url: 'https://hadits.anasalqoyyum.dev',
        source: 'https://github.com/anasalqoyyum/inori-prayer',
      },
      {
        name: 'Photos Gallery',
        desc: 'Browse photo albums by user and save individual photos as favorites.',
        source: 'https://github.com/anasalqoyyum/photos-gallery',
      },
      {
        name: 'Central Java rainfall map',
        desc: 'A map of rainfall across Central Java.',
        source: 'https://github.com/anasalqoyyum/peta-jawa-tengah',
      },
      {
        name: 'Advent of Code',
        desc: 'My solutions to the annual programming puzzles.',
        source: 'https://github.com/anasalqoyyum/advent',
      },
      {
        name: 'nullazy-bot',
        desc: 'An experiment in building a Discord bot.',
        source: 'https://github.com/anasalqoyyum/nullazy-bot',
      },
      {
        name: 'Vaultwarden on Google Cloud',
        desc: 'I deployed Vaultwarden on Google Cloud to try serverless hosting for a Bitwarden-compatible password manager.',
        url: 'https://vault.anasalqoyyum.dev',
        source: 'https://github.com/dani-garcia/vaultwarden',
      },
    ],
  },
]
