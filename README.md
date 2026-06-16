# 2026 Connect Retreat - Love & Apology Languages Quiz

A beautiful, premium, mobile-first, and bilingual (Korean/English) web application designed for participants of the **2026 Connect Retreat** (2026 커넥트 리트릿). 

The app features two main assessments:
1. **5 Love Languages Test** (30 questions, mathematically balanced forced-choice pairs)
2. **5 Apology Languages Test** (20 scenarios, mathematically balanced forced-choice pairs)

---

## 🚀 How to Run Locally

You don't need any complex installation or compilers. Since this is built with vanilla HTML, CSS, and JS, you can run it instantly:

### Method 1: Double-click (Easiest)
Simply open the folder and double-click `index.html` to run it in your favorite browser.
*Note: PWA offline caching requires an HTTP server to activate, so use Method 2 to test the Service Worker.*

### Method 2: Python Local Server (Recommended)
Open a terminal in this directory and run:
```bash
python -m http.server 8000
```
Then, open your browser and navigate to `http://localhost:8000`.

---

## 📱 PWA Support (Install as an App)

This app is configured as a **Progressive Web App (PWA)**, meaning you and your retreat participants can install it directly onto your phones so that it acts and looks like a native app. It will also work **offline** once opened once (crucial if retreat venues have weak signals!).

### On iOS (Safari):
1. Navigate to the hosted URL in Safari.
2. Tap the **Share** button (box with an arrow pointing up) at the bottom.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add** in the top right.

### On Android (Chrome):
1. Navigate to the hosted URL in Chrome.
2. Tap the **three dots** in the top right corner.
3. Select **Install app** or **Add to Home screen**.
4. Confirm the installation.

---

## ☁️ How to Deploy (For Free)

To share this app with retreat participants, you can easily host it online using free static hosting platforms:

### 1. GitHub Pages (Highly Recommended)
1. Initialize a git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Create a new repository on GitHub and push the code.
3. Go to repository **Settings** -> **Pages**.
4. Under **Build and deployment**, set the Source to **Deploy from a branch** and select your main branch.
5. Click **Save**. Your site will be live at `https://<username>.github.io/<repo-name>/` in a few minutes!

### 2. Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts (takes less than 1 minute). Your app will be live immediately with a free SSL domain.

---

## 📊 Assessment & Scoring Design

- **Love Languages (30 items)**: The 5 categories (Words of Affirmation, Quality Time, Receiving Gifts, Acts of Service, Physical Touch) are tested against each other. Since there are 10 unique pairs, each pair is presented exactly 3 times (10 * 3 = 30), meaning each language category appears exactly 12 times in the options.
- **Apology Languages (20 items)**: The 5 categories (Expressing Regret, Accepting Responsibility, Making Restitution, Genuinely Repenting, Requesting Forgiveness) are compared. Each of the 10 unique pairs is presented exactly 2 times (10 * 2 = 20), meaning each category appears exactly 8 times.
- **Scoring**: The app sums selections for each letter, determines the dominant language, shows descriptions, and allows the participant to copy a formatted report with a breakdown of their scores to share or save.

---

## 📂 File Structure

* `index.html` - Core HTML skeleton containing all screen views (SPA).
* `style.css` - Custom design system, typography, glassmorphism cards, glowing buttons, and fluid mobile animations.
* `app.js` - Dynamic questions data, translation tables, scoring algorithms, and screen state manager.
* `manifest.json` - PWA manifest metadata.
* `sw.js` - Service Worker enabling local caching for offline use.
* `2026_connect_retreat.png` - Header banner.
* `icon-192.png` & `icon-512.png` - App logos for phone installs.
