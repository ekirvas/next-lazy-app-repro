import { lazy, Suspense, useState } from 'react';

const PageModal = lazy(() => import('../components/PageModal'));

export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open modal from page</button>
      {open && (
        <Suspense fallback={<p>Loading…</p>}>
          <PageModal />
        </Suspense>
      )}
    </>
  );
}
