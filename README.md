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

## Despliegue público

GitHub Pages publica el frontend estático. La API Express y la base SQLite
requieren un servicio Node.js aparte; la configuración incluida usa Render
con un disco persistente para que la base no se pierda al reiniciar.

1. Sube el repositorio a GitHub.
2. En Render, crea un **Blueprint** a partir del repositorio. Render detecta
   [`render.yaml`](render.yaml) y crea la API. El plan configurado usa disco
   persistente, que puede tener costo según el plan de Render.
3. Espera el despliegue y copia la URL de la API, por ejemplo
   `https://nombre-del-servicio.onrender.com/api/`.
4. En GitHub, abre **Settings → Secrets and variables → Actions → Variables**
   y crea la variable `API_URL` con esa URL completa, incluyendo `/api/`.
5. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como
   método de publicación.
6. Ejecuta el workflow **Deploy GitHub Pages** en la pestaña **Actions**, o
   sube un nuevo commit a `main`.
7. La página estará disponible en
   `https://ypao16.github.io/transpilador-python-java/`.

El workflow [`deploy-pages.yml`](.github/workflows/deploy-pages.yml) compila
Webpack con la ruta base necesaria para GitHub Pages y exige que `API_URL`
esté configurada antes de publicar. `DB_PATH` está preconfigurada en [`render.yaml`](render.yaml). `FRONTEND_URL`
debe ser el origen del sitio (dominio sin ruta), por ejemplo
`https://ypao16.github.io`; actualízala en Render si cambia el usuario o
dominio de GitHub Pages.

Para desarrollo local, `npm run api` y `npm start` siguen usando los puertos
4000 y 3005, respectivamente.

## Uso rápido

1. Registra un usuario desde la pestaña **Crear Cuenta**.
2. Inicia sesión desde **Iniciar Sesión**.
3. Selecciona la dirección de transpilación.
4. Ingresa el código fuente o pulsa **Cargar Ejemplo**.
5. Pulsa **Transpilar Código**.
6. Copia el resultado con **Copiar código resultante**.

Consulta [Manual de usuario](MANUAL_USUARIO.md) para las instrucciones completas y [Documentación técnica](DOCUMENTACION_TECNICA.md) para la arquitectura, API y estructura del proyecto.
