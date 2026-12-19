const express = require("express");
const requestRouter = express.Router();

const { userAuth } = require("../middlewares/auth");

const ConnectionRequest = require("../models/connectinRequest");

const User = require("../models/user");
const sendEmail = require("../utils/sendEmail");

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      //console.log("req.user", req.user.firstName + " " + req.user.lastName);
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["Interested", "Ignored"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message:
            "Invalid status value. Allowed values are: " +
            allowedStatus.join(", "),
        });
      }

      const toUser = await User.findById(toUserId);
      if (!toUser) {
        return res.status(404).json({ message: "User not found!" });
      }

      const existingConnectionRequest = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });

      if (existingConnectionRequest) {
        return res
          .status(400)
          .json({ message: "Connection request already exists!" });
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      const emailRes = await sendEmail.run(
        "A new friend request from " + req.user.firstName,
        req.user.firstName + " is " + status + " in " + toUser.firstName,
      );
      // console.log(emailRes);

      res.json({
        message: `${req.user.firstName} ${req.user.lastName} has sent a connection request to ${toUser.firstName} ${toUser.lastName} with status: ${status}`,
        data,
      });
    } catch (err) {
      res.status(400).send("ERROR : " + err.message);
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const loggedInUser = req.user;
      const { status, requestId } = req.params;

      // Validate the status
      const allowedStatus = ["Accepted", "Rejected"];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message:
            "Invalid status value. Allowed values are: " +
            allowedStatus.join(", "),
        });
      }

      const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser._id,
        status: "Interested",
      });

      if (!connectionRequest) {
        return res.status(404).json({
          message: "Connection request not found or already reviewed.",
        });
      }

      connectionRequest.status = status;

      const data = await connectionRequest.save();
      return res.json({
        message: `Connection request has been ${status} by ${loggedInUser.firstName} ${loggedInUser.lastName}`,
        data,
      });
    } catch (err) {
      res.status(400).send("ERROR : " + err.message);
    }
  },
);

// John => Roger
// LoggedInId == toUserId
// status = interested
// request id should be valid

module.exports = requestRouter;
