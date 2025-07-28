const RadioButton = ({ name, placeholder, value }) => {
  return (
    <div className="radio-button">
      <input
        name={name}
        value={value}
        className="radio-button__input"
        type="radio"
      />
      <label for="radio2" className="radio-button__label">
        <span className="radio-button__custom"></span>
        {placeholder}
      </label>
    </div>
  );
};

export default RadioButton;
