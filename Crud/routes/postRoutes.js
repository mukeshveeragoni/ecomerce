const express = require('express')
const { addnewstudent, updatestudent, deletestudent } = require('../controllers/postcontroller')
const router = express.Router()

router.post('/students' ,addnewstudent)
router.post('/students/:id' , updatestudent)
router.post('/students/:id', deletestudent)


module.exports = router