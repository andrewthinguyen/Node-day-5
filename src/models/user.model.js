const pool = require("../config/database");

class User {
  async findAll(limit, offset) {
    const [rows] = await pool.query(
      `select * from users limit ${limit} offset ${offset} `
    );
    return rows;
  }
  async findOne(id) {
    const [rows] = await pool.query(
      `select id, email from users where id = ?`,
      id
    );
    return rows[0];
  }

  async count() {
    const [rows] = await pool.query("select count(*) as count from users");
    return rows[0].count;
  }
  async create(email, password) {
    const [{ insertId }] = await pool.query(
      `insert into users (email,password) values ("${email}", "${password}")`
    );
    return insertId;
  }
  async findByEmailAndPassword(email, password) {
    const query = `select id, email from users where email = ? and password =?`;
    const [rows] = await pool.query(query, [email, password]);
    return rows[0];
  }

  async searchByEmail(keyword, limit = 20) {
    const query = `select id, email from users where email like ? limit ?`;
    const [rows] = await pool.query(query, [`%${keyword}%`, limit]);
    return rows;
  }

  async findByIds(ids = []) {
    if (!ids.length) return [];
    const query = `select id, email from users where id in (?)`;
    const [rows] = await pool.query(query, [ids]);
    return rows;
  }
}

module.exports = new User();
