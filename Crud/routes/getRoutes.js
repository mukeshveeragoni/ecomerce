const express = require('express')
const { homepage, getallstudents, getstudentsid, searchbyname } = require('../controllers/getcontroller')
const router = express.Router()
router.get('/',homepage)
router.get('/students',getallstudents)
router.get('/students/:id',getstudentsid)
router.get("search",searchbyname)


module.exports = router


