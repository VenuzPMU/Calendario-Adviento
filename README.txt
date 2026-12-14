DICIEMBRE CONTIGO · EMILY
Calendario de Adviento web en HTML, CSS y JavaScript puro.

PARA ABRIR
Descomprime el archivo ZIP y abre index.html con Chrome, Edge, Firefox o Safari. No requiere instalación. Mantén app.js, content.js, style.css y la carpeta media juntos.
Para probar las 24 puertas aunque todavía no sea diciembre, abre index.html?prueba.

CONTENIDO
Las 24 cartas y actividades están en content.js. Puedes editar títulos, mensajes, opciones, textos revelados y las fotos. Hay 12 retratos incluidos en media/. Los campos de foto usan rutas relativas.
El nombre y las dedicatorias se pueden editar en index.html. El año y zona horaria se configuran al inicio de app.js.

APERTURA
En uso normal, cada puerta aparece disponible desde su fecha a la medianoche de America/Lima. Las puertas pasadas siguen abiertas. Los días se mezclan en el tablero con posiciones fijas.
Esta versión comienza limpia: no muestra marcas de días vistos. Las elecciones y los tickets que Emily genere se guardan en el navegador de su dispositivo. No hay cuentas ni sincronización entre aparatos.

TICKETS DE UN SOLO CANJE
Los días 3, 5, 15 y 24 permiten elegir una opción, escoger la fecha y descargar un ticket PNG con código único. El enlace PNG queda visible para volver a descargarlo; en iPhone/iPad, si se abre la imagen, mantenla pulsada y elige Guardar imagen. Los vales son para una hora juntos, uñas pintadas, una cita elegida y la primera cita del 2027. Se genera un solo ticket por vale en ese navegador; el botón «Marcar como canjeado» registra que ya se utilizó y pide confirmación. El archivo descargado muestra la fecha y dice que es para un solo canje. Al ser una página estática, el registro se guarda solo en ese navegador: no se sincroniza con otro celular o computadora y no puede impedir técnicamente que alguien copie el PNG o borre los datos del navegador. Para que el canje se controle entre dispositivos se necesitaría una base de datos y un servicio de validación.

ANIMACIONES
Las puertas se abren con bisagra y muestran el interior; la entrada, las cartas y las fotos tienen transiciones breves. El movimiento se reduce automáticamente si el dispositivo tiene activada la opción «reducir movimiento».

PUBLICACIÓN
Para usarlo por enlace, sube el contenido de esta carpeta a un hosting estático que permita servir index.html. Prueba el enlace en celular y computadora. Mantén la carpeta media al mismo nivel que los archivos de código.
Las cartas y fotos están en el código/archivos públicos del sitio cuando se publica como página estática. Comparte el enlace solo con quienes quieras que vean el regalo.

ACCESIBILIDAD
Se puede usar con teclado. Los botones tienen etiquetas accesibles, el contenido respeta movimiento reducido y el diseño se adapta a pantallas pequeñas, tabletas y computadoras.
