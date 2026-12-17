# PassVault

A sleek, client-side password generator and strength analyzer built with React, Vite, and Tailwind CSS.

## Features

- **Customizable Length:** Generate passwords between 6 and 32 characters.
- **Character Controls:** Toggle uppercase (`A-Z`), lowercase (`a-z`), numbers (`0-9`), and symbols, plus an option to exclude ambiguous characters (`o`, `0`, `i`, `l`, `1`, etc.).
- **Real-Time Strength Meter:** Entropy-based strength indicator (*Weak*, *Medium*, *Strong*, *Ultimate*).
- **Quick Actions:** Show/hide password toggle, instant regeneration, and one-click clipboard copy.
- **Password History:** Saves the last 5 generated passwords locally in `localStorage` with quick copy and clear controls.

## Tech Stack

- React 19
- Vite
- Tailwind CSS v4

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```
