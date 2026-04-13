```markdown
# SophiPass - Key Generator

> Cryptographic integrity built with Modern Software Engineering

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-PWA-E34F26?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-MD3-1572B6?style=for-the-badge&logo=css3)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

> **"A strong password is not the result of chance, but of rigorous engineering."**

SophiPass is an offline-first, open-source Password Generator. Designed for those who demand maximum local security, focusing on strict validations (anti-dictionary, anti-sequences) and a refined interface built with Vanilla JavaScript using advanced Design Patterns, SOLID, and MVC architecture.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Domain Components](#-domain-components)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Interface](#-interface-front-end)
- [Deployment](#-deployment)
- [Development](#-development)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

Developing a front-end application does not mean abandoning advanced Software Architecture practices. **SophiPass** is an excellent case study in scalable architecture and purposeful *over-engineering*, elevating a simple utility (a local key generator) into a componentized, reactive, and completely offline client-side system.

The tool is governed by mathematical rigor: weak sequences are not superficially rejected; instead, intelligent algorithms built on *Strategy* and *Factory* patterns prevent the generation of logical strings (e.g., "123", "abc"), repeating characters, or common dictionary collisions by design. Powered by true entropy anchoring via the robust Web Crypto API (`window.crypto.getRandomValues`) and logical bias mitigation algorithms (*Rejection Sampling*), the legacy pseudo-random mechanism (`Math.random`) is entirely discarded.

To complete the experience, the ecosystem boasts authentic **Material Design 3**, hand-coded in pure CSS (zero coupling to strict third-party libraries), providing instant persistence for encrypted history and seamless global language transitions.

### 🌟 Key Core Capabilities

- 🛡️ **Extensible Generation Engine:** The architecture supports infinite mathematical variations, implementing everything from strict random generation to _Passphrase_ modeling (where logical sets are assembled from words and verbs).
- 🧩 **Reactive Architecture (MVC + Observer Pattern):** The Front-end rests perfectly decoupled across interface-agnostic Models, Views focused on pure DOM `data-bindings`, and Controllers grouped to divert specific workflows (Password Operations vs Preference Mutations).
- 💾 **Smart History & Serialization:** The system strictly persists an armored, asynchronous historical mesh (up to 10 instances) under LocalStorage using robust `try/catch` wrappers, isolating data from external back-ends within a native Singleton structure.
- 📱 **Progressive Web App (PWA):** Clean and flexible Mobile installation using an Offline-first approach, ensuring offline immutability managed by the static caching routines of `service-worker.js`.
- 🌐 **Native Async i18n Mechanism:** Transparent support via local `Fetch API` requests to inject JSONs (`pt-BR`, `en-US`, `es`, `fr`, `de`) into `[data-i18n]` tags, seamlessly re-hydrating the entire UI hierarchy asynchronously.
- 🎨 **Customizable Material Design:** Decoupled root CSS Variables matched with media query listeners and panel controls, enabling a fluid Dark/Light mode with a dynamic interactive color matrices.

---

## 🧩 Domain Components

SophiPass deviates from conventional front-end utilities by shattering massive conceptual couplings. Here is an interactive deep-dive into the modules located in `/src`:

### 🎲 Cryptographic Engines & Strategies (Patterns / Strategy)
Represents the dense algorithmic layer, ensuring mathematical isolation between "Requirement Decision" and "Strict Character Forging".

**Capabilities:**
- **`PasswordGeneratorService`:** A powerful passive **Factory Method** that intercepts system demands and dynamically selects the sub-strategy for forging a new key.
- **`RandomStrategy` & `PassphraseStrategy`:** Standardized autonomous algorithms (*Strategy Pattern*). Designed completely decoupled from the View, facilitating future implementations or unit testing with _Jest_.
- **`CryptoHelper` & `ValidationService`:** Injectable support classes delegating vital Modulo Bias correction (*Rejection Sampling* over `window.crypto` matrices) and lightning-fast Boolean checks in `O(N)` that halt sequential collisions.

### 🗄️ State & Serialization Mesh (Model & Storage)
Responsible for bottling the living instance of strict rules before they flow to the UI. Every mutation occurs and is filtered here.

**Capabilities:**
- **`AppStateModel` & `HistoryModel`:** Entities strictly disconnected from the DOM. They memorize length preferences, algorithm toggles, and timestamped password logs, closely guarded by the try/catch wrapper `StorageHelper`.
- **`EventEmitter` (Observer Pattern):** Models extend a central radio transmitter. Any bit oscillation (like a visual change) is announced via `emit()`, forcing the decoupled Views to immediately reflect the final state. There are never _Spaghetti_ mutations linking an event directly to the DOM output.

### 🧠 Orchestrators & Ancillary Services (Controllers / Services)
The core intelligent wiring of the App. It absorbs the demands fueled by screen buttons to safely funnel them to the pyramid's base.

**Capabilities:**
- **`PasswordController` & `SettingsController`:** Expressive traffic dilution. They control distinct focuses (Sliders vs Copy-Paste Navigators).
- **`I18nService`, `ClipboardService`, `ThemeService`:** Strictly functional microservices; `ClipboardService` provides robust fail-safes to the modern clipboard API using *ExecCommands*. `I18nService` encapsulates raw cross-locale navigation logic, consuming raw language `.json` Promises without freezing the `main thread`.

### 🎨 Agnostic Visualization (Views)
The exposure membrane. The local scope limits itself entirely to surgeon-like listening and calling of the rendered document layer.

**Capabilities:**
- **`View` & `I18nView`:** Transcends the clustered noise of raw `.querySelector`. They expose clean utility methods (e.g., `.renderPassword(...)` or `.updateI18nNode()`), rendering End-To-End testing a stress-free experience under the strict control of the Controller Orchestrator.

---

## 🏗️ Architecture

### System Flow (MVC & Observers)

```mermaid
graph TD
    A[View / UI Elements] -->|Event Bindings| B(Controllers)
    B -->|Triggers Async| D[Services: Lightweight Traffic]
    B -->|Mutations Request| C{App State Model}
    C -->|Instantiates| E(Password Factory & Strategies)
    E -->|Generates True Entropy| F[CryptoHelper / Web Crypto API]
    E -->|O/N Verification Lock| G[ValidationService Anti-Dictionaries]
    C -->|Broadcasts LocalStorage| H(HistoryModel)
    C -->|Observer Sync / EventEmitter| A
```

### Technology Stack & Native Primitives

| Layer / Component | Technology | Purpose & Advantages |
|------------|------------|------------|
| **Logical Core** | Vanilla JavaScript (ES6+) | Maximum flexibility with ES Modules. Removes bulky Bundlers and NodeJS dependencies from the frontend. |
| **Rendering & Aesthetics** | HTML5 + CSS3 Variables | Autonomous Material Design 3 layout using custom variables. Replaces rigid boundaries of Tailwind or Bootstrap. |
| **Resilience & Mobility** | PWA APIs (Service Worker/Manifest) | Grants Offline-first caching logic and universal mobile scalability as a native-view local app. |
| **Structural Patterns** | SOLID, MVC, GoF Patterns | Enforces sharp separation, modularity, and testability avoiding dangerous UI code reinjections. |
| **Crypto & State** | `window.crypto` & LocalStorage API | *Math.random*-free cryptographic key manufacturing alongside the clean log persistence capability. |

### Project Structure Breakdown

Precise modular navigability for immediate maintenance:

```text
SophiPass/
├── .gitignore                 # Excluded environments and cache
├── LICENSE                    # MIT Open-Source Certification
├── README.md                  # Master Repository Documentation
├── index.html                 # Entry point, pure MD3 GUI Interface
├── manifest.json              # Dynamic PWA configurations
├── service-worker.js          # Static Cache Background Operator
├── assets/
│   ├── icons/                 # Responsive Offline Resolvers (Manifest Icons)
│   └── styles/
│       ├── main.css           # Root configuration, Dark/Light mode tokens (CSS :root)
│       └── components.css     # Atomic UI (MD3 Cards, Sliders, Dropdowns, Switches)
├── src/
│   ├── main.js                # Root Bootstrap Module routing the initial Controllers
│   ├── model/                 # State-Reactive Entities (AppStateModel & HistoryModel)
│   ├── view/                  # Passive Elements reflecting the DOM structure
│   ├── controller/            # Event Traffic Distributors handling external interactions
│   ├── services/              # Microservices (Clipboard, Theme, PasswordGenerator)
│   ├── patterns/              # GoF Implementations (Singleton, Observer, Strategy)
│   ├── utils/                 # Enclosed Wrappers (DOM, Safe Storage, Crypto Random)
│   └── i18n/
│       ├── locales/           # Raw Async language JSON files
│       └── index.js           # Multi-language exporting Orchestrator instance
└── tests/                     # Agnostic base directory for independent Jest/Vitest setups
```

---

## 🚀 Getting Started

### Prerequisites

- Any modern browser (Chrome, Edge, Safari, Firefox).
- (Optional but heavily recommended) A basic local server utility like Visual Studio Code's "Live Server" to correctly run HTTP fetching operations. Browsers usually block asynchronous JSON `.fetch()` requests over local `file://` protocols due to Cross-Origin Resource Sharing (CORS) rules.

### Installation

```bash
git clone https://github.com/your-username/SophiPass.git
cd SophiPass
```

Running temporarily via any Node.js environment server:
```bash
npx serve .
```

Access the displayed local tunnel and enjoy the offline-ready, fully uncoupled password matrix.

---

## 🎨 Interface (Front-End)

Conceptualized fully under the purist metrics inspired by Material Design 3 (Material You) avoiding bloated CSS frameworks resulting in unparalleled render performance. Fluid and dynamic iterations for Copy-to-Clipboard logic leveraging asynchronous snackbars ensuring no UI threads are congested.

---

## 🐳 Deployment

Because this is a **Static / Offline S.P.A.**, it is natively structured for immediate free hosting zero-config deployments:

```bash
# Out of the box compatible with:
# - GitHub Pages
# - Vercel
# - Netlify
# - Cloudflare Pages
```

---

## 🛠️ Development

This application operates as Vanilla ES6+ without native compilation steps, hence the lacking of a rigorous static `package.json` at this production stage.

For custom testing logic, test environments can be freely plugged in:

```bash
# 1. Initialize Node environment
npm init -y

# 2. Install suggested mock suite (Jest)
npm install --save-dev jest

# 3. Target local directory scripts inside tests/
npx jest
```

---

## 🗺️ Roadmap

### ✅ Completed
- [x] Object-Oriented Component Architecture & ES Modules Migration (Shattered monolithic HTML scope).
- [x] Mathematical safe constraint matrix rules enforcing logic isolation.
- [x] Full Progressive Web App (PWA) installation routines.

### 🚧 WIP
- [ ] End-to-end integration mapping logic over `tests/generator.test.js` using TDD patterns.
- [ ] Expand Dictionary mappings inside raw JSON boundaries for advanced *Passphrase* dictionaries.

---

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/SophiPassFeature`)
3. Commit your Changes (`git commit -m 'Added support to custom MD3 components'`)
4. Push to the Branch (`git push origin feature/SophiPassFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Built with ❤️ by Developer Kalyel N Laurindo**
```
