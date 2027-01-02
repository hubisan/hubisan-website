.DEFAULT_GOAL := help
.PHONY: help serve deploy

PORT ?= 8000
PYTHON ?= python3

help:
	@printf '%s\n' "Available commands:" "  make help             Show this help" "  make serve            Start the local server (port 8000)" "  make serve PORT=8080  Start the server on another port" "  make deploy           Publish main to gh-pages"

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
