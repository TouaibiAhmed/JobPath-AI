import React from 'react';
import './SplitLayout.css';

const SplitLayout = ({ leftContent, rightContent }) => {
  return (
    <div className="split-layout">
      <div className="split-layout-left">
        {leftContent}
      </div>
      <div className="split-layout-right">
        {rightContent}
      </div>
    </div>
  );
};

export default SplitLayout;

