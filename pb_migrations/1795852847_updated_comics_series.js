/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2691946589")

  // add field
  collection.fields.addAt(10, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_2683869272",
    "help": "",
    "hidden": false,
    "id": "relation2834031894",
    "maxSelect": 10,
    "minSelect": 0,
    "name": "genres",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2691946589")

  // remove field
  collection.fields.removeById("relation2834031894")

  return app.save(collection)
})
