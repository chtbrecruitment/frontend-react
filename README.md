# React Todo List Interview Exercise

A minimal React starter for a frontend interview exercise. The app currently
contains the candidate brief; implementing the todo list is the exercise.

## Run locally

```sh
npm install
npm run dev
```

## Candidate task

### Stage 1: Fetch and display todos

- Fetch todos from <https://jsonplaceholder.typicode.com/todos>.
- Display each todo's title and whether it is complete.
- Show a loading state while the request is in progress.
- Handle request errors in a user-friendly way.

### Stage 2: Filter by status

- Add **All**, **Completed**, and **Incomplete** filter options.
- Update the displayed todos when the selected filter changes.
- Keep the fetched list unchanged when applying a filter.

### Optional stretch goals

- Search todos by title.
- Sort the list alphabetically or by completion status.
- Add pagination or a show-more control.
- Add tests for fetching, filtering, and error states.

The candidate can use any approach or libraries. Prioritize readable code,
clear component structure, and a thoughtful user experience.
