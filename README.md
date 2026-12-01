# Transpilador Python y Java

Aplicación web que permite:

- Registrar e iniciar sesión con usuarios almacenados en SQLite.
- Transpilar código de Python a Java.
- Transpilar código de Java a Python.
- Validar la estructura básica del código antes de convertirlo.
- Cargar ejemplos, limpiar los editores y copiar el resultado.

## Tecnologías

| Componente | Tecnología |
|---|---|
| Interfaz web | HTML5, CSS3 y JavaScript |
| Empaquetado | Webpack |
| Compatibilidad JavaScript | Babel |
| API REST | Node.js y Express |
| Contraseñas | bcryptjs |
| Base de datos | SQLite |
| Comunicación | Fetch API y CORS |

## Requisitos

- Node.js 18 o superior recomendado.
- npm.
- Dos terminales: una para la API y otra para la aplicación web.

## Instalación

```bash
npm install
```

## Ejecución

API:

```bash
npm run api
```

La API queda disponible en `http://localhost:4000`.

Aplicación web:

```bash
npm start
```

Webpack abre o sirve la aplicación en `http://localhost:3005`.

> Ejecuta primero la API y después la interfaz web.

## Generar la versión de producción

```bash
npm run build
```

Los archivos generados se guardan en la carpeta `dist/`.

## Uso rápido

1. Registra un usuario desde la pestaña **Crear Cuenta**.
2. Inicia sesión desde **Iniciar Sesión**.
3. Selecciona la dirección de transpilación.
4. Ingresa el código fuente o pulsa **Cargar Ejemplo**.
5. Pulsa **Transpilar Código**.
6. Copia el resultado con **Copiar código resultante**.

Consulta [Manual de usuario](MANUAL_USUARIO.md) para las instrucciones completas y [Documentación técnica](DOCUMENTACION_TECNICA.md) para la arquitectura, API y estructura del proyecto.
