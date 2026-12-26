import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { TaskStateProvider } from './context/TaskStateContext';
import { WeaknessTrackerProvider } from './context/WeaknessTrackerContext';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <AuthProvider>
      <TaskStateProvider>
        <WeaknessTrackerProvider>
          <App />
        </WeaknessTrackerProvider>
      </TaskStateProvider>
    </AuthProvider>
  </ThemeProvider>
);
