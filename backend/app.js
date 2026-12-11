require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Halaman utama
app.get("/", (req, res) => {
    res.send("Task Management API");
});

// READ
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: { id: "asc" }
        });
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil data"
        });
    }
});

// CREATE
app.post("/tasks", async (req, res) => {
    try {
        const { title, description } = req.body || {};

        if (!title?.trim() || !description?.trim()) {
            return res.status(400).json({
                message: "Title dan Description wajib diisi"
            });
        }

        const task = await prisma.task.create({
            data: { title, description }
        });

        res.status(201).json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal menyimpan data"
        });
    }
});

// UPDATE
app.put("/tasks/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { title, description } = req.body || {};

        if (!title?.trim() || !description?.trim()) {
            return res.status(400).json({
                message: "Title dan Description wajib diisi"
            });
        }

        const task = await prisma.task.update({
            where: { id },
            data: { title, description }
        });

        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Update gagal"
        });
    }
});

// DELETE
app.delete("/tasks/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.task.delete({
            where: { id }
        });

        res.json({
            message: "Data berhasil dihapus"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal menghapus data"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server berjalan pada port ${PORT}`);
});
