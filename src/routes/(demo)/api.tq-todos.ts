import { createFileRoute } from "@tanstack/react-router";

const todos = [
	{ id: 1, title: "Learn TanStack Router" },
	{ id: 2, title: "Build awesome apps" },
	{ id: 3, title: "Profit!" },
];

export const Route = createFileRoute("/(demo)/api/tq-todos")({
	server: {
		handlers: {
			GET: () => {
				return Response.json(todos);
			},
			POST: async ({ request }) => {
				const { title } = await request.json();
				const newTodo = {
					id: todos.length + 1,
					title,
				};
				todos.push(newTodo);
				return Response.json(todos);
			},
		},
	},
});
