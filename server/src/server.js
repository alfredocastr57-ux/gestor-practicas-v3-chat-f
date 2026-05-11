import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.get("/", (req, res) => {
  res.send("Servidor de chat del Gestor de Prácticas funcionando correctamente");
});

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.emit("mensaje-sistema", {
    usuario: "Servidor",
    texto: "Te has conectado correctamente al chat del laboratorio.",
    fecha: new Date().toLocaleTimeString()
  });

  socket.broadcast.emit("mensaje-sistema", {
    usuario: "Servidor",
    texto: "Un nuevo usuario se ha conectado al chat.",
    fecha: new Date().toLocaleTimeString()
  });

  socket.on("enviar-mensaje", (mensaje) => {
    console.log("Mensaje recibido:", mensaje);

    io.emit("recibir-mensaje", {
      id: Date.now(),
      usuario: mensaje.usuario,
      equipo: mensaje.equipo,
      texto: mensaje.texto,
      fecha: new Date().toLocaleTimeString()
    });
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);

    socket.broadcast.emit("mensaje-sistema", {
      usuario: "Servidor",
      texto: "Un usuario se ha desconectado del chat.",
      fecha: new Date().toLocaleTimeString()
    });
  });
});

const PORT = 4000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor de chat activo en http://localhost:${PORT}`);
  console.log("Para usarlo en otra computadora, utiliza la IP local del equipo servidor.");
});
