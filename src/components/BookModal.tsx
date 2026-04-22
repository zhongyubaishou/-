import { useState, useEffect } from 'react';
import { Book } from '../types/Book';

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (bookData: Omit<Book, 'id' | 'selected'>) => void;
  onDelete?: (id: string) => void;
  book?: Book | null;
}

export default function BookModal({ isOpen, onClose, onSubmit, onDelete, book }: BookModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    description: ''
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        price: book.price.toString(),
        category: book.category,
        description: book.description
      });
    } else {
      setFormData({
        title: '',
        price: '',
        category: '',
        description: ''
      });
    }
  }, [book]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title: formData.title,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description
    });
    onClose();
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h2>{book ? '编辑书籍' : '添加书籍'}</h2>
          <button onClick={onClose} style={closeBtnStyle}>×</button>
        </div>
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>书名</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>价格</label>
            <input
              type="number"
              step="0.01"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>分类</label>
            <input
              type="text"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ ...inputStyle, height: '100px' }}
            />
          </div>
          <div style={actionsStyle}>
            {book && onDelete && (
              <button
                type="button"
                onClick={() => {
                  onDelete(book.id);
                  onClose();
                }}
                style={deleteBtnStyle}
              >
                删除
              </button>
            )}
            <button type="button" onClick={onClose} style={cancelBtnStyle}>
              取消
            </button>
            <button type="submit" style={submitBtnStyle}>
              {book ? '保存' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000
};

const modalStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: '8px',
  width: '500px',
  maxWidth: '90%',
  maxHeight: '90vh',
  overflow: 'auto',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
};

const headerStyle: React.CSSProperties = {
  padding: '20px',
  borderBottom: '1px solid #eee',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const closeBtnStyle: React.CSSProperties = {
  border: 'none',
  background: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  color: '#666'
};

const formStyle: React.CSSProperties = {
  padding: '20px'
};

const fieldStyle: React.CSSProperties = {
  marginBottom: '16px'
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '4px',
  fontWeight: '500',
  color: '#333'
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 12px',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '14px',
  boxSizing: 'border-box'
};

const actionsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  justifyContent: 'flex-end',
  marginTop: '24px'
};

const submitBtnStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

const cancelBtnStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: '#6c757d',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};

const deleteBtnStyle: React.CSSProperties = {
  padding: '10px 20px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  marginRight: 'auto'
};
