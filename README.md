# 🚀 3D Animated Portfolio Website

A stunning, fully-featured personal portfolio with cutting-edge 3D animations, particle systems, and immersive effects.

---

## 📁 Folder Structure

```
portfolio/
├── index.html                  ← Main HTML (all sections)
├── css/
│   ├── style.css               ← Core styles, layout, components
│   └── animations.css          ← Keyframe animations & effects
├── js/
│   ├── particles.js            ← Interactive particle/canvas system
│   ├── animations.js           ← Scroll reveal, typewriter, counters
│   └── main.js                 ← Loader, cursor, navbar, Three.js, form
├── assets/
│   └── images/
│       ├── profile.jpg         ← ⭐ ADD YOUR PHOTO HERE
│       └── placeholder.svg     ← Placeholder until you add your photo
└── README.md
```

---

## ✏️ Personalization Guide

### 1. Add Your Photo
- Name it `profile.jpg` (or `.png`)
- Place it in `assets/images/`
- Recommended size: **400×500px** or similar portrait ratio

### 2. Update Your Info (in `index.html`)
Search and replace the following:
| Placeholder        | Replace With              |
|--------------------|---------------------------|
| `Your Name`        | Your actual name          |
| `YourName`         | Your name (no spaces)     |
| `you@email.com`    | Your email                |
| `+91 XXXXX XXXXX`  | Your phone number         |
| `Bhubaneswar, Odisha, India` | Your location  |

### 3. Update Social Links
Find `.social-btn` links and add your URLs:
```html
<a href="https://github.com/yourusername" ...>
<a href="https://linkedin.com/in/yourusername" ...>
```

### 4. Update Projects
Each `.project-card` has:
- Title, description, tech stack
- Live demo link and GitHub link
- Replace the placeholder gradient backgrounds with real screenshots

### 5. Update Typewriter Phrases
In `js/animations.js`, edit the `phrases` array:
```javascript
const phrases = [
  'Full Stack Developer',
  'UI/UX Designer',
  // Add your own roles!
];
```

### 6. Update Stats (Home section)
In `index.html`, find `data-target="50"` etc. and set your numbers.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌌 Particle System | Interactive canvas with 100 connected particles |
| 🎯 Custom Cursor | Smooth animated cursor with hover effects |
| 💫 3D Objects | Three.js wireframe torus, sphere, icosahedron |
| 🔤 Typewriter | Multi-phrase typing animation |
| 📜 Scroll Reveal | Staggered reveal as you scroll |
| 🃏 3D Card Tilt | VanillaTilt on service/about cards |
| 🔢 Count-up | Animated statistics counter |
| 🎛️ Project Filter | Filter projects by category |
| 📱 Responsive | Mobile-first, works on all devices |
| ✉️ Contact Form | Animated form with success state |
| ⚡ Glitch Effect | CSS glitch on hero text |
| 🌊 Scan Line | Moving scan line on about image |

---

## 🛠️ How to Run

Simply open `index.html` in any modern browser — no build step required!

For best experience, use **VS Code + Live Server** extension.

---

## 🎨 Color Customization

Edit CSS variables in `css/style.css`:
```css
:root {
  --accent:   #00d4ff;   /* Cyan — primary accent */
  --accent-2: #7b2fff;   /* Purple — secondary */
  --accent-3: #ff2d78;   /* Pink — tertiary */
}
```

---

Made with ❤️ — All sections: Home, About, Services, Skills, Projects, Contact
