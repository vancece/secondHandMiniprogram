Page({
    data: {
        cardCur: 0,
        swiperList: [{
            id: 0,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big84000.jpg'
        }, {
            id: 1,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big84001.jpg',
        }, {
            id: 2,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big39000.jpg'
        }, {
            id: 3,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big10001.jpg'
        }, {
            id: 4,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big25011.jpg'
        }, {
            id: 5,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big21016.jpg'
        }, {
            id: 6,
            type: 'image',
            url: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big99008.jpg'
        }],
        recommendGoodsData: []//首页推荐商品数据

    },
    onLoad() {
        // console.log("子组件onLoad")
        this.towerSwiper('swiperList');
        this.getRecommend().then(r => {
        });
        // 初始化towerSwiper 传已有的数组名即可

    },
    // cardSwiper
    cardSwiper(e) {
        this.setData({
            cardCur: e.detail.current
        })
    },
    //获取首页图片推荐
    async getRecommend() {
        const LIMIT = 7;
        const db = wx.cloud.database();
        try {
            let result = await db.collection('goods').orderBy('view', 'desc').limit(LIMIT).get();
            // console.log("从数据库获取到的结果是");
            console.log(result);
            this.data.recommendGoodsData = result.data;
            this.setData({
                recommendGoodsData: this.data.recommendGoodsData
            });
        } catch (err) {
            console.error(err);
        }
    },
    updateRecommendData(data) {
        // console.log("子组件收到传入的数据是");
        // console.log(data)
        this.data.recommendGoodsData = data;
        this.setData({
            recommendGoodsData: this.data.recommendGoodsData
        });
    },
    navigateTo(e) {
        // console.log("准备进行跳转");
        // console.log(e.currentTarget.dataset.gid);
        wx.navigateTo({
            url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.gid
        });
    }
})
