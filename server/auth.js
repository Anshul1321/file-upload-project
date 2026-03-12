auth file
const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();

router.post('/login', async(req, res) => {
    const {username, password} = req.body;
    const user = db.users.find(u => u.username === username);
    
    if (!user) 
    return res.status(401).json
    ({error: 'Invalid credentials'});
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid
     return res.status(401).json
    ({error: 'Invalid credentials'});
    
    res.session.userId = user.id;
    res.session.username = user.username;
    res.json({success: true, username:user. username});
    
    module.exports = router;
})