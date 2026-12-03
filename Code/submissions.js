const problems = [
{ "id": 25860, "index": "A", "title": "Fitting on the Bed" },
{ "id": 7273, "index": "B", "title": "Kapitonas Latvija" },
{ "id": 29640, "index": "C", "title": "Кёрлинг" },
{ "id": 5880, "index": "D", "title": "Unlocking Blocks" },
{ "id": 16392, "index": "E", "title": "Racing Around the Alphabet" },
{ "id": 9382, "index": "F", "title": "Solar Eclipse" },
{ "id": 23649, "index": "G", "title": "Alice and Path" },
{ "id": 22790, "index": "H", "title": "Inside Information" },
{ "id": 14230, "index": "I", "title": "평면 게임" },
{ "id": 23735, "index": "J", "title": "Two Dots" },
{ "id": 4100, "index": "K", "title": "Underground Cables" },
{ "id": 22635, "index": "L", "title": "Artistic Art Museum" },
{ "id": 21431, "index": "M", "title": "N-угольники" },
{ "id": 13162, "index": "N", "title": "Flowey's Love" },
{ "id": 28882, "index": "O", "title": "Бомбы в Восточном Экспрессе" },
{ "id": 19109, "index": "P", "title": "Rotating Line" }
];
let map = Array();
problems.forEach(p => { map[p.id] = p.index; });

const table = document.getElementById('status-table').children[1].children;

let result = "";
for (let i = table.length-1; i >= 0; i--){
	const tr = table[i].children;

	const handle = tr[1].innerText;
	const id = tr[0].innerText;
	const index = parseInt(tr[2].children[1].innerText); const problem = map[index];
	const verdict = tr[3].children[0].dataset.color.toUpperCase();
	const time = tr[9].children[0].dataset.timestamp;

	if (problem === undefined){ console.error("Unknown problem"); }

	result += "{ " + "\"handle\": \"" + handle + "\", \"id\": " + id + ", " + "\"problem\": \"" + problem + "\", \"verdict\": \"" + verdict + "\", \"time\": " + time + " },\n";
}
console.log(result);