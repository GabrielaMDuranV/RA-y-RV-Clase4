// DOM
document.addEventListener('DOMContentLoaded', () => {
    const counterDisplay = document.getElementById('counter');
    const downloadBtn1 = document.getElementById('downloadMarker1');
    const downloadBtn2 = document.getElementById('downloadMarker2');
    
    let counter = 0;
    
    const marker1 = document.getElementById('marker1');
    const marker2 = document.getElementById('marker2');
    
    if (marker1) {
        marker1.addEventListener('markerFound', () => {
            counter++;
            counterDisplay.textContent = counter;
        });
    }
    
    if (marker2) {
        marker2.addEventListener('markerFound', () => {
            counter++;
            counterDisplay.textContent = counter;
        });
    }
    
    // descargar marcadores
    function downloadMarker(imageUrl, fileName) {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    // URLs de  los marcadores
    const marker1Image = 'assets/markers/marcador1.png'; // Imagen para el marcador 1
    const marker2Image = 'assets/markers/marcador2.png'; // Imagen para el marcador 2
    
    //  botones de descarga
    downloadBtn1.addEventListener('click', () => {
        downloadMarker(marker1Image, 'marcador1.png');
    });
    
    downloadBtn2.addEventListener('click', () => {
        downloadMarker(marker2Image, 'marcador2.png');
    });
});