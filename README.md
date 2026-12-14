# Bradley Minyata — Developer Portfolio

A responsive personal portfolio website and supporting project documentation for **Bradley Minyata**, a Computer Science student interested in full-stack development, mobile applications and IoT, with a growing interest in Artificial Intelligence.

## Portfolio website

The website is built with semantic HTML, custom CSS and vanilla JavaScript. It includes an introduction, skills, selected projects and contact information.

### Run locally

No package installation or build process is required.

1. Clone the repository:
   `git clone https://github.com/Bradeveloper-254/Brad_Portfolio.git`
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
   Alternatively, from the repository folder run `python -m http.server 8000`
   and open `http://localhost:8000` — serving over HTTP matches GitHub Pages behaviour
   (exact-case paths) better than opening the file directly.

### Deploy with GitHub Pages

The site is a static site at the repository root (`index.html`), so no build step is needed:

1. On GitHub, open **Settings → Pages** for this repository (repository owner action).
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **`development`** and folder **`/ (root)`**, then save.
4. GitHub publishes the site (usually at `https://bradeveloper-254.github.io/Brad_Portfolio/`).
   Wait for the green banner, then open the URL to verify.

> Note: publishing is switched on in repository Settings by the owner — it is not enabled
> by the code itself. After enabling Pages, update the Open Graph `og:url`/`og:image`
> values in `index.html` if a custom domain is ever used.

## Repository structure

```text
Brad_Portfolio/
├── assets/
│   ├── documents/
│   ├── icons/
│   └── images/
├── css/
│   ├── responsive.css
│   └── style.css
├── js/
│   └── script.js
├── projects/
├── day_1_planning/
├── day_2_project_documentation/
├── day_2_project_evidence/
├── day_4_ui_ux_design/
├── index.html
├── .gitignore
└── README.md
```

## Featured projects

- **SalamaSphere:** fully working wearable-to-mobile incident-reporting prototype — ESP32-S3 SOS wearable records audio locally, transfers it over BLE to the Flutter Android app, creates incidents in the Django backend (PostgreSQL), and sends automated calls/SMS with location links to consenting trusted contacts. [Backend/wearable](https://github.com/Bradeveloper-254/SalamaSphere) · [Flutter app](https://github.com/Bradeveloper-254/SalamaSphere_Flutter) · [Case study](projects/salamasphere.html)
- **Rongo Homes:** student accommodation web application for the Rongo University community, with student, owner/caretaker and administrator dashboards. [Source repository](https://github.com/Bradeveloper-254/rongo-homes) · [Case study](projects/rongo-homes.html)

Project case studies, architecture notes and evidence inventories are in `day_2_project_documentation/` and `day_2_project_evidence/`. Check each case study for current implementation status and items that still require verification.

The `day_2_project_evidence/` tree holds the real project evidence used by this website
(41 screenshots/photographs + 4 demonstration videos): SalamaSphere mobile-app screens and
ESP32-S3 wearable photos under `01_salamasphere/`, and Rongo Homes screenshots, dashboards
and walkthrough videos under `02_rongo_homes/`. Filenames are referenced exactly as stored
(including `propert_details2.jpg`); the file containing `&`
(`ble_connection&audiotransfer.mp4`) is linked with `%26` URL-encoding. Two SalamaSphere
videos are currently byte-identical copies — see the SalamaSphere evidence inventory.

## Technology areas

Python, Django, HTML, CSS, JavaScript, Flutter, Dart, C/C++ (ESP32), MySQL, PostgreSQL, MongoDB, Git and GitHub.

## Contact

- Email: [minyatabradley@gmail.com](mailto:minyatabradley@gmail.com)
- GitHub: [Bradeveloper-254](https://github.com/Bradeveloper-254)

## Development

The `development` branch is used for ongoing portfolio website work. The `main` branch is reserved for stable updates.

---

© Bradley Minyata. Built with HTML, CSS and JavaScript.
