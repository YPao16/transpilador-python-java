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
}