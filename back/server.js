const express =require('express');
const mysql= require('mysql2')
const app =express();
const port =3001;
const cors =require('cors');
app.use(cors());//access totale a l api


const db= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"test",
});
db.connect((err)=>{
    if(err){
        throw err
    }
    console.log('connect a la base de donnée mysql')
});
app.get('/etudiants', (req, res) => {
db.query('SELECT * FROM etudiants', (err, result) => {
if (err) throw err;
res.send(result);
});
});
app.use(express.json());

app.get('/etudiant/:id',(req,res)=>{
    const id =req.params.id;
    const sql='SELECT id,nom FROM etudiants WHere id =?';
    db.query(sql,[id],(err,result)=>{
        if(err)
            return res.json({error:'errur serveur'});
        if(result.length===0)
            return res.json({message:'etudiant non trouvé'});
        res.json(result[0])
    })
})
app.post('/ajouter', (req, res) => {
const { nom } = req.body;
const sql = 'INSERT INTO etudiants (nom) VALUES (?)';
db.query(sql, [nom], (err, result) => {
if (err)
return res.json({ error: 'Erreur serveur' });
res.json({ message: 'Étudiant ajouté', id: result.insertId });
});
});


app.delete('/supprimer', (req, res) => {
const { nom } = req.body;
const sql = 'DELETE INTO etudiants (nom) VALUES (?)';
db.query(sql, [nom], (err, result) => {
if (err)
return res.json({ error: 'Erreur serveur' });
res.json({ message: 'Étudiant supprimer', id: result.deleteId });
});
});

app.put('/modifier/:id', (req, res) => {
const id = req.params.id;
const { nom } = req.body;
const sql = 'UPDATE etudiants SET nom = ? WHERE id = ?';
db.query(sql, [nom, id], (err, result) => {
if (err)
return res.json({ error: 'Erreur serveur' });
if (result.affectedRows === 0)
return res.json({ message: 'Étudiant non trouvé' });
res.json({ message: 'Étudiant modifié' });
});
});


app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
});
 