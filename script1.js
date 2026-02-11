(function() {
    "use strict";

    // Éléments du DOM
    const toggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    // Vérifier la préférence enregistrée dans localStorage
    const savedTheme = localStorage.getItem('theme');

    // Appliquer le thème initial
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        toggleBtn.textContent = '☀️ Mode clair';
    } else {
        // Par défaut : thème clair (pas de classe)
        body.classList.remove('dark-mode');
        toggleBtn.textContent = '🌙 Mode sombre';
    }

    // Fonction de bascule
    function toggleTheme() {
        body.classList.toggle('dark-mode');
        
        // Mettre à jour le texte du bouton
        const isDark = body.classList.contains('dark-mode');
        toggleBtn.textContent = isDark ? '☀️ Mode clair' : '🌙 Mode sombre';
        
        // Sauvegarder la préférence
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }

    // Écouter le clic sur le bouton
    toggleBtn.addEventListener('click', toggleTheme);
})();