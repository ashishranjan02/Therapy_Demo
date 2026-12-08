import ProfileForm from '../components/ProfileForm';

// Customer profile sits inside the site layout; consultant/admin reuse ProfileForm inside the sidebar layout
export default function Profile() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <ProfileForm />
    </main>
  );
}
