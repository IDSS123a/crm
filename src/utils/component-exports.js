// Auto-export all components globally after they load
document.addEventListener('DOMContentLoaded', () => {
  // Wait for all components to be defined
  const checkComponents = () => {
    const components = [
      'ErrorBoundary', 'LoadingSpinner', 'Alert', 'Modal', 'Sidebar', 
      'Header', 'StatCard', 'LeadsChart', 'LeadsTable', 'LeadForm',
      'ActivityFeed', 'AnalyticsCard', 'MetricCard', 'PerformanceChart',
      'CampaignCard', 'CampaignForm', 'SearchFilter'
    ];
    
    let allLoaded = true;
    components.forEach(name => {
      if (!window[name]) {
        allLoaded = false;
      }
    });
    
    if (allLoaded) {
      console.log('All components loaded successfully');
    } else {
      setTimeout(checkComponents, 100);
    }
  };
  
  checkComponents();
});