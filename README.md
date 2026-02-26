# DataViz Platform

A web-based data visualization platform that lets users upload datasets, explore them interactively, and build customizable dashboards with dynamic filters and chart configurations — no code required.

## Features

### Data Input
- **CSV & JSON upload** via drag-and-drop or file picker
- **Automatic column type detection** (numeric, categorical, date)
- **Sample datasets** included for quick exploration
- Error handling for malformed files

### Interactive Filtering
- **Numeric range** filters with dual-handle sliders
- **Category multi-select** filters with search
- **Date range** pickers
- **Full-text search** across all columns
- Filters combine with AND logic and trigger instant chart re-renders

### Chart Types
- Bar chart (with stacking)
- Line chart
- Pie chart (donut)
- Scatter plot
- Area chart (with stacking)
- Histogram

### Chart Configuration
- X/Y axis and aggregation selection (sum, average, count, min, max)
- Group-by support for categorical breakdowns
- Custom axis labels
- 8 color themes (default, ocean, sunset, forest, pastel, vibrant, monochrome, warm)
- Legend, gridlines, and stacked toggles
- Linear / logarithmic scale switching

### Dashboard
- Responsive grid layout (1–2 columns)
- Add, duplicate, and remove charts
- Collapsible sidebar with filters and data table preview

### Export & Persistence
- Export individual charts as PNG
- Export / import dashboard configuration as JSON

### Performance
- Debounced filter inputs
- Memoized data processing
- Paginated data table preview

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite |
| Charts | Recharts |
| State | Zustand |
| Styling | Tailwind CSS v4 |
| CSV Parsing | PapaParse |
| PNG Export | html-to-image |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── charts/          # Chart types, renderer, config panel, card wrapper
│   ├── data/            # File uploader, data preview table
│   ├── filters/         # Filter panel, numeric/category/date/search filters
│   └── layout/          # Header, Sidebar, Dashboard
├── hooks/               # useFilteredData, useDebounce
├── store/               # Zustand store (dataset, filters, charts)
├── utils/               # Column detection, data processing, aggregation,
│                        #   chart themes, sample data, export utilities
├── types.ts             # Shared TypeScript types
├── App.tsx              # Root component
└── main.tsx             # Entry point
```

## Usage

1. **Upload a dataset** — drop a CSV/JSON file or load a sample dataset
2. **Add filters** — click the + button in the Filters panel to filter by any column
3. **Add a chart** — click "Add Chart" and configure the chart type, axes, and aggregation
4. **Customize** — open chart settings to change colors, labels, scale, and grouping
5. **Export** — save individual charts as PNG or the full dashboard config as JSON
