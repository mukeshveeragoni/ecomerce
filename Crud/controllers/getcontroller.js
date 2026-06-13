const students = [
    {id:1,name:"adam",age:20,branch:"cse" , contact:"963852741"},
    {id:2,name:"sai",age:25,branch:"ece" ,contact:"963852741"},
    {id:3,name:"charan",age:22,branch:"eee",contact:"963852741"},
    {id:4,name:"bunnt",age:19,branch:"ce",contact:"963852741"}
       
]

exports.homepage =(req,res)=>{
    res.send("welcome to student management system")
}

exports.getallstudents = (req,res)=>{
    res.json(students);
}

exports.getstudentsid =(req, res) => {
    const id = Number(req.params.id);

    const student = students.find((student) => student.id === id);

    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ message: "Student not found" });
    }
}

exports.searchbyname =(req, res) => {
    const { name } = req.query;
    const result = students.filter((student) => student.name === name);
    toLowerCase() === name.toLowerCase()
}
