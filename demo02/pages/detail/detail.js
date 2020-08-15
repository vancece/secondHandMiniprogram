Page({
    tapName: function (event) {
        console.log(event);
        that.setData({commentBarShow: true});
        console.log(this.data.commentBarShow);
    },
    data: {
    },
    onLoad() {

    },
})
