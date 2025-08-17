// const { Pool } = require("pg");
// const sql = require("./db");
const pool = require("./db.js");



//create tasks -----------------------------------------
async function createtask(body) {
    console.log("name",body.name)
    console.log("task",body.task)

  const result = await pool.query(
    `INSERT INTO public.tasks (name,task) 
     VALUES ($1, $2) 
     RETURNING *`,
    [
      body.name, 
      body.task,  
       
    ]
  );

  if (result.rows.length > 0) {
    return { id: result.rows[0].id, ...result.rows[0] };
  }

  return null;
}
//update task--------------------------------------
async function updatetask(id, body) {
  console.log("Updating task ID:", id);
  console.log("name:", body.name);
  console.log("task:", body.task);

  const result = await pool.query(
    `UPDATE public.tasks 
     SET name = $1, task = $2
     WHERE id = $3
     RETURNING *`,
    [body.name, body.task, id]
  );

  if (result.rows.length > 0) {
    return result.rows[0];
  }

  return null; // No rows updated
}
//delete----------------------------------------------------------
async function deletetask(id) {

  console.log("Deleting task ID:", id);

  const result = await pool.query(
    `DELETE FROM public.tasks 
     WHERE id = $1
     RETURNING *`,
    [id]
  );
  console.log("result is--->",result.rows);

  // if (result.rows.length > 0) {
    // console.log("results is "+result.rows[0])
    return result.rows; // Deleted task data
  // }

  // return null; // No task found with that ID
}

//fetch all users----------------------------
const getAll = async () => {
    try {
        const result = await pool.query("SELECT * FROM tasks ");
        return result.rows;
    } catch (error) {
        throw error;
    }
}; 

//check the task for delete ------------------------

// async function getTaskById(id) {
//   const query = `SELECT * FROM tasks WHERE id = $1`;
//   const result = await pool.query(query, [id]);
//   return result.rows[0] || null;

module.exports = { createtask, updatetask,deletetask,getAll };










