'use client';
import { addEmployee } from '@/helpers/actions';
import { useActionState } from 'react';

export default function AddPage() {
  const [state, action, isPending] = useActionState(addEmployee, null);

  return (
    <>
      <h1>Add Employee</h1>
      <form action={action}>
        <input
          type="text"
          name="fullname"
          placeholder="Enter the fullname"
          className="form-control mb-3"
        />
        <input
          type="text"
          name="position"
          placeholder="Enter the position"
          className="form-control mb-3"
        />
        <input
          type="number"
          name="age"
          placeholder="Enter the age"
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-primary mb-3">
          Add Employee
        </button>
      </form>

      {isPending && <div>...Loading</div>}
      {state?.message && (
        <div className={state.success ? 'text-success' : 'text-danger'}>
          {state.message}
        </div>
      )}
    </>
  );
}
