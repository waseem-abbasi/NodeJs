const express = require("express");
const router = express.Router();
const sendMail = require("../controller/mail.controler.js");

try{
    router.post("/email/sendEmail", sendMail);

}catch(e){
    console.log("error is "+e);
}

module.exports = router;
