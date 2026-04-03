import type { ReactNode } from 'react';
import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onToggleResolve: (id: number) => void;
  onDelete: (id: number) => void;
  dragHandle?: ReactNode;
}

function getColors(value: number) {
  if (value <= 3) return { bar: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-700' };
  if (value <= 6) return { bar: 'bg-amber-500', badge: 'bg-amber-100 text-amber-700' };
  if (value <= 8) return { bar: 'bg-orange-500', badge: 'bg-orange-100 text-orange-700' };
  return { bar: 'bg-red-500', badge: 'bg-red-100 text-red-700' };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TaskCard({ task, onEdit, onToggleResolve, onDelete, dragHandle }: TaskCardProps) {
  const imp = getColors(task.importance);
  const urg = getColors(task.urgency);

  const handleDelete = () => {
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDelete(task.id);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        {dragHandle && (
          <div className="flex-shrink-0 mt-0.5 text-gray-300 hover:text-gray-500">
            {dragHandle}
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Title + actions */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 text-sm leading-snug break-words">
              {task.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
              <button
                onClick={() => onEdit(task)}
                className="px-2 py-1 text-xs text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onToggleResolve(task.id)}
                className={`px-2 py-1 text-xs rounded-md transition-colors font-medium ${
                  task.resolved
                    ? 'text-indigo-600 hover:bg-indigo-50'
                    : 'text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {task.resolved ? 'Unresolve' : 'Resolve'}
              </button>
              <button
                onClick={handleDelete}
                className="px-2 py-1 text-xs text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              >
                Delete
              </button>
            </div>
          </div>

          {/* Notes */}
          {task.notes && (
            <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
              {task.notes}
            </p>
          )}

          {/* Importance & Urgency bars */}
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-400">Importance</span>
                <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${imp.badge}`}>
                  {task.importance}/10
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${imp.bar} transition-all`}
                  style={{ width: `${task.importance * 10}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-400">Urgency</span>
                <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${urg.badge}`}>
                  {task.urgency}/10
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${urg.bar} transition-all`}
                  style={{ width: `${task.urgency * 10}%` }}
                />
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400">
            <span>Created {formatDate(task.creationDate)}</span>
            <span>·</span>
            <span>Updated {formatDate(task.lastUpdate)}</span>
            {task.resolved && task.resolvedAt && (
              <>
                <span>·</span>
                <span className="text-emerald-500">Resolved {formatDate(task.resolvedAt)}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
