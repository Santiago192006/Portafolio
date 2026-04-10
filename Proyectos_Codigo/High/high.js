/* ============================================
   HIGH — high.js
   Auth guard + logout
   ============================================ */

// Proteger páginas internas — si no hay sesión, redirigir al login
(function () {
    var path = window.location.pathname;
    var isLoginPage = path.endsWith('index.html') || path.endsWith('/') || path === '';
    if (!isLoginPage) {
        var session = localStorage.getItem('high_session') || sessionStorage.getItem('high_session');
        if (!session) {
            window.location.href = 'index.html';
        }
    }
})();

// Cerrar sesión
function logout() {
    localStorage.removeItem('high_session');
    sessionStorage.removeItem('high_session');
    window.location.href = 'index.html';
}