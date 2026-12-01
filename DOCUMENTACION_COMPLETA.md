---
pdf_options:
  format: A4
  printBackground: true
  margin:
    top: 18mm
    right: 15mm
    bottom: 18mm
    left: 15mm
---

# Documentación completa del proyecto

## Transpilador de Python a Java y Java a Python

**Tipo:** aplicación web educativa con autenticación local  
**Interfaz:** HTML, CSS y JavaScript  
**Servidor:** Node.js, Express y SQLite  
**Empaquetado:** Webpack y Babel  

---

# 1. Objetivo del proyecto

El proyecto permite a un usuario autenticado convertir fragmentos básicos de código entre Python y Java. La aplicación ofrece dos direcciones:

- Python -> Java.
- Java -> Python.

Antes de convertir el código, realiza validaciones de estructura y muestra alertas en caso de datos incompletos o sintaxis fuera de los patrones admitidos. El transpilador funciona con construcciones sencillas y no pretende reemplazar a herramientas profesionales basadas en árboles sintácticos completos.

# 2. Tecnologías utilizadas

| Tecnología | Dónde se usa | Para qué se usa |
|---|---|---|
| HTML5 | `public/index.html` | Define la estructura de autenticación y los editores. |
| CSS3 | `src/css/styles.css` | Diseña la interfaz adaptable y sus estados visuales. |
| JavaScript ES moderno | `src/js/*.js` | Implementa autenticación, estado, validación y conversión. |
| DOM API | Archivos de interfaz | Obtiene elementos, captura eventos y actualiza la página. |
| Fetch API | `src/js/index.js` | Envía usuario y contraseña a la API REST. |
| localStorage | `src/js/Provider.js` | Conserva el nombre del usuario en el navegador. |
| Node.js | `server/index.js`, `server/db.js` | Ejecuta la API y el acceso a la base de datos. |
| Express | `server/index.js` | Expone los endpoints de registro e inicio de sesión. |
| CORS | `server/index.js` | Permite que el puerto 3005 consulte el puerto 4000. |
| SQLite | `server/db.js`, `server/usuarios.db` | Guarda usuarios y contraseñas cifradas. |
| bcryptjs | `server/index.js` | Genera y verifica hashes de contraseñas. |
| Webpack | `webpack.config.js` | Empaqueta JavaScript y CSS para el navegador. |
| Babel | Configuración de Webpack | Traduce JavaScript moderno a una forma compatible. |
| webpack-dev-server | `webpack.config.js` | Sirve la aplicación durante el desarrollo. |
| HtmlWebpackPlugin | `webpack.config.js` | Genera `dist/index.html` desde la plantilla. |
| npm | `package.json` | Instala dependencias y ejecuta scripts. |

# 3. Requisitos y ejecución

## Instalación

```bash
npm install
```

## API de autenticación

```bash
npm run api
```

Se ejecuta en `http://localhost:4000`.

## Aplicación web

```bash
npm start
```

Se sirve en `http://localhost:3005`.

## Compilación de producción

```bash
npm run build
```

Genera `dist/index.html` y `dist/bundle.js`.

# 4. Arquitectura general

```text
index.html + CSS + JavaScript
            |
            | Webpack transforma módulos y recursos
            v
Interfaz ejecutándose en el navegador
            |
            | Fetch: POST JSON al puerto 4000
            v
Express recibe /api/register y /api/login
            |
            | Consultas SQL
            v
SQLite: tabla usuarios
```

El cliente gestiona la presentación y el transpilador. El servidor gestiona el registro y el acceso, aunque no utiliza sesiones o tokens. El nombre del usuario se conserva únicamente en `localStorage` para mostrar la interfaz autenticada.

# 5. Contenido de cada archivo

| Archivo | Contenido y responsabilidad |
|---|---|
| `package.json` | Nombre, versión, scripts y dependencias del proyecto. |
| `package-lock.json` | Versiones exactas de las dependencias y sus subdependencias. |
| `webpack.config.js` | Entrada, salida, reglas de Babel/CSS y servidor de desarrollo. |
| `public/index.html` | Interfaz HTML de inicio de sesión, registro y editores. |
| `src/css/styles.css` | Variables visuales, diseño, estados, formularios y diseño adaptable. |
| `src/js/index.js` | Inicializa el DOM, eventos, autenticación y botones principales. |
| `src/js/rutas.js` | Cambia entre autenticación y transpilador según el estado. |
| `src/js/Provider.js` | Mantiene la sesión y notifica cambios a los oyentes. |
| `src/js/MiReducer.js` | Aplica las acciones de inicio y cierre de sesión. |
| `src/js/type.js` | Define constantes `LOGIN` y `LOGOUT`. |
| `src/js/validador.js` | Comprueba código vacío, símbolos y patrones admitidos. |
| `src/js/transpilador.js` | Contiene los motores Python->Java y Java->Python. |
| `src/js/ui.js` | Gestiona alertas, ejemplo Python y copia al portapapeles. |
| `server/index.js` | Contiene la API Express y los endpoints. |
| `server/db.js` | Conecta SQLite y crea la tabla `usuarios`. |
| `server/usuarios.db` | Base de datos binaria que almacena los usuarios. |
| `dist/` | Resultado generado por Webpack; no se escribe manualmente. |

# 6. Explicación por bloques del código

## 6.1. `package.json`

Define el nombre del proyecto, los scripts `start`, `build` y `api`, y separa las dependencias de ejecución de las herramientas de desarrollo. También indica `server/index.js` como entrada principal.

## 6.2. `webpack.config.js`

- `entry` establece `src/js/index.js` como punto de inicio.
- `output` genera `dist/bundle.js`.
- `clean: true` elimina archivos anteriores de `dist`.
- El cargador de JavaScript usa Babel y excluye `node_modules`.
- Los archivos CSS pasan por `css-loader` y `style-loader`.
- HtmlWebpackPlugin crea la página HTML final.
- `devServer` sirve la aplicación en el puerto 3005 y abre el navegador.

## 6.3. `public/index.html`

Se divide en:

- Encabezado con el título dinámico.
- Caja de alertas.
- Tarjeta de autenticación con pestañas de inicio y registro.
- Campos de usuario y contraseña.
- Confirmación de contraseña y mensaje de requisitos.
- Barra de sesión activa.
- Dos áreas de texto: código fuente y código resultante.
- Controles para transpilar, cambiar dirección, limpiar y copiar.

La clase `hidden` oculta elementos hasta que JavaScript los activa.

## 6.4. `src/css/styles.css`

- Las variables `:root` centralizan colores, bordes y sombras.
- `body` aplica el fondo de la página y la tipografía.
- `.auth-card` y `.editor-panel` forman las tarjetas principales.
- `.alert` define mensajes de éxito, error y advertencia.
- Los textarea usan tipografía monoespaciada.
- Las media queries reducen columnas y espacios en pantallas pequeñas.
- Las pseudo-clases `focus-visible` muestran indicadores accesibles.

## 6.5. `src/js/index.js`

Sus bloques principales son:

1. Importa estilos, estado, rutas, validación, transpiladores e interfaz.
2. Define la URL de la API.
3. Define un ejemplo completo de Java.
4. Al cargar el DOM, obtiene todos los elementos necesarios.
5. Mantiene dos estados locales: `modo` y `direccion`.
6. Permite mostrar temporalmente una contraseña.
7. Cambia el título, etiquetas y ejemplos al invertir la dirección.
8. Suscribe la interfaz al estado del proveedor.
9. Captura el registro y inicio de sesión.
10. Valida los datos antes de llamar a la API.
11. Procesa errores de red y respuestas JSON.
12. Gestiona cierre de sesión, limpieza, copia y transpilación.

## 6.6. `src/js/rutas.js`

Recibe el estado global y alterna las vistas:

- Si `logged` y `usuario` existen, oculta autenticación y muestra el transpilador.
- Si no existe una sesión válida, oculta el transpilador y muestra autenticación.
- Actualiza el texto con el usuario activo.

## 6.7. `src/js/Provider.js`

Implementa un patrón simple de proveedor de estado:

- Al iniciarse, busca una sesión guardada en `localStorage`.
- Mantiene `state` y un conjunto de oyentes.
- `subscribe` permite registrar componentes interesados en cambios.
- `dispatch` ejecuta el reducer, guarda o elimina el usuario y notifica.
- `login` envía una acción `LOGIN`.
- `cerrar_sesion` envía una acción `LOGOUT`.

## 6.8. `src/js/MiReducer.js`

Define el estado inicial:

```text
logged: false
usuario: null
```

La acción `LOGIN` activa la sesión y guarda el usuario. `LOGOUT` desactiva la sesión y elimina el usuario del estado. Cualquier acción desconocida devuelve el estado sin cambios.

## 6.9. `src/js/type.js`

Contiene únicamente las constantes utilizadas por el provider y el reducer para evitar cadenas inconsistentes entre archivos.

## 6.10. `src/js/validador.js`

Contiene dos validaciones:

### Validación estructural

- Recorre el texto carácter por carácter.
- Ignora símbolos dentro de cadenas.
- Utiliza una pila para verificar paréntesis, corchetes y llaves.
- Detecta cadenas sin cerrar.
- Devuelve mensajes con la línea o el símbolo incorrecto.

### Validación por patrones

- En Java a Python usa expresiones regulares para reconocer declaraciones, clases, ciclos, excepciones y variables Java.
- En Python a Java reconoce estructuras, funciones, ciclos, asignaciones y llamadas básicas.
- Cuenta sentencias ejecutables.
- Informa si solo existen comentarios o si falta `:` al final de una estructura Python.

## 6.11. `src/js/transpilador.js`

### Clase `TranspiladorPythonJava`

Sus bloques realizan:

- Normalización de saltos de línea.
- Control de indentación mediante una pila.
- Conversión de funciones `def`.
- Conversión de `match/case`, `if/elif/else` y ciclos.
- Conversión de `try/except`, `return` y `print`.
- Conversión de asignaciones, arreglos y mapas.
- Inferencia sencilla de tipos Java.
- Generación de una clase `Main` con método `main`.
- División de argumentos respetando paréntesis y cadenas.
- Reemplazo de valores booleanos, operadores y referencias nulas.

### Clase `TranspiladorJavaPython`

Sus bloques realizan:

- Eliminación de declaraciones de clase y método `main`.
- Conversión de `if`, `else if`, `else`, `while` y `for`.
- Conversión de `try/catch`.
- Conversión de métodos sencillos a `def`.
- Conversión de `System.out.println`, `return`, arreglos y declaraciones.
- Reemplazo de `true`, `false`, `null`, `&&`, `||` y `!`.
- Eliminación de símbolos `;` y llaves.

## 6.12. `src/js/ui.js`

- `mostrarAlerta` actualiza texto y clase visual.
- `ocultarAlerta` limpia y oculta la caja.
- `copiarAlPortapapeles` usa la API moderna y tiene respaldo con `textarea`.
- `obtenerEjemploPython` devuelve el ejemplo predeterminado.

## 6.13. `server/index.js`

### Configuración

Se cargan Express, CORS, bcryptjs y la base de datos. Se crea la aplicación, se define el puerto 4000 y se habilita JSON y CORS.

### Validación de contraseña

Exige al menos seis caracteres, una mayúscula y un carácter especial.

### Endpoint `/api/register`

1. Extrae datos del cuerpo.
2. Verifica campos obligatorios.
3. Valida reglas de contraseña.
4. Comprueba coincidencia de contraseñas.
5. Consulta si el usuario ya existe.
6. Genera el hash bcrypt.
7. Inserta el usuario en SQLite.

### Endpoint `/api/login`

1. Extrae usuario y contraseña.
2. Consulta el usuario.
3. Compara la contraseña con el hash.
4. Devuelve éxito o credenciales incorrectas.

## 6.14. `server/db.js`

Construye la ruta hacia `usuarios.db`, abre SQLite y crea la tabla `usuarios` si no existe. Contiene una operación `serialize` para ejecutar la creación de tabla de forma controlada.

# 7. Base de datos

Tabla `usuarios`:

| Columna | Tipo | Descripción |
|---|---|---|
| `id` | INTEGER | Identificador autoincremental y clave primaria. |
| `usuario` | TEXT | Nombre único obligatorio. |
| `password_hash` | TEXT | Contraseña cifrada con bcrypt. |
| `creado_en` | DATETIME | Fecha de creación predeterminada. |

# 8. API REST

## POST `/api/register`

Body:

```json
{
  "usuario": "paola",
  "password": "Clave!123",
  "confirmPassword": "Clave!123"
}
```

Estados principales: 400, 409, 201 y 500.

## POST `/api/login`

Body:

```json
{
  "usuario": "paola",
  "password": "Clave!123"
}
```

Estados principales: 400, 401, 200 y 500.

# 9. Alcance y limitaciones

El transpilador utiliza expresiones regulares y manejo básico de indentación. No genera un AST completo, por lo que no admite de forma confiable:

- Herencia compleja.
- Generics avanzados.
- Librerías externas.
- Concurrencia y programación asíncrona.
- Sobrecarga compleja de métodos.
- Semántica exacta de tipos.
- Código con sintaxis no contemplada por los patrones.

---

# 10. Código fuente completo

Los siguientes bloques reproducen los archivos fuente principales del proyecto.


## package.json

```
{
  "name": "transpilador-python-java",
  "version": "1.0.0",
  "description": "Transpilador de Python a Java (y Java a Python) con autenticación en Express + SQLite y Webpack + Babel",
  "main": "server/index.js",
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production",
    "api": "node server/index.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "express": "^4.21.2",
    "sqlite3": "^5.1.7"
  },
  "devDependencies": {
    "@babel/core": "^7.26.0",
    "@babel/preset-env": "^7.26.0",
    "babel-loader": "^9.2.1",
    "css-loader": "^7.1.2",
    "html-webpack-plugin": "^5.6.3",
    "style-loader": "^4.0.0",
    "webpack": "^5.97.1",
    "webpack-cli": "^5.1.4",
    "webpack-dev-server": "^5.2.0"
  }
}```

## webpack.config.js

```
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/js/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      filename: 'index.html'
    })
  ],
  devServer: {
    static: './dist',
    port: 3005,
    open: true
  },
  mode: 'development'
};```

## public/index.html

```
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Transpilador Python ↔ Java</title>
</head>
<body>
  <div class="container">
    <header>
      <h1 id="titulo-transpilador">Transpilador <span>Python</span> ➔ <span>Java</span></h1>
    </header>

    <div id="alert-box" class="alert hidden"></div>

    <section id="auth-view" class="auth-card">
      <div class="auth-tabs">
        <button id="tab-login" class="tab-btn active" type="button">Iniciar Sesión</button>
        <button id="tab-register" class="tab-btn" type="button">Crear Cuenta</button>
      </div>

      <form id="auth-form" class="auth-form">
        <div class="form-group">
          <label for="auth-user">Usuario</label>
          <input id="auth-user" type="text" placeholder="Escribe tu usuario" />
        </div>

        <div class="form-group">
          <label for="auth-pass">Contraseña</label>
          <div class="password-field">
            <input id="auth-pass" type="password" placeholder="Mínimo 6 caracteres" autocomplete="current-password" />
            <button id="btn-peek-pass" class="password-peek" type="button" aria-label="Mostrar contraseña por un segundo">Ver</button>
          </div>
        </div>

        <div id="confirm-pass-group" class="form-group hidden">
          <label for="auth-pass-confirm">Confirmar contraseña</label>
          <div class="password-field">
            <input id="auth-pass-confirm" type="password" placeholder="Repite tu contraseña" autocomplete="new-password" />
            <button id="btn-peek-confirm" class="password-peek" type="button" aria-label="Mostrar confirmación por un segundo">Ver </button>
          </div>
        </div>

        <p id="password-hint" class="password-hint hidden">
          Usa al menos 6 caracteres, una mayúscula y un carácter especial.
        </p>

        <button id="btn-auth-submit" class="btn btn-primary" type="submit">Iniciar Sesión</button>
      </form>
    </section>

    <div id="transpilador-view" class="hidden">
      <div class="session-bar">
        <span id="usuario-activo"></span>
        <button id="btn-logout" class="btn-small" type="button">Cerrar Sesión</button>
      </div>

      <main class="editor-grid">
        <section class="editor-panel">
          <div class="panel-header">
            <label id="label-entrada" for="python-code">Código Fuente (Python)</label>
            <button id="btn-ejemplo" class="btn-small" type="button">Cargar Ejemplo</button>
          </div>
          <textarea id="python-code" placeholder="Escribe o pega tu código Python aquí..."></textarea>
        </section>

        <section class="editor-panel">
          <div class="panel-header">
            <label id="label-salida" for="java-code">Código Resultante (Java)</label>
            <button id="btn-copiar" class="btn-small" type="button">Copiar código resultante</button>
          </div>
          <textarea id="java-code" readonly placeholder="Aquí aparecerá el código Java transpilado..."></textarea>
        </section>
      </main>

      <footer class="controls">
        <button id="btn-transpilar" class="btn btn-primary" type="button">Transpilar Código</button>
        <button id="btn-cambiar-direccion" class="btn btn-secondary" type="button">Cambiar a: Java ➔ Python</button>
        <button id="btn-limpiar" class="btn btn-secondary" type="button">Limpiar Formulario</button>
      </footer>
    </div>
  </div>
</body>
</html>```

## src/css/styles.css

```
:root {
  --bg: #fff8f8;
  --surface: rgba(255, 255, 255, 0.9);
  --surface-solid: #ffffff;
  --border: #f0dce2;
  --border-strong: #e6c6d1;
  --accent: #bd5577;
  --accent-dark: #93405d;
  --accent-soft: #f9eaf0;
  --text: #33252b;
  --muted: #806d75;
  --shadow: 0 16px 40px rgba(90, 43, 61, 0.09);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  padding: 36px 20px;
  background:
    radial-gradient(ellipse at 10% 0%, rgba(245, 213, 224, 0.65), transparent 38%),
    linear-gradient(145deg, #fffafa 0%, var(--bg) 55%, #f8eef2 100%);
  color: var(--text);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.container {
  max-width: 1160px;
  margin: 0 auto;
}

header {
  margin-bottom: 28px;
  text-align: center;
}

header h1 {
  color: var(--text);
  font-size: clamp(1.8rem, 4vw, 2.45rem);
  font-weight: 750;
  letter-spacing: -0.045em;
}

header h1 span {
  color: var(--accent);
}

.alert {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 auto 20px;
  padding: 14px 18px;
  border: 1px solid transparent;
  border-radius: 14px;
  box-shadow: 0 8px 22px rgba(55, 37, 45, 0.07);
  font-size: 0.96rem;
  font-weight: 600;
  line-height: 1.45;
  animation: alert-appear 220ms ease-out;
}

.alert::before {
  display: grid;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  place-items: center;
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: 800;
}

.alert.hidden {
  display: none;
}

.alert.success {
  border-color: #c4e6d3;
  background: #f0faf4;
  color: #286547;
}

.alert.success::before {
  background: #d7f0e1;
  content: '✓';
}

.alert.error {
  border-color: #f1cbd0;
  background: #fff4f4;
  color: #963c4b;
}

.alert.error::before {
  background: #f9dfe2;
  content: '!';
}

.alert.warning {
  border-color: #f0dfb6;
  background: #fffaf0;
  color: #806221;
}

.alert.warning::before {
  background: #f8edcf;
  content: 'i';
  font-family: Georgia, serif;
  font-style: italic;
}

.auth-card,
.session-bar,
.editor-panel {
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow);
  backdrop-filter: blur(12px);
}

.auth-card {
  max-width: 440px;
  margin: 32px auto;
  padding: 28px;
  border-radius: 20px;
}

.auth-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 22px;
  padding: 5px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #fbf5f7;
}

.tab-btn {
  flex: 1;
  padding: 10px 12px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font: inherit;
  font-size: 0.92rem;
  font-weight: 650;
  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;
}

.tab-btn.active {
  background: var(--surface-solid);
  color: var(--accent-dark);
  box-shadow: 0 2px 8px rgba(70, 38, 51, 0.1);
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 7px;
  color: var(--text);
  font-size: 0.9rem;
  font-weight: 650;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: #fffdfd;
  color: var(--text);
  font: inherit;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.password-field {
  display: flex;
  align-items: stretch;
}

.password-field input {
  min-width: 0;
  border-radius: 10px 0 0 10px;
}

.password-peek {
  padding: 0 12px;
  border: 1px solid var(--border-strong);
  border-left: 0;
  border-radius: 0 10px 10px 0;
  background: var(--accent-soft);
  color: var(--accent-dark);
  cursor: pointer;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
}

.password-peek:hover {
  background: #f4dce5;
}

.password-peek:focus-visible {
  position: relative;
  outline: 3px solid rgba(189, 85, 119, 0.3);
  outline-offset: 2px;
}

.password-hint {
  margin: -4px 0 16px;
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.5;
}

.form-group input:focus,
textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(189, 85, 119, 0.14);
  outline: none;
}

.session-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  padding: 13px 18px;
  border-radius: 14px;
  color: var(--accent-dark);
  font-weight: 650;
}

.editor-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 20px;
}

.editor-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 18px;
  border-radius: 18px;
  transition: box-shadow 180ms ease, transform 180ms ease;
}

.editor-panel:focus-within {
  box-shadow: 0 18px 44px rgba(90, 43, 61, 0.13);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.panel-header label {
  color: var(--accent-dark);
  font-size: 0.96rem;
  font-weight: 750;
}

textarea {
  width: 100%;
  min-height: 340px;
  padding: 15px;
  resize: vertical;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #fffdfd;
  color: #392b31;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 0.9rem;
  line-height: 1.65;
  tab-size: 4;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

textarea::placeholder {
  color: #a38e97;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 11px;
}

.btn,
.btn-small {
  border-radius: 10px;
  cursor: pointer;
  font-family: inherit;
  font-weight: 650;
  transition: background 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
}

.btn {
  padding: 11px 18px;
  border: 1px solid transparent;
  font-size: 0.93rem;
}

.btn-primary {
  background: linear-gradient(135deg, var(--accent), #a84769);
  color: #ffffff;
  box-shadow: 0 5px 13px rgba(159, 67, 99, 0.2);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #a84769, var(--accent-dark));
  box-shadow: 0 7px 17px rgba(159, 67, 99, 0.26);
}

.btn-secondary,
.btn-small {
  border: 1px solid var(--border-strong);
  background: var(--accent-soft);
  color: var(--accent-dark);
}

.btn-secondary:hover,
.btn-small:hover {
  border-color: #d9a9b9;
  background: #f4dce5;
}

.btn-small {
  padding: 7px 11px;
  font-size: 0.82rem;
}

.btn:hover,
.btn-small:hover {
  transform: translateY(-1px);
}

.btn:focus-visible,
.btn-small:focus-visible,
.tab-btn:focus-visible {
  outline: 3px solid rgba(189, 85, 119, 0.3);
  outline-offset: 2px;
}

.hidden {
  display: none !important;
}

@keyframes alert-appear {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 760px) {
  body {
    padding: 24px 14px;
  }

  .editor-grid {
    grid-template-columns: 1fr;
  }

  textarea {
    min-height: 280px;
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 20px;
  }

  .editor-panel {
    padding: 14px;
  }

  .panel-header {
    align-items: flex-start;
  }

  .panel-header label {
    padding-top: 5px;
  }

  .controls .btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## src/js/type.js

```
export const TYPES = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT'
};```

## src/js/MiReducer.js

```
import { TYPES } from './type.js';

export const initialState = {
  logged: false,
  usuario: null
};

export function miReducer(state = initialState, action) {
  switch (action.type) {
    case TYPES.LOGIN:
      return {
        ...state,
        logged: true,
        usuario: action.payload.usuario
      };
    case TYPES.LOGOUT:
      return {
        ...state,
        logged: false,
        usuario: null
      };
    default:
      return state;
  }
}```

## src/js/rutas.js

```
export function aplicarRutas(state, { authView, transpiladorView, usuarioActivoEl }) {
  if (state.logged && state.usuario) {
    authView.classList.add('hidden');
    transpiladorView.classList.remove('hidden');
    usuarioActivoEl.textContent = `Sesión iniciada como: ${state.usuario}`;
  } else {
    transpiladorView.classList.add('hidden');
    authView.classList.remove('hidden');
    usuarioActivoEl.textContent = '';
  }
}```

## src/js/Provider.js

```
import { miReducer, initialState } from './MiReducer.js';
import { TYPES } from './type.js';

const STORAGE_KEY = 'transpilador_sesion_usuario';

function inicio() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (guardado) {
    return {
      logged: true,
      usuario: guardado
    };
  }
  return initialState;
}

class Provider {
  constructor() {
    this.state = inicio();
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  dispatch(action) {
    this.state = miReducer(this.state, action);
    if (action.type === TYPES.LOGIN && this.state.usuario) {
      localStorage.setItem(STORAGE_KEY, this.state.usuario);
    } else if (action.type === TYPES.LOGOUT) {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.notify();
  }

  login({ usuario }) {
    this.dispatch({
      type: TYPES.LOGIN,
      payload: { usuario }
    });
  }

  cerrar_sesion() {
    this.dispatch({
      type: TYPES.LOGOUT
    });
  }
}

const provider = new Provider();
export default provider;```

## src/js/ui.js

```
export class UI {
  static mostrarAlerta(mensaje, tipo = 'success') {
    const box = document.getElementById('alert-box');
    if (!box) return;

    box.textContent = mensaje;
    box.className = `alert ${tipo}`;
  }

  static ocultarAlerta() {
    const box = document.getElementById('alert-box');
    if (!box) return;

    box.textContent = '';
    box.className = 'alert hidden';
  }

  static copiarAlPortapapeles(texto) {
    if (!texto || !texto.trim()) {
      this.mostrarAlerta('No hay código resultante para copiar.', 'warning');
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(texto)
        .then(() => {
          this.mostrarAlerta('Código copiado al portapapeles.', 'success');
        })
        .catch(() => {
          this.copiarFallback(texto);
        });
    } else {
      this.copiarFallback(texto);
    }
  }

  static copiarFallback(texto) {
    const temp = document.createElement('textarea');
    temp.value = texto;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    this.mostrarAlerta('Código copiado al portapapeles.', 'success');
  }

  static obtenerEjemploPython() {
    return `nombre = "Paola"
limite = 3

if limite > 0:
    print("Hola " + nombre)
else:
    print("No hay saludos")

for i in range(limite):
    print(i)

try:
    resultado = 10 / limite
    print(resultado)
except:
    print("No se pudo calcular")`;
  }
}```

## src/js/validador.js

```
export class Validador {
  static validarCodigo(codigo, direccion = 'python-to-java') {
    if (!codigo || !codigo.trim()) {
      return {
        valido: false,
        mensaje: 'El área de código está vacía. Ingresa código antes de transpilar.'
      };
    }

    const pares = { ')': '(', ']': '[', '}': '{' };
    const apertura = new Set(['(', '[', '{']);
    const pila = [];
    let enCadena = false;
    let comillaActual = '';

    for (let i = 0; i < codigo.length; i++) {
      const ch = codigo[i];
      const anterior = codigo[i - 1];

      if ((ch === '"' || ch === "'") && anterior !== '\\') {
        if (!enCadena) {
          enCadena = true;
          comillaActual = ch;
        } else if (ch === comillaActual) {
          enCadena = false;
          comillaActual = '';
        }
        continue;
      }

      if (enCadena) continue;

      if (apertura.has(ch)) {
        pila.push(ch);
      } else if (pares[ch]) {
        const tope = pila.pop();
        if (tope !== pares[ch]) {
          return {
            valido: false,
            mensaje: `Error de sintaxis: símbolo '${ch}' sin abrir correctamente.`
          };
        }
      }
    }

    if (enCadena) {
      return {
        valido: false,
        mensaje: `Error de sintaxis: hay una cadena de texto (${comillaActual}) sin cerrar.`
      };
    }

    if (pila.length > 0) {
      return {
        valido: false,
        mensaje: 'Error de sintaxis: hay paréntesis, corchetes o llaves sin cerrar.'
      };
    }

    const lineas = codigo.replace(/\r\n/g, '\n').split('\n');
    let sentenciasValidas = 0;

    if (direccion === 'java-to-python') {
      const patronesJavaValidos = [
        /^(\/\/.*|\/\*.*\*\/|\*.*)$/,
        /^(import|package)\s+[\w.*]+\s*;?$/,
        /^(public\s+|private\s+|protected\s+)?(class|interface)\s+[A-Za-z_]\w*(\s+extends\s+[\w<>]+)?(\s+implements\s+[\w.,\s<>]+)?\s*\{?$/,
        /^(public|private|protected)?\s*(static\s+)?[\w<>[\]]+\s+[A-Za-z_]\w*\s*\([^)]*\)\s*(\{|;)?$/,
        /^(\}\s*)?else\s+if\s*\(.+\)\s*\{?$/,
        /^(\}\s*)?else\s*\{?$/,
        /^if\s*\(.+\)\s*\{?$/,
        /^while\s*\(.+\)\s*\{?$/,
        /^for\s*\(.+\)\s*\{?$/,
        /^switch\s*\(.+\)\s*\{?$/,
        /^(case\s+.+:|default\s*:)$/,
        /^try\s*\{?$/,
        /^(\}\s*)?catch\s*\([^)]*\)\s*\{?$/,
        /^(\}\s*)?finally\s*\{?$/,
        /^\{$/,
        /^\}\s*;?$/,
        /^break\s*;?$/,
        /^return(\s+.+)?\s*;?$/,
        /^[A-Za-z_][\w.[\]]*\s*\(.*\)\s*;?$/,
        /^(var|int|double|float|long|short|byte|boolean|char|String|Object|[\w<>[\]]+)\s+[A-Za-z_]\w*(\s*=\s*.+)?\s*;?$/,
        /^[A-Za-z_]\w*(\[[^\]]+\]|\.\w+)*\s*(\+\+|--|(\+|-|\*|\/|%)?=\s*.+)\s*;?$/
      ];

      for (let idx = 0; idx < lineas.length; idx++) {
        const trim = lineas[idx].trim();
        if (!trim) continue;

        const esJava = patronesJavaValidos.some((regex) => regex.test(trim));
        if (!esJava) {
          return {
            valido: false,
            mensaje: `Error de sintaxis en línea ${idx + 1}: "${trim}" no es una instrucción válida de Java.`
          };
        }

        if (!/^(\/\/|\/\*|\*|\{|\})$/.test(trim)) {
          sentenciasValidas++;
        }
      }

      if (sentenciasValidas === 0) {
        return {
          valido: false,
          mensaje: 'El código Java no contiene instrucciones ejecutables válidas.'
        };
      }

      return { valido: true, mensaje: '' };
    }

    const patronesPythonValidos = [
      /^#.*$/,
      /^(import|from)\s+[a-zA-Z_][\w.]*(\s+import\s+[a-zA-Z_*][\w.,\s]*)?$/,
      /^def\s+[a-zA-Z_]\w*\s*\([^)]*\)\s*:$/,
      /^class\s+[a-zA-Z_]\w*(\([^)]*\))?\s*:$/,
      /^if\s+.+\s*:$/,
      /^elif\s+.+\s*:$/,
      /^else\s*:$/,
      /^match\s+.+\s*:$/,
      /^case\s+.+\s*:$/,
      /^for\s+[a-zA-Z_]\w*(\s*,\s*[a-zA-Z_]\w*)*\s+in\s+.+\s*:$/,
      /^while\s+.+\s*:$/,
      /^try\s*:$/,
      /^except(\s+[a-zA-Z_]\w*(\s+as\s+[a-zA-Z_]\w*)?)?\s*:$/,
      /^finally\s*:$/,
      /^return(\s+.+)?$/,
      /^(break|continue|pass)$/,
      /^raise(\s+.+)?$/,
      /^[a-zA-Z_]\w*(\[[^\]]+\])?\s*(\+|-|\*|\/|%|\*\*)?=\s*.+$/,
      /^[a-zA-Z_][\w.]*\s*\(.*\)$/,
      /^f?(["']).*\1\s*;?$/
    ];

    for (let idx = 0; idx < lineas.length; idx++) {
      const trim = lineas[idx].trim();
      if (!trim) continue;

      if (/^(def|class|if|elif|else|for|while|try|except|finally|match|case)\b.*[^:]$/.test(trim)) {
        return {
          valido: false,
          mensaje: `Error de sintaxis en línea ${idx + 1}: falta ':' al final de la estructura.`
        };
      }

      const esPython = patronesPythonValidos.some((regex) => regex.test(trim));
      if (!esPython) {
        return {
          valido: false,
          mensaje: `Error de sintaxis en línea ${idx + 1}: "${trim}" no es una instrucción válida de Python.`
        };
      }

      if (!trim.startsWith('#')) {
        sentenciasValidas++;
      }
    }

    if (sentenciasValidas === 0) {
      return {
        valido: false,
        mensaje: 'El código solo contiene comentarios. Ingresa al menos una instrucción válida.'
      };
    }

    return { valido: true, mensaje: '' };
  }
}```

## src/js/index.js

```
import '../css/styles.css';
import provider from './Provider.js';
import { aplicarRutas } from './rutas.js';
import { Validador } from './validador.js';
import { TranspiladorPythonJava, TranspiladorJavaPython } from './transpilador.js';
import { UI } from './ui.js';

const API_URL = 'http://localhost:4000/api/';

const EJEMPLO_JAVA = `public class Main {
    public static void main(String[] args) {
        String nombre = "Paola";
        int limite = 3;
        if (limite > 0) {
            System.out.println("Hola " + nombre);
        } else {
            System.out.println("No hay saludos");
        }
        for (int i = 0; i < limite; i++) {
            System.out.println(i);
        }
        try {
            int resultado = 10 / limite;
            System.out.println(resultado);
        } catch (Exception e) {
            System.out.println("No se pudo calcular");
        }
    }
}`;

document.addEventListener('DOMContentLoaded', () => {
  const authView = document.getElementById('auth-view');
  const transpiladorView = document.getElementById('transpilador-view');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const authForm = document.getElementById('auth-form');
  const authUser = document.getElementById('auth-user');
  const authPass = document.getElementById('auth-pass');
  const authPassConfirm = document.getElementById('auth-pass-confirm');
  const confirmPassGroup = document.getElementById('confirm-pass-group');
  const passwordHint = document.getElementById('password-hint');
  const btnPeekPass = document.getElementById('btn-peek-pass');
  const btnPeekConfirm = document.getElementById('btn-peek-confirm');
  const btnAuthSubmit = document.getElementById('btn-auth-submit');
  const usuarioActivoEl = document.getElementById('usuario-activo');
  const btnLogout = document.getElementById('btn-logout');

  const tituloTranspilador = document.getElementById('titulo-transpilador');
  const labelEntrada = document.getElementById('label-entrada');
  const labelSalida = document.getElementById('label-salida');
  const inputCodigo = document.getElementById('python-code');
  const outputCodigo = document.getElementById('java-code');
  const btnTranspilar = document.getElementById('btn-transpilar');
  const btnCambiarDireccion = document.getElementById('btn-cambiar-direccion');
  const btnLimpiar = document.getElementById('btn-limpiar');
  const btnCopiar = document.getElementById('btn-copiar');
  const btnEjemplo = document.getElementById('btn-ejemplo');

  let modo = 'login';
  let direccion = 'python-to-java';

  const configurarVisualizacionTemporal = (input, button) => {
    let temporizador;

    const ocultar = () => {
      clearTimeout(temporizador);
      input.type = 'password';
      button.textContent = 'Ver 1 s';
    };

    button.addEventListener('click', () => {
      if (input.type === 'text') {
        ocultar();
        return;
      }

      input.type = 'text';
      button.textContent = 'Ocultar';
      clearTimeout(temporizador);
      temporizador = setTimeout(ocultar, 1000);
    });

    return ocultar;
  };

  const ocultarPassword = configurarVisualizacionTemporal(authPass, btnPeekPass);
  const ocultarConfirmacion = configurarVisualizacionTemporal(authPassConfirm, btnPeekConfirm);

  const actualizarInterfazDireccion = () => {
    const esPyAJava = direccion === 'python-to-java';

    tituloTranspilador.innerHTML = esPyAJava
      ? 'Transpilador <span>Python</span> ➔ <span>Java</span>'
      : 'Transpilador <span>Java</span> ➔ <span>Python</span>';

    labelEntrada.textContent = esPyAJava ? 'Código Fuente (Python)' : 'Código Fuente (Java)';
    labelSalida.textContent = esPyAJava ? 'Código Resultante (Java)' : 'Código Resultante (Python)';

    inputCodigo.placeholder = esPyAJava
      ? 'Escribe o pega tu código Python aquí...'
      : 'Escribe o pega tu código Java aquí...';

    outputCodigo.placeholder = esPyAJava
      ? 'Aquí aparecerá el código Java transpilado...'
      : 'Aquí aparecerá el código Python transpilado...';

    btnCambiarDireccion.textContent = esPyAJava
      ? 'Cambiar a: Java ➔ Python'
      : 'Cambiar a: Python ➔ Java';
  };

  actualizarInterfazDireccion();

  const renderRutas = (state) => {
    aplicarRutas(state, { authView, transpiladorView, usuarioActivoEl });
  };

  provider.subscribe(renderRutas);
  renderRutas(provider.getState());

  tabLogin.addEventListener('click', () => {
    modo = 'login';
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    btnAuthSubmit.textContent = 'Iniciar Sesión';
    confirmPassGroup.classList.add('hidden');
    passwordHint.classList.add('hidden');
    authPass.autocomplete = 'current-password';
    authPassConfirm.value = '';
    ocultarPassword();
    ocultarConfirmacion();
    UI.ocultarAlerta();
  });

  tabRegister.addEventListener('click', () => {
    modo = 'register';
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    btnAuthSubmit.textContent = 'Registrarse';
    confirmPassGroup.classList.remove('hidden');
    passwordHint.classList.remove('hidden');
    authPass.autocomplete = 'new-password';
    ocultarPassword();
    ocultarConfirmacion();
    UI.ocultarAlerta();
  });

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const usuario = authUser.value.trim();
    const password = authPass.value;
    const confirmPassword = authPassConfirm.value;
    const esRegistro = modo === 'register';

    if (!usuario) {
      UI.mostrarAlerta('El campo usuario es requerido!', 'error');
      return;
    }
    if (!password) {
      UI.mostrarAlerta('El campo contraseña es requerido!', 'error');
      return;
    }

    if (esRegistro) {
      if (password.length < 6) {
        UI.mostrarAlerta('La contraseña debe tener al menos 6 caracteres.', 'error');
        return;
      }
      if (!/[A-Z]/.test(password)) {
        UI.mostrarAlerta('La contraseña debe incluir al menos una mayúscula.', 'error');
        return;
      }
      if (!/[^A-Za-z0-9]/.test(password)) {
        UI.mostrarAlerta('La contraseña debe incluir al menos un carácter especial.', 'error');
        return;
      }
      if (!confirmPassword) {
        UI.mostrarAlerta('Confirma tu contraseña para continuar.', 'error');
        return;
      }
      if (password !== confirmPassword) {
        UI.mostrarAlerta('Las contraseñas no coinciden.', 'error');
        return;
      }
    }

    const endpoint = esRegistro ? `${API_URL}register` : `${API_URL}login`;

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, password, confirmPassword: esRegistro ? confirmPassword : undefined })
    })
      .then((respuesta) => respuesta.json())
      .then((respuestaJson) => {
        if (!respuestaJson.status) {
          UI.mostrarAlerta(respuestaJson.mensaje || 'Error al validar datos.', 'error');
          return;
        }

        if (!esRegistro) {
          provider.login({ usuario: respuestaJson.usuario });
          ocultarPassword();
          authForm.reset();
          UI.mostrarAlerta('Acceso correcto!', 'success');
        } else {
          authForm.reset();
          ocultarPassword();
          ocultarConfirmacion();
          tabLogin.click();
          UI.mostrarAlerta(respuestaJson.mensaje || 'Usuario registrado.', 'success');
        }
      })
      .catch(() => {
        UI.mostrarAlerta('No se pudo conectar con la API (http://localhost:4000).', 'error');
      });
  });

  btnLogout.addEventListener('click', () => {
    provider.cerrar_sesion();
    UI.mostrarAlerta('Cerrando sesión!', 'warning');
  });

  btnCambiarDireccion.addEventListener('click', () => {
    direccion = direccion === 'python-to-java' ? 'java-to-python' : 'python-to-java';
    inputCodigo.value = '';
    outputCodigo.value = '';
    actualizarInterfazDireccion();
    UI.mostrarAlerta(
      direccion === 'python-to-java'
        ? 'Dirección cambiada a Python ➔ Java.'
        : 'Dirección cambiada a Java ➔ Python.',
      'success'
    );
  });

  btnTranspilar.addEventListener('click', () => {
    const validacion = Validador.validarCodigo(inputCodigo.value, direccion);
    if (!validacion.valido) {
      outputCodigo.value = '';
      UI.mostrarAlerta(validacion.mensaje, 'error');
      return;
    }

    try {
      outputCodigo.value =
        direccion === 'python-to-java'
          ? TranspiladorPythonJava.transpilar(inputCodigo.value)
          : TranspiladorJavaPython.transpilar(inputCodigo.value);

      UI.mostrarAlerta('¡Transpilación completada con éxito!', 'success');
    } catch (error) {
      outputCodigo.value = '';
      UI.mostrarAlerta(`Error durante la transpilación: ${error.message}`, 'error');
    }
  });

  btnLimpiar.addEventListener('click', () => {
    inputCodigo.value = '';
    outputCodigo.value = '';
    UI.mostrarAlerta('Formulario limpiado correctamente.', 'warning');
  });

  btnCopiar.addEventListener('click', () => {
    UI.copiarAlPortapapeles(outputCodigo.value);
  });

  btnEjemplo.addEventListener('click', () => {
    inputCodigo.value =
      direccion === 'python-to-java' ? UI.obtenerEjemploPython() : EJEMPLO_JAVA;
    UI.mostrarAlerta('Código de ejemplo cargado.', 'success');
  });
});```

## src/js/transpilador.js

```
export class TranspiladorPythonJava {
  static transpilar(codigoPython) {
    const lineas = codigoPython.replace(/\r\n/g, '\n').split('\n');
    const pilaIndentacion = [0];
    const cuerpoMain = [];
    const funciones = [];
    let funcionActual = null;
    let dentroSwitch = false;
    let casoAbierto = false;

    const agregarLinea = (texto, nivelExtra = 0) => {
      const nivel = Math.max(0, (pilaIndentacion[pilaIndentacion.length - 1] || 0) + nivelExtra);
      const ind = '        '.concat('    '.repeat(nivel));
      const destino = funcionActual ? funcionActual.lineas : cuerpoMain;
      destino.push(`${ind}${texto}`);
    };

    const cerrarBloquesHasta = (indentActual) => {
      while (pilaIndentacion.length > 1 && indentActual < pilaIndentacion[pilaIndentacion.length - 1]) {
        pilaIndentacion.pop();
        const nivel = Math.max(0, pilaIndentacion[pilaIndentacion.length - 1] || 0);
        const ind = '        '.concat('    '.repeat(nivel));
        const destino = funcionActual ? funcionActual.lineas : cuerpoMain;

        if (dentroSwitch && pilaIndentacion.length === 1) {
          if (casoAbierto) {
            destino.push(`${ind}    break;`);
            casoAbierto = false;
          }
          destino.push(`${ind}}`);
          dentroSwitch = false;
        } else {
          destino.push(`${ind}}`);
        }

        if (funcionActual && pilaIndentacion.length === 1) {
          funciones.push(funcionActual.lineas.join('\n'));
          funcionActual = null;
        }
      }
    };

    for (const rawLine of lineas) {
      const sinComentario = rawLine.trim();
      if (!sinComentario || sinComentario.startsWith('#')) continue;

      const indentActual = rawLine.search(/\S|$/);
      if (indentActual < pilaIndentacion[pilaIndentacion.length - 1]) {
        cerrarBloquesHasta(indentActual);
      }

      const linea = sinComentario;

      // Cadena literal suelta tipo "hola mundo";
      const matchCadenaSuelta = linea.match(/^f?(["'])(.*)\1\s*;?$/);
      if (matchCadenaSuelta) {
        agregarLinea(`System.out.println("${this.escaparString(matchCadenaSuelta[2])}");`);
        continue;
      }

      // Función: def nombre(a, b):
      const matchDef = linea.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/);
      if (matchDef) {
        const [, nombre, paramsRaw] = matchDef;
        const params = paramsRaw
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => `Object ${p.split('=')[0].trim()}`)
          .join(', ');

        funcionActual = {
          lineas: [`    public static Object ${nombre}(${params}) {`]
        };
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      // switch (match / case)
      const matchMatch = linea.match(/^match\s+(.+)\s*:$/);
      if (matchMatch) {
        agregarLinea(`switch (${this.convertirExpresion(matchMatch[1])}) {`);
        dentroSwitch = true;
        casoAbierto = false;
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      const matchCase = linea.match(/^case\s+(.+)\s*:$/);
      if (matchCase && dentroSwitch) {
        if (casoAbierto) {
          agregarLinea('break;', -1);
        }
        const valorCaso = matchCase[1].trim();
        if (valorCaso === '_') {
          agregarLinea('default:', -1);
        } else {
          agregarLinea(`case ${this.convertirExpresion(valorCaso)}:`, -1);
        }
        casoAbierto = true;
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      // Condicionales
      const matchIf = linea.match(/^if\s+(.+)\s*:$/);
      if (matchIf) {
        agregarLinea(`if (${this.convertirExpresion(matchIf[1])}) {`);
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      const matchElif = linea.match(/^elif\s+(.+)\s*:$/);
      if (matchElif) {
        agregarLinea(`else if (${this.convertirExpresion(matchElif[1])}) {`);
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      if (/^else\s*:$/.test(linea)) {
        agregarLinea('else {');
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      // Ciclos
      const matchForRange = linea.match(
        /^for\s+([a-zA-Z_]\w*)\s+in\s+range\(([^)]+)\)\s*:$/
      );
      if (matchForRange) {
        const [, variable, argsRaw] = matchForRange;
        const args = argsRaw.split(',').map((a) => a.trim());
        let inicio = '0';
        let fin = '0';
        let paso = '1';

        if (args.length === 1) {
          fin = this.convertirExpresion(args[0]);
        } else if (args.length === 2) {
          inicio = this.convertirExpresion(args[0]);
          fin = this.convertirExpresion(args[1]);
        } else if (args.length >= 3) {
          inicio = this.convertirExpresion(args[0]);
          fin = this.convertirExpresion(args[1]);
          paso = this.convertirExpresion(args[2]);
        }

        agregarLinea(`for (int ${variable} = ${inicio}; ${variable} < ${fin}; ${variable} += ${paso}) {`);
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      const matchWhile = linea.match(/^while\s+(.+)\s*:$/);
      if (matchWhile) {
        agregarLinea(`while (${this.convertirExpresion(matchWhile[1])}) {`);
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      // Try / except
      if (/^try\s*:$/.test(linea)) {
        agregarLinea('try {');
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      if (/^except(\s+.+)?\s*:$/.test(linea)) {
        agregarLinea('} catch (Exception e) {');
        pilaIndentacion.push(indentActual + 4);
        continue;
      }

      // Return
      const matchReturn = linea.match(/^return(\s+(.+))?$/);
      if (matchReturn) {
        if (matchReturn[2]) {
          agregarLinea(`return ${this.convertirExpresion(matchReturn[2])};`);
        } else {
          agregarLinea('return null;');
        }
        continue;
      }

      // Print
      const matchPrint = linea.match(/^print\((.*)\)$/);
      if (matchPrint) {
        const contenido = matchPrint[1].trim();
        if (!contenido) {
          agregarLinea('System.out.println();');
        } else {
          const partes = this.dividirArgumentos(contenido).map((p) => this.convertirExpresion(p));
          agregarLinea(`System.out.println(${partes.join(' + " " + ')});`);
        }
        continue;
      }

      // Asignaciones y estructuras de datos
      const matchAsignacion = linea.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (matchAsignacion) {
        const [, nombreVar, valorRaw] = matchAsignacion;
        const valorTrim = valorRaw.trim();

        if (valorTrim === 'None') {
          agregarLinea(`Object ${nombreVar} = null;`);
        } else if (/^\[.*\]$/.test(valorTrim)) {
          const items = valorTrim.slice(1, -1).trim();
          const itemsConvertidos = items
            ? this.dividirArgumentos(items).map((x) => this.convertirExpresion(x)).join(', ')
            : '';
          agregarLinea(`Object[] ${nombreVar} = {${itemsConvertidos}};`);
        } else if (/^\{.*\}$/.test(valorTrim)) {
          const contenidoMapa = valorTrim.slice(1, -1).trim();
          if (!contenidoMapa) {
            agregarLinea(`Map<String, Object> ${nombreVar} = Map.of();`);
          } else {
            const pares = this.dividirArgumentos(contenidoMapa).map((par) => {
              const idxDosPuntos = par.indexOf(':');
              const clave = par.slice(0, idxDosPuntos).trim().replace(/^'|'$/g, '"');
              const val = this.convertirExpresion(par.slice(idxDosPuntos + 1).trim());
              return `${clave}, ${val}`;
            });
            agregarLinea(`Map<String, Object> ${nombreVar} = Map.of(${pares.join(', ')});`);
          }
        } else {
          const tipo = this.inferirTipoJava(valorTrim);
          agregarLinea(`${tipo} ${nombreVar} = ${this.convertirExpresion(valorTrim)};`);
        }
        continue;
      }

      agregarLinea(`${this.convertirExpresion(linea)};`);
    }

    cerrarBloquesHasta(0);

    const bloquesFunciones = funciones.length > 0 ? `${funciones.join('\n\n')}\n\n` : '';

    return [
      'import java.util.Map;',
      '',
      'public class Main {',
      bloquesFunciones + '    public static void main(String[] args) {',
      ...cuerpoMain,
      '    }',
      '}'
    ].join('\n');
  }

  static inferirTipoJava(valor) {
    if (/^f?(["']).*\1$/.test(valor) || valor.includes('+')) return 'String';
    if (/^(True|False)$/.test(valor)) return 'boolean';
    if (/^-?\d+\.\d+$/.test(valor)) return 'double';
    if (/^-?\d+$/.test(valor)) return 'int';
    return 'var';
  }

  static convertirExpresion(expr) {
    let res = expr.trim();

    // f-string básico: f"Hola {nombre}"
    const matchFString = res.match(/^f(["'])(.*)\1$/);
    if (matchFString) {
      const cuerpo = matchFString[2].replace(/\{([^}]+)\}/g, '" + ($1) + "');
      return `"${cuerpo}"`.replace(/\s*\+\s*""$/g, '').replace(/^""\s*\+\s*/g, '');
    }

    res = res
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\bNone\b/g, 'null')
      .replace(/\band\b/g, '&&')
      .replace(/\bor\b/g, '||')
      .replace(/\bnot\s+/g, '!');

    return res;
  }

  static dividirArgumentos(texto) {
    const resultado = [];
    let actual = '';
    let nivelParen = 0;
    let nivelCorchete = 0;
    let nivelLlave = 0;
    let enCadena = false;
    let comilla = '';

    for (let i = 0; i < texto.length; i++) {
      const ch = texto[i];
      const ant = texto[i - 1];

      if ((ch === '"' || ch === "'") && ant !== '\\') {
        if (!enCadena) {
          enCadena = true;
          comilla = ch;
        } else if (ch === comilla) {
          enCadena = false;
        }
        actual += ch;
        continue;
      }

      if (!enCadena) {
        if (ch === '(') nivelParen++;
        else if (ch === ')') nivelParen--;
        else if (ch === '[') nivelCorchete++;
        else if (ch === ']') nivelCorchete--;
        else if (ch === '{') nivelLlave++;
        else if (ch === '}') nivelLlave--;
        else if (ch === ',' && nivelParen === 0 && nivelCorchete === 0 && nivelLlave === 0) {
          resultado.push(actual.trim());
          actual = '';
          continue;
        }
      }

      actual += ch;
    }

    if (actual.trim()) resultado.push(actual.trim());
    return resultado;
  }

  static escaparString(str) {
    return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }
}

export class TranspiladorJavaPython {
  static transpilar(codigoJava) {
    const lineas = codigoJava.replace(/\r\n/g, '\n').split('\n');
    const salida = [];
    let nivelIndentacion = 0;
    let dentroDeMain = false;

    const indent = (nivel) => '    '.repeat(Math.max(0, nivel));

    for (const rawLine of lineas) {
      let linea = rawLine.trim();
      if (!linea) continue;

      if (/^(public\s+|private\s+|protected\s+)?class\s+\w+\s*\{?$/.test(linea)) {
        continue;
      }

      if (/public\s+static\s+void\s+main\s*\([^)]*\)\s*\{?$/.test(linea)) {
        dentroDeMain = true;
        continue;
      }

      if (linea === '}' || linea === '};') {
        if (nivelIndentacion > 0) {
          nivelIndentacion--;
        } else if (dentroDeMain) {
          dentroDeMain = false;
        }
        continue;
      }

      linea = linea.replace(/^\}?\s*else\s+if\s*\((.+)\)\s*\{?$/, (_, cond) => {
        if (nivelIndentacion > 0) nivelIndentacion--;
        return `elif ${this.convertirExpresion(cond)}:`;
      });

      if (/^\}?\s*else\s*\{?$/.test(linea)) {
        if (nivelIndentacion > 0) nivelIndentacion--;
        salida.push(`${indent(nivelIndentacion)}else:`);
        nivelIndentacion++;
        continue;
      }

      const matchIf = linea.match(/^if\s*\((.+)\)\s*\{?$/);
      if (matchIf) {
        salida.push(`${indent(nivelIndentacion)}if ${this.convertirExpresion(matchIf[1])}:`);
        nivelIndentacion++;
        continue;
      }

      const matchWhile = linea.match(/^while\s*\((.+)\)\s*\{?$/);
      if (matchWhile) {
        salida.push(`${indent(nivelIndentacion)}while ${this.convertirExpresion(matchWhile[1])}:`);
        nivelIndentacion++;
        continue;
      }

      const matchFor = linea.match(
        /^for\s*\(\s*(?:int|var|long)\s+(\w+)\s*=\s*([^;]+);\s*\1\s*(<=|<|>=|>)\s*([^;]+);\s*([^)]+)\)\s*\{?$/
      );
      if (matchFor) {
        const [, varName, inicio, op, limite, pasoRaw] = matchFor;
        const inicioPy = inicio.trim();
        let limitePy = limite.trim();
        let pasoPy = '';

        if (op === '<=' && /^\d+$/.test(limitePy)) {
          limitePy = String(Number(limitePy) + 1);
        }

        const pasoTrim = pasoRaw.trim();
        if (/^\w+\+\+$/.test(pasoTrim) || new RegExp(`^${varName}\\s*\\+=\\s*1$`).test(pasoTrim)) {
          pasoPy = '';
        } else if (/^\w+--$/.test(pasoTrim) || new RegExp(`^${varName}\\s*-=\\s*1$`).test(pasoTrim)) {
          pasoPy = ', -1';
        } else {
          const matchInc = pasoTrim.match(new RegExp(`^${varName}\\s*\\+=\\s*(.+)$`));
          if (matchInc) pasoPy = `, ${this.convertirExpresion(matchInc[1])}`;
        }

        const rango = pasoPy
          ? `range(${this.convertirExpresion(inicioPy)}, ${this.convertirExpresion(limitePy)}${pasoPy})`
          : inicioPy === '0'
            ? `range(${this.convertirExpresion(limitePy)})`
            : `range(${this.convertirExpresion(inicioPy)}, ${this.convertirExpresion(limitePy)})`;

        salida.push(`${indent(nivelIndentacion)}for ${varName} in ${rango}:`);
        nivelIndentacion++;
        continue;
      }

      if (/^try\s*\{?$/.test(linea)) {
        salida.push(`${indent(nivelIndentacion)}try:`);
        nivelIndentacion++;
        continue;
      }

      if (/^\}?\s*catch\s*\([^)]*\)\s*\{?$/.test(linea)) {
        if (nivelIndentacion > 0) nivelIndentacion--;
        salida.push(`${indent(nivelIndentacion)}except Exception as e:`);
        nivelIndentacion++;
        continue;
      }

      const matchMetodo = linea.match(
        /^(?:public|private|protected)?\s*(?:static\s+)?[\w<>[\]]+\s+(\w+)\s*\(([^)]*)\)\s*\{?$/
      );
      if (matchMetodo) {
        const [, nombreMetodo, paramsRaw] = matchMetodo;
        const params = paramsRaw
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => p.split(/\s+/).pop())
          .join(', ');
        salida.push(`${indent(nivelIndentacion)}def ${nombreMetodo}(${params}):`);
        nivelIndentacion++;
        continue;
      }

      linea = linea.replace(/;$/, '').trim();
      if (!linea || linea === 'break') continue;

      const matchPrint = linea.match(/^System\.out\.print(?:ln)?\((.*)\)$/);
      if (matchPrint) {
        const contenido = this.convertirExpresion(matchPrint[1].trim());
        salida.push(`${indent(nivelIndentacion)}print(${contenido})`);
        continue;
      }

      const matchReturn = linea.match(/^return\s+(.+)$/);
      if (matchReturn) {
        salida.push(`${indent(nivelIndentacion)}return ${this.convertirExpresion(matchReturn[1])}`);
        continue;
      }

      const matchArray = linea.match(/^(?:[\w<>]+(?:\[\])?)\s+(\w+)\s*=\s*\{(.+)\}$/);
      if (matchArray) {
        const [, nombreVar, elementos] = matchArray;
        salida.push(`${indent(nivelIndentacion)}${nombreVar} = [${this.convertirExpresion(elementos)}]`);
        continue;
      }

      const matchDecl = linea.match(
        /^(?:var|int|double|float|long|short|byte|boolean|char|String|Object)\s+(\w+)\s*=\s*(.+)$/
      );
      if (matchDecl) {
        const [, nombreVar, valor] = matchDecl;
        salida.push(`${indent(nivelIndentacion)}${nombreVar} = ${this.convertirExpresion(valor)}`);
        continue;
      }

      const matchDeclSinValor = linea.match(
        /^(?:var|int|double|float|long|short|byte|boolean|char|String|Object)\s+(\w+)$/
      );
      if (matchDeclSinValor) {
        salida.push(`${indent(nivelIndentacion)}${matchDeclSinValor[1]} = None`);
        continue;
      }

      salida.push(`${indent(nivelIndentacion)}${this.convertirExpresion(linea)}`);
    }

    if (salida.length === 0) {
      return '# No se detectaron sentencias convertibles en el código Java.';
    }

    return salida.join('\n');
  }

  static convertirExpresion(expr) {
    return expr
      .replace(/\btrue\b/g, 'True')
      .replace(/\bfalse\b/g, 'False')
      .replace(/\bnull\b/g, 'None')
      .replace(/&&/g, ' and ')
      .replace(/\|\|/g, ' or ')
      .replace(/!(?!=)/g, ' not ')
      .replace(/\{([^{}]+)\}/g, '[$1]')
      .replace(/\s+/g, ' ')
      .trim();
  }
}```

## server/db.js

```
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'usuarios.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con SQLite:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite en:', dbPath);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;```

## server/index.js

```
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('./db');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const validarPassword = (password) => {
  if (typeof password !== 'string' || password.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'La contraseña debe incluir al menos una mayúscula.';
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'La contraseña debe incluir al menos un carácter especial.';
  }
  return null;
};

app.post('/api/register', (req, res) => {
  const { usuario, password, confirmPassword } = req.body;

  if (!usuario || !password || !confirmPassword) {
    return res.status(400).json({
      status: false,
      mensaje: 'Usuario, contraseña y confirmación son obligatorios.'
    });
  }

  const errorPassword = validarPassword(password);
  if (errorPassword) {
    return res.status(400).json({ status: false, mensaje: errorPassword });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({
      status: false,
      mensaje: 'Las contraseñas no coinciden.'
    });
  }

  db.get('SELECT id FROM usuarios WHERE usuario = ?', [usuario.trim()], async (err, fila) => {
    if (err) {
      return res.status(500).json({
        status: false,
        mensaje: 'Error interno al verificar usuario.'
      });
    }

    if (fila) {
      return res.status(409).json({
        status: false,
        mensaje: 'El nombre de usuario ya existe.'
      });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 10);
      db.run(
        'INSERT INTO usuarios (usuario, password_hash) VALUES (?, ?)',
        [usuario.trim(), passwordHash],
        function (insertErr) {
          if (insertErr) {
            return res.status(500).json({
              status: false,
              mensaje: 'No se pudo registrar el usuario.'
            });
          }

          return res.status(201).json({
            status: true,
            mensaje: 'Usuario registrado correctamente.'
          });
        }
      );
    } catch {
      return res.status(500).json({
        status: false,
        mensaje: 'Error al encriptar la contraseña.'
      });
    }
  });
});

app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({
      status: false,
      mensaje: 'Usuario y contraseña obligatorios.'
    });
  }

  db.get('SELECT id, usuario, password_hash FROM usuarios WHERE usuario = ?', [usuario.trim()], async (err, fila) => {
    if (err) {
      return res.status(500).json({
        status: false,
        mensaje: 'Error interno al consultar usuario.'
      });
    }

    if (!fila) {
      return res.status(401).json({
        status: false,
        mensaje: 'Credenciales incorrectas.'
      });
    }

    const coincide = await bcrypt.compare(password, fila.password_hash);
    if (!coincide) {
      return res.status(401).json({
        status: false,
        mensaje: 'Credenciales incorrectas.'
      });
    }

    return res.json({
      status: true,
      usuario: fila.usuario
    });
  });
});

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});```

## Archivos binarios y generados

### `server/usuarios.db`

Es una base de datos SQLite binaria. No puede representarse como texto de código. Contiene la tabla `usuarios` descrita anteriormente.

### `package-lock.json`

Es un archivo generado por npm que fija las versiones exactas de las dependencias. Su contenido se puede consultar directamente en el proyecto.

### `dist/`

Es la carpeta de salida producida por Webpack. Contiene `index.html` y `bundle.js` después de ejecutar `npm run build`.
