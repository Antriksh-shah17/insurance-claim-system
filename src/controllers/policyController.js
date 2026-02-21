const pool = require('../config/db');

exports.createPolicy = async (req, res) => {
  const { policy_number, coverage_amount, policy_type } = req.body;

  const result = await pool.query(
    "INSERT INTO policies (user_id,policy_number,coverage_amount,policy_type) VALUES ($1,$2,$3,$4) RETURNING *",
    [req.user.id, policy_number, coverage_amount, policy_type]
  );

  res.json(result.rows[0]);
};

exports.getPolicies = async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM policies WHERE user_id=$1",
    [req.user.id]
  );

  res.json(result.rows);
};