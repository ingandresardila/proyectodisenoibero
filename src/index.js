import express from "express";
import path from "path";
import expressLayouts from "express-ejs-layouts";
import { fileURLToPath } from "url";
import { dirname } from "path";

const app=express();
const PORT=process.env.PORT || 3000;

app.use(express.json());
app.set("view engine", "ejs");
app.set("views", "./src/views");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../public")));
//ruta de ejemplo
app.get("/", (req, res) => {
    res.send("🐾 Bienvenido a la Tienda de Mascotas — Tu mejor amigo merece lo mejor 🐶🐱");
});

 app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
});

app.get('/contactenos', (req, res) => {
  res.render('form');
});
app.get("/home", (req, res) => res.render("home"));
app.get("/portafolio", (req, res) => res.render("portafolio"));
app.get("/contact", (req, res) => res.render("contact"));

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:${PORT}');
});