/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4261701616")

  // remove field
  collection.fields.removeById("text1527602086")

  // remove field
  collection.fields.removeById("text1493563164")

  // remove field
  collection.fields.removeById("text3618647758")

  // remove field
  collection.fields.removeById("editor872507034")

  // add field
  collection.fields.addAt(1, new Field({
    "help": "",
    "hidden": false,
    "id": "json1527602086",
    "maxSize": 0,
    "name": "app_name",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "help": "",
    "hidden": false,
    "id": "json1493563164",
    "maxSize": 0,
    "name": "app_subtitle",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "help": "",
    "hidden": false,
    "id": "json3618647758",
    "maxSize": 0,
    "name": "app_motto",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "help": "",
    "hidden": false,
    "id": "json872507034",
    "maxSize": 0,
    "name": "app_description",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4261701616")

  // add field
  collection.fields.addAt(1, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text1527602086",
    "max": 0,
    "min": 0,
    "name": "app_name",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text1493563164",
    "max": 0,
    "min": 0,
    "name": "app_subtitle",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "help": "",
    "hidden": false,
    "id": "text3618647758",
    "max": 0,
    "min": 0,
    "name": "app_motto",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "convertURLs": false,
    "help": "",
    "hidden": false,
    "id": "editor872507034",
    "maxSize": 0,
    "name": "app_description",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "editor"
  }))

  // remove field
  collection.fields.removeById("json1527602086")

  // remove field
  collection.fields.removeById("json1493563164")

  // remove field
  collection.fields.removeById("json3618647758")

  // remove field
  collection.fields.removeById("json872507034")

  return app.save(collection)
})
