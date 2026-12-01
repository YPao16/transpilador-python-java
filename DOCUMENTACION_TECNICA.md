# Documentación técnica

## 1. Resumen

El proyecto es una aplicación web de transpilación bidireccional entre Python y Java. Se compone de una interfaz web administrada con JavaScript modular y una API REST de autenticación basada en Express y SQLite.

## 2. Arquitectura

```text
Navegador
  ├── public/index.html
  ├── src/js/index.js
  ├── src/js/validador.js
  ├── src/js/transpilador.js
  ├── src/js/Provider.js
  ├── src/js/MiReducer.js
  └── src/css/styles.css
             │
             │ HTTP JSON (puerto 4000)
             ▼
Express API
  ├── server/index.js
  └── server/db.js
             │
             ▼
SQLite: server/usuarios.db
```

## 3. Estructura del proyecto

| Ruta | Responsabilidad |
|---|---|
| `public/index.html` | Marcado de autenticación y editores. |
| `src/js/index.js` | Inicialización de eventos y coordinación de la interfaz. |
| `src/js/rutas.js` | Alterna entre autenticación y transpilador según la sesión. |
| `src/js/Provider.js` | Estado global de sesión y persistencia local. |
| `src/js/MiReducer.js` | Cambios de estado de inicio y cierre de sesión. |
| `src/js/type.js` | Tipos de acciones del estado. |
| `src/js/validador.js` | Validación básica de sintaxis y patrones admitidos. |
| `src/js/transpilador.js` | Conversión entre Python y Java. |
| `src/js/ui.js` | Alertas, ejemplo Python y copia al portapapeles. |
| `src/css/styles.css` | Diseño visual adaptable. |
| `server/index.js` | Endpoints de registro e inicio de sesión. |
| `server/db.js` | Conexión SQLite y creación de la tabla. |
| `webpack.config.js` | Entrada, empaquetado y servidor de desarrollo. |

## 4. Flujo de autenticación

1. El cliente envía `usuario`, `password` y, en registro, `confirmPassword`.
2. Express valida datos obligatorios y reglas de contraseña.
3. SQLite consulta si el usuario existe.
4. `bcryptjs` genera o compara un hash con 10 rondas.
5. La interfaz guarda únicamente el nombre de usuario en `localStorage`.
6. El estado de sesión se administra con `Provider`, `MiReducer` y `TYPES`.

La API no utiliza tokens ni sesiones server-side. Por ello, `localStorage` controla la interfaz, pero no representa autenticación segura para recursos protegidos.

## 5. API REST

URL base: `http://localhost:4000/api`

### Registrar usuario

`POST /register`

Body:

```json
{
  "usuario": "paola",
  "password": "Clave!123",
  "confirmPassword": "Clave!123"
}
```

Respuestas principales:

- `201`: usuario registrado.
- `400`: campos vacíos, contraseña inválida o confirmación distinta.
- `409`: usuario existente.
- `500`: error interno.

### Iniciar sesión

`POST /login`

Body:

```json
{
  "usuario": "paola",
  "password": "Clave!123"
}
```

Respuestas principales:

- `200`: credenciales válidas.
- `400`: datos obligatorios ausentes.
- `401`: credenciales incorrectas.
- `500`: error interno.

## 6. Modelo de datos

Tabla `usuarios`:

| Columna | Tipo | Restricción |
|---|---|---|
| `id` | INTEGER | Clave primaria autoincremental |
| `usuario` | TEXT | Obligatorio y único |
| `password_hash` | TEXT | Obligatorio |
| `creado_en` | DATETIME | Fecha predeterminada |

## 7. Motor de transpilación

La clase `TranspiladorPythonJava` recorre las líneas fuente, controla indentación con una pila y genera una clase `Main` con método `main`. También separa funciones definidas con `def`.

La clase `TranspiladorJavaPython` reconoce elementos básicos de Java y genera sentencias Python. El nivel de bloque se controla mediante una variable numérica.

Antes de ejecutar el motor, `Validador.validarCodigo` verifica:

- Contenido vacío.
- Cadenas sin cerrar.
- Paréntesis, corchetes y llaves.
- Patrones válidos por dirección.
- Presencia de al menos una instrucción ejecutable.

## 8. Scripts disponibles

| Comando | Función |
|---|---|
| `npm start` | Servidor de desarrollo Webpack en el puerto 3005. |
| `npm run build` | Compilación de producción en `dist/`. |
| `npm run api` | Inicio de la API en el puerto 4000. |

## 9. Dependencias principales

Producción:

- `express`
- `cors`
- `bcryptjs`
- `sqlite3`

Desarrollo:

- `webpack`
- `webpack-cli`
- `webpack-dev-server`
- `html-webpack-plugin`
- `babel-loader`
- `@babel/core`
- `@babel/preset-env`
- `css-loader`
- `style-loader`

## 10. Despliegue local

1. Instalar dependencias con `npm install`.
2. Iniciar API con `npm run api`.
3. Iniciar interfaz con `npm start`.
4. Crear la compilación con `npm run build`.
5. Mantener API e interfaz disponibles simultáneamente durante las pruebas.

## 11. Pruebas realizadas

Se realizó una compilación de producción con:

```bash
npm run build
```

Resultado: webpack compiló correctamente y generó `dist/bundle.js` y `dist/index.html`.

Recomendación de prueba manual:

1. Registrar un usuario nuevo.
2. Rechazar una contraseña sin mayúscula o carácter especial.
3. Registrar el usuario y iniciar sesión.
4. Transpilar el ejemplo Python a Java.
5. Cambiar dirección y cargar el ejemplo Java.
6. Transpilar el ejemplo Java a Python.
7. Verificar validación con código vacío y paréntesis incompletos.
8. Copiar el resultado y cerrar la sesión.

## 12. Riesgos y mejoras futuras

- Incorporar tokens y expiración de sesiones.
- Limitar intentos de inicio de sesión.
- Validar usuarios con longitud y caracteres permitidos.
- Añadir pruebas automatizadas unitarias y de extremo a extremo.
- Utilizar un AST o parser real para mejorar la traducción semántica.
- Traducir funciones y clases con mayor precisión.
- Crear variables con tipos Java inferidos de manera más completa.
- Gestionar configuración de puertos mediante variables de entorno.

## 13. Despliegue en GitHub Pages y Render

GitHub Pages solo aloja recursos estáticos, por lo que la interfaz se publica
en Pages y la API se ejecuta en Render. El workflow
`.github/workflows/deploy-pages.yml` compila el cliente con la ruta base del
repositorio y obtiene la URL de la API desde la variable de Actions `API_URL`.
Esta variable debe terminar en `/api/`.

El archivo `render.yaml` describe el servicio de Express, fija `FRONTEND_URL`
para CORS (solo el origen `https://ypao16.github.io`, sin la ruta del
repositorio) y configura `DB_PATH` dentro del disco persistente `/var/data`.
El servicio utiliza `process.env.PORT`, que es el puerto asignado por Render.
El disco persistente evita perder los usuarios al reiniciar o volver a desplegar
el servicio; el plan de Render que proporciona discos persistentes puede tener
costo.

Pasos de configuración:

1. Crear un Blueprint en Render desde el repositorio y desplegar el servicio.
2. Copiar la URL pública del servicio y añadir `/api/`.
3. Guardarla como variable de repositorio `API_URL` en
   **Settings → Secrets and variables → Actions → Variables**.
4. Seleccionar **GitHub Actions** como origen en **Settings → Pages**.
5. Ejecutar el workflow `Deploy GitHub Pages`.

La URL inicial de Pages es
`https://ypao16.github.io/transpilador-python-java/`. Si cambia el dominio o
usuario, actualizar `FRONTEND_URL` en Render al origen, sin la ruta.
