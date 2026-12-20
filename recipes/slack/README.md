# Slack: tell a Slack channel when a task is ticked

Part of the team plans in Discord, part of it lives in Slack. An incoming webhook brings the ticks over.

## 1. The Slack webhook

At [api.slack.com/apps](https://api.slack.com/apps), create an app for your workspace, turn on *Incoming Webhooks* and
press *Add New Webhook to Workspace*. Pick the channel and copy the URL: it starts with `https://hooks.slack.com/services/`.
Keep it secret: whoever has it can post in that channel.

## 2. The webhook in TTM

```
/config webhook action:create webhook:Slack trigger:completion
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://hooks.slack.com/services/…` (the one you copied) |
| Headers | `Content-Type: application/json` |
| Body | see below |

```json
{"text": ":white_check_mark: *{{user}}* {{state}} _{{task}}_ in {{list}}"}
```

## 3. The task

Link the tasks to *Slack* with **Webhook** and tick one. Slack answers `200`, and the message appears in the channel.

## Notes

- A task with an owner starts with a Discord mention, `<@123…>: `, which Slack shows as it is. Leave owners off the
  tasks you link here, or use `{{list}}` and a free variable instead of `{{task}}`: `{{what=…}}` in the task, `{{what}}`
  in the body.
