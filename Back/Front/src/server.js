const express = require("express");
const cors = require("cors");
const routes = require("./routes/routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routes);

app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
});