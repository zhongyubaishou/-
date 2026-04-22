import { useAppSelector, useAppDispatch } from '../store/hooks';
import { 
  deleteBook, 
  toggleBookSelection, 
  selectAllBooks, 
  deleteSelectedBooks,
  setSortBy,
  setSortOrder 
} from '../store/bookSlice';
import { Book } from '../types/Book';
import { useState } from 'react';
import BookModal from './BookModal';

export default function BookList() {
  const dispatch = useAppDispatch();
  const { books, sortBy, sortOrder } = useAppSelector(state => state.books);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sortedBooks = [...books].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'price') {
      comparison = a.price - b.price;
    } else {
      comparison = a[sortBy].localeCompare(b[sortBy]);
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const selectedCount = books.filter(book => book.selected).length;
  const allSelected = books.length > 0 && books.every(book => book.selected);

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteBook(id));
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>📚 线上图书管理系统</h1>
      </div>
      
      <div style={toolbarStyle}>
        <button 
          onClick={() => {
            setEditingBook(null);
            setIsModalOpen(true);
          }}
          style={addBtnStyle}
        >
          ➕ 添加书籍
        </button>
        
        {selectedCount > 0 && (
          <button 
            onClick={() => dispatch(deleteSelectedBooks())}
            style={batchDeleteBtnStyle}
          >
            🗑️ 批量删除 ({selectedCount})
          </button>
        )}
        
        <div style={sortContainerStyle}>
          <span style={sortLabelStyle}>排序方式:</span>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as any))}
            style={selectStyle}
          >
            <option value="title">书名</option>
            <option value="price">价格</option>
            <option value="category">分类</option>
          </select>
          <button
            onClick={() => dispatch(setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'))}
            style={sortOrderBtnStyle}
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={{ ...thStyle, width: '50px' }}>
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => dispatch(selectAllBooks(e.target.checked))}
              />
            </th>
            <th style={thStyle}>书名</th>
            <th style={thStyle}>价格</th>
            <th style={thStyle}>分类</th>
            <th style={{ ...thStyle, width: '150px' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {sortedBooks.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                暂无书籍，请点击"添加书籍"按钮添加
              </td>
            </tr>
          ) : (
            sortedBooks.map((book) => (
              <tr key={book.id} style={trStyle} onClick={() => handleEdit(book)}>
                <td 
                  style={tdStyle} 
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={book.selected || false}
                    onChange={() => dispatch(toggleBookSelection(book.id))}
                  />
                </td>
                <td style={tdStyle}>{book.title}</td>
                <td style={tdStyle}>¥{book.price.toFixed(2)}</td>
                <td style={tdStyle}>{book.category}</td>
                <td style={tdStyle}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(book.id);
                    }}
                    style={deleteBtnStyle}
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <BookModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBook(null);
        }}
        onSubmit={(data) => {
          if (editingBook) {
            dispatch({ type: 'books/updateBook', payload: { ...editingBook, ...data } });
          } else {
            dispatch({ type: 'books/addBook', payload: data });
          }
        }}
        onDelete={editingBook ? handleDelete : undefined}
        book={editingBook}
      />
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '20px',
  fontFamily: 'system-ui, -apple-system, sans-serif'
};

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '24px'
};

const toolbarStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  marginBottom: '20px',
  flexWrap: 'wrap',
  alignItems: 'center'
};

const addBtnStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: '500'
};

const batchDeleteBtnStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px'
};

const sortContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginLeft: 'auto'
};

const sortLabelStyle: React.CSSProperties = {
  color: '#666'
};

const selectStyle: React.CSSProperties = {
  padding: '8px 12px',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '14px'
};

const sortOrderBtnStyle: React.CSSProperties = {
  padding: '8px 12px',
  backgroundColor: '#f8f9fa',
  border: '1px solid #ddd',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px'
};

const tableStyle: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
  backgroundColor: 'white',
  borderRadius: '8px',
  overflow: 'hidden',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
};

const thStyle: React.CSSProperties = {
  backgroundColor: '#f8f9fa',
  padding: '12px 16px',
  textAlign: 'left',
  borderBottom: '2px solid #dee2e6',
  fontWeight: '600',
  color: '#495057'
};

const tdStyle: React.CSSProperties = {
  padding: '12px 16px',
  borderBottom: '1px solid #dee2e6'
};

const trStyle: React.CSSProperties = {
  cursor: 'pointer',
  transition: 'background-color 0.2s'
};

const deleteBtnStyle: React.CSSProperties = {
  padding: '6px 12px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '13px'
};
