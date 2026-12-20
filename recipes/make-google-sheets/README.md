# Make + Google Sheets: a row for every tick

A sheet that fills itself: every completed or reopened task adds a row, with who, what, where and when. Useful for a
guild's roster, a staff log, a client report.

## 1. The scenario in Make

Create a scenario with two modules:

1. *Webhooks → Custom webhook*. Make generates the URL: copy it, it looks like `https://hook.eu1.make.com/…`.
2. *Google Sheets → Add a row*, on your sheet.

Make learns the shape of the data from a first request, so the mapping comes after step 3.

## 2. The webhook in TTM

```
/config webhook action:create webhook:Sheet
```

Without a trigger, the webhook fires on completion and on reopen: the `state` column tells them apart.

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://hook.eu1.make.com/…` (the one Make gave you) |
| Headers | `Content-Type: application/json` |
| Body | see below |

```json
{"task": "{{task}}", "state": "{{state}}", "user": "{{user}}", "list": "{{list}}", "channel": "{{channel}}", "when": "{{when}}"}
```

## 3. The first tick

In Make, press **Run once**. In Discord, link a test task to *Sheet* with **Webhook** and tick it. Make now knows the
fields: map `task`, `state`, `user`, `list`, `channel` and `when` to the columns of the sheet, save, and turn the
scenario on.

## Notes

- Add your own columns with free variables: `{{class=healer}}` in the task, `"class": "{{class}}"` in the body.
- Make deactivates a webhook that isn't attached to a scenario for five days: build the scenario first.
- A task ticked by mistake and reopened adds two rows. The sheet keeps both, so it stays a true log.
