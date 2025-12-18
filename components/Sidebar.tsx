import React from 'react';
import { 
  Ship, Anchor, Truck, Container, Database, Users, Box, Layers, Navigation 
} from 'lucide-react';
import { ReportType } from '../types';

interface SidebarProps {
  currentReport: ReportType;
  onSelectReport: (report: ReportType) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentReport, onSelectReport, isOpen }) => {
  const menuGroups = [
    {
      title: 'Container Volumes',
      items: [
        { id: 'contQuay', label: 'Quay Volumes', icon: <Anchor size={18} /> },
        { id: 'contGate', label: 'Gate Volumes', icon: <Truck size={18} /> },
      ]
    },
    {
      title: 'Bulk Volumes',
      items: [
        { id: 'bulkQuay', label: 'Quay Volumes', icon: <Box size={18} /> },
        { id: 'bulkGate', label: 'Gate Volumes', icon: <Truck size={18} /> },
      ]
    },
    {
      title: 'RORO Volumes',
      items: [
        { id: 'roroQuay', label: 'Quay Volumes', icon: <Ship size={18} /> },
        { id: 'roroGate', label: 'Gate Volumes', icon: <Truck size={18} /> },
      ]
    },
    {
      title: 'Master Data',
      items: [
        { id: 'shipDetails', label: 'Ship Details', icon: <Ship size={18} /> },
        { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
        { id: 'origins', label: 'Origins', icon: <Navigation size={18} /> },
        { id: 'class', label: 'Class (Direction)', icon: <Layers size={18} /> },
        { id: 'handlingMethod', label: 'Handling Methods', icon: <Database size={18} /> },
        { id: 'cargoType', label: 'Cargo Types', icon: <Container size={18} /> },
        { id: 'cargoCategory', label: 'Cargo Categories', icon: <Box size={18} /> },
      ]
    }
  ];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-100 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:relative lg:translate-x-0 flex flex-col`}
    >
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Anchor className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">VIMC Portal</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {menuGroups.map((group, idx) => (
          <div key={idx} className="mb-6 px-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
              {group.title}
            </h3>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onSelectReport(item.id as ReportType)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium ${
                      currentReport === item.id 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        v1.0.0 &copy; 2025 CEH Cloud
      </div>
    </aside>
  );
};

export default Sidebar;