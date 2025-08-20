import { configureStore } from "@reduxjs/toolkit";
import usersReducer from '../src/features/Users/UsersSlice';

export const store = configureStore({
  reducer: {
    users: usersReducer
  },
});

export const useAppDispatch = () => useDispatch();