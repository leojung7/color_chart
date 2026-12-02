import { getAllMarkers, markerKey } from './state.js';

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

function seriesLabel(marker) {
    return (marker.series || [marker.primarySeries || 'Honolulu']).join(' / ');
}

export function searchOfficialReference() {
    const input = document.getElementById('officialReferenceSearch');
    const output = document.getElementById('officialReferenceResults');
    if (!input || !output) return;
    const query = input.value.trim().toLowerCase();
    const markers = getAllMarkers().filter(m => m.source !== 'imported');
    const honoluluCount = markers.filter(m => (m.primarySeries || 'Honolulu') === 'Honolulu').length;
    const oahuCount = markers.filter(m => (m.primarySeries || '') === 'Oahu').length;
    const kaalaLinks = markers.filter(m => (m.series || []).includes('Kaala')).length;

    if (!query) {
        output.innerHTML = `<div class="text-[11px] text-slate-400">Unified reference: <strong class="text-slate-200">${markers.length}</strong> records · <strong class="text-slate-200">${honoluluCount}</strong> Honolulu · <strong class="text-slate-200">${oahuCount}</strong> Oahu · <strong class="text-slate-200">${kaalaLinks}</strong> verified Kaala cross-series links. Search new code, old code, color name, or series.</div>`;
        return;
    }

    const matches = markers.filter(item => {
        const searchable = [item.code, item.name, item.old, item.primarySeries, ...(item.series || []), ...(item.aliases || []), ...Object.values(item.seriesCodes || {})];
        return searchable.some(value => String(value ?? '').toLowerCase().includes(query));
    }).slice(0, 80);

    if (!matches.length) {
        output.innerHTML = `<div class="text-[11px] text-slate-400">No catalog entries match “${escapeHTML(query)}”.</div>`;
        return;
    }

    output.innerHTML = `<div class="space-y-1.5">${matches.map(item => {
        const series = seriesLabel(item);
        const status = item.nameStatus === 'name-not-present-in-supplied-oahu-comparison-chart'
            ? `<span class="text-amber-300">Name not printed on supplied Oahu chart</span>`
            : `<span class="text-emerald-300">${escapeHTML(item.nameStatus || 'Catalog entry')}</span>`;
        const oldCodes = Object.entries(item.seriesCodes || {}).map(([s, c]) => `${s}: ${c}`).join(' · ') || (item.old ? item.old : '—');
        return `<div class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-slate-700/70 bg-slate-950/70 px-3 py-2 text-[11px]">
            <span class="inline-block h-5 w-8 rounded border border-white/20 align-middle" style="background:${escapeHTML(item.hex)}" title="Digital chart HEX approximation"></span>
            <strong class="mono text-slate-100">${escapeHTML(item.code)}</strong>
            <span class="text-slate-300">${escapeHTML(item.name)}</span>
            <span class="text-indigo-300">${escapeHTML(series)}</span>
            <span class="mono text-slate-500">Old: ${escapeHTML(oldCodes)}</span>
            <span class="ml-auto">${status}</span>
        </div>`;
    }).join('')}</div>${matches.length === 80 ? `<div class="mt-2 text-[10px] text-slate-500">Showing first 80 matches. Refine your search to narrow the results.</div>` : ''}`;
}
