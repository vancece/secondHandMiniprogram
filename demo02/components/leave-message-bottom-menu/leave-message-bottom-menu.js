Component({
    properties: {},
    data: {
        commentBarShow: false
    },
    methods: {
        tapName: function (event) {
            // console.log(event);
            this.setData({commentBarShow: true});
            // console.log(this.data.commentBarShow);
        },
        fuck: function(event) {
            this.setData({commentBarShow: false});
            // console.log(event);
        },
    }
});
