// /js/modules/complexity.js

import { projectCriteria } from '../data.js';

/**
 * Initializes the entire complexity calculator module.
 * It builds the UI, sets up event listeners, and performs the initial calculation.
 */
export function initializeComplexityModule() {
    const assessmentPanel = document.getElementById('assessment-panel');
    if (!assessmentPanel) {
        // If the panel isn't on the page, don't try to initialize the module.
        return;
    }

    createComplexityUI();
    addEventListeners();
    updateComplexity(); // Perform initial calculation on load
}

/**
 * Creates the HTML structure for the complexity calculator form elements.
 * It reads from the projectCriteria object to build the sliders and buttons.
 */
function createComplexityUI() {
    const assessmentPanel = document.getElementById('assessment-panel');
    const governancePanel = document.getElementById('governance-panel');

    // Clear any existing content
    assessmentPanel.innerHTML = '';
    governancePanel.innerHTML = '';

    // Create assessment criteria inputs
    for (const key in projectCriteria) {
        const criterion = projectCriteria[key];
        const group = document.createElement('div');
        let contentHtml = '';

        if (criterion.type === 'quantitative') {
            contentHtml = `
                <div class="flex justify-between items-center mb-1">
                    <label for="${key}-slider" class="block text-sm font-medium text-slate-700">${criterion.label}: <span id="${key}-value" class="font-bold"></span></label>
                    <span id="${key}-niveau-display" class="niveau-display"></span>
                </div>
                <div class="slider-container">
                    <input type="range" id="${key}-slider" min="${criterion.config.min}" max="${criterion.config.max}" step="${criterion.config.step}" value="${criterion.defaultValue}" class="w-full">
                    <div id="${key}-ticks" class="slider-ticks"></div>
                </div>
            `;
        } else { // qualitative
            let buttonsHtml = Object.keys(criterion.options).map(option =>
                `<button data-value="${option}" class="${option === criterion.defaultValue ? 'active' : ''}">${option}</button>`
            ).join('');
            contentHtml = `
                <div class="flex justify-between items-center mb-1">
                    <label class="block text-sm font-medium text-slate-700">${criterion.label}</label>
                    <span id="${key}-niveau-display" class="niveau-display"></span>
                </div>
                <div class="qualitative-buttons" id="${key}-buttons">${buttonsHtml}</div>
                <div class="qualitative-description" id="${key}-description"></div>
            `;
        }
        group.innerHTML = contentHtml;
        assessmentPanel.appendChild(group);
    }

    // Create governance factor inputs
    governancePanel.innerHTML = `
        <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Ervaring Projectmanager</label>
            <div class="qualitative-buttons" id="pm-experience-buttons">
                <button data-value="1" class="active">Niveau 1</button>
                <button data-value="2">Niveau 2</button>
                <button data-value="3">Niveau 3</button>
            </div>
        </div>
        <div class="flex items-center">
            <input id="pm-niveau4-qualified" type="checkbox" class="focus:ring-tri-staal h-4 w-4 text-tri-staal border-slate-300 rounded">
            <label for="pm-niveau4-qualified" class="ml-2 block text-sm text-slate-900">Gekwalificeerd voor strategische projecten (Niveau 4)</label>
        </div>
        <div class="flex items-center">
            <input id="frequent-project-checkbox" type="checkbox" class="focus:ring-tri-staal h-4 w-4 text-tri-staal border-slate-300 rounded">
            <label for="frequent-project-checkbox" class="ml-2 block text-sm text-slate-900">Projecttype in het verleden >3 keer succesvol afgerond</label>
        </div>
    `;

    drawSliderTicks();
}

/**
 * Adds all necessary event listeners for the calculator inputs.
 */
function addEventListeners() {
    document.querySelectorAll('input[type="range"], input[type="checkbox"]').forEach(el => {
        el.addEventListener('input', updateComplexity);
    });

    document.querySelectorAll('.qualitative-buttons button').forEach(button => {
        button.addEventListener('click', () => {
            button.parentElement.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            updateComplexity();
        });
    });
}

/**
 * Calculates the total score and determines the project's complexity level.
 * Updates the result display in the UI.
 */
function updateComplexity() {
    let totalScore = 0;
    const individualScores = [];

    // Calculate score from assessment criteria
    for (const key in projectCriteria) {
        const criterion = projectCriteria[key];
        let score = 0;
        const niveauDisplayEl = document.getElementById(`${key}-niveau-display`);

        if (criterion.type === 'quantitative') {
            const slider = document.getElementById(`${key}-slider`);
            const valueEl = document.getElementById(`${key}-value`);
            const value = parseFloat(slider.value);
            valueEl.textContent = `${criterion.unit === '€' ? '€ ' : ''}${value.toLocaleString('nl-NL')}${criterion.unit && criterion.unit !== '€' ? ` ${criterion.unit}` : ''}`;

            if (value <= criterion.thresholds[0]) score = 1;
            else if (value <= criterion.thresholds[1]) score = 2;
            else if (value <= criterion.thresholds[2]) score = 3;
            else score = 4;
        } else { // qualitative
            const activeOption = document.querySelector(`#${key}-buttons button.active`).dataset.value;
            score = criterion.options[activeOption].score;
            document.getElementById(`${key}-description`).innerText = criterion.options[activeOption].description;
        }
        individualScores.push(score);
        totalScore += score;
        if (niveauDisplayEl) niveauDisplayEl.textContent = `Niveau: ${score}`;
    }

    // Determine inherent level based on score and rules
    let inherentLevel = 1;
    if (totalScore >= 17) inherentLevel = 4;
    else if (totalScore >= 13) inherentLevel = 3;
    else if (totalScore >= 9) inherentLevel = 2;

    const countOf4 = individualScores.filter(s => s === 4).length;
    if (countOf4 >= 2) inherentLevel = 4;
    else if (countOf4 === 1 && inherentLevel < 3) inherentLevel = 3;

    // Adjust for governance factors
    const isFrequentProject = document.getElementById('frequent-project-checkbox').checked;
    let finalLevel = isFrequentProject ? Math.max(1, inherentLevel - 1) : inherentLevel;

    // Check for match with PM experience
    const pmLevel = parseInt(document.querySelector('#pm-experience-buttons button.active').dataset.value);
    const isNiveau4Qualified = document.getElementById('pm-niveau4-qualified').checked;

    let isMatch = false;
    if (finalLevel === 4) {
        isMatch = isNiveau4Qualified;
    } else {
        isMatch = pmLevel >= finalLevel;
    }

    // Update the results display
    updateResultUI(totalScore, inherentLevel, finalLevel, isMatch);
}

/**
 * Updates the DOM with the calculated results.
 * @param {number} totalScore - The calculated total score.
 * @param {number} inherentLevel - The inherent complexity level.
 * @param {number} finalLevel - The final complexity level after adjustments.
 * @param {boolean} isMatch - Whether the PM's experience matches the project level.
 */
function updateResultUI(totalScore, inherentLevel, finalLevel, isMatch) {
    document.getElementById('totaalScore').textContent = totalScore;
    document.getElementById('inherentNiveau').textContent = inherentLevel;
    document.getElementById('definitiefNiveau').textContent = finalLevel;

    const resultBox = document.getElementById('result-box');
    const matchStatusEl = document.getElementById('match-status');
    resultBox.classList.remove('result-green', 'result-red');

    if (isMatch) {
        resultBox.classList.add('result-green');
        matchStatusEl.textContent = 'Match';
        matchStatusEl.className = 'mt-2 font-bold text-lg text-green-700';
    } else {
        resultBox.classList.add('result-red');
        matchStatusEl.textContent = 'Mismatch';
        matchStatusEl.className = 'mt-2 font-bold text-lg text-red-700';
    }
}

/**
 * Draws the tick marks on the quantitative sliders based on their thresholds.
 */
function drawSliderTicks() {
    for (const key in projectCriteria) {
        const criterion = projectCriteria[key];
        if (criterion.type === 'quantitative') {
            const slider = document.getElementById(`${key}-slider`);
            const ticksContainer = document.getElementById(`${key}-ticks`);
            ticksContainer.innerHTML = '';

            const min = parseFloat(slider.min);
            const max = parseFloat(slider.max);
            const range = max - min;

            criterion.thresholds.forEach(threshold => {
                if (threshold < max && threshold > min) {
                    const percent = ((threshold - min) / range) * 100;
                    const tick = document.createElement('div');
                    tick.className = 'slider-tick';
                    tick.style.left = `${percent}%`;
                    ticksContainer.appendChild(tick);
                }
            });
        }
    }
}
