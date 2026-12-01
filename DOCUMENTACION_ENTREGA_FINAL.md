---
pdf_options:
  format: A4
  printBackground: true
  margin:
    top: 22mm
    right: 18mm
    bottom: 22mm
    left: 18mm
---

# PROYECTO FINAL

## Transpilador bidirecional Python - Java

### Documentación técnica y explicación del código

<br>
<br>

**Asignatura:** ______________________________

**Profesor:** ________________________________

**Estudiante:** ______________________________

**Curso o período:** _________________________

**Fecha de entrega:** 1 de diciembre de 2026

<br>
<br>

**Tecnologías principales:** HTML5, CSS3, JavaScript, Node.js, Express, SQLite, bcryptjs, Webpack y Babel

<div style="page-break-after: always;"></div>

# Índice general

1. Resumen general del proyecto
2. Tecnologías utilizadas
3. Arquitectura y flujo de ejecución
4. Explicación detallada de HTML y CSS
5. Explicación detallada de JavaScript
6. Explicación detallada del validador
7. Explicación detallada de los motores de transpilación
8. Explicación detallada de la API y SQLite
9. Configuración de Webpack
10. Ejemplo completo de ejecución
11. Alcance y limitaciones
12. Código fuente completo

<div style="page-break-after: always;"></div>

# Explicación detallada del código

## Transpilador bidirecional Python - Java

Documento técnico con explicación funcional y de implementación.

---

# 1. Resumen general

Este proyecto convierte fragmentos básicos de Python a Java y de Java a Python. Además incorpora registro e inicio de sesión mediante una API y una base de datos SQLite.

La aplicación tiene dos partes claramente separadas:

1. **Cliente web:** HTML, CSS y JavaScript. Contiene la interfaz, valida el formulario, controla los eventos y presenta el transpilador.
2. **Servidor:** Node.js y Express. Recibe las credenciales, consulta SQLite y protege las contraseñas usando hashes bcrypt.

El transpilador no utiliza un compilador ni un árbol sintáctico completo. Analiza el texto línea por línea, aplica expresiones regulares y utiliza estructuras como pilas y arreglos para reproducir patrones sencillos.

---

# 2. Flujo completo de ejecución

## 2.1. Inicio de la aplicación

1. `index.html` define los elementos visuales.
2. Webpack toma `src/js/index.js` como punto de entrada.
3. `index.js` importa el CSS y los demás módulos.
4. Cuando el DOM está listo, se buscan los elementos con `getElementById`.
5. El `Provider` consulta `localStorage`.
6. `aplicarRutas` decide si se muestra autenticación o el transpilador.
7. Los escuchadores `addEventListener` quedan preparados para reaccionar a clics y envíos.

## 2.2. Registro

1. El usuario selecciona **Crear Cuenta**.
2. `modo` cambia a `"register"`.
3. JavaScript verifica usuario, contraseña, mayúscula, carácter especial y coincidencia.
4. Se ejecuta `fetch` hacia `/api/register`.
5. Express vuelve a comprobar los datos.
6. `bcryptjs` genera el hash.
7. SQLite guarda el usuario y el hash.
8. La interfaz vuelve automáticamente a iniciar sesión.

## 2.3. Inicio de sesión

1. El usuario envía el formulario.
2. JavaScript realiza una petición `POST` a `/api/login`.
3. SQLite busca al usuario.
4. `bcrypt.compare` compara la contraseña escrita con el hash.
5. Si coincide, Express devuelve `{ status: true, usuario }`.
6. `provider.login` cambia el estado global.
7. `localStorage` conserva el nombre de usuario.
8. `aplicarRutas` oculta autenticación y muestra el transpilador.

## 2.4. Transpilación

1. El usuario cambia la dirección si lo necesita.
2. Pulsa **Transpilar Código**.
3. `Validador.validarCodigo` verifica el texto.
4. Si existe un error, el resultado se limpia y se muestra una alerta.
5. Si el código es válido, se selecciona el motor correspondiente.
6. El motor recorre las líneas y construye el texto resultante.
7. Se asigna el resultado al segundo textarea.
8. El usuario puede copiarlo o limpiarlo.

---

# 3. Explicación de `public/index.html`

## 3.1. Cabecera y área de alertas

```html
<header>
  <h1 id="titulo-transpilador">
    Transpilador <span>Python</span> ➔ <span>Java</span>
  </h1>
</header>

<div id="alert-box" class="alert hidden"></div>
```

El encabezado contiene el título. Los elementos `span` permiten colorear Python y Java desde CSS. La caja de alertas tiene inicialmente la clase `hidden`, por lo que no aparece hasta que JavaScript elimina esa clase o cambia su clase a `success`, `warning` o `error`.

## 3.2. Pestañas de autenticación

Los botones `tab-login` y `tab-register` no presentan dos páginas distintas. Solo modifican variables y clases dentro de una misma tarjeta:

- `tab-login` activa el modo inicio.
- `tab-register` activa el modo registro.
- Al registrar se muestra el campo de confirmación.
- El mismo formulario envía a un endpoint distinto según `modo`.

## 3.3. Campos de contraseña

Los botones `btn-peek-pass` y `btn-peek-confirm` no desencriptan ni calculan nada. Cambian temporalmente el atributo `type` de un input de `"password"` a `"text"`.

El atributo `autocomplete` también cambia:

- `"current-password"` en inicio de sesión.
- `"new-password"` en registro.

Esto ayuda al navegador a identificar el propósito de cada campo.

## 3.4. Área de transpilación

El bloque `transpilador-view` contiene:

- Una barra que identifica al usuario activo.
- Un botón para cerrar sesión.
- Dos `textarea`: uno editable y otro de solo lectura.
- Botones para cargar ejemplos, transpilar, cambiar dirección y limpiar.

El textarea de salida tiene `readonly`, por lo que el usuario recibe el código generado, pero no lo modifica accidentalmente desde ese panel.

---

# 4. Explicación de `src/css/styles.css`

## 4.1. Variables visuales

```css
:root {
  --accent: #bd5577;
  --text: #33252b;
  --surface: rgba(255, 255, 255, 0.9);
}
```

Las variables `:root` funcionan como constantes globales del CSS. Permiten cambiar el tema modificando pocas líneas. Por ejemplo, `--accent` controla el color principal de botones, títulos y focos.

## 4.2. Diseño general

El selector universal elimina los márgenes predeterminados y aplica `box-sizing: border-box`. De esta forma, el ancho declarado de un elemento incluye padding y borde.

`body` aplica:

- Altura mínima de toda la ventana.
- Fondo con degradado y una luz radial.
- Tipografía general.
- Espaciado exterior.

## 4.3. Tarjetas y alertas

Las tarjetas utilizan borde, fondo semitransparente, sombra y efecto `backdrop-filter`. La alerta utiliza pseudo-elementos:

- `::before` crea el círculo con el icono.
- `.success` usa verde.
- `.error` usa rojo.
- `.warning` usa amarillo.

La clase `alert.hidden` tiene `display: none !important`, por lo que prevalece sobre otros estilos de `.alert`.

## 4.4. Formularios y textarea

Los campos tienen borde suave y una sombra al recibir foco. Los textarea utilizan una fuente monoespaciada para mostrar código con alineación uniforme.

El grid de editores usa dos columnas:

```css
.editor-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
```

Cada columna ocupa una fracción disponible. Con menos de 760 píxeles, cambia a una sola columna.

---

# 5. Explicación de `src/js/type.js`

Este archivo define las acciones reconocidas:

```javascript
export const TYPES = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT'
};
```

Su objetivo es evitar escribir literalmente `LOGIN` y `LOGOUT` en varios archivos. Si una cadena cambia, solo se modifica aquí.

---

# 6. Explicación de `src/js/MiReducer.js`

## Estado inicial

```javascript
export const initialState = {
  logged: false,
  usuario: null
};
```

El estado no contiene contraseña ni hash. Solo registra si existe una sesión y qué nombre de usuario se debe mostrar.

## `miReducer`

El reducer recibe:

- `state`: estado actual.
- `action`: instrucción que describe el cambio.

Si la acción es `LOGIN`, crea un nuevo objeto con `logged: true` y el usuario recibido. No modifica directamente el objeto anterior: usa spread para preservar una programación predecible.

Si es `LOGOUT`, elimina al usuario y deja `logged: false`.

Si no reconoce la acción, devuelve el mismo estado. Esta condición evita que el programa se rompa ante una acción desconocida.

---

# 7. Explicación de `src/js/Provider.js`

## La clave de almacenamiento

```javascript
const STORAGE_KEY = 'transpilador_sesion_usuario';
```

Esta clave identifica el único dato de sesión guardado en `localStorage`.

## Inicio del provider

```javascript
function inicio() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (guardado) {
    return { logged: true, usuario: guardado };
  }
  return initialState;
}
```

Cuando se carga el módulo, el provider pregunta si el navegador conserva un usuario. Si existe, reconstruye una sesión visual. Si no existe, usa el estado inicial.

Esta persistencia no significa que exista una autenticación segura: solo permite mantener el nombre visible después de recargar.

## Registro de oyentes

`listeners` contiene funciones suscritas. El método `subscribe` agrega una función y devuelve otra que la elimina.

```javascript
provider.subscribe(renderRutas);
```

Cada vez que cambia el estado, `notify` llama a todas las funciones suscritas. En este proyecto la función `renderRutas` vuelve a decidir qué vista mostrar.

## `dispatch`

`dispatch` realiza tres operaciones:

1. Ejecuta el reducer.
2. Sincroniza `localStorage`.
3. Notifica a los oyentes.

Cuando el usuario inicia sesión, guarda el nombre. Cuando cierra sesión, elimina la clave.

---

# 8. Explicación de `src/js/rutas.js`

```javascript
export function aplicarRutas(state, opciones) {
  if (state.logged && state.usuario) {
    authView.classList.add('hidden');
    transpiladorView.classList.remove('hidden');
  } else {
    transpiladorView.classList.add('hidden');
    authView.classList.remove('hidden');
  }
}
```

Esta función no inicia ni verifica la sesión. Recibe un estado ya construido y aplica el aspecto correspondiente.

El estado permanece centralizado en el provider. Así, cuando `logged` cambia, todas las vistas suscritas pueden reaccionar sin manipular directamente el DOM desde el reducer.

---

# 9. Explicación de `src/js/ui.js`

## Alertas

`mostrarAlerta(mensaje, tipo)` busca `alert-box`, inserta el texto y cambia su clase. Por ejemplo:

- `"success"` activa el icono verde.
- `"error"` activa el icono rojo.
- `"warning"` activa el icono amarillo.

`ocultarAlerta` elimina el texto y aplica `hidden`.

## Copiar al portapapeles

Primero se comprueba que el texto no esté vacío. Si está vacío, muestra una advertencia y termina.

Después utiliza la API moderna:

```javascript
navigator.clipboard.writeText(texto)
```

Si el navegador rechaza la operación o no ofrece esa API, ejecuta `copiarFallback`. El respaldo crea temporalmente un `textarea`, selecciona el texto y ejecuta `document.execCommand('copy')`.

## Ejemplo Python

El método `obtenerEjemploPython` devuelve una plantilla de cadena multilínea. Contiene variables, condicional, ciclo, división y manejo de excepciones.

---

# 10. Explicación de `src/js/index.js`

Este archivo coordina casi toda la interacción del cliente.

## 10.1. Importaciones

```javascript
import '../css/styles.css';
import provider from './Provider.js';
import { aplicarRutas } from './rutas.js';
import { Validador } from './validador.js';
import {
  TranspiladorPythonJava,
  TranspiladorJavaPython
} from './transpilador.js';
```

Cada importación tiene una responsabilidad distinta:

- El CSS se incluye en el paquete.
- El provider controla el estado.
- `aplicarRutas` modifica las vistas.
- `Validador` comprueba sintaxis básica.
- Los transpiladores producen el código destino.
- `UI` gestiona mensajes y copiado.

## 10.2. Ejemplo Java

`EJEMPLO_JAVA` es una cadena entre backticks. Esta sintaxis permite almacenar varias líneas sin unirlas con `+`. La aplicación carga esa cadena al pulsar **Cargar Ejemplo** cuando la dirección está configurada como Java -> Python.

## 10.3. Captura de elementos

Dentro de `DOMContentLoaded`, se utilizan referencias DOM almacenadas en constantes. Esto evita buscar el mismo elemento repetidamente.

Ejemplos:

- `authUser` representa el input de usuario.
- `inputCodigo` representa el área fuente.
- `outputCodigo` representa el área resultado.
- `btnTranspilar` representa el botón principal.

## 10.4. Visualización temporal de contraseña

La función `configurarVisualizacionTemporal` recibe un input y su botón.

Si el input cambia a texto, el temporizador anterior se cancela. Después se programa un `setTimeout` de mil milisegundos. Al finalizar, `ocultar` vuelve a cambiar el campo a contraseña y restaura el texto del botón.

La contraseña nunca se modifica: solo se cambia temporalmente su método de presentación.

## 10.5. Cambio de dirección

`direccion` puede tener dos valores:

- `"python-to-java"`.
- `"java-to-python"`.

Cuando cambia, `actualizarInterfazDireccion` modifica título, etiquetas, placeholder y texto del botón. Al cambiar dirección también se vacían los textarea para evitar mezclar códigos escritos en diferentes lenguajes.

## 10.6. Suscripción al estado

```javascript
provider.subscribe(renderRutas);
renderRutas(provider.getState());
```

La primera línea permite reaccionar a cambios futuros. La segunda aplica inmediatamente el estado actual cuando termina de cargar la página.

## 10.7. Pestañas

Al pulsar iniciar sesión:

- `modo` cambia a `"login"`.
- Se activa visualmente la pestaña.
- Se oculta confirmación y pista.
- Se restablece el texto del botón.

Al pulsar registro ocurre lo contrario.

La pestaña no realiza una petición por sí sola: espera el envío del formulario.

## 10.8. Validaciones del formulario

Antes de enviar cualquier petición, el cliente verifica que exista usuario y contraseña.

En registro también comprueba:

- Longitud mínima.
- Una letra mayúscula.
- Un carácter especial.
- Campo de confirmación.
- Coincidencia exacta.

Si una regla falla, `UI.mostrarAlerta` muestra el mensaje y el evento termina con `return`.

Las mismas reglas se repiten en el servidor. Esta redundancia es necesaria porque la interfaz mejora la experiencia, pero no debe considerarse segura por sí sola.

## 10.9. Petición `fetch`

```javascript
fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(datos)
})
```

El método POST indica que se envían datos para crear o verificar un usuario. `Content-Type` informa a Express que el cuerpo está codificado como JSON. `JSON.stringify` transforma el objeto JavaScript en texto JSON.

La cadena de promises realiza:

1. `.then(respuesta => respuesta.json())` convierte la respuesta HTTP en objeto.
2. `.then(respuestaJson => {...})` decide si hubo éxito o error.
3. `.catch(...)` captura un fallo de red o problemas al intentar consultar la API.

## 10.10. Respuesta de inicio

Si `status` es verdadero y el modo no es registro, `provider.login` activa la sesión. Después se oculta la contraseña temporalmente, se limpia el formulario y se muestra una alerta.

Si el modo es registro, se limpia el formulario, se vuelve a iniciar sesión y se muestra el mensaje recibido del servidor.

## 10.11. Botón de transpilación

Este bloque contiene el núcleo de uso:

```javascript
const validacion = Validador.validarCodigo(
  inputCodigo.value,
  direccion
);
```

Si falla, limpia el resultado y muestra el mensaje específico.

Si pasa, usa un condicional para elegir el motor:

- `"python-to-java"` -> `TranspiladorPythonJava`.
- `"java-to-python"` -> `TranspiladorJavaPython`.

El bloque `try/catch` evita que un error interno provoque que la interfaz deje de responder.

## 10.12. Limpiar, copiar y cargar ejemplo

- Limpiar asigna cadenas vacías a ambos editores.
- Copiar entrega el valor de salida a `UI.copiarAlPortapapeles`.
- Cargar ejemplo selecciona el ejemplo según la dirección actual.

---

# 11. Explicación de `src/js/validador.js`

## 11.1. Validación de contenido vacío

Primero se elimina la ambigüedad de espacios en blanco usando `codigo.trim()`. Si no queda texto, devuelve `valido: false`.

## 11.2. Pila de símbolos

El validador prepara:

- Un objeto que relaciona cierres con aperturas.
- Un conjunto con aperturas válidas.
- Una pila vacía.
- Variables para saber si se analiza dentro de una cadena.

Al recorrer el texto:

- Si encuentra `(`, `[` o `{`, agrega la apertura a la pila.
- Si encuentra `)`, `]` o `}`, obtiene el último símbolo agregado.
- Compara ambas apariciones.
- Si no coinciden, detecta un orden incorrecto.
- Si una cadena no termina, informa una cadena sin cerrar.
- Si la pila conserva elementos al final, faltan cierres.

El uso de `pop` significa que el último abierto debe ser el primero cerrado.

Ejemplo:

```text
([)] 
```

La pila detecta que `]` intentó cerrar `(`, aunque debería cerrar `[`.

## 11.3. Validación Java

Se crea un arreglo de expresiones regulares. Cada expresión representa una forma admitida de Java: comentarios, importaciones, clase, método, condicional, ciclo, excepción o declaración.

Para cada línea:

1. Se eliminan espacios laterales.
2. Se ignoran líneas vacías.
3. Se comprueba si coincide con al menos una expresión.
4. Si no coincide, devuelve el número de línea.
5. Los comentarios y llaves no cuentan como sentencias ejecutables.
6. Si no hay sentencias ejecutables, rechaza el código.

## 11.4. Validación Python

El arreglo reconoce encabezados, asignaciones, llamadas y cadenas. Antes de comprobar expresiones, busca estructuras que empiecen con `if`, `def`, `for`, etc. y no terminen en `:`.

Solo contar líneas que no sean comentarios permite rechazar archivos formados únicamente por comentarios.

Una limitación importante es que las expresiones regulares no comprenden el contexto completo de Python. Son suficientes para validar ejemplos incluidos, pero no reemplazan a un parser completo.

---

# 12. Explicación de `src/js/transpilador.js`

Este es el archivo central de conversión.

# 12.1. Estado inicial de Python -> Java

Al recibir el texto, se ejecuta:

```javascript
const lineas = codigoPython
  .replace(/\r\n/g, '\n')
  .split('\n');
```

Esto normaliza Windows y divide el texto para procesarlo línea por línea.

Se crean:

- `pilaIndentacion`: niveles de bloques abiertos.
- `cuerpoMain`: instrucciones que pertenecen a `main`.
- `funciones`: funciones detectadas.
- `funcionActual`: función que se está construyendo.
- Variables para controlar `switch/case`.

## 12.2. La función `agregarLinea`

Calcula el nivel desde el último elemento de la pila y añade espacios. Luego decide dónde guardar la instrucción:

- Dentro de una función: en `funcionActual.lineas`.
- Fuera de una función: en `cuerpoMain`.

El parámetro `nivelExtra` permite ajustar casos especiales, como `break` o una etiqueta de caso.

## 12.3. Cierre de bloques

`cerrarBloquesHasta(indentActual)` lee el nivel de indentación de la línea que acaba de aparecer.

Si una línea nueva está menos indentada que el bloque anterior, la función:

1. Extrae el nivel superior de la pila.
2. Agrega `}` al bloque Java.
3. Agrega `break` antes de cerrar un switch si todavía existe un caso abierto.
4. Guarda una función cuando vuelve al nivel de clase.

Este mecanismo imita la función de la indentación Python dentro del generador Java.

## 12.4. Línea de cadenas sueltas

Una cadena sola se convierte en una llamada de impresión:

```text
"hola" -> System.out.println("hola");
```

La función `escaparString` duplica diagonales y escapa comillas para que no rompan el resultado Java.

## 12.5. Funciones `def`

```javascript
^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:
```

Esta expresión captura el nombre y los parámetros.

Cada parámetro se convierte en `Object`:

```text
def sumar(a, b):
```

produce una declaración Java simplificada con dos parámetros de tipo `Object`. Esta conversión no infiere los tipos reales de forma avanzada.

Al encontrar el final del bloque, la función se guarda en el arreglo `funciones`.

## 12.6. Condicionales

Las expresiones capturan la condición sin los dos puntos:

- `if` -> `if (condición) {`.
- `elif` -> `else if (condición) {`.
- `else` -> `else {`.

Cada encabezado agrega un nivel a la pila de indentación.

## 12.7. Ciclo `for`

```python
for i in range(inicio, fin, paso):
```

se transforma en:

```java
for (int i = inicio; i < fin; i += paso) {
```

Si solo existe un argumento, se supone inicio cero. Si existen dos argumentos, el primero es inicio y el segundo límite. Si existen tres, el tercero es el incremento.

## 12.8. `while`

Convierte la condición y conserva los cuerpos gracias a la pila de indentación.

```text
while condición:
→ while (condición) {
```

## 12.9. `try/except`

Cada `try` se traduce a `try {`. Cada `except` se traduce a `} catch (Exception e) {`. La clase `Exception` funciona como traducción general, aunque no conserva clases de excepción específicas.

## 12.10. `return`

Si encuentra un valor, genera `return valor;`. Si no encuentra valor, genera `return null;`.

## 12.11. `print`

El texto dentro de `print` se divide respetando comas que aparecen dentro de llamadas, arreglos o cadenas.

Cada parte se convierte y se une con:

```javascript
` + " " + `
```

Así, varios argumentos quedan separados por un espacio en Java.

## 12.12. Asignaciones

La asignación distingue cuatro casos:

1. `None` -> `Object nombre = null;`.
2. Lista entre corchetes -> `Object[] nombre = {...};`.
3. Diccionario entre llaves -> `Map<String, Object> nombre = Map.of(...);`.
4. Valor normal -> inferencia de tipo.

### Inferencia de tipo

`inferirTipoJava` utiliza patrones simples:

- Cadena o suma -> `String`.
- `True` o `False` -> `boolean`.
- Número decimal -> `double`.
- Número entero -> `int`.
- Cualquier otra expresión -> `var`.

Esta inferencia es aproximada y no es una comprobación de tipos completa.

## 12.13. Expresiones

`convertirExpresion` reemplaza:

- `True` por `true`.
- `False` por `false`.
- `None` por `null`.
- `and` por `&&`.
- `or` por `||`.
- `not ` por `!`.

También intenta transformar f-strings:

```python
f"Hola {nombre}"
```

en una expresión de concatenación Java.

## 12.14. Resultado final Python -> Java

Cuando termina el recorrido:

1. Se cierran los bloques abiertos.
2. Se separa el texto de funciones.
3. Se agrega `import java.util.Map;`.
4. Se crea `public class Main`.
5. Se agregan las funciones.
6. Se crea `public static void main(String[] args)`.
7. Se insertan las instrucciones principales.
8. Se cierran la clase y el método.

---

# 13. Motor Java -> Python

## 13.1. Datos iniciales

La clase `TranspiladorJavaPython` mantiene:

- `lineas`: contenido separado.
- `salida`: líneas Python ya generadas.
- `nivelIndentacion`: profundidad actual.
- `dentroDeMain`: indica si se recorrió el método principal.

## 13.2. Filtrado de estructura Java

Se ignoran líneas como encabezados de clase y `main`. También se detecta `}` para disminuir la indentación y finalizar bloques.

## 13.3. Condicionales

La línea Java:

```java
if (limite > 0) {
```

pasa por `matchIf`, genera:

```python
if limite > 0:
```

y aumenta la indentación en una unidad.

`else if` primero disminuye el nivel y genera `elif`. `else` genera `else:`.

## 13.4. Ciclos

El patrón `for` captura:

- Nombre de variable.
- Valor inicial.
- Operador.
- Límite.
- Incremento o decremento.

Si encuentra `i++` o `i += 1`, genera `range(limite)`. Si existe otro incremento, lo agrega como tercer argumento de `range`.

Los límites inclusivos también reciben ajuste: `i <= 3` se transforma en `range(4)` para conservar el recorrido esperado.

## 13.5. `try/catch`

`try {` se convierte en `try:`. Un `catch` se convierte en `except Exception as e:`.

## 13.6. Métodos

El patrón de método extrae nombre y parámetros. Cada parámetro se reduce a su último componente.

Ejemplo:

```text
public static Object sumar(Object a, Object b)
```

se transforma en:

```text
def sumar(a, b):
```

Los modificadores y tipos Java se eliminan porque Python no los necesita en este traductor.

## 13.7. Salida, arreglo y declaración

- `System.out.println(valor);` -> `print(valor)`.
- `return valor;` -> `return valor`.
- `Object[] números = {1, 2};` -> `números = [1, 2]`.
- `int limite = 3;` -> `limite = 3`.
- Una variable sin valor -> `nombre = None`.
- Cualquier línea no reconocida conserva su expresión convertida.

Finalmente, si no se generó ninguna sentencia, devuelve un comentario indicando que no se detectaron instrucciones.

---

# 14. Explicación de `server/db.js`

## Importaciones

`path` permite construir rutas compatibles con el sistema operativo. `sqlite3.verbose()` habilita mensajes detallados.

## Construcción de la ruta

```javascript
const dbPath = path.join(__dirname, 'usuarios.db');
```

`__dirname` representa la carpeta `server`. El resultado apunta a `server/usuarios.db`.

## Apertura

`new sqlite3.Database(dbPath, callback)` abre o crea la base de datos. El callback informa si la operación falla o tiene éxito.

## Creación de tabla

`db.serialize` garantiza que las operaciones siguientes puedan ejecutarse de manera controlada.

La tabla contiene:

- `id`: identidad numérica.
- `usuario`: texto obligatorio y único.
- `password_hash`: hash obligatorio.
- `creado_en`: fecha predeterminada.

El módulo exporta `db`, permitiendo que `server/index.js` reutilice la misma conexión.

---

# 15. Explicación de `server/index.js`

## 15.1. Dependencias y configuración

Express crea el servidor. CORS permite el origen web del puerto 3005. `express.json()` interpreta cuerpos JSON enviados por `fetch`.

`PORT` fija el servidor en 4000.

## 15.2. Validación de contraseña

La función `validarPassword` devuelve:

- `null` si la contraseña cumple.
- Un mensaje si falla una regla.

No se puede iniciar registro si falta mayúscula, longitud mínima o carácter especial.

## 15.3. Ruta de registro

`app.post('/api/register', ...)` recibe el objeto.

Primero comprueba que existan los tres datos. Después valida las reglas y compara ambas contraseñas.

La consulta:

```javascript
db.get(
  'SELECT id FROM usuarios WHERE usuario = ?',
  [usuario.trim()],
  callback
);
```

usa parámetros `?`. Esto evita concatenar el usuario dentro del SQL y reduce riesgos de inyección.

Si el usuario existe, responde 409. Si no existe:

1. Ejecuta `bcrypt.hash(password, 10)`.
2. Inserta el usuario y el hash.
3. Responde 201 si la inserción tiene éxito.

## 15.4. Ruta de inicio

La consulta busca el usuario con `usuario.trim()`.

Si no existe una fila, responde 401 sin informar si el usuario o la contraseña son válidos por separado.

Si existe, ejecuta `bcrypt.compare(password, fila.password_hash)`. El resultado verdadero indica que la contraseña coincide con el hash.

## 15.5. Inicio del servidor

`app.listen` abre el puerto y registra un mensaje en consola.

---

# 16. Explicación de `webpack.config.js`

## Punto de entrada

```javascript
entry: './src/js/index.js'
```

Indica que Webpack comienza por este módulo y sigue sus imports.

## Salida

Webpack guarda `bundle.js` dentro de `dist`. `clean: true` elimina una salida anterior antes de generar una nueva.

## Cargador JavaScript

Todo JavaScript salvo `node_modules` pasa por `babel-loader`, que utiliza las opciones de Babel configuradas en el entorno.

## Cargador CSS

Los archivos CSS pasan primero por `css-loader` y luego por `style-loader`. Finalmente el código CSS se incorpora al paquete generado.

## HtmlWebpackPlugin

Toma `public/index.html` como plantilla y produce una versión dentro de `dist`.

## Servidor de desarrollo

Sirve archivos desde `dist`, utiliza el puerto 3005 y abre el navegador.

---

# 17. Ejemplo completo de flujo

Supongamos que el usuario escribe:

```python
limite = 3

for i in range(limite):
    print(i)
```

El flujo es:

1. `Validador` comprueba paréntesis y patrones.
2. `TranspiladorPythonJava` divide el texto en dos líneas más una vacía.
3. Detecta `limite = 3` e infiere `int`.
4. Genera `int limite = 3;`.
5. Detecta `for i in range(limite):`.
6. Genera `for (int i = 0; i < limite; i += 1) {`.
7. Detecta `print(i)` y genera `System.out.println(i);`.
8. Al llegar al fin, cierra el ciclo.
9. Construye `public class Main` y `public static void main`.
10. Inserta las líneas dentro del método.

Resultado aproximado:

```java
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        int limite = 3;
        for (int i = 0; i < limite; i += 1) {
            System.out.println(i);
        }
    }
}
```

---

# 18. Alcance real de las explicaciones

Las funciones explicadas en este documento forman una conversión de patrones, no una compilación entre lenguajes.

No realizan:

- Resolución completa de tipos.
- Resolución de alcance de variables.
- Importación automática de librerías externas.
- Conversión completa de clases.
- Generación de interfaces o herencia Java avanzada.
- Comprensión semántica de excepciones específicas.

Por ello, todo resultado generado debe revisarse antes de ejecutarse.


<div style="page-break-after: always;"></div>

# 12. Código fuente completo

Los siguientes bloques presentan el código real del proyecto. Cada archivo se muestra completo después de haber sido explicado durante el documento.


## Archivo: `package.json`

```json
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

## Archivo: `webpack.config.js`

```javascript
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

## Archivo: `public/index.html`

```html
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

## Archivo: `src/css/styles.css`

```css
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

## Archivo: `src/js/type.js`

```javascript
export const TYPES = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT'
};```

## Archivo: `src/js/MiReducer.js`

```javascript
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

## Archivo: `src/js/rutas.js`

```javascript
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

## Archivo: `src/js/Provider.js`

```javascript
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

## Archivo: `src/js/ui.js`

```javascript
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

## Archivo: `src/js/validador.js`

```javascript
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

## Archivo: `src/js/index.js`

```javascript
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

## Archivo: `src/js/transpilador.js`

```javascript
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

## Archivo: `server/db.js`

```javascript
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

## Archivo: `server/index.js`

```javascript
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

<div style="page-break-after: always;"></div>

# 13. Archivos adicionales

## `package-lock.json`

Archivo generado por npm que fija las versiones exactas de las dependencias.

## `server/usuarios.db`

Base de datos SQLite binaria que contiene la tabla `usuarios`.

## `dist/`

Carpeta generada por Webpack al ejecutar `npm run build`. Contiene `index.html` y `bundle.js`.

## Fin del documento
