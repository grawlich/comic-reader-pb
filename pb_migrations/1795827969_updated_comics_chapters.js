/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_387041940")

  // add field
  collection.fields.addAt(7, new Field({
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

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_387041940")

  // remove field
  collection.fields.removeById("relation974127405")

  return app.save(collection)
})
