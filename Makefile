.DEFAULT_GOAL := serve
.PHONY: serve deploy

PORT ?= 8000
PYTHON ?= python3

serve:
	$(PYTHON) serve.py $(PORT)

# Release only the clean, reviewed local main commit, never uncommitted files.
deploy:
	@test "$$(git branch --show-current)" = main || { echo "Deploy only from main."; exit 1; }
	@test -z "$$(git status --porcelain)" || { echo "Commit or stash local changes before deploying."; exit 1; }
	git fetch origin main
	@test "$$(git rev-parse HEAD)" = "$$(git rev-parse FETCH_HEAD)" || { echo "Synchronise main with origin/main before deploying."; exit 1; }
	git push origin HEAD:refs/heads/gh-pages
	@echo "Deployment branch updated. GitHub Pages publishes it when configured."
