document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formSoporte');
    
    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre');
            const correo = document.getElementById('correo');
            const dispositivo = document.getElementById('dispositivo');
            const falla = document.getElementById('falla');
            
            const errNombre = document.getElementById('errorNombre');
            const errCorreo = document.getElementById('errorCorreo');
            const errDispositivo = document.getElementById('errorDispositivo');
            const errFalla = document.getElementById('errorFalla');
            
            let valido = true;

            if (nombre.value.trim().length < 3) {
                errNombre.classList.remove('d-none'); 
                nombre.classList.add('is-invalid');  
                valido = false;
            } else {
                errNombre.classList.add('d-none');   
                nombre.classList.remove('is-invalid');
                nombre.classList.add('is-valid');    
            }

            if (!correo.value.includes('@') || correo.value.trim().length < 5) {
                errCorreo.classList.remove('d-none');
                correo.classList.add('is-invalid');
                correo.classList.remove('is-valid');
                valido = false;
            } else {
                errCorreo.classList.add('d-none');
                correo.classList.remove('is-invalid');
                correo.classList.add('is-valid');
            }

            if (dispositivo.value === "") {
                errDispositivo.classList.remove('d-none');
                dispositivo.classList.add('is-invalid');
                dispositivo.classList.remove('is-valid');
                valido = false;
            } else {
                errDispositivo.classList.add('d-none');
                dispositivo.classList.remove('is-invalid');
                dispositivo.classList.add('is-valid');
            }

            if (valido) {
                alert('¡Registro de Postulación Exitoso! .');

                
                formulario.reset();
                
                [nombre, correo, dispositivo].forEach(elemento => {
                    if (elemento) elemento.classList.remove('is-valid');
                });
            }
        });
    }
});
