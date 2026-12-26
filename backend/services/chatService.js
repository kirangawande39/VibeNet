const Chat = require("../models/Chat");

// Create Chat
const createChat = async (req) => {

  // console.log("createChat called with body:", req.body);

  const { senderId, receiverId } = req.body;

  // Check if chat already exists
  let chat = await Chat.findOne({
    members: { $all: [senderId, receiverId] }
  });

  // console.log("Existing chat:", chat);
  
  if (chat) {
    return { status: 200, data: chat };
  }

  // Create new chat
  chat = new Chat({ members: [senderId, receiverId] });

  // console.log("Creating new chat:", chat);

  await chat.save();

  return { status: 201, data: chat };
};






module.exports = { createChat  };