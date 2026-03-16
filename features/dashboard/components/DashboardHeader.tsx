import { PageHeader } from '@/components/composite';

export default function DashboardHeader() {
  return (
    <PageHeader
      title="Welcome to Admin Dashboard"
      description="Access your research, learning resources, and updates in one place."
      breadcrumbs={[{ label: 'Welcome' }, { label: 'Dashboard' }]}
    />
  );
}
