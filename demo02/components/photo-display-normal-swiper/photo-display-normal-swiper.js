Component({
    properties: {
        swiperList: {
            type: Array,
            value: [
                'https://ossweb-img.qq.com/images/lol/web201310/skin/big84000.jpg',
            ]
        }
    },

    data: {
        cardCur: 0,
        isCard: true,
    },
    methods: {
        previewImage: function (e) {
            // console.log("photo-display-normal-swiper组件，图片被点击");
            // console.log(e.currentTarget.dataset.src);
            //获取被点击的图片路径
            let src = e.currentTarget.dataset.src;
            wx.previewImage({
                current: src, //当前图片地址
                urls: this.data.swiperList,  //所有要预览的图片的地址集合数组形式
                success: function(res) {},
                fail: function(res) {},
                complete: function(res) {},
            });
        }
    }
});
