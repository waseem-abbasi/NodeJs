// const { Pool } = require("pg");
// const sql = require("./db");
const pool = require("./db.js");


// CREATE USER
async function create(body) {
    console.log("First name",body.firstname)
    console.log("last name",body.lastname)
    console.log("email name",body.email)
    console.log("password name",body.password)
  const result = await pool.query(
    `INSERT INTO public.users (firstname, lastname, email, password) 
     VALUES ($1, $2, $3, $4) 
     RETURNING *`,
    [
      body.firstname, 
      body.lastname,  
      body.email,     
      body.password   
    ]
  );

  if (result.rows.length > 0) {
    return { id: result.rows[0].id, ...result.rows[0] };
  }

  return null;
}
//create tasks -----------------------------------------
// async function createTask(body) {
//     console.log("name",body.name)
//     console.log("task",body.task)

//   const result = await pool.query(
//     `INSERT INTO public.tasks (name,task) 
//      VALUES ($1, $2) 
//      RETURNING *`,
//     [
//       body.name, 
//       body.task,  
       
//     ]
//   );

//   if (result.rows.length > 0) {
//     return { id: result.rows[0].id, ...result.rows[0] };
//   }

//   return null;
// }



// FIND USER BY EMAIL----------


async function findByEmail(email,password) {
  try {
    const result = await pool.query(
    `SELECT * FROM public.users WHERE email = $1 AND password = $2`,
  [email, password]
    );
    console.log("result----->",result);
    if (result.rows.length > 0) {
      return result.rows[0]; 
    }
    return null; 
  } catch (err) {
    console.error("Database error in findByEmailAndPassword:", err.message);
    throw err;
  }
}



// UPDATE USER
async function update(id, body) {
  console.log("First name:", body.firstname);
  console.log("Last name:", body.lastname);
  console.log("Email:", body.email);
  console.log("Password:", body.password);

  const result = await sql.query(
    `UPDATE public.users 
     SET firstname = $1, lastname = $2, email = $3, password = $4
     WHERE id = $5
     RETURNING *`,
    [
      body.firstname, 
      body.lastname,  
      body.email,     
      body.password,
      id
    ]
  );

  if (result.rows.length > 0) {
    return result.rows[0];
  }

  return null;
}


// DELETE USER
async function remove(id) {
  const result = await sql.query(
    `DELETE FROM public.users
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  if (result.rows.length > 0) {
    return result.rows[0]; // return deleted user data
  }

  return null; // no user found
}





module.exports = { create, update, remove,findByEmail };
