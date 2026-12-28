import UserList from "@/searchable-list/app/UserList";
import { User } from "@/types";
// import { UserList } from "@/app/"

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

      <UserList users={users}></UserList>
    </div>
  )
}
