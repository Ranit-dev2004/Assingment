import React, { useState } from 'react';
import './PageSelector.css'; 
const PAGES_DATA = ['Page 1', 'Page 2', 'Page 3', 'Page 4'];

const CheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="blue-check-icon"
  >
    <path
      d="M11.6667 3.5L5.25001 9.91667L2.33334 7"
      stroke="#0D99FF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const FaintCheckIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="faint-check-icon"
  >
    <path
      d="M11.6667 3.5L5.25001 9.91667L2.33334 7"
      stroke="#D1D5DB"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PageSelector = () => {
  const [selectedPages, setSelectedPages] = useState(new Set());

  const allSelected = selectedPages.size === PAGES_DATA.length;

  const handlePageToggle = (pageName) => {
    const newSelected = new Set(selectedPages);

    if (newSelected.has(pageName)) {
      newSelected.delete(pageName); 
    } else {
      newSelected.add(pageName); 
    }
    setSelectedPages(newSelected);
  };

  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedPages(new Set());
    } else {
      setSelectedPages(new Set(PAGES_DATA));
    }
  };

  const handleDone = () => {
    const selectedArray = Array.from(selectedPages);
    console.log('Selected Pages:', selectedArray);
  };

  return (
    <div className="page-selector-container">
      <label className="page-item">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={handleSelectAll}
        />
        <span className="custom-checkbox">
          {allSelected && <CheckIcon />}{' '}
          <FaintCheckIcon /> 
        </span>
        All pages
      </label>
      <div className="divider"></div>
      <div className="page-list">
        {PAGES_DATA.map((pageName) => {
          const isSelected = selectedPages.has(pageName);
          return (
            <label key={pageName} className="page-item">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => handlePageToggle(pageName)}
              />
              <span className="custom-checkbox">
                {isSelected && <CheckIcon />}{' '}
                <FaintCheckIcon /> 
              </span>
              {pageName}
            </label>
          );
        })}
      </div>
      <button className="done-button" onClick={handleDone}>
        Done
      </button>
    </div>
  );
};

export default PageSelector;