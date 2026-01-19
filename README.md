# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


<!-- <Typography
  align="center"
  sx={{
    mt: 2,
    fontSize: 11,
    border: "1px solid rgba(255,255,255,.4)",
    p: 0.6,
    borderRadius: 2
  }}
>
  Last login: {new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })}
</Typography> -->

<!-- panel todo -->

<!-- import React, { useState } from "react";
export default function TodoPanel({ open, onClose }) {
  const [todos, setTodos] = useState([
    "Call expiring customers (4)",
    "Upload RC documents",
    "Verify expired policies (1)"
  ]);
  const [newTodo, setNewTodo] = useState("");

  if (!open) return null;

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos(prev => [...prev, newTodo.trim()]);
    setNewTodo("");
  };

  const deleteTodo = (index) => {
    setTodos(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "24px",
        top: "20%",
        width: "360px",
        background: "#ffffffcb",
        // borderRadius: "12px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
        zIndex: 1400,
        padding: "16px",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong style={{ fontSize: "14px", letterSpacing: "0.5px" }}>TODO</strong>
        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "16px",
            lineHeight: 1
          }}
          aria-label="Close"
          title="Close"
        >
          ✖
        </button>
      </div>

      <hr style={{ margin: "12px 0" }} />

      {/* Add Todo (one by one) */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        <input
          type="text"
          placeholder="Add task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          style={{
            flex: 1,
            padding: "8px",
            border: "1px solid #ddd",
            // borderRadius: "6px"
          }}
        />
        <button
          onClick={addTodo}
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "8px 12px",
            // borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Add
        </button>
      </div>

      {/* Todo Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: "14px",border:"1px solid black"
        }}
      >
        <thead>
  <tr>
    <th
      style={{
        textAlign: "left",
        padding: "8px",
        borderBottom: "1px solid #000000",
        width: "32px"
      }}
    >
      Done
    </th>
    <th
      style={{
        textAlign: "left",
        padding: "8px",
        borderBottom: "1px solid #000000"
      }}
    >
      Task
    </th>
    <th
      style={{
        textAlign: "right",
        padding: "8px",
        borderBottom: "1px solid #000000",
        width: "48px"
      }}
    >
      Delete
    </th>
  </tr>
</thead>

        <tbody >
          {todos.map((todo, index) => (
            <tr key={index}>
              <td style={{ padding: "8px", borderBottom: "1px solid #000000" }}>
                <input type="checkbox" />
              </td>
              <td style={{ padding: "8px", borderBottom: "1px solid #000000" }}>
                {todo}
              </td>
              <td style={{ padding: "8px", borderBottom: "1px solid #000000", textAlign: "right" }}>
                <button
                  onClick={() => deleteTodo(index)}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "red",
                    cursor: "pointer",
                    fontSize: "16px"
                  }}
                  aria-label="Delete"
                  title="Delete"
                >
                  🗑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} -->
