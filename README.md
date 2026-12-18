# ai-api-testing

Automated API regression for [Swagger Petstore v3](https://petstore3.swagger.io/).

## Collection

`collection/petstore_crud.postman_collection.json` runs a CRUD scenario with 20 assertions:

| # | Request | Checks |
|---|---------|--------|
| 01 | `POST /pet` (create) | 200, response time, id, name, status |
| 02 | `GET /pet/{petId}` | 200, JSON content type, id, name |
| 03 | `PUT /pet` (update) | 200, new name, status `sold` |
| 04 | `GET /pet/{petId}` | 200, update is persisted (name, status) |
| 05 | `DELETE /pet/{petId}` | 200, response time |
| 06 | `GET /pet/{petId}` (verify deletion) | 404, response time, "not found" body |

Every run creates a pet with a unique id, so runs do not collide.

## Run locally

```bash
npm install -g newman newman-reporter-htmlextra
newman run collection/petstore_crud.postman_collection.json \
  -e collection/petstore.postman_environment.json \
  -r cli,htmlextra --reporter-htmlextra-export reports/report.html
```

Or import both files into Postman and use the Collection Runner.
