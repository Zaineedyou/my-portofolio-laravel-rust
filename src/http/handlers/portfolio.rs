use laravel::inertia::{self, Page, props};
use serde_json::json;

pub async fn show() -> Page {
    inertia::render(
        "Portfolio",
        props! {
            portfolio => json!({
                "name": "Zaineedyou",
                "initials": "Zaineedyou",
                "url": "https://zaineedyou.my.id",
                "location": "Indonesia",
                "locationLink": "https://www.google.com/maps/place/Indonesia",
                "description": "Software Architect & AI-Assisted Software Engineer",
                "summary": "I design and ship durable software across AI-assisted automation, backend systems, developer tools, and constrained-device experiences. I work primarily from Android using Termux, turning tight constraints into clearer architecture and practical products.",
                "avatarUrl": "/hero-character.png",
                "skills": [
                    { "name": "Go" },
                    { "name": "Rust" },
                    { "name": "JavaScript" },
                    { "name": "Kotlin" },
                    { "name": "C++" },
                    { "name": "Node.js" },
                    { "name": "Assembly" }
                ],
                "contact": {
                    "email": "",
                    "tel": "",
                    "social": {
                        "GitHub": {
                            "name": "GitHub",
                            "url": "https://github.com/Zaineedyou"
                        },
                        "Discord": {
                            "name": "Discord",
                            "url": "https://discord.com/users/1133016364857180301"
                        },
                        "Instagram": {
                            "name": "Instagram",
                            "url": "https://instagram.com/krebipeettiiii"
                        }
                    }
                },
                "projects": [
                    {
                        "title": "Bellatrix",
                        "href": "https://github.com/Zaineedyou/Bellatrix",
                        "dates": "2026",
                        "active": true,
                        "activeDevelopment": true,
                        "description": "An Android desktop launcher written in Kotlin, bringing floating windows, a taskbar, start menu, action center, and built-in workspace apps into one native shell, with customizable themes and an OWL widget engine.",
                        "technologies": ["Kotlin", "Android", "Desktop UI", "OWL"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/Bellatrix" }]
                    },
                    {
                        "title": "CaineASM-Library",
                        "href": "https://github.com/Zaineedyou/CaineASM-Library",
                        "dates": "2026",
                        "active": true,
                        "description": "A reusable Discord bot library written in x86-64 NASM for C and assembly applications, with a manually implemented Gateway v10 WebSocket client, heartbeat and automatic resume/reconnect, REST helpers, message and event callbacks, and mock-backed end-to-end tests.",
                        "technologies": ["x86-64 Assembly", "C", "Discord", "NASM"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/CaineASM-Library" }]
                    },
                    {
                        "title": "CaineASM Lite",
                        "href": "https://github.com/Zaineedyou/CaineASM-Lite",
                        "dates": "2026",
                        "active": true,
                        "description": "A Discord AI bot in x86-64 NASM with a hand-written RFC 6455 WebSocket client, Groq chat and image analysis, per-user per-channel conversation history, and server-level settings.",
                        "technologies": ["x86-64 Assembly", "Discord", "WebSocket", "Groq AI"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/CaineASM-Lite" }]
                    },
                    {
                        "title": "CaineASM",
                        "href": "https://github.com/Zaineedyou/CaineASM",
                        "dates": "2026",
                        "active": true,
                        "description": "A low-level Discord bot built primarily in x86-64 assembly, with C adapters for secure transport, Discord Gateway and REST integration, Groq AI, moderation, attachments, vision payloads, persistence, and vector-tested subsystems.",
                        "technologies": ["x86-64 Assembly", "C", "Discord", "Groq AI"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/CaineASM" }]
                    },
                    {
                        "title": "Claudia Ó Loki",
                        "href": "https://panelbot.zaineedyou.my.id",
                        "dates": "2026",
                        "active": true,
                        "description": "A Go-based WhatsApp AI bot with per-chat PostgreSQL memory, Groq model switching, QR and phone pairing, and a secure admin dashboard for channel history, access roles, rate limits, and broadcasts.",
                        "technologies": ["Go", "WhatsApp", "Groq", "PostgreSQL"],
                        "links": [
                            { "type": "Live Site", "href": "https://panelbot.zaineedyou.my.id" },
                            { "type": "Source", "href": "https://github.com/Zaineedyou/claudia-oz-loki" }
                        ]
                    },
                    {
                        "title": "CaineGO",
                        "href": "https://github.com/Zaineedyou/CaineGO",
                        "dates": "2026",
                        "active": true,
                        "description": "A production-ready Go Discord bot powered by Groq AI, combining multi-model chat and image analysis with conversational memory, moderation, leveling, AFK, welcome, and server administration tools.",
                        "technologies": ["Go", "Discord", "Groq API"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/CaineGO" }]
                    },
                    {
                        "title": "ClaudiaRPC-Rust",
                        "href": "https://github.com/Zaineedyou/ClaudiaRPC-Rust",
                        "dates": "2026",
                        "active": true,
                        "description": "A self-hosted Rust web application for custom Discord Rich Presence through Gateway v10, with an Axum/Tokio backend, live browser preview, profile persistence, image hosting, REST APIs, and automatic reconnects.",
                        "technologies": ["Rust", "Discord RPC", "WebUI"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/ClaudiaRPC-Rust" }]
                    },
                    {
                        "title": "Valtique",
                        "href": "https://github.com/Zaineedyou/Valtique",
                        "dates": "2026",
                        "active": true,
                        "description": "A mobile-first CRT/VHS post-processing shaderpack for Iris, combining letterbox framing, tube curvature, analog signal instability, phosphor persistence, and a low-end-friendly Potato Mode without compute shaders.",
                        "technologies": ["GLSL", "Iris", "Minecraft", "Mobile Graphics"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/Valtique" }]
                    },
                    {
                        "title": "Val0x2F",
                        "href": "https://github.com/Zaineedyou/Val0x2F",
                        "dates": "2026",
                        "active": true,
                        "description": "A client-side Fabric optimization foundation for constrained devices: persistent low-allocation chunk caching, bounded background work, batched I/O, memory-aware data paths, and an FPS-aware cache governor.",
                        "technologies": ["Java", "Fabric", "Minecraft", "Performance"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/Val0x2F" }]
                    },
                    {
                        "title": "val0x07",
                        "href": "https://github.com/Zaineedyou/val0x07",
                        "dates": "2026",
                        "active": true,
                        "description": "A client-side Fabric addon for Simple Voice Chat that applies reusable PCM effects to outgoing microphone audio through the official API, with War Radio, Female Voice, and customizable low-CPU DSP presets.",
                        "technologies": ["Java", "Fabric", "Audio DSP", "Minecraft"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/val0x07" }]
                    },
                    {
                        "title": "ValAuth",
                        "href": "https://github.com/Zaineedyou/ValAuth",
                        "dates": "2026",
                        "active": true,
                        "description": "A secure Fabric 26.2 authentication mod with Argon2id hashing, per-password salts, server-side pepper, bcrypt-to-Argon2id upgrades, sessions, TOTP, passkeys, abuse limits, and SQLite or external database storage.",
                        "technologies": ["Java", "Fabric", "Argon2id", "Security"],
                        "links": [{ "type": "Source", "href": "https://github.com/Zaineedyou/ValAuth" }]
                    }
                ]
            }),
            fieldNotes => json!({
                "quote": "Efficiency is not just about speed; it is the elegant removal of the unnecessary.",
                "points": [
                    {
                        "title": "Make the failure legible.",
                        "description": "If the system cannot tell you exactly why it failed, it has not truly succeeded."
                    },
                    {
                        "title": "Prefer durable over impressive.",
                        "description": "Good software keeps its promises after the novelty wears off."
                    },
                    {
                        "title": "Fuck You, Human Rights Violator",
                        "description": "Power will never shield you from accountability. To Prabowo, know this: every voice you silence and every life you break will be remembered. We will not be quiet, and we will not forget."
                    }
                ]
            })
        },
    )
}
