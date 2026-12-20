# n8n: run a workflow when a task is ticked

n8n takes the tick wherever you want: a Notion database, a Trello card, an email, a database row. The recipe gives you
the start of the workflow; the rest is up to you.

Your n8n must be reachable at a public `https` address, like n8n Cloud or a self-hosted instance behind HTTPS: TTM
doesn't call private addresses.

## 1. The workflow in n8n

Start a workflow with a *Webhook* node:

- **HTTP Method**: `POST`;
- **Path**: `ttm`;
- **Respond**: *Immediately*. TTM waits 15 seconds at most, so let the workflow run after the answer.

The production URL is `https://<your n8n>/webhook/ttm`, and it works once the workflow is active. The test URL,
`/webhook-test/ttm`, answers only while the editor is listening for a test event.

## 2. The webhook in TTM

```
/config webhook action:create webhook:n8n
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://<your n8n>/webhook/ttm` |
| Headers | `Content-Type: application/json` |
| Body | see below |

```json
{"task": "{{task}}", "state": "{{state}}", "user": "{{user}}", "list": "{{list}}", "channel": "{{channel}}", "when": "{{when}}"}
```

## 3. The rest of the workflow

In n8n the fields arrive in `body`. After the Webhook node:

- an *If* node with `{{ $json.body.state }}` equal to `completed`, to act on completions only;
- then the node you need, with expressions like `{{ $json.body.task }}` and `{{ $json.body.user }}`: *Notion → Create
  a database page*, *Trello → Create a card*, *Gmail → Send a message*…

The `{{ }}` above are n8n expressions. TTM's tokens are the ones in the body of the webhook.

## Notes

- Protect the URL with a secret: add a header in TTM, `X-TTM-Secret: <a long random string>`, and choose *Header Auth*
  as the Webhook node's authentication, with the same name and value.
