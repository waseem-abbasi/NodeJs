const pool = require("./db.js");


const fetchdata = async () => {
  const result = await pool.query("SELECT firstname, lastname, email FROM users");
  console.log(result);
  return result.rows;
};


module.exports = {fetchdata}