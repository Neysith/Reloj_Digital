document.addEventListener('DOMContentLoaded', () => {
    // --- Variables Globales y Estado ---
    let intervaloReloj = null;
    let fondoActual = 0;
    let relojEncendido = false;

    // Lista de fondos urls gif
       const fondos = [
        'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjltNW4wdzRsdGQyeDl2MDl4dG1ya2tpYXcya2ZmOGYxbzk2dmFhOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/clnwbP8SbJUvb0Nxty/giphy.gif', 
        'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2NmdHQ2ODRtOHJleWFhbGN1ejdkd2Fsa2YxY216cWQzbW1lMzVuZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/5GUp79EEUZ6wg/giphy.gif', 
        'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExc242NnBzZGJpZW1wd2g2MDNwdXdiYnEwa3BycTNqYmIybW56M203YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/elbKjyjb4SF16wm1aH/giphy.gif', 
        'https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDBybWg5NTh0eXk0Y3pxcmQwNTBuZ2x5NDc5NGhwd25jcGd2c3VtayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/9Oh1PIxWEPHPi/giphy.gif', 
        'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXJnb2VlN3Z3ejY2anY0Zml6MDVwZjZzMnoxMGo1MGk2MXNnaTl0MiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/6ULDGyRw0uhECEhAaQ/giphy.gif', 
        'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnliaGdlbHE2cmdxeWF0bWxrYmZyNXhscTd5NHU4MGR1aGFxY204NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/eR1fU1Opm8goakdIXY/giphy.gif', 
    ];

    // --- Elementos del DOM ---
    const hrsSpan = document.getElementById('hrs');
    const minSpan = document.getElementById('min');
    const segSpan = document.getElementById('seg');

    const relojDisplay = document.querySelector('.reloj'); 
    const btnToggle = document.getElementById('btn-toggle');
    const btnCambiarFondo = document.getElementById('btn-cambiar-fondo');
    const fondoDiv = document.getElementById('fondo'); // Esto apunta al <div id="fondo">

    // REFERENCIA DE AUDIO
    const musicaFondo = document.getElementById('sonido-toggle'); 
    
    // --- Funciones de Lógica ---
    function actualizarHora() {
        const tiempoActual = new Date();
        const h = tiempoActual.getHours();
        const m = tiempoActual.getMinutes();
        const s = tiempoActual.getSeconds();

        if (hrsSpan && minSpan && segSpan) {
            hrsSpan.textContent = String(h).padStart(2, '0');
            minSpan.textContent = String(m).padStart(2, '0');
            segSpan.textContent = String(s).padStart(2, '0');
        }
    }

    function toggleReloj() {
        if (relojEncendido) {
            // --- APAGAR ---
            clearInterval(intervaloReloj);
            intervaloReloj = null;
            relojEncendido = false;
            
            if (relojDisplay) relojDisplay.classList.add('apagado');
            if (btnToggle) btnToggle.textContent = '▶️ Encender';
            if (btnToggle) btnToggle.classList.remove('encendido');

            if (musicaFondo) musicaFondo.pause();

        } else {
            // --- ENCENDER ---
            intervaloReloj = setInterval(actualizarHora, 1000);
            relojEncendido = true;
            
            if (relojDisplay) relojDisplay.classList.remove('apagado');
            if (btnToggle) btnToggle.textContent = '⏸️ Apagar';
            if (btnToggle) btnToggle.classList.add('encendido');
            
            actualizarHora(); 
            
            if (musicaFondo) {
                // El .catch() es vital para manejar bloqueos de autoplay en navegadores
                musicaFondo.play().catch(e => console.warn("Reproducción automática de audio bloqueada por el navegador.", e));
            }
        }
    }

    // 3. CAMBIAR EL FONDO
    function cambiarFondo() {
        // Mueve al siguiente índice, y vuelve al inicio si llega al final
        fondoActual = (fondoActual + 1) % fondos.length;
        
        if (fondoDiv) {
            // Aplica la nueva URL como imagen de fondo
            fondoDiv.style.backgroundImage = `url('${fondos[fondoActual]}')`;
            
            // Muestra la URL actual en la consola para depuración
            console.log(`Fondo cambiado a: ${fondos[fondoActual]}`);
        }
    }
    
    // 1. Conectar los botones a sus funciones
    if (btnToggle) btnToggle.addEventListener('click', toggleReloj);
    if (btnCambiarFondo) btnCambiarFondo.addEventListener('click', cambiarFondo); 

    // 2. Inicialización del display
    actualizarHora(); 
    if (relojDisplay) relojDisplay.classList.add('apagado'); 
    if (btnToggle) btnToggle.textContent = '▶️ Encender';
    
    // 3. Establecer el fondo inicial 
    if (fondoDiv && fondos.length > 0) {
        fondoDiv.style.backgroundImage = `url('${fondos[0]}')`;
    }
});