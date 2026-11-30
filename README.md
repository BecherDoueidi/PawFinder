# PawFinder: Lost & Found Pets in Sharjah

PawFinder is a website where pet owners in Sharjah can report a lost pet, people who find a pet can report it, and everyone can browse the reports by area. After a report is submitted, the site shows the pets that may match it and marks the ones in the same area.

**Live website:** https://becherdoueidi.github.io/PawFinder/

1501341 Web Programming · University of Sharjah · Fall 2026

## Team

| # | Name | Student ID |
|---|------|------------|
| 1 | Andreh Tabbah | U23106469 |
| 2 | Becher Doueidi | U23107505 |
| 3 | Majed Baygan | U23106628 |
| 4 | Fahad Mohammed | U23100370 |
| 5 | Ryan Taha | U23201277 |

## How to open the website

- Online: open the live link above.
- Offline: unzip the folder and double-click `index.html`.

## Pages

| Page | File | What it shows |
|------|------|---------------|
| Home | `index.html` | Greeting, how it works, recent reports, pet of the day, video, reports per area |
| Lost Pets | `lost.html` | Cards for pets that are missing |
| Found Pets | `found.html` | Cards for pets that were found |
| Report a Pet | `report.html` | Form to report a lost or found pet, with possible matches |
| Pet Tips | `tips.html` | What to do when a pet is lost or found, search plan table |
| About Us | `about.html` | Our story, values and team |
| Contact | `contact.html` | Contact form and address |

## Files

```
PawFinder/
├── index.html, lost.html, found.html, report.html,
│   tips.html, about.html, contact.html
├── css/style.css      shared stylesheet for all pages
├── js/script.js       all JavaScript functions and pet data
├── images/            logo, banners and pet photos
└── media/             home page video
```

## JavaScript features

- `writeGreeting()`: greeting based on the time of day.
- `writePetOfTheDay()`: shows a random pet on the home page.
- `writeAreaTable()`: counts lost and found pets in each area.
- `countCharacters()`: live character counter for text areas.
- `validateReport()` and `validateContact()`: check the forms before they are submitted.
- `findMatches()` and `adviceFor()`: show possible matches and advice after a report.

## Credits

Pet photos and the video are free stock media from Pexels. Phone numbers and reports on the site are examples.
