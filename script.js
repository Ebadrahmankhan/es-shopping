const $ = (s) => document.querySelector(s);
const defaultProducts = [
 {id:'p1',name:'Signature Jacket',price:4200,category:'Clothing',description:'A timeless layer for everyday style.',image:''},
 {id:'p2',name:'Classic Sneakers',price:3200,category:'Shoes',description:'Comfort meets a clean, modern look.',image:''},
 {id:'p3',name:'Everyday Handbag',price:2800,category:'Accessories',description:'A versatile finish to your outfit.',image:''}
];
const read = (key, fallback) => { try { const value=localStorage.getItem(key); return value?JSON.parse(value):fallback; } catch { return fallback; } };
let products = read('es_products', defaultProducts);
let profileData = read('es_profile', {image:'assets/profile.jpg',frame:'circle',color:'gold'});
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){alert('Could not save: browser storage may be full. Try a smaller image.');return false}}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderProducts(){
 const query=($('#searchProducts').value||'').toLowerCase(); const category=$('#categoryFilter').value;
 const visible=products.filter(p=>(category==='all'||p.category===category)&&`${p.name} ${p.description} ${p.category}`.toLowerCase().includes(query));
 $('#productGrid').innerHTML=visible.length?visible.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${p.image}" alt="${escapeHTML(p.name)}">`:'ES'}</div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description||p.category)}</p><p class="product-price">AFN ${Number(p.price).toLocaleString()}</p><a class="small-btn" href="https://wa.me/93780719999?text=${encodeURIComponent('Hello, I am interested in '+p.name)}" target="_blank" rel="noopener">Ask on WhatsApp</a></article>`).join(''):'<p>No products found. Try another search.</p>';
 const cats=[...new Set(products.map(p=>p.category).filter(Boolean))]; const current=$('#categoryFilter').value;
 $('#categoryFilter').innerHTML='<option value="all">All categories</option>'+cats.map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join(''); if(cats.includes(current))$('#categoryFilter').value=current;
}
function renderAdmin(){ $('#adminProducts').innerHTML=products.map(p=>`<div class="admin-row"><span><strong>${escapeHTML(p.name)}</strong><br><small>${escapeHTML(p.category)} · AFN ${Number(p.price).toLocaleString()}</small></span><span><button class="small-btn" data-edit="${p.id}">Edit</button> <button class="small-btn" data-delete="${p.id}">Delete</button></span></div>`).join('')||'<p>No products yet.</p>'; }
function applyProfile(){const img=$('#ownerPhoto');img.src=profileData.image;img.className=profileData.frame==='circle'?'':profileData.frame;const preview=$('#profilePreview');preview.src=profileData.image;preview.className=img.className;$('#frameStyle').value=profileData.frame;$('#frameColor').value=profileData.color;const colors={gold:'#d6b36a',maroon:'#35151f',black:'#222'};img.style.borderColor=colors[profileData.color]||colors.gold;preview.style.borderColor=colors[profileData.color]||colors.gold;}
function fileToDataURL(file, callback){if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)){alert('Please choose a JPG, PNG, or WebP image.');return}if(file.size>2*1024*1024){alert('Please choose an image smaller than 2 MB for this browser-storage demo.');return}const reader=new FileReader();reader.onload=()=>callback(reader.result);reader.readAsDataURL(file)}
$('#searchProducts').addEventListener('input',renderProducts);$('#categoryFilter').addEventListener('change',renderProducts);
$('#openAdmin').addEventListener('click',()=>$('#adminDialog').showModal());$('#closeAdmin').addEventListener('click',()=>$('#adminDialog').close());
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===btn));document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${btn.dataset.tab}`));}));
$('#productForm').addEventListener('submit',e=>{e.preventDefault();const id=$('#productId').value||`p${Date.now()}`;const old=products.find(p=>p.id===id);const product={id,name:$('#productName').value.trim(),price:Number($('#productPrice').value),category:$('#productCategory').value.trim(),description:$('#productDescription').value.trim(),image:old?.image||''};const file=$('#productImage').files[0];const finish=image=>{if(image)product.image=image;const index=products.findIndex(p=>p.id===id);if(index>=0)products[index]=product;else products.push(product);if(save('es_products',products)){e.target.reset();$('#productId').value='';renderProducts();renderAdmin();}};if(file)fileToDataURL(file,finish);else finish('');});
$('#clearProduct').addEventListener('click',()=>{$('#productForm').reset();$('#productId').value=''});
$('#adminProducts').addEventListener('click',e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){const p=products.find(x=>x.id===edit);if(!p)return;$('#productId').value=p.id;$('#productName').value=p.name;$('#productPrice').value=p.price;$('#productCategory').value=p.category;$('#productDescription').value=p.description||'';}if(del&&confirm('Delete this product?')){products=products.filter(p=>p.id!==del);save('es_products',products);renderProducts();renderAdmin();}});
$('#profileUpload').addEventListener('change',e=>fileToDataURL(e.target.files[0],data=>{profileData.image=data;applyProfile()}));
$('#frameStyle').addEventListener('change',e=>{profileData.frame=e.target.value;applyProfile()});$('#frameColor').addEventListener('change',e=>{profileData.color=e.target.value;applyProfile()});
$('#saveProfile').addEventListener('click',()=>{if(save('es_profile',profileData)){applyProfile();alert('Profile photo settings saved in this browser.')}});
$('#removeProfile').addEventListener('click',()=>{profileData={image:'assets/profile.jpg',frame:'circle',color:'gold'};save('es_profile',profileData);applyProfile();});
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const subject=encodeURIComponent('ES SHOPPING website inquiry');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`);location.href=`mailto:ibad96@gmail.com?subject=${subject}&body=${body}`;});
$('#year').textContent=new Date().getFullYear();applyProfile();renderProducts();renderAdmin();
