# Linger

Linger is an AI reading helper for adults who are learning English and new to the US. It turns hard English into plain English: confusing words, local slang, and official letters, bills and forms.

You can use it in several ways:

- **Highlight** any word, phrase or sentence, and Linger explains what it means in that context, in simple words, with easier words you could use instead.
- **Ask** the AI assistant questions about a whole page, or get help deciding what to do (for example, how to respond to a letter from a landlord).
- **Scan** anything with words with your phone camera, and Linger reads it and explains it.
- **Translate:** see meanings in your own language, or translate a whole page.
- **Listen:** Linger can read text and answers out loud.
- **Save and practice** the words you meet. Your words, setup and progress stay in your account, so they're the same on your phone and laptop.

There are two parts, and they share one account: an **iPhone app** and a **Chrome extension** for laptops.

## Install

### iPhone app (TestFlight)

1. On your iPhone, install **TestFlight** from the App Store.
2. Open this link on the iPhone: **https://testflight.apple.com/join/cnGFutJK**
3. Tap **Accept**, then **Install**. Linger shows up on your Home Screen.

Anyone with the link can join; no invite needed. To get a newer build later, open TestFlight and tap **Update** (Linger also tells you when one is ready).

### Chrome extension

**From the Chrome Web Store (recommended)**

1. In Chrome, open Linger on the Chrome Web Store: **https://chromewebstore.google.com/detail/linger/mfdpiijhneacdcijeahnjiaggimpkgoi**
2. Click **Add to Chrome**, then **Add extension**.
3. Click the puzzle-piece icon in Chrome's toolbar and the pin next to **Linger**, so the Linger button stays in the toolbar.

**Or install the unpacked version (Developer mode)**

Use this to try a build that isn't on the Chrome Web Store yet.

1. Download https://somohanty04.github.io/linger-prototype/linger-extension.zip and unzip it.
2. In Chrome, go to `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the unzipped `linger-extension` folder.

## Which device

| Part | Device |
|---|---|
| iPhone app | iPhone with iOS 17 or later |
| Chrome extension | A laptop or desktop with Google Chrome (Windows, Mac, ChromeOS or Linux) |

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

## Beta feedback

The iPhone app is a beta: its version is in **Settings → Beta**, and TestFlight tells you when a newer build is ready.

- **Send feedback** in Settings: pick "Something broke", "An idea" or "Something else", and leave an email if you want a reply. Each message is saved in Firestore under `feedback`, with the app version and phone type. Only we can read it, in the Firebase console. If the phone is offline, the message waits and sends later.
- Screens you've already opened work offline (AI explanations still need the internet).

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
- **Accounts:** sign-in, saved words, setup, level and review progress are stored in Firebase and sync between the iPhone app and the Chrome extension.
- **iPhone:** the Share sheet sends screenshots and text into Linger, and **Say it** uses real speech recognition.

Good to know (design choices, not stand-ins):

- **Letter summaries in the phone app** come from rules that pull out what the letter asks and its key dates, so they work instantly and offline. Ask Linger uses AI for follow-up questions about the same letter.
- **Reading inside other apps:** iOS doesn't let any app read inside apps like Instagram, so you share, paste or screenshot the text into Linger.
- **Sample content** (the café sign and letters) is set in Pittsburgh. You can scan or paste any text of your own.
- **Learning model and English check** work, but haven't been tuned with many real learners yet.
