import axios from 'axios';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { deleteEmployee } from '@/helpers/actions';

async function getEmployee(ID) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/employees/${ID}`,
    { cache: 'no-store' }
  );

  if (!res.ok) return notFound();

  return res.json();
}

export default async function EmployeeById({ params }) {
  const ID = (await params).id;
  const employee = await getEmployee(ID);

  return (
    <>
      <h1>{employee.fullname}</h1>
      <div>
        <h4>Position: {employee.position}</h4>
        <h4>Age: {employee.age}</h4>
      </div>
      <Link href={`/form/edit/${employee.id}`}>Edit Employee</Link>
      <hr />
      <form action={deleteEmployee.bind(null, ID)}>
        <button type="submit">Delete user</button>
      </form>
    </>
  );
}
