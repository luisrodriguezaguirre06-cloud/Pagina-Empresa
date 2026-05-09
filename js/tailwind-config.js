tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "text-secondary": "#94A3B8",
                "text-primary": "#FFFFFF",
                "text-technical": "#00E5FF"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "unit": "8px",
                "margin-tablet": "32px",
                "margin-desktop": "64px",
                "gutter": "24px",
                "container-max": "1440px",
                "margin-mobile": "16px"
            },
            "fontFamily": {
                "body-md": ["Inter"],
                "data-mono": ["Space Grotesk"],
                "body-lg": ["Inter"],
                "headline-lg-mobile": ["Inter"],
                "headline-lg": ["Inter"],
                "headline-md": ["Inter"],
                "display-lg": ["Inter"],
                "label-technical": ["Space Grotesk"]
            },
            "fontSize": {
                "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "data-mono": ["12px", { "lineHeight": "1.2", "fontWeight": "400" }],
                "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
                "headline-lg": ["40px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "display-lg": ["72px", { "lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "800" }],
                "label-technical": ["14px", { "lineHeight": "1.4", "letterSpacing": "0.05em", "fontWeight": "500" }]
            }
        }
    }
}
