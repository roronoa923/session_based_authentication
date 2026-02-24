const { pgTable,uuid,timestamp } = require("drizzle-orm/pg-core");
const usersTable = require("./user.model.js")
const sessionTable = pgTable("sessions", {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid().references(()=>usersTable.id).notNull(),
  createdAt: timestamp().defaultNow().notNull()
});
module.exports = sessionTable