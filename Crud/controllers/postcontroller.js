const students = [
    {id:1,name:"adam",age:20,branch:"cse" , contact:"963852741"},
    {id:2,name:"sai",age:25,branch:"ece" ,contact:"963852741"},
    {id:3,name:"charan",age:22,branch:"eee",contact:"963852741"},
    {id:4,name:"bunnt",age:19,branch:"ce",contact:"963852741"}
       
]
exports.addnewstudent = (req, res) => {
    const { name, age, branch,contact} = req.body;

    const newStudent = {
        id: students.length + 1,
        name,
        age,
        branch,
        contact
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
}

exports.updatestudent =(req,res)=>{
    const id = Number(req.params.id);
    const {name ,  branch} = req.body;
    const student = students.find(student=>student.id === id)

    if (student){
        student.name = name || student.name;
        student.branch = branch || student.branch;
        student.contact = contact || student.contact;
        res.json(student)

    }
    else{
        res.status(404).send("student not found")
    }
}

exports.deletestudent =(req,res)=>{
    const id = Number(req.params.id);
    const index = students.findIndex(student=>student.id===id);
    if(index !== -1){
        const deleted  = students.splice(index,1);
        res.json(deleted[0]);
    }
    else{
        res.status(404).send("student not found")
    }
}