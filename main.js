const $=id=>document.getElementById(id);
const S=[["🌐","Custom Website Development","Unique websites designed from scratch around your brand.","Stands out from templates"],
["🏢","Business Website Development","Professional company sites that build trust and bring in inquiries.","Credible first impression"],
["🛒","E-commerce Website Development","Online stores with catalogues, carts and payment integration.","Sell around the clock"],
["⚙️","Web Application Development","Dashboards, portals and tools that run in the browser.","Streamline operations"],
["🤖","Android Application Development","Fast, reliable apps for the Android ecosystem.","Reach Android users"],
["🍎","iOS Application Development","Polished apps that feel at home on iPhone and iPad.","Smooth native feel"],
["📱","Cross-Platform Mobile Applications","One codebase delivering apps for both major platforms.","Faster, cost-aware delivery"],
["🎨","UI/UX Design","Research-led interfaces that are clear and easy to use.","Happier users"],
["🔌","Backend Development and API Integration","Secure servers, databases and third-party integrations.","Reliable foundations"],
["🛠️","Website Maintenance and Support","Updates, fixes, backups and performance monitoring.","Peace of mind"],
["💡","Custom Software Development","Tailor-made software for your unique workflows.","Fits how you work"]];
$("sv").innerHTML=S.map(s=>`<article class="card svc reveal"><div class="ic" aria-hidden="true">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><small>${s[3]}</small></article>`).join("");
const T={"Frontend & Web":["HTML","CSS","JavaScript","TypeScript","React.js","Angular","Vue.js","Svelte","jQuery","Bootstrap","Tailwind CSS","Foundation","WebAssembly","Progressive Web Apps (PWA)"],
"Backend Languages":["Node.js (JavaScript)","Python","Java","C#","PHP","Ruby","Go"],
"Backend Frameworks":["Express.js","Django","Flask","Spring Boot","ASP.NET Core","Laravel","Ruby on Rails"],
"APIs & Communication":["REST API","GraphQL","SOAP","WebSockets"]};
const tb=$("tb");let first=true;
Object.keys(T).forEach(k=>{const b=document.createElement("button");b.className="tab";b.setAttribute("role","tab");b.textContent=k;b.onclick=()=>show(k);tb.appendChild(b)});
function show(k){[...tb.children].forEach(b=>b.setAttribute("aria-selected",b.textContent===k));$("tc").innerHTML=T[k].map(x=>`<span class="chip">${x}</span>`).join("")}
show("Frontend & Web");
const W=[["Business-focused","We start from your goals and customers, not from technology."],["Customized solutions","Built to fit your brand and workflow."],["Modern technologies","Current tools chosen for longevity."],["Responsive design","Works across phones, tablets and desktops."],["Performance optimization","Fast loading and efficient code."],["Scalable architecture","Ready to grow when your business does."],["Transparent communication","Clear updates and honest timelines."],["Ongoing support","We stay available after launch."]];
$("wy").innerHTML=W.map(w=>`<div class="card reveal"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");
const P=[["Understanding Business Requirements","Goals, users and scope."],["Planning and Strategy","Roadmap, features and tech choices."],["UI/UX Design","Wireframes and visual design."],["Development","Clean, tested, maintainable code."],["Testing and Quality Assurance","Devices, browsers and edge cases."],["Deployment","Safe, monitored launch."],["Maintenance and Support","Updates and help as you grow."]];
$("st").innerHTML=P.map(p=>`<div class="step reveal"><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("");
const J=[["🍽️","Restaurant ordering app","Menu browsing, table booking and online ordering concept.",["React","Node.js","PWA"],"linear-gradient(135deg,#ff7a59,#f5a524)"],
["🛍️","Boutique online store","Catalogue, cart and checkout flow concept for a retail brand.",["TypeScript","Tailwind","REST API"],"linear-gradient(135deg,#2f3fd8,#7c8bff)"],
["🏥","Clinic appointment platform","Appointment booking and patient reminders for clinics and hospitals.",["React Native","Django","GraphQL"],"linear-gradient(135deg,#0e9f8e,#3ddc97)"]];
$("pf").innerHTML=J.map(j=>`<article class="card proj reveal"><div class="thumb" style="background:${j[4]}" aria-hidden="true">${j[0]}</div><span class="sample">In-house demo</span><h3 style="margin-top:12px">${j[1]}</h3><p>${j[2]}</p><div>${j[3].map(t=>`<span class="tag">${t}</span>`).join("")}</div><p><a href="#contact" style="font-weight:700;color:var(--brand)">Discuss a similar project</a></p></article>`).join("");
const I=[["🏪","Retail","Online stores and inventory-friendly apps."],["🍴","Restaurants","Ordering, booking and menu sites."],["⚕️","Healthcare","Appointments and patient-friendly portals."],["🎓","Education","Learning platforms and admission sites."],["🏠","Real estate","Listings, search and lead capture."],["💳","Finance","Secure dashboards and client portals."],["🚀","Startups","MVPs built to launch and iterate."],["🌍","Other industries","Tell us your needs and we will shape a solution."]];
$("in").innerHTML=I.map(i=>`<div class="card reveal"><div class="ic" aria-hidden="true">${i[0]}</div><h3>${i[1]}</h3><p>${i[2]}</p></div>`).join("");
$("s").insertAdjacentHTML("beforeend",S.map(s=>`<option>${s[1]}</option>`).join(""));
$("fm").addEventListener("submit",e=>{e.preventDefault();const g=x=>$(x).value.trim();
if(!g("n")||!/^\S+@\S+\.\S+$/.test(g("e"))||!g("s")||!g("d")){$("msg").style.color="#d64545";$("msg").textContent="Please fill in name, a valid email, service and project description.";return}
const body=`Name: ${g("n")}\nEmail: ${g("e")}\nPhone: ${g("p")}\nBusiness: ${g("b")}\nService: ${g("s")}\nBudget: ${g("bu")}\n\nProject:\n${g("d")}`;
$("msg").style.color="";$("msg").textContent="Opening your email app to send the inquiry.";
location.href="mailto:kaaryatechnologies@gmail.com?subject="+encodeURIComponent("Project inquiry: "+g("s"))+"&body="+encodeURIComponent(body)});
$("bg").onclick=()=>{const o=$("lk").classList.toggle("open");$("bg").setAttribute("aria-expanded",o)};
$("lk").addEventListener("click",e=>{if(e.target.tagName==="A"){$("lk").classList.remove("open")}});
$("pv").onclick=()=>{$("privacy").hidden=false};
$("th").onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).colorScheme==="dark"?"light":"dark"};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
