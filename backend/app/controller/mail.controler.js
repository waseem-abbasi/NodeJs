const nodemailer = require("nodemailer");

const sendMail = async (req, res) => {
  try {
    const { from,to,subject,body } = req.body;
    console.log("to is --->:", to);
    console.log("from is---->",from);
    console.log(`subject is ---> ${subject}`);
    console.log(`body is ---> ${body}`);

    
    let transporter = nodemailer.createTransport({
      service: "gmail", 
      auth: {
        user: "waseemabbasi5111@gmail.com", 
        pass: "mkiz hbei micz vahf" 
      }
    });

   
    let mailOptions = {
      from: to,
      to: from, 
      subject: subject,
      text: body
    };

    
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Mail send error:", error);
        return res.status(500).json({ success: false, message: "error" });
      }
      console.log("Email sent: " + info.response);
      res.json({ success: true, message: "Email is send!" });
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = sendMail;
