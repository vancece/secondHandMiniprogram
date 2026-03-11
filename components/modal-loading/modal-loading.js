Component({
    options: {
        styleIsolation: "apply-shared"
    },
    properties: {},
    data: {
        loadModal: false
    },
    methods: {
        //loading模态框
        showLoadingModal() {
            this.setData({
                loadModal: true
            });
        },
        hideLoadingModal() {
            this.setData({
                loadModal: false
            });
        },
    }
});
