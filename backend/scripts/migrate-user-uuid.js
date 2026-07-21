require("dotenv").config();

const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const User = require("../src/models/User");

async function migrate() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("[+] Connected to MongoDB");

    const users = await User.find({
      $or: [
        { uuid: { $exists: false } },
        { uuid: null },
        { uuid: "" }
      ]
    });

    console.log(`[+] Found ${users.length} user(s) to update`);

    for (const user of users) {
      user.uuid = uuidv4();
      await user.save();

      console.log(
        `[+] ${user.username} -> ${user.uuid}`
      );
    }

    console.log("[+] Migration completed");

    process.exit(0);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

migrate();
