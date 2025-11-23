Vue.component('order-form', {
    template: '#tpl-order',
    props: ['paketList', 'ekspedisiList', 'trackingData'],
    data() {
        return {
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                tanggalKirim: '',
            },
            selectedPaketDetail: null,
            totalHarga: 0
        };
    },
    // Pake watcher lagi buat update total harga & detail saat paket berubah
    watch: {
        'form.paketKode': function(newVal) {
            const paket = this.paketList.find(p => p.kode === newVal);
            if (paket) {
                this.selectedPaketDetail = paket;
                this.totalHarga = paket.harga;
            } else {
                this.selectedPaketDetail = null;
                this.totalHarga = 0;
            }
        }
    },
    methods: {
        generateDONumber() {
            const year = new Date().getFullYear();
            // Simulasi sequence sederhana
            const count = this.trackingData.length + 1;
            const seq = count.toString().padStart(3, '0');
            return `DO${year}-${seq}`;
        },
        submitOrder() {
            // Validasi Sederhana
            if (!this.form.nim || !this.form.nama || !this.form.paketKode) {
                alert("Mohon lengkapi data!");
                return;
            }

            const newDO = {
                [this.generateDONumber()]: {
                    nim: this.form.nim,
                    nama: this.form.nama,
                    status: "Diproses",
                    ekspedisi: this.form.ekspedisi,
                    tanggalKirim: this.form.tanggalKirim || new Date().toISOString().split('T')[0],
                    paket: this.form.paketKode,
                    total: this.totalHarga,
                    perjalanan: [
                        { waktu: new Date().toLocaleString(), keterangan: "Pesanan Dibuat" }
                    ]
                }
            };

            // Emit ke parent untuk simpan
            this.$emit('save-order', newDO);
            alert("Pesanan Berhasil Dibuat! No DO: " + this.generateDONumber());
            
            // Reset
            this.form = { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: '' };
        }
    },
    filters: {
        currency(value) {
            return 'Rp ' + new Intl.NumberFormat('id-ID').format(value);
        }
    }
});