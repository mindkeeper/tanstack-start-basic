import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/(demo)/tanstack-query")({
	component: RouteComponent,
});

type Todo = {
	id: number;
	title: string;
};

function RouteComponent() {
	const queryClient = useQueryClient();
	const { data: todos } = useQuery<Todo[]>({
		queryKey: ["todos"],
		queryFn: () => fetch("/api/tq-todos").then((res) => res.json()),
		initialData: [],
	});

	const { mutateAsync } = useMutation({
		mutationFn: (todo: string) =>
			fetch("/api/tq-todos", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ title: todo }),
			}).then((res) => res.json()),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
		},
	});

	const [todo, setTodo] = useState("");
	const handleAddTodo = useCallback(async () => {
		await mutateAsync(todo);
		setTodo("");
	}, [mutateAsync, todo]);
	return (
		<div className="w-full flex justify-between">
			<h1 className="pt-24 mx-auto w-3xl text-2xl font-bold">
				Tanstack Query Demo - Todos List
			</h1>
			<div className="p-8 overflow-y-auto w-full flex flex-col gap-y-2 max-w-4xl mx-auto">
				<ul className="mt-8 mx-auto w-full max-w-4xl">
					{todos.map((todo) => (
						<li key={todo.id} className="p-4 border-b border-gray-300">
							{todo.title}
						</li>
					))}
				</ul>
				<div className="mt-4 flex gap-2">
					<Input
						placeholder="Add Todo"
						type="text"
						value={todo}
						onChange={(e) => {
							setTodo(e.target.value);
						}}
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								handleAddTodo();
							}
						}}
					/>
					<Button onClick={handleAddTodo}>Add Todo</Button>
				</div>
			</div>
		</div>
	);
}
