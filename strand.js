/* The Strand record: nine years, nine holes. Sources: strandinvitational.life, Fred's recap emails, the official PDFs and the opening ceremony videos. */
const YEARS=[
{y:2018,at:'Palm Springs',team:'Drew and Kev',score:'49 points',beat:'Lowell and Gord 46, Fred and Eric 42, J-Bone and Rhett 38',won:['Drew','Kev'],line:'Fred and Lowell turn their college three hole matches into a trip. Eight guys, four pairs, one desert. An hour in line for a bar. Drew and Kev take the first one.'},
{y:2019,at:'Palm Springs',team:'Putt Pirates',score:'17.5 to 15.5',beat:'the Strokers',won:['Lowell','Drew','J-Bone','Gord','Rhett','Matty O.'],line:'Rhett says he shoots 110, then wins low net both days. Fred: "He will pay for that."'},
{y:2020,at:'Palm Desert',team:'Twitter Smut',won:['J-Bone','Gord','Kev','Matty O.','Jason','Denley','Jeff','Jamie'],line:'The mini one, no cameras. Captains J-Bone and Gord. Fred called it "truly lopsided and decisive."'},
{y:2021,at:'La Quinta',team:'The Assfuckers',beat:"Rory's a Crier",won:['Lowell','Fred','Punz','Jason','Gord','Nick','Matty O.','Rhett'],line:'Gord wins his third straight and "has barely put a tee ball in the fairway."'},
{y:2022,at:'Rams Hill',team:'The Saudis',beat:'Team Drew',won:['Fred','Hummel','J-Bone','Ryan F.','Jason','Shaun','Matty O.','Kev'],line:'The Mini Strand. J-Bone wins the team event, the long drive and two par 3s, and gets the Greedy Award. Matty O. drives for the pizza, then the beer.'},
{y:2023,at:'St. George',team:'Pussy Beaters',score:'30 to 18',beat:'Striping Greens',won:['Fred','Tony Schroe','Nick','Hummel','Gord','Matty O.','Kane','Rhett'],line:'81 holes in three days, a Strand record. Wix is Most Improved, 25 to 15 to 12. Kane presents it to the man who "flew his golf cart into a 10-foot bunker."'},
{y:2024,at:'Ojai',team:"Team D'Arce",score:'25 to 23',beat:'Team Nick',won:["D'Arcy",'Fred','Wix','Hummel','Kev','Matty O.','Jay','Kane'],line:"Two points decide it, tied with 2019 for the closest ever. Wix earns his first patch."},
{y:2025,at:'Monterey',team:'Team Taliban',score:'33.5 to 26.5',beat:'Team GilGords',won:['Tony Schroe','Fred','J-Bone','Nick','Jason','Kane','Matty O.','P-Mo'],line:'Captain Tony Schroe takes it by the bay. Matty O. makes it seven patches in seven trips.'},
{y:2026,at:'Gamble Sands',team:'Team J-Bone',beat:'Team Wix',won:['J-Bone','Fred',"D'Arcy",'Tony Schroe','Kerns','Kev','Jason','Shaun','Brett','Matty O.'],line:'Twenty deep in Washington. Captain J-Bone takes down Team Wix. No tally published, the cup says enough.'}];
/* 2026 field with the handicap index from the official PDF */
const FIELD=[['Drew',6],['Fred',8.1],['J-Bone',9.2],["D'Arcy",11.9],['Tony Schroe',12.6],['Wix',12.9],['Jack',13.6],['Gord',14.6],['Nick',16.9],['Kerns',18.5],['Hummel',18.8],['Kev',19.5],['Jason',20.2],['Shaun',20.2],['Kane',22.5],['Brett',24.2],['Blonski',24.5],['P-Mo',24.8],['Matty O.',25],['Rhett',25],['Duke',14]];
const HCP=Object.fromEntries(FIELD);
/* Their own words */
const pickQ=a=>a[Math.random()*a.length|0];
const SAY={ace:['Cheeseburger in paradise.'],great:['Are you having a time or what?','How do you like them apples?','Just like you drew it up.'],par:['Have fun!!!','Trust your swing. Trust your gut.'],bad:['Starter shaking his head.','Work on those short games.','A bag of excuses is on the cart.'],water:['Splash in the pond.'],sand:["Wix, don't fall in that sand trap."],stuffed:['How do you like them apples?','Cheeseburger in paradise.','Oh, and he stripes it.'],gimme:'Gimme. What would Gord do?'};

/* Real Strand footage, in media/. REEL: the short film of each year. SONG: Drew's song for that year. CLIP: reactions in the game. */
const REEL=[2018,2019,2021,2022,2023,2024,2025,2026],REEL_S=[7.208333,6.875000,6.708333,7.166667,8.083333,7.416667,7.416667,6.916667];
const SONG={2023:'The Strand',2024:'Strand 2.0',2025:'By the Bay',2026:'Rambling Man'};
const CLIP={apples:'Gamble Sands, 2026',drive:'Gamble Sands, 2026',putt:'2024',duff:'2024',lost:'2024',sand:'Monterey, 2025',cart:'The 10-foot bunker, 2019'};
