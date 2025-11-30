const CampaignCard = ({ campaign, onEdit, onDelete, language = 'EN' }) => {
  try {
    const getStatusColor = (status) => {
      const colors = {
        active: 'bg-green-100 text-green-800',
        paused: 'bg-yellow-100 text-yellow-800',
        completed: 'bg-blue-100 text-blue-800',
      };
      return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const conversionRate = campaign.leads > 0 
      ? ((campaign.conversions / campaign.leads) * 100).toFixed(1) 
      : 0;
    
    const roi = campaign.spent > 0 
      ? (((campaign.revenue - campaign.spent) / campaign.spent) * 100).toFixed(0)
      : 0;

    const budgetUsed = campaign.budget > 0 
      ? ((campaign.spent / campaign.budget) * 100).toFixed(0)
      : 0;

    return (
      <div className="card hover:shadow-xl transition-shadow" data-name="campaign-card" data-file="components/CampaignCard.js">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{campaign.name}</h3>
            <span className={`badge ${getStatusColor(campaign.status)}`}>{campaign.status}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onEdit(campaign)} className="p-2 hover:bg-gray-100 rounded-lg">
              <div className="icon-edit text-lg text-blue-600"></div>
            </button>
            <button onClick={() => onDelete(campaign.id)} className="p-2 hover:bg-gray-100 rounded-lg">
              <div className="icon-trash-2 text-lg text-red-600"></div>
            </button>
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] mb-4">{campaign.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-1">{t('campaigns.budget', language)}</p>
            <p className="text-lg font-bold text-[var(--text-primary)]">${campaign.budget?.toLocaleString()}</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-indigo-600 h-2 rounded-full" style={{width: `${budgetUsed}%`}}></div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{budgetUsed}% {t('campaigns.used', language)}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-1">{t('campaigns.roi', language)}</p>
            <p className="text-lg font-bold text-green-600">+{roi}%</p>
            <p className="text-xs text-[var(--text-secondary)] mt-3">{t('campaigns.revenue', language)}: ${campaign.revenue?.toLocaleString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--text-primary)]">{campaign.leads}</p>
            <p className="text-xs text-[var(--text-secondary)]">{t('campaigns.leads', language)}</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--text-primary)]">{campaign.conversions}</p>
            <p className="text-xs text-[var(--text-secondary)]">{t('campaigns.conversions', language)}</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{conversionRate}%</p>
            <p className="text-xs text-[var(--text-secondary)]">{t('campaigns.rate', language)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {campaign.channels?.map((channel, idx) => (
            <span key={idx} className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">
              {channel}
            </span>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('CampaignCard component error:', error);
    return null;
  }
}
export default CampaignCard;
window.CampaignCard = CampaignCard;
