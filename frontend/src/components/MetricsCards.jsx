import { Users, DollarSign, Activity, Percent } from 'lucide-react';

const MetricsCards = ({ clients = [] }) => {
  // Calculations
  const totalClients = clients.length;
  
  const activeClients = clients.filter(c => c.status === 'Active').length;
  
  const totalPipeline = clients.reduce((sum, client) => sum + (client.value || 0), 0);
  
  const conversionRate = totalClients > 0 
    ? Math.round((activeClients / totalClients) * 100) 
    : 0;

  // Formatter helper
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="metrics-grid">
      {/* Card 1: Total Leads */}
      <div className="glass-card metric-card">
        <div className="metric-info">
          <h3>Total Contacts</h3>
          <p>{totalClients}</p>
        </div>
        <div className="metric-icon purple">
          <Users size={24} />
        </div>
      </div>

      {/* Card 2: Pipeline Value */}
      <div className="glass-card metric-card">
        <div className="metric-info">
          <h3>Pipeline Value</h3>
          <p>{formatCurrency(totalPipeline)}</p>
        </div>
        <div className="metric-icon blue">
          <DollarSign size={24} />
        </div>
      </div>

      {/* Card 3: Active Clients */}
      <div className="glass-card metric-card">
        <div className="metric-info">
          <h3>Active Accounts</h3>
          <p>{activeClients}</p>
        </div>
        <div className="metric-icon emerald">
          <Activity size={24} />
        </div>
      </div>

      {/* Card 4: Conversion Rate */}
      <div className="glass-card metric-card">
        <div className="metric-info">
          <h3>Conversion Rate</h3>
          <p>{conversionRate}%</p>
        </div>
        <div className="metric-icon cyan">
          <Percent size={24} />
        </div>
      </div>
    </div>
  );
};

export default MetricsCards;
