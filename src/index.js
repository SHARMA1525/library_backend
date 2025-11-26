const express = require('express');
require('dotenv').config();
const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();
const app = express();

app.use(express.json());

app.get('/',(req, res)=> {
    res.send("ok")
})
app.post("/api/v1/books", async (req, res) => {
    const body = req.body;
    console.log(body);
    const result = await prisma.book.create({
        data: {
            title: body.title,
            summary: body.summary,
            isbn: body.isbn,
            url: body.url,
            author: {
                connect: { id: body.authorId }
            },
            genres: {
                create: body.genres.map(genreId=>({
                    genre: {
                        connect: { id: genreId }
                    }
                }))
            }
        }
    });
    res.json(result);
});
app.post("/api/v1/genres", async (req, res) => {
    const body = req.body;
    console.log(body);
    const result = await prisma.genre.create({
        data: {
            body 
        }
    });
    res.json(result);
});
app.post("/api/v1/authors", async (req, res) => {
    const body = req.body;
    console.log(body);
    const result = await prisma.author.create({
        data: {
            first_name: body.first_name,
            family_name: body.family_name,
            date_of_birth: body.date_of_birth,
            date_of_death: body.date_of_death,
            name: body.name,
            lifespan: body.lifespan,
            url: body.url
        }
    });
    res.json(result);
});
app.delete("/api/v1/genres /:id", async (req, res) => { 
    const { id } = req.params
    const result = await prisma.genre.delete({
        where: { id: Number(id) }
    });
    res.json(result);
});
app.get("/api/v1/genres", async (req, res) => {
    const genres = await prisma.genre.findMany();
    res.json(genres);
});
app.put("/api/v1/genres/:id", async (req, res) => {
    const { id } = req.params;
    const body = req.body;
    const result = await prisma.genre.update({
        where: { id: Number(id) },
        data: {
            body
        }
    });
    res.json(result);
});
app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
