require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

//Middleware : vérification des heures de travail
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).sendFile(__dirname + "/views/closed.html");
  }
});

// Site Ouvert 24/7
// app.use((req, res, next) => {
//   next();
// });

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/views/contact.html");
});

app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
