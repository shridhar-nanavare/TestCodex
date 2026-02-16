# Vue Pub/Sub Widget Communication Demo

This project is a small Vue 3 example that demonstrates publish/subscribe communication inspired by the Dassault Systèmes widget communication documentation:
https://media.3ds.com/support/documentation/developer/Cloud/en/DSDoc.htm?show=CAAWebAppsJSBetweenWdg/CAAWebAppsTaWidgetComm.htm

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## What it shows

- A **Publisher Widget** publishes a message event.
- A **Subscriber Widget** subscribes to the topic and updates a live feed/history.
- A very small in-memory event bus (`PubSub`) is used to model topic-based communication.
