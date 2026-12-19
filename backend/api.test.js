const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const app = require("./server");
const prisma = require("./database");

let server;
const testUsers = [];

before(() => {
  server = app.listen(0, "127.0.0.1");
  return new Promise((resolve) => server.once("listening", resolve));
});

after(async () => {
  server.close();
  await prisma.user.deleteMany({ where: { id: { in: testUsers } } });
  await prisma.$disconnect();
});

async function request(method, path, status, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const url = "http://127.0.0.1:" + server.address().port + "/api" + path;
  const response = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
  assert.equal(response.status, status, method + " " + path);
  const data = await response.json();
  if (status >= 400) assert.ok(data.error);
  return data;
}

async function register(name) {
  const email = randomUUID() + "@example.com";
  const password = randomUUID();
  const { user } = await request("POST", "/auth/register", 201, { name, email, password });
  testUsers.push(user.id);
  assert.deepEqual(user, { id: user.id, name, email });
  const login = await request("POST", "/auth/login", 200, { email, password });
  assert.deepEqual(login.user, user);
  assert.ok(login.token);
  return { email, password, token: login.token, id: user.id };
}

test("registration, login and invalid credentials", async () => {
  await request("POST", "/auth/register", 400, { name: "", email: "bad", password: "123" });
  const { email, password } = await register("Maya");
  await request("POST", "/auth/register", 409, { name: "Maya", email: email.toUpperCase(), password });
  await request("POST", "/auth/login", 401, { email, password: randomUUID() });
  await request("GET", "/books", 401);
  await request("GET", "/books", 401, null, "invalid");
});

test("a book belongs to the reader who added it", async () => {
  const reader = await register("Yara");
  const friend = await register("Maya");
  const book = {
    title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction",
    status: "Reading", totalPages: 208, currentPage: 20, review: "An easy read.",
  };
  await request("POST", "/books", 400, { ...book, currentPage: 209 }, reader.token);
  await request("POST", "/books", 400, { ...book, userId: friend.id }, reader.token);
  const created = await request("POST", "/books", 201, book, reader.token);
  const path = "/books/" + created.book.id;
  const library = await request("GET", "/books", 200, null, reader.token);
  assert.deepEqual(library.books, [created.book]);

  const otherLibrary = await request("GET", "/books", 200, null, friend.token);
  assert.deepEqual(otherLibrary.books, []);
  await request("GET", path, 404, null, friend.token);
  await request("PUT", path, 404, book, friend.token);
  await request("DELETE", path, 404, null, friend.token);

  await request("PUT", path, 400, { ...book, rating: 6 }, reader.token);
  await request("PUT", path, 200, { ...book, currentPage: 50 }, reader.token);
  const updated = await request("GET", path, 200, null, reader.token);
  assert.equal(updated.book.currentPage, 50);
  assert.equal(updated.book.reviewedAt, created.book.reviewedAt);
  await request("DELETE", path, 200, null, reader.token);
  await request("GET", path, 404, null, reader.token);
  const empty = await request("GET", "/books", 200, null, reader.token);
  assert.deepEqual(empty.books, []);
});
