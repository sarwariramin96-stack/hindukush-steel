
const products = [

    [
        'نبشی',
        'نبشی‌های ساختمانی در سایزهای مختلف',
        'https://saffronsteel.ae/assets/angles-BvwJMPKB.jpg'
    ],

    [
        'ناودانی',
        'مقاطع ناودانی ساختمانی',
        'https://www.infopagescdn.com/Upload/Product/mild-steel-c-channel-photo1-20250312094755.jpg?maxwidth=1000'
    ],

    [
        'پروفیل',
        'پروفیل‌های مربع و مستطیل',
        'https://www.fers-metaux.com/app/data/category/fr/13-2-02_large.jpg'
    ],

    [
        'سیخ گول',
        'سیخ گول ساختمانی',
        'https://commons.wikimedia.org/wiki/Special:FilePath/Rebar_combo.jpg'
    ],

    [
        'پایپ',
        'پایپ آهنی و گالوانیزه',
        'https://commons.wikimedia.org/wiki/Special:FilePath/Seamless_Steel_Pipes.jpg'
    ],

    [
        'آهن ساختمانی',
        'انواع مقاطع فولادی',
        'https://www.servometal.us/uploads/1/2/4/9/124989642/closeup-diverse-stacked-metal-profiles-warehouse_orig.jpg'
    ]

];

const grid = document.getElementById('grid');

products.forEach(([name, desc, url]) => {

    const card = document.createElement('article');
    card.className = 'product';

    const img = document.createElement('img');

    img.className = 'photo';
    img.src = url;
    img.alt = name;
    img.loading = 'lazy';

    img.onerror = () => {

        img.remove();

        const fallback = document.createElement('div');

        fallback.className = 'photo';
        fallback.style.cssText =
            'display:grid;place-items:center;color:#e4b963;font-size:32px';

        fallback.textContent = name;

        card.prepend(fallback);
    };

    const body = document.createElement('div');
    body.className = 'content';

    const h = document.createElement('h3');
    h.textContent = name;

    const p = document.createElement('p');
    p.textContent = desc;

    const a = document.createElement('a');

    a.className = 'btn';
    a.textContent = 'دریافت قیمت';

    a.href = 'https://wa.me/93728363654?text=' +
        encodeURIComponent(
            'سلام، قیمت ' + name + ' را می‌خواهم.'
        );

    body.append(h, p, a);
    card.append(img, body);
    grid.append(card);

});

const toggle = document.getElementById('toggle');
const nav = document.getElementById('nav');

toggle.onclick = () => {

    const open = nav.classList.toggle('open');

    toggle.setAttribute(
        'aria-expanded', String(open)
    );
};

nav.querySelectorAll('a').forEach(a => {

    a.onclick = () => {

        nav.classList.remove('open');

        toggle.setAttribute(
            'aria-expanded', 'false'
        );
    };

});

document.getElementById('year').textContent =
    new Date().getFullYear();
