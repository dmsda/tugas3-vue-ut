const app = new Vue({
    el: '#app',
    data: {
        tab: 'stok', // Default tab
        loading: true,
        // State Global
        upbjjList: [],
        kategoriList: [],
        paket: [],
        stok: [],
        tracking: [],
        pengirimanList: []
    },
    created() {
        this.fetchData();
    },
    methods: {
        async fetchData() {
            try {
                const response = await ApiService.getAllData();
                this.upbjjList = response.upbjjList;
                this.kategoriList = response.kategoriList;
                this.paket = response.paket;
                this.stok = response.stok;
                this.tracking = response.tracking;
                this.pengirimanList = response.pengirimanList;
                this.loading = false;
            } catch (e) {
                console.error("Gagal ambil data", e);
            }
        },
        handleNewOrder(newOrderObj) {
            // Menambah data tracking baru dari komponen order-form
            this.tracking.push(newOrderObj);
            // Pindah ke tab tracking otomatis
            this.tab = 'tracking';
        }
    }
});