const ORG='OVERSEAS WORKERS WELFARE ADMINISTRATION';
const LOGO='logo.png';
const FOOTER='This system is developed by OWWA RWO III';
document.querySelector('header').insertAdjacentHTML('afterbegin',`<img class="logo" src="${LOGO}" alt="" onerror="this.remove()"><div class="org">${ORG}</div>`);
document.body.insertAdjacentHTML('beforeend',`<footer>${FOOTER}</footer>`);
