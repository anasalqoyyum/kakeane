import type { ImageMetadata } from 'astro'
import adventIcon from '../assets/icons/advent.svg'
import aiDrewIcon from '../assets/icons/ai-drew.png'
import bMufarIcon from '../assets/icons/b-mufar.png'
import deadSimpleNotesIcon from '../assets/icons/dead-simple-notes.png'
import ecoBotIcon from '../assets/icons/eco-bot.svg'
import ecoPdfyIcon from '../assets/icons/eco-pdfy.svg'
import emojiGardenIcon from '../assets/icons/emoji-garden.svg'
import folioIcon from '../assets/icons/folio.svg'
import hikariIcon from '../assets/icons/hikari.png'
import inoriPrayerIcon from '../assets/icons/inori-prayer.png'
import konasuteAutoscenerIcon from '../assets/icons/konasute-autoscener.svg'
import lazybbIcon from '../assets/icons/lazybb.svg'
import msrArchiverIcon from '../assets/icons/msr-archiver.svg'
import nullazyBotIcon from '../assets/icons/nullazy-bot.svg'
import parabolicaIcon from '../assets/icons/parabolica.svg'
import photosGalleryIcon from '../assets/icons/photos-gallery.svg'
import photosSaverIcon from '../assets/icons/photos-saver.svg'
import piIcon from '../assets/icons/pi.svg'
import piKenariIcon from '../assets/icons/pi-kenari.svg'
import raindropIcon from '../assets/icons/raindrop.svg'
import rainfallIcon from '../assets/icons/rainfall.svg'
import rosecrIcon from '../assets/icons/rosecr.svg'
import socGenIcon from '../assets/icons/soc-gen.svg'
import stragglersIcon from '../assets/icons/stragglers.png'
import vaultwardenIcon from '../assets/icons/vaultwarden.svg'
import vdeskBarIcon from '../assets/icons/vdesk-bar.svg'
import vdeskWmIcon from '../assets/icons/vdesk-wm.svg'
import vicinaeIcon from '../assets/icons/vicinae.png'
import witcherIcon from '../assets/icons/witcher.svg'
import workstationIcon from '../assets/icons/workstation.svg'
import yabaiBarIcon from '../assets/icons/yabai-bar.svg'

interface ProjectBase {
  name: string
  note: string
  icon: ImageMetadata
  color: string
}

export type Project = ProjectBase &
  (
    | { url: string; source?: string; sourceLabel?: string }
    | { url?: undefined; source: string }
  )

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
        note: 'publish HTML or Markdown from an agent',
        icon: folioIcon,
        color: '#ffffff',
        source: 'https://github.com/anasalqoyyum/folio',
      },
      {
        name: 'pi-durable-subagents',
        note: 'Pi agents that survive a restart',
        icon: piIcon,
        color: '#f2a0b8',
        source: 'https://github.com/anasalqoyyum/pi-durable-subagents',
      },
      {
        name: 'eco-bot',
        note: 'coding sessions started from Slack',
        icon: ecoBotIcon,
        color: '#7fce8c',
        source: 'https://github.com/anasalqoyyum/eco-bot',
      },
      {
        name: 'pi-kenari',
        note: 'Kenari models for the Pi coding agent',
        icon: piKenariIcon,
        color: '#f5d565',
        source: 'https://github.com/anasalqoyyum/pi-kenari',
      },
      {
        name: 'pi-dalamud',
        note: 'a Pi agent in a Final Fantasy XIV chat',
        icon: piIcon,
        color: '#f2a0b8',
        source: 'https://github.com/anasalqoyyum/pi-dalamud',
      },
      {
        name: 'AI Drew',
        note: 'copy a page element into an agent prompt',
        icon: aiDrewIcon,
        color: '#7ea2f7',
        source: 'https://github.com/anasalqoyyum/ai-drew-toolbar',
      },
      {
        name: 'lazybb',
        note: 'Bitbucket pull requests in the terminal',
        icon: lazybbIcon,
        color: '#7fa8ff',
        source: 'https://github.com/anasalqoyyum/lazy-bb',
      },
      {
        name: 'soc-gen',
        note: 'log events, grouped by similarity',
        icon: socGenIcon,
        color: '#8fd3c8',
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
        note: 'a tactics game, your deck is your health',
        icon: stragglersIcon,
        color: '#ffc266',
        url: 'https://stragglers.anasalqoyyum.dev',
      },
      {
        name: 'Parabolica',
        note: 'a desktop music player in Rust',
        icon: parabolicaIcon,
        color: '#c1a6f5',
        source: 'https://github.com/anasalqoyyum/parabolica',
      },
      {
        name: 'rosecr',
        note: 'translates game text right on the screen',
        icon: rosecrIcon,
        color: '#f58ba0',
        source: 'https://github.com/anasalqoyyum/rosecr',
      },
      {
        name: 'konasute-autoscener',
        note: 'switches OBS scenes for Sound Voltex',
        icon: konasuteAutoscenerIcon,
        color: '#ff8fd0',
        source: 'https://github.com/anasalqoyyum/konasute-autoscener',
      },
      {
        name: 'msr-archiver',
        note: 'Arknights soundtracks, saved as FLAC',
        icon: msrArchiverIcon,
        color: '#b8c4d6',
        source: 'https://github.com/anasalqoyyum/msr-archiver',
      },
      {
        name: 'Hikari',
        note: 'rhythm game profiles on ARTEMiS',
        icon: hikariIcon,
        color: '#5fd35f',
        source: 'https://github.com/anasalqoyyum/hikari',
      },
      {
        name: 'The Witcher 3 Modern UI',
        note: 'the Modern UI mods for the remaster',
        icon: witcherIcon,
        color: '#e0705f',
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
        note: 'find a screenshot by the words in it',
        icon: vicinaeIcon,
        color: '#74c5ff',
        source: 'https://github.com/anasalqoyyum/vicinae-screenshot',
      },
      {
        name: 'vdesk-bar',
        note: 'virtual desktops on the Windows taskbar',
        icon: vdeskBarIcon,
        color: '#6cc4f0',
        source: 'https://github.com/anasalqoyyum/vdesk-bar',
      },
      {
        name: 'vdesk-wm',
        note: 'a tiling window manager for Windows 11',
        icon: vdeskWmIcon,
        color: '#8fb4ff',
        source: 'https://github.com/anasalqoyyum/vdesk-wm',
      },
      {
        name: 'yabai-bar',
        note: 'yabai workspaces in the macOS menu bar',
        icon: yabaiBarIcon,
        color: '#ffffff',
        source: 'https://github.com/anasalqoyyum/yabai-bar',
      },
      {
        name: 'raindrop-twitter',
        note: 'X bookmarks, saved to Raindrop.io',
        icon: raindropIcon,
        color: '#5fb8ff',
        source: 'https://github.com/anasalqoyyum/raindrop-twitter',
      },
      {
        name: 'Save to Google Photos',
        note: 'right-click an image to save it there',
        icon: photosSaverIcon,
        color: '#f7b955',
        source: 'https://github.com/anasalqoyyum/photos-saver',
      },
      {
        name: 'Workstation setup',
        note: 'Ansible playbooks for macOS and Linux',
        icon: workstationIcon,
        color: '#e59866',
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
        note: 'a Markdown notebook for quick notes',
        icon: deadSimpleNotesIcon,
        color: '#ffc94d',
        url: 'https://note.anasalqoyyum.dev',
        source: 'https://github.com/anasalqoyyum/notes',
      },
      {
        name: 'eco-pdfy',
        note: 'merge and compress PDFs in the browser',
        icon: ecoPdfyIcon,
        color: '#f28b82',
        source: 'https://github.com/anasalqoyyum/eco-pdfy',
      },
      {
        name: 'Emoji Garden',
        note: 'place emoji on a million shared squares',
        icon: emojiGardenIcon,
        color: '#ffd34d',
        source: 'https://github.com/anasalqoyyum/emoji-garden',
      },
      {
        name: 'B-Mufar',
        note: 'a memory and quiz game',
        icon: bMufarIcon,
        color: '#3fe0ee',
        source: 'https://github.com/anasalqoyyum/b-mufar',
      },
      {
        name: 'Inori Prayer',
        note: '25 hadith about women, in Indonesian',
        icon: inoriPrayerIcon,
        color: '#ff7fd6',
        url: 'https://hadits.anasalqoyyum.dev',
        source: 'https://github.com/anasalqoyyum/inori-prayer',
      },
      {
        name: 'Photos Gallery',
        note: 'photo albums by user, with favorites',
        icon: photosGalleryIcon,
        color: '#d9a6f0',
        source: 'https://github.com/anasalqoyyum/photos-gallery',
      },
      {
        name: 'Central Java rainfall map',
        note: 'how much it rains across the province',
        icon: rainfallIcon,
        color: '#79b8e8',
        source: 'https://github.com/anasalqoyyum/peta-jawa-tengah',
      },
      {
        name: 'Advent of Code',
        note: 'my solutions to the yearly puzzles',
        icon: adventIcon,
        color: '#7ccf7c',
        source: 'https://github.com/anasalqoyyum/advent',
      },
      {
        name: 'nullazy-bot',
        note: 'an experiment in building a Discord bot',
        icon: nullazyBotIcon,
        color: '#98a2ff',
        source: 'https://github.com/anasalqoyyum/nullazy-bot',
      },
      {
        name: 'Vaultwarden on Google Cloud',
        note: 'a password manager, hosted serverless',
        icon: vaultwardenIcon,
        color: '#b9d0e8',
        url: 'https://vault.anasalqoyyum.dev',
        source: 'https://github.com/dani-garcia/vaultwarden',
        sourceLabel: 'upstream',
      },
    ],
  },
]
