const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Configuration
const url = 'http://localhost:3000'; // URL de ta page
const outputPath = path.join(__dirname, 'qr-with-logo.png');

// Fonction pour générer le QR
async function generateQR() {
    try {
        await QRCode.toFile(outputPath, url, {
            color: {
                dark: '#405de6',
                light: '#ffffff'
            },
            width: 400,
            margin: 2
        });
        
        console.log(`✅ QR Code généré : ${outputPath}`);
        console.log(`📌 Scanne le code pour accéder à : ${url}`);
        
    } catch (error) {
        console.error('❌ Erreur:', error);
    }
}

// Exécuter
generateQR();