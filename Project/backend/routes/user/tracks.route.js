const express = require('express');
const router = express.Router();
const TracksController = require('../../controllers/user/tracks.controller');

router.get('/',(req,res)=>{
    TracksController.index(req, res);
});

module.exports = router;