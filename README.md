# Apex Institute of Technology (AIT) - College Website

A modern, responsive, and highly interactive multi-page College Website built using **HTML5**, **Vanilla CSS3**, and **Vanilla JavaScript**. 

This application features curated color palettes, elegant animations, custom layout grids, transitions, and robust interactive elements.

## 📁 Project Structure

```text
College-Website/
├── index.html                  # Landing Page (Home)
├── style.css                   # Shared Stylesheet (custom light/dark variables)
├── script.js                   # Shared Interactive Script
├── README.md                   # Project documentation
├── assets/
│   ├── images/
│   │   └── campus/
│   │       ├── hero1.png       # Generated main campus image
│   │       ├── hero2.png       # Generated computer engineering lab image
│   │       └── hero3.png       # Generated central library image
│   └── icons/                  
└── pages/
    ├── about.html              # Vision, history, leadership desk, rankings
    ├── admissions.html         # UG/PG criteria, steps, validation forms
    ├── departments.html        # Academic divisions listing, search query filters
    ├── placements.html         # Placements count milestones, recruiters grid
    ├── faculty.html            # Faculty directory profiles, category search filters
    ├── gallery.html            # Campus gallery grid, category filters, lightboxes
    ├── events.html             # Symposium events cards, live countdown timers
    └── contact.html            # Location maps, contacts, query submission forms
```

## ⚙️ Key Technical Features

### 🌓 1. Dark Theme Toggle
- System automatically checks the user's local storage preference.
- Dynamic theme toggling applies a `.dark-theme` root selector that switches the site's primary and secondary color palettes.
- Theme preference is cached in Local Storage as `theme: "dark"` or `theme: "light"`.

### ⏱️ 2. Event Countdown Timer
- Synchronizes with a custom target timestamp (`data-target-date` on `events.html`).
- Features real-time decrements detailing days, hours, minutes, and seconds.

### 🔢 3. Statistics Count-Up
- Automatically triggers when the metrics container is scrolled into viewport using an `IntersectionObserver`.
- Animates counts from `0` to the target attribute (e.g. 5000+ Students, 98% Placements) in exactly 2 seconds.

### 🖼️ 4. Image Slider
- Smooth transitions for landing hero banners.
- Includes auto-cycle timers (5 seconds), custom slide indicators, and manual controls (Previous/Next).

### 🔍 5. Search & Filters
- **Departments**: Instant filtering on titles and description keywords.
- **Faculty**: Real-time filters querying profiles matching search words and department dropdowns.
- **Gallery**: Category filtering targeting tabs (Labs, Hostel, Sports, etc.).

### 🗳️ 6. Form Validations & Drafts
- **Validation**: Ensures name, 10-digit phone numbers, and standard email configurations match. Displays precise `.form-error` labels beneath invalid elements.
- **Draft preservation**: Form drafts are cached automatically on input as stringified JSON in Local Storage (`admissionDraft` and `contactDraft`). Restores values on reload and deletes cache upon successful submit.
- **Last Viewed Department**: Clicking "Learn More" on department cards saves the department's title in Local Storage to display customized recommendation boxes.

### 🔔 7. Preloader & Toast Notifications
- **Preloader**: Displays a spinning overlay before window assets are fully rendered.
- **Toast Notifications**: Interactive toast alerts that slide up for form submissions, brochure downloads, or workshop registrations.
