import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { store } from './store/store';
import ServiceList from './components/ServiceList';
import ServiceDetails from './components/ServiceDetails';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<ServiceList />} />
            <Route path="/:id/details" element={<ServiceDetails />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;