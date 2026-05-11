import { useState } from 'react';

function SegmentedRadio({
  name,
  options,
  value,
  defaultValue,
  onChange,
  ariaLabel,
  className = '',
  size = 'default',
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const groupClasses = ['segmented-radio'];

  if (size === 'compact') {
    groupClasses.push('segmented-radio-compact');
  }

  if (className) {
    groupClasses.push(className);
  }

  const handleSelect = (nextValue) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    if (onChange) {
      onChange(nextValue);
    }
  };

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={groupClasses.join(' ')}>
      {options.map((option) => {
        const optionClasses = ['segmented-radio-option'];

        if (selectedValue === option.value) {
          optionClasses.push('is-selected');
        }

        return (
          <label key={option.value} className={optionClasses.join(' ')}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => handleSelect(option.value)}
            />
            <span className="segmented-radio-label">{option.label}</span>
            {option.hint && <span className="segmented-radio-hint">{option.hint}</span>}
          </label>
        );
      })}
    </div>
  );
}

export default SegmentedRadio;
