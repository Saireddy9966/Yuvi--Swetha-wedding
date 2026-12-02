# Yugandhar & Swetha — Telugu Wedding Invitation Website

A mobile-first, responsive digital Telugu Hindu wedding invitation website built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons, Google Fonts (`Noto Serif Telugu`, `Playfair Display`, `Poppins`), and vanilla JavaScript.

## Project Structure

```text
wedding-website/
│
├── index.html
├── audio/
│   └── wedding-song.mp3
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── couple-family-1.jpg
│   ├── couple-family-2.jpg
│   ├── couple-family-3.jpg
│   ├── couple-family-4.jpg
│   ├── groom-bride-1.jpg
│   ├── groom-bride-2.jpg
│   ├── groom-bride-3.jpg
│   └── groom-bride-4.jpg
└── README.md
```

## Features

- **Royal Telugu Wedding Theme**: Royal Maroon (`#751C2C`), Antique Gold (`#C8A45D`), Cream (`#FFF8EB`), Deep Brown (`#493326`), and White (`#FFFFFF`) with mandala surfaces, temple mandap arch motifs, and ornamental dividers.
- **Bilingual Content**: Traditional Telugu (`Noto Serif Telugu`) paired with English (`Playfair Display` and `Poppins`) across all sections.
- **Hero Section**: Blessings, couple title, animated gold divider, floating flower petals, subtle gold particles canvas, and smooth scroll button.
- **Bride & Groom Introduction**: Ornamental profile cards for Yugandhar and Swetha with parents' names and a central `&` medallion.
- **Couple Photo Gallery & Lightbox**: Responsive 1/2/4-column photo grid displaying all 8 original photographs (`images/couple-family-1.jpg`–`4.jpg` followed by `images/groom-bride-1.jpg`–`4.jpg`), hover zoom, and an accessible lightbox with keyboard and touch-swipe navigation.
- **Wedding Events Timeline**: Haldi Ceremony (`09-12-2026`), highlighted Wedding Ceremony (`10-12-2026`, `8:34 PM`), and Satyanarayana Vratham (`11-12-2026`).
- **Muhurtham Showcase & Live Countdown**: Real-time countdown targeting `10 December 2026, 8:34 PM IST` with celebratory completion message.
- **Venue & Google Maps**: Embedded map for Green View Function Hall – Seesali and a **Get Directions** link opening Google Maps in a new tab.
- **Continuous Background Wedding Music**: Plays `audio/wedding-song.mp3` automatically on load in a continuous loop without pause controls (with an automatic first-gesture unlock if restricted by browser autoplay policy).

## Replacing Photos

To update any photograph, replace the corresponding file inside `images/` (`couple-family-1.jpg`–`4.jpg` or `groom-bride-1.jpg`–`4.jpg`) keeping the same filenames, or update the `src` paths in `index.html`.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder using any static HTTP server (for example, `python -m http.server 8000` or VS Code Live Server).
