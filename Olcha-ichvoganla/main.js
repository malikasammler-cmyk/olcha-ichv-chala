let btnKatalog = document.querySelector('.btn-katalog')
let sectionXumoyun = document.querySelector('.section-xumoyun')

btnKatalog.addEventListener('click', () => {
  if (sectionXumoyun.style.display === 'none' || sectionXumoyun.style.display === '') {
    sectionXumoyun.style.display = 'block';
  } else {
    sectionXumoyun.style.display = 'none';
  }
})

const btn = document.getElementById('toggleBtn');
const menu = document.getElementById('menu');
const arrow = document.getElementById('arrow');

btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
  arrow.classList.toggle('rotate-180');
});


const productsContainer = document.getElementById("products");

async function renderProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();

    const limitedProducts = data.products.slice(0, 2); 

    productsContainer.innerHTML = limitedProducts.map(product => `
      <div class="w-[430px] bg-white rounded-xl h-[220px] shadow-md relative flex items-center gap-[50px]">

        <span class="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
          -${Math.round(product.discountPercentage)}%
        </span>

        <img src="${product.thumbnail}" class="object-contain w-[150px]" />

        <div class="flex flex-col gap-[20px]">
          <h3 class="text-[16px] w-[220px] font-semibold line-clamp-2">
            ${product.title}
          </h3>

          <div>
            <p class="text-red-600 font-bold text-[18px]">
              ${(product.price * 10000).toLocaleString()} so'm
            </p>

            <span class="inline-block bg-yellow-400 text-[11px] font-semibold px-2 py-1 rounded">
              ${(product.price * 10000 / 12).toLocaleString()} so'm x 12 oy
            </span>
          </div>
        </div>
      </div>
    `).join("");
  } catch (error) {
    console.error(error);
  }
}

renderProducts();


const productsContainer2 = document.getElementById("products-other");

async function renderProducts2() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();

    const limitedProducts = data.products.slice(7, 10); 

    productsContainer2.innerHTML = limitedProducts.map(product => `
      <div class="w-[230px] h-[461px] bg-white rounded-xl shadow-md relative p-4">

        <span class="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          -${Math.round(product.discountPercentage)}%
        </span>

        <img src="${product.thumbnail}" class="w-full h-[180px] object-contain mb-3" />

        <div class="flex flex-col gap-[8px]">
          <h3 class="text-[18px] font-semibold line-clamp-2">
            ${product.title}
          </h3>

          <p class="text-red-600 font-bold">
            ${(product.price * 10000).toLocaleString()} so'm
          </p>

          <p class="line-through text-gray-400">
            ${(product.price * 12000).toLocaleString()} so'm
          </p>

          <span class="bg-yellow-400 text-[13px] font-semibold py-1 rounded pl-[5px] w-[160px]">
            ${(product.price * 10000 / 12).toLocaleString()} so'm x 12 oy
          </span>

          <button class="installment-btn w-full border border-red-500 text-red-500 rounded-lg py-2 hover:bg-red-500 hover:text-white"
            data-title="${product.title}"
            data-img="${product.thumbnail}"
            data-price="${product.price * 10000}">
            Muddatli to‘lov
          </button>
        </div>
      </div>
    `).join("");
  } catch (error) {
    console.error(error);
  }
}

renderProducts2();


const modal = document.getElementById("installmentModal");
const monthsInput = document.getElementById("monthsInput");
const monthlyPay = document.getElementById("monthlyPay");
const totalPay = document.getElementById("totalPay");

let PRODUCT_PRICE = 0; 

function recalcByMonths() {
  let months = Number(monthsInput.value) || 1;
  monthsInput.value = months;

  const monthly = Math.round(PRODUCT_PRICE / months);
  monthlyPay.innerText = monthly.toLocaleString() + " so'm";
  totalPay.innerText = PRODUCT_PRICE.toLocaleString() + " so'm";
}

document.addEventListener("click", e => {

  if (e.target.classList.contains("installment-btn")) {

    PRODUCT_PRICE = Number(e.target.dataset.price); 

    document.getElementById("modalTitle").innerText = e.target.dataset.title;
    document.getElementById("modalImg").src = e.target.dataset.img;
    document.getElementById("modalPrice").innerText =
      PRODUCT_PRICE.toLocaleString() + " so'm";

    modal.classList.remove("hidden");
  }

  if (e.target.id === "closeModal" || e.target === modal) {
    modal.classList.add("hidden");
  }
});

monthsInput.addEventListener("input", recalcByMonths);



const cats2 = document.querySelectorAll('.cat');
const sectionKatalog = document.querySelector('.section-katalog');
let products = [];

async function renderProducts3() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  products = data.products; 
}

function render(data) {
  sectionKatalog.innerHTML = data.map(product => `
          <div class="w-[230px] h-[461px] bg-white rounded-xl shadow-md relative p-4">

        <span class="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          -${Math.round(product.discountPercentage)}%
        </span>

        <img src="${product.thumbnail}" class="w-full h-[180px] object-contain mb-3" />

        <div class="flex flex-col gap-[8px]">
          <h3 class="text-[18px] font-semibold line-clamp-2">
            ${product.title}
          </h3>

          <p class="text-red-600 font-bold">
            ${(product.price * 10000).toLocaleString()} so'm
          </p>

          <p class="line-through text-gray-400">
            ${(product.price * 12000).toLocaleString()} so'm
          </p>

          <span class="bg-yellow-400 text-[13px] font-semibold py-1 rounded pl-[5px] w-[160px]">
            ${(product.price * 10000 / 12).toLocaleString()} so'm x 12 oy
          </span>

          <button class="installment-btn w-full border border-red-500 text-red-500 rounded-lg py-2 hover:bg-red-500 hover:text-white"
            data-title="${product.title}"
            data-img="${product.thumbnail}"
            data-price="${product.price * 10000}">
            Muddatli to‘lov
          </button>
        </div>
      </div>
  `).join("");
}

cats2.forEach(btn => {
  btn.addEventListener('click', () => {

    cats2.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtered = products.filter(p => p.category === btn.value);
    render(filtered);
  });
});

renderProducts3();


const banners = [
  "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/MDHW70sZ4mh6WbP71dnVAX22THtLI1VRwUlrcnFR9u12KlxyGFfU0vIIs2B2.jpg",
  "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-30/tK0nDfudjNO1x4LetaL7LdVvEAnQGHdcauNSWVQTe2S61pFLBqJqSWrIjo8t.jpg",
  "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/utTSjyBn7lwqjF3973jmb5oo7XuHnMOFWC9PcTzmQgiDD8bGVYdJmjil53US.jpg",
  "https://olcha.uz/image/1440x302/homePage/cdn_1/2025-07-16/5rgCivW6CUKKjaunhTyl84EY3snE0y6coi25c871QFGuDxOvtbep0VR8sZyz.jpg",
];

const productsContainer5 = document.querySelector(".glavniyRender");

async function renderProducts5() {
  try {
    const res = await fetch("https://dummyjson.com/carts");
    const data = await res.json();

const allProducts = data.carts
  .flatMap(cart => cart.products)
  .slice(0, 50);

    productsContainer5.innerHTML = "";

    allProducts.forEach((product, index) => {
      const card = document.createElement("div");
      card.className =
        "w-[230px] h-[461px] bg-white rounded-xl shadow-md relative p-4";

      card.innerHTML = `
             

        <span class="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
          -${Math.round(product.discountPercentage)}%
        </span>

        <img src="${product.thumbnail}" class="w-full h-[180px] object-contain mb-3" />

        <div class="flex flex-col gap-[24px]">
          <h3 class="text-[18px] font-semibold h-[40px] ">
            ${product.title}
          </h3>

          <p class="text-red-600 font-bold">
            ${(product.price * 10000).toLocaleString()} so'm
          </p>

    

          <span class="bg-yellow-400 text-[13px] font-semibold py-1 rounded pl-[5px] w-[180px]">
            ${(product.price * 10000 / 12).toLocaleString()} so'm x 12 oy
          </span>

          <button class="installment-btn w-full border border-red-500 text-red-500 rounded-lg py-2 hover:bg-red-500 hover:text-white"
            data-title="${product.title}"
            data-img="${product.thumbnail}"
            data-price="${product.price * 10000}">
            Muddatli to‘lov
          </button>
        </div>
 
      `;

      productsContainer5.appendChild(card);

if ((index + 1) % 10 === 0) {
  const bannerIndex = Math.floor(index / 10) % banners.length;

  const banner = document.createElement("div");
  banner.className =
    "basis-full h-[280px] rounded-2xl overflow-hidden my-[30px]";

  banner.innerHTML = `
    <img
      src="${banners[bannerIndex]}"
      class="w-full h-full object-cover"
    />
  `;

  productsContainer5.appendChild(banner);
}

    });
  } catch (e) {
    console.error("Render error:", e);
  }
}

document.addEventListener("DOMContentLoaded", renderProducts5);
