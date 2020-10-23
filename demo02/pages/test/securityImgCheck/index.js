// pages/test/securityImgCheck/index.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        imgList: []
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

    async ChooseImage(format, data) {
        const that = this;
        wx.chooseImage({
            count: 8, //默认9
            // sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
            sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
            sourceType: ['album', 'camera'], //从相册选择
            success: (res) => {
                if (this.data.imgList.length !== 0) {
                    this.setData({
                        imgList: this.data.imgList.concat(res.tempFilePaths)
                    }, data);
                } else {
                    this.setData({
                        imgList: res.tempFilePaths
                    })
                }
                console.log(res.tempFilePaths);
                that.checkImg(that.data.imgList[0]);
            }
        });
    },

    //通过传入图片的本地地址检查图片内容是否安全
    async checkImg(path) {
        console.log("check!!!!!!!!!!");
        console.log("path")
        console.log(path);
        //1.先将图片转为base64编码
        wx.getFileSystemManager().readFile({
            filePath: path, //选择图片返回的相对路径
            encoding: 'base64', //编码格式
            success: res => { //成功的回调
                //2.进行图片敏感信息测试
                console.log('data:image/png;base64,' + res.data);
                let base64Code = res.data;
                wx.serviceMarket.invokeService({
                    service: 'wxee446d7507c68b11',
                    api: 'imgSecCheck',
                    data: {
                        "Action": "ImageModeration",
                        //要检查的敏感信息的内容
                        "Scenes": ["PORN", "POLITICS", "TERRORISM"],
                        // "Scenes": ["PORN"],
                        "ImageBase64": base64Code,
                    },
                }).then(res => {
                    console.log("checkFinished");
                    console.log(res.data.Response);
                    if (res.data.Response.PornResult !== null &&  res.data.Response.PornResult.Suggestion !== 'PASS'
                        || (res.data.Response.PoliticsResult !== null && res.data.Response.Suggestion !== 'PASS')
                        || (res.data.Response.DisgustResult !== null) && res.data.DisgustResul.Suggestion !== 'PASS') {
                        //如果图片包含敏感信息的话
                        wx.showToast({
                            title: '图片包含敏感信息',
                            icon: 'none',
                            duration: 2000
                        });
                    } else {
                        wx.showToast({
                            title: '通过验证',
                            icon: 'none',
                            duration: 2000
                        });
                    }
                })
            }
        });


    }
})
