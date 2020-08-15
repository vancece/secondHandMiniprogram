Component({
    properties: {
        hidden: {
            type: Boolean
        },
        disable: {
            type: Boolean
        },
        placeholder: {
            type: String
        },
        buttonMessage: {
            type: String
        },
        buttonDisable: {
            type: Boolean
        }
    },
    data: {},
    methods: {
        lostFocus: function (event) {
            this.triggerEvent('lost', {}, {})
        },

    }
});
