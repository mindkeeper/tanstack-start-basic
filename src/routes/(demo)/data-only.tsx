import { createFileRoute } from "@tanstack/react-router";
import { getPunkSongs } from "@/data/demo.punk-songs";

export const Route = createFileRoute("/(demo)/data-only")({
	ssr: "data-only",
	loader: () => getPunkSongs(),
	component: RouteComponent,
});

function RouteComponent() {
	const songs = Route.useLoaderData();
	return (
		<div className="w-full flex justify-between">
			<h1 className="pt-24 mx-auto text-2xl font-bold">
				Data Only Demo - Punk Songs List
			</h1>
			<ul className="mt-8 mx-auto w-full max-w-2xl">
				{songs.map((song) => (
					<li key={song.id} className="p-4 border-b border-gray-300">
						{song.name} by <span className="font-semibold">{song.artist}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
