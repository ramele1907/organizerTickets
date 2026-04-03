export interface Task {
  id: number;
  title: string;
  notes: string;
  importance: number;
  urgency: number;
  creationDate: string;  // ISO string from JSON serialization
  lastUpdate: string;
  resolved: boolean;
  resolvedAt: string | null;
  orderIndex: number;
}

export interface TaskFormData {
  title: string;
  notes: string;
  importance: number;
  urgency: number;
}
