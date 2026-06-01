const http = require('http');

const myserver = http.createServer((req, res) => {

    res.writeHead(200, { "Content-Type": "text/html" });

    if (req.url == '/') {
        res.end('<h1>ABES COLLEGE</h1>');
    }
    else if (req.url == '/about') {
        res.end('<img src="https://www.abes.ac.in/assets/2.jpg" width="500">');
    }
    else if (req.url == '/contact') {
        res.end('<h1>Address. 19th KM Stone. NH-09 Ghaziabad (UP). PIN - 201009</h1>');
    }
    else {
        res.end('404 Page Not Found');
    }
});

myserver.listen(8000, () => {
    console.log('Server is running on port 8000');
});
const fs = require('fs');

const result = fs.readFileSync('hello.txt', 'utf-8');
console.log(result);
const fs = require('fs');
 fs.writeFile("./a.txt","Abes College is",() => { });Fi
fs.readFile("./a.txt", "utf-8", (err, result) => {
    if(err) {
        console.log(err);
    }
       else {
            console.log(result);
        }
    });
    fs.writeFile("./a.txt", "utf-8", (err, result) => {
    if(err) {
        console.log(err);
    }
       else {
            console.log(result);
        }
    });

    fs.appendFileSync("./a.txt",'good');
    fs.readFile("./a.txt", "utf-8", (err, result) => {

    // }
    fs.appendFile("./a.txt",`good`,(err)=>{
    if(err)
    {
        console.log("error",err)
    }
    

});
fs.cpSync("./a.txt","./b.txt");
fs.cp("./a.txt","./c.txt",(err)=>{
    if(err)
    {
        console.log("error",err)
    }
});

fs.unlinkSync("./a.txt");
fs.unkink("./a.txt",(err)=>{
    if(err) {
        console.log("ereor",err)
    }
})

const os = require('os');
console.log("platform", os.platform());
console.log("userInfo", os.userInfo());
console.log("CPU",os.arch());
console.log("free memory", os.freemem());
console.log("total memory", os.totalmem());
console.log("uptime", os.uptime());
console.log("Home dir", os.homedir());
console.log("Host name", os.hostname());

const http =require('http');
const fs = require('fs');
const home=fs.readFileSync('./a.html');

const myserver = http.createServer((req, res) => {
    res.end(home);
});

myserver.listen(4000, () => {
    console.log('Server is running on port 4000');
});

