/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4030675295")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_qc050b1v86` ON `age_ratings` (`slug`)",
      "CREATE INDEX `idx_xjpzh3liui` ON `age_ratings` (`value`)"
    ]
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4030675295")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_qc050b1v86` ON `age_ratings` (`slug`)"
    ]
  }, collection)

  return app.save(collection)
})
