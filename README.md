# GeoMap Surveys - Surveying & Land Mapping Firm Template

A professional, AEC-oriented, and precision-engineered commercial HTML5/CSS3 template tailored for geodetic surveying agencies, engineering consultants, developers, and geospatial firms.

## Project Structure & Features

```text
/surveying-land-mapping-firm/
│
├── index.html                   # Home page Option 1 (GPS Coordinate HUD + Core Cap)
├── home-2.html                  # Home page Option 2 (Split Screen + Timeline + Rates + Team)
├── services.html                # Services overview matrix (Hardware specs log)
├── service-details.html         # Custom sidebar navigation + general inquiry form
├── cadastral-surveys.html       # Retracements, subdivision plats, ALTA/NSPS details
├── topographic-surveys.html     # Terrain models (DTM), contour mapping profiling
├── engineering-surveys.html     # Construction staking layouts, deformation audits
├── portfolio.html               # Filterable projects and spatial deliverables grid
├── project-details.html         # Detailed case study challenge, solution, and logs
├── contact.html                 # Complete proposal quote submitter + interactive vector map HUD
├── login.html                   # Split-layout glassmorphic portal portal login
├── signup.html                  # Split-layout registration + organizational access roles selector
├── 404.html                     # Geodetic radar scan null coordinate location screen
│
├── assets/
│   ├── css/
│   │   ├── bootstrap.min.css    # Local Bootstrap 5 Grid layout elements
│   │   ├── style.css            # Base stylesheets, variables, typography, layouts, components
│   │   ├── dark.css             # Dark theme overrides (High-contrast, geodetic HUD accents)
│   │   └── animations.css       # Keyframes for radar rotate, sweeps, pin pulses
│   │
│   ├── js/
│   │   ├── theme-toggle.js      # Head script to prevent flash of light mode
│   │   ├── main.js              # Mob menu toggle, stickiness, filter buttons, accs, contacts validation
│   │   └── animations.js        # GSAP triggers and number-counters
│   │
│   └── images/                  # Curated high-res Unsplash geodetic & engineering imagery
```

## Technical Stack Details
* **Base Core**: HTML5 and CSS3 (custom CSS variables).
* **Grid Layout**: Bootstrap 5 (grid container elements only).
* **Animations**: GSAP (GreenSock Animation Platform) + keyframe transitions.
* **Theme Manager**: Custom double-state light/dark toggle saving preferences to `localStorage`. Runs pre-rendering in the head tag to prevent white-flash screens.

## Quick Start / Run Locally
No heavy bundlers are required. The template runs natively on any modern browser. To spin up a development web server:
1. Open the project root in a terminal.
2. Spin up a local server using a tool like Python or Node (e.g. `npx serve .` or `python -m http.server`).
3. Access the portal at `http://localhost:3000` or equivalent.
