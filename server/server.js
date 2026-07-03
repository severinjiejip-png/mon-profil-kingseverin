const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Chemin du fichier de compteur
const VISITS_FILE = path.join(__dirname, 'visits.json');

// Lire le compteur
function getVisits() {
    try {
        const data = fs.readFileSync(VISITS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { count: 0 };
    }
}

// Écrire le compteur
function saveVisits(count) {
    fs.writeFileSync(VISITS_FILE, JSON.stringify({ count }), 'utf8');
}

// Route pour obtenir le nombre de visites
app.get('/api/visits', (req, res) => {
    const visits = getVisits();
    res.json({ visits: visits.count });
});

// Route pour incrémenter le compteur
app.post('/api/visits/increment', (req, res) => {
    const visits = getVisits();
    visits.count += 1;
    saveVisits(visits.count);
    res.json({ visits: visits.count });
});

// Route pour réinitialiser (admin)
app.post('/api/visits/reset', (req, res) => {
    saveVisits(0);
    res.json({ visits: 0 });
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`✅ Serveur API démarré sur http://localhost:${PORT}`);
});