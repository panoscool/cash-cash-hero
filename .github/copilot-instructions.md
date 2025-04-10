Cash Cash Hero

An application to manage expenses, incomes, budgeting, vehicle service history

Technologies used...

- NextJS v15 with app router
- React v19
- Material UI v7 (MUI X Date and Time pickers, Charts)
- SWR
- mongoDB
- Redis
- Bun for package manager

# 💻 NextJS / React / Material UI / SWR / mongoDB / Redis Best Practices

This guide outlines **best practices** for building a **NextJS / React / Material UI / SWR / mongoDB / Redis** application.
The goal is **readability and maintainability**, minimizing abstraction to keep the codebase clear.

# 🗂️ Project Structure

Keep a **flat and predictable** folder structure:

```
/src
    /app            # Pages, layout, loading, error, not-found components
    /components     # Reusable UI components (buttons, inputs, dialogs, etc.) and supportive components to build the pages
    /config         # Configuration files such as redis, mongoDB, cloudinary, etc.
    /context        # App wide context for user details, toast notifications and drawer state
    /hooks          # Custom React hooks (if needed)
    /lib            # Simple utility functions (date formatting, API request, types, validation schemas, etc.)
    /server         # All the server stuff (next server actions, DB operations, models, etc.)
    middleware.ts   # Next middleware to update and keep the user session in sync with Redis
    theme.ts        # Material UI theme
```

📌 **Rules:**

- **Flat is better than nested**
- **No generic helpers folder**
- **Keep components inside components dir for a centralized place**

⭐️ **React Component Best Practices**

✅ **When to create a new component**

1. if the JSX exceeds ~30 lines.
2. If the UI is used more than once.
3. If it has a clear single responsibility.

📦 **Component Structure**
Organize each component in its own folder only when it has subcomponents or related styles.

```
/components
    /expense-card
        expense-card.tsx
        expense-card-header.tsx
        expense-card-details.tsx
```

🧩 **Naming Convention**

- Use PascalCase for components and camelCase for functions and variables.
- Name files in kebab-case after the component: ExpenseCard.tsx, not index.tsx.
