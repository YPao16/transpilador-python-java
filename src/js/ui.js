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
}