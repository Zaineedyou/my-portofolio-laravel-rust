# Zaineedyou | Personal Archive

A personal software portfolio showing projects, field notes, and the Android-based workbench behind them. This is not a recruiter landing page or a client pitch deck.

## Stack

[Laravel Rust](https://laravel.com/rust) serves the full application. Portfolio content, templates, and page rendering are handled in Rust with MiniJinja views; CSS and a small vanilla JS file provide the existing visual treatment and interactive behavior.

## Run locally

You'll need Rust.

```bash
cargo run
```

Open the address printed by the Laravel Rust server.

## Production build

```bash
cargo build --release
./target/release/my-portofolio
```

## Content source

Portfolio content lives in Rust under `src/data/`. Templates live in `resources/views/`, styles in `resources/css/app.css`, and client behavior in `resources/js/app.js`.
