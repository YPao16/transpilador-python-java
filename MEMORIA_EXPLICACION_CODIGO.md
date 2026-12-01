---
pdf_options:
  format: A4
  printBackground: true
  margin:
    top: 18mm
    right: 16mm
    bottom: 18mm
    left: 16mm
---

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

