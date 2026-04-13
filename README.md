# Workshop Booking — React UI/UX Redesign

A mobile-first React redesign of the workshop booking experience.

This submission keeps the original product intent intact: users can explore workshop types, submit a workshop request, track coordinator-side status, review instructor-side requests, and scan public statistics. The redesign focuses on readability, visual hierarchy, responsiveness, accessibility, and performance.

## What was redesigned

- A clearer landing section with immediate context and stronger call-to-action buttons
- A workshop catalog that is easier to scan on small screens
- A simplified booking form with a live request preview
- Separate coordinator and instructor dashboard areas
- Lightweight public statistics cards and charts that stay readable on mobile
- Better spacing, contrast, tap targets, and section separation throughout

## Tech stack

- React
- Vite
- Plain CSS

No UI libraries were used so the interface stays lightweight and easier to reason about.

## Setup instructions

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Design principles that guided the improvements

1. **Mobile-first hierarchy**  
   The old kind of workflow usually becomes hard to scan on phones because forms, tables, and status data compete for attention. I restructured the page into stacked cards, stronger headings, and chunked information blocks so users can understand the page in short vertical passes.

2. **Action visibility**  
   The main actions now appear close to the information they belong to. For example, coordinator actions sit near the booking form, while instructor actions sit inside the review queue cards.

3. **Progressive disclosure**  
   Instead of trying to show every detail at once, the redesign surfaces the most important information first: workshop type, date, institute, status, and next step.

4. **Low-friction interaction**  
   Filters, role switching, and live previews make the interface feel more responsive without introducing heavy dependencies.

## How responsiveness was ensured across devices

- The layout is designed mobile-first and expands into multi-column grids only when screen width allows it.
- Buttons and chips become full-width on narrow screens for easier tapping.
- Cards replace dense desktop-like layouts.
- Forms use larger inputs and comfortable spacing.
- Statistics are shown using compact bars and a CSS donut instead of image-heavy charts.

## Trade-offs made between design and performance

- I avoided large charting or animation libraries and used CSS-based visuals instead.
- I did not add complex routing because the task is about improving the experience, not increasing application complexity.
- The redesign prefers a small set of reusable patterns instead of many unique visual components, which keeps the interface more maintainable.

## Most challenging part and approach

The main challenge was translating a workflow-heavy booking portal into a cleaner mobile experience without removing the original product structure. The solution was to identify the core tasks first — discover workshops, propose one, review status, and inspect stats — then redesign each of those tasks around simple, focused cards rather than a dense page.

## Before and after showcase

### Before

The “before” mock below represents the typical problems of a minimal desktop-first interface when viewed on a small screen: cramped header, low hierarchy, dense cards, weak spacing, and unclear calls to action.

![Before mock](./screenshots/before-mobile.png)

### After

The redesign uses larger touch targets, grouped sections, a stronger hero area, and cleaner cards for coordinator and instructor workflows.

![After mobile redesign](./screenshots/after-mobile.png)

![After dashboard redesign](./screenshots/after-dashboard.png)

## Notes

- This submission is intentionally frontend-focused because the screening brief asks for UI/UX enhancement using React.
- The design is structured so it can be connected to the existing backend data model later without changing the main UI patterns.
