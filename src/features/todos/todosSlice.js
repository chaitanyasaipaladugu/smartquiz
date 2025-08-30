import { createSlice, nanoid } from "@reduxjs/toolkit";
const initialState = {
  items: [],
  filter: "all",
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    },
    prepare(text) {
      return {
        payload: { id: nanoid(), text, completed: false },
      };
    },
  },
  toggleTodo: (state, action) => {
    const todo = state.items.find((item) => item.id === action.payload);
    if (todo) todo.completed = !todo.completed;
  },
  setFilter: (state, action) => {
    state.filter = action.payload;
  },
  clearCompleted(state) {
    state.items = state.items.filter((item) => !item.completed);
  },
});

export const { addTodo, toggleTodo, setFilter, clearCompleted } =
  todoSlice.actions;

export default todoSlice.reducer;
