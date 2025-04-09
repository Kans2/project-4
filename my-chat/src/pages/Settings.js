import { useTheme } from "../context/ThemeContext";

const themes = [
  { name: "Light", class: "theme-light" },
  { name: "Dark", class: "theme-dark" },
  { name: "Space", class: "theme-space" },
  { name: "Sunset", class: "theme-sunset" },
];

const Settings = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Select Theme</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {themes.map((t) => (
          <button
            key={t.class}
            onClick={() => setTheme(t.class)}
            style={{
              padding: "10px 20px",
              borderRadius: "6px",
              border: theme === t.class ? "2px solid #007BFF" : "1px solid #ccc",
              backgroundColor: theme === t.class ? "#e3f2fd" : "#fff",
              cursor: "pointer",
            }}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Settings;
