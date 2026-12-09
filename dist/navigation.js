// Shared navigation works on the menu and the About page.
const navigation = document.querySelector('.site-navigation');
const navigationToggle = navigation.querySelector('summary');
function closeNavigation(returnFocus = false) {
  navigation.open = false;
  if (returnFocus) navigationToggle.focus();
}
navigation.addEventListener('toggle', () => {
  navigationToggle.setAttribute('aria-label', navigation.open ? 'Закрыть навигацию' : 'Открыть навигацию');
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target)) closeNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.open) {
    event.preventDefault();
    closeNavigation(true);
  }
});
document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target)) closeNavigation();
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeNavigation()));
document.querySelectorAll('[data-menu-jump]').forEach(link => {
  link.addEventListener('click', event => {
    // Leave cross-page navigation and modified clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    if (url.pathname !== location.pathname) return;
    const target = document.querySelector(url.hash);
    if (!target) return;
    event.preventDefault();
    closeNavigation();
    if (location.hash !== url.hash) history.pushState(null, '', url.hash);
    // Skip the opening scene immediately, even when smooth scrolling is enabled.
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    document.documentElement.style.scrollBehavior = previous;
    const heading = target.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
  });
});
