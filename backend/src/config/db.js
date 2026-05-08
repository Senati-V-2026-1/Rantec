const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" Conectado a la base de datos MongoDB");
  } catch (error) {
    console.error(" Error Mongo:", error.message);
    process.exit(1);
  }

  mongoose.connection.on("disconnected", () => {
    console.warn("⚠️ Mongoose se ha desconectado");
  });

  mongoose.connection.on("error", (err) => {
    console.error(" Error en la conexión a Mongo después del inicio:", err.message);
  });


  process.on("SIGINT", async () => {
    await mongoose.connection.close();
    console.log(" Conexión a MongoDB cerrada por terminación de la aplicación");
    process.exit(0);
  });
};

module.exports = connectDB;