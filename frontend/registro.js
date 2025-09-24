document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOM cargado');

    const form = document.getElementById('registroForm');
    console.log('📊 Formulario encontrado:', form);

    if (!form) {
        alert('❌ No se encontró el formulario. Revisa el id y la ruta.');
        return;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        alert('✅ Evento submit detectado');

        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const contraseña = document.getElementById('contraseña').value;
        const telefono = document.getElementById('telefono').value;
        const tipo = document.getElementById('tipo').value;

        console.log('📊 Datos enviados:', { nombre, email, contraseña, telefono, tipo });

        try {
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, email, contraseña, telefono, tipo })
            });

            const data = await response.json();
            console.log('📥 Respuesta del servidor:', data);

            if (response.ok) {
                alert('✅ Registro exitoso. Serás redirigido al login');
                window.location.href = 'login.html';
            
            } else {
                alert(`❌ Error: ${data.message}`);
            }
        } catch (error) {
            console.error('❌ Error al conectar con el servidor:', error);
            alert('❌ Error de conexión con el servidor');
        }
    });
});
