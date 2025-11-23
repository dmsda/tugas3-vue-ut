Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: ['dataTracking'],
    data() {
        return {
            keyword: '',
            searchResult: null,
            message: ''
        };
    },
    methods: {
        searchDO() {
            if (!this.keyword || this.keyword.trim() === '') {
                this.message = 'Silakan masukkan Nomor DO atau NIM!';
                this.searchResult = null;
                return;
            }
            
            const cleanKeyword = this.keyword.trim().toLowerCase();

            console.log("Mencari:", cleanKeyword);
            console.log("Data tersedia:", this.dataTracking);

            const found = this.dataTracking.find(obj => {
                const key = Object.keys(obj)[0];
                const data = obj[key];
                
                const isDoMatch = key.toLowerCase() === cleanKeyword;
                const isNimMatch = data.nim.toString() === cleanKeyword;

                return isDoMatch || isNimMatch;
            });

            if (found) {
                const key = Object.keys(found)[0];
                this.searchResult = { noDO: key, ...found[key] };
                this.message = '';
            } else {
                this.searchResult = null;
                this.message = 'Data tidak ditemukan! Pastikan penulisan benar.';
            }
        },
        clearSearch() {
            this.keyword = '';
            this.searchResult = null;
            this.message = '';
        }
    }
});