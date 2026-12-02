use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
pub struct ProjectLink {
    pub r#type: String,
    pub href: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct Project {
    pub title: String,
    pub href: String,
    pub dates: String,
    pub active: bool,
    #[serde(rename = "activeDevelopment", skip_serializing_if = "Option::is_none")]
    pub active_development: Option<bool>,
    pub description: String,
    pub technologies: Vec<String>,
    pub links: Vec<ProjectLink>,
}

#[derive(Debug, Clone, Serialize)]
pub struct Skill {
    pub name: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct SocialLink {
    pub name: String,
    pub url: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct Social {
    #[serde(rename = "GitHub")]
    pub github: SocialLink,
    #[serde(rename = "Discord")]
    pub discord: SocialLink,
    #[serde(rename = "Instagram")]
    pub instagram: SocialLink,
}

#[derive(Debug, Clone, Serialize)]
pub struct Contact {
    pub email: String,
    pub tel: String,
    pub social: Social,
}

#[derive(Debug, Clone, Serialize)]
pub struct PortfolioData {
    pub name: String,
    pub initials: String,
    pub url: String,
    pub location: String,
    #[serde(rename = "locationLink")]
    pub location_link: String,
    pub description: String,
    pub summary: String,
    #[serde(rename = "avatarUrl")]
    pub avatar_url: String,
    pub skills: Vec<Skill>,
    pub contact: Contact,
    pub projects: Vec<Project>,
}

#[derive(Debug, Clone, Serialize)]
pub struct FieldNotePoint {
    pub title: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct FieldNotes {
    pub quote: String,
    pub points: Vec<FieldNotePoint>,
}

fn s(v: &str) -> String { v.to_string() }
fn link(t: &str, href: &str) -> ProjectLink { ProjectLink { r#type: s(t), href: s(href) } }
fn skill(name: &str) -> Skill { Skill { name: s(name) } }
fn project(title:&str, href:&str, dates:&str, active:bool, active_development:bool, description:&str, technologies:&[&str], links:Vec<ProjectLink>) -> Project {
    Project { title:s(title), href:s(href), dates:s(dates), active, active_development: if active_development {Some(true)} else {None}, description:s(description), technologies: technologies.iter().map(|t| s(t)).collect(), links }
}

pub fn portfolio() -> PortfolioData {
    PortfolioData {
        name: s("Zaineedyou"),
        initials: s("Zaineedyou"),
        url: s("https://zaineedyou.my.id"),
        location: s("Indonesia"),
        location_link: s("https://www.google.com/maps/place/Indonesia"),
        description: s("Software Architect & AI-Assisted Software Engineer"),
        summary: s("I design and ship durable software across AI-assisted automation, backend systems, developer tools, and constrained-device experiences. I work primarily from Android using Termux, turning tight constraints into clearer architecture and practical products."),
        avatar_url: s("/hero-character.png"),
        skills: vec![skill("Go"),skill("Rust"),skill("JavaScript"),skill("Kotlin"),skill("C++"),skill("Node.js"),skill("Assembly")],
        contact: Contact {
            email: s(""), tel: s(""),
            social: Social {
                github: SocialLink { name: s("GitHub"), url: s("https://github.com/Zaineedyou") },
                discord: SocialLink { name: s("Discord"), url: s("https://discord.com/users/1133016364857180301") },
                instagram: SocialLink { name: s("Instagram"), url: s("https://instagram.com/krebipeettiiii") },
            },
        },
        projects: vec![
            project("Bellatrix","https://github.com/Zaineedyou/Bellatrix","2026",true,true,"An Android desktop launcher written in Kotlin, bringing floating windows, a taskbar, start menu, action center, and built-in workspace apps into one native shell, with customizable themes and an OWL widget engine.", &["Kotlin","Android","Desktop UI","OWL"], vec![link("Source","https://github.com/Zaineedyou/Bellatrix")]),
            project("CaineASM-Library","https://github.com/Zaineedyou/CaineASM-Library","2026",true,false,"A reusable Discord bot library written in x86-64 NASM for C and assembly applications, with a manually implemented Gateway v10 WebSocket client, heartbeat and automatic resume/reconnect, REST helpers, message and event callbacks, and mock-backed end-to-end tests.", &["x86-64 Assembly","C","Discord","NASM"], vec![link("Source","https://github.com/Zaineedyou/CaineASM-Library")]),
            project("CaineASM Lite","https://github.com/Zaineedyou/CaineASM-Lite","2026",true,false,"A Discord AI bot in x86-64 NASM with a hand-written RFC 6455 WebSocket client, Groq chat and image analysis, per-user per-channel conversation history, and server-level settings.", &["x86-64 Assembly","Discord","WebSocket","Groq AI"], vec![link("Source","https://github.com/Zaineedyou/CaineASM-Lite")]),
            project("CaineASM","https://github.com/Zaineedyou/CaineASM","2026",true,false,"A low-level Discord bot built primarily in x86-64 assembly, with C adapters for secure transport, Discord Gateway and REST integration, Groq AI, moderation, attachments, vision payloads, persistence, and vector-tested subsystems.", &["x86-64 Assembly","C","Discord","Groq AI"], vec![link("Source","https://github.com/Zaineedyou/CaineASM")]),
            project("Claudia Ó Loki","https://panelbot.zaineedyou.my.id","2026",true,false,"A Go-based WhatsApp AI bot with per-chat PostgreSQL memory, Groq model switching, QR and phone pairing, and a secure admin dashboard for channel history, access roles, rate limits, and broadcasts.", &["Go","WhatsApp","Groq","PostgreSQL"], vec![link("Live Site","https://panelbot.zaineedyou.my.id"), link("Source","https://github.com/Zaineedyou/claudia-oz-loki")]),
            project("CaineGO","https://github.com/Zaineedyou/CaineGO","2026",true,false,"A production-ready Go Discord bot powered by Groq AI, combining multi-model chat and image analysis with conversational memory, moderation, leveling, AFK, welcome, and server administration tools.", &["Go","Discord","Groq API"], vec![link("Source","https://github.com/Zaineedyou/CaineGO")]),
            project("ClaudiaRPC-Rust","https://github.com/Zaineedyou/ClaudiaRPC-Rust","2026",true,false,"A self-hosted Rust web application for custom Discord Rich Presence through Gateway v10, with an Axum/Tokio backend, live browser preview, profile persistence, image hosting, REST APIs, and automatic reconnects.", &["Rust","Discord RPC","WebUI"], vec![link("Source","https://github.com/Zaineedyou/ClaudiaRPC-Rust")]),
            project("Valtique","https://github.com/Zaineedyou/Valtique","2026",true,false,"A mobile-first CRT/VHS post-processing shaderpack for Iris, combining letterbox framing, tube curvature, analog signal instability, phosphor persistence, and a low-end-friendly Potato Mode without compute shaders.", &["GLSL","Iris","Minecraft","Mobile Graphics"], vec![link("Source","https://github.com/Zaineedyou/Valtique")]),
            project("Val0x2F","https://github.com/Zaineedyou/Val0x2F","2026",true,false,"A client-side Fabric optimization foundation for constrained devices: persistent low-allocation chunk caching, bounded background work, batched I/O, memory-aware data paths, and an FPS-aware cache governor.", &["Java","Fabric","Minecraft","Performance"], vec![link("Source","https://github.com/Zaineedyou/Val0x2F")]),
            project("val0x07","https://github.com/Zaineedyou/val0x07","2026",true,false,"A client-side Fabric addon for Simple Voice Chat that applies reusable PCM effects to outgoing microphone audio through the official API, with War Radio, Female Voice, and customizable low-CPU DSP presets.", &["Java","Fabric","Audio DSP","Minecraft"], vec![link("Source","https://github.com/Zaineedyou/val0x07")]),
            project("ValAuth","https://github.com/Zaineedyou/ValAuth","2026",true,false,"A secure Fabric 26.2 authentication mod with Argon2id hashing, per-password salts, server-side pepper, bcrypt-to-Argon2id upgrades, sessions, TOTP, passkeys, abuse limits, and SQLite or external database storage.", &["Java","Fabric","Argon2id","Security"], vec![link("Source","https://github.com/Zaineedyou/ValAuth")]),
        ],
    }
}

pub fn field_notes() -> FieldNotes {
    FieldNotes {
        quote: s("Efficiency is not just about speed; it is the elegant removal of the unnecessary."),
        points: vec![
            FieldNotePoint { title: s("Make the failure legible."), description: s("If the system cannot tell you exactly why it failed, it has not truly succeeded.") },
            FieldNotePoint { title: s("Prefer durable over impressive."), description: s("Good software keeps its promises after the novelty wears off.") },
            FieldNotePoint { title: s("Fuck You, Human Rights Violator"), description: s("Power will never shield you from accountability. To Prabowo, know this: every voice you silence and every life you break will be remembered. We will not be quiet, and we will not forget.") },
        ],
    }
}
