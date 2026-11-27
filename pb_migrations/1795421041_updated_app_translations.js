/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_441876099")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_tdujvleq1u` ON `app_messages` (`slug`)"
    ],
    "name": "app_messages"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_441876099")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_tdujvleq1u` ON `app_translations` (`slug`)"
    ],
    "name": "app_translations"
  }, collection)

  return app.save(collection)
})
