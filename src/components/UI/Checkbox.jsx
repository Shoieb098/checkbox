// Simple Checkbox component
const Checkbox = ({ label, disabled = false, error = false }) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      {/* Checkbox input */}
      <input
        type="checkbox"
        disabled={disabled}
        className={`w-5 h-5 accent-gray-600 cursor-pointer ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      />
      {/* Label text */}
      <span className={`text-sm ${disabled ? "text-gray-400" : "text-gray-700"}`}>
        {label}
      </span>
    </label>
  );
};

export default Checkbox;
