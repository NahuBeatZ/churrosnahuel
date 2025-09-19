function abrirImagen(img) {
    // Crear lightbox si no existe
    let lightbox = document.querySelector('.lightbox');
    if(!lightbox){
        lightbox = document.createElement('div');
        lightbox.classList.add('lightbox');
        document.body.appendChild(lightbox);

        const imgElement = document.createElement('img');
        lightbox.appendChild(imgElement);

        lightbox.addEventListener('click', function(){
            lightbox.style.display = 'none';
        });
    }
    lightbox.querySelector('img').src = img.src;
    lightbox.style.display = 'flex';
}
