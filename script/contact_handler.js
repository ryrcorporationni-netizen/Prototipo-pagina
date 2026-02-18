/**
 * R&R CORPORATION AI - Service Handler
 * Script optimizado para TORUNO M L.L.C
 */

(function() {
    // Inicialización limpia
    emailjs.init("JeEKu3KrbOhWDlVXy"); 
})();

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const btn = this.querySelector('button');
    const originalText = btn.innerText;

    btn.innerText = "Sending...";
    btn.disabled = true;

    // Enviamos directamente para probar la conexión
    emailjs.sendForm('service_7tvd81w', 'template_btospio', this)
        .then(() => {
            alert("✅ Sent Successfully!");
            this.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, (error) => {
            // Si sale 404, el error aparecerá aquí detallado
            alert("❌ Error: " + JSON.stringify(error));
            btn.innerText = originalText;
            btn.disabled = false;
        });
});