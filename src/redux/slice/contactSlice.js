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
  },
});

export const { setChatType, setContact, setCloseChat, setSlctChatMgs } =
  contactSlice.actions;

export default contactSlice.reducer;
