# Phone push with ntfy: your phone buzzes when a task is ticked

[ntfy](https://ntfy.sh/) sends push notifications to your phone or desktop from a simple HTTP request. Subscribe to a
topic, and every tick on the lists you care about reaches you, with a tap that opens the channel.

## 1. The topic

Install the ntfy app and subscribe to a topic. On the public ntfy.sh server, anyone who knows a topic's name can read
it: pick a long, random one, like `ttm-7f3k9q2xw`.

## 2. The webhook in TTM

```
/config webhook action:create webhook:Push trigger:completion
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://ntfy.sh/` |
| Headers | `Content-Type: application/json` |
| Body | see below |

```json
{"topic": "ttm-7f3k9q2xw", "title": "{{list}}", "message": "{{user}} {{state}}: {{task}}", "tags": ["white_check_mark"], "click": "https://discord.com/channels/{{guild_id}}/{{channel_id}}"}
```

## 3. The task

Link the tasks to *Push* with **Webhook** and tick one. ntfy answers `200`, and the notification arrives: the list as
the title, the task as the message, and a tap that opens the channel in Discord.

## Notes

- On your own ntfy server, or with access control, add the token as a header: `Authorization: Bearer tk_…`.
