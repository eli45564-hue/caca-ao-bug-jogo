// ---------- Tela cheia que continua entre as telas do jogo ----------
// O navegador sai da tela cheia sempre que outra página é aberta (menu -> mapa -> mundo).
// Aqui o jogo guarda a escolha do jogador e volta para a tela cheia no primeiro toque ou tecla
// da nova tela (o navegador só permite entrar em tela cheia depois de uma ação do usuário).
(function () {
    const CHAVE = 'cacaAoBug.telaCheia';
    const raiz = document.documentElement;
    const pedir = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
    if (!pedir) return;

    function ativa() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
    function querTelaCheia() { try { return localStorage.getItem(CHAVE) === '1'; } catch (erro) { return false; } }
    function gravar(ligada) { try { localStorage.setItem(CHAVE, ligada ? '1' : '0'); } catch (erro) { /* sem armazenamento */ } }

    // Só grava quando o próprio jogador liga ou desliga (não quando a página está sendo trocada)
    let trocandoDePagina = false;
    window.addEventListener('pagehide', function () { trocandoDePagina = true; });
    window.addEventListener('beforeunload', function () { trocandoDePagina = true; });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (nome) {
        document.addEventListener(nome, function () { if (!trocandoDePagina) gravar(ativa()); });
    });

    if (!querTelaCheia() || ativa()) return;
    const eventos = ['pointerdown', 'keydown', 'touchend', 'click'];
    function voltar(e) {
        if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'F11')) return;
        eventos.forEach(function (n) { document.removeEventListener(n, voltar, true); });
        if (ativa()) return;
        const promessa = pedir.call(raiz);
        if (promessa && promessa.catch) promessa.catch(function () {});
    }
    eventos.forEach(function (n) { document.addEventListener(n, voltar, true); });
})();
