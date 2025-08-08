import React, { useEffect, useState } from "react";
import { Category, Priority, Task } from "../types";
import { Calendar, Flag, Tag, X } from "lucide-react";

interface AddTaskProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<Task, "id">) => void;
  onEditTask?: (task: Task) => void;
  editingTask?: Task | null;
}

const AddTask: React.FC<AddTaskProps> = ({
  isOpen,
  onClose,
  onAddTask,
  onEditTask,
  editingTask,
}) => {
  const [formData, setFormData] = useState<Omit<Task, "id">>({
    title: "",
    description: "",
    dueDate: "",
    priority: "medium",
    category: "Kişisel",
    completed: false,
  });

  const categories: Category[] = [
    "İş",
    "Kişisel",
    "Alışveriş",
    "Sağlık",
    "Eğitim",
  ];

  const priorities: { value: Priority; label: string; color: string }[] = [
    { value: "low", label: "Düşük", color: "text-green-600" },
    { value: "medium", label: "Orta", color: "text-yellow-600" },
    { value: "high", label: "Yüksek", color: "text-red-600" },
  ];
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
        category: editingTask.category,
        completed: editingTask.completed,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        dueDate: "",
        priority: "medium",
        category: "Kişisel",
        completed: false,
      });
    }
  }, [editingTask, isOpen]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingTask && onEditTask) {
      onEditTask({
        ...formData,
        id: editingTask.id,
      });
    } else {
      onAddTask({ ...formData });
    }

    setFormData({
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
      category: "Kişisel",
      completed: false,
    });
    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!isOpen) return null;
  const isEditMode = !!editingTask

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
          {isEditMode ? "Görevi Düzenle" : "Yeni Görev Ekle"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Görev Başlığı *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Görev başlığını girin..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Açıklama
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Görev açıklaması (isteğe bağlı)..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Due Date */}
          <div>
            <label
              htmlFor="dueDate"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              <Calendar className="w-4 h-4 inline mr-1" />
              Bitiş Tarihi
            </label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              <Tag className="w-4 h-4 inline mr-1" />
              Kategori
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Flag className="w-4 h-4 inline mr-1" />
              Öncelik
            </label>
            <div className="grid grid-cols-3 gap-2">
              {priorities.map((priority) => (
                <label
                  key={priority.value}
                  className={`flex items-center justify-center p-2 border-2 rounded-lg cursor-pointer transition-colors ${
                    formData.priority === priority.value
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={priority.value}
                    checked={formData.priority === priority.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span className={`text-sm font-medium ${priority.color}`}>
                    {priority.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={!formData.title.trim()}
            className={`flex-1 px-4 py-2 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors ${
                isEditMode 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'bg-gray-900 hover:bg-gray-800'
              }`}
            >
              {isEditMode ? "Görevi Güncelle" : "Görev Ekle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
