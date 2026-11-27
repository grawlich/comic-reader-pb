/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3304764897")

  // update collection data
  unmarshal({
    "name": "locales"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3304764897")

  // update collection data
  unmarshal({
    "name": "languages"
  }, collection)

  return app.save(collection)
})
