/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_440763926")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_u1hpp3r0la` ON `comics` (`slug`)",
      "CREATE UNIQUE INDEX `idx_1ktrjep5f3` ON `comics` (`number`)"
    ]
  }, collection)

  // add field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_2691946589",
    "help": "",
    "hidden": false,
    "id": "relation974127405",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "series",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(11, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_387041940",
    "help": "",
    "hidden": false,
    "id": "relation4186027310",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "chapter",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(12, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_709081328",
    "help": "",
    "hidden": false,
    "id": "relation3113930206",
    "maxSelect": 0,
    "minSelect": 0,
    "name": "volume",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(13, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3547847176",
    "help": "",
    "hidden": false,
    "id": "relation1874629670",
    "maxSelect": 10,
    "minSelect": 0,
    "name": "tags",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_440763926")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_u1hpp3r0la` ON `comics` (`slug`)"
    ]
  }, collection)

  // remove field
  collection.fields.removeById("relation974127405")

  // remove field
  collection.fields.removeById("relation4186027310")

  // remove field
  collection.fields.removeById("relation3113930206")

  // remove field
  collection.fields.removeById("relation1874629670")

  return app.save(collection)
})
