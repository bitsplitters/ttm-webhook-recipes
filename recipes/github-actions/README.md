# GitHub Actions: start a workflow when a task is ticked

Tick «Deploy to staging» in Discord, and GitHub starts your deploy workflow, with the environment taken from the task
and the name of whoever ticked it.

## 1. The workflow

Save [`ttm-task.yml`](ttm-task.yml) as `.github/workflows/ttm-task.yml` on the default branch of your repository. It
starts with `workflow_dispatch` and declares the inputs the webhook sends. Put your build or deploy steps where the
file says so.

## 2. A token

In *GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens*, generate a token:

- **Repository access**: only this repository;
- **Permissions**: *Actions*, read and write. Nothing else.

A leaked token can start a workflow in one repository, and nothing more.

## 3. The webhook

```
/config webhook action:create webhook:Deploy trigger:completion
```

| Field | Value |
| :--- | :--- |
| HTTP method | `POST` |
| URL | `https://api.github.com/repos/OWNER/REPO/actions/workflows/ttm-task.yml/dispatches` |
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
{"ref": "main", "inputs": {"env": "{{env}}", "task": "{{task}}", "requested_by": "{{user}}"}}
```

`ref` is the branch or tag the workflow runs on. The trigger is the completion only: reopening the task by mistake
doesn't start a second run.

## 4. The task

With **Bulk update** or **Edit the list**, write the environment into the task as a free variable:

```
- Deploy to staging {{env=staging}}
- Deploy to production {{env=production}}
```

Then link both tasks to *Deploy* with **Webhook**. Tick one: GitHub answers `200` with the link to the run, and the run
appears in the *Actions* tab with its inputs. With API versions before `2026-03-10`, the answer is `204`, with no body.

## Notes

- The workflow reads the inputs through environment variables, not straight inside `run`: the task text is typed by
  people, and this keeps it from becoming part of a script.
- Wrong token, wrong file name or a workflow that isn't on the default branch: GitHub answers `401`, `403`, `404` or
  `422`, and TTM writes a warning in the list's channel with the status.
