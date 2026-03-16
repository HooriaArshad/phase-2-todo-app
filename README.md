# Maroon Theme Todo App

A beautiful, modern todo application with a rich dark theme featuring enhanced maroon accents.

## Features

- ✅ Add, edit, and delete tasks
- ✅ Mark tasks as completed
- ✅ Filter tasks (All, Active, Completed)
- ✅ Clear completed tasks
- ✅ Local storage persistence
- ✅ Responsive design
- ✅ Smooth animations and transitions
- ✅ Enhanced maroon theme with gradient effects
- ✅ Interactive UI elements with hover effects
- ✅ Modern UI with dark theme and maroon accents

## Design Highlights

- **Enhanced Dark Theme**: Deep dark background with gradient accents and layered elements
- **Rich Maroon Accents**: Rich maroon color used for highlights, buttons, and interactive elements with gradient effects
- **Modern UI**: Clean design with subtle shadows, smooth transitions, and professional aesthetics
- **Interactive Elements**: Enhanced hover effects, animations, and visual feedback for better user experience
- **Responsive**: Works great on desktop and mobile devices with adaptive layouts
- **Visual Feedback**: Subtle animations and transitions for all user interactions
- **Gradient Effects**: Beautiful gradient backgrounds and borders throughout the interface

## Technologies Used

- HTML5
- CSS3 (with custom properties)
- JavaScript (ES6+)

## Installation and Setup

1. Clone or download this repository
2. Open `frontend/index.html` in your web browser
3. Start using the todo app!

## How to Use

1. **Add Tasks**: Type in the input field and click "Add Task" or press Enter
2. **Complete Tasks**: Click the checkbox next to a task to mark it as completed
3. **Edit Tasks**: Click the "Edit" button to modify a task
4. **Delete Tasks**: Click the "Delete" button to remove a task
5. **Filter Tasks**: Use the filter buttons to show All, Active, or Completed tasks
6. **Clear Completed**: Remove all completed tasks at once

## Color Scheme

- **Primary Dark**: `#0d0d0d` - Main background
- **Secondary Dark**: `#1a1a1a` - Container backgrounds
- **Darker Dark**: `#0a0a0a` - Gradient backgrounds
- **Maroon Primary**: `#800000` - Main accent color
- **Maroon Light**: `#a60000` - Hover states
- **Maroon Dark**: `#5a0000` - Active states
- **Maroon Gradient Start**: `#800000` - Gradient elements
- **Maroon Gradient End**: `#4a0000` - Gradient elements
- **Text Primary**: `#ffffff` - Main text
- **Text Secondary**: `#cccccc` - Secondary text
- **Text Disabled**: `#888888` - Completed tasks text
- **Border Color**: `#444444` - Border elements
- **Card Background**: `#1f1f1f` - Todo item backgrounds
- **Input Background**: `#2d2d2d` - Input field backgrounds

## File Structure

```
todo-app/
├── frontend/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styles with maroon theme
│   └── script.js       # JavaScript functionality
└── README.md          # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

To customize the color scheme, modify the CSS variables in `styles.css`:

```css
:root {
    --primary-dark: #1a1a1a;
    --secondary-dark: #2d2d2d;
    --darker-dark: #121212;
    --maroon-primary: #800000;
    --maroon-light: #a60000;
    --maroon-dark: #5a0000;
    --maroon-accent: #b34747;
    --text-primary: #ffffff;
    --text-secondary: #b3b3b3;
    --border-color: #404040;
}
```

## Future Enhancements

- [ ] Add due dates for tasks
- [ ] Add task categories or tags
- [ ] Add dark/light mode toggle
- [ ] Add task priority levels
- [ ] Add search functionality
- [ ] Add import/export tasks
- [ ] Add user authentication
- [ ] Add sync across devices

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).