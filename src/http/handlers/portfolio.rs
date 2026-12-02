use laravel::view::{View, view};
use serde::Serialize;
use serde_json::to_string;

use crate::data::{lyrics, portfolio};

#[derive(Serialize)]
struct PageData<'a> {
    portfolio: &'a portfolio::PortfolioData,
    field_notes: &'a portfolio::FieldNotes,
    lyrics: &'a [lyrics::LyricCue],
    portfolio_json: String,
    field_notes_json: String,
    lyrics_json: String,
    css: &'static str,
    js: &'static str,
    year: i32,
}

pub async fn show() -> View {
    let portfolio = portfolio::portfolio();
    let field_notes = portfolio::field_notes();
    let lyrics = lyrics::number_one_lyrics();
    let portfolio_json = to_string(&portfolio).unwrap_or_else(|_| "null".to_string());
    let field_notes_json = to_string(&field_notes).unwrap_or_else(|_| "null".to_string());
    let lyrics_json = to_string(&lyrics).unwrap_or_else(|_| "[]".to_string());
    let css = include_str!(concat!(env!("CARGO_MANIFEST_DIR"), "/resources/css/app.css"));
    let js = include_str!(concat!(env!("CARGO_MANIFEST_DIR"), "/resources/js/app.js"));
    let year = 2026;
    view("portfolio", PageData { portfolio: &portfolio, field_notes: &field_notes, lyrics: &lyrics, portfolio_json, field_notes_json, lyrics_json, css, js, year })
}
