require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Halaman utama API
app.get("/", (req, res) => {
    res.send("Task Management API");
});

// GET - Menampilkan data
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await prisma.task.findMany();
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil data"
        });
    }
});

// POST - Menambahkan data
app.post("/tasks", async (req, res) => {
    try {
        const { title, description } = req.body;

        const task = await prisma.task.create({
            data: {
                title,
                description
            }
        });

        res.status(201).json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal menyimpan data"
        });
    }
});

// PUT - Mengedit data
app.put("/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { title, description } = req.body;

    try {
        const task = await prisma.task.update({
            where: {
                id
            },
            data: {
                title,
                description
            }
        });

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Update gagal"
        });
    }
});

// Menjalankan server
app.listen(3000, "0.0.0.0", () => {
    console.log("Server berjalan pada port 3000");
});
