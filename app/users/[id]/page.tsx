import Link from "next/link";

export default async function UserPage({ params }: PageProps<"/users/[id]">) {
	const { id } = await params;
	const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
	const userDetails = await response.json();

	console.log("response", userDetails);

	if (!response.ok){
    throw new Error("Failed to fetch users");
	}

	console.log("user details", userDetails);

	return (
		<div>
			<h1>{userDetails.name}</h1>
			<p>{userDetails.username}</p>
			<p>{userDetails.email}</p>
			<Link href="/">Back to List</Link>
		</div>
	)
}