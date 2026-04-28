global.db = require('./db');
const express = require('express');
const app = express();
const port = 3001; // porta padrão

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const router = express.Router();

// ROTA GET /
router.get('/', (req, res) => res.json({ message: 'api funcionando' }));
app.use('/', router);

// GET /clientes
router.get('/clientes', async (req, res) => {
    try {
        const results = await global.db.selectClientes();
        res.json(results);
    } catch (error) {
        res.status(500).json({ error });
    }
});

// GET /clientes/:id
router.get('/clientes/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const cliente = await global.db.selectCliente(id);
        res.json(cliente);
    } catch (error) {
        res.status(500).json(error);
    }
});
// get clientes
router.get('/clientes', async (req, res)=> {
    try{const results = await global.db.selectClientes();
        res.json(results);
 }
 catch(error){
    res.status(500).json({erro : error});
 }
})
// get clientes / {id}
router.get('/clientes/:id', async (req,res) => {const id = parseInt (req.params.id);
    try{
        const cliente = await global.db.selectCliente(id);
        res.json(cliente)
    }
    catch(error) {
        res.status(500).json(error);
    }
})

//POST/clientes
router.post('/clientes', async (req, res) =>{
const nome = req.body.nome;
const idade = !req.body.idade ? null : parseInt(req.body.idade);
const uf = req.body.uf;
try {
    const[ResultSetHeader] = await global.db.insertCliente({nome, idade, uf});
    const cliente = await global.db.selectCliente(ResultSetHeader.insertId);
    res.json(cliente)
}
catch (error) {
    res.status(500).json(error);
}
})

router.put ('/clientes/:id', async (req, res) => {
const id = parseInt(req.params.id);
const nome = req.body.nome
const idade = !req.body.idade ? null : parseInt(req.body.idade);
const uf = req.body.uf
try {
    await global.db.updateCliente(id, {nome, idade, uf });
    res.json({ message : 'Cliente atualizado com sucesso!'});
}
catch(error) {
    res.status(500). json(error);
}
})
//patch/clientes{id}
router.patch ('/clientes/:id', async (req, res) => {
    const id = parseInt(req. params.id);
    const cliente = {};
    if (req.body.hasOwnProperty("nome")) cliente.nome = req.body.nome;
    if (req.body.hasOwnProperty("idade")) cliente.idade = parseInt(req.body.idade);
    if (req.body.hasOwnProperty("uf")) cliente.uf = req.body.uf;
    try{
    await global.db.updateCliente(id, cliente);
    res.json({message : 'cliente atualizado com sucesso!'});
    }
    catch (error) {
        res.status(500).json(error);
    }
})
    router.delete('/clientes/:id', async(req,res) => {
        const id = req.params.id;
        try {
            await global.db.deleteCliente(id);
            res.json({message : 'cliente excluído com sucesso !'});
        }
        catch (error) {
            res.status(500).json(error);
        }
    })




app.listen(port);
console.log('API FUNCIONANDO');
