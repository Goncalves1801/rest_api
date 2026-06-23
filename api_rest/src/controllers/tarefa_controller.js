const Tarefa = require('../models/tarefa')
const {Sequelize} = require('sequelize')
const { log } = require('console')

class TarefaController{
    static async create(req, res) {
        const { nome } = req.body;
        const tarefa = await Tarefa.create({
           nome
        });

        res.send(JSON.stringify(tarefa));
    }

    static async update(req, res) {
        const { id } = req.params;
        const { nome, status } = req.body;

        const tarefa = await Tarefa.findByPk(id);

        if (nome !== undefined) tarefa.nome = nome;
        if (status !== undefined) tarefa.status = status;

        await tarefa.save();

        res.send(JSON.stringify({ success: true }));
    }

    static async delete(req, res) {
        const { id } = req.params;

        const tarefa = await Tarefa.findByPk(id);

        if (!tarefa) {
            return res.status(404).json({
                mensagem: "tarefa não encontrado"
            });
        }

        await tarefa.destroy();

        res.send(JSON.stringify({
            success: true
        }));
    }
}

module.exports = TarefaController