import "./InputBox.css";

export default function InputBox({ value, onSubmit, onTextChange }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault(); // stop page reload in prod
        onSubmit();
      }}
    >
      <input
        className="todo-input"
        type="text"
        placeholder="WORKOUT"
        required
        value={value}
        onChange={(e) => onTextChange(e.target.value)}
      />
      <button className="add-todo" type="submit">
        Add
      </button>
    </form>
  );
}
