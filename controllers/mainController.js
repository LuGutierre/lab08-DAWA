const path = require("path");

const mainController = {
  home: (req, res) => {
    res.render("home", { title: "Inicio" });
  },
  about: (req, res) => {
    res.render("about", { title: "Acerca de" });
  },
  services: (req, res) => {
    res.render("services", { title: "Servicios" });
  },
  contact: (req, res) => {
    res.render("contact", { title: "Contacto" });
  },
  handleContactForm: (req, res) => {
    const { nombre, email, mensaje } = req.body;

    console.log("📩 Nuevo mensaje:");
    console.log(nombre, email, mensaje);

    res.send("Mensaje recibido correctamente 🚀");
  },
};

module.exports = mainController;
