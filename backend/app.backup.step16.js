require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Task Management API");
});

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

app.listen(3000, "0.0.0.0", () => {
    console.log("Server berjalan pada port 3000");
});
