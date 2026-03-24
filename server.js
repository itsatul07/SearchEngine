const express = require('express');
const search = require("./search/query")
const app = express();

const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/search', async (req,res)=>{
    const query = req.query.q;
    const results = await search(query);

    res.render('results',{
        query,
        learning:results.learning,
        pages:results.pages,
    });
});

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})
