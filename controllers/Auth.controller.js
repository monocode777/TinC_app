// auth.controller.js
import { pool } from '../config/db.js';
import nodemailer from 'nodemailer';

// Registro de usuario
export const registerUser = async (req, res) => {
  try {
    console.log('📢 Entrando al controlador de registro');
    const { nombre, email, contraseña, telefono, tipo } = req.body;

    if (!nombre || !email || !contraseña || !telefono || !tipo) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const [resultado] = await pool.query(
      'INSERT INTO usuarios (nombre, email, contraseña, telefono, tipo) VALUES (?, ?, ?, ?, ?)',
      [nombre, email, contraseña, telefono, tipo]
    );

    res.status(201).json({ message: 'Usuario registrado con éxito', id: resultado.insertId });
  } catch (error) {
    console.error('❌ Error en el registro:', error);
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};

// Inicio de sesión
export const loginUser = async (req, res) => {
  try {
    console.log('📢 Entrando al controlador de login');
    const { email, contraseña } = req.body;

    if (!email || !contraseña) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const [usuarios] = await pool.query(
      'SELECT * FROM usuarios WHERE email = ? AND contraseña = ?',
      [email, contraseña]
    );

    if (usuarios.length === 0) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    const usuario = usuarios[0];
    res.status(200).json({ message: 'Inicio de sesión exitoso', usuario });
  } catch (error) {
    console.error('❌ Error al iniciar sesión:', error);
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
};
// Recuperar contraseña
export const recoverPassword = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'El correo es obligatorio' });
  }

  try {
    // Verifica si el usuario existe
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);

    if (usuarios.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // Configura transporte de correo (usa uno real en producción)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'edgarmojik99@gmail.com', // ⚠️ pon tu correo real
        pass: 'fsghs', // ⚠️ contraseña de app o real
      },
    });

    const mailOptions = {
      from: 'edgarmojik99@gmail.com',
      to: email,
      subject: 'fsghs',
      html: `
        <h2>Hola desde Tincar 🚗</h2>
        <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
        <a href="http://localhost:3000/reset-password?email=${encodeURIComponent(email)}">Restablecer contraseña</a>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Correo de recuperación enviado' });
  } catch (error) {
    console.error('❌ Error al enviar correo:', error);
    res.status(500).json({ message: 'Error al enviar el correo' });
  }
};
