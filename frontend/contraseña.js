document.addEventListener('DOMContentLoaded', () => {
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    const forgotModal = document.getElementById('forgotModal');
    const closeForgotBtn = document.getElementById('closeForgot');
    const sendRecoveryBtn = document.getElementById('sendRecoveryBtn');
  
    // Mostrar modal al hacer clic en el enlace
    forgotPasswordLink.addEventListener('click', (e) => {
      e.preventDefault();
      forgotModal.style.display = 'block';
    });
  
    // Cerrar modal al hacer clic en la "X"
    closeForgotBtn.addEventListener('click', () => {
      forgotModal.style.display = 'none';
    });
  
    // Cerrar modal si se hace clic fuera del contenido
    window.addEventListener('click', (event) => {
      if (event.target === forgotModal) {
        forgotModal.style.display = 'none';
      }
    });
  
    // Enviar solicitud para recuperar contraseña
    sendRecoveryBtn.addEventListener('click', async () => {
      const email = document.getElementById('recoveryEmail').value.trim();
  
      if (!email) {
        alert('⚠️ Por favor ingresa tu correo electrónico.');
        return;
      }
  
      try {
        const response = await fetch('http://localhost:3000/api/auth/recover', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
  
        const data = await response.json();
  
        if (response.ok) {
          alert(`✅ ${data.message}`);
          forgotModal.style.display = 'none';
        } else {
          alert(`❌ ${data.message}`);
        }
      } catch (error) {
        console.error('❌ Error al conectar con el servidor:', error);
        alert('❌ Error de conexión con el servidor.');
      }
    });
  });
  