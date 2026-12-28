"use client"

import { useState } from "react";
import { User } from "@/types";

export default function UserList({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");

  const matches = users.filter((user) =>
		Object.values(user).some((value) =>
			String(value).toLowerCase().includes(query.toLowerCase())
		)
	)

    return (
			<>
				<input
					type="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Search users"
					aria-label="Search users"
				/>
				<ul>{matches.map(match =>
					<li key={match.id}>
						{match.name}
					</li>
				)}</ul>
			</>
    )
}