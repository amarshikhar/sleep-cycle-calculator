const TABS = {
  SLEEP_NOW: 'sleep-now',
  WAKE_AT: 'wake-at',
  CUSTOM: 'custom',
};

const TAB_CONFIG = [
  {
    id: TABS.SLEEP_NOW,
    label: 'Sleep Now',
    icon: '😴',
    description: 'Calculate wake times if sleeping now',
  },
  {
    id: TABS.WAKE_AT,
    label: 'Wake At Time',
    icon: '⏰',
    description: 'Calculate bedtime for desired wake time',
  },
  {
    id: TABS.CUSTOM,
    label: 'Custom Time',
    icon: '⚙️',
    description: 'Enter a specific bedtime',
  },
];

export default function TabButtons({ activeTab, onTabChange }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {TAB_CONFIG.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`p-4 rounded-lg font-semibold transition-all duration-300 transform ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
            }`}
          >
            <span className="text-2xl block mb-2">{tab.icon}</span>
            <div className="text-lg">{tab.label}</div>
            <div className="text-xs mt-1 opacity-75">{tab.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
