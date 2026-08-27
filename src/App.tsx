import React from 'react';
import { RecoveryProvider, useRecovery } from './context/RecoveryContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { TransactionsList } from './components/TransactionsList';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { WebhookStream } from './components/WebhookStream';
import { AIRulesConfig } from './components/AIRulesConfig';
import { FailureSimulatorModal } from './components/FailureSimulatorModal';

const MainContent: React.FC = () => {
  const { activeTab } = useRecovery();

  return (
    <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
      {activeTab === 'dashboard' && <DashboardOverview />}
      {activeTab === 'transactions' && <TransactionsList />}
      {activeTab === 'whatsapp' && <WhatsAppSimulator />}
      {activeTab === 'webhooks' && <WebhookStream />}
      {activeTab === 'rules' && <AIRulesConfig />}
    </main>
  );
};

export function App() {
  return (
    <RecoveryProvider>
      <div className="min-h-screen bg-[#060b13] text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
        <Navbar />
        <div className="flex-1 flex flex-col lg:flex-row">
          <Sidebar />
          <MainContent />
        </div>
        <FailureSimulatorModal />
      </div>
    </RecoveryProvider>
  );
}

export default App;
