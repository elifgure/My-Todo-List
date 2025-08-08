import React, { useState } from "react";
import Header from "../components/Layout/Header";
import { Calendar, Filter, Plus, Search } from "lucide-react";
import { Category, Priority, Task } from "../types";
import TaskCard from "../components/TaskCard";
import AddTask from "../components/AddTask";

const TasksPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<Category>("all");
  const [filterPriority, setFilterPriority] = useState<Priority>("all");

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Proje sunumu hazırla",
      description: "Q4 sonuçları için sunum materyalleri hazırla",
      dueDate: "2024-01-20",
      priority: "high",
      completed: false,
      category: "İş",
    },
    {
      id: "2",
      title: "Market alışverişi",
      description: "Haftalık market alışverişi listesi",
      dueDate: "2024-01-18",
      priority: "medium",
      completed: false,
      category: "Kişisel",
    },
    {
      id: "3",
      title: "Kitap oku",
      description: "Atomic Habits kitabını bitir",
      dueDate: "2024-01-25",
      priority: "low",
      completed: true,
      category: "Kişisel",
    },
  ]);

  const categories: Category[] = [
    "İş",
    "Kişisel",
    "Alışveriş",
    "Sağlık",
    "Eğitim",
  ];
  const priorities: Priority[] = ["low", "medium", "high"];
  const priorityLabels: Record<Priority, string> = {
    low: "Düşük",
    medium: "Orta",
    high: "Yüksek",
    all: "Tümü",
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || task.category === filterCategory;
    const matchesPriority =
      filterPriority === "all" || task.priority === filterPriority;
    return matchesCategory && matchesSearch && matchesPriority;
  });
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const handleToggleComplete = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const handleAddTask = (newTask: Omit<Task, "id">) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
    };
    setTasks((prev) => [...prev, task]);
  };
  const handleEditTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };
  // edit butonu için
  const handleOpenEdit = (id: string) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (taskToEdit) {
      setEditingTask(taskToEdit);
      setShowAddModal(true);
    }
  };
  // yeni görev butonu fonks
  const handleOpenAdd = () => {
    setEditingTask(null);
    setShowAddModal(true);
  };
  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingTask(null);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Görevlerim</h1>
            <p className="text-gray-600 mt-1">
              {tasks.length} görev, {tasks.filter((t) => t.completed).length}{" "}
              tamamlandı
            </p>
          </div>
          <button
            className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2"
            onClick={handleOpenAdd}
          >
            <Plus className="w-5 h-5" />
            <span>Yeni Görev</span>
          </button>
        </div>

        {/* Filter */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                placeholder="Görev ara.."
                className="w-full pl-10 pr-4 py-2 border border-gray-300
              rounded-lg focus:ring-2 focus:ring-blue-500
              focus:border-transparent"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as Category)}
            >
              <option value="all">Tüm Kategoriler</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as Priority)}
            >
              <option value="all">{priorityLabels.all}</option>
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {priorityLabels[p]}
                </option>
              ))}
            </select>
            <div className="flex space-x-2">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="w-4 h-4" />
                <span>Tarih</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filtre</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={handleOpenEdit}
            />
          ))}
        </div>
        <AddTask
          isOpen={showAddModal}
          onClose={handleCloseModal}
          onAddTask={handleAddTask}
          onEditTask={handleEditTask}
          editingTask={editingTask}
        />
      </div>
    </div>
  );
};

export default TasksPage;
