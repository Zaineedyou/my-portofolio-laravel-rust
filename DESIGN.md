# Portfolio design direction

## Design read

Developer portfolio for readers who want to inspect Zaineedyou's software, tools, and point of view. The site is served by Laravel Rust, with content and templates rendered on the Rust side.

## Dials

- `DESIGN_VARIANCE`: 8
- `MOTION_INTENSITY`: 5
- `VISUAL_DENSITY`: 4

## Visual decisions

Claudia Marker handles headlines; Claudia Tag is used for labels and longer authored project, About, and field-note copy. Both font files are self-hosted in `public/fonts/`. White paper (`#ffffff`), black ink, and the exact sampled image accent (`#bd8668`, RGB 189, 134, 104) carry the visual identity alongside the print dots and the reference's quiet hero swoosh.

Cards use a 28px radius and the portfolio's hard offset shadow. The Working Principle quote is a full-width landscape card with its label set beside the quote. Below it, notes `01` and `02` stack in the left column while the political criticism is the dark note `03` in the right column, without an extra eyebrow; mobile stacks them in source order.

The initial loading screen follows Claudia Ó Loki's boot card, swoosh, outlined wordmark, rounded percentage bar, and fade-out. The centered `Zaineedyou` wordmark is sized to stay inside the card. The progress and closing transition complete a four-second sequence; the bar remains smooth with reduced motion enabled.

Category filters, keyboard feedback, restrained hero motion, reduced-motion support, and mobile reflow remain.

## Content constraints

Project, technology, contact, summary, and field-note data remain the same content. The visual layer must not invent project claims, statistics, testimonials, links, or replacement political copy.

## For Mom

The `#for-mom` route adds a quiet page using the same paper, Claudia fonts, sampled image accent, rounded corners, and visible offset shadows. Word-level timestamps come from the audio asset in `public/audio/Number One For Me-Maher Zain.ogg`. Play, pause, seek, the progress bar, and lyric highlighting share the same audio clock. The provided poem remains in its own rounded card.
