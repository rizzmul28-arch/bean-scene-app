// ================= STATE MANAGEMENT SCHEMA =================
let outletsState = [];
let currentView = 'public'; // Option schema: 'public' | 'admin'

// HARDCODED INITIAL DATA MOCKING (MAKSIMAL 3 DATA OUTLET UNTUK CANVAS COMPATIBLE)
const INITIAL_DUMMY_DATA = [
    {
        id: "OUT-0001",
        nama_outlet: "Bean Scene Premium Senopati",
        lokasi: "Jakarta Selatan",
        status: "Aktif",
        image_url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "OUT-0002",
        nama_outlet: "Bean Scene Roastery Dago",
        lokasi: "Bandung",
        status: "Renovasi",
        image_url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "OUT-0003",
        nama_outlet: "Bean Scene Horizon",
        lokasi: "Canggu, Bali",
        status: "Segera Hadir",
        image_url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80"
    }
];

// DEFAULT PLACEHOLDER IMAGE FOR SAFETY FALLBACK
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80";

// ================= LIFE-CYCLE INITIALIZATION =================
document.addEventListener("DOMContentLoaded", async () => {
    await loadInitialState();
    registerEventListeners();
    renderUI();
});

// ================= SECURE ASYNC STORAGE BRIDGE =================
async function loadInitialState() {
    try {
        // Simulasi network delay untuk nuansa Async Engine murni
        await new Promise(resolve => setTimeout(resolve, 150));
        
        const localData = localStorage.getItem("ZETTBOS_BEAN_SCENE_OUTLETS");
        if (localData) {
            outletsState = JSON.parse(localData);
        } else {
            outletsState = [...INITIAL_DUMMY_DATA];
            saveStateToStorage();
        }
    } catch (error) {
        console.error("Storage Processing Exception:", error);
        showToast("Gagal memuat local state, menggunakan fallback data.", "error");
        outletsState = [...INITIAL_DUMMY_DATA];
    }
}

function saveStateToStorage() {
    try {
        localStorage.setItem("ZETTBOS_BEAN_SCENE_OUTLETS", JSON.stringify(outletsState));
    } catch (error) {
        console.error("State Mutation Exception:", error);
        showToast("Gagal menyimpan data ke sistem browser.", "error");
    }
}

// ================= REACTIVE ANTI-LAG RENDERING SYSTEM =================
function renderUI() {
    renderPublicGrid();
    renderAdminTable();
    
    // Sync record counter
    document.getElementById("recordCounter").textContent = outletsState.length;
}

// 1. Render Public Interface
function renderPublicGrid(filterKeyword = "") {
    const gridContainer = document.getElementById("publicOutletGrid");
    gridContainer.innerHTML = ""; // Clean baseline
    
    const fragment = document.createDocumentFragment();
    const filtered = outletsState.filter(item => 
        item.nama_outlet.toLowerCase().includes(filterKeyword.toLowerCase()) || 
        item.lokasi.toLowerCase().includes(filterKeyword.toLowerCase())
    );

    if (filtered.length === 0) {
        const fallback = document.createElement("div");
        fallback.className = "col-span-full py-12 text-center text-sm font-mono text-gray-500 border border-dashed border-gray-800 rounded-2xl";
        fallback.innerHTML = `<i class="fa-solid fa-folder-open block text-xl mb-2 text-gray-600"></i> Tidak ada outlet cocok dengan pencarian.`;
        gridContainer.appendChild(fallback);
        return;
    }

    filtered.forEach(outlet => {
        const card = document.createElement("article");
        card.className = "bg-gradient-to-b from-gray-900/60 to-gray-950 border border-gray-800 rounded-2xl overflow-hidden glass-card-hover flex flex-col h-full";
        
        // Status Badge Style Generator
        let statusStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        if (outlet.status === "Renovasi") statusStyle = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        if (outlet.status === "Segera Hadir") statusStyle = "bg-blue-500/10 text-blue-400 border-blue-500/20";

        card.innerHTML = `
            <div class="relative h-48 w-full overflow-hidden bg-gray-900">
                <img src="${outlet.image_url || DEFAULT_IMAGE}" alt="${outlet.nama_outlet}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
                <span class="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase border rounded-md ${statusStyle} shadow-md backdrop-blur-sm">
                    ${outlet.status}
                </span>
            </div>
            <div class="p-5 flex flex-col justify-between flex-grow">
                <div>
                    <span class="text-[10px] font-mono text-[#39ff14] tracking-tight block mb-1">${outlet.id}</span>
                    <h3 class="text-base font-bold text-white tracking-tight line-clamp-1">${outlet.nama_outlet}</h3>
                    <p class="text-xs text-gray-400 mt-1 flex items-center gap-1.5"><i class="fa-solid fa-location-dot text-gray-600"></i> ${outlet.lokasi}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-gray-900 flex items-center justify-between text-[10px] font-mono text-gray-500">
                    <span>Sync: 100% Core</span>
                    <span>ID-JKT</span>
                </div>
            </div>
        `;
        fragment.appendChild(card);
    });

    gridContainer.appendChild(fragment);
}

// 2. Render Admin Control Panel Interface
function renderAdminTable(filterKeyword = "") {
    const tableBody = document.getElementById("adminTableBody");
    tableBody.innerHTML = "";

    const fragment = document.createDocumentFragment();
    const filtered = outletsState.filter(item => 
        item.nama_outlet.toLowerCase().includes(filterKeyword.toLowerCase()) || 
        item.lokasi.toLowerCase().includes(filterKeyword.toLowerCase())
    );

    if (filtered.length === 0) {
        const row = document.createElement("tr");
        row.innerHTML = `<td colspan="4" class="p-6 text-center text-gray-500 font-mono text-xs">No active technical entity records.</td>`;
        tableBody.appendChild(row);
        return;
    }

    filtered.forEach(outlet => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-900/30 transition-colors border-b border-gray-900/50";
        
        let statusDot = "bg-emerald-400";
        if (outlet.status === "Renovasi") statusDot = "bg-amber-400";
        if (outlet.status === "Segera Hadir") statusDot = "bg-blue-400";

        tr.innerHTML = `
            <td class="p-4">
                <span class="text-[10px] text-gray-500 block">${outlet.id}</span>
                <span class="text-white font-medium block max-w-xs truncate">${outlet.nama_outlet}</span>
            </td>
            <td class="p-4 text-gray-400">${outlet.lokasi}</td>
            <td class="p-4">
                <span class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full ${statusDot}"></span>${outlet.status}</span>
            </td>
            <td class="p-4 text-right space-x-1 whitespace-nowrap">
                <button onclick="triggerEditEntity('${outlet.id}')" class="p-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg text-gray-300 hover:text-[#39ff14] transition-all"><i class="fa-solid fa-pen-to-square"></i></button>
                <button onclick="triggerDeleteEntity('${outlet.id}')" class="p-2 bg-gray-900 hover:bg-red-950/40 border border-gray-800 hover:border-red-800 text-gray-400 hover:text-red-400 transition-all"><i class="fa-solid fa-trash-can"></i></button>
            </td>
        `;
        fragment.appendChild(tr);
    });

    tableBody.appendChild(fragment);
}

// ================= CONTROLLER & MUTATION ACTION LOGIC =================
function registerEventListeners() {
    // Tab Toggler Action
    document.getElementById("viewToggler").addEventListener("click", () => {
        const pubView = document.getElementById("publicView");
        const admView = document.getElementById("adminView");
        const togglerText = document.getElementById("togglerText");
        
        if (currentView === 'public') {
            currentView = 'admin';
            pubView.classList.add("hidden");
            admView.classList.remove("hidden");
            togglerText.textContent = "Buka Public View";
            showToast("Beralih ke Admin Control Panel", "info");
        } else {
            currentView = 'public';
            admView.classList.add("hidden");
            pubView.classList.remove("hidden");
            togglerText.textContent = "Buka Admin Panel";
            resetForm();
            showToast("Beralih ke Public Live View", "info");
        }
    });

    // Real-Time Search Multi-channel
    document.getElementById("publicSearchInput").addEventListener("input", (e) => {
        renderPublicGrid(e.target.value);
    });

    document.getElementById("adminSearchInput").addEventListener("input", (e) => {
        renderAdminTable(e.target.value);
    });

    // Form Overlay Control Panel (Mobile Friendly Responsive)
    document.getElementById("openFormBtn").addEventListener("click", () => {
        const container = document.getElementById("formContainer");
        container.classList.remove("hidden");
        document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-square-plus text-[#39ff14]"></i> Tambah Data Outlet`;
        document.getElementById("outletId").value = "";
    });

    document.getElementById("closeFormBtn").addEventListener("click", () => {
        document.getElementById("formContainer").classList.add("hidden");
    });

    document.getElementById("cancelBtn").addEventListener("click", () => {
        resetForm();
    });

    // Form On Submit Interceptor
    document.getElementById("outletForm").addEventListener("submit", (e) => {
        e.preventDefault();
        saveFormSubmit();
    });
}

function saveFormSubmit() {
    const idField = document.getElementById("outletId").value;
    const nameField = document.getElementById("outletName").value.trim();
    const locationField = document.getElementById("outletLocation").value.trim();
    const statusField = document.getElementById("outletStatus").value;
    let imgField = document.getElementById("outletImage").value.trim();

    if (!nameField || !locationField) {
        showToast("Harap isi semua field wajib!", "error");
        return;
    }

    if (!imgField) imgField = DEFAULT_IMAGE;

    if (idField) {
        // Mode Edit Mutation
        const index = outletsState.findIndex(item => item.id === idField);
        if (index !== -1) {
            outletsState[index] = {
                ...outletsState[index],
                nama_outlet: nameField,
                lokasi: locationField,
                status: statusField,
                image_url: imgField
            };
            showToast(`Sukses memperbarui data ${idField}`, "success");
        }
    } else {
        // Mode Create Mutation (ID Sekuensial Generator)
        const timestamp = new Date();
        const generatedId = `OUT-${String(outletsState.length + 1).padStart(4, '0')}`;
        
        const newEntity = {
            id: generatedId,
            nama_outlet: nameField,
            lokasi: locationField,
            status: statusField,
            image_url: imgField
        };
        outletsState.push(newEntity);
        showToast(`Sukses menambahkan outlet ${generatedId}`, "success");
    }

    saveStateToStorage();
    renderUI();
    resetForm();
}

// Global Trigger Handlers untuk DOM Events (Dilepas ke Object Window)
window.triggerEditEntity = function(id) {
    const outlet = outletsState.find(item => item.id === id);
    if (!outlet) return;

    document.getElementById("formContainer").classList.remove("hidden");
    document.getElementById("formTitle").innerHTML = `<i class="fa-solid fa-pen-to-square text-[#00ffcc]"></i> Edit Data ${id}`;
    
    document.getElementById("outletId").value = outlet.id;
    document.getElementById("outletName").value = outlet.nama_outlet;
    document.getElementById("outletLocation").value = outlet.lokasi;
    document.getElementById("outletStatus").value = outlet.status;
    document.getElementById("outletImage").value = outlet.image_url === DEFAULT_IMAGE ? "" : outlet.image_url;
    
    document.getElementById("saveBtn").textContent = "Update Data";
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.triggerDeleteEntity = function(id) {
    if (confirm(`Apakah Anda yakin ingin menghapus data teknis ${id}?`)) {
        outletsState = outletsState.filter(item => item.id !== id);
        saveStateToStorage();
        renderUI();
        showToast(`Data entitas ${id} berhasil dihapus.`, "success");
    }
};

function resetForm() {
    document.getElementById("outletForm").reset();
    document.getElementById("outletId").value = "";
    document.getElementById("saveBtn").textContent = "Simpan";
    if (window.innerWidth < 1024) {
        document.getElementById("formContainer").classList.add("hidden");
    }
}

// ================= CUSTOM LIGHTWEIGHT TOAST NOTIFICATION =================
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    
    toast.className = "animate-slideIn flex items-center gap-3 bg-gray-950 border text-xs font-mono px-4 py-3 rounded-xl shadow-2xl min-w-[280px] pointer-events-auto";
    
    if (type === "success") {
        toast.classList.add("border-[#39ff14]/30");
        toast.innerHTML = `<i class="fa-solid fa-circle-check text-[#39ff14]"></i> <span class="text-white">${message}</span>`;
    } else if (type === "error") {
        toast.classList.add("border-red-500/30");
        toast.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-red-400"></i> <span class="text-white">${message}</span>`;
    } else {
        toast.classList.add("border-blue-500/30");
        toast.innerHTML = `<i class="fa-solid fa-circle-info text-blue-400"></i> <span class="text-white">${message}</span>`;
    }

    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}