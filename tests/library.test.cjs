const assert = require("node:assert/strict");
const test = require("node:test");

const { sampleBooks } = require("../src/data/sampleBooks.js");
const { bookSchema } = require("../src/schemas/bookSchema.js");
const { loadLibrary, saveLibrary } = require("../src/utils/libraryStorage.js");

function makeStorage(initial = null) {
  let value = initial;
  return {
    getItem: async () => value,
    setItem: async (key, nextValue) => { value = nextValue; },
  };
}

test("starts with sample books only when nothing has been saved", async () => {
  assert.deepEqual(await loadLibrary(makeStorage(), sampleBooks), sampleBooks);
});

test("restores added and edited books and keeps deleted books removed", async () => {
  const storage = makeStorage();
  const edited = { ...sampleBooks[0], currentPage: 150 };
  const added = { ...sampleBooks[1], id: "new-book", title: "A new book" };
  await saveLibrary(storage, [edited, added]);
  assert.deepEqual(await loadLibrary(storage, sampleBooks), [edited, added]);
});

test("keeps an empty library after restarting", async () => {
  const storage = makeStorage();
  await saveLibrary(storage, []);
  assert.deepEqual(await loadLibrary(storage, sampleBooks), []);
});

test("preserves new profile fields alongside books saved before they existed", async () => {
  const storage = makeStorage();
  const reviewed = {
    ...sampleBooks[1],
    favorite: true,
    review: "A thoughtful read.",
    quote: "A line worth keeping.",
    reviewedAt: "2026-11-23T12:00:00.000Z",
  };
  await saveLibrary(storage, [sampleBooks[0], reviewed]);
  assert.deepEqual(await loadLibrary(storage, sampleBooks), [sampleBooks[0], reviewed]);
});

test("reports bad stored data and failed writes", async () => {
  await assert.rejects(loadLibrary(makeStorage("{"), sampleBooks));
  await assert.rejects(saveLibrary({ setItem: async () => { throw Error("write failed"); } }, sampleBooks), /write failed/);
});

test("rejects a blank title and a current page beyond the total", () => {
  assert.equal(bookSchema.safeParse({ ...sampleBooks[0], title: " " }).success, false);
  assert.equal(bookSchema.safeParse({ ...sampleBooks[0], currentPage: 500 }).success, false);
});
