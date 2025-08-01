
import React from 'react';
import { FileCodeIcon, SearchIcon, GitBranchIcon, BugIcon, PuzzleIcon } from './Icons';

const Sidebar: React.FC = () => {
  return (
    <div className="w-12 bg-[#333333] flex flex-col items-center py-4 space-y-6">
      <FileCodeIcon className="w-7 h-7 text-white" />
      <SearchIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
      <GitBranchIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
      <BugIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
      <PuzzleIcon className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
    </div>
  );
};

export default Sidebar;
