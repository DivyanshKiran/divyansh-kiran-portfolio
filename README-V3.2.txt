DIVYANSH KIRAN PORTFOLIO — V3.2 TARGETED FIX

Replace these four files in your existing project:
- src/App.jsx
- src/components/Navbar.jsx
- src/pages/Home.jsx
- src/v3.css

FIXES
1. Removes the heart menu, menu overlay, "INDEPENDENTLY CURIOUS" and "INDIA".
2. Leaves only the small DK® mark at the top-left.
3. Removes the transparent/blurred header treatment and keeps the hero below the logo.
4. Plays profile.heroVideo as a first-visit intro with a Skip Intro control.
5. After the intro ends or is skipped, the homepage shows profile.heroImage as a still photo. The homepage never renders the intro video.
6. Replaces the static INTERNET word with a working text input.

ADD YOUR OWN MEDIA
Put your files inside public/media/, then edit src/data/siteContent.js:

  heroVideo: '/media/your-intro-video.mp4',
  heroImage: '/media/your-portrait.jpg',

heroVideo is ONLY the opening intro.
heroImage is ONLY the still portrait shown on the homepage.
Do not set heroImage to a video file.

The uploaded issue-recording is not used as a portfolio asset. You still need to add your own portrait and chosen intro video.

INTRO BEHAVIOUR
The intro plays once per browser tab session. After it ends or is skipped, the homepage appears. Refreshing in the same tab will not replay it; close the tab and open the site again to test a fresh visit.

RUN
  npm run dev

No new packages are required.
