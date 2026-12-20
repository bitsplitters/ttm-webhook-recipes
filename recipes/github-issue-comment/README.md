# GitHub issue comment: tell the issue when its task is done

Your team plans in Discord, the code lives on GitHub. Put the issue number in the task, and when someone ticks it, the
issue gets a comment: who did it, and in which list. Reopen the task, and the issue hears that too.

## 1. A token

In *GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens*, generate a token:

- **Repository access**: only this repository;
- **Permissions**: *Issues*, read and write. Nothing else.

## 2. The webhook

```
/config webhook action:create webhook:Issue
```

Without a trigger, the webhook fires both ways: on completion and on reopen.

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://api.github.com/repos/OWNER/REPO/issues/{{issue}}/comments` |
| Headers | see below |
| Body | see below |

Headers, one per line:

```
Accept: application/vnd.github+json
Authorization: Bearer <your token>
X-GitHub-Api-Version: 2026-03-10
Content-Type: application/json
```

Body:

```json
{"body": "{{user}} {{state}} this in Discord: **{{task}}** (list: {{list}})"}
```

## 3. The tasks

Write the issue number into each task as a free variable, with **Bulk update** or **Edit the list**:

```
- Fix the crash on login {{issue=42}}
- Update the README for 2.0 {{issue=57}}
```

Link the tasks to *Issue* with **Webhook**, and tick one. GitHub answers `201`, and issue 42 reads:

> Sam completed this in Discord: **Fix the crash on login** (list: Sprint 12)

## Notes

- Every linked task needs its `{{issue=…}}`. Without it the URL has no number, GitHub answers `404`, and TTM writes a
  warning in the list's channel.
- Closing the issue would need a `PATCH`, which webhooks don't send. The comment keeps the issue in the loop; close it
  from the pull request with `Fixes #42`.
