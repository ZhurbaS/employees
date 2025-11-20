'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { editEmployees } from '@/helpers/actions';
import { useTransition, useState } from 'react';

export default function EditForm({ employee }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState(null);

  const handleSubmit = async (values) => {
    startTransition(async () => {
      try {
        const result = await editEmployees(values);
        if (result.error) setError(result.error);
        else setError(null);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      }
    });
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      id: employee.id,
      fullname: employee.fullname,
      position: employee.position,
      age: employee.age,
    },
    validationSchema: Yup.object({
      fullname: Yup.string().required('Fullname required'),
      position: Yup.string().required('Position required'),
      age: Yup.number().required('Age required'),
    }),
    onSubmit: handleSubmit,
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name="fullname"
          placeholder="Enter the fullname"
          className="form-control mb-3"
          {...formik.getFieldProps('fullname')}
        />
        <input
          type="text"
          name="position"
          placeholder="Enter the position"
          className="form-control mb-3"
          {...formik.getFieldProps('position')}
        />
        <input
          type="number"
          name="age"
          placeholder="Enter the age"
          className="form-control mb-3"
          {...formik.getFieldProps('age')}
        />

        {['fullname', 'position', 'age'].map((field) =>
          formik.errors[field] && formik.touched[field] ? (
            <div key={field} className="alert alert-warning" role="alert">
              {formik.errors[field]}
            </div>
          ) : null
        )}

        <button type="submit" className="btn btn-primary mb-3">
          Edit Employee
        </button>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
      </form>
    </div>
  );
}
