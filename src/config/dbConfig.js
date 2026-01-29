import sql from "mssql/msnodesqlv8.js";

const config = {
  server: "(localdb)\\MSSQLLocalDB", // Correct server name based on SSMS details
  database: "ClashRun", // Update this to your database name
  options: {
    trustedConnection: true, // Set to false if using SQL Server Authentication
    trustServerCertificate: true,
  },
  // Uncomment and update the following lines if using SQL Server Authentication
  // user: "your_username",
  // password: "your_password",
};

export const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log("Connected to SQL Server successfully");
  } catch (err) {
    console.error("Connection failed:", err);
  }
};

export default sql;
