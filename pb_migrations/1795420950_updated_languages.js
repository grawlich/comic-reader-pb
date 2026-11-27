/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3304764897")

  // remove field
  collection.fields.removeById("text3131800080")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3304764897")

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text3131800080",
    "max": 0,
    "min": 0,
    "name": "dir",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  return app.save(collection)
})
