# Google Sheets with Apps Script: a row for every tick, with no service in between

The sheet itself receives the webhook: a few lines of Apps Script, published as a web app, add a row for every
completed or reopened task.

## 1. The script

In your sheet, open *Extensions → Apps Script*, replace the code with [`Code.gs`](Code.gs) and change `SECRET` to a
long random string. Then *Deploy → New deployment → Web app*:

- **Execute as**: *Me*;
- **Who has access**: *Anyone*.

Authorize the script, then copy the web app URL: `https://script.google.com/macros/s/…/exec`.

## 2. The webhook in TTM

```
/config webhook action:create webhook:Log
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://script.google.com/macros/s/…/exec` |
| Headers | `Content-Type: application/json` |
| Body | see below |

```json
{"secret": "<the same SECRET>", "task": "{{task}}", "state": "{{state}}", "user": "{{user}}", "list": "{{list}}", "channel": "{{channel}}", "when": "{{when}}"}
```

## 3. The task

Link the tasks to *Log* with **Webhook** and tick one. A `TTM` tab appears in the sheet, with a header and the first
row.

## Notes

- Apps Script runs `doPost`, then answers `302` to send the caller to the result. TTM doesn't follow redirects, and
  counts the `302` as delivered.
- The web app is open to anyone who has the URL: the secret keeps strangers' rows out.
- A task that starts with `=`, `+`, `-` or `@` would become a formula: the script writes it as plain text.
- After changing the code, deploy a new version (*Deploy → Manage deployments*): the URL stays the same.
