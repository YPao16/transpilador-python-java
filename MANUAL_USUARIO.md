# Manual de usuario

## 1. Propósito

Esta aplicación permite realizar conversiones básicas entre Python y Java mediante una interfaz gráfica, sin utilizar servicios externos.

## 2. Requisitos

- Navegador web actualizado.
- Node.js y npm instalados.
- API y aplicación web ejecutándose en el equipo.

## 3. Inicio de la aplicación

1. Abre una terminal en la carpeta del proyecto.
2. Ejecuta `npm run api`.
3. Abre una segunda terminal y ejecuta `npm start`.
4. Accede a `http://localhost:3005`.

## 4. Registro de usuario

1. Selecciona **Crear Cuenta**.
2. Escribe un nombre de usuario.
3. Ingresa una contraseña con:
   - Al menos 6 caracteres.
   - Al menos una mayúscula.
   - Al menos un carácter especial.
4. Confirma la contraseña.
5. Pulsa **Registrarse**.

El sistema muestra un mensaje si el usuario ya existe o si la contraseña no cumple las reglas.

## 5. Inicio de sesión

1. Selecciona **Iniciar Sesión**.
2. Ingresa el usuario y la contraseña registrados.
3. Pulsa **Iniciar Sesión**.

Al ingresar correctamente se muestra el área de edición y el nombre del usuario activo. La sesión también se conserva en el navegador mediante `localStorage`.

## 6. Transpilación de Python a Java

Esta es la dirección inicial.

1. Escribe código Python en el panel **Código Fuente (Python)**.
2. Pulsa **Transpilar Código**.
3. Consulta el resultado en **Código Resultante (Java)**.

Construcciones admitidas de forma básica:

- Variables y tipos numéricos, textos y booleanos.
- Listas y diccionarios.
- `print`.
- `if`, `elif`, `else`.
- `for` con `range`.
- `while`.
- `try` y `except`.
- `def`, parámetros y `return`.
- `match/case`.
- Comentarios iniciados con `#`.
- F-strings sencillos.

Ejemplo:

```python
nombre = "Paola"
limite = 3

if limite > 0:
    print("Hola " + nombre)
else:
    print("No hay saludos")

for i in range(limite):
    print(i)
```

## 7. Transpilación de Java a Python

1. Pulsa **Cambiar a: Java ➔ Python**.
2. Escribe o pega una clase Java en el panel izquierdo.
3. Pulsa **Transpilar Código**.

Construcciones admitidas de forma básica:

- Clase principal y método `main`.
- Métodos sencillos.
- Variables declaradas.
- Arreglos.
- `System.out.println`.
- `if`, `else if`, `else`.
- `while`.
- `for` clásico.
- `try` y `catch`.
- `return`.

Ejemplo:

```java
public class Main {
    public static void main(String[] args) {
        int limite = 3;
        if (limite > 0) {
            System.out.println(limite);
        }
    }
}
```

## 8. Herramientas adicionales

- **Cargar Ejemplo:** coloca un ejemplo según la dirección seleccionada.
- **Copiar código resultante:** copia el resultado al portapapeles.
- **Limpiar Formulario:** vacía los dos editores.
- **Cambiar dirección:** alterna el idioma fuente y destino.
- **Cerrar Sesión:** elimina la sesión activa del navegador.
- El botón **Ver** muestra temporalmente una contraseña durante un segundo.

## 9. Validaciones

Antes de transpilar, el sistema verifica:

- Que el área de código no esté vacía.
- Que no existan cadenas sin cerrar.
- Que los paréntesis, corchetes y llaves estén completos.
- Que las líneas pertenezcan a patrones admitidos por el idioma seleccionado.

Si se encuentra un error, se muestra una alerta y el resultado se deja vacío.

## 10. Alcance y limitaciones

El proyecto es un transpilador educativo y no pretende convertir aplicaciones completas. Puede no conservar el comportamiento exacto de código avanzado que use:

- Librerías externas.
- Programación orientada a objetos compleja.
- Generics avanzados.
- Programación asíncrona.
- Expresiones o sintaxis no contempladas por los validadores.
- Conversiones semánticas completas.

El resultado debe revisarse y probarse antes de utilizarlo en un programa real.
