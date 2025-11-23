Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: ['initialData', 'upbjjList', 'kategoriList'],
    data() {
        return {
            localStock: [],
            searchQuery: '',
            filterUpbjj: '',
            filterKategori: '',
            filterWarning: false,
            sortBy: 'judul',
            // Form Data
            isEditing: false,
            formData: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' },
            // Modal
            showModal: false,
            itemToDelete: null
        };
    },
    // Pake watcher buat mantau search query untuk log
    watch: {
        searchQuery(newVal) {
            console.log("User sedang mencari: " + newVal);
        },
        initialData: {
            immediate: true,
            handler(val) {
                this.localStock = JSON.parse(JSON.stringify(val)); // Deep copy agar tidak merusak prop
            }
        }
    },
    computed: {
        // Property Computed untuk Filtering & Sorting
        filteredStock() {
            let result = this.localStock;

            // Filter UPBJJ
            if (this.filterUpbjj) {
                result = result.filter(item => item.upbjj === this.filterUpbjj);
            }

            // Filter Kategori (Dependent: muncul jika UPBJJ dipilih, logic di HTML)
            if (this.filterKategori) {
                result = result.filter(item => item.kategori === this.filterKategori);
            }

            // Filter Warning (Stok < Safety atau 0)
            if (this.filterWarning) {
                result = result.filter(item => item.qty <= item.safety);
            }

            // Search (Judul atau Kode)
            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                result = result.filter(item => 
                    item.judul.toLowerCase().includes(query) || 
                    item.kode.toLowerCase().includes(query)
                );
            }

            // Sorting
            return result.sort((a, b) => {
                if (this.sortBy === 'harga' || this.sortBy === 'qty') {
                    return a[this.sortBy] - b[this.sortBy];
                }
                return a[this.sortBy].localeCompare(b[this.sortBy]);
            });
        }
    },
    methods: {
        resetForm() {
            this.formData = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
            this.isEditing = false;
        },
        saveData() { // Event handler Enter key & Button
            if(!this.formData.kode || !this.formData.judul) return alert('Kode dan Judul wajib diisi!');
            
            if (this.isEditing) {
                // Update Logic
                const index = this.localStock.findIndex(item => item.kode === this.formData.kode);
                if (index !== -1) this.$set(this.localStock, index, {...this.formData});
            } else {
                // Create Logic
                this.localStock.push({...this.formData});
            }
            this.resetForm();
        },
        editItem(item) {
            this.formData = {...item}; // Clone object
            this.isEditing = true;
            // Auto scroll ke form
            this.$refs.formInput.scrollIntoView({ behavior: 'smooth' });
        },
        confirmDelete(kode) {
            this.itemToDelete = kode;
            this.showModal = true;
        },
        executeDelete() {
            this.localStock = this.localStock.filter(item => item.kode !== this.itemToDelete);
            this.showModal = false;
            this.itemToDelete = null;
        },
        resetFilter() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterWarning = false;
            this.searchQuery = '';
        }
    },
    filters: {
        currency(value) {
            return 'Rp ' + new Intl.NumberFormat('id-ID').format(value);
        }
    }
});