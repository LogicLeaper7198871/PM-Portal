// /js/data.js

// Using const to ensure data is not accidentally reassigned.
// Each data set is exported to be used in other modules.

export const projectCriteria = {
    "budget": { "type": "quantitative", "label": "Budget", "unit": "€", "defaultValue": 80001, "thresholds": [30000, 80000, 150000], "config": { "min": 0, "max": 200000, "step": 1000 } },
    "doorlooptijd": { "type": "quantitative", "label": "Doorlooptijd", "unit": "maanden", "defaultValue": 13, "thresholds": [6, 12, 18], "config": { "min": 1, "max": 24, "step": 1 } },
    "afdelingen": { "type": "quantitative", "label": "Aantal Afdelingen in project team", "unit": "", "defaultValue": 3, "thresholds": [1, 2, 3], "config": { "min": 1, "max": 5, "step": 1 } },
    "afhankelijkheid": { "type": "qualitative", "label": "Externe Afhankelijkheid", "defaultValue": "Gemiddeld", "options": { "Laag": { "score": 2, "description": "Standaardproducten, -diensten of eenvoudige onderaanneming. Interactie is minimaal en transactioneel." }, "Gemiddeld": { "score": 3, "description": "Op maat gemaakte componenten of gespecialiseerde expertise essentieel voor een specifiek projectdeel. Vereist regelmatige coördinatie en beheer." }, "Hoog": { "score": 4, "description": "Een strategische partner die een unieke, kerncomponent/technologie van het project levert. Hun werk is diep geïntegreerd en essentieel voor het succes van het project." } } },
    "risicos": { "type": "quantitative", "label": "Aantal Hoge Risico's", "unit": "", "defaultValue": 4, "thresholds": [1, 3, 4], "config": { "min": 0, "max": 10, "step": 1 } }
};

export const deliverablesData = [
    { "phase": "Fase 1: Initiatie", "deliverable": "Goedgekeurd Projectvoorstel / Project Charter", "n1": 1, "n2": 2, "n3": 2 },
    // ... all other deliverable items
];

export const methodsData = [
    { "method": "Waterval", "deliverable": "Gefaseerd Ontwerp Document (Design Document)", "phase": "Planning", "goal": "Een gedetailleerd technisch en functioneel ontwerp dat wordt \"bevroren\" alvorens de bouwfase start." },
    // ... all other method items
];

export const competencyMatrix = [
    { "id": "M1", "title": "Introductie PM bij TRI", "sponsor": "V", "stuurgroep": "V", "pl": "V", "medewerker": "V" },
    // ... all other competency items
];

export const qualificationMatrix = [
    { "area": "Project Governance", "level": "Niveau 1: Begrip & Toepassing", "training": "M1 (Introductie)", "skills": "Begrijpt de basisprincipes, rollen en fases van het TRI PM raamwerk. Past de correcte templates toe.", "experience": "Heeft minimaal één Niveau 1 project succesvol geleid met correcte documentatie." },
    // ... all other qualification items
];

export const templates = [
    "Projectvoorstel / Project Charter", "Business Case", "Project Management Plan (PMP/PID)", "Risicologboek", "Issuelogboek", "Stakeholderregister", "Communicatieplan", "Voortgangsrapportage", "Wijzigingsverzoek Formulier", "Notulen van Vergadering", "Lessons Learned Rapport", "Projectafsluitingsdocument", "Tollgate Review Checklist"
];

export const learningPathData = {
    "title": "Projectmanagement Foundation (Niveau 1)",
    "modules": [
        { "id": "M1", "title": "Introductie PM bij TRI", "description": "Leer de fundamentele principes van projectmanagement zoals wij dat bij TRI doen.", "contentBlocks": [ /* ... content ... */ ] },
        // ... all other modules
    ]
};

export const riskLikelihoods = [
    { "level": 1, "name": "Zeer onwaarschijnlijk", "desc": "Slechts in uitzonderlijke gevallen" },
    // ... all other likelihoods
];

export const riskImpacts = [
    { "level": 1, "name": "Verwaarloosbaar", "desc": "Nauwelijks merkbare impact" },
    // ... all other impacts
];

export const riskMatrix = [
    ["Laag", "Laag", "Laag", "Medium", "Medium"],
    ["Laag", "Laag", "Medium", "Medium", "Medium"],
    ["Laag", "Medium", "Medium", "Hoog", "Hoog"],
    ["Medium", "Medium", "Hoog", "Hoog", "Zeer hoog"],
    ["Medium", "Hoog", "Hoog", "Zeer hoog", "Zeer hoog"]
];

export const riskLevels = {
    "Laag": { "color": "bg-lime-400", "textColor": "text-lime-800", "actions": "Geen specifieke acties vereist. Monitoren als onderdeel van regulier projectmanagement." },
    "Medium": { "color": "bg-yellow-400", "textColor": "text-yellow-800", "actions": "Een risico management plan moet opgesteld worden aan de hand van de standaard template." },
    "Hoog": { "color": "bg-orange-400", "textColor": "text-orange-800", "actions": "Een risico management plan moet opgesteld worden aan de hand van de standaard template." },
    "Zeer hoog": { "color": "bg-red-500", "textColor": "text-red-100", "actions": "Risico's moeten uitgesloten worden door middel van eliminatie of terug gebracht tot een acceptabel niveau. Een risico management plan is verplicht." }
};

export const coreProcesses = {
    "Scope Management": { "description": "...", "points": [ /* ... */ ] },
    // ... all other processes
};
