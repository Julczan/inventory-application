#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    item VARCHAR ( 255 ) UNIQUE,
    price INTEGER
);

CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    category VARCHAR ( 255 ) UNIQUE
);

CREATE TABLE IF NOT EXISTS category_items(
    category_id integer REFERENCES categories ON DELETE CASCADE,
    item_id integer REFERENCES items ON DELETE CASCADE,
    PRIMARY KEY (category_id, item_id)
);

INSERT INTO items (item, price)
VALUES
    ('Dirt', 10),
    ('Wood', 50),
    ('Diamond', 500),
    ('Water', 40),
    ('Quartz', 79);


INSERT INTO categories (category)
VALUES
    ('Soil'),
    ('Building'),
    ('Mineral'),
    ('Liquid');

INSERT INTO category_items (category_id, item_id)
VALUES
    (1, 1),
    (2, 2),
    (3, 3),
    (4, 4),
    (5, 2),
    (5, 3);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.argv[2],
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
