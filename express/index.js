const express = require('express');
const { data } = require('react-router-dom');
// const app = express();
// const port = 3000;

// app.get('/', (req, res) => {
//     res.send('<h1>ABES COLLEGE</h1><img src="https://i.ytimg.com/vi/Y35S3t58xLI/sddefault.jpg" width="500">');
// });
// app.get('/about', (req, res) => {
//     res.send('<h1>this is about page</h1>');
// });

const students = [
    { id: 1, name: 'John Doe', age: 20 ,class:12},
    { id: 2, name: 'Jane Smith', age: 22, class:12 },
    { id: 3, name: 'Alice Johnson', age: 19 ,class:12}
];
//  data read from json file
app.get('/students/:id', (req, res) => {
    try{
        const studentId = parseInt(req.params.id);
        const student = students.find(s => s.id == studentId);
        if(student){
            res.status(200).json({student});
        }
        else{
            res.status(404).json({message:"Student not found"});
        }
    }
    catch(err){
        res.status(500).json({message:"Internal server error",error:err.message});
    }
});

app.post('/add', (req, res) => {
    try{
        const newstudent = { id: students.length + 1,
            ...req.body
        };
        students.push(newstudent);
        res.status(201).json({message:"Student added successfully",student:newstudent});
    }catch(err){
        res.status(500).json({message:"Internal server error",error:err.message});
    }
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
const express = require('express');
const app = express();
const port =3000;
app.use(express.json());
// data Base(json)
const student = [{
id:1,
name:"vishakha"
},
{
id: 2,
name: "shikha"
}]

app.get('/read', (req, res) => {
    const id=parseInt(req.params.id);
    const std=students.find(s=>s.id===id);
    if(!std){
        res.status(404).json({message:"data not found"})
    }
    res.json(std);
})
//api for create
app.use(express.json());
app.post('/add',(req,res)=>{
    const newdata={
        id:student.length+1,
    ...req.body
    }
    student.push(newdata);
    res.json({message:"data add",data:student})
    
})
// api for delete
app.delete('/delete/:id', (req, res) => {
    const id=parseInt(req.params.id);
    students=students.filter(s=>s.id!==id);
    res.json({message:"data deleted successfully", data:students});
})
// api for update
app.put('/update/:id', (req, res) => {
    const id=parseInt(req.params.id);
    const index=students.findIndex(s=>s.id===id);
    if(index===-1){
        res.status(404).json({message:"data not found"})
    }
    students[index]={id,...req.body};
    res.json({message:"data updated successfully", data:students});
})
    

app.listen(port,() => {
    console.log(`Server run http://localhost:${port}`);
})

