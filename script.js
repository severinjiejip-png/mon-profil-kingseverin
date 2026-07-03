// =============================================
// 1. MODE SOMBRE / CLAIR
// =============================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const icon = themeToggle.querySelector('i');

// Vérifier le thème sauvegardé
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Animation du bouton
    themeToggle.style.transform = 'scale(0.8)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 200);
    
    // Mettre à jour la couleur des particules
    updateParticlesColor(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

// =============================================
// 2. COMPTEUR DE VISITES (CounterAPI - Fonctionne sur tous les téléphones)
// =============================================

const COUNTER_ID = 'kingseverin-visits';
const COUNTER_URL = `https://api.counterapi.dev/v1/${COUNTER_ID}`;

// Récupérer le nombre de visites
async function getVisits() {
    try {
        const response = await fetch(`${COUNTER_URL}/get`);
        const data = await response.json();
        const count = data.count || 0;
        document.getElementById('visitCount').textContent = count;
        localStorage.setItem('kingseverin_visits', count);
        return count;
    } catch (error) {
        console.log('❌ Erreur compteur:', error);
        // Fallback: utiliser le stockage local
        const localCount = localStorage.getItem('kingseverin_visits') || 0;
        document.getElementById('visitCount').textContent = localCount;
        return parseInt(localCount);
    }
}

// Incrémenter le compteur
async function incrementVisits() {
    try {
        // Vérifier si déjà incrémenté dans cette session
        if (sessionStorage.getItem('kingseverin_visited')) {
            return getVisits();
        }
        
        const response = await fetch(`${COUNTER_URL}/up`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.json();
        const count = data.count || 0;
        document.getElementById('visitCount').textContent = count;
        localStorage.setItem('kingseverin_visits', count);
        sessionStorage.setItem('kingseverin_visited', 'true');
        return count;
    } catch (error) {
        console.log('❌ Erreur incrémentation:', error);
        // Incrémentation locale en cas d'erreur
        let localCount = parseInt(localStorage.getItem('kingseverin_visits') || 0) + 1;
        localStorage.setItem('kingseverin_visits', localCount);
        document.getElementById('visitCount').textContent = localCount;
        sessionStorage.setItem('kingseverin_visited', 'true');
        return localCount;
    }
}

// =============================================
// 3. INITIALISATION AOS (Animations au scroll)
// =============================================
AOS.init({
    once: false,
    offset: 80,
    duration: 800,
    easing: 'ease-in-out'
});

// =============================================
// 4. PARTICULES
// =============================================
let particlesInitialized = false;

function initParticles(color) {
    if (particlesInitialized) return;
    if (!document.getElementById('particles-js')) return;
    
    particlesJS('particles-js', {
        particles: {
            number: { 
                value: 60, 
                density: { 
                    enable: true, 
                    value_area: 800 
                } 
            },
            color: { value: color || '#6C3CE1' },
            shape: { type: 'circle' },
            opacity: { 
                value: 0.4, 
                random: true 
            },
            size: { 
                value: 3, 
                random: true 
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: color || '#6C3CE1',
                opacity: 0.15,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out'
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { 
                    enable: true, 
                    mode: 'repulse' 
                },
                onclick: { 
                    enable: true, 
                    mode: 'push' 
                }
            }
        },
        retina_detect: true
    });
    
    particlesInitialized = true;
}

function updateParticlesColor(theme) {
    const color = theme === 'dark' ? '#8a6cff' : '#6C3CE1';
    if (window.pJSDom && window.pJSDom[0]) {
        try {
            window.pJSDom[0].pJS.particles.color.value = color;
            window.pJSDom[0].pJS.particles.line_linked.color = color;
        } catch (e) {
            console.log('⚠️ Impossible de mettre à jour les particules');
        }
    }
}

// =============================================
// 5. GESTION DES BOUTONS SOCIAUX
// =============================================
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const url = this.getAttribute('href');
        if (url && url !== '#' && url !== 'javascript:void(0)') {
            // Le lien s'ouvre automatiquement grâce à target="_blank"
        } else {
            e.preventDefault();
            alert('🔗 Lien non configuré');
        }
    });
});

// =============================================
// 6. ENREGISTRER LE CONTACT (vCard)
// =============================================
document.getElementById('contactBtn').addEventListener('click', function() {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:MSc. Severin JIEJIP
N:JIEJIP;Severin;;;
ORG:KING Severin
TITLE:Photographe • Vidéaste • Créateur de Contenu • Communicateur
TEL:+237698303600
TEL:+237681300360
EMAIL:severin@kingseverin.com
URL:https://kingseverin.com
NOTE:👑 KING Severin - Capturer l'instant, raconter des histoires
END:VCARD`;

    try {
        const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `Severin_JIEJIP.vcf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        
        this.innerHTML = '<i class="fas fa-check"></i> ✅ Contact enregistré !';
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-address-card"></i> Enregistrer le contact';
        }, 3000);
    } catch (error) {
        alert('❌ Erreur lors de l\'enregistrement du contact');
        console.error(error);
    }
});

// =============================================
// 7. PORTFOLIO BUTTON (Scroll vers la section portfolio)
// =============================================
document.getElementById('portfolioBtn').addEventListener('click', function() {
    const portfolioSection = document.querySelector('.section-portfolio');
    if (portfolioSection) {
        portfolioSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        alert('📂 Portfolio en cours de construction...');
    }
});

// =============================================
// 8. EFFET PARALLAX SUR LE FILIGRANE
// =============================================
document.addEventListener('scroll', function() {
    const watermark = document.getElementById('watermarkLayer');
    if (watermark) {
        const scrolled = window.pageYOffset;
        watermark.style.transform = `translateY(${scrolled * 0.1}px) scale(${1 + scrolled * 0.0001})`;
    }
});

// =============================================
// 9. CHARGEMENT DE LA PAGE
// =============================================
document.addEventListener('DOMContentLoaded', async () => {
    console.log('👑 KING Severin - Chargement de la page...');
    
    // Initialiser les particules
    const isDark = html.getAttribute('data-theme') === 'dark';
    const particleColor = isDark ? '#8a6cff' : '#6C3CE1';
    initParticles(particleColor);
    
    // Charger le compteur de visites
    await getVisits();
    await incrementVisits();
    
    // Animation du compteur
    const counter = document.getElementById('visitCount');
    if (counter) {
        counter.style.transition = 'all 0.3s ease';
        counter.style.transform = 'scale(1.4)';
        setTimeout(() => { 
            counter.style.transform = 'scale(1)'; 
        }, 300);
    }
    
    console.log('✅ Page chargée avec succès !');
    console.log('📱 Orange: +237 698 303 600');
    console.log('📱 MTN: +237 681 300 360');
    console.log('🌐 Compteur CounterAPI actif');
});

// =============================================
// 10. RÉINITIALISATION PARTICULES AU CHANGEMENT DE THÈME
// =============================================
const themeObserver = new MutationObserver(() => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    updateParticlesColor(isDark ? 'dark' : 'light');
});

themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
});

// =============================================
// 11. GESTION DES ERREURS RÉSEAU (Offline)
// =============================================
window.addEventListener('offline', () => {
    console.log('⚠️ Vous êtes hors ligne. Le compteur utilise le cache local.');
});

window.addEventListener('online', () => {
    console.log('✅ Retour en ligne. Synchronisation du compteur...');
    // Rafraîchir le compteur
    getVisits();
});

// =============================================
// 12. EMPÊCHER LE DOUBLE SCROLL SUR MOBILE
// =============================================
document.addEventListener('touchmove', function(e) {
    // Ne pas bloquer le scroll, juste s'assurer que tout fonctionne
}, { passive: true });

// =============================================
// 13. CLIC SUR LE QR CODE (Agrandissement)
// =============================================
document.querySelector('.qr-code')?.addEventListener('click', function() {
    this.style.transition = 'all 0.3s ease';
    this.style.transform = 'scale(2)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 600);
});

console.log('📱 Application KING Severin prête !');
console.log('🌟 Mode sombre/clair disponible');
console.log('📊 Compteur de visites actif');
console.log('🔗 Tous les liens sociaux configurés');