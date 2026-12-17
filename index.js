import express from 'express'

const app = express();

app.use(express.json());


// first server

app.get('/',function(req,res){
    res.send('Hello Express');
});

// json routing

app.get('/api/hello', function(req, res) {
    res.status(200).json({
        msg: 'namaste',
        time: Date.now()
    });
});

// routing

app.get('/user/:id',function(req,res){
    const id = req.params.id;
    const lang = req.query.lang;
    res.json({id,lang});
});

// Body padhna

app.post('/user',function(req,res){
    const name = req.body.name;
    res.status(201).json({created  : name});
});




app.listen(3000,function(){
    console.log('server is running on    http://localhost:3000');
});