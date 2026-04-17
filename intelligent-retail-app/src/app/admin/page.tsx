import AdminDashboard from '@/components/AdminDashboard';

export default function AdminPage() {
  return (
    <div className="animate-fade-in">
      <h1 className="title-gradient" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '2rem' }}>
        Operational Command
      </h1>
      <AdminDashboard />
    </div>
  );
}
