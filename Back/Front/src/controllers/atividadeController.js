const db = require("../config/db");

// Criar atividade
exports.criar = async (req, res) => {
    const { nome, descricao, inicio, fim } = req.body;

    await db.query(
        "INSERT INTO atividades (usuario_id, nome, descricao, inicio, fim, status) VALUES (?, ?, ?, ?, ?, 'pendente')",
        [req.userId, nome, descricao, inicio, fim]
    );

    res.json({ mensagem: "Atividade criada!" });
};

// Listar atividades
exports.listar = async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM atividades WHERE usuario_id=?",
        [req.userId]
    );

    res.json(rows);
};

// Editar atividade
exports.editar = async (req, res) => {
    const { nome, descricao, inicio, fim } = req.body;
    const id = req.params.id;

    await db.query(
        "UPDATE atividades SET nome=?, descricao=?, inicio=?, fim=? WHERE id=? AND usuario_id=?",
        [nome, descricao, inicio, fim, id, req.userId]
    );

    res.json({ mensagem: "Atividade atualizada!" });
};

// Alterar status
exports.status = async (req, res) => {
    const id = req.params.id;
    const { status } = req.body;

    await db.query(
        "UPDATE atividades SET status=? WHERE id=? AND usuario_id=?",
        [status, id, req.userId]
    );

    res.json({ mensagem: "Status alterado!" });
};

// Deletar
exports.deletar = async (req, res) => {
    const id = req.params.id;

    await db.query(
        "DELETE FROM atividades WHERE id=? AND usuario_id=?",
        [id, req.userId]
    );

    res.json({ mensagem: "Atividade excluída!" });
};
