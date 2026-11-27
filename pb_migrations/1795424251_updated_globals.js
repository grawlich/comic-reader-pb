/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4261701616")

  // add field
  collection.fields.addAt(8, new Field({
    "help": "",
    "hidden": false,
    "id": "number3380719682",
    "max": null,
    "min": null,
    "name": "app_year_est",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(12, new Field({
    "help": "",
    "hidden": false,
    "id": "json1513624059",
    "maxSize": 0,
    "name": "schedule",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4261701616")

  // remove field
  collection.fields.removeById("number3380719682")

  // remove field
  collection.fields.removeById("json1513624059")

  return app.save(collection)
})
