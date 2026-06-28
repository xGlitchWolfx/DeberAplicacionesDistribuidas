# Deber Aplicaciones Distribuidas

Aplicacion hecha por Kevin Javier Chacon.

## Funcionalidad

La aplicacion muestra un mapa real del Ecuador con las provincias.

Al seleccionar una provincia se muestra su capital, area y poblacion estimada.

Los datos se guardan en MySQL, se consultan con dos servidores Flask y Nginx balancea las peticiones entre esos servidores.

La interfaz esta hecha con Node.js y JavaScript.

## Flask en esta app

Flask es la API de Python que consulta MySQL y devuelve los datos de las provincias en formato JSON.
