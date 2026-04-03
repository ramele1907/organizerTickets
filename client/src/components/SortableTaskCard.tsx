import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TaskCard from './TaskCard';
import type { Task } from '../types/task';

interface SortableTaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onToggleResolve: (id: number) => void;
  onDelete: (id: number) => void;
}

function DragHandle() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="4.5" cy="3" r="1.2" />
      <circle cx="4.5" cy="7" r="1.2" />
      <circle cx="4.5" cy="11" r="1.2" />
      <circle cx="9.5" cy="3" r="1.2" />
      <circle cx="9.5" cy="7" r="1.2" />
      <circle cx="9.5" cy="11" r="1.2" />
    </svg>
  );
}

export default function SortableTaskCard(props: SortableTaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: props.task.id,
      // Prevent drag activation until pointer moves 8px — protects button clicks
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
    position: isDragging ? ('relative' as const) : undefined,
    zIndex: isDragging ? 999 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <TaskCard
        {...props}
        dragHandle={
          <span
            {...listeners}
            className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 transition-colors"
            title="Drag to reorder"
          >
            <DragHandle />
          </span>
        }
      />
    </div>
  );
}
