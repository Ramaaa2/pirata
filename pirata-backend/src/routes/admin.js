const express = require('express');
const User = require('../models/User');
const Movie = require('../models/Movie');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

const auth = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ error: 'Token inválido' });
    }
};

// Crear usuario (solo admin)
router.post('/users', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'No admin' });
    const { username, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hash });
    await user.save();
    res.json({ message: 'Usuario creado' });
});

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.json({ token, role: user.role });
});

// Listar todas las películas (admin)
router.get('/movies', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'No admin' });
    res.json(await Movie.find());
});

// Aprobar película
router.patch('/movies/:id/approve', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'No admin' });
    await Movie.findByIdAndUpdate(req.params.id, { approved: true });
    res.json({ message: 'Aprobada' });
});

// Eliminar película
router.delete('/movies/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'No admin' });
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: 'Eliminada' });
});

module.exports = router;