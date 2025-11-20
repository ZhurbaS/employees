'use server';
import { redirect } from 'next/navigation';

export async function editEmployees(formdata) {
  try {
    const { id, fullname, position, age } = formdata;
    if (age < 18) {
      return { error: 'You need to be at least 18' };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/employees/${id}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullname, position, age }),
      }
    );

    if (!res.ok) {
      return { error: `${res.status} ${res.statusText}` };
    }
  } catch (error) {
    return { error: error.message || 'Something went wrong' };
  }

  redirect('/');
}

export async function counterTrigger() {
  console.log('Helpers - counterTrigger');
}

export async function addEmployee(prevState, formdata) {
  try {
    if (formdata.get('fullname') === '') {
      throw new Error('The name is required');
    }

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/employees`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullname: formdata.get('fullname'),
        position: formdata.get('position'),
        age: formdata.get('age'),
      }),
    });

    return { success: true, message: 'Name Added' };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
