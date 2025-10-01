
document.addEventListener('DOMContentLoaded', function() {
    const formRegistro = document.getElementById('form-registro');
    if (formRegistro) {
        const checkboxTerminos = document.getElementById('terminos');
        const btnRegistro = document.getElementById('btn-registro');
        
        if (checkboxTerminos && btnRegistro) {
            checkboxTerminos.addEventListener('change', function() {
                btnRegistro.disabled = !this.checked;
            });
            
            formRegistro.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Registro enviado correctamente (esto es una demostración)');
            });
        }
    }

    // Boton ver mas
    const btnVerMas = document.getElementById('btn-ver-mas');
    if (btnVerMas) {
        btnVerMas.addEventListener('click', function() {
            const infoExtra = document.getElementById('info-extra');
            if (infoExtra.style.display === 'none') {
                infoExtra.style.display = 'block';
                this.textContent = 'Ver menos';
            } else {
                infoExtra.style.display = 'none';
                this.textContent = 'Ver más';
            }
        });
    }

    // Buscar productos
    const formBusqueda = document.getElementById('form-busqueda');
    if (formBusqueda) {
        formBusqueda.addEventListener('submit', function(e) {
            e.preventDefault();
            const termino = document.getElementById('input-busqueda').value;
            const resultados = document.getElementById('resultados-busqueda');
            
            resultados.innerHTML = `
                <h3>Resultados para la búsqueda de "${termino}"</h3>
                <p>iPhone 12 - $2,800 MXN</p>
                <p>Samsung S23 FE - $3,500 MXN</p>
                <p>iPhone 14 - $4,000 MXN</p>
                <p>Se encontraron 3 productos relacionados con "${termino}"</p>
            `;
        });
    }
});

// agregar al carrito solo solo mensaje aun no hace nada
function agregarAlCarrito() {
    alert('Producto agregado al carrito (esto es una demostración)');
}

// calcular total del carrito
function calcularTotal() {
    const cantidades = document.querySelectorAll('.cantidad');
    let total = 0;
    
    cantidades.forEach((input, index) => {
        const precios = [2800, 3500, 4000]; // Precios fijos
        const cantidad = parseInt(input.value);
        const subtotal = precios[index] * cantidad;
        
        // Actualizar subtotal en la tabla
        const subtotalElements = document.querySelectorAll('.subtotal');
        subtotalElements[index].textContent = `$${subtotal.toLocaleString()} MXN`;
        
        total += subtotal;
    });
    
    document.getElementById('total-carrito').textContent = `$${total.toLocaleString()} MXN`;
}
