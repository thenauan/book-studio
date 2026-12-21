# BookStudio — Audiobooks, E-book Translation and Conversion, and Synced Text (EPUB, PDF, MOBI, AZW3, TXT, M4B, MP3)

**BookStudio** (formerly **Audiobook Generator**) is a free, open-source desktop app for books: turn e-books into **audiobooks** with natural-sounding AI neural voices, **translate** and **convert** e-books, and add **synced text** to audiobooks you already have — on Windows, macOS and Linux.

- 📚 **E-book to audiobook**: EPUB, PDF, MOBI, AZW/AZW3 (Kindle) and TXT, one book or many at once
- 🎧 **Audiobooks you already have**: convert M4B ⇄ MP3 ⇄ Opus ⇄ FLAC ⇄ WAV, create synced text or an e-book from the audio
- 🌍 **E-book translation** with AI (Claude, GPT, Gemini, DeepSeek, Mistral, OpenRouter, Ollama) or free Google, keeping chapters and formatting
- 🔄 **E-book formats**: EPUB, PDF, TXT and, with Calibre, MOBI, AZW3, DOCX, FB2, RTF, ODT; metadata editing
- 🗣️ **300+ neural voices in 70+ languages** (Microsoft Edge text-to-speech)
- 📝 **Synchronized text** (read along while you listen): .lrc, .srt and .sync.json, by sentence or word by word
- 🧭 **Explore**: free public-domain books and audiobooks, and books for sale
- 🖥️ **Interface in 5 languages**: Português, English, Español, العربية, Русский

**[⬇️ Download the latest version](https://github.com/thenauan/book-studio/releases/latest)** · [What's new](#-whats-new-in-210) · [Features](#-features) · [Languages](#%EF%B8%8F-supported-languages) · [Installation](#-installation) · [How to use](#-how-to-use) · [FAQ](#-faq)

---

## ✨ What's new in 2.1.0

- 💡 **Books come out of the light**: add a book to the Studio and its card grows out of the color effect into the top of the list.
- 🌊 **The light follows the list**: it fills the empty Studio, rises behind the title when books arrive and returns when the list is empty.
- ➕ **Add files right on the screen**, inside the light, and a Convert button with a glowing edge.
- 🎨 **Accent colors from the icon**: blues and teals.
- 🧩 **Other apps** now lists the Audiobook Player and the new [VideoStudio](https://github.com/thenauan/video-studio).
- ⚡ **Much smoother**: adding and removing books is fast and fluid.
- 🧹 **No more duplicate files**: resuming an interrupted conversion replaces the unfinished file instead of creating a "(1)" copy.

### What 2.0 brought

- 📚 **Audiobook Generator is now BookStudio**, with the Studio, the Library and Explore.
- 🎛️ **Studio**: drop e-books or audiobooks; the card's first tag chooses the action, and the other tags follow it.
- 🌍 **E-book translation** with AI or free Google, with time and cost estimates and a spending limit per book.
- 🗂️ **Library** by book, audiobooks, e-books and texts, with a page per book listing its files.
- 🧭 **Explore** free and paid books and audiobooks, with filters.

Every version is in the [CHANGELOG](CHANGELOG.md).

## 🧰 Features

| | |
|---|---|
| 📥 **Input formats** | EPUB, PDF (with selectable text), MOBI, AZW / AZW3 / PRC (Kindle, without DRM), TXT |
| 📤 **Output formats** | M4B (AAC, default), MP3 (single file or one per chapter), Opus, FLAC, WAV |
| 🔊 **Audio quality** | Voice (default: same sound, about half the size), Standard, High or Maximum (up to MP3 320 kbps / AAC 256 kbps) |
| 🔖 **Chapters** | Detected from the book's table of contents and headings, editable before converting |
| 🖼️ **Cover & metadata** | Title, author, genre, cover and chapters extracted automatically and editable |
| 🗣️ **Voices** | 300+ Microsoft neural voices in 70+ languages, with audio samples to preview |
| 💬 **Natural reading** | "Brasil x Noruega" is read as a match, "3 x 1" as a score and "10 x 20 cm" as a size; times, units, Roman numerals and links are prepared for the voice, footnote marks are skipped, and emojis are read by name |
| 📝 **Synced text** | Embedded in the audio file and/or saved as .lrc, .srt and .sync.json — by sentence, by word, or both |
| 🌍 **Translation** | Translate a book before narrating it, or translate the e-book itself, with AI or free Google |
| 📚 **Batch conversion** | Convert several books at once; interrupted conversions resume where they stopped |
| ⚡ **Performance** | Adaptive by default (3–32 voice connections tuned to what the service handles, audio steps on all CPU cores but one, below-normal priority). Lite mode: lighter interface (no blur, still backgrounds) and conversion (one book at a time, 4 connections, lowest CPU priority) |
| 🗂️ **Library** | Your audiobooks, e-books and texts, with a page per book: listen to previews, edit, generate text and delete (to the Recycle Bin) |

## 🗣️ Supported languages

### Interface languages
The app interface is available in the languages below. English was translated by hand; **Spanish, Arabic and Russian were translated automatically and may contain errors**, and the app says so in those languages.

| Language | In the app |
|---|---|
| 🇧🇷 Portuguese (Brazil) | Português — *Conversor de e-books em audiobooks* |
| 🇺🇸 English | English — *Ebook to audiobook converter* |
| 🇪🇸 Spanish | Español — *Conversor de libros electrónicos a audiolibros* |
| 🇸🇦 Arabic | العربية — *محوّل الكتب الإلكترونية إلى كتب صوتية* |
| 🇷🇺 Russian | Русский — *Конвертер электронных книг в аудиокниги* |

### Narration languages (70+)
Books can be narrated in **any language that has a Microsoft neural voice** — 313 voices in 73 languages — even if the interface is not in that language: Afrikaans, Albanian, Amharic, Arabic, Azerbaijani, Bengali, Bosnian, Bulgarian, Burmese, Catalan, Chinese (Mandarin, Cantonese, Taiwanese), Croatian, Czech, Danish, Dutch, English (US, UK, Australia, India and more), Estonian, Filipino, Finnish, French, Galician, Georgian, German, Greek, Gujarati, Hebrew, Hindi, Hungarian, Icelandic, Indonesian, Irish, Italian, Japanese, Javanese, Kannada, Kazakh, Khmer, Korean, Lao, Latvian, Lithuanian, Macedonian, Malay, Malayalam, Marathi, Mongolian, Nepali, Norwegian, Pashto, Persian, Polish, Portuguese (Brazil and Portugal), Romanian, Russian, Serbian, Sinhala, Slovak, Slovenian, Somali, Spanish (Spain, Mexico and Latin America), Sundanese, Swahili, Swedish, Tamil, Telugu, Thai, Turkish, Ukrainian, Urdu, Uzbek, Vietnamese, Welsh and Zulu.

All voices in Portuguese, English, Spanish, Arabic and Russian come with an audio sample you can play before choosing.

## 📦 Installation

> An internet connection is needed during installation (to download dependencies, about 300 MB) and while converting (the voices are generated by Microsoft's online text-to-speech service).

### 🪟 Windows (10 and 11)
1. Download **[BookStudio-Setup.exe](https://github.com/thenauan/book-studio/releases/latest/download/BookStudio-Setup.exe)**, a single file.
2. Open it and click **Install**. It installs BookStudio and whatever is missing (Node.js, Python, FFmpeg). No administrator rights needed. If Windows SmartScreen warns about an unknown app, click **More info › Run anyway**.
3. Open **BookStudio** from the Start menu or the Desktop shortcut.

Already installed? Open the same file: it recognizes the installed version and offers **Update** (newer version) or **Reinstall** (same version). Your files and settings are kept. The app also updates itself when a new version comes out.

### 🍎 macOS
1. Download **[BookStudio-Unix.zip](https://github.com/thenauan/book-studio/releases/latest/download/BookStudio-Unix.zip)** and double-click it to extract.
2. Open **Terminal** in the extracted folder and run `bash installer_mac.sh` (it installs Node.js, Python and FFmpeg with Homebrew when available).
3. Open **BookStudio** from Applications.

### 🐧 Linux
1. Download **[BookStudio-Unix.zip](https://github.com/thenauan/book-studio/releases/latest/download/BookStudio-Unix.zip)** and extract it.
2. Install FFmpeg with your package manager (for example `sudo apt install ffmpeg`).
3. In a terminal inside the folder, run `bash installer_linux.sh`.
4. Open **BookStudio** from your applications menu.

### ⚙️ Requirements
- [Node.js](https://nodejs.org/) 18 or newer
- [Python](https://www.python.org/) 3.10 or newer
- [FFmpeg](https://ffmpeg.org/) (for M4B, Opus, FLAC and WAV, and chapter volume normalization)

The installer checks and installs these for you. If a library goes missing later, the app repairs itself when it opens.

### 🗑️ Uninstall
- Windows: **Settings › Apps › Installed apps › BookStudio › Uninstall**.
- macOS: `bash uninstaller_mac.sh`. Linux: `bash uninstaller_linux.sh`.

Only the app's files and shortcuts are removed. Your audiobooks, e-books and texts are kept, and deleting the settings is optional.

## 🚀 How to use

1. **First launch:** choose the interface language and, if you want, set the defaults: theme, voice, format, quality, synced text and the folder where audiobooks are saved (if you skip it, the app creates `Documents/Audiobook Generator`).
2. **Add books:** drag EPUB, PDF, MOBI or TXT files into the **Studio**, or click to choose them. The cover, title, author, language and chapters are read automatically.
3. **Adjust each book (optional):** on each card you can change the voice (hover a voice to hear its sample), the format, the language (or translate the book), genre, narrator and chapters.
4. **Convert:** click **Convert**. Each card shows the progress, the parts narrated, the real download speed and the remaining time. If something fails, the card explains why and you can retry one book or all of them.
5. **Listen:** finished audiobooks appear in the **Library** and in your save folder, ready for any audiobook player — including [Audiobook Player](https://github.com/thenauan/audiobook-player), which reads the synced text.

The **Help** screen inside the app has step-by-step guides for every feature.

## ❓ FAQ

**Is it free?** Yes. The app is free and open source (MIT license).

**Which format should I choose?** M4B is the standard audiobook format: one file with chapters and cover, supported by most audiobook apps. MP3 plays everywhere.

**Can I convert a PDF?** Yes, if the PDF has selectable text. Scanned PDFs (images only) need OCR first.

**Can I convert DRM-protected ebooks?** No. Protected files are detected and the app tells you it cannot read them.

**Can I narrate a French (or Japanese, Greek…) book with the interface in English?** Yes. Interface and narration are independent; the book is narrated by a voice of its own language.

**The app or the conversion is heavy on my computer. What can I do?** Turn on **Lite mode** in Settings › System and about. The interface loses blur and animations, and conversions run one book at a time, with fewer voice connections and the lowest CPU priority — slower, but the computer stays free.

**Can it convert faster on a powerful computer?** It already does it by itself: conversion is adaptive by default. Voice connections go up while Microsoft's service keeps up and back off when it slows down or throttles (3 to 32), and the audio steps (including M4B chapters) run in parallel on all CPU cores but one, at below-normal priority so other programs still come first. The internet connection still sets part of the speed; the GPU (NVIDIA/CUDA) is used for the AI transcription of synced text whenever available.

**How do I update?** The app updates itself: it checks GitHub Releases when it opens, downloads and installs new versions and asks you to restart. You can turn this off, or check manually, in Settings › System and about.

**Does it work offline?** The app runs on your computer, but the voices (and translation) need an internet connection while converting.

## 🌐 Other languages · Outros idiomas · Otros idiomas · لغات أخرى · Другие языки

### 🇧🇷 Português — Conversor de e-books em audiobooks
O **Audiobook Generator** é um aplicativo gratuito para **converter e-books em audiobooks** com vozes neurais realistas. Transforme livros em **EPUB, PDF, MOBI, AZW3 (Kindle) e TXT** em **audiolivros M4B ou MP3**, com capítulos, capa e texto sincronizado com a narração. A interface está em português e a narração funciona em mais de 70 idiomas. Funciona no Windows, macOS e Linux. [Baixe a versão mais recente](https://github.com/thenauan/book-studio/releases/latest), rode o instalador e arraste seus livros para o Conversor. Em computadores mais fracos, ative o **modo leve** (Ajustes › Sistema e sobre): a interface fica sem desfoque e animações e a conversão faz um livro por vez, com prioridade mínima. Nos outros, a conversão é **adaptável** e se ajusta sozinha ao que o computador e o serviço de voz aguentam.

### 🇪🇸 Español — Convertir libros electrónicos en audiolibros
**Audiobook Generator** es una aplicación gratuita para **convertir libros electrónicos en audiolibros** con voces neuronales naturales. Convierte archivos **EPUB, PDF, MOBI, AZW3 (Kindle) y TXT** en **audiolibros M4B o MP3**, con capítulos, portada y texto sincronizado con la narración. La interfaz está disponible en español y la narración funciona en más de 70 idiomas. Funciona en Windows, macOS y Linux. [Descarga la última versión](https://github.com/thenauan/book-studio/releases/latest), ejecuta el instalador y arrastra tus libros al Conversor.

### 🇸🇦 العربية — تحويل الكتب الإلكترونية إلى كتب صوتية
**Audiobook Generator** تطبيق مجاني **لتحويل الكتب الإلكترونية إلى كتب صوتية** بأصوات عصبية طبيعية. حوّل ملفات **EPUB وPDF وMOBI وAZW3 وTXT** إلى **كتب صوتية بصيغة M4B أو MP3** مع الفصول والغلاف ونص متزامن مع القراءة. الواجهة متوفرة باللغة العربية، والقراءة الصوتية تدعم أكثر من 70 لغة. يعمل على Windows وmacOS وLinux. [حمّل أحدث إصدار](https://github.com/thenauan/book-studio/releases/latest) وشغّل برنامج التثبيت ثم اسحب كتبك إلى المحوّل.

### 🇷🇺 Русский — Конвертер электронных книг в аудиокниги
**Audiobook Generator** — бесплатное приложение, которое **превращает электронные книги в аудиокниги** с помощью естественных нейронных голосов. Конвертируйте файлы **EPUB, PDF, MOBI, AZW3 (Kindle) и TXT** в **аудиокниги M4B или MP3** с главами, обложкой и текстом, синхронизированным с озвучкой. Интерфейс доступен на русском языке, а озвучка работает более чем на 70 языках. Работает в Windows, macOS и Linux. [Скачайте последнюю версию](https://github.com/thenauan/book-studio/releases/latest), запустите установщик и перетащите книги в Конвертер.

## 🛠️ Development

```bash
# Node dependencies
npm install

# Python dependencies
python -m pip install ebooklib beautifulsoup4 lxml pypdf pdfplumber mobi deep-translator langdetect mutagen edge-tts tqdm colorama faster-whisper

# Run (opens the app in the browser)
npm run dev
```

## 👨‍👩‍👧 The family

| App | What it does |
|---|---|
| 📚 **BookStudio** | This app |
| ⌨️ [BookStudio Terminal Version](https://github.com/thenauan/BookStudio-Terminal-Version) | The same idea in the terminal |
| 🎧 [Audiobook Player](https://github.com/thenauan/audiobook-player) | Listen to your audiobooks, with synced text |
| 🎬 [VideoStudio](https://github.com/thenauan/video-studio) | Download, convert, cut and subtitle videos, with an interface |
| ⌨️ [VideoStudio Terminal Version](https://github.com/thenauan/VideoStudio-Terminal-Version) | The same video tools in the terminal |

## ⚖️ License

MIT License

---

<sub>Keywords: ebook to audiobook converter, epub to audiobook, pdf to audiobook, epub to m4b, epub to mp3, mobi to audiobook, azw3 to audiobook, kindle book to audiobook, text to speech audiobook maker, AI audiobook generator, free audiobook creator, edge tts audiobook, conversor de ebook para audiobook, converter epub em audiolivro, conversor de pdf em audiobook, convertir epub a audiolibro, convertir pdf a audiolibro, конвертер epub в аудиокнигу, озвучка книг, تحويل الكتب إلى صوت, كتاب صوتي.</sub>
