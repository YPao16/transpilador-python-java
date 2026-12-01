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
}