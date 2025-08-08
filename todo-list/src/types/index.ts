export interface Task {
    id: string;
    title: string;
    description:string;
    dueDate: string;
    priority: 'low' | 'medium' | 'high';
    completed: boolean;
    category: string;
}
export type Priority = 'low' | 'medium' | 'high'| 'all';

export type Category = 'İş' | 'Kişisel' | 'Alışveriş' | 'Sağlık' | 'Eğitim' | 'all';
