Vue.component('status-badge', {
    template: '#tpl-badge',
    props: ['qty', 'safety'],
    computed: {
        statusClass() {
            if (this.qty === 0) return 'badge-empty';
            if (this.qty < this.safety) return 'badge-low';
            return 'badge-safe';
        },
        statusText() {
            if (this.qty === 0) return 'KOSONG (0)';
            if (this.qty < this.safety) return 'MENIPIS';
            return 'AMAN';
        },
        icon() {
            if (this.qty === 0) return '⛔';
            if (this.qty < this.safety) return '⚠️';
            return '✅';
        }
    }
});