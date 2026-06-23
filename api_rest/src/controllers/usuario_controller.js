const Usuario = require('../models/usuario')
const {Sequelize} = require('sequelize')
const crypto = require('crypto')
const { log } = require('console')

class UsuarioController{
    static async register(req, res){
        const { nome, email, senha } = req.body
        let accessKey = email+senha
        let hash = crypto.createHash('sha256').update(accessKey)
        accessKey = hash.digest('hex')

       let newUser = await Usuario.create({ nome, email, senha: accessKey })
    //    await newLogin.save()
        res.status(newUser ? 200 : 400).json({})
    }

    static async authenticate(req, res) {
        const {email, senha} = req.body
        let accessKey = email+senha
         let hash = crypto.createHash('sha256').update(accessKey)
         accessKey = hash.digest('hex')
        // accessKey = Sequelize.fn('pgp_sym_encrypt', accessKey, passwd)

        let uUser = await Usuario.findOne({where: { email,senha: accessKey }})
        
        let token = {}
            if (uUser){
                let t = uUser.senha + '-' + Math.random()
                let tokenHash = crypto.createHash("sha-1")
                tokenHash.update(t)
                let hash = tokenHash.digest("hex")
                let timeLife = new Date()
                timeLife.setHours(timeLife.getHours()+1) 
                token = {hash, timeLife}
            }


        res.status(uUser ? 200: 404).json({token})

    }

    static async ValidateToken(req, res, next){
        let key = req.headers.authenticate
        if (key == undefined){
            res.status(401).json
            return
        }
        let usuario = await Usuario.findOne({where:
            {token: key,
                timeLife: {"gt": new Date()}
            }})

        if (!usuario){
            res.status(401)
            return
        }
        next()
    }
}

module.exports = UsuarioController