<template>
    <LoadingComponent :props="loading" />
    <div class="container mx-auto">
        <h1 class="text-2xl font-bold mb-4">Payment Page</h1>
        <p class="mb-4">Complete payment for your order.</p>
        <div v-if="order.id" class="bg-white shadow-md rounded-lg p-6">
            <p class="mb-2"><strong>Order ID:</strong> #{{ order.order_serial_no }}</p>
            <p class="mb-4"><strong>Total:</strong> {{ order.total_currency_price }}</p>
            <a :href="'/payment/' + order.id + '/pay'"
                class="w-full inline-block rounded-3xl text-center font-medium leading-6 py-3 text-white bg-primary">
                {{ $t('button.pay_now') }}
            </a>
        </div>
    </div>
</template>

<script>
import LoadingComponent from "../components/LoadingComponent.vue";
import alertService from "../../../services/alertService";

export default {
    name: "PaymentComponent",
    components: {
        LoadingComponent,
    },
    data() {
        return {
            loading: {
                isActive: false,
            },
            order: {},
        };
    },
    mounted() {
        if (this.$route.query.id) {
            this.loading.isActive = true;
            this.$store.dispatch("frontendOrder/show", this.$route.query.id).then((res) => {
                this.order = res.data.data;
                this.loading.isActive = false;
            }).catch((error) => {
                this.loading.isActive = false;
                alertService.error(error.response.data.message);
            });
        }
    },
};
</script> 