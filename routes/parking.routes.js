// routes/parking.routes.js
import { Router } from 'express';
const router = Router();

// Aquí puedes definir las rutas relacionadas con los parqueaderos
router.get('/', (req, res) => {
  res.send('Rutas de parqueaderos funcionando 🚗');
});

export default router; // ¡Asegúrate de que esta línea esté presente!
