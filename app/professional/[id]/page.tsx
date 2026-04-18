import ProfessionalProfilePage from '../../../components/ProfessionalProfilePage';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProfessionalProfilePage id={id} />;
}
