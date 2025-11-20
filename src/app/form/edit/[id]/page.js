import EditForm from '@/components/edit_form';
import { notFound } from 'next/navigation';

async function getEmployee(ID) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/employees/${ID}`,
    { cache: 'no-store' }
  );
  if (!res.ok) return notFound();
  return res.json();
}

export default async function EditPage({ params }) {
  const ID = params.id;
  const employee = await getEmployee(ID);

  return <EditForm employee={employee} />;
}
