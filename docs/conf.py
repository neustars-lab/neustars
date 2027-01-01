project = "NEUSTARS"
copyright = "2026, Harish Chandra Das"
author = "Harish Chandra Das"
extensions = ["myst_parser"]
myst_enable_extensions = ["dollarmath"]
myst_heading_anchors = 2
html_theme = "furo"
html_title = "NEUSTARS"
html_theme_options = {
    "source_repository": "https://github.com/neustars-lab/neustars/",
    "source_branch": "main",
    "source_directory": "docs/",
    "top_of_page_buttons": ["view"],
}
exclude_patterns = ["_build"]
html_static_path = ["_static"]
html_css_files = ["copy.css"]
html_js_files = ["copy.js"]
html_logo = "_static/logo.svg"
html_favicon = "_static/logo.svg"
