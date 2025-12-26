
// //these is correct

// const { sql, poolPromise } = require("./db");

// class Salesman {
//   static async create(data) {
//     const pool = await poolPromise;
//     return pool.request()
//       .input("salesmanName", sql.NVarChar, data.salesmanName || null)
//       .input("address", sql.NVarChar, data.address || null)
//       .input("city", sql.NVarChar, data.city || null)
//       .input("phone", sql.NVarChar, data.phone || null)
//       .input("mobile", sql.NVarChar, data.mobile || null)
//       .input("email", sql.NVarChar, data.email || null)
//       .input("designation", sql.NVarChar, data.designation || null)
//       .input("localAddress", sql.NVarChar, data.localAddress || null)
//       .input("levelId", sql.Int, data.levelId || null)
//       .input("branchId", sql.Int, data.branchId || null)
//       .input("regionId", sql.Int, data.regionId || null)   // ✅ added
//       .input("managerId", sql.Int, data.managerId || null) // ✅ corrected type
//       .input("targetSalesRs", sql.Decimal(18,2), data.targetSalesRs || null)
//       .input("targetSalesEuro", sql.Decimal(18,2), data.targetSalesEuro || null)
//       .input("newCustomerSalesRs", sql.Decimal(18,2), data.newCustomerSalesRs || null)
//       .input("newCustomerSalesEuro", sql.Decimal(18,2), data.newCustomerSalesEuro || null)
//       .input("targetCustomers", sql.Int, data.targetCustomers || null)
//       .query(`
//         INSERT INTO dbo.Salesmen
//         (salesmanName, address, city, phone, mobile, email, designation,
//          localAddress, levelId, branchId, regionId, managerId, targetSalesRs,
//          targetSalesEuro, newCustomerSalesRs, newCustomerSalesEuro, targetCustomers)
//         VALUES
//         (@salesmanName, @address, @city, @phone, @mobile, @email, @designation,
//          @localAddress, @levelId, @branchId, @regionId, @managerId, @targetSalesRs,
//          @targetSalesEuro, @newCustomerSalesRs, @newCustomerSalesEuro, @targetCustomers)
//       `);
//   }

//   static async getAll() {
//     const pool = await poolPromise;
//     const result = await pool.request()
//       .query("SELECT * FROM dbo.Salesmen ORDER BY id DESC");
//     return result.recordset;
//   }

//   static async update(id, data) {
//     const pool = await poolPromise;
//     return pool.request()
//       .input("id", sql.Int, id)
//       .input("salesmanName", sql.NVarChar, data.salesmanName || null)
//       .input("address", sql.NVarChar, data.address || null)
//       .input("city", sql.NVarChar, data.city || null)
//       .input("phone", sql.NVarChar, data.phone || null)
//       .input("mobile", sql.NVarChar, data.mobile || null)
//       .input("email", sql.NVarChar, data.email || null)
//       .input("designation", sql.NVarChar, data.designation || null)
//       .input("localAddress", sql.NVarChar, data.localAddress || null)
//       .input("levelId", sql.Int, data.levelId || null)
//       .input("branchId", sql.Int, data.branchId || null)
//       .input("regionId", sql.Int, data.regionId || null)   // ✅ added
//       .input("managerId", sql.Int, data.managerId || null) // ✅ corrected type
//       .input("targetSalesRs", sql.Decimal(18,2), data.targetSalesRs || null)
//       .input("targetSalesEuro", sql.Decimal(18,2), data.targetSalesEuro || null)
//       .input("newCustomerSalesRs", sql.Decimal(18,2), data.newCustomerSalesRs || null)
//       .input("newCustomerSalesEuro", sql.Decimal(18,2), data.newCustomerSalesEuro || null)
//       .input("targetCustomers", sql.Int, data.targetCustomers || null)
//       .query(`
//   UPDATE dbo.Salesmen SET
//     salesmanName=@salesmanName,
//     address=@address,
//     city=@city,
//     phone=@phone,
//     mobile=@mobile,
//     email=@email,
//     designation=@designation,
//     localAddress=@localAddress,
//     levelId=@levelId,
//     branchId=@branchId,
//     regionId=@regionId,
//     managerId=@managerId,
//     targetSalesRs=@targetSalesRs,
//     targetSalesEuro=@targetSalesEuro,
//     newCustomerSalesRs=@newCustomerSalesRs,
//     newCustomerSalesEuro=@newCustomerSalesEuro,
//     targetCustomers=@targetCustomers
//   WHERE id=@id
// `)

//   }

//   static async delete(id) {
//     const pool = await poolPromise;
//     return pool.request()
//       .input("id", sql.Int, id)
//       .query("DELETE FROM dbo.Salesmen WHERE id=@id");
//   }
// }

// module.exports = Salesman;



const { sql, poolPromise } = require("./db");

class Salesman {
  static async create(data) {
    const pool = await poolPromise;
    return pool.request()
      .input("salesmanName", sql.NVarChar, data.salesmanName || null)
      .input("address", sql.NVarChar, data.address || null)
      .input("city", sql.NVarChar, data.city || null)
      .input("phone", sql.NVarChar, data.phone || null)
      .input("mobile", sql.NVarChar, data.mobile || null)
      .input("email", sql.NVarChar, data.email || null)
      .input("designation", sql.NVarChar, data.designation || null)
      .input("localAddress", sql.NVarChar, data.localAddress || null)
      .input("levelId", sql.Int, data.levelId || null)
      .input("branchId", sql.Int, data.branchId || null)
      .input("regionId", sql.Int, data.regionId || null)
      .input("managerId", sql.Int, data.managerId || null)
      .input("targetSalesRs", sql.Decimal(18,2), data.targetSalesRs || null)
      .input("targetSalesEuro", sql.Decimal(18,2), data.targetSalesEuro || null)
      .input("newCustomerSalesRs", sql.Decimal(18,2), data.newCustomerSalesRs || null)
      .input("newCustomerSalesEuro", sql.Decimal(18,2), data.newCustomerSalesEuro || null)
      .input("targetCustomers", sql.Int, data.targetCustomers || null)
      .query(`
        INSERT INTO dbo.Salesmen
        (salesmanName, address, city, phone, mobile, email, designation,
         localAddress, levelId, branchId, regionId, managerId, targetSalesRs,
         targetSalesEuro, newCustomerSalesRs, newCustomerSalesEuro, targetCustomers)
        VALUES
        (@salesmanName, @address, @city, @phone, @mobile, @email, @designation,
         @localAddress, @levelId, @branchId, @regionId, @managerId, @targetSalesRs,
         @targetSalesEuro, @newCustomerSalesRs, @newCustomerSalesEuro, @targetCustomers)
      `);
  }

  static async getAll() {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT * FROM dbo.Salesmen ORDER BY id DESC");
    return result.recordset;
  }

  static async update(id, data) {
    const pool = await poolPromise;
    return pool.request()
      .input("id", sql.Int, id)
      .input("salesmanName", sql.NVarChar, data.salesmanName || null)
      .input("address", sql.NVarChar, data.address || null)
      .input("city", sql.NVarChar, data.city || null)
      .input("phone", sql.NVarChar, data.phone || null)
      .input("mobile", sql.NVarChar, data.mobile || null)
      .input("email", sql.NVarChar, data.email || null)
      .input("designation", sql.NVarChar, data.designation || null)
      .input("localAddress", sql.NVarChar, data.localAddress || null)
      .input("levelId", sql.Int, data.levelId || null)
      .input("branchId", sql.Int, data.branchId || null)
      .input("regionId", sql.Int, data.regionId || null)
      .input("managerId", sql.Int, data.managerId || null)
      .input("targetSalesRs", sql.Decimal(18,2), data.targetSalesRs || null)
      .input("targetSalesEuro", sql.Decimal(18,2), data.targetSalesEuro || null)
      .input("newCustomerSalesRs", sql.Decimal(18,2), data.newCustomerSalesRs || null)
      .input("newCustomerSalesEuro", sql.Decimal(18,2), data.newCustomerSalesEuro || null)
      .input("targetCustomers", sql.Int, data.targetCustomers || null)
      .query(`
        UPDATE dbo.Salesmen SET
          salesmanName=@salesmanName,
          address=@address,
          city=@city,
          phone=@phone,
          mobile=@mobile,
          email=@email,
          designation=@designation,
          localAddress=@localAddress,
          levelId=@levelId,
          branchId=@branchId,
          regionId=@regionId,
          managerId=@managerId,
          targetSalesRs=@targetSalesRs,
          targetSalesEuro=@targetSalesEuro,
          newCustomerSalesRs=@newCustomerSalesRs,
          newCustomerSalesEuro=@newCustomerSalesEuro,
          targetCustomers=@targetCustomers
        WHERE id=@id
      `);
  }

  static async delete(id) {
    const pool = await poolPromise;
    return pool.request()
      .input("id", sql.Int, id)
      .query("DELETE FROM dbo.Salesmen WHERE id=@id");
  }
}

module.exports = Salesman;
