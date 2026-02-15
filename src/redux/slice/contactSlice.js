import { createSlice } from "@reduxjs/toolkit";

const contactSlice = createSlice({
  name: "contact",
  initialState: {
    chatType: undefined,
    contact: {},
    slctChatMgs: [],
  },
  reducers: {
    setContact: (state, action) => {
      state.contact = action.payload;
    },
    setChatType: (state, action) => {
      state.chatType = action.payload;
    },
    setSlctChatMgs: (state, action) => {
      state.slctChatMgs = action.payload;
    },
    setCloseChat: (state) => {
      state.chatType = undefined;
      state.contact = {};
      state.slctChatMgs = [];
    },
    addMessage: (state, action) => {
      const selectedChatMessage = state.slctChatMgs;
      const selectChatType = state.chatType;
      state.slctChatMgs = [
        ...selectedChatMessage,
        {
          ...action.payload,
          recipient:
            selectChatType === "channel"
              ? action.payload.recipient
              : action.payload.recipient?._id,
          sender:
            selectChatType === "channel"
              ? action.payload.sender
              : action.payload.sender?._id,
        },
      ];
    },
  },
});

export const {
  setChatType,
  setContact,
  setCloseChat,
  setSlctChatMgs,
  addMessage,
} = contactSlice.actions;

export default contactSlice.reducer;
