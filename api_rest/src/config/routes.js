const express = require("express")
const UsuarioController = require("../controllers/usuario_controller")
const TarefaController = require("../controllers/tarefa_controller")

function Routes(app) {
    app.post("/register", (req, res) => { UsuarioController.register(req, res)})
    app.post("/authenticate", (req, res) => { UsuarioController.authenticate(req, res)})

    app.post("/tarefa", (req, res) => { TarefaController.create(req, res)})
    app.put("/tarefa/:id", (req, res) => { TarefaController.update(req, res)})
    app.delete("/tarefa/:id", (req, res) => { TarefaController.delete(req, res)})
}



module.exports = Routes