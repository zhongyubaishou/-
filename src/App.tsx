import { Provider } from 'react-redux';
import { store } from './store/store';
import BookList from './components/BookList';

function App() {
  return (
    <Provider store={store}>
      <div style={appStyle}>
        <BookList />
      </div>
    </Provider>
  );
}

const appStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#f5f7fa',
  padding: '20px 0'
};

export default App;
