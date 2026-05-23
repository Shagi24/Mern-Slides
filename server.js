const h = require('http');
const fs = require('fs');
const server = h.createServer((req , res)=>{
    fs.readFile('index.html' , (err,data) => {

        if(err){
             res.statusCode = 500;
        res.setHeader('Content-Type' , 'text/plain');
        res.end('Error Loading file.... \n');

        }
        res.statusCode = 200;
    res.setHeader('Content-Type' , 'text/html');
    res.end(data);
        }
    );
   
});

server.listen(
    5001, () => {
        console.log('Server running');
    }
)