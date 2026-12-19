// Keep section links clear of the header when navigation wraps on smaller screens.
const header = document.querySelector('header');
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
}
updateHeaderHeight();
if ('ResizeObserver' in window) {
  new ResizeObserver(updateHeaderHeight).observe(header);
} else {
  window.addEventListener('resize', updateHeaderHeight);
}

const buttons = document.querySelectorAll('.filters button');
buttons.forEach(button => button.onclick = () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.card').forEach(card => card.hidden = button.textContent !== 'All' && button.textContent !== card.dataset.tool);
});

// Each project preview uses its data-id as the gallery index.
const galleries = [
  [
    "https://github.com/user-attachments/assets/02d68841-5e90-4097-ae28-9fe4bf04078a",
    "https://github.com/user-attachments/assets/39f345b4-c8f3-47f9-aa0d-b7ec113dfdc5",
    "https://github.com/user-attachments/assets/3bea8102-7310-4d64-9950-db1405cafc72",
    "https://github.com/user-attachments/assets/2e216222-d9ab-4755-b86b-b34b84902ad1"
  ],
  [
    "https://github.com/user-attachments/assets/a5ec0d50-e277-443b-9e82-88fad99f2a0f",
    "https://github.com/user-attachments/assets/c9a3c38b-f57f-44ac-b592-76c073563f07",
    "https://github.com/user-attachments/assets/a423581f-422a-4e58-89e2-2bbc662891c7",
    "https://github.com/user-attachments/assets/0660043e-4960-4f5e-91ef-0938096370f9",
    "https://github.com/user-attachments/assets/8156a539-5885-4003-b3fc-bec2763894f8",
    "https://github.com/user-attachments/assets/4ff04c3a-8bd7-4e28-a701-45f7b2c1218d",
    "https://github.com/user-attachments/assets/294eefca-c42e-4476-bb59-2589e722fd5c",
    "https://github.com/user-attachments/assets/3f68c62e-e775-4f71-9405-ea14ee34cec5",
    "https://github.com/user-attachments/assets/37a75a02-651b-49e2-881a-7d10aea74e69",
    "https://github.com/user-attachments/assets/27d3e474-7772-458c-954b-5516c3ec7f31",
    "https://github.com/user-attachments/assets/b88621dd-9c99-44cf-90b0-2f1cbb62d005",
    "https://github.com/user-attachments/assets/e49d481b-3006-488d-8e69-aac118c7b907",
    "https://github.com/user-attachments/assets/b160264e-4ba6-474f-9026-4d6b5733dd26",
    "https://github.com/user-attachments/assets/1f53014c-b72c-4127-931c-10197a7fe136"
  ],
  [
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/mercedes-benz-sales-analysis-python/main/assets/mercedes-benz-sales-2020-2025.webp",
    "https://github.com/user-attachments/assets/db859876-2bd3-4098-a949-e9d903587042",
    "https://github.com/user-attachments/assets/10ea836d-5983-495f-b05c-85529807bf96",
    "https://github.com/user-attachments/assets/01b15628-b3de-4f8d-b9ba-da79604b90b6",
    "https://github.com/user-attachments/assets/0a8e67ab-6c94-467c-9622-45908ccd0c30",
    "https://github.com/user-attachments/assets/e14cc9fa-97c8-4c04-97d0-b732161bfe0a",
    "https://github.com/user-attachments/assets/483a6731-7ea9-46a1-bf5c-99f3b1afb03f",
    "https://github.com/user-attachments/assets/ec9549b1-112a-4378-8946-19762fa9f823",
    "https://github.com/user-attachments/assets/49c6cc72-3c32-420b-afe8-f067ca667686",
    "https://github.com/user-attachments/assets/9835a093-f1be-4a09-96dc-538d2a2bffa5",
    "https://github.com/user-attachments/assets/60493c3f-7818-4138-9317-0717392af3ac",
    "https://github.com/user-attachments/assets/7bdfdf72-add0-4b7f-82ce-220e70a1cc01",
    "https://github.com/user-attachments/assets/05dbfc87-8687-4edb-821a-a71e552e354c",
    "https://github.com/user-attachments/assets/c322e733-c4eb-4956-a87e-f4643196acf6",
    "https://github.com/user-attachments/assets/880a7e39-077f-478a-883c-bbbc6125e6cd",
    "https://github.com/user-attachments/assets/a643dd3a-6a26-46e5-9ed8-2d4160a740ca",
    "https://github.com/user-attachments/assets/37e79730-caac-4d00-95e6-08753a6606bb",
    "https://github.com/user-attachments/assets/9ab46bf6-b851-4436-a537-6506668321d3",
    "https://github.com/user-attachments/assets/302f79c8-c9fa-4373-88a7-e6332a73fa38"
  ],
  [
    "https://github.com/user-attachments/assets/89b3a102-f406-4fc7-bcef-60ad4696db71",
    "https://github.com/user-attachments/assets/4ffab332-0f7c-4ef8-b63e-6979c29ce219",
    "https://github.com/user-attachments/assets/53bcfb00-ac70-4760-b1af-cedcae036a01"
  ],
  [
    "https://github.com/user-attachments/assets/8b2c6ed3-c1d8-4f7c-9734-fac7c638db53",
    "https://github.com/user-attachments/assets/1a85cd71-7531-42ef-aad3-106a51c33861",
    "https://github.com/user-attachments/assets/8977bfb9-9be2-40f5-a4ee-3ca0a2464aff"
  ],
  [
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/1.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/2.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/3.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/4.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/5.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/6.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/7.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/8.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/9.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/10.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/11.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/12.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/13.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/14.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/15.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/16.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/17.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/18.png",
    "https://raw.githubusercontent.com/Venkata-Suresh-Babu/Swiggy-Order-Analytics/main/19.png"
  ],
  []
];

const dialog = document.querySelector('dialog'), photo = document.querySelector('#photo');
let collection, index, title;

function show(n){
  index = (n + collection.length) % collection.length;
  const label = title + ' · ' + (index + 1) + ' / ' + collection.length;
  document.querySelector('#photoTitle').textContent = label;
  photo.alt = collection === certImages ? certLinks[index].querySelector('img').alt:label;
  photo.src = document.querySelector('#original').href = collection[index];
}

document.querySelectorAll('.preview').forEach(button => {
  button.querySelector('img').onerror = () => {button.querySelector('span').textContent = 'Open gallery ↗'};
  button.onclick = () => {
    collection = galleries[button.dataset.id];
    title = button.closest('article').querySelector('h3').textContent;
    show(0);
    dialog.showModal();
  };
});

document.querySelector('#close').onclick = () => dialog.close();
document.querySelector('#prev').onclick = () => show(index-1);
document.querySelector('#next').onclick = () => show(index + 1);
dialog.onkeydown = e => {
  if (e.key === 'ArrowLeft')show(index-1);
  if (e.key === 'ArrowRight')show(index + 1);
};
dialog.onclick = e => {if (e.target === dialog)dialog.close()};

const certLinks = Array.from(document.querySelectorAll('.cert-image'));
const certImages = certLinks.map(link => link.href);
certLinks.forEach((link, i) => link.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal)return;
  event.preventDefault();
  collection = certImages;
  title = 'Certifications';
  show(i);
  dialog.showModal();
});
