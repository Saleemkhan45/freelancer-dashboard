import TaskForm from ".././Components/tasks/TaskForm";
import TaskTable from ".././Components/tasks/TaskTable";



export default function Tasks() {
  return (
    <div className="px-4 sm:px-6 space-y-6 max-w-full overflow-x-hidden">
      <TaskForm />
      <TaskTable />
    </div>
  );
}
