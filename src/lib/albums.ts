export type Album = {
	id: number;
	name: string;
	artist: string;
	released_year: number;
	cover_url: string;
	spotify_url?: string;
	top_tracks?: string[];
};

export const albums: Album[] = [
	{
		id: 1,
		name: "All Eyez on Me",
		artist: "2Pac",
		released_year: 1996,
		cover_url: "/covers/all-eyez-on-me.jpg",
		top_tracks: ["Ambitionz Az a Ridah", "California Love", "2 of Amerikaz Most Wanted"],
	},
	{
		id: 2,
		name: "Me Against the World",
		artist: "2Pac",
		released_year: 1995,
		cover_url: "/covers/me-against-the-world.jpg",
		top_tracks: ["Dear Mama", "So Many Tears", "Temptations"],
	},
	{
		id: 3,
		name: "Ready to Die",
		artist: "The Notorious B.I.G.",
		released_year: 1994,
		cover_url: "/covers/ready-to-die.jpg",
		top_tracks: ["Juicy", "Big Poppa", "Gimme the Loot"],
	},
	{
		id: 4,
		name: "Life After Death",
		artist: "The Notorious B.I.G.",
		released_year: 1997,
		cover_url: "/covers/life-after-death.jpg",
		top_tracks: ["Hypnotize", "Mo Money Mo Problems", "Notorious Thugs"],
	},
	{
		id: 5,
		name: "The Marshall Mathers LP",
		artist: "Eminem",
		released_year: 2000,
		cover_url: "/covers/the-marshall-mathers-lp.jpg",
		top_tracks: ["Stan", "The Real Slim Shady", "The Way I Am"],
	},
	{
		id: 6,
		name: "The Eminem Show",
		artist: "Eminem",
		released_year: 2002,
		cover_url: "/covers/the-eminem-show.jpg",
		top_tracks: ["Without Me", "Till I Collapse", "Sing for the Moment"],
	},
	{
		id: 7,
		name: "Illmatic",
		artist: "Nas",
		released_year: 1994,
		cover_url: "/covers/illmatic.jpg",
		top_tracks: ["N.Y. State of Mind", "The World Is Yours", "It Ain't Hard to Tell"],
	},
	{
		id: 8,
		name: "The Chronic",
		artist: "Dr. Dre",
		released_year: 1992,
		cover_url: "/covers/the-chronic.jpg",
		top_tracks: ["Nuthin' but a 'G' Thang", "Fuck wit Dre Day", "Let Me Ride"],
	},
	{
		id: 9,
		name: "Enter the Wu-Tang (36 Chambers)",
		artist: "Wu-Tang Clan",
		released_year: 1993,
		cover_url: "/covers/36-chambers.jpg",
		top_tracks: ["C.R.E.A.M.", "Protect Ya Neck", "Method Man"],
	},
	{
		id: 10,
		name: "The Infamous",
		artist: "Mobb Deep",
		released_year: 1995,
		cover_url: "/covers/the-infamous.jpg",
		top_tracks: ["Shook Ones, Pt. II", "Survival of the Fittest", "Eye for a Eye"],
	},
	{
		id: 11,
		name: "good kid, m.A.A.d city",
		artist: "Kendrick Lamar",
		released_year: 2012,
		cover_url: "/covers/gkmc.jpg",
		top_tracks: ["m.A.A.d city", "Money Trees", "Swimming Pools (Drank)"],
	},
	{
		id: 12,
		name: "Aquemini",
		artist: "OutKast",
		released_year: 1998,
		cover_url: "/covers/aquemini.jpg",
		top_tracks: ["Rosa Parks", "Aquemini", "Da Art of Storytellin' (Pt. 1)"],
	},
];
