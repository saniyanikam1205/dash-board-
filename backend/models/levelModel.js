


const { poolPromise, sql } = require("./db");

const LevelModel = {
  // Insert a new level
  create: async ({ levelName, IsAdd, IsEdit, IsDelete, IsPrint }) => {
    const pool = await poolPromise;

    // Check for duplicate levelName
    const existing = await pool.request()
      .input("levelName", sql.VarChar, levelName)
      .query("SELECT * FROM Levels WHERE levelName = @levelName");

    if (existing.recordset.length > 0) {
      throw new Error("Level already exists");
    }

    await pool.request()
      .input("levelName", sql.VarChar, levelName)
      .input("IsAdd", sql.Bit, IsAdd)
      .input("IsEdit", sql.Bit, IsEdit)
      .input("IsDelete", sql.Bit, IsDelete)
      .input("IsPrint", sql.Bit, IsPrint)
      
      .query(`
        INSERT INTO Levels (levelName, IsAdd, IsEdit, IsDelete, IsPrint)
        VALUES (@levelName, @IsAdd, @IsEdit, @IsDelete, @IsPrint  )
      `);
    
    return { levelName, IsAdd, IsEdit, IsDelete, IsPrint  };
  },

  // Fetch all levels
  getAll: async () => {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM Levels");
    return result.recordset;
  }
};

module.exports = LevelModel;
