const { startOfDay, endOfDay, subDays } = require("date-fns");
const cron = require("node-cron");
const ConnectionModel = require("../models/connectinRequest");
const sendEmail = require("../utils/sendEmail");

// This job will run at 8 AM in the morning everyweek sunday
cron.schedule("0 8 * * SUN", async () => {
  // Send emails to all people who got requests the previous day
  try {
    const yesterday = subDays(new Date(), 1);

    const yesterdayStart = startOfDay(yesterday);
    const yesterdayEnd = endOfDay(yesterday);

    const pendingRequests = await ConnectionModel.find({
      status: "Interested",
      createdAt: {
        $gte: yesterdayStart,
        $lt: yesterdayEnd,
      },
    }).populate("fromUserId toUserId");

    const listOfEmails = [
      ...new Set(pendingRequests.map((req) => req.toUserId.emailId)),
    ];

    for (const email of listOfEmails) {
      try {
        const res = await sendEmail.run(
          `New Friend Requests Pending for ${email}`,
          `You have several pending friend requests. Please log in to DevTinder to accept or reject them.`,
        );
      } catch (err) {
        console.log(err);
      }
    }
  } catch (err) {
    console.error(err);
  }
});
