import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getPunkSongs } from "@/data/demo.punk-songs";

export const Route = createFileRoute("/(demo)/spa")({
	component: RouteComponent,
	ssr: false,
});

function RouteComponent() {
	const [songs, setSongs] = useState<
		Awaited<ReturnType<typeof getPunkSongs>>[number][]
	>([]);

	useEffect(() => {
		getPunkSongs().then(setSongs);
	}, []);

	return (
		<div className="w-full flex justify-between">
			<h1 className="pt-24 mx-auto text-2xl font-bold">
				SPA (Client Side Render) Demo - Punk Songs List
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
