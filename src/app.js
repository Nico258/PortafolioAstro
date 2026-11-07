//Cambio de tema
const storageTheme = localStorage.getItem('theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const newTheme = storageTheme ?? systemTheme;

document.documentElement.setAttribute('data-theme', newTheme);

document.addEventListener('DOMContentLoaded', () => {

    const switcherTheme = document.querySelector('#switch');
    const root = document.documentElement;

    if(root.getAttribute('data-theme') === 'dark'){
        switcherTheme.checked = true;
    }

    switcherTheme.addEventListener('click', toggleTheme);

    function toggleTheme(){
        const setTheme = switcherTheme.checked ? 'dark' : 'light';

        root.setAttribute('data-theme', setTheme);
        localStorage.setItem('theme', setTheme);
    }

});

const normalizeLanguage = (language) => (language ?? '').toLowerCase().startsWith('es') ? 'es' : 'en';

const dinamicText = document.querySelectorAll("[data-section]");
//Cambio de idioma
export async function changeLanguage (language) {
    language = normalizeLanguage(language);
    localStorage.setItem("language", language);
    document.documentElement.lang = language;

    const select = document.getElementById('select-language');
    if (select) select.value = language;

    const json = await fetch(`/languages/${language}.json`);
    const text = await json.json();

    for(const ttx of dinamicText){
        const section = ttx.dataset.section;
        const value = ttx.dataset.value;
        const ob = ttx.dataset.item ?? null;

        if(ob == null){
            ttx.innerHTML = text[section][value];
        }else{
            ttx.innerHTML = text[section][ob][value];
        }
    }
};

const storageLanguage = localStorage.getItem('language');
const systemLanguage = window.navigator.language;

changeLanguage(storageLanguage ?? systemLanguage);
