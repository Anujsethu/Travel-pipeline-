import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

type PageState = {
  activeSection: string;
  loginNoticeOpen: boolean;
};

const initialState: PageState = {
  activeSection: "home",
  loginNoticeOpen: false,
};

const pageSlice = createSlice({
  name: "page",
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
    openLoginNotice(state) {
      state.loginNoticeOpen = true;
    },
    closeLoginNotice(state) {
      state.loginNoticeOpen = false;
    },
  },
});

export const { setActiveSection, openLoginNotice, closeLoginNotice } = pageSlice.actions;

export const store = configureStore({
  reducer: {
    page: pageSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
