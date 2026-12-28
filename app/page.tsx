interface User {
  id: number,
  name: string,
  email: string,
}

export default async function Page() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok){
    throw new Error("Failed to fetch users");
  }

  const users: User[] = await response.json();

  console.log("users", users);

  return (
    <div>
      <h1>Users</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}
