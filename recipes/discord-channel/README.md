# Discord channel: post a message when a task is ticked

The list lives in your team's channel, but someone else needs to know: the announcements channel, a client's server, a
changelog. A Discord webhook posts the message there, with its own name and picture.

## 1. The Discord webhook

Open the settings of the channel that gets the message, then *Integrations → Webhooks → New Webhook*. Give it a name
and a picture, and press **Copy Webhook URL**. Keep the URL secret, like a password: whoever has it can post in that
channel.

## 2. The webhook in TTM

```
/config webhook action:create webhook:Changelog trigger:completion
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://discord.com/api/webhooks/<id>/<token>` (the one you copied) |
| Headers | `Content-Type: application/json` |
| Body | see below |

A plain message:

```json
{"content": "✅ **{{user}}** {{state}} *{{task}}* in {{list}}", "allowed_mentions": {"parse": []}}
```

Or an embed, with the green bar of the bot:

```json
{"embeds": [{"description": "**{{task}}**\n{{user}} {{state}} it in {{list}}", "color": 2017157}], "allowed_mentions": {"parse": []}}
```

`allowed_mentions` keeps quiet the mentions that a task text may carry: they show, but nobody gets pinged.

## 3. The task

Link the tasks to *Changelog* with **Webhook**. Tick one: Discord answers `204`, and the message appears in the other
channel.

## Notes

- Want a link in the message? Put it in the task as a free variable, `{{link=https://…}}`, and add `{{link}}` to
  `content`.
- The trigger is the completion only. Leave it out, and a reopened task posts a message too, with `reopened` in it.
