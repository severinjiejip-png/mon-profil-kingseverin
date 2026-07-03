// =============================================
// 1. GESTION ADMIN / USER
// =============================================

const ADMIN_PASSWORD = 'kingseverin2026';
let isAdmin = false;
let editMode = false;

// Vérifier si admin déjà connecté (session)
if (sessionStorage.getItem('adminLoggedIn') === 'true') {
    isAdmin = true;
    document.getElementById('adminBar').style.display = 'block';
    document.getElementById('loginBtn').style.display = 'none';
}

// =============================================
// 2. MODAL DE CONNEXION
// =============================================

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    
    if (password === ADMIN_PASSWORD) {
        isAdmin = true;
        sessionStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('adminBar').style.display = 'block';
        document.getElementById('loginBtn').style.display = 'none';
        closeLoginModal();
        alert('✅ Connecté en tant qu\'administrateur !');
        enableEditMode();
    } else {
        alert('❌ Mot de passe incorrect');
    }
});

// =============================================
// 3. MODE ÉDITION
// =============================================

function enableEditMode() {
    document.querySelector('.profile-card').classList.add('edit-mode');
    editMode = true;
    
    // Rendre les textes éditables
    const editableFields = document.querySelectorAll('.editable');
    editableFields.forEach(field => {
        field.contentEditable = true;
        field.classList.add('editing');
    });
}

function toggleEditMode() {
    editMode = !editMode;
    if (editMode) {
        enableEditMode();
    } else {
        document.querySelector('.profile-card').classList.remove('edit-mode');
        const editableFields = document.querySelectorAll('.editable');
        editableFields.forEach(field => {
            field.contentEditable = false;
            field.classList.remove('editing');
        });
    }
}

// =============================================
// 4. SAUVEGARDER LES MODIFICATIONS
// =============================================

function saveChanges() {
    if (!isAdmin) return;
    
    // Récupérer toutes les données
    const data = {
        bannerImage: document.getElementById('bannerImage').src,
        profileImage: document.getElementById('profileImage').src,
        username: document.getElementById('username').textContent,
        pseudo: document.getElementById('pseudo').textContent,
        bio: document.getElementById('bio').textContent,
        tagline: document.getElementById('tagline').textContent,
        badgeText: document.getElementById('badgeText').textContent,
        bannerTitle: document.getElementById('bannerTitle').textContent,
        bannerSubtitle: document.getElementById('bannerSubtitle').textContent,
        orangeNumber: document.getElementById('orangeNumber').textContent,
        mtnNumber: document.getElementById('mtnNumber').textContent,
        footerText: document.getElementById('footerText').textContent,
        footerSubtext: document.getElementById('footerSubtext').textContent
    };
    
    // Sauvegarder dans localStorage
    localStorage.setItem('profileData', JSON.stringify(data));
    
    alert('✅ Modifications sauvegardées !');
}

// =============================================
// 5. CHARGER LES DONNÉES SAUVEGARDÉES
// =============================================

function loadSavedData() {
    const saved = localStorage.getItem('profileData');
    if (saved) {
        const data = JSON.parse(saved);
        
        document.getElementById('bannerImage').src = data.bannerImage || document.getElementById('bannerImage').src;
        document.getElementById('profileImage').src = data.profileImage || document.getElementById('profileImage').src;
        document.getElementById('username').textContent = data.username || document.getElementById('username').textContent;
        document.getElementById('pseudo').textContent = data.pseudo || document.getElementById('pseudo').textContent;
        document.getElementById('bio').textContent = data.bio || document.getElementById('bio').textContent;
        document.getElementById('tagline').textContent = data.tagline || document.getElementById('tagline').textContent;
        document.getElementById('badgeText').textContent = data.badgeText || document.getElementById('badgeText').textContent;
        document.getElementById('bannerTitle').textContent = data.bannerTitle || document.getElementById('bannerTitle').textContent;
        document.getElementById('bannerSubtitle').textContent = data.bannerSubtitle || document.getElementById('bannerSubtitle').textContent;
        document.getElementById('orangeNumber').textContent = data.orangeNumber || document.getElementById('orangeNumber').textContent;
        document.getElementById('mtnNumber').textContent = data.mtnNumber || document.getElementById('mtnNumber').textContent;
        document.getElementById('footerText').textContent = data.footerText || document.getElementById('footerText').textContent;
        document.getElementById('footerSubtext').textContent = data.footerSubtext || document.getElementById('footerSubtext').textContent;
    }
}

// =============================================
// 6. ÉDITER LES IMAGES (via upload)
// =============================================

function editField(fieldId) {
    if (!isAdmin) return;
    
    if (fieldId === 'bannerImage' || fieldId === 'profileImage') {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(ev) {
                    document.getElementById(fieldId).src = ev.target.result;
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    }
}

// =============================================
// 7. DÉCONNEXION
// =============================================

function logout() {
    isAdmin = false;
    editMode = false;
    sessionStorage.removeItem('adminLoggedIn');
    document.getElementById('adminBar').style.display = 'none';
    document.getElementById('loginBtn').style.display = 'flex';
    document.querySelector('.profile-card').classList.remove('edit-mode');
    alert('👋 Déconnecté');
}

// =============================================
// 8. COMPTEUR DE VISITES (CounterAPI)
// =============================================

const COUNTER_ID = 'kingseverin-visits';
const COUNTER_URL = `https://api.counterapi.dev/v1/${COUNTER_ID}`;

async function getVisits() {
    try {
        const response = await fetch(`${COUNTER_URL}/get`);
        const data = await response.json();
        const count = data.count || 0;
        document.getElementById('visitCount').textContent = count;
        localStorage.setItem('kingseverin_visits', count);
        return count;
    } catch (error) {
        console.log('❌ Erreur compteur', error);
        const localCount = localStorage.getItem('kingseverin_visits') || 0;
        document.getElementById('visitCount').textContent = localCount;
        return parseInt(localCount);
    }
}

async function incrementVisits() {
    try {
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
        console.log('❌ Erreur incrémentation', error);
        let localCount = parseInt(localStorage.getItem('kingseverin_visits') || 0) + 1;
        localStorage.setItem('kingseverin_visits', localCount);
        document.getElementById('visitCount').textContent = localCount;
        sessionStorage.setItem('kingseverin_visited', 'true');
        return localCount;
    }
}

// =============================================
// 9. INITIALISATION AOS
// =============================================
AOS.init({
    once: false,
    offset: 80,
    duration: 800,
    easing: 'ease-in-out'
});

// =============================================
// 10. CHARGEMENT DE LA PAGE
// =============================================
document.addEventListener('DOMContentLoaded', async () => {
    // Charger les données sauvegardées
    loadSavedData();
    
    // Charger le compteur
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
    
    console.log('👑 KING Severin - Page chargée');
    console.log('🔐 Admin: clique sur le bouton en bas à droite');
});

// =============================================
// 11. EFFET PARALLAX SUR LA BANNIÈRE
// =============================================
document.addEventListener('scroll', function() {
    const banner = document.querySelector('.banner-image');
    if (banner) {
        const scrolled = window.pageYOffset;
        banner.style.transform = `scale(${1 + scrolled * 0.0002}) translateY(${scrolled * 0.1}px)`;
    }
});