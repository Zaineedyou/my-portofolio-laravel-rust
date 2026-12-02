use laravel::prelude::*;

use crate::http::handlers::portfolio;

pub fn routes(route: &mut Router) {
    route.get("/", portfolio::show);
    route.fallback(async || laravel::abort(404));
}
