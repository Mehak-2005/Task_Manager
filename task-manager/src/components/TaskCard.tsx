import React, { useState } from 'react';
import { Task, TaskStatus } from '../types';
import { MoreVertical, Trash2, Edit3, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onDelete: () => void;
  onEdit: () => void;
  onStatusChange: (status: TaskStatus) => void;
}

const statusColors: Record<TaskStatus, string> = {
  todo: 'bg-border text-text-dim',
  'in-progress': 'bg-accent-blue/20 text-accent-blue',
  completed: 'bg-accent-green/20 text-accent-green',
};

const priorityColors = {
  low: 'border-accent-blue/30 text-accent-blue',
  medium: 'border-accent-purple/30 text-accent-purple',
  high: 'border-red-400/30 text-red-400',
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onEdit, onStatusChange }) => {
  const [showMenu, setShowMenu] = useState(false);

  const date = task.createdAt instanceof Date ? task.createdAt : (task.createdAt as any).toDate?.() || new Date();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative bg-card border border-border p-8 rounded-[24px] hover:border-text-dim/30 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex flex-wrap gap-2">
          <div className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${priorityColors[task.priority]}`}>
            {task.priority}
          </div>
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-text-dim hover:text-text-main transition-colors"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-2 w-32 bg-card border border-border rounded-xl shadow-2xl py-2 z-10">
              <button 
                onClick={() => { onEdit(); setShowMenu(false); }}
                className="w-full px-4 py-2 text-left text-xs font-bold uppercase tracking-wider text-text-dim hover:text-text-main hover:bg-border transition-all"
              >
                Edit
              </button>
              <button 
                onClick={() => { onDelete(); setShowMenu(false); }}
                className="w-full px-4 py-2 text-left text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-400/10 transition-all"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <h4 className="text-lg font-bold mb-3 tracking-tight group-hover:text-accent-blue transition-colors leading-tight">
        {task.title}
      </h4>
      <p className="text-sm text-text-dim mb-8 line-clamp-3 leading-relaxed">
        {task.description || 'No description provided.'}
      </p>

      <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
        <div className="flex items-center gap-4 text-[10px] text-text-dim uppercase tracking-widest font-bold">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {format(date, 'MMM d, yyyy')}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(e.target.value as TaskStatus)}
            className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border-none cursor-pointer focus:ring-1 focus:ring-accent-blue outline-none transition-all ${statusColors[task.status]}`}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">Doing</option>
            <option value="completed">Done</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
