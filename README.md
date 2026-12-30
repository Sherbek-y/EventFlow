# EventFlow Analytics Dashboard

A real-time analytics dashboard for event organizers, built with React. This application provides at-a-glance metrics and visualizations for session attendance, popularity trends, and speaker performance. Developed as the capstone project for the JavaScript Professional Certificate program.

---

## Demo

![EventFlow Demo](assets/eventflow-demo.gif)

*Interactive walkthrough showing dashboard metrics, view switching, and live filtering at `http://localhost:3000`.*

---

## Screenshots

<details>
<summary>Click to view application screenshots</summary>

### Dashboard View
![Dashboard View](assets/dashboard-view.png)

### List View
![List View](assets/list-view.png)

### Mobile Responsive
![Mobile Responsive](assets/mobile-view.png)

</details>

---

## Key Features

- **Interactive Dashboard:** Dynamic dashboard view with real-time metrics including total attendance, popular sessions, and speaker analytics.
- **Data Visualization:** Uses `recharts` to render session popularity bar charts, attendance trend lines, and speaker performance metrics.
- **Smart Filtering:** Search by session title or speaker, filter by attendance thresholds, and announce updates with live regions.
- **Performance Optimized:** Memoized derived lists/metrics with `useMemo`, removed production diagnostic logs, and cleaned up `useEffect` listeners/timers.
- **Accessible UI:** Keyboard navigation, ARIA attributes, and high-contrast support.

---

## Technology Stack

### Frontend
- **React 18** — Component-based UI library
- **React Hooks** — `useState`, `useMemo`, `useEffect`
- **Recharts** — Data visualization library
- **CSS3** — CSS Grid, Flexbox, and responsive styling
- **JavaScript (ES6+)**

### Tooling & Monitoring
- **Create React App** — Build toolchain
- **VS Code** & **Chrome DevTools** — Development and performance profiling
- **Git / GitHub** — Version control and branching workflow

---

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- `npm` or `yarn`
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Sherbek-y/EventFlow.git](https://github.com/Sherbek-y/EventFlow.git)
   cd EventFlow
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The application runs at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Start the development server |
| `npm test` | Run the test suite |
| `npm run build` | Build the production bundle |

---

## Project Structure

```text
eventflow-dashboard/
├── assets/
│   ├── dashboard-view.png
│   ├── list-view.png
│   ├── mobile-view.png
│   └── eventflow-demo.gif
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── SessionList.js
│   │   ├── SessionCard.js
│   │   ├── MetricsDisplay.js
│   │   └── AttendanceChart.js
│   ├── data/
│   │   └── mockData.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── README.md
├── PERFORMANCE.md
├── CASE_STUDY.md
└── package.json
```

---

## Documentation

- **Performance Report** (`PERFORMANCE.md`) — Profiling baselines, `useMemo` refactoring, and cleanup notes
- **Technical Case Study** (`CASE_STUDY.md`) — Architecture decisions and lessons learned
- **API Reference** — Component props and attendance update flow
- **Contributing Guide** — Branching and pull request expectations

---

## Contributing

Contributions are welcome. Please open an issue to discuss major changes before submitting a pull request.

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

## Author

**Sherbek Yo'ldashev**

- GitHub: `https://github.com/Sherbek-y`
- LinkedIn: `https://www.linkedin.com/in/sherbek-yoldashev`

---

## Acknowledgments

- Microsoft Learn for the JavaScript Professional Certificate curriculum
- Instructors, mentors, and the open-source community