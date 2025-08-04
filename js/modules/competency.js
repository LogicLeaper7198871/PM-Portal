// /js/modules/competency.js

import { competencyMatrix, qualificationMatrix } from '../data.js';

// --- State ---
let localCompetencyMatrix = JSON.parse(JSON.stringify(competencyMatrix));
const competencyLevels = ['-', 'I', 'A', 'V']; // Possible values for a cell

/**
 * Initializes the competency module.
 */
export function initializeCompetencyModule() {
    const trainingSection = document.getElementById('training');
    if (!trainingSection) return;

    populateCompetencyMatrix();
    populateQualificationMatrix();
}

/**
 * Populates the main competency matrix table.
 */
function populateCompetencyMatrix() {
    const tbody = document.getElementById('competencyMatrixBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    localCompetencyMatrix.forEach((item, index) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">${item.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">${item.title}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="sponsor">${getCompetencySymbol(item.sponsor)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="stuurgroep">${getCompetencySymbol(item.stuurgroep)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="pl">${getCompetencySymbol(item.pl)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-center editable-cell" data-row-index="${index}" data-col-key="medewerker">${getCompetencySymbol(item.medewerker)}</td>
        `;
    });

    // Add event listeners for editable cells
    tbody.querySelectorAll('.editable-cell').forEach(cell => {
        cell.addEventListener('click', () => cycleCompetency(cell));
    });
}

/**
 * Populates the project leader qualification matrix.
 */
function populateQualificationMatrix() {
    const tbody = document.getElementById('qualificationMatrixBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    let lastArea = '';
    qualificationMatrix.forEach(item => {
        const row = tbody.insertRow();
        // Only show the area name for the first row of that area
        const areaCell = item.area !== lastArea ? `<td class="px-6 py-4 align-top text-sm font-medium text-slate-900">${item.area}</td>` : '<td></td>';
        row.innerHTML = `
            ${areaCell}
            <td class="px-6 py-4 align-top text-sm text-slate-600 font-semibold">${item.level}</td>
            <td class="px-6 py-4 align-top text-sm text-slate-600">${item.training}</td>
            <td class="px-6 py-4 align-top text-sm text-slate-600">${item.skills}</td>
            <td class="px-6 py-4 align-top text-sm text-slate-600">${item.experience}</td>
        `;
        lastArea = item.area;
    });
}

/**
 * Cycles through competency levels ('-', 'I', 'A', 'V') when a cell is clicked.
 * @param {HTMLElement} cell - The table cell that was clicked.
 */
function cycleCompetency(cell) {
    const rowIndex = parseInt(cell.dataset.rowIndex);
    const colKey = cell.dataset.colKey;
    let currentValue = localCompetencyMatrix[rowIndex][colKey];
    let currentIndex = competencyLevels.indexOf(currentValue);
    let nextIndex = (currentIndex + 1) % competencyLevels.length;
    let newValue = competencyLevels[nextIndex];

    localCompetencyMatrix[rowIndex][colKey] = newValue;
    cell.innerHTML = getCompetencySymbol(newValue);
}

/**
 * Returns the HTML symbol for a given competency level.
 * @param {string} symbol - The competency level ('V', 'A', 'I', or '-').
 * @returns {string} HTML string for the symbol.
 */
function getCompetencySymbol(symbol) {
    if (symbol === 'V') return `<span class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-800 font-bold text-xs">V</span>`;
    if (symbol === 'A') return `<span class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-yellow-100 text-yellow-800 font-bold text-xs">A</span>`;
    if (symbol === 'I') return `<span class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs">I</span>`;
    return `<span class="text-slate-400">-</span>`;
}
