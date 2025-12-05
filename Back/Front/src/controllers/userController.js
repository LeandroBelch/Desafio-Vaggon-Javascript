const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Registrar usuário
exports.registrar = async (req, res) => {
    const { login, senha } = req.body;

    try {
        const hash = await bcrypt.hash(senha, 10);

        const [resultado] = await db.query(
            "INSERT INTO USUARIOS (LOGIN, SENHA) VALUES (?, ?)",
            [login, hash]
        );

        res.json({ mensagem: "Usuário criado com sucesso!" });
    } catch (err) {
        console.error("Erro ao registrar usuário:", err);
        res.status(500).json({ erro: err.message });
    }
};


// Login
exports.login = async (req, res) => {
    const { login, senha } = req.body;

    const [rows] = await db.query(
        "SELECT * FROM usuarios WHERE login = ?",
        [login]
    );

    if (rows.length === 0)
        return res.status(404).json({ erro: "Usuário não encontrado" });

    const usuario = rows[0];

    const ok = await bcrypt.compare(senha, usuario.senha);

    if (!ok)
        return res.status(401).json({ erro: "Senha incorreta" });

    const token = jwt.sign(
        { id: usuario.id },
        "123456",
        { expiresIn: "1d" }
    );

    res.json({ token });
};
