# My Over-Engineered To-Do App

So, I made that very simple to do app to demonstrate the dark mode switch, but I wanted to see how much I could expand on the basic concept and just throw in a bunch of cool React stuff.

## Why tho?

I was bored with the basic "add task, delete task" loop. Wanted to flex some React muscles and turn a tiny assignment into a full-blown productivity app clone (kinda like Microsoft To Do).

## The Cool Stuff (Features)

- **Dark Mode**: Because light mode hurts my eyes.
- **Custom Lists**: You can make your own lists for "Groceries" or "World Domination Plans".
- **Filters**: "My Day", "Important" (Starred tasks go to the top!), "Upcoming".
- **Due Dates & Repeats**: It has a legit calendar picker and recurrence logic. I even fixed the math so it calculates next due dates correctly.
- **Animations**: Everything slides and fades nicely thanks to Framer Motion.

## How I Made It (The Nerd Stuff)

Built this with **React** and **TypeScript** because bugs are annoying, although I still had to deal with a few cuz even ts can't fix mind blocks.

### Tech Stack:

- **Vite**: For speed.
- **Tailwind CSS**: For making it look pretty without writing actual CSS.
- **Framer Motion**: For the buttery smooth animations.
- **Lucide React**: For the icons.
- **React Day Picker**: For the calendar that I spent way too much time fixing.

### React Features Used:

- **Context API**: Managing state globally so I don't have to prop-drill into oblivion (`TaskProvider`, `ThemeProvider`).
- **Custom Hooks**: Made my own hooks like `useTasks` and `useDialog` to keep things clean.
- **React Router**: For navigating between different lists and filters.
- **Local Storage**: Your tasks save to your browser so they don't vanish when you refresh.

So yeah, that's it. It works, it looks cool, and it's definitely better than the previous one.
Do let me know if you find something broken :)
