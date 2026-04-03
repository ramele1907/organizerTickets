import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { useTasks } from '../hooks/useTasks';
import SortableTaskCard from '../components/SortableTaskCard';
import TaskModal from '../components/TaskModal';
import type { Task, TaskFormData } from '../types/task';

export default function CurrentTasksPage() {
  const { tasks, loading, error, addTask, editTask, toggleResolve, removeTask, reorder } =
    useTasks(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 }, // prevent accidental drags on button clicks
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);
    reorder(arrayMove(tasks, oldIndex, newIndex));
  };

  const handleSave = async (data: TaskFormData) => {
    if (editingTask) {
      await editTask(editingTask.id, data);
    } else {
      await addTask(data);
    }
  };

  const openCreate = () => {
    setEditingTask(undefined);
    setShowModal(true);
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
          Current Tasks{' '}
          <span className="text-gray-400 normal-case font-normal">({tasks.length})</span>
        </h2>
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          + New Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">✓</div>
          <p className="text-sm">No pending tasks. Click "New Task" to add one.</p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {tasks.map((task) => (
                <SortableTaskCard
                  key={task.id}
                  task={task}
                  onEdit={openEdit}
                  onToggleResolve={toggleResolve}
                  onDelete={removeTask}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
