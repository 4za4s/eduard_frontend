import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { store } from './store';
import { Provider } from 'react-redux';
import { Map } from './pages';

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/map" element={<Map />} />
                <Route path="/demo" element={<Map isDemo />} />
                <Route path="*" element={<Navigate to="/demo" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);

root.render(
    <Provider store={store}>
        <App />
    </Provider>
);
