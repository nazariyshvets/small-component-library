# UI Components — React + TypeScript + Vite + Tailwind

A lightweight component library built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. Includes commonly used UI components like inputs, toasts, and sidebars with focus on accessibility, customization, and clean animations.

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/nazariyshvets/small-component-library.git
cd small-component-library
npm install
```

### 2. Start Dev Server

```bash
npm run dev
```

### 3. Storybook (Component Preview)

```bash
npm run storybook
```

---

## 🛠️ Stack

- **React + TypeScript**
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Storybook** for component preview
- **Framer Motion** for transitions
- **Lucide React** for icons

---

## 🧩 Components

### 🔤 Input

A versatile input field with built-in utilities.

#### ✅ Features

- Supports `text`, `password`, and `number` types
- Optional "clear" button
- Show/hide password toggle

#### Usage

```tsx
<Input
  type="password"
  value={value}
  onChange={setValue}
  clearable
/>
```

---

### 🔔 Toast

A simple toast notification component that appears in the bottom-right corner.

#### ✅ Features

- Supports different types (`info`, `success`, `error`, etc.)
- Auto-dismisses after a given duration
- Includes close button and animations

#### Usage

```tsx
const { showToast } = useToast();

showToast({
  message: "Profile updated!",
  options: { type: "success", duration: 3000 }
});
```

Wrap your app with `<ToastProvider>` to enable global usage.

---

### 📚 SidebarMenu

A slide-in sidebar with nested menu support.

#### ✅ Features

- Slides in from the **right**
- Supports expandable submenus
- Closes on outside click
- Fully controlled via props

#### Usage

```tsx
<SidebarMenu
  isOpen={open}
  onClose={() => setOpen(false)}
  menu={[
    { label: "Home" },
    {
      label: "Settings",
      children: [{ label: "Profile" }, { label: "Security" }],
    },
  ]}
/>
```

---

## 🖼️ Component Previews

A quick visual overview of the main UI components included in this library:

---

### 🔤 Input Component

#### 📌 `type="number"`
Displays a numeric input field with default browser stepper controls.

![Input Number](public/input_number.png)

#### 📌 `type="password"` (hidden)
Password input with hidden characters and a toggle (eye) icon.

![Input Password Hidden](public/input_password_hidden.png)

#### 📌 `type="password"` (shown)
Password input with visible characters after toggling visibility.

![Input Password Shown](public/input_password_shown.png)

#### 📌 `type="text"`
Standard text input with optional clear button.

![Input Text](public/input_text.png)

---

### 📚 SidebarMenu Component

#### 📌 One-level menu
Basic sidebar menu with a flat list of menu items. Slides in from the right.

![Sidebar One Level](public/sidebar_menu_one_level.png)

#### 📌 Two-level menu
Nested menu with expandable submenus (accordion style).

![Sidebar Two Levels](public/sidebar_menu_two_levels.png)

---

### 🔔 Toast Component

#### 📌 Default toast
A generic toast with default appearance and auto-dismiss behavior.

![Toast Default](public/toast_default.png)

#### 📌 Closable success toast
A success-type toast with a manual close button and green styling.

![Toast Closable Success](public/toast_closable_success.png)

---

## 🧪 Testing Components

Use Storybook to interact with components in isolation:

```bash
npm run storybook
```

---

## 📦 Build

```bash
npm run build
```

---

## 🙌 Contributing

Pull requests welcome! For major changes, please open an issue first to discuss what you’d like to change.
