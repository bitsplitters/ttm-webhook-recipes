# n8n: run a workflow when a task is ticked

n8n takes the tick wherever you want: a Notion database, a Trello card, an email, a database row. The recipe gives you
the start of the workflow; the rest is up to you. For one that is already complete, import the
[weekly recap](#a-complete-workflow-the-weekly-recap) below.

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

## A complete workflow: the weekly recap

[`weekly-discord-recap.json`](weekly-discord-recap.json) posts in Discord, every Monday at 9:00, what got done in the
last 7 days and by whom:

```
Weekly recap: 3 tasks completed

Anna (2)
- Fix the login bug (Sprint 12)
- Record the demo (Sprint 12)

Marco (1)
- Write the changelog (Sprint 12)
```

Completed tasks are kept in an n8n data table, so there is no other service to connect. A task that is reopened leaves
the table, and the recap doesn't count it.

1. In a new n8n workflow, open the menu at the top right, choose *Import from file* and pick the JSON.
2. Run the *Set up once* branch by hand: it creates the data table.
3. In *Receive the ticked task*, create a *Header Auth* credential: name `X-TTM-Secret`, value a long random string.
4. In *Post the recap in Discord*, add the webhook URL of the channel that gets the recap (channel settings,
   *Integrations*).
5. Publish the workflow and copy the production URL of *Receive the ticked task*.
6. In Discord, create the webhook with `/config webhook action:create webhook:n8n recap`, method `POST` and that URL.

Headers, one per line:

```
Content-Type: application/json
X-TTM-Secret: <your string>
```

Body:

```json
{"task": "{{task}}", "state": "{{state}}", "user": "{{user}}", "list": "{{list}}", "channel_id": "{{channel_id}}", "when": "{{when}}"}
```

Then link the webhook to your tasks with **Webhook**: the recap counts only the tasks that have it. The schedule follows
the time zone in the workflow settings; to change the day or the hour, open *Every Monday at 9:00*.

## Notes

- Protect the URL with a secret: add a header in TTM, `X-TTM-Secret: <a long random string>`, and choose *Header Auth*
  as the Webhook node's authentication, with the same name and value.
