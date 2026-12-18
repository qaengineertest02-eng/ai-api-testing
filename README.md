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

## CI

- `.github/workflows/api-regression.yml` runs the collection with Newman on every pull request, on pushes to `main` and on demand. The job summary shows a table of passed and failed assertions. Outside pull requests the HTML report is published to the `gh-pages` branch: the latest run at `https://qaengineertest02-eng.github.io/ai-api-testing/`, every run at `/runs/<run number>/`.
- `.github/workflows/weekly-jira-gate.yml` runs every Monday at 07:17 UTC. It searches Jira for `labels = "api-testing" AND status = "Ready for QA"` and starts the regression only if it finds tickets. It needs three repository secrets: `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`.
