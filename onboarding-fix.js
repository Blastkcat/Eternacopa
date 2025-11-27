
document.addEventListener('DOMContentLoaded', () => {
  
  const stickyHeader = document.querySelector('.header');
  const historyButton = document.querySelector('.btn-history');
  
  const historySectionParent = historyButton ? historyButton.closest('section.section') : null;

  const observer = new MutationObserver((mutationsList) => {
    for (const mutation of mutationsList) {
      
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        
        const targetElement = mutation.target;

        const isAuthButtons = targetElement.id === 'auth-buttons';
        
        if (isAuthButtons && stickyHeader) {
          if (targetElement.classList.contains('onboarding-highlight')) {
            stickyHeader.classList.add('onboarding-parent-highlight');
          } else {
            stickyHeader.classList.remove('onboarding-parent-highlight');
          }
        }

        const isHistoryButton = targetElement.classList.contains('btn-history');

        if (isHistoryButton && historySectionParent) {
          if (targetElement.classList.contains('onboarding-highlight')) {
            
            historySectionParent.classList.add('onboarding-parent-highlight-section');
          } else {
            
            historySectionParent.classList.remove('onboarding-parent-highlight-section');
          }
        }
      }
    }
  });

  observer.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
});