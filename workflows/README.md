# CRM Workflows

This directory contains the exported JSON files for the n8n workflows that power the CRM.

## How to Backup (Export)

Since n8n stores workflows in its internal database (SQLite or Postgres), they are not version controlled by default. To save your changes:

1. Open your workflow in n8n.
2. Click the **three dots** menu (top right) > **Export**.
3. Save the JSON file in this directory (e.g., `add_contact.json`).
4. Commit the file to git.

## How to Restore (Import)

1. Open n8n.
2. Go to **Workflows** page.
3. Click **Add workflow** > **Import from File**.
4. Select the JSON file from this directory.
