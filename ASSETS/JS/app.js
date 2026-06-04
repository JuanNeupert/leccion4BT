const botonIrArriba = document.getElementById('btn-arriba');

botonIrArriba.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const modal = document.getElementById('modal');
const cerrarModal = document.getElementById('cerrar-modal');

const botonesComprar = document.querySelectorAll('.btn-comprar');

botonesComprar.forEach((boton) => {

    boton.addEventListener('click', () => {

        modal.style.display = 'block';

    });

});


cerrarModal.addEventListener('click', () => {

    modal.style.display = 'none';

});
