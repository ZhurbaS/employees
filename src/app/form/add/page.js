'use client';
import { addEmployee } from '@/helpers/actions';
import { useActionState } from 'react';

export default function AddPage() {
  const [state, action, isPending] = useActionState(addEmployee, null);

  return (
    <>
      <h1>Add employee</h1>
      <div>
        <form action={action}>
          <input
            type="text"
            id="fullname"
            name="fullname"
            placeholder="Enter the fullname"
            className="form-control mb-3"
          />
          <input
            type="text"
            id="position"
            name="position"
            placeholder="Enter the position"
            className="form-control mb-3"
          />
          <input
            type="text"
            id="age"
            name="age"
            placeholder="Enter the age"
            className="form-control mb-3"
          />
          <button type="submit" className="btn btn-primary mb-3">
            Add Employee
          </button>
        </form>
        {isPending && <div>...Loading</div>}
        {!state?.success ? (
          <div className="text-danger">{state?.message}</div>
        ) : (
          <div className="text-success">{state?.message}</div>
        )}
      </div>
    </>
  );
}
