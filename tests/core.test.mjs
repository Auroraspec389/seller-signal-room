import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import vm from "node:vm";

// Load data.js + app.js in a stubbed browser context so the pure
// functions (parsing, clustering, scoring, ad tiers) can be tested.
const el = () => new Proxy({ style: {}, dataset: {}, classList: { add() {}, remove() {} },
  addEventListener() {}, querySelectorAll: () => [], textContent: "", innerHTML: "", value: "en" },
  { get: (o, k) => (k in o ? o[k] : () => {}), set: (o, k, v) => (o[k] = v, true) });
const sandbox = {
  console, navigator: {}, localStorage: { getItem: () => null, setItem() {} },
  document: { querySelector: () => el(), querySelectorAll: () => [],
    addEventListener() {}, documentElement: {}, createElement: () => el() },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(new URL("../data.js", import.meta.url), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(new URL("../app.js", import.meta.url), "utf8"), sandbox);
const { analyze, parseCsv, normalize, clusterByKeywords, adPlan, SAMPLE_DATA } = sandbox;

test("sample store: 3 products, each 25 reviews / 20 terms", () => {
  assert.equal(SAMPLE_DATA.products.length, 3);
  for (const p of SAMPLE_DATA.products) {
    assert.equal(p.reviews.length, 25);
    assert.equal(p.terms.length, 20);
  }
});

test("scoring: P01 top cluster is durability at ~264.9, Fix now", () => {
  const board = analyze(SAMPLE_DATA.products[0]);
  assert.equal(board[0].id, "CL02");
  assert.ok(Math.abs(board[0].score - 264.9) < 0.2, board[0].score);
  assert.equal(board[0].band, "fix");
});

test("FBA mode forces delivery/packaging to monitor", () => {
  const board = analyze(SAMPLE_DATA.products[0]);
  for (const c of board.filter((x) => ["CL03", "CL08"].includes(x.id)))
    assert.equal(c.band, "monitor");
});

test("parseCsv handles quoted commas and Chinese headers map to fields", () => {
  const rows = parseCsv('客户搜索词,点击量,花费,7天总订单数(#),7天总销售额\n"led bulb, warm",50,25.5,2,33.98');
  const terms = normalize("terms", rows);
  assert.equal(terms[0].term, "led bulb, warm");
  assert.equal(terms[0].clicks, 50);
  assert.equal(terms[0].orders, 2);
});

test("Spanish review headers map (Título/Contenido)", () => {
  const rows = parseCsv("Título,Contenido,star\nMalo,Se rompió la tapa,1");
  const reviews = normalize("reviews", rows);
  assert.equal(reviews[0].title, "Malo");
  assert.match(reviews[0].body, /rompió/);
});

test("keyword clustering routes breakage text to durability", () => {
  assert.equal(clusterByKeywords("the lid broke after a week", "CL10"), "CL02");
});

test("ad tiers: irrelevant zero-order heavy spend is Tier A", () => {
  const product = { name: "LED Bulb", kind: "light bulb", price: 16.99,
    reviews: [], returns: [], terms: [
      { term: "alexa", clicks: 154, spend_usd: 109.97, orders: 0, revenue_usd: 0 },
      { term: "led light bulbs", clicks: 100, spend_usd: 40, orders: 10, revenue_usd: 169.9 },
    ] };
  const html = adPlan(product);
  assert.match(html, /alexa/);
  assert.match(html, /Negative exact/);
  assert.match(html, /Scale up/);
});
