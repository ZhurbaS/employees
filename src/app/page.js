import Link from 'next/link';
import Counter from '@/components/counter';

async function getEmployees() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/employees`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Oops, no employees found');
  }

  return res.json();
}

export default async function Home() {
  const employees = await getEmployees();

  return (
    <>
      <h1>Employees:</h1>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          employees.map((employee) => (
            <div key={employee.id} className="col">
              <div className="card">
                <div className="card-body">
                  <h3>{employee.fullname}</h3>
                  <hr />
                  <p className="card-text">{employee.position}</p>
                  <p className="card-text">{employee.age}</p>
                  <Link
                    href={`/employees/${employee.id}`}
                    className="btn btn-primary"
                  >
                    Go to employee
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <Counter />
    </>
  );
}
