# Phishing Detection & Security Awareness System

This project is an educational cyber-security simulation tool developed for viva and university demonstrations. It models legitimate and malicious browser interactions alongside a custom client-side Chrome Extension that performs security check diagnostics on website URLs.

---

## Project Structure

```text
Cyber-Phishing-Detection-System
│
├── safe-bank-site/                # Legitimate Mock Banking Portal (Port 3000)
│   ├── public/
│   │   ├── css/style.css         # Premium Light/Blue secure styling
│   │   └── js/login.js           # Password toggler script
│   ├── views/
│   │   ├── login.html            # Trustworthy credentials page
│   │   ├── dashboard.html        # Account details page
│   │   └── security-tips.html    # Client advisory recommendations
│   ├── server.js                 # Express server handling /login auth
│   └── package.json
│
├── phishing-demo-site/            # Malicious Portal Simulation (Port 4000)
│   ├── public/
│   │   └── css/style.css         # Warning/Threat branding stylesheet
│   ├── views/
│   │   ├── login.html            # Cloned banking page with urgent red flags
│   │   ├── warning.html          # Submissions landing alerting user of phish
│   │   └── awareness.html        # Side-by-Side comparison table matrix
│   ├── server.js                 # Express routing for security redirect
│   └── package.json
│
├── phishing-detector-extension/   # Defensive Browser Checker (Manifest V3)
│   ├── manifest.json             # Manifest specifications
│   ├── popup/
│   │   ├── popup.html            # Circular Gauge Dashboard UI
│   │   ├── popup.css             # Glassmorphism Dark mode theme
│   │   └── popup.js              # DOM rendering logic
│   ├── background/
│   │   └── service-worker.js     # Activation events logger
│   ├── content/
│   │   └── content.js            # Page console connector
│   ├── utils/
│   │   ├── securityChecks.js     # Modular check functions
│   │   ├── urlAnalyzer.js        # Address string parser
│   │   └── reportGenerator.js    # Risk points weighting equations
│   └── icons/
│       └── icon.png              # Security Shield Logo PNG Asset
│
└── README.md                     # Documentation & setup instructions
```

---

## Step-by-Step Running Guide

### 1. Pre-requisites

- Ensure [Node.js](https://nodejs.org/) (version 14+) is installed.

### 2. Initialize and Start Safe Bank Site (Port 3000)

```bash
cd safe-bank-site
npm install
npm start
```

- Navigate to `http://localhost:3000` in Chrome.
- **Demo Credentials:**
  - Username: `pujan`
  - Password: `123456`

### 3. Initialize and Start Phishing Demo Site (Port 4000)

```bash
# In a new terminal window
cd phishing-demo-site
npm install
npm start
```

- Navigate to `http://localhost:4000` in Chrome.
- Click **Verify Immediately** (No inputs are saved or transmitted). You will land on the educational warning page explaining the phishing tactics utilized.

---

## Chrome Extension Installation

1. Open Google Chrome.
2. In the address bar, type `chrome://extensions/` and hit Enter.
3. In the top-right corner, toggle **Developer mode** to `ON`.
4. In the top-left, click **Load unpacked**.
5. Select the folder named **`phishing-detector-extension`** from your workspace.
6. The extension is now active. Click the jigsaw puzzle icon in Chrome, locate **Phishing Detector**, and pin it to the toolbar.

---

## Heuristics & Risk Calculation Model

The extension checks the current tab URL and assigns weights based on structural anomalies:

| Heuristic Trigger            | Weight     | Diagnostic Description                                                             |
| :--------------------------- | :--------- | :--------------------------------------------------------------------------------- |
| **No HTTPS**           | `+25`    | Domain uses insecure`http://` instead of `https://`                            |
| **Raw IP Address**     | `+30`    | Hostname uses IP (e.g.`127.0.0.1`) instead of a readable domain                  |
| **URL Length**         | `+15`    | Total characters exceed`75` (common way to hide URLs)                            |
| **Excess Subdomains**  | `+20`    | More than 2 subdomains are chained (e.g.,`brand.auth.secure-page.com`)           |
| **Special Characters** | `+15`    | Domain contains`-` or `@` symbols (used for typosquatting)                     |
| **Threat Keywords**    | `+10/ea` | Contains banking threat keywords (e.g.,`login`, `verify`, `otp`, `secure`) |

### Risk Verdict Levels

- **`0 - 24`**: **SAFE** (Green dial, no threat detected)
- **`25 - 49`**: **SUSPICIOUS** (Orange dial, caution advised)
- **`50 - 100`**: **HIGH RISK** (Crimson dial, dangerous characteristics detected)

---

## Viva Presentation Tips

1. **Explain Heuristics**: Emphasize that the main innovation is the Chrome Extension's **Zero-Hour Defensive Check**. It doesn't rely on blacklists; it uses static code heuristics to inspect URLs instantly, making it highly effective against newly created pages.
2. **Demonstrate Port Divergence**: Open the Safe Banking Portal (`localhost:3000`) and the Phishing Portal (`localhost:4000`) side-by-side. Load the extension on both to show how it detects HTTP anomalies and keyword presence to flag Port 4000 as `HIGH RISK` while indicating warnings on local connections.
3. **Point out Red Flags**: Highlight the educational features (banners, tables, flags) to show that the system aims to improve cybersecurity awareness alongside automated detection.
