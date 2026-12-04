# Shopping List App

A React Native shopping list app built with Expo, Redux Toolkit and NativeWind (Tailwind CSS), styled in a neubrutalism look. Users can add, edit, delete and tick off items, and the list is saved on the device.

## Features

- Add items with a name and a quantity
- Edit the name or quantity of an item
- Delete items (with a confirmation popup)
- Mark items as purchased with a checkbox
- The list is saved on the device and loaded again when the app reopens
- Success and error messages for add, edit and delete
- Screen reader support (labels, roles, hints and announcements)
- Automated tests for Redux actions, reducers and helper functions

## Tech stack

| Tool | Purpose |
| --- | --- |
| Expo + Expo Router | App framework and routing |
| React Native + TypeScript | UI and type safety |
| Redux Toolkit + React-Redux | State management |
| redux-persist + AsyncStorage | Saving the list on the device |
| NativeWind (Tailwind CSS 3) | Styling |
| Jest + jest-expo | Testing |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) and npm
- The **Expo Go** app on your phone, or an Android emulator / iOS simulator

### Install and run

```bash
# 1. Install the dependencies
npm install

# 2. Start the development server
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone), or press `a` / `i` in the terminal to open an emulator.

If styles look wrong or something seems out of date, restart with a clean cache:

```bash
npx expo start -c
```

### Run the tests

```bash
npm test              # run all tests once
npm run test:watch    # re-run tests whenever a file changes
```

## Project structure

```
src/
  app/
    _layout.tsx          Root layout: Redux Provider and PersistGate
    index.tsx            Home screen (title, add form, list, toast)
  components/
    AddItemForm.tsx      Inputs and button for adding items
    BrutalBox.tsx        Box with a hard offset shadow (neubrutalism)
    ShoppingItemRow.tsx  One list row: checkbox, edit mode, delete
    Toast.tsx            Success / error message
  store/
    index.ts             Store setup and persistence configuration
    hooks.ts             Typed useAppDispatch and useAppSelector
    shoppingSlice.ts     Shopping list state, actions and reducers
    feedbackSlice.ts     Message shown in the toast
    __tests__/           Reducer and store integration tests
  types/
    shopping.ts          ShoppingItem type
  utils/
    parseQuantity.ts     Turns input text into a safe quantity
    validateItem.ts      Checks name and quantity, returns an error text
    __tests__/           Helper function tests
global.css               Tailwind directives
tailwind.config.js       Tailwind setup and color palette
```

## How it works

### State management

The Redux store has two slices:

- **`shopping`**: `{ items: ShoppingItem[] }`, where each item is `{ id, name, quantity, purchased }`.
  - `addItem(name, quantity)` adds an item. The `id` is generated in a `prepare` function.
  - `editItem({ id, name, quantity })` changes the name and quantity of one item.
  - `deleteItem(id)` removes an item.
  - `togglePurchased(id)` flips the purchased flag.
- **`feedback`**: the message and type (`success` or `error`) shown in the toast. It is **not** saved.

### Persistence

`redux-persist` saves the `shopping` slice to AsyncStorage after every change and restores it on startup. `PersistGate` in `src/app/_layout.tsx` waits for the saved data before showing the app, so the list never flashes empty. Only `shopping` is whitelisted in `src/store/index.ts`.

### Validation and feedback

`validateItem` checks every add and edit before anything is dispatched:

- The name must not be empty and must be 40 characters or less.
- The quantity must be a whole number from 1 to 99.

On an error, a red message appears in the toast and nothing is changed. After a successful add, edit or delete, a green message appears. Messages disappear after about 2.5 seconds.

### Accessibility

- Buttons, inputs and checkboxes have labels, roles and hints.
- Touch targets are at least 44 points.
- Toast messages are announced by screen readers.
- Meaning never depends on color alone (symbols and strike-through are used as well).

## Testing

Tests live in `__tests__` folders next to the code they test:

- `shoppingSlice.test.ts`: unit tests for every reducer, including edge cases such as unknown ids.
- `store.integration.test.ts`: a real store, dispatching actions