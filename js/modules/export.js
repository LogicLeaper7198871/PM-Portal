// /js/modules/export.js

import { projectCriteria, deliverablesData, competencyMatrix } from '../data.js';

/**
 * Initializes the export module by attaching an event listener to the export button.
 */
export function initializeExport() {
    const exportButton = document.getElementById('export-csv-button');
    if (exportButton) {
        exportButton.addEventListener('click', exportAllDataToCSV);
    }
}

/**
 * Gathers data from all modules and triggers a CSV download.
 */
function exportAllDataToCSV() {
    let csv = "--- PROJECTCOMPLEXITEIT ---\n";
    csv += "Categorie,Parameter,Waarde,Niveau\n";

    // 1. Complexity Calculator Data
    for (const key in projectCriteria) {
        const criterion = projectCriteria[key];
        let value, score;
        if (criterion.type === 'quantitative') {
            value = document.getElementById(`${key}-slider`).value;
            if (value <= criterion.thresholds[0]) score = 1;
            else if (value <= criterion.thresholds[1]) score = 2;
            else if (value <= criterion.thresholds[2]) score = 3;
            else score = 4;
        } else {
            const activeOption = document.querySelector(`#${key}-buttons button.active`);
            if (activeOption) {
                value = activeOption.dataset.value;
                score = criterion.options[value].score;
            }
        }
        csv += `Beoordeling,"${criterion.label}","${value}",${score}\n`;
    }
    csv += `Besturing,"Ervaring Projectmanager",Niveau ${document.querySelector('#pm-experience-buttons button.active')?.dataset.value || ''},\n`;
    csv += `Besturing,"Gekwalificeerd Niveau 4",${document.getElementById('pm-niveau4-qualified')?.checked ? 'Ja' : 'Nee'},\n`;
    csv += `Besturing,"Frequent Project",${document.getElementById('frequent-project-checkbox')?.checked ? 'Ja' : 'Nee'},\n`;
    csv += `Resultaat,"Totaalscore",${document.getElementById('totaalScore')?.textContent || ''},\n`;
    csv += `Resultaat,"Inherent Niveau",${document.getElementById('inherentNiveau')?.textContent || ''},\n`;
    csv += `Resultaat,"Definitief Niveau",${document.getElementById('definitiefNiveau')?.textContent || ''},\n`;
    csv += `Resultaat,"Match Status",${document.getElementById('match-status')?.textContent || ''},\n`;

    // 2. Deliverables Matrix Data (using the potentially modified local data)
    csv += "\n\n--- DELIVERABLES MATRIX ---\n";
    csv += "Fase,Deliverable,Niveau 1,Niveau 2,Niveau 3\n";
    // NOTE: This uses the original deliverablesData. If you need the user's edits,
    // you would need to export the `localDeliverablesData` from that module.
    // For simplicity, we use the base data here.
    deliverablesData.forEach(item => {
        csv += `"${item.phase}","${item.deliverable}",${item.n1},${item.n2},${item.n3}\n`;
    });

    // 3. Competency Matrix Data
    csv += "\n\n--- COMPETENTIEMATRIX ---\n";
    csv += "Module,Titel,Project Sponsor,Stuurgroep Lid Leidinggevende,Projectleider,Medewerker\n";
    // Similar to deliverables, this uses the base data.
    competencyMatrix.forEach(item => {
        csv += `"${item.id}","${item.title}",${item.sponsor},${item.stuurgroep},${item.pl},${item.medewerker}\n`;
    });

    downloadCSV(csv, 'tri_portal_export.csv');
}

/**
 * Creates a file in memory and triggers a download prompt.
 * @param {string} csvContent - The content to be included in the CSV file.
 * @param {string} fileName - The name of the file to be downloaded.
 */
function downloadCSV(csvContent, fileName) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
