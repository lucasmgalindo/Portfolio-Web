# Web Portfolio · Lucas Galindo

Personal portfolio built with **pure HTML, CSS and JavaScript** (no frameworks), with an 80s / Miami synthwave look.

## Pages

| Page | Content |
|---|---|
| `index.html` | Introduction, photo and welcome phrase |
| `aboutMe.html` | Who I am, areas of interest, skills and hobbies |
| `projects.html` | Projects I've worked on (Maré Segura and CofreSeguro) |

All pages share the same `style.css` and `script.js`.

## Technologies

- **HTML5** with semantic tags (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** with variables, Flexbox and Grid
- Pure **JavaScript**
- Google Fonts: Anton, Bungee, Bebas Neue, Barlow Condensed, Plus Jakarta Sans and Yellowtail

## JavaScript features

- **Automatic age:** the age on the *About Me* page is calculated from the birth date and the current date, so it updates itself every year.
- **Time-based greeting:** the home title changes to good morning, afternoon or evening according to the visitor's time.
- **Typing effect:** the neon phrase on the home page is typed letter by letter, then flickers like a neon sign.
- **Cards on scroll:** the cards fade in smoothly as the page is scrolled (IntersectionObserver).
- **Accessibility:** if the user's system is set to reduce motion, the animations are turned off.

## Visual effects (CSS)

- Smooth transition of the menu "pill" when changing pages (View Transitions)
- Interest cards that lift up on hover
- Tilted photo on the home page, with a neon pink shadow

## Visual identity

Inspired by the 80s / Miami synthwave aesthetic.

| Element | Choice |
|---|---|
| Header | Cyan with palm trees |
| Background | Pink → yellow diagonal stripes with `#191919` gray between them |
| Cards | `#191919` background with a cyan `#00b2c6` border |
| Highlights | Neon pink `#ff1e96` and cream `#fff3c4` |

## Folder structure

```
├── index.html
├── aboutMe.html
├── projects.html
├── style.css
├── script.js
└── assets/
    └── images/
        └── projects/
```

## How to use

1. Download or clone the repository:
   ```
   git clone https://github.com/lucasmcesar/Portfolio-Web.git
   ```
2. Open `index.html` in your browser to see the home page.
3. Navigate between pages using the menu in the header (**HOME**, **ABOUT ME** and **PROJECTS**).
4. Clicking the name at the top of any page always takes you back to the home page.

## What I learned

- Building layouts with Flexbox and Grid
- Using CSS variables to keep colors and fonts consistent
- CSS specificity (why one rule "wins" over another)
- Changing the page with JavaScript (`getElementById`, `querySelector`, `textContent`, `classList`)
- Timing animations with `setTimeout` and detecting elements on screen with IntersectionObserver
- Validating HTML with the W3C Markup Validation Service
- Working with branches, commits, pull requests and merges in Git

## Next steps

- [x] Typing effect on the neon phrase
- [x] Cards appearing on scroll (IntersectionObserver)
- [ ] Add more projects

## Author

Lucas Galindo, Computer Science student at CESAR School, Recife, Brazil.

- [LinkedIn](https://linkedin.com/in/lucasmbg)
- [GitHub](https://github.com/lucasmgalindo)
