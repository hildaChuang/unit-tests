
export async function fetchUser(id: number): Promise<{
  id: number;
  name: string;
}> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

  return res.json();
}
