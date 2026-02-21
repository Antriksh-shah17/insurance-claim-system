const pool = require('../config/db');

exports.createClaim = async (req, res) => {
  const { policy_id, claim_amount, reason } = req.body;

  const result = await pool.query(
    "INSERT INTO claims (policy_id,claim_amount,reason) VALUES ($1,$2,$3) RETURNING *",
    [policy_id, claim_amount, reason]
  );

  res.json(result.rows[0]);
};

exports.getClaims = async (req, res) => {
  const result = await pool.query("SELECT * FROM claims");
  res.json(result.rows);
};