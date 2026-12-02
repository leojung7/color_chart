import { masterMarkers } from './masterCatalog.js';

let cachedMarkers = null;

export const defaultState = {
    selectedSets: ["ALL"],
    swatched: {},
    favorites: {},
    ink: {},
    usage: {},
    tray: [],
    customMarkers: [],
    glazeHistory: [],
    palettes: [{ name: "Sakura Blush Triad", codes: ["R22", "R23", "R38"] }]
};

export function markerKey(marker) {
    return marker?.id || marker?.code || "";
}

function uniqueMarkerMatch(identifier, allMarkers = getAllMarkers()) {
    if (!identifier) return null;
    const q = String(identifier).trim().toLowerCase();
    const byId = allMarkers.filter(m => String(m.id || '').toLowerCase() === q);
    if (byId.length === 1) return byId[0];
    if (byId.length > 1) return null;

    const exact = allMarkers.filter(m => String(m.code || '').toLowerCase() === q);
    if (exact.length === 1) return exact[0];
    if (exact.length > 1) {
        // Backward compatibility: old saved state was Honolulu-only, so prefer that series.
        const legacyPreferred = exact.filter(m => m.primarySeries === 'Honolulu' || (m.series || []).includes('Honolulu'));
        return legacyPreferred.length === 1 ? legacyPreferred[0] : null;
    }

    const secondary = allMarkers.filter(m =>
        String(m.old || '').toLowerCase() === q ||
        (Array.isArray(m.aliases) && m.aliases.some(a => String(a).toLowerCase() === q)) ||
        (Array.isArray(m.legacyIds) && m.legacyIds.some(a => String(a).toLowerCase() === q)) ||
        Object.values(m.seriesCodes || {}).some(a => String(a).toLowerCase() === q)
    );
    if (secondary.length === 1) return secondary[0];
    if (secondary.length > 1) {
        const legacyPreferred = secondary.filter(m => m.primarySeries === 'Honolulu' || (m.series || []).includes('Honolulu'));
        return legacyPreferred.length === 1 ? legacyPreferred[0] : null;
    }
    return null;
}

export function resolveMarker(identifier) {
    return uniqueMarkerMatch(identifier);
}

function migrateKeyedMap(input, allMarkers) {
    const output = {};
    for (const [key, value] of Object.entries(input || {})) {
        const marker = uniqueMarkerMatch(key, allMarkers);
        output[marker ? markerKey(marker) : key] = value;
    }
    return output;
}

function migrateCodeList(list, allMarkers) {
    if (!Array.isArray(list)) return [];
    return list.map(value => {
        const marker = uniqueMarkerMatch(value, allMarkers);
        return marker ? markerKey(marker) : value;
    });
}

function loadInitialState() {
    try {
        const parsed = JSON.parse(localStorage.getItem('ohuhu_ultimate_v5') || 'null');
        if (!parsed) {
            const initial = structuredClone(defaultState);
            initial.palettes = initial.palettes.map(p => ({ ...p, codes: migrateCodeList(p.codes, masterMarkers) }));
            return initial;
        }
        const customMarkers = Array.isArray(parsed.customMarkers) ? parsed.customMarkers : [];
        const allMarkers = [...masterMarkers, ...customMarkers];
        const palettes = Array.isArray(parsed.palettes) ? parsed.palettes.map(p => ({
            ...p,
            codes: migrateCodeList(p.codes, allMarkers)
        })) : structuredClone(defaultState.palettes);
        const savedSets = Array.isArray(parsed.selectedSets) && parsed.selectedSets.length ? parsed.selectedSets : ["ALL"];
        // The original app defaulted to ["320"]. Upgrade that untouched default to the full catalog view.
        // Any other explicit multi-set/single-set selection is preserved.
        const selectedSets = savedSets.length === 1 && savedSets[0] === "320" ? ["ALL"] : savedSets;
        return {
            selectedSets,
            swatched: migrateKeyedMap(parsed.swatched, allMarkers),
            favorites: migrateKeyedMap(parsed.favorites, allMarkers),
            ink: migrateKeyedMap(parsed.ink, allMarkers),
            usage: migrateKeyedMap(parsed.usage, allMarkers),
            tray: migrateCodeList(parsed.tray, allMarkers),
            customMarkers,
            glazeHistory: Array.isArray(parsed.glazeHistory) ? parsed.glazeHistory : [],
            palettes
        };
    } catch (e) {
        return structuredClone(defaultState);
    }
}
export let state = loadInitialState();

export function replaceState(newState) {
    state = newState;
    saveState();
}

export function saveState() {
    cachedMarkers = null;
    localStorage.setItem('ohuhu_ultimate_v5', JSON.stringify(state));
}

export function getAllMarkers() {
    if (!cachedMarkers) {
        cachedMarkers = [...masterMarkers, ...(state.customMarkers || [])];
    }
    return cachedMarkers;
}

export function trackUsage(code) {
    const marker = resolveMarker(code);
    const key = marker ? markerKey(marker) : code;
    state.usage[key] = (state.usage[key] || 0) + 1;
    saveState();
}
