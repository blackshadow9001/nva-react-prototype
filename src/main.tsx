import { createRoot } from 'react-dom/client';
import Presentation from './presentation/Presentation';
import './presentation/presentation.css';
import './presentation/overrides.css';

// No StrictMode: the presentation engine drives timed CSS transitions and must mount exactly once.
createRoot(document.getElementById('root')!).render(<Presentation />);
