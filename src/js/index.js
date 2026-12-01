import '../css/styles.css';
import provider from './Provider.js';
import { aplicarRutas } from './rutas.js';
import { Validador } from './validador.js';
import { TranspiladorPythonJava, TranspiladorJavaPython } from './transpilador.js';
import { UI } from './ui.js';

const API_URL = process.env.API_URL || 'http://localhost:4000/api/';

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
        UI.mostrarAlerta('No se pudo conectar con la API. Intenta nuevamente más tarde.', 'error');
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
});