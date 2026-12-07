# Linger

Linger is an AI reading helper for adults who are learning English and new to the US. It turns hard English into plain English: confusing words, local slang, and official letters, bills and forms.

You can use it in several ways:

- **Highlight** any word, phrase or sentence, and Linger explains what it means in that context, in simple words, with easier words you could use instead.
- **Ask** the AI assistant questions about a whole page, or get help deciding what to do (for example, how to respond to a letter from a landlord).
- **Scan** anything with words with your phone camera, and Linger reads it and explains it.
- **Translate:** see meanings in your own language, or translate a whole page.
- **Listen:** Linger can read text and answers out loud.
- **Save and practice** the words you meet. Your words, setup and progress stay in your account, so they're the same on your phone and laptop.

There are three parts, and they share one account: an **iPhone app**, a **phone web app** (for Android, or any phone without TestFlight) and a **Chrome extension** for laptops.

## Install

### iPhone app (TestFlight)

1. On your iPhone, install **TestFlight** from the App Store.
2. Open this link on the iPhone: **https://testflight.apple.com/join/cnGFutJK**
3. Tap **Accept**, then **Install**. Linger shows up on your Home Screen.

Anyone with the link can join; no invite needed. To get a newer build later, open TestFlight and tap **Update** (Linger also tells you when one is ready).

### Phone web app (Android, or no TestFlight)

1. Open **https://somohanty04.github.io/linger-prototype/beta/** on your phone.
2. Add it to your Home Screen so it opens full screen like an app:
   - **iPhone:** Safari → Share → **Add to Home Screen**
   - **Android:** Chrome → ⋮ → **Install app**

The plain prototype at https://somohanty04.github.io/linger-prototype/ is the same app. On a laptop it shows inside a phone frame, which works for a demo but not for scanning.

### Chrome extension

**From the Chrome Web Store (recommended)**

1. In Chrome, open the Linger page on the Chrome Web Store: `[Chrome Web Store link — add once it's approved]`
2. Click **Add to Chrome**, then **Add extension**.
3. Click the puzzle-piece icon in Chrome's toolbar and the pin next to **Linger**, so the Linger button stays in the toolbar.

**Or install the unpacked version (Developer mode)**

Use this while the store version is in review, or to try a newer build.

1. Download https://somohanty04.github.io/linger-prototype/linger-extension.zip (or click **Get the Chrome extension** on the website) and unzip it.
2. In Chrome, go to `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the unzipped `linger-extension` folder.

**Switching from the unpacked version to the store version**

Remove the unpacked copy first, or Chrome runs two copies of Linger on every page.

1. Go to `chrome://extensions`.
2. On the Linger card that says **Unpacked extension** (it has a "Reload" arrow), click **Remove**, then **Remove** again.
3. Turn **Developer mode** back off if you don't need it.
4. Install from the Chrome Web Store as above. Sign in again under **Sync with your phone** in the Linger menu, and your saved words come back from your account.

## Which device

| Part | Device |
|---|---|
| iPhone app | iPhone with iOS 17 or later |
| Phone web app | Any phone, in Safari or Chrome. Best for Android. |
| Chrome extension | A laptop or desktop with Google Chrome (Windows, Mac, ChromeOS or Linux) |

Scanning needs a phone camera; everything else also works on a laptop.

## Test login

There's no shared test account; make your own in under a minute:

1. In the phone app, tap the profile picture at the top right → **Sign in** → **Create account**.
2. Use any email you can open and a password of your choice, then tap the link in the confirmation email.
3. In the Chrome extension, open the Linger menu and sign in under **Sync with your phone** with the same email and password. Words you save on one device now show up on the other.

You can also try everything without an account: you just won't get sync between devices. Delete the account and its data any time from the profile page.

## 1. Phone app

**What to try:**

- **Set up:** tap the profile picture at the top right. Linger asks what you read, your languages and your English level. If you're not sure of your level, take the four-minute English check. You can skip any question.
- **Account:** sign in from the same place to keep your words on every device. You can also delete your account and data there.
- **Lens:** under **Photo**, take a photo with the camera or upload one, or use **Paste text**. Linger lists the hard words it found, each with a short meaning and a **Save** button: tap one for what it means in that sentence, easier words and an example (Linger AI). Switch to **Photo** (or **Text** for pasted text) to tap any word right on the page; press and drag across words to explain a whole phrase. Switch the card, or the whole text, into your language.
- **Summary:** a plain-English summary of what the letter wants from you, with key dates. It can read the summary out loud.
- **Ask Linger:** the button with the Linger logo under a scan or pasted text opens a chat about it. Ask anything ("What do I need to do?", "Is there a deadline?") and Linger answers from the text, in your language if you picked one. It's the same assistant as in the Chrome extension.
- **Saving a word:** every word has the same blue **Save** button with a bookmark: in the Lens list, on the word card (it stays at the bottom while you scroll), in search and in Local. It turns light and says **Saved** once the word is in Words.
- **Words:** the words you save, each marked Learning, Almost or Known. The search box also looks up new words: type one to see its meaning and tap **Save**. The week at the top works like a calendar: swipe it or use the arrows to move between weeks, tap a day to see the words you saved that day (days with a dot have words), or tap the calendar icon for a month view.
- **Local:** a city guide with slang, customs, getting around and common mix-ups for 18 U.S. cities, including San Diego. Search for any other U.S. city and Linger AI writes a guide for it.
- **Profile** (the picture at the top right): your progress toward the next level, words known/almost/learning, your streak and best scores, your account, and connecting the Chrome extension (it syncs by itself when you're signed in to the same account; a code is the backup).
- **Settings:** text size, display zoom, light/dark mode, high contrast, color filters and reduce motion.
- **Review:** Flashcards, then games: Fill in the story, Match up, Bubble catch, Unscramble, Say it (pronunciation) and a quiz on your city. Before a word game, pick the words or tap **Surprise me**.

## Phone beta (for testers)

The beta (`/beta/`) is the same app as the prototype, set up for real use on a phone:

- Opens full screen from the Home Screen, like an app. The app offers this once, and it's also in Settings.
- A **Beta** label, and the version in **Settings → Beta**.
- **Send feedback** in Settings: testers pick "Something broke", "An idea" or "Something else", and can leave an email. Each message is saved in Firestore under `feedback`, with the app version and phone type. Only you can read it, in the Firebase console. If the phone is offline, the message waits and sends later.
- Works offline for screens already opened (AI explanations still need the internet).

The beta's files are `beta/index.html`, `beta/manifest.webmanifest` and `beta.js`. Everything else is shared with the prototype, so a change to the app shows up in both. To release a new beta version, change `version` in `beta/index.html` and bump the `?v=` numbers.

**Before testers use feedback**, deploy the new Firestore rule once: `firebase deploy --only firestore:rules`.

## 2. Chrome extension

Install it as described in [Install](#chrome-extension) above.

**What to try:**

- Highlight any word or sentence and click **✦ Explain**. The first time, Linger asks before it sends anything to AI.
- Pick **My language** in the Linger menu to see an "In your language" box on every card. You can also translate the whole page.
- Turn on **Underline hard words** to mark hard words on any page. Click one to see what it means in that sentence.
- Click the round Linger button (the logo) in the bottom-right corner to ask questions about the page.
- Sign in under **Sync with your phone** in the Linger menu (the same account as the phone app). Then click the bookmark on a card, and the word shows up in Words on your phone.

## What's real and what's faked

**Nothing is faked.** Every feature in this README works in the real product:

- **AI:** word explanations, translation, AI city guides and the Ask Linger assistant call Claude through our own server (Firebase Functions).
- **Camera:** Lens reads text from photos you take or upload.
- **Accounts:** sign-in, saved words, setup, level and review progress are stored in Firebase and sync between the iPhone app, the web app and the Chrome extension.
- **iPhone:** the Share sheet sends screenshots and text into Linger, and **Say it** uses real speech recognition.

Good to know (design choices, not stand-ins):

- **Letter summaries in the phone app** come from rules that pull out what the letter asks and its key dates, so they work instantly and offline. Ask Linger uses AI for follow-up questions about the same letter.
- **Reading inside other apps:** iOS doesn't let any app read inside apps like Instagram, so you share, paste or screenshot the text into Linger.
- **Sample content** (the café sign and letters) is set in Pittsburgh. You can scan or paste any text of your own.
- **Learning model and English check** work, but haven't been tuned with many real learners yet.

## What changed since v1

**Chrome extension**

- **Word card:** synonyms come first, as chips, with a shorter, simpler example sentence. *Why:* the critique asked for "synonyms at the top first as chips" and less text.
- **Underlines start off.** Highlighting works without them. *Why:* a reviewer said underlines would bother her, the way Grammarly's do.
- **Translation in 43 languages:**
  - an "In your language" box under the English meaning
  - optional whole-page translation
  - hard words switched into easier English or your language

  *Why:* P5 and P6 asked for their own language. The English stays on the card, so Linger still helps you learn English.
- **A main on/off switch** turns Linger off on every website, and it stays off. *Why:* it used to turn itself back on.
- **Hand gestures**, separate from eye tracking: point at a word with your finger and hold to get help, swipe to answer or scroll, and pinch to zoom. *Why:* the critique suggested gestures for zooming, the next page and pointing at a word with a finger.

**Phone app**

- **Set up:** what you read, your languages and your English level, with an optional English check. Your level decides which words are underlined. You can change it later, and it adjusts as you use Linger. *Why:* the critique suggested "a test at the beginning" and "more specific settings".
- **Accounts with a profile picture:** your words, setup and progress follow you between phone and laptop. *Why:* the critique said "save to account", not "save to phone", and people shouldn't start as a new user every time.
- **Learning model:** lookups, repeat lookups, saves and review answers estimate which words you know. Words show Learning, Almost or Known, Review shows what's due, and known words stop being underlined. *Why:* our iteration plan aimed to notice the words someone keeps looking up and practice them more.
- **Meanings and letter summaries in your language.** *Why:* the same reason as translation in the extension.
- **A calmer layout:**
  - Lens puts scan, upload and paste in one card.
  - Words, Local and Review share one layout, with fewer emojis and less text.

  *Why:* the critique and P5 found v1 text-heavy.
- **Removed the smart-glasses demo.** *Why:* it pulled attention away from reading help, and P3 couldn't work out how to use it.

**Ethical audit fixes**

- **AI explanations are off until you allow them**, and Linger says exactly what it sends. *Why:* informed consent. People read private emails and bills with Linger.
- **Neutral eye-tracking wording:** "Offer help when I pause" and "Want help with this word?" replace "Notice when I'm stuck". *Why:* pausing or rereading doesn't always mean someone is struggling.
- **Pairing explains what syncs** between devices. *Why:* transparency about personal information.
- **Delete account and data** in the phone app. *Why:* people should be able to remove their information.
- **WCAG 2.2 AA contrast and keyboard access:**
  - buttons
  - the local slang tag
  - header text
  - underlines

  *Why:* low vision and reduced contrast sensitivity.

## Team-to-team critique (November 10)

**What landed:** the definition pop-up got a "wooo". Reviewers also liked the plain-English paraphrase, highlighting a phrase to explain it, the AI chatbot, uploading a photo and the word game.

**What it changed:**

| Feedback | What we changed |
|---|---|
| Put synonyms first, as chips. | Synonym chips sit at the top of the word card. |
| Too much text. | A shorter word card and a calmer layout on every phone screen. |
| Underlining would bother her, like Grammarly. | Underlines start off. |
| She might feel "called out" when Linger pops up on a word. | Neutral wording, and eye tracking stays optional. |
| Set a level, maybe with a test at the beginning. | Setup with an English level and an optional English check. |
| Add gestures: zoom, next page, pointing at a word with a finger. | Hand gestures: point and hold on a word, swipe to scroll, pinch to zoom. |
| One website for phone and laptop, and "save to account" instead of "save to phone". | We kept the phone app as a website instead of an App Store app, and added accounts that sync. |

## For developers

- Run it locally with `python3 -m http.server 8000`, then open http://localhost:8000. Add `?accounttest=1` to try accounts without Firebase.
- More detail:
  - [extension/README.md](extension/README.md): the extension
  - [ACCOUNTS.md](ACCOUNTS.md): accounts and sync
  - [ACCESSIBILITY.md](ACCESSIBILITY.md): colour and keyboard rules
  - [functions/README.md](functions/README.md): the AI server
  - [mac/README.md](mac/README.md): Linger for Mac
