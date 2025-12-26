const { poolPromise } = require("./db");

class Menu {
  static async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT 
        id,
        title,
        parent_id,
        [order] AS sort_order,
        route
      FROM Menus
      ORDER BY parent_id, [order];
    `);
    return result.recordset;
  }
}

module.exports = Menu;
