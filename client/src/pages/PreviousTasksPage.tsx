import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import type { Task, TaskFormData } from '../types/task';

export default function PreviousTasksPage() {
  const { tasks, loading, error, editTask, toggleResolve, removeTask } = useTasks(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleSave = async (data: TaskFormData) => {
    if (!editingTask) return;
    await editTask(editingTask.id, data);
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  if (loading) {
    return <p className="text-center text-gray-400 py-16 text-sm">Loading tasks…</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-16 text-sm">{error}</p>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
          Previous Tasks{' '}
          <span className="text-gray-400 normal-case font-normal">({tasks.length})</span>
        </h2>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-sm">No resolved tasks yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEdit}
              onToggleResolve={toggleResolve}
              onDelete={removeTask}
            />
          ))}
        </div>
      )}

      {showModal && editingTask && (
        <TaskModal
          task={editingTask}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
