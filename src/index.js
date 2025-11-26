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
app.listen(3001, () => {
    console.log('Server is running on port 3001');
});
