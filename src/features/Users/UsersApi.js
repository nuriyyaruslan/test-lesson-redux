import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../libs/Api";

export const getUsers = createAsyncThunk(
  "users/getUsers",
  async (_, { isRejectedWithValue }) => {
    try {
      const response = await API.get("users");
     
      return response.data;
    } catch (error) {
      let message = "Unknown Error";
      if (error instanceof Error) message = error.message;
      reportError({ message });
      return isRejectedWithValue(message);
    }
  }
);