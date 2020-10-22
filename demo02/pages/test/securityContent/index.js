// pages/test/securityContent/index.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        textValue: '',
        result: ''
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {

    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {

    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {

    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {

    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {

    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {

    },

    textUpdate(e) {
        this.data.textValue = e.detail.value;
    },

    check() {
        // 0、正常；1、政治；2、色情；3、辱骂/低俗；4、暴恐/毒品；5、广告/灌水；6、迷信/邪教；7、其他违法（如跨站追杀/恶意竞争等）；8、综合；9、联系方式/链接 EvilKeywords（恶意关键词组）
        let EvilWord = '';
        wx.serviceMarket.invokeService({
            service: 'wxee446d7507c68b11',
            api: 'msgSecCheck',
            data: {
                "Action": "TextApproval",
                "Text": this.data.textValue
            },
        }).then(res => {
            let result = res.data.Response;
            let EvilToken;
            if (result.EvilTokens.length === 0) {
                console.log("毫无罪恶");
                return {
                    result: false,
                    evilWord: ''
                }
            }
            for (let i = 0;i < result.EvilTokens.length;++i) {
                EvilToken = result.EvilTokens[i];
                console.log(EvilToken);
                if (EvilToken.EvilType in [1, 2, 3, 4, 6, 7, 8]) {
                    console.log("罪恶至极");
                    console.log(EvilToken.EvilKeywords[0]);
                    return {
                        result: true,
                        evilWord: EvilToken.EvilKeywords[0]
                    }
                }
            }
        });
    }
})
