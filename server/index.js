const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;
const allowedOrigins = (
  process.env.FRONTEND_URL || 'http://localhost:3005,http://127.0.0.1:3005'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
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
  console.log(`API corriendo en el puerto ${PORT}`);
});