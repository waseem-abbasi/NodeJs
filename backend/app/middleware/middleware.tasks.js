const jwt = require("jsonwebtoken");
const JWT_SECRET = "mySuperSecretKey"; // .env me rakho

function authenticateToken(req, res, next) {

  const authHeader = req.headers["authorization"];

  console.log("authheader is -->",authHeader);

  const token = authHeader && authHeader.split(" ")[1]; 

  console.log("token is---->",token);


  if (!token) {
    return res.status(401).json({ success: false, message: "Please Authnticate" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: "Invalid token" });
    }
    req.user = user; // { id, email }
    next();
  });
}

module.exports = authenticateToken;
