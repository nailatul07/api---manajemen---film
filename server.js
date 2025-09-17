const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3200;

let idSeq = 3; // Mulai dari ID berikutnya yang tersedia

let movies = [
    { id: 1, title: 'Parasite', director: 'Bong Joon-ho', year:2019},
    { id: 2, title: 'The Dark Knight', director: 'Nolan', year: 2008},
]

let directorIdSeq = 3;

let directors = [
    { id: 1, name: 'Bong Joon-ho', birthYear: 1969 },
    { id: 2, name: 'Nolan', birthYear: 1970 }
];

// === MIDDLEWARE ===
app.use(cors());
app.use(express.json());

// === ROUTES: MOVIES ===
app.get('/status', (req, res) => {
    res.json({
        ok: true,
        service: 'film-api',
        time: new Date().toISOString()
    })
});

// GET /movies - manampilkan semua film
app.get('/movies', (req, res) => {
    res.json(movies);
});

// GET /movies/:id - manampilkan satu film
app.get('/movies/:id', (req, res) => {
    const id = Number(req.params.id);
    const movie = movies.find(m => m.id === id);
    if (!movie) return res.status(404).json({ error: 'Movie tidak ditemukan' });
    res.json(movie);
});

// POST /movies - Membuat film baru
app.post('/movies', (req, res) => {
    const { title, director, year } = req.body || {};
    if (!title || !director || !year) {
        return res.status(400).json({ error: 'title, director, year wajib diisi' });
    }
    const newMovie = { id: idSeq++, title, director, year };
    movies.push(newMovie);
    res.status(201).json(newMovie);
});

// PUT /movies/:id - Memperbarui data film
app.put('/movies/:id', (req, res) => {
    const id = Number(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan'});
    }
    const { title, director, year } = req.body || {};
    const updatedMovie = { id, title, director, year };
    movies[movieIndex] = updatedMovie;
    res.json(updatedMovie);
});

// DELETE /movies/:id - Menghapus film
app.delete('/movies/:id', (req, res) => {
    const id = Number(req.params.id);
    const movieIndex = movies.findIndex(m => m.id === id);
    if (movieIndex === -1) {
        return res.status(404).json({ error: 'Movie tidak ditemukan'});
    }
    movies.splice(movieIndex, 1);
    res.status(204).send();
});

// === ROUTES: DIRECTORS ===
// GET /directors - menampilkan semua sutradara
app.get('/directors', (req, res) => {
    res.json(directors);
});

// GET /directors/:id - manampilkan satu sutradara
app.get('/directors/:id', (req, res) => {
    const id = Number(req.params.id);
    const director = directors.find(d => d.id === id);
    if (!director) {
        return res.status(404).json({ error: 'Director tidak ditemukan'});
    }
    res.json(director);
})

// POST / directors - Tambah stutradara baru
app.post('/directors', (req, res) => {
    const { name, birthYear } = req.body || {};
    if (!name || !birthYear) {
        return res.status(400).json({ error: 'name dan birthYear wajib diisi' });
    }
    const newDirector = { id: directorIdSeq++, name, birthYear };
    directors.push(newDirector);
    res.status(201).json(newDirector);
});

// PUT /directors/:id - Update data sutradara
app.put('/directors/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = directors.findIndex(d => d.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Director tidak ditemukan'});
    }
    const { name, birthYear } = req.body || {};
    const updateDirector = { id, name, birthYear };
    directors[index] = updateDirector;
    res.json(updateDirector);
});

// DELETE /directors/:id - Hapus stutrdara 
app.delete('/directors/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = directors.findIndex(d => d.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Director tidak ditemukan' });
    }
    directors.splice(index, 1);
    res.status(204).send();
});

// Middleware fallback untuk menangani rute 404 Not Found
app.use((req, res) => {
    res.status(404).json({ error: 'Rute tidak ditemukan' });
});

// Error handler terpusat
app.use((err, req, res, _nex) => {
    console.error('[ERROR]', err);
    res.status(500).json({ error: 'Terjadi kesalahan pada server' });
});

// Start server 
app.listen(PORT, () => {
    console.log(`Server aktif di http://localhost:${PORT}`);
});
