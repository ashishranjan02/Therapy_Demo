import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import { initials } from '../constants';

const tints = ['bg-leaf-soft text-leaf-dark', 'bg-sky-100 text-sky-800', 'bg-amber-100 text-amber-800', 'bg-violet-100 text-violet-800'];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: consultants, loading, error } = useFetch('/consultants');

  // Not logged in? Send them to login first, then bring them back to this booking.
  const book = (c) => {
    if (!user) return navigate('/login', { state: { from: `/book/${c.id}` } });
    navigate(`/book/${c.id}`);
  };

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-5 md:py-20">
        <div className="md:col-span-2">
          <h1 className="text-4xl font-medium leading-tight md:text-5xl">Four therapists. One hour that is yours.</h1>
          <p className="mt-5 max-w-md text-ink/70">
            Choose a consultant, pick a time, and show up. Your bookings and their status stay in one place once you sign in.
          </p>
          {!user && <p className="mt-6 text-sm text-ink/60">You will be asked to log in or sign up when you press Book.</p>}
        </div>

        <div className="md:col-span-3">
          {loading && <Spinner />}
          {error && <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p>}
          <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
            {consultants?.map((c, i) => (
              <li key={c.id} className="flex flex-wrap items-center gap-4 p-5">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg ${tints[i % tints.length]}`}>
                  {initials(c.name)}
                </span>
                <div className="min-w-0 flex-1 basis-56">
                  <h2 className="text-xl font-medium">{c.name}</h2>
                  <p className="text-sm font-medium text-leaf">{c.specialization} · {c.experience} yrs</p>
                  <p className="mt-1 text-sm text-ink/70">{c.bio}</p>
                </div>
                {(!user || user.role === 'customer') && (
                  <button className="btn-primary" onClick={() => book(c)}>Book a session</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <ol className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          {[
            ['Sign in', 'Log in or create an account the first time you book.'],
            ['Pick a time', 'Choose a date and an open slot with your therapist.'],
            ['Track it', 'Watch the status change from pending to completed under My bookings.'],
          ].map(([t, d], i) => (
            <li key={t}>
              <p className="font-display text-xl font-medium">{i + 1}. {t}</p>
              <p className="mt-1 text-sm text-ink/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
