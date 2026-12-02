export const MAX_PALETTES = 100;

export const availableSets = [
    { id: "ALL", label: "All 664 Honolulu + Oahu Colors" },
    { id: "320", label: "Honolulu 320 Basic" },
    { id: "216", label: "Honolulu 216" },
    { id: "168", label: "Honolulu 168" },
    { id: "120", label: "Honolulu 120" },
    { id: "104", label: "Honolulu 104" },
    { id: "72", label: "Honolulu 72" },
    { id: "48", label: "Honolulu 48 Basic" },
    { id: "24", label: "Honolulu 24 Basic" },
    { id: "PASTEL96", label: "Honolulu 96 Pastel" },
    { id: "PASTEL48", label: "48 Pastel — Sweetness" },
    { id: "PASTEL48B", label: "New 48 Pastel — Blossoming" },
    { id: "MID48", label: "48 Mid-tone" },
    { id: "SKIN24", label: "24 Skin Tone" },
    { id: "SKIN36", label: "36 Skin Tone" },
    { id: "GRAY36", label: "36 Gray Tone" },
    { id: "80", label: "Legacy 80 (not on official index)" },
    { id: "OAHU320", label: "Oahu 320 Basic" },
    { id: "OAHU200", label: "Oahu 200 Basic" },
    { id: "OAHU120NEW", label: "Oahu New 120" },
    { id: "KAALA-CROSS-REFERENCE", label: "Kaala Cross-Series References" }
];

export const familyTitles = {
    "R": "Reds (R)", "YR": "Yellow-Reds & Oranges (YR)", "Y": "Yellows (Y)",
    "YG": "Yellow-Greens (YG)", "G": "Greens (G)", "BG": "Blue-Greens (BG)",
    "B": "Blues (B)", "BV": "Blue-Violets (BV)", "V": "Violets (V)",
    "RV": "Red-Violets (RV)", "E": "Earth Tones (E)", "GREY": "Neutral & Tinted Greys",
    "0": "Achromatics & Blender"
};

export const moodPalettes = {
    cyberpunk: ["RV18", "BG211", "B09", "V112"],
    sunset: ["YR19", "YR38", "R210", "Y08"],
    fantasy: ["V07", "BV03", "RV18", "BG04"],
    forest: ["G012", "YG36", "E44", "G312"],
    ocean: ["BG211", "B02", "B09", "BG04"]
};

export const presetPalettes = {
    skin: ["E44", "YR37", "R12", "R22"],
    hair: ["Y110", "YR38", "E515", "YGY11"],
    eyes: ["BG011", "G312", "YR19", "BV312"],
    anime: ["RV18", "BG211", "V07", "R23"],
    floral: ["R23", "Y08", "V07", "G012"],
    seasonal: ["YR19", "G312", "B09", "E44"]
};
