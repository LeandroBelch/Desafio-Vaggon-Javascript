const jwt = require("jsonwebtoken");

module.exports = (req, res, next) =>{
    const token = req.headers.authorization?.split(" ")[1];

    if(!token)
        return res.status(401).json({ erro: "Token não enviado"});

    try {
        const dados = jwt.verify(token, "123456");
        req.userId = dados.id; //guarda o ID do usuário logado
        next();
    } catch(err){
        return res.status(401).json({ erro: "Token inválido" });
    }
};