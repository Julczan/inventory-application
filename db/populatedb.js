// join query
// SELECT category, item
// FROM categories
// INNER JOIN category_items
// ON category_id = categories.id
// INNER JOIN items
// ON item_id = items.id;

// CREATE TABLE items (
//     id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
//     item VARCHAR ( 255 ) UNIQUE,
//     price INTEGER,
// );

// CREATE TABLE categories (
//     id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
//     category VARCHAR ( 255 ) UNIQUE
// );

// CREATE TABLE category_items(
//     category_id integer REFERENCES categories ON DELETE CASCADE,
//     item_id integer REFERENCES items ON DELETE CASCADE,
//     PRIMARY KEY (category_id, item_id)
// );
