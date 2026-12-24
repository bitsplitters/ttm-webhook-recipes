# Team Tasks Manager webhook recipes

Connect a Discord to-do list to the rest of your tools.

[Team Tasks Manager](https://tasks.bitsplitters.app/) (TTM) is a to-do list bot for Discord: a shared checklist in any
channel, with owners, reminders and webhooks. Link a webhook to a task, and when someone ticks or reopens that task, TTM
sends an HTTP request. Each recipe below gives you that request, ready to paste into `/config webhook`, and the setup on
the other side.

| Recipe | When a task is ticked… |
| :--- | :--- |
| [GitHub Actions](recipes/github-actions/) | …a workflow starts: a build, a deploy, a release. |
| [GitHub issue comment](recipes/github-issue-comment/) | …the issue the task is about gets a comment. |
| [Discord channel](recipes/discord-channel/) | …a message lands in another channel, or another server. |
| [Slack](recipes/slack/) | …a Slack channel hears about it. |
| [Make + Google Sheets](recipes/make-google-sheets/) | …a row is added to a sheet. |
| [n8n](recipes/n8n/) | …an n8n workflow runs: Notion, Trello, email, anything. With a weekly recap ready to import. |
| [Google Sheets with Apps Script](recipes/google-sheets-apps-script/) | …a script adds the row, with no service in between. |
| [Phone push with ntfy](recipes/ntfy-push/) | …your phone buzzes. |

## Before you start

New to TTM? [Try it without installing anything](https://tasks.bitsplitters.app/#two-ways).

1. [Add TTM to your server](https://tasks.bitsplitters.app/invite/github/). It never asks for Administrator.
2. Type `/create-list` in a channel, then a title and your tasks, one per line.
3. Create the webhook with `/config webhook action:create webhook:<name>`. A form asks for four fields: HTTP method,
   URL, headers and body. By default only members with *Manage Server* can use `/config`.
4. Link the webhook to a task with **Webhook**, in the second row of buttons under the list: pick the webhook, then the
   task. In the Activity, it's in the panel of the task.

From then on, ticking or reopening that task fires the call. The full reference is in the docs:
[Webhooks](https://tasks.bitsplitters.app/docs/webhooks/) and
[/config webhook](https://tasks.bitsplitters.app/docs/config-webhook/).

## What TTM sends

- **Methods**: `GET`, `POST`, `PUT` and `DELETE`. `GET` and `DELETE` send no body. There is no `PATCH`.
- **URL**: a public `https` address. `localhost`, private and link-local addresses are blocked.
- **Headers**: one `Key: value` per line. Header values must be Latin-1, so a token that brings an emoji into a header
  makes the call fail.
- **Body**: JSON. Put each token inside a JSON string, between quotes: TTM escapes the value, so a task with quotes or a
  line break still sends valid JSON.
- **When**: on completion, on reopen, or both. The `trigger` option picks one; without it, the webhook fires both ways
  and `{{state}}` tells them apart.
- **Answers**: TTM waits 15 seconds at most and doesn't follow redirects. A `2xx` answer counts as delivered, and so do
  `302` and `303` (Google Apps Script answers `302`). Anything else is a failure: TTM writes a warning in the list's
  channel, with the cause.

## Tokens

TTM replaces these in the URL, the headers and the body. In the URL, each value is percent-encoded.

| Token | Value |
| :--- | :--- |
| `{{task}}` | The task text |
| `{{state}}` | `completed` or `reopened` |
| `{{list}}` | The list title |
| `{{user}}` / `{{user_id}}` | Name / id of whoever ticked or reopened the task |
| `{{when}}` | Date and time, ISO-8601 in UTC |
| `{{guild}}` / `{{guild_id}}` | Server name / id |
| `{{channel}}` / `{{channel_id}}` | Channel name / id |

**Free variables.** Write `{{key=value}}` anywhere in a task's text, and the webhook can use `{{key}}`. One webhook can
then send different values for each task: an issue number, an environment, a link. An unknown token becomes an empty
string. `{{task}}` doesn't carry the variables, and when the task has an owner it starts with them, as Discord writes a
mention (`<@123…>: `).

## Keep the secrets secret

Discord and Slack webhook URLs, and the tokens in an `Authorization` header, work like passwords. Whoever can use
`/config webhook` on your server can read them with `action:view`. Give every token the smallest scope it needs: one
repository, one permission.

## More

- The use cases on the site show webhooks in a real week of work:
  [game dev with GitHub Actions](https://tasks.bitsplitters.app/use-cases/game-dev-projects/),
  [a guild roster with Make](https://tasks.bitsplitters.app/use-cases/guild-management/),
  [a creator's channel with a Discord webhook](https://tasks.bitsplitters.app/use-cases/content-creators/).
- [How to make a to-do list in Discord](https://tasks.bitsplitters.app/guides/to-do-list-in-discord/): the guide.
- Questions or a recipe to add? [Join the community](https://tasks.bitsplitters.app/docs/community/), or open an issue.

The recipes are under the [MIT No Attribution](LICENSE) license: copy them as you like.
