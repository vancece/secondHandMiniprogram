Component({
    options: {
        styleIsolation: "apply-shared"
    },
    properties: {
        menus: {
            type: Array,
            value: [],
        }
    },
    data: {
        TabCur: 0,
        scrollLeft:0
    },
    methods: {
        tabSelect(e) {
            this.setData({
                TabCur: e.currentTarget.dataset.id,
                scrollLeft: (e.currentTarget.dataset.id-1)*60
            })
        }
    }
});
