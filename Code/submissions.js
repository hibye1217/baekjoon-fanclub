const problems = [
{ "id": 16468, "index": "A", "title": "크리스마스 트리 꾸미기" },
{ "id": 25402, "index": "B", "title": "트리와 쿼리" },
{ "id": 26074, "index": "C", "title": "곰곰이와 테트리스" },
{ "id": 34992, "index": "D", "title": "트리 선물하기" },
{ "id": 32072, "index": "E", "title": "트리 뽑아내기" },
{ "id": 35418, "index": "F", "title": "트리 복제" },
{ "id": 33699, "index": "G", "title": "트리오" },
{ "id": 34086, "index": "H", "title": "트리 이사" },
{ "id": 34532, "index": "I", "title": "Designing a Tree" },
{ "id": 35282, "index": "J", "title": "트리와 쿼리 24" }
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