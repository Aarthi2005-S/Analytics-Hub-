import { CheckCircle2 } from 'lucide-react';

interface Task {
  id: number;
  description: string;
  dueDate: string;
  dueLabel: string;
}

const tasks: Task[] = [
  { id: 1, description: 'Prepare new email campaign', dueDate: 'tomorrow', dueLabel: 'Tomorrow' },
  { id: 2, description: 'Review recent customer feedback', dueDate: 'today', dueLabel: 'Today' },
  { id: 3, description: 'Generate weekly sales report', dueDate: 'friday', dueLabel: 'Friday' },
  { id: 4, description: 'Plan feature update for UI kit', dueDate: 'april 25', dueLabel: 'April 25' },
  { id: 5, description: 'Update onboarding tutorial', dueDate: 'april 27', dueLabel: 'April 27' },
];

const getDueDateStyle = (dueDate: string) => {
  switch (dueDate) {
    case 'today':
      return 'bg-amber-50 text-amber-600 border-amber-200';
    case 'tomorrow':
      return 'bg-blue-50 text-blue-600 border-blue-200';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-200';
  }
};

export function TasksList() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-card">
      <h3 className="text-lg font-semibold text-[#1e3a8a] mb-5">Tasks list</h3>
      
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 bg-slate-50/50 rounded-xl border border-slate-100 hover:bg-slate-50 hover:border-sky-200 transition-all group"
          >
            <div className="flex items-center gap-3">
              <button className="w-6 h-6 rounded-full border-2 border-blue-300 flex items-center justify-center hover:bg-blue-500 hover:border-blue-500 transition-all group-hover:shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-transparent group-hover:text-white" />
              </button>
              <span className="text-sm text-slate-700 font-medium">{task.description}</span>
            </div>
            
            <span className={`px-3 py-1.5 text-xs font-medium rounded-full border ${getDueDateStyle(task.dueDate)}`}>
              {task.dueLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
