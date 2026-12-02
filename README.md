# Zaineedyou | Personal Archive

A personal software portfolio showing projects, field notes, and the Android-based workbench behind them. This is not a recruiter landing page or a client pitch deck.

## Stack

[Laravel Rust](https://laravel.com/rust) serves the app as a Rust backend with Inertia, while React + TypeScript + Vite build the frontend. The existing visual treatment, animated lyric player, and self-hosted Claudia fonts are preserved.

## Run locally

You'll need Rust, Node.js, and the Laravel CLI.

```bash
npm install
cp .env.example .env
laravel key:generate
npm run dev
```

The Vite dev server and Rust backend run together through `npm run dev`.

## Production build

```bash
npm run build
cargo build --release
./target/release/my-portofolio
```

## Content source

Portfolio content is provided by the Laravel Rust Inertia handler in `src/http/handlers/portfolio.rs` and rendered by `resources/js/pages/Portfolio.tsx`. Field notes and project data remain the same content.
