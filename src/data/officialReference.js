import official344 from '../../data/official-344-reference.json' with { type: 'json' };
import { getAllMarkers } from './state.js';

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

export function searchOfficialReference() {
    const input = document.getElementById('officialReferenceSearch');
    const output = document.getElementById('officialReferenceResults');
    if (!input || !output) return;
    const query = input.value.trim().toLowerCase();
    const markers = getAllMarkers();
    const exactCodes = new Set(markers.map(m => String(m.code).toLowerCase()));
    const missingCount = official344.filter(item => !exactCodes.has(item.code.toLowerCase())).length;
    const exactCount = official344.length - missingCount;

    if (!query) {
        output.innerHTML = `<div class="text-[11px] text-slate-400">Official reference: <strong class="text-slate-200">${official344.length}</strong> official color entries · <strong class="text-emerald-300">${exactCount}</strong> exact code matches · <strong class="text-amber-300">${missingCount}</strong> not present by exact code. Search by new code, old code, or official color name.</div>`;
        return;
    }

    const matches = official344.filter(item =>
        item.code.toLowerCase().includes(query) ||
        item.oldCode.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query)
    ).slice(0, 50);

    if (!matches.length) {
        output.innerHTML = `<div class="text-[11px] text-slate-400">No official reference entries match “${escapeHTML(query)}”.</div>`;
        return;
    }

    output.innerHTML = `<div class="space-y-1.5">${matches.map(item => {
        const marker = markers.find(m => String(m.code).toLowerCase() === item.code.toLowerCase());
        const status = marker
            ? `<span class="text-emerald-300">Exact code present</span>`
            : `<span class="text-amber-300">Not mapped to a website swatch</span>`;
        const swatch = marker
            ? `<span class="inline-block h-5 w-8 rounded border border-white/20 align-middle" style="background:${escapeHTML(marker.hex)}" title="Official digital chart HEX approximation"></span>`
            : `<span class="inline-block h-5 w-8 rounded border border-dashed border-slate-600 bg-slate-800 align-middle" title="No matched website swatch"></span>`;
        return `<div class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-slate-700/70 bg-slate-950/70 px-3 py-2 text-[11px]">
            ${swatch}<strong class="mono text-slate-100">${escapeHTML(item.code)}</strong>
            <span class="text-slate-300">${escapeHTML(item.name)}</span>
            <span class="mono text-slate-500">Old: ${escapeHTML(item.oldCode || '—')}</span>
            <span class="ml-auto">${status}</span>
        </div>`;
    }).join('')}</div>${matches.length === 50 ? `<div class="mt-2 text-[10px] text-slate-500">Showing first 50 matches. Refine your search to narrow the results.</div>` : ''}`;
}
