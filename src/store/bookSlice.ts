import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Book } from '../types/Book';

interface BookState {
  books: Book[];
  sortBy: 'title' | 'price' | 'category';
  sortOrder: 'asc' | 'desc';
}

const initialState: BookState = {
  books: [
    {
      id: '1',
      title: 'JavaScript高级程序设计',
      price: 99.00,
      category: '编程',
      description: '深入理解JavaScript的核心概念和高级特性'
    },
    {
      id: '2',
      title: 'React设计模式',
      price: 89.00,
      category: '前端',
      description: 'React开发中的常见设计模式和最佳实践'
    },
    {
      id: '3',
      title: '百年孤独',
      price: 45.00,
      category: '文学',
      description: '加西亚·马尔克斯的经典魔幻现实主义小说'
    }
  ],
  sortBy: 'title',
  sortOrder: 'asc'
};

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action: PayloadAction<Omit<Book, 'id' | 'selected'>>) => {
      const newBook: Book = {
        ...action.payload,
        id: Date.now().toString(),
        selected: false
      };
      state.books.push(newBook);
    },
    updateBook: (state, action: PayloadAction<Book>) => {
      const index = state.books.findIndex(book => book.id === action.payload.id);
      if (index !== -1) {
        state.books[index] = action.payload;
      }
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter(book => book.id !== action.payload);
    },
    deleteSelectedBooks: (state) => {
      state.books = state.books.filter(book => !book.selected);
    },
    toggleBookSelection: (state, action: PayloadAction<string>) => {
      const book = state.books.find(book => book.id === action.payload);
      if (book) {
        book.selected = !book.selected;
      }
    },
    selectAllBooks: (state, action: PayloadAction<boolean>) => {
      state.books.forEach(book => {
        book.selected = action.payload;
      });
    },
    setSortBy: (state, action: PayloadAction<'title' | 'price' | 'category'>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortOrder = action.payload;
    }
  }
});

export const { 
  addBook, 
  updateBook, 
  deleteBook, 
  deleteSelectedBooks, 
  toggleBookSelection,
  selectAllBooks,
  setSortBy,
  setSortOrder 
} = bookSlice.actions;

export default bookSlice.reducer;
