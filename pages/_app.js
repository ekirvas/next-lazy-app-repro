import { lazy, Suspense, useState } from 'react';
// Stand-in for a large _app module graph; a small _app wins the race and hides the bug.
import * as dateFns from 'date-fns';
import * as locales from 'date-fns/locale';
import * as fp from 'date-fns/fp';

const AppModal = lazy(() => import('../components/AppModal'));

export default function App({ Component, pageProps }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open modal from _app</button>
      {open && (
        <Suspense fallback={<p>Loading…</p>}>
          <AppModal />
        </Suspense>
      )}
      <Component {...pageProps} />
      <footer hidden>{Object.keys(dateFns).length + Object.keys(locales).length + Object.keys(fp).length}</footer>
    </>
  );
}
