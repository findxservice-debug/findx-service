import { useMemo } from 'react';
import { Home } from './pages/Home';
import { PackageDetailsPage } from './pages/PackageDetailsPage';

function App() {
  const route = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    const id = params.get('id');
    return { view, id };
  }, []);

  if (route.view === 'package') {
    return <PackageDetailsPage packageId={route.id} />;
  }

  return <Home />;
}

export default App;
