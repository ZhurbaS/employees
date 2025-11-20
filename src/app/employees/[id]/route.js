import employees from "@/data/employees.json";

export async function GET(_, { params }) {
  const employee = employees.find((el) => el.id === Number(params.id));

  if (!employee) {
    return new Response("Not Found", { status: 404 });
  }

  return Response.json(employee);
}
