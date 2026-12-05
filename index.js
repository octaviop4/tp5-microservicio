const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const libros = [
    {id: 1, titulo: "Rayuela", stock: 3},
    {id: 2, titulo: "Martin Fierro", stock: 0},
    {id: 3, titulo: "El secreto de sus ojos", stock: 4}
];

app.get('/api/libros/:id', (req, res) => {
    const idLibro = parseInt(req.params.id);
    const libro = libros.find(l => l.id === idLibro);

    if (libro && libro.stock > 0) {
        return res.status(200).json(libro);
    } else {
        return res.status(404).json({ 
            mensaje: "Libro no existente o sin stock." 
        });
    }
});

app.listen(PORT, () => {
});