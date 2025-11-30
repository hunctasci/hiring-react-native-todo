## 🚀 Description

- Implemented full CRUD functionality for tasks (create, read, update, delete)
- Task creation via FAB button with inline input field
- Task editing by tapping on task text with confirm/cancel buttons
- Task completion toggle via animated checkbox
- Swipe-to-delete gesture with visual feedback
- Tasks auto-sort with active tasks first, completed tasks below

---

## 💡 Solution Rationale & User Value

- Focused on a clean, minimal UI that feels native to iOS
- Optimized for quick task entry - FAB opens inline input, keyboard appears automatically
- Edit mode includes explicit confirm/cancel buttons for clear user intent
- Swipe-to-delete provides familiar iOS-style interaction pattern
- Animations are subtle but provide tactile feedback on every interaction
- Active/completed sorting keeps focus on what needs to be done

---

## 💾 Local Persistence Rationale

Used **MMKV** via `react-native-mmkv` for local storage.

- Significantly faster than AsyncStorage (synchronous native storage)
- Zero-config setup with simple key-value API
- Built-in encryption support if needed in the future
- Zustand's persist middleware makes the integration seamless

---

## 🧠 Global State (if used)

Used **Zustand** for state management.

- Lightweight with minimal boilerplate compared to Redux
- Built-in persist middleware integrates directly with MMKV
- Provides selectors for optimized re-renders (selectActiveTodos, selectCompletedTodos)
- Simple API - just hooks, no providers or context needed
- TypeScript support out of the box

---

## 💫 Animations (Bonus, if implemented)

Implemented animations using `react-native-reanimated`:

- **FAB button**: Scale on press + 45° rotation when add mode is active
- **Checkbox**: Color interpolation + scale feedback on toggle
- **Add/Edit buttons**: Scale animation on press for tactile feedback
- **Add input**: FadeIn/FadeOut when showing/hiding
- **Todo items**: FadeIn/FadeOut on add/remove
- **Swipe delete**: TranslateX gesture with opacity interpolation on delete button
- **Delete animation**: Height + opacity collapse before removal

---

## 🎥 Demo Video

> https://drive.google.com/file/d/1Er856n11yzXyjkCo9N8W4RCBwdlADPJ6/view?usp=sharing

---

## 🛠️ Setup Instructions (if different from README)

Standard setup - no additional steps required.

---

## 📌 Known Limitations / Assumptions

- No due dates or priority levels (kept scope minimal)
- No task reordering via drag-and-drop
- No categories or tags
- Single list only (no multiple lists)

---

## ✅ Checklist

- [x] Tasks can be added
- [x] Tasks can be viewed
- [x] Tasks can be edited
- [x] Tasks can be marked complete/incomplete
- [x] Tasks can be deleted
- [x] Data is persisted locally on the device
- [x] Local storage method explained
- [x] (Optional) Global state usage explained
- [x] (Optional) Animations added using `react-native-reanimated`
- [x] Demo video included
- [x] Solution rationale & user value explained

---
