const express = require('express');
const path = require('path');
const fs = require ('fs');
const multer = require('multer');

const router = express.Router();

const storageLimit = 500 *1024

const upload = multer({
    storage,
    liimts: {fileSize: 100 *1024 *1024},
    fileFilter : {req, file, cb) => {
        cb(null, true);
    }
});

  router.post ('/upload', (req, res) => {
    const data = getUserData(req. session.userId);
    
    upload.single('file')(req, res);
    
    if (data + req.file.size > storageLimit) {
        return res.status(413.json({error: 'their is no storage(500MB)'});
    }
    
    router.delete('/:id', (req, res) => {
        if (index === -1) 
        return res.status(404). json({error: 'file not found'});
    })
})
