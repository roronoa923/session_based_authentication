const { uuid, pgTable, varchar,text } = require("drizzle-orm/pg-core");
const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: text().notNull(),
  salt: text().notNull(),
});
module.exports= usersTable

